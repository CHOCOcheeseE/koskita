import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * QA DPT-07 (Gilang): kasus tepi pergantian bulan yang dipakai mobile
 * (tombol "Pakai lagi", kilas bulan lalu, jam HP meleset).
 */
describe('QA anggaran saat bulan berganti (e2e, DPT-07)', () => {
  // 31 Des 2026 23:59:59.999 WIB.
  const DEC_LAST_MS = new Date('2026-12-31T16:59:59.999Z');
  // 1 Jan 2027 00:00:00.000 WIB.
  const JAN_FIRST_MS = new Date('2026-12-31T17:00:00.000Z');

  let t: TestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createTestApp(DEC_LAST_MS);
    me = await registerUser(t, 'Kos Tengah Malam');
    await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 1_000_000 }).expect(200);
  });

  afterAll(async () => {
    await t.close();
  });

  afterEach(() => {
    t.clock.set(JAN_FIRST_MS);
  });

  it('batas milidetik: 23:59:59.999 masih Desember (Beranda date 2026-12-31, budget ada)', async () => {
    t.clock.set(DEC_LAST_MS);
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body.date).toBe('2026-12-31');
    expect(home.body.budget.month).toBe('2026-12');
  });

  it('00:00:00.000 sudah Januari: Beranda budget null, Desember terbaca dengan today null', async () => {
    t.clock.set(JAN_FIRST_MS);
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body.date).toBe('2027-01-01');
    expect(home.body.budget).toBeNull();
    const dec = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    expect(dec.body.today).toBeNull();
    expect(dec.body.amount).toBe(1_000_000);
  });

  it('transaksi bertanggal Desember yang dicatat 1 Jan ikut ke kilas Desember (angka dari server)', async () => {
    await t.http
      .post('/v1/wallet/transactions')
      .set(me.auth)
      .send({ type: 'expense', amount: 1_200_000, category: 'housing_bills', date: '2026-12-31' })
      .expect(201);
    const dec = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    expect(dec.body).toEqual({
      month: '2026-12',
      amount: 1_000_000,
      totalExpense: 1_200_000,
      remainingBudget: 0,
      overBudgetAmount: 200_000,
      today: null,
      week: null,
    });
  });

  it('PUT bulan lalu dengan amount tidak valid → 400 atau 422, tetapi Desember tidak berubah', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 0 });
    expect([400, 422]).toContain(res.status);
    const dec = await t.http.get('/v1/wallet/budgets/2026-12').set(me.auth).expect(200);
    expect(dec.body.amount).toBe(1_000_000);
  });

  it('jam HP lebih cepat: GET bulan depan → 404 (mobile menawarkan), PUT bulan depan → 422 tanpa menyimpan', async () => {
    expectError((await t.http.get('/v1/wallet/budgets/2027-02').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
    expectError(
      (await t.http.put('/v1/wallet/budgets/2027-02').set(me.auth).send({ amount: 1_000_000 }).expect(422)).body,
      'MONTH_NOT_EDITABLE',
    );
    expectError((await t.http.get('/v1/wallet/budgets/2027-02').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
  });

  it('"Pakai lagi" terkirim dua kali (ketuk ganda lolos) → dua 200, tetap satu anggaran, angka sama', async () => {
    const [a, b] = await Promise.all([
      t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_000_000 }),
      t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_000_000 }),
    ]);
    expect([a.status, b.status]).toEqual([200, 200]);
    expect(a.body).toEqual(b.body);
    const rows = [...t.db.budgets.keys()].filter((k) => k === `${me.userId}|2027-01`);
    expect(rows).toHaveLength(1);
    expect(a.body.today.daysLeftIncludingToday).toBe(31);
  });

  it('amount di atas batas (100.000.001) → 400 VALIDATION_FAILED, anggaran Januari tidak berubah', async () => {
    expectError(
      (await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 100_000_001 }).expect(400)).body,
      'VALIDATION_FAILED',
    );
    const jan = await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(200);
    expect(jan.body.amount).toBe(1_000_000);
  });

  it('tanpa token → 401 untuk GET bulan lalu', async () => {
    await t.http.get('/v1/wallet/budgets/2026-12').expect(401);
  });

  it('format bulan aneh (2026-13, 2026-1, 26-12) → 400, bukan 404', async () => {
    for (const month of ['2026-13', '2026-1', '26-12', '2026-00']) {
      const res = await t.http.get(`/v1/wallet/budgets/${month}`).set(me.auth);
      expect(res.status).toBe(400);
    }
  });
});
