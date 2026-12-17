/**
 * PTG-07 "Buat lagi" tagihan dari tagihan lama (docs/01-produk.md bagian 13, docs/02-arsitektur.md bagian 11).
 * Fungsi murni: tanpa React/Expo, "hari ini" (WIB, `YYYY-MM-DD`) selalu dikirim pemanggil.
 */
import { hasControlChars, safeText } from '../shared/text';
import { dueDateRange, type Bill, type GroupMember, type SplitMethod } from './split-bill';

const MONTHS = [
  'januari',
  'februari',
  'maret',
  'april',
  'mei',
  'juni',
  'juli',
  'agustus',
  'september',
  'oktober',
  'november',
  'desember',
] as const;

const TITLE_MAX = 60;

/**
 * Potong ke maksimal 60 unit UTF-16 tanpa membelah pasangan surrogate (emoji):
 * kalau unit terakhir hasil potongan adalah high surrogate yatim, unit itu ikut dibuang (QA-02).
 */
function clampTitle(text: string): string {
  const cut = text.slice(0, TITLE_MAX);
  const last = cut.charCodeAt(cut.length - 1);
  return last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut;
}

/** Nama bulan lengkap sebagai kata utuh (tidak didahului/diikuti huruf atau angka). */
const MONTH_PATTERN = new RegExp(`(^|[^A-Za-z0-9])(${MONTHS.join('|')})(?![A-Za-z0-9])`, 'i');

/** Tiru gaya huruf: semua kecil, semua besar, atau huruf awal besar (campuran lain ikut huruf awal besar). */
function matchCase(sample: string, word: string): string {
  if (sample === sample.toLowerCase()) return word.toLowerCase();
  if (sample === sample.toUpperCase()) return word.toUpperCase();
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

/** PTG-07a: tombol hanya untuk pembuat atau pembayar, status tagihan apa pun. */
export function canRepeatBill(bill: Pick<Bill, 'createdBy' | 'payer'>, myId: string): boolean {
  return bill.createdBy.userId === myId || bill.payer.userId === myId;
}

/**
 * PTG-07c: ganti nama bulan Indonesia pertama ke bulan berikutnya dengan gaya huruf yang sama.
 * "Desember" + satu spasi + tahun 4 digit → "Januari" + tahun+1. Tanpa nama bulan → judul apa adanya.
 * Hasil dipotong maksimal 60 karakter.
 */
export function nextMonthTitle(title: string): string {
  const found = MONTH_PATTERN.exec(title);
  if (!found) return clampTitle(title);
  const start = found.index + found[1].length;
  const word = found[2];
  const index = MONTHS.indexOf(word.toLowerCase() as (typeof MONTHS)[number]);
  const replacement = matchCase(word, MONTHS[(index + 1) % 12]);
  let rest = title.slice(start + word.length);
  if (index === 11) {
    const year = /^ (\d{4})(?!\d)/.exec(rest);
    if (year) rest = ` ${Number(year[1]) + 1}${rest.slice(year[0].length)}`;
  }
  return clampTitle(title.slice(0, start) + replacement + rest);
}

const pad = (n: number) => String(n).padStart(2, '0');

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Hari ke-D dari tanggal `YYYY-MM-DD`. */
export function dayOfDate(date: string): number {
  return Number(date.slice(8, 10));
}

/**
 * PTG-07c: saran tenggat. `null` → `null`. Selain itu tanggal hari ke-D di bulan paling awal yang
 * sesudah bulan tenggat lama dan hasilnya tidak sebelum `today`; D dipotong ke hari terakhir bulan.
 * Jika hasilnya keluar dari rentang picker (lebih dari +366 hari, hanya mungkin bila tenggat lama
 * sudah di ujung rentang), tidak ada saran (`null`).
 */
export function suggestNextDueDate(oldDueDate: string | null, today: string): string | null {
  if (!oldDueDate) return null;
  const [y, m, d] = oldDueDate.split('-').map(Number);
  let year = y;
  let month = m;
  for (let i = 0; i < 400; i += 1) {
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
    const candidate = `${year}-${pad(month)}-${pad(Math.min(d, daysInMonth(year, month)))}`;
    if (candidate >= today) return candidate <= dueDateRange(today).max ? candidate : null;
  }
  return null;
}

export interface RepeatBillPrefill {
  /** Judul lama (lewat `safeText` hanya jika berisi karakter terlarang, PRB-02) lalu `nextMonthTitle`. */
  title: string;
  /** Judul lama berisi baris baru/karakter tersembunyi dan sudah dirapikan (desain 14.1). */
  titleCleaned: boolean;
  /** Nama bulan di judul dimajukan (judul berubah selain karena dirapikan). */
  titleMonthMoved: boolean;
  totalAmount: number;
  /** Pembayar lama jika masih anggota, kalau tidak pengguna yang sedang membuat. */
  payerId: string;
  splitMethod: SplitMethod;
  /** Anggota aktif saja, urut `members` (joinedAt). */
  participantIds: string[];
  /** Hanya untuk manual, tanpa bagian Rp0, anggota aktif saja. */
  manualAmounts: Record<string, number>;
  dueDate: string | null;
  /** N untuk "N peserta lama sudah keluar grup dan tidak diikutkan". */
  droppedParticipants: number;
  /** Pembayar lama sudah keluar grup dan diganti saya. */
  payerReplaced: boolean;
}

/** PTG-07b: isian awal form tagihan baru dari tagihan lama. */
export function prefillFromBill(bill: Bill, members: GroupMember[], myId: string, today: string): RepeatBillPrefill {
  const memberIds = new Set(members.map((m) => m.userId));
  const isManual = bill.splitMethod === 'manual';
  // Bagian manual Rp0 dibuang dulu, supaya catatan hanya menghitung peserta yang benar-benar keluar.
  const source = isManual ? bill.shares.filter((s) => s.amount > 0) : bill.shares;
  const active = new Map(source.filter((s) => memberIds.has(s.user.userId)).map((s) => [s.user.userId, s.amount]));
  const participantIds = members.filter((m) => active.has(m.userId)).map((m) => m.userId);
  const manualAmounts: Record<string, number> = {};
  if (isManual) for (const id of participantIds) manualAmounts[id] = active.get(id) as number;
  const payerStays = memberIds.has(bill.payer.userId);
  // Desain 14.1: hanya judul yang berisi karakter terlarang yang dirapikan; selain itu dipakai apa adanya
  // (termasuk spasi ganda yang sah di server dan Zod, QA-07).
  const titleCleaned = hasControlChars(bill.title);
  const baseTitle = titleCleaned ? safeText(bill.title) : bill.title;
  const title = nextMonthTitle(baseTitle);
  return {
    title,
    titleCleaned,
    titleMonthMoved: title !== clampTitle(baseTitle),
    totalAmount: bill.totalAmount,
    payerId: payerStays ? bill.payer.userId : myId,
    splitMethod: bill.splitMethod,
    participantIds,
    manualAmounts,
    dueDate: suggestNextDueDate(bill.dueDate, today),
    droppedParticipants: source.length - active.size,
    payerReplaced: !payerStays,
  };
}
