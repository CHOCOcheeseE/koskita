import { toHome } from '../src/data/home/http-home-repository';
import { toBudget } from '../src/data/wallet/http-wallet-repository';
import { weekLine, weekRangeLabel, type WeeklyAllowance } from '../src/domain/wallet/wallet';
import {
  weekDaysText,
  weekDetailText,
  weekHomeSpeech,
  weekHomeText,
  weekTitleText,
  weekWalletSpeech,
} from '../src/presentation/wallet/week-line-text';

/** Contoh uji bersama arsitektur 17.8 dan desain 9.10 / 18.4 (DPT-08). */
function week(partial: Partial<WeeklyAllowance>): WeeklyAllowance {
  return {
    weekStart: '2027-01-04',
    weekEnd: '2027-01-10',
    daysLeftInWeek: 5,
    spentBeforeWeek: 200000,
    weekAllowance: 337500,
    spentThisWeek: 100000,
    remainingThisWeek: 237500,
    overWeekAmount: 0,
    ...partial,
  };
}

describe('weekLine (17.8 no. 1–6)', () => {
  it('no. 1: null → null', () => {
    expect(weekLine(null)).toBeNull();
    expect(weekLine(undefined)).toBeNull();
  });

  it('no. 2: sisa', () => {
    expect(weekLine(week({}))).toEqual({ kind: 'remaining', remaining: 237500, allowance: 337500, daysLeft: 5 });
  });

  it('no. 3: lewat', () => {
    expect(weekLine(week({ weekAllowance: 200000, remainingThisWeek: 0, overWeekAmount: 50000 }))).toEqual({
      kind: 'over',
      amount: 50000,
    });
  });

  it('no. 4: lewat menang atas jatah 0', () => {
    expect(
      weekLine(week({ weekAllowance: 0, spentThisWeek: 30000, remainingThisWeek: 0, overWeekAmount: 30000 })),
    ).toEqual({ kind: 'over', amount: 30000 });
  });

  it('no. 5: jatah 0 tanpa pengeluaran → empty', () => {
    expect(weekLine(week({ weekAllowance: 0, spentThisWeek: 0, remainingThisWeek: 0, overWeekAmount: 0 }))).toEqual({
      kind: 'empty',
    });
  });

  it('no. 6: pas habis tetap remaining 0', () => {
    expect(
      weekLine(week({ weekAllowance: 150000, spentThisWeek: 150000, remainingThisWeek: 0, overWeekAmount: 0, daysLeftInWeek: 3 })),
    ).toEqual({ kind: 'remaining', remaining: 0, allowance: 150000, daysLeft: 3 });
  });
});

describe('weekRangeLabel (17.8 no. 7–9)', () => {
  it('no. 7', () => expect(weekRangeLabel('2027-01-04', '2027-01-10')).toBe('4–10 Jan'));
  it('no. 8', () => expect(weekRangeLabel('2026-12-28', '2026-12-31')).toBe('28–31 Des'));
  it('no. 9: satu hari', () => expect(weekRangeLabel('2027-05-31', '2027-05-31')).toBe('31 Mei'));
  it('minggu terpotong awal bulan', () => expect(weekRangeLabel('2027-01-01', '2027-01-03')).toBe('1–3 Jan'));
  it('memakai en dash tanpa spasi', () => {
    const label = weekRangeLabel('2027-01-04', '2027-01-10');
    expect(label).not.toContain('-');
    expect(label).not.toContain(' –');
  });
});

describe('mapper (17.8 no. 10, K103)', () => {
  const base = { month: '2027-01', amount: 1550000, totalExpense: 300000, remainingBudget: 1250000, overBudgetAmount: 0, today: null };

  it('DTO tanpa key week → week null', () => {
    const entity = toBudget(base);
    expect(entity.week).toBeNull();
    expect('week' in entity).toBe(true);
  });

  it('week null tetap null, week terisi diteruskan apa adanya', () => {
    expect(toBudget({ ...base, week: null }).week).toBeNull();
    const w = week({});
    expect(toBudget({ ...base, week: w }).week).toEqual(w);
  });

  it('HomeSummary: budget.week dinormalkan, budget null tetap null', () => {
    const home = {
      date: '2027-01-06',
      split: { hasGroups: false, totalIOwe: 0, totalOwedToMe: 0 },
      classesToday: [],
      upcomingTasks: [],
      dueShares: [],
    };
    expect(toHome({ ...home, budget: base }).budget?.week).toBeNull();
    expect(toHome({ ...home, budget: null }).budget).toBeNull();
  });
});

describe('teks D1 dan B1 (desain 9.10 / 18.4)', () => {
  it('{hari}: n hari lagi, atau tinggal hari ini', () => {
    expect(weekDaysText(5)).toBe('5 hari lagi');
    expect(weekDaysText(2)).toBe('2 hari lagi');
    expect(weekDaysText(1)).toBe('tinggal hari ini');
  });

  it('no. 1: Jum 1 Jan 2027', () => {
    const w = week({ weekStart: '2027-01-01', weekEnd: '2027-01-03', daysLeftInWeek: 3, weekAllowance: 150000, spentThisWeek: 20000, remainingThisWeek: 130000 });
    const line = weekLine(w)!;
    expect(weekTitleText(w)).toBe('Minggu ini (1–3 Jan)');
    expect(weekDetailText(line)).toBe('sisa Rp130.000 dari Rp150.000 · 3 hari lagi');
    expect(weekHomeText(line)).toBe('Minggu ini sisa Rp130.000');
  });

  it('no. 2: Rab 6 Jan', () => {
    const w = week({});
    const line = weekLine(w)!;
    expect(weekTitleText(w)).toBe('Minggu ini (4–10 Jan)');
    expect(weekDetailText(line)).toBe('sisa Rp237.500 dari Rp337.500 · 5 hari lagi');
    expect(weekHomeText(line)).toBe('Minggu ini sisa Rp237.500');
    expect(weekWalletSpeech(line, w)).toBe(
      'Minggu ini, 4 sampai 10 Januari: sisa 237 ribu 500 rupiah dari 337 ribu 500 rupiah, 5 hari lagi termasuk hari ini.',
    );
    expect(weekHomeSpeech(line)).toBe('Minggu ini sisa 237 ribu 500 rupiah.');
  });

  it('no. 4: Sel 29 Des 2026, lewat', () => {
    const w = week({ weekStart: '2026-12-28', weekEnd: '2026-12-31', daysLeftInWeek: 3, weekAllowance: 200000, spentThisWeek: 250000, remainingThisWeek: 0, overWeekAmount: 50000 });
    const line = weekLine(w)!;
    expect(weekTitleText(w)).toBe('Minggu ini (28–31 Des)');
    expect(weekDetailText(line)).toBe('! Lewat jatah minggu ini Rp50.000');
    expect(weekHomeText(line)).toBe('! Lewat jatah minggu ini Rp50.000');
    expect(weekWalletSpeech(line, w)).toBe('Minggu ini, 28 sampai 31 Desember: lewat jatah minggu ini 50 ribu rupiah.');
    expect(weekHomeSpeech(line)).toBe('Lewat jatah minggu ini 50 ribu rupiah.');
  });

  it('empty: Jatah minggu ini Rp0', () => {
    const w = week({ weekAllowance: 0, spentThisWeek: 0, remainingThisWeek: 0 });
    const line = weekLine(w)!;
    expect(weekDetailText(line)).toBe('Jatah minggu ini Rp0');
    expect(weekHomeText(line)).toBe('Jatah minggu ini Rp0');
    expect(weekWalletSpeech(line, w)).toBe('Minggu ini, 4 sampai 10 Januari: jatah minggu ini nol rupiah.');
    expect(weekHomeSpeech(line)).toBe('Jatah minggu ini nol rupiah.');
  });

  it('no. 11: Sen 31 Mei 2027, potongan satu hari', () => {
    const w = week({ weekStart: '2027-05-31', weekEnd: '2027-05-31', daysLeftInWeek: 1, weekAllowance: 100000, spentThisWeek: 30000, remainingThisWeek: 70000 });
    const line = weekLine(w)!;
    expect(weekTitleText(w)).toBe('Minggu ini (31 Mei)');
    expect(weekDetailText(line)).toBe('sisa Rp70.000 dari Rp100.000 · tinggal hari ini');
    expect(weekWalletSpeech(line, w)).toBe('Minggu ini, 31 Mei saja: sisa 70 ribu rupiah dari 100 ribu rupiah, tinggal hari ini.');
  });

  it('no. 8: Min 27 Des 2026, hari terakhir minggu penuh', () => {
    const w = week({ weekStart: '2026-12-21', weekEnd: '2026-12-27', daysLeftInWeek: 1 });
    expect(weekTitleText(w)).toBe('Minggu ini (21–27 Des)');
    expect(weekDetailText(weekLine(w)!)).toBe('sisa Rp237.500 dari Rp337.500 · tinggal hari ini');
  });
});
