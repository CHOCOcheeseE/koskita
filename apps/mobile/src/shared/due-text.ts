/**
 * Teks label tenggat patungan (docs/03-desain.md bagian 9.4).
 * Angka selalu dari `daysLeft` server; tanggal perangkat hanya dipakai untuk memutuskan perlu tahun atau tidak.
 */
import type { DueStatus } from '@/domain/split-bill/split-bill';

import { DAY_NAMES, DAY_SHORT, MONTH_NAMES, formatShortDate } from './format';

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function parts(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  const jsDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { y, m, d, isoDay: jsDay === 0 ? 7 : jsDay };
}

/** "25 Nov", atau "5 Jan 2027" jika beda tahun dengan hari ini. */
function shortDueDate(dueDate: string, today: string): string {
  return dueDate.slice(0, 4) === today.slice(0, 4) ? formatShortDate(dueDate) : `${formatShortDate(dueDate)} ${dueDate.slice(0, 4)}`;
}

/** Teks lencana, atau `null` jika tidak ada label (`none`). */
export function dueLabelText(status: DueStatus, daysLeft: number | null, dueDate: string | null, today: string): string | null {
  if (status === 'none' || daysLeft === null || !dueDate) return null;
  if (status === 'overdue') return `Lewat tempo ${-daysLeft} hari`;
  if (status === 'due_soon') {
    if (daysLeft <= 0) return 'Jatuh tempo hari ini';
    if (daysLeft === 1) return 'Jatuh tempo besok';
    return `Jatuh tempo ${daysLeft} hari lagi`;
  }
  return `Jatuh tempo ${shortDueDate(dueDate, today)}`;
}

/** Tanggal lengkap untuk kepala P6: "Rab, 25 Nov 2026". */
export function formatDueFullDate(dueDate: string): string {
  const { y, m, d, isoDay } = parts(dueDate);
  return `${DAY_SHORT[isoDay - 1]}, ${d} ${MONTH_SHORT[m - 1]} ${y}`;
}

/** Tanggal untuk pesan tagih (PTG-08, arsitektur K39): selalu dengan tahun, tanpa nama hari, "25 Des 2026". */
export function formatDueMessageDate(dueDate: string): string {
  const { y, m, d } = parts(dueDate);
  return `${d} ${MONTH_SHORT[m - 1]} ${y}`;
}

/** Tanggal untuk pembaca layar: "Rabu 25 November 2026". */
export function dueDateSpeech(dueDate: string): string {
  const { y, m, d, isoDay } = parts(dueDate);
  return `${DAY_NAMES[isoDay - 1]} ${d} ${MONTH_NAMES[m - 1]} ${y}`;
}

/** Label tenggat untuk digabung ke `accessibilityLabel` baris, huruf kecil di awal. */
export function dueSpeech(status: DueStatus, daysLeft: number | null, dueDate: string | null, today: string): string | null {
  const text = dueLabelText(status, daysLeft, dueDate, today);
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : null;
}

/** Teks bantu pratinjau di form P5: "29 hari lagi dari hari ini". */
export function duePreviewText(days: number): string {
  if (days <= 0) return 'Jatuh tempo hari ini';
  if (days === 1) return 'Besok, 1 hari lagi dari hari ini';
  return `${days} hari lagi dari hari ini`;
}
