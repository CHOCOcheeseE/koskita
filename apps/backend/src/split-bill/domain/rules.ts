import { AppError } from '../../common/domain/app-error';
import { isCalendarDate } from '../../common/time/wib';

export type ShareStatus = 'belum_bayar' | 'menunggu_konfirmasi' | 'lunas';
export type ShareAction = 'mark-paid' | 'confirm' | 'reject';

/**
 * Bagi rata: floor(total / n); sisa (total mod n) ditambah Rp1 ke peserta paling awal bergabung.
 * `participantIdsByJoinOrder` sudah urut joinedAt menaik.
 */
export function splitEqually(total: number, participantIdsByJoinOrder: string[]): { userId: string; amount: number }[] {
  const n = participantIdsByJoinOrder.length;
  if (n === 0) return [];
  const base = Math.floor(total / n);
  const remainder = total % n;
  return participantIdsByJoinOrder.map((userId, index) => ({ userId, amount: base + (index < remainder ? 1 : 0) }));
}

export interface Debt {
  from: string;
  to: string;
  amount: number;
}

/** Netto hanya per pasangan (A ke B dikurangi B ke A). Entri 0 dibuang. */
export function computeNetBalances(debts: Debt[]): Debt[] {
  const pair = new Map<string, number>();
  for (const d of debts) {
    if (d.from === d.to || d.amount <= 0) continue;
    const [a, b] = d.from < d.to ? [d.from, d.to] : [d.to, d.from];
    const key = `${a}|${b}`;
    // positif = a utang ke b
    pair.set(key, (pair.get(key) ?? 0) + (d.from === a ? d.amount : -d.amount));
  }
  const entries: Debt[] = [];
  for (const [key, net] of pair) {
    if (net === 0) continue;
    const [a, b] = key.split('|');
    entries.push(net > 0 ? { from: a, to: b, amount: net } : { from: b, to: a, amount: -net });
  }
  return entries.sort((x, y) => y.amount - x.amount || x.from.localeCompare(y.from) || x.to.localeCompare(y.to));
}

export function summarizeForUser(
  entries: Debt[],
  userId: string,
): { totalIOwe: number; totalOwedToMe: number; isSettledForUser: boolean } {
  let totalIOwe = 0;
  let totalOwedToMe = 0;
  let involved = false;
  for (const e of entries) {
    if (e.from === userId) {
      totalIOwe += e.amount;
      involved = true;
    }
    if (e.to === userId) {
      totalOwedToMe += e.amount;
      involved = true;
    }
  }
  return { totalIOwe, totalOwedToMe, isSettledForUser: !involved };
}

type ShareForDelete = { userId: string; amount: number; status: ShareStatus };

/** Status awal bagian (PRB-03): milik pembayar atau ber-amount 0 langsung `lunas`. */
export function initialShareStatus(share: { userId: string; amount: number }, payerId: string): ShareStatus {
  return share.userId === payerId || share.amount === 0 ? 'lunas' : 'belum_bayar';
}

/** Pembuat boleh hapus selama belum ada bagian non-pembayar ber-amount > 0 yang `lunas`. */
export function canDeleteBill(bill: { createdBy: string; payerId: string; shares: ShareForDelete[] }, actorId: string): boolean {
  return actorId === bill.createdBy && !hasNonPayerPayments(bill);
}

/** Bagian Rp0 otomatis `lunas` (PRB-03), jadi tidak dihitung sebagai pembayaran. */
export function hasNonPayerPayments(bill: { payerId: string; shares: ShareForDelete[] }): boolean {
  return bill.shares.some((s) => s.userId !== bill.payerId && s.amount > 0 && s.status === 'lunas');
}

/** Transisi status bagian. Lempar INVALID_SHARE_TRANSITION jika tidak diizinkan. */
export function nextShareStatus(current: ShareStatus, action: ShareAction, actor: 'owner' | 'payer'): ShareStatus {
  if (action === 'mark-paid' && actor === 'owner' && current === 'belum_bayar') return 'menunggu_konfirmasi';
  if (action === 'confirm' && actor === 'payer' && (current === 'belum_bayar' || current === 'menunggu_konfirmasi')) return 'lunas';
  if (action === 'reject' && actor === 'payer' && current === 'menunggu_konfirmasi') return 'belum_bayar';
  throw new AppError(409, 'INVALID_SHARE_TRANSITION', 'Status bagian ini tidak bisa diubah dengan aksi tersebut');
}

const INVITE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Bilangan bulat acak [0, max). Produksi memakai `crypto.randomInt` (CSPRNG). */
export type RandomInt = (max: number) => number;

export const INVITE_ALPHABET_SIZE = INVITE_ALPHABET.length;

/** Kode undangan 6 karakter tanpa O, 0, I, 1 (32^6 ≈ 1 miliar kemungkinan). */
export function createInviteCode(randomInt: RandomInt): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    const index = randomInt(INVITE_ALPHABET.length);
    if (!Number.isInteger(index) || index < 0 || index >= INVITE_ALPHABET.length) {
      throw new Error(`randomInt harus menghasilkan bilangan bulat 0..${INVITE_ALPHABET.length - 1}`);
    }
    code += INVITE_ALPHABET[index];
  }
  return code;
}

export function normalizeInviteCode(input: string): string {
  return input.trim().toUpperCase();
}

export const MAX_GROUP_MEMBERS = 20;

// ------------------------------------------------------------ tenggat (PTG-06)

export type DueStatus = 'none' | 'upcoming' | 'due_soon' | 'overdue';
export type DueDateProblem = 'INVALID_DATE' | 'BEFORE_TODAY' | 'TOO_FAR';

/** Batas jatuh tempo paling jauh, inklusif dari hari ini WIB. */
export const MAX_DUE_DAYS = 366;
/** `daysLeft` 0..3 = `due_soon`. */
export const DUE_SOON_DAYS = 3;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Selisih hari kalender `to` − `from` (keduanya YYYY-MM-DD yang sah). */
export function calendarDaysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
}

/** Cek `dueDate` saat membuat tagihan: rentang hari ini s.d. hari ini + 366 hari (inklusif). */
export function checkDueDate(dueDate: string, today: string): DueDateProblem | null {
  if (!isCalendarDate(dueDate)) return 'INVALID_DATE';
  const diff = calendarDaysBetween(today, dueDate);
  if (diff < 0) return 'BEFORE_TODAY';
  if (diff > MAX_DUE_DAYS) return 'TOO_FAR';
  return null;
}

export const DUE_DATE_MESSAGES: Record<DueDateProblem, string> = {
  INVALID_DATE: 'Format tanggal harus YYYY-MM-DD',
  BEFORE_TODAY: 'Jatuh tempo tidak boleh sebelum hari ini',
  TOO_FAR: `Jatuh tempo paling lama ${MAX_DUE_DAYS} hari dari hari ini`,
};

/**
 * Status tenggat dari tanggal hari ini WIB. Tanpa tenggat atau tagihan `settled` = `none` (daysLeft null).
 * daysLeft > 3 = upcoming, 0..3 = due_soon, < 0 = overdue.
 */
export function computeDueStatus(input: {
  dueDate: string | null;
  billStatus: 'open' | 'settled';
  today: string;
}): { dueStatus: DueStatus; daysLeft: number | null } {
  if (input.dueDate === null || input.billStatus === 'settled') return { dueStatus: 'none', daysLeft: null };
  const daysLeft = calendarDaysBetween(input.today, input.dueDate);
  if (daysLeft < 0) return { dueStatus: 'overdue', daysLeft };
  if (daysLeft <= DUE_SOON_DAYS) return { dueStatus: 'due_soon', daysLeft };
  return { dueStatus: 'upcoming', daysLeft };
}
