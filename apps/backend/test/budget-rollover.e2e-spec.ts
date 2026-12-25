import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * DPT-07 (kontrak 1.4.1): pergantian bulan anggaran.
 * Backend tidak berubah; tes ini mengunci perilaku yang dipakai mobile:
 * bulan lalu tetap bisa dibaca (today = null), PUT bulan lalu ditolak 422,
 * dan bulan baru bisa diisi dengan angka bulan lalu.
 */
describe('anggaran saat bulan berganti (e2e, DPT-07)', () => {
  // 31 Desember 2026 23:55 WIB.
  const DEC_31_2355 = new Date('2026-12-31T16:55:00Z');
  // 1 Januari 2027 00:05 WIB (contoh arsitektur 15.7 no. 1).
  const JAN_01_0005 = new Date('2026-12-31T17:05:00Z');

  let t: TestApp;
  let me: Session;
  let other: Session;
  let decemberAtYearEnd: Record<string, unknown>;

  beforeAll(async () => {
    t = await createTestApp(DEC_31_2355);
    me = await registerUser(t, 'Kos Desember');
    other = await registerUser(t, 'Tetangga Kos');

    await t.http
      .post('/v1/wallet/transactions')
      .set(me.auth)
      .send({ type: 'expense', amount: 1_620_000, category: 'food', date: '2026-12-15' })
      .expect(201);
    const put = await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 1_500_000 }).expect(200);
    decemberAtYearEnd = put.body;
    expect(put.body).toMatchObject({ month: '2026-12', amount: 1_500_000, totalExpense: 1_620_000, overBudgetAmount: 120_000, remainingBudget: 0 });
    expect(put.body.today).toMatchObject({ date: '2026-12-31', daysLeftIncludingToday: 1 });

    t.clock.set(JAN_01_0005);
  });

  afterAll(async () => {
    await t.close();
  });

  it('GET bulan lalu → 200 dengan today null, angka kilas sama seperti akhir Desember', async () => {
    const res = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    const { today: _today, week: _week, ...rest } = decemberAtYearEnd;
    expect(res.body).toEqual({ ...rest, today: null, week: null });
  });

  it('GET bulan berjalan sebelum diatur → 404 BUDGET_NOT_FOUND, Beranda budget null', async () => {
    expectError((await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body).toMatchObject({ date: '2027-01-01', budget: null });
  });

  it('PUT bulan lalu (form dibuka 23:55, disimpan 00:05) → 422 MONTH_NOT_EDITABLE, Desember tidak berubah', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 2_000_000 }).expect(422);
    expectError(res.body, 'MONTH_NOT_EDITABLE');
    const after = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    expect(after.body.amount).toBe(1_500_000);
    expectError((await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
  });

  it('anggaran bulan lalu orang lain tidak terbaca → 404', async () => {
    expectError((await t.http.get('/v1/wallet/budgets/2026-12').set(other.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
  });

  it('"Pakai lagi": PUT bulan berjalan dengan angka Desember → 200, jatah harian Januari, Beranda ikut terisi', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_500_000 }).expect(200);
    expect(res.body).toMatchObject({ month: '2027-01', amount: 1_500_000, totalExpense: 0, overBudgetAmount: 0, remainingBudget: 1_500_000 });
    expect(res.body.today).toMatchObject({ date: '2027-01-01', daysLeftIncludingToday: 31, spentBeforeToday: 0, spentToday: 0 });
    expect(res.body.today.dailyAllowance).toBe(Math.floor(1_500_000 / 31));

    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body.budget).toEqual(res.body);

    const december = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    expect(december.body).toMatchObject({ amount: 1_500_000, today: null });
  });
});
