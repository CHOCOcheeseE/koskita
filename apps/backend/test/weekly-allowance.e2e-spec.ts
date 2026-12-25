import { ContractChecker } from './support/contract';
import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * DPT-08 (kontrak 1.5.0): jatah minggu ini di BudgetStatus.week.
 * Rabu 6 Januari 2027 12:00 WIB, contoh arsitektur 17.7 no. 2.
 */
describe('jatah minggu ini (e2e, DPT-08)', () => {
  const JAN_06_NOON = new Date('2027-01-06T05:00:00Z');
  const contract = new ContractChecker();

  let t: TestApp;
  let me: Session;
  let other: Session;

  beforeAll(async () => {
    t = await createTestApp(JAN_06_NOON);
    me = await registerUser(t, 'Kos Mingguan');
    other = await registerUser(t, 'Tetangga Kos');
    // Anggaran bulan lampau (tidak bisa lewat PUT karena bukan bulan berjalan).
    t.db.budgets.set(`${me.userId}|2026-12`, 1_500_000);

    const add = (s: Session, body: Record<string, unknown>) => t.http.post('/v1/wallet/transactions').set(s.auth).send(body).expect(201);
    await add(me, { type: 'expense', amount: 300_000, category: 'food', date: '2026-12-31' });
    await add(me, { type: 'expense', amount: 200_000, category: 'food', date: '2027-01-02' });
    await add(me, { type: 'expense', amount: 100_000, category: 'transport', date: '2027-01-05' });
    await add(me, { type: 'income', amount: 500_000, category: 'allowance', date: '2027-01-04' });
    await add(other, { type: 'expense', amount: 999_000, category: 'food', date: '2027-01-05' });
  });

  afterAll(async () => {
    await t.close();
  });

  const expectedWeek = {
    weekStart: '2027-01-04',
    weekEnd: '2027-01-10',
    daysLeftInWeek: 5,
    spentBeforeWeek: 200_000,
    weekAllowance: 337_500,
    spentThisWeek: 100_000,
    remainingThisWeek: 237_500,
    overWeekAmount: 0,
  };

  it('PUT bulan berjalan → 200 dengan week sesuai kontrak; transaksi 31 Des, pemasukan, dan pengguna lain tidak ikut', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_550_000 }).expect(200);
    contract.check('PUT', '/v1/wallet/budgets/{month}', 200, res.body);
    expect(res.body.week).toEqual(expectedWeek);
  });

  it('GET bulan berjalan → week sama', async () => {
    const res = await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(200);
    contract.check('GET', '/v1/wallet/budgets/{month}', 200, res.body);
    expect(res.body.week).toEqual(expectedWeek);
  });

  it('GET /home/today → budget.week ikut terisi dan sama dengan Dompet', async () => {
    const wallet = await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(200);
    const res = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    contract.check('GET', '/v1/home/today', 200, res.body);
    expect(res.body.budget.week).toEqual(expectedWeek);
    expect(res.body.budget).toEqual(wallet.body);
  });

  it('PUT dengan nominal baru → week langsung memakai nominal baru (17.7 no. 3)', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_830_000 }).expect(200);
    expect(res.body.week).toMatchObject({ weekAllowance: 407_500, remainingThisWeek: 307_500 });
  });

  it('GET bulan lampau → key week tetap ada dengan nilai null', async () => {
    const res = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    contract.check('GET', '/v1/wallet/budgets/{month}', 200, res.body);
    expect(res.body).toHaveProperty('week', null);
    expect(res.body.today).toBeNull();
  });

  it('pengguna lain tanpa anggaran → 404 BUDGET_NOT_FOUND, Beranda budget null', async () => {
    expectError((await t.http.get('/v1/wallet/budgets/2027-01').set(other.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
    const home = await t.http.get('/v1/home/today').set(other.auth).expect(200);
    expect(home.body.budget).toBeNull();
  });
});
