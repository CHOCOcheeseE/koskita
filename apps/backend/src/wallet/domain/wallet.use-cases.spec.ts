import { FixedClock } from '../../common/domain/clock';
import { MemoryBudgetRepository, MemoryDb, MemoryTransactionRepository } from '../../../test/support/in-memory';
import { WalletUseCases } from './wallet.use-cases';

function setup(now: string) {
  const db = new MemoryDb();
  const clock = new FixedClock(new Date(now));
  return { uc: new WalletUseCases(new MemoryTransactionRepository(db), new MemoryBudgetRepository(db), clock), clock };
}

describe('WalletUseCases', () => {
  it('hari terakhir bulan: daysLeftIncludingToday 1, jatah = sisa anggaran penuh', async () => {
    const { uc } = setup('2026-11-30T05:00:00Z');
    await uc.createTransaction('u1', { type: 'expense', amount: 400_000, category: 'food', date: '2026-11-10' });
    await uc.createTransaction('u1', { type: 'expense', amount: 5_000, category: 'transport', date: '2026-11-30' });
    const s = await uc.setBudget('u1', '2026-11', 1_000_000);
    expect(s.today).toEqual({
      date: '2026-11-30',
      daysLeftIncludingToday: 1,
      spentBeforeToday: 400_000,
      spentToday: 5_000,
      dailyAllowance: 600_000,
      remainingToday: 595_000,
      overTodayAmount: 0,
    });
  });

  it('bulan lalu: today null; pemasukan tidak dihitung sebagai pengeluaran', async () => {
    const { uc, clock } = setup('2026-11-15T05:00:00Z');
    await uc.setBudget('u1', '2026-11', 1_000_000);
    await uc.createTransaction('u1', { type: 'income', amount: 2_000_000, category: 'allowance', date: '2026-11-01' });
    clock.set(new Date('2026-12-02T05:00:00Z'));
    const s = await uc.getBudgetStatus('u1', '2026-11');
    expect(s).toMatchObject({ totalExpense: 0, remainingBudget: 1_000_000, today: null });
    expect(await uc.currentBudgetStatus('u1')).toBeNull();
  });

  describe('jatah minggu ini (DPT-08a, arsitektur 17.7)', () => {
    it('no. 9: bulan lampau → today dan week null; bulan tanpa anggaran tetap 404 / null', async () => {
      const { uc, clock } = setup('2026-12-20T05:00:00Z');
      await uc.setBudget('u1', '2026-12', 1_500_000);
      clock.set(new Date('2027-01-06T05:00:00Z'));
      const s = await uc.getBudgetStatus('u1', '2026-12');
      expect(s.today).toBeNull();
      expect(s.week).toBeNull();
      await expect(uc.getBudgetStatus('u1', '2027-01')).rejects.toMatchObject({ status: 404, code: 'BUDGET_NOT_FOUND' });
      expect(await uc.currentBudgetStatus('u1')).toBeNull();
    });

    it('no. 10: transaksi 31 Des dan transaksi pengguna lain tidak ikut minggu Januari', async () => {
      const { uc, clock } = setup('2026-12-31T05:00:00Z');
      await uc.createTransaction('u1', { type: 'expense', amount: 300_000, category: 'food', date: '2026-12-31' });
      clock.set(new Date('2027-01-02T05:00:00Z'));
      await uc.createTransaction('u2', { type: 'expense', amount: 999_000, category: 'food', date: '2027-01-01' });
      await uc.createTransaction('u1', { type: 'expense', amount: 20_000, category: 'food', date: '2027-01-01' });
      const s = await uc.setBudget('u1', '2027-01', 1_550_000);
      expect(s.week).toEqual({
        weekStart: '2027-01-01',
        weekEnd: '2027-01-03',
        daysLeftInWeek: 2,
        spentBeforeWeek: 0,
        weekAllowance: 150_000,
        spentThisWeek: 20_000,
        remainingThisWeek: 130_000,
        overWeekAmount: 0,
      });
    });

    it('no. 13: Minggu 3 Jan 23.59.59 WIB masih minggu 1–3 Jan', async () => {
      const { uc } = setup('2027-01-03T16:59:59Z');
      const s = await uc.setBudget('u1', '2027-01', 1_550_000);
      expect(s.week).toMatchObject({ weekStart: '2027-01-01', weekEnd: '2027-01-03', daysLeftInWeek: 1 });
    });

    it('no. 14: Senin 4 Jan 00.00 WIB sudah minggu baru', async () => {
      const { uc } = setup('2027-01-03T17:00:00Z');
      const s = await uc.setBudget('u1', '2027-01', 1_550_000);
      expect(s.week).toMatchObject({ weekStart: '2027-01-04', weekEnd: '2027-01-10', daysLeftInWeek: 7 });
    });

    it('no. 15: jatah dibekukan di awal minggu; pengeluaran baru hanya mengurangi sisa; pemasukan tidak berpengaruh', async () => {
      const { uc } = setup('2027-01-06T05:00:00Z');
      await uc.createTransaction('u1', { type: 'expense', amount: 200_000, category: 'food', date: '2027-01-02' });
      await uc.createTransaction('u1', { type: 'expense', amount: 100_000, category: 'food', date: '2027-01-05' });
      const before = await uc.setBudget('u1', '2027-01', 1_550_000);
      expect(before.week).toMatchObject({ spentBeforeWeek: 200_000, weekAllowance: 337_500, spentThisWeek: 100_000, remainingThisWeek: 237_500 });

      await uc.createTransaction('u1', { type: 'expense', amount: 50_000, category: 'transport', date: '2027-01-06' });
      const afterExpense = await uc.getBudgetStatus('u1', '2027-01');
      expect(afterExpense.week).toMatchObject({ weekAllowance: 337_500, spentThisWeek: 150_000, remainingThisWeek: 187_500, overWeekAmount: 0 });

      await uc.createTransaction('u1', { type: 'income', amount: 500_000, category: 'allowance', date: '2027-01-02' });
      const afterIncome = await uc.getBudgetStatus('u1', '2027-01');
      expect(afterIncome.week).toEqual(afterExpense.week);
    });

    it('no. 3 lewat setBudget: nominal baru langsung dipakai', async () => {
      const { uc } = setup('2027-01-06T05:00:00Z');
      await uc.createTransaction('u1', { type: 'expense', amount: 200_000, category: 'food', date: '2027-01-02' });
      await uc.createTransaction('u1', { type: 'expense', amount: 100_000, category: 'food', date: '2027-01-05' });
      await uc.setBudget('u1', '2027-01', 1_550_000);
      const s = await uc.setBudget('u1', '2027-01', 1_830_000);
      expect(s.week).toMatchObject({ weekAllowance: 407_500, remainingThisWeek: 307_500 });
    });
  });

  it('catatan kosong disimpan null', async () => {
    const { uc } = setup('2026-11-15T05:00:00Z');
    const t = await uc.createTransaction('u1', { type: 'expense', amount: 1, category: 'food', date: '2026-11-15', note: '   ' });
    expect(t.note).toBeNull();
  });
});
