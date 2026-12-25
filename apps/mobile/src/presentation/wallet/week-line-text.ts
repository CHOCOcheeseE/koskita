import type { WeekLine, WeeklyAllowance } from '@/domain/wallet/wallet';
import { weekRangeLabel } from '@/domain/wallet/wallet';
import { formatMonthName, formatRupiah, rupiahSpeech } from '@/shared/format';

/** Teks baris "Minggu ini" (docs/03-desain.md 9.10). Fungsi murni supaya bisa dites tanpa render. */

/** `{hari}`: "5 hari lagi", atau "tinggal hari ini" bila sisa 1 hari. */
export function weekDaysText(daysLeft: number): string {
  return daysLeft <= 1 ? 'tinggal hari ini' : `${daysLeft} hari lagi`;
}

/** D1 baris 1: "Minggu ini (4–10 Jan)". */
export function weekTitleText(week: Pick<WeeklyAllowance, 'weekStart' | 'weekEnd'>): string {
  return `Minggu ini (${weekRangeLabel(week.weekStart, week.weekEnd)})`;
}

/** D1 baris 2 (teks terlihat). */
export function weekDetailText(line: WeekLine): string {
  switch (line.kind) {
    case 'remaining':
      return `sisa ${formatRupiah(line.remaining)} dari ${formatRupiah(line.allowance)} · ${weekDaysText(line.daysLeft)}`;
    case 'over':
      return `! Lewat jatah minggu ini ${formatRupiah(line.amount)}`;
    case 'empty':
      return 'Jatah minggu ini Rp0';
  }
}

/** Awal label pembaca layar D1: "Minggu ini, 4 sampai 10 Januari" atau "Minggu ini, 31 Mei saja". */
function weekRangeSpeech(week: Pick<WeeklyAllowance, 'weekStart' | 'weekEnd'>): string {
  const monthName = formatMonthName(week.weekEnd.slice(0, 7));
  const startDay = Number(week.weekStart.slice(8, 10));
  const endDay = Number(week.weekEnd.slice(8, 10));
  if (week.weekStart === week.weekEnd) return `Minggu ini, ${endDay} ${monthName} saja`;
  return `Minggu ini, ${startDay} sampai ${endDay} ${monthName}`;
}

/** Label pembaca layar D1 (satu elemen untuk dua baris). */
export function weekWalletSpeech(line: WeekLine, week: Pick<WeeklyAllowance, 'weekStart' | 'weekEnd'>): string {
  const head = weekRangeSpeech(week);
  switch (line.kind) {
    case 'remaining': {
      const days = line.daysLeft <= 1 ? 'tinggal hari ini' : `${line.daysLeft} hari lagi termasuk hari ini`;
      return `${head}: sisa ${rupiahSpeech(line.remaining)} dari ${rupiahSpeech(line.allowance)}, ${days}.`;
    }
    case 'over':
      return `${head}: lewat jatah minggu ini ${rupiahSpeech(line.amount)}.`;
    case 'empty':
      return `${head}: jatah minggu ini nol rupiah.`;
  }
}

/** B1: satu baris ringkas tanpa rentang dan jumlah hari. */
export function weekHomeText(line: WeekLine): string {
  switch (line.kind) {
    case 'remaining':
      return `Minggu ini sisa ${formatRupiah(line.remaining)}`;
    case 'over':
      return `! Lewat jatah minggu ini ${formatRupiah(line.amount)}`;
    case 'empty':
      return 'Jatah minggu ini Rp0';
  }
}

export function weekHomeSpeech(line: WeekLine): string {
  switch (line.kind) {
    case 'remaining':
      return `Minggu ini sisa ${rupiahSpeech(line.remaining)}.`;
    case 'over':
      return `Lewat jatah minggu ini ${rupiahSpeech(line.amount)}.`;
    case 'empty':
      return 'Jatah minggu ini nol rupiah.';
  }
}
