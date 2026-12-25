import { calculateWeeklyAllowance, weekSliceOf } from './weekly-allowance';

/**
 * QA DPT-08: tes properti untuk weekSliceOf dan calculateWeeklyAllowance.
 * Pembanding ditulis ulang dari rumus kontrak 1.5.0 (WeeklyAllowance) memakai Date UTC biasa,
 * tidak memakai helper wib.ts, supaya kesalahan helper ikut ketahuan.
 */

const DAY_MS = 86_400_000;

function iso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function referenceSlice(today: string) {
  const t = new Date(`${today}T00:00:00Z`);
  const y = t.getUTCFullYear();
  const m = t.getUTCMonth();
  const first = new Date(Date.UTC(y, m, 1));
  const last = new Date(Date.UTC(y, m + 1, 0));
  const dow = t.getUTCDay() === 0 ? 7 : t.getUTCDay();
  const monday = new Date(t.getTime() - (dow - 1) * DAY_MS);
  const sunday = new Date(t.getTime() + (7 - dow) * DAY_MS);
  const start = monday < first ? first : monday;
  const end = sunday > last ? last : sunday;
  const days = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY_MS) + 1;
  return {
    weekStart: iso(start),
    weekEnd: iso(end),
    weekDays: days(start, end),
    daysLeftFromWeekStart: days(start, last),
    daysLeftInWeek: days(t, end),
  };
}

function everyDate(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = new Date(`${from}T00:00:00Z`); iso(d) <= to; d = new Date(d.getTime() + DAY_MS)) out.push(iso(d));
  return out;
}

describe('QA weekSliceOf: properti untuk setiap tanggal 2026-01-01 s.d. 2028-12-31', () => {
  const dates = everyDate('2026-01-01', '2028-12-31');

  it('sama persis dengan pembanding dari rumus kontrak', () => {
    const mismatches = dates.filter((d) => JSON.stringify(weekSliceOf(d)) !== JSON.stringify(referenceSlice(d)));
    expect(mismatches).toEqual([]);
  });

  it('batas kontrak: weekStart/weekEnd satu bulan dengan hari ini, daysLeftInWeek 1..7, weekStart ≤ hari ini ≤ weekEnd', () => {
    for (const d of dates) {
      const s = weekSliceOf(d);
      expect(s.weekStart.slice(0, 7)).toBe(d.slice(0, 7));
      expect(s.weekEnd.slice(0, 7)).toBe(d.slice(0, 7));
      expect(s.weekStart <= d && d <= s.weekEnd).toBe(true);
      expect(s.daysLeftInWeek).toBeGreaterThanOrEqual(1);
      expect(s.daysLeftInWeek).toBeLessThanOrEqual(7);
      expect(s.weekDays).toBeGreaterThanOrEqual(1);
      expect(s.weekDays).toBeLessThanOrEqual(7);
      expect(s.daysLeftFromWeekStart).toBeGreaterThanOrEqual(s.weekDays);
    }
  });

  it('kasus kalender khusus: Februari 2027 pas 4 minggu, kabisat 29 Feb 2028, 31 Mei 2027 satu hari, Sabtu 1 Mei 2027', () => {
    expect(weekSliceOf('2027-02-01')).toMatchObject({ weekStart: '2027-02-01', weekEnd: '2027-02-07', daysLeftFromWeekStart: 28 });
    expect(weekSliceOf('2027-02-28')).toMatchObject({ weekStart: '2027-02-22', weekEnd: '2027-02-28', daysLeftInWeek: 1 });
    expect(weekSliceOf('2028-02-29')).toMatchObject({ weekStart: '2028-02-28', weekEnd: '2028-02-29', weekDays: 2, daysLeftFromWeekStart: 2 });
    expect(weekSliceOf('2027-05-31')).toMatchObject({ weekStart: '2027-05-31', weekEnd: '2027-05-31', weekDays: 1, daysLeftInWeek: 1 });
    expect(weekSliceOf('2027-05-01')).toMatchObject({ weekStart: '2027-05-01', weekEnd: '2027-05-02', weekDays: 2 });
    // Minggu 1 Agu 2027: potongan satu hari di awal bulan.
    expect(weekSliceOf('2027-08-01')).toEqual({ weekStart: '2027-08-01', weekEnd: '2027-08-01', weekDays: 1, daysLeftFromWeekStart: 31, daysLeftInWeek: 1 });
  });
});

describe('QA calculateWeeklyAllowance: properti', () => {
  it('belanja pas sebesar jatah tiap minggu → total jatah sebulan tidak melebihi anggaran dan sisa pembulatan < jumlah potongan', () => {
    const budgets = [1, 7, 31, 99_999, 1_550_000, 1_830_000, 100_000_000];
    for (const month of ['2027-01', '2027-02', '2027-05', '2028-02', '2026-12']) {
      const dates = everyDate(`${month}-01`, iso(new Date(Date.UTC(+month.slice(0, 4), +month.slice(5, 7), 0))));
      const starts = [...new Set(dates.map((d) => weekSliceOf(d).weekStart))];
      for (const budget of budgets) {
        let spent = 0;
        for (const start of starts) {
          const s = weekSliceOf(start);
          const { weekAllowance } = calculateWeeklyAllowance({
            budget,
            spentBeforeWeek: spent,
            spentThisWeek: 0,
            weekDays: s.weekDays,
            daysLeftFromWeekStart: s.daysLeftFromWeekStart,
          });
          spent += weekAllowance;
        }
        expect(spent).toBeLessThanOrEqual(budget);
        // Potongan terakhir selalu menghabiskan sisa (weekDays = daysLeftFromWeekStart), jadi total pas anggaran.
        expect(spent).toBe(budget);
      }
    }
  });

  it('jatah dibekukan: menambah spentThisWeek tidak pernah mengubah weekAllowance; remaining dan over tidak pernah dua-duanya > 0', () => {
    for (const spentThisWeek of [0, 1, 50_000, 337_500, 337_501, 10_000_000]) {
      const r = calculateWeeklyAllowance({ budget: 1_550_000, spentBeforeWeek: 200_000, spentThisWeek, weekDays: 7, daysLeftFromWeekStart: 28 });
      expect(r.weekAllowance).toBe(337_500);
      expect(r.remainingThisWeek > 0 && r.overWeekAmount > 0).toBe(false);
      expect(r.weekAllowance - spentThisWeek).toBe(r.remainingThisWeek - r.overWeekAmount);
    }
  });

  it('anggaran sudah jebol sebelum minggu ini → jatah 0, tidak negatif, pengeluaran minggu ini jadi over', () => {
    const r = calculateWeeklyAllowance({ budget: 1_000_000, spentBeforeWeek: 1_200_000, spentThisWeek: 30_000, weekDays: 7, daysLeftFromWeekStart: 14 });
    expect(r).toEqual({ weekAllowance: 0, remainingThisWeek: 0, overWeekAmount: 30_000 });
  });

  it('angka besar: anggaran maksimum kontrak × 7 tetap bilangan bulat aman', () => {
    const r = calculateWeeklyAllowance({ budget: 100_000_000, spentBeforeWeek: 0, spentThisWeek: 0, weekDays: 7, daysLeftFromWeekStart: 31 });
    expect(Number.isSafeInteger(r.weekAllowance)).toBe(true);
    expect(r.weekAllowance).toBe(Math.floor((100_000_000 * 7) / 31));
  });
});
