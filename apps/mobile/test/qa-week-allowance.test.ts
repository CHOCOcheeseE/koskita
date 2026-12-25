import { toHome } from '../src/data/home/http-home-repository';
import { toBudget } from '../src/data/wallet/http-wallet-repository';
import { weekLine, weekRangeLabel, type WeeklyAllowance } from '../src/domain/wallet/wallet';
import {
  weekDetailText,
  weekHomeSpeech,
  weekHomeText,
  weekTitleText,
  weekWalletSpeech,
} from '../src/presentation/wallet/week-line-text';

/** QA DPT-08: kasus tepi di luar contoh 17.8 / 18.4. Angka diambil dari tes e2e backend QA. */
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

describe('QA weekRangeLabel: kalender khusus', () => {
  it('kabisat 28–29 Feb 2028', () => expect(weekRangeLabel('2028-02-28', '2028-02-29')).toBe('28–29 Feb'));
  it('Februari pas 4 minggu, potongan terakhir 22–28 Feb', () => expect(weekRangeLabel('2027-02-22', '2027-02-28')).toBe('22–28 Feb'));
  it('tanggal satu digit tanpa nol di depan', () => expect(weekRangeLabel('2027-08-02', '2027-08-08')).toBe('2–8 Agu'));
  it('semua 12 singkatan bulan sesuai 9.3', () => {
    const expected = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    expected.forEach((short, i) => {
      const mm = String(i + 1).padStart(2, '0');
      expect(weekRangeLabel(`2027-${mm}-10`, `2027-${mm}-10`)).toBe(`10 ${short}`);
    });
  });
});

describe('QA teks: hasil e2e backend sampai ke layar', () => {
  it('Minggu 23.59 (21–27 Des): D1 tinggal hari ini, label pembaca layar tanpa "1 hari lagi"', () => {
    const w = week({ weekStart: '2026-12-21', weekEnd: '2026-12-27', daysLeftInWeek: 1, spentBeforeWeek: 400000, weekAllowance: 731818, spentThisWeek: 50000, remainingThisWeek: 681818 });
    const line = weekLine(w)!;
    expect(weekTitleText(w)).toBe('Minggu ini (21–27 Des)');
    expect(weekDetailText(line)).toBe('sisa Rp681.818 dari Rp731.818 · tinggal hari ini');
    const speech = weekWalletSpeech(line, w);
    expect(speech).toBe('Minggu ini, 21 sampai 27 Desember: sisa 681 ribu 818 rupiah dari 731 ribu 818 rupiah, tinggal hari ini.');
    expect(speech).not.toContain('1 hari lagi');
  });

  it('Senin 00.00 (28–31 Des): 4 hari lagi', () => {
    const w = week({ weekStart: '2026-12-28', weekEnd: '2026-12-31', daysLeftInWeek: 4, weekAllowance: 1100000, spentThisWeek: 0, remainingThisWeek: 1100000, spentBeforeWeek: 450000 });
    expect(weekDetailText(weekLine(w)!)).toBe('sisa Rp1.100.000 dari Rp1.100.000 · 4 hari lagi');
  });

  it('anggaran jebol sebelum minggu ini, belanja hari ini 30.000 → over, bukan empty', () => {
    const w = week({ spentBeforeWeek: 2000000, weekAllowance: 0, spentThisWeek: 30000, remainingThisWeek: 0, overWeekAmount: 30000 });
    const line = weekLine(w)!;
    expect(line.kind).toBe('over');
    expect(weekHomeText(line)).toBe('! Lewat jatah minggu ini Rp30.000');
    expect(weekHomeSpeech(line)).toBe('Lewat jatah minggu ini 30 ribu rupiah.');
  });

  it('pas habis: sisa Rp0 tetap baris remaining, pembaca layar "nol rupiah"', () => {
    const w = week({ weekStart: '2027-01-01', weekEnd: '2027-01-03', daysLeftInWeek: 3, weekAllowance: 150000, spentThisWeek: 150000, remainingThisWeek: 0 });
    const line = weekLine(w)!;
    expect(weekDetailText(line)).toBe('sisa Rp0 dari Rp150.000 · 3 hari lagi');
    expect(weekHomeText(line)).toBe('Minggu ini sisa Rp0');
    expect(weekWalletSpeech(line, w)).toBe('Minggu ini, 1 sampai 3 Januari: sisa nol rupiah dari 150 ribu rupiah, 3 hari lagi termasuk hari ini.');
  });

  it('teks tidak pernah memuat tanda minus atau kata "Pekan"', () => {
    const samples = [week({}), week({ weekAllowance: 0, remainingThisWeek: 0, spentThisWeek: 0 }), week({ remainingThisWeek: 0, overWeekAmount: 1 })];
    for (const w of samples) {
      const line = weekLine(w)!;
      for (const text of [weekDetailText(line), weekHomeText(line), weekWalletSpeech(line, w), weekHomeSpeech(line)]) {
        expect(/[-−]|Pekan/.test(text)).toBe(false);
      }
    }
  });
});

describe('QA mapper: tidak mengubah DTO asli', () => {
  it('toBudget dan toHome membuat objek baru, DTO server tidak dimutasi', () => {
    const dto = { month: '2027-01', amount: 1, totalExpense: 0, remainingBudget: 1, overBudgetAmount: 0, today: null };
    const frozen = Object.freeze({ ...dto });
    expect(() => toBudget(frozen)).not.toThrow();
    expect('week' in frozen).toBe(false);
    const home = Object.freeze({
      date: '2027-01-06',
      budget: frozen,
      split: { hasGroups: false, totalIOwe: 0, totalOwedToMe: 0 },
      classesToday: [],
      upcomingTasks: [],
      dueShares: [],
    });
    expect(toHome(home).budget).toEqual({ ...dto, week: null });
  });
});
