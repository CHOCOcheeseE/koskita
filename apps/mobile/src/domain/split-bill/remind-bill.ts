/**
 * PTG-08 Pesan tagih siap kirim (docs/01-produk.md bagian 14, docs/02-arsitektur.md bagian 12,
 * docs/03-desain.md bagian 9.6). Fungsi murni: tanpa React/Expo, formatter disuntik pemanggil (K38).
 */
import type { Bill, BillShare } from './split-bill';

/** Formatter dari lapisan atas (K38). */
export interface RemindFormat {
  /** formatRupiah → "Rp33.334" */
  rupiah: (amount: number) => string;
  /** formatDueMessageDate → "25 Des 2026" */
  date: (dueDate: string) => string;
}

/** Bagian yang boleh ditagih: status belum_bayar dan bukan milik pembayar, urutan shares dari server. */
export function remindableShares(bill: Pick<Bill, 'payer' | 'shares'>): BillShare[] {
  return bill.shares.filter((s) => s.status === 'belum_bayar' && s.user.userId !== bill.payer.userId);
}

/** PTG-08a: tombol tampil hanya jika saya pembayar, tagihan open, dan masih ada yang bisa ditagih. */
export function canRemindBill(bill: Pick<Bill, 'payer' | 'status' | 'shares'>, myId: string): boolean {
  return bill.payer.userId === myId && bill.status === 'open' && remindableShares(bill).length > 0;
}

/** PTG-08b: tombol per baris = canRemindBill dan bagian itu termasuk remindableShares. */
export function canRemindShare(bill: Pick<Bill, 'payer' | 'status' | 'shares'>, share: BillShare, myId: string): boolean {
  return canRemindBill(bill, myId) && remindableShares(bill).some((s) => s.id === share.id);
}

/** Baris tenggat PTG-08c, atau `null` jika tidak ada tenggat aktif (baris dihilangkan). */
export function dueLine(bill: Pick<Bill, 'dueDate' | 'dueStatus' | 'daysLeft'>, fmt: RemindFormat): string | null {
  if (bill.dueStatus === 'none' || !bill.dueDate || bill.daysLeft === null) return null;
  const date = fmt.date(bill.dueDate);
  if (bill.dueStatus === 'overdue') return `Sudah lewat tempo ${-bill.daysLeft} hari (jatuh tempo ${date}).`;
  if (bill.dueStatus === 'due_soon') {
    if (bill.daysLeft <= 0) return `Jatuh tempo ${date} (hari ini).`;
    if (bill.daysLeft === 1) return `Jatuh tempo ${date} (besok).`;
    return `Jatuh tempo ${date} (${bill.daysLeft} hari lagi).`;
  }
  return `Jatuh tempo ${date}.`;
}

function groupPart(groupName: string | null): string {
  return groupName ? ` di grup ${groupName}` : '';
}

/** Kalimat penutup memakai label tombol yang ada di aplikasi (desain 9.6). */
function closing(bill: Pick<Bill, 'payer'>): string {
  return `Transfer ke ${bill.payer.name} ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!`;
}

function joinLines(lines: (string | null)[]): string {
  return lines.filter((l): l is string => l !== null).join('\n');
}

/** PTG-08a: pesan untuk semua yang belum bayar. groupName `null` → tanpa " di grup …". */
export function buildRemindAllMessage(bill: Bill, groupName: string | null, fmt: RemindFormat): string {
  return joinLines([
    `Halo! Pengingat patungan "${bill.title}"${groupPart(groupName)}:`,
    ...remindableShares(bill).map((s) => `- ${s.user.name}: ${fmt.rupiah(s.amount)}`),
    dueLine(bill, fmt),
    closing(bill),
  ]);
}

/** PTG-08b: pesan untuk satu orang. */
export function buildRemindOneMessage(bill: Bill, share: BillShare, groupName: string | null, fmt: RemindFormat): string {
  return joinLines([
    `Halo ${share.user.name}! Pengingat patungan "${bill.title}"${groupPart(groupName)}: bagianmu ${fmt.rupiah(share.amount)}.`,
    dueLine(bill, fmt),
    closing(bill),
  ]);
}
