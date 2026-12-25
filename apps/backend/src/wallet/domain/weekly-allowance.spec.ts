import { calculateWeeklyAllowance, weekSliceOf } from './weekly-allowance';

function weekFor(today: string, budget: number, spentBeforeWeek: number, spentThisWeek: number) {
  const slice = weekSliceOf(today);
  return {
    ...slice,
    ...calculateWeeklyAllowance({
      budget,
      spentBeforeWeek,
      spentThisWeek,
      weekDays: slice.weekDays,
      daysLeftFromWeekStart: slice.daysLeftFromWeekStart,
    }),
  };
}

describe('weekSliceOf + calculateWeeklyAllowance (docs/02-arsitektur.md 17.7)', () => {
  it('no. 1: Jumat 1 Jan 2027, minggu terpotong 1–3 Jan', () => {
    expect(weekFor('2027-01-01', 1_550_000, 0, 20_000)).toEqual({
      weekStart: '2027-01-01',
      weekEnd: '2027-01-03',
      weekDays: 3,
      daysLeftFromWeekStart: 31,
      daysLeftInWeek: 3,
      weekAllowance: 150_000,
      remainingThisWeek: 130_000,
      overWeekAmount: 0,
    });
  });

  it('no. 2: Rabu 6 Jan, minggu penuh 4–10 Jan', () => {
    expect(weekFor('2027-01-06', 1_550_000, 200_000, 100_000)).toMatchObject({
      weekStart: '2027-01-04',
      weekEnd: '2027-01-10',
      weekDays: 7,
      daysLeftFromWeekStart: 28,
      daysLeftInWeek: 5,
      weekAllowance: 337_500,
      remainingThisWeek: 237_500,
      overWeekAmount: 0,
    });
  });

  it('no. 3: anggaran dinaikkan jadi Rp1.830.000', () => {
    expect(weekFor('2027-01-06', 1_830_000, 200_000, 100_000)).toMatchObject({
      weekAllowance: 407_500,
      remainingThisWeek: 307_500,
    });
  });

  it('no. 4: Selasa 29 Des 2026, minggu terpotong 28–31 Des dan lewat jatah', () => {
    expect(weekFor('2026-12-29', 1_500_000, 1_300_000, 250_000)).toMatchObject({
      weekStart: '2026-12-28',
      weekEnd: '2026-12-31',
      weekDays: 4,
      daysLeftInWeek: 3,
      weekAllowance: 200_000,
      remainingThisWeek: 0,
      overWeekAmount: 50_000,
    });
  });

  it('no. 5: pengeluaran sebelum minggu melewati anggaran → jatah 0', () => {
    expect(
      calculateWeeklyAllowance({ budget: 1_500_000, spentBeforeWeek: 1_600_000, spentThisWeek: 30_000, weekDays: 7, daysLeftFromWeekStart: 14 }),
    ).toEqual({ weekAllowance: 0, remainingThisWeek: 0, overWeekAmount: 30_000 });
  });

  it('no. 6: minggu terpotong 3 hari dari 31 → 96.774', () => {
    expect(
      calculateWeeklyAllowance({ budget: 1_000_000, spentBeforeWeek: 0, spentThisWeek: 0, weekDays: 3, daysLeftFromWeekStart: 31 }).weekAllowance,
    ).toBe(96_774);
  });

  it('no. 7: Senin 1 Feb 2027, belum ada pengeluaran', () => {
    expect(weekFor('2027-02-01', 1_000_000, 0, 0)).toMatchObject({
      weekStart: '2027-02-01',
      weekEnd: '2027-02-07',
      weekAllowance: 250_000,
      remainingThisWeek: 250_000,
    });
  });

  it('no. 8: Minggu 27 Des 2026 = hari terakhir minggu', () => {
    expect(weekSliceOf('2026-12-27')).toMatchObject({ weekStart: '2026-12-21', weekEnd: '2026-12-27', daysLeftInWeek: 1 });
  });

  it('no. 11: Senin 31 Mei 2027, potongan satu hari', () => {
    expect(weekFor('2027-05-31', 1_000_000, 900_000, 30_000)).toMatchObject({
      weekStart: '2027-05-31',
      weekEnd: '2027-05-31',
      weekDays: 1,
      daysLeftFromWeekStart: 1,
      daysLeftInWeek: 1,
      weekAllowance: 100_000,
      remainingThisWeek: 70_000,
      overWeekAmount: 0,
    });
  });

  it('no. 12: Minggu 1 Agu 2027 (satu hari) lalu Senin 2 Agu; kali dulu baru bagi (233.333, bukan 33.333 × 7 = 233.331)', () => {
    expect(weekFor('2027-08-01', 1_000_000, 0, 0)).toMatchObject({
      weekStart: '2027-08-01',
      weekEnd: '2027-08-01',
      weekAllowance: 32_258,
    });
    expect(weekFor('2027-08-02', 1_000_000, 0, 0)).toMatchObject({
      weekStart: '2027-08-02',
      weekEnd: '2027-08-08',
      daysLeftFromWeekStart: 30,
      weekAllowance: 233_333,
    });
  });

  it('daysLeftFromWeekStart 0 dijaga minimal 1', () => {
    expect(
      calculateWeeklyAllowance({ budget: 100, spentBeforeWeek: 0, spentThisWeek: 0, weekDays: 1, daysLeftFromWeekStart: 0 }).weekAllowance,
    ).toBe(100);
  });
});
