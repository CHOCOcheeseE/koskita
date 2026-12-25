import { ContractChecker } from './support/contract';
import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * QA DPT-08 (kontrak 1.5.0): kasus tepi BudgetStatus.week lewat HTTP.
 * Semua jam ditulis dalam UTC; WIB = UTC+7.
 */
const contract = new ContractChecker();

async function addExpense(t: TestApp, s: Session, amount: number, date: string): Promise<string> {
  const res = await t.http.post('/v1/wallet/transactions').set(s.auth).send({ type: 'expense', amount, category: 'food', date }).expect(201);
  return res.body.id;
}

async function walletWeek(t: TestApp, s: Session, month: string) {
  const res = await t.http.get(`/v1/wallet/budgets/${month}`).set(s.auth).expect(200);
  contract.check('GET', '/v1/wallet/budgets/{month}', 200, res.body);
  return res.body.week;
}

describe('QA jatah minggu: pergantian Minggu 23.59 → Senin 00.00 WIB', () => {
  // Minggu 27 Des 2026 23:59 WIB.
  const SUN_2359 = new Date('2026-12-27T16:59:00Z');
  const MON_0000 = new Date('2026-12-27T17:00:00Z');
  let t: TestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createTestApp(SUN_2359);
    me = await registerUser(t, 'Kos Malam');
    await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 1_550_000 }).expect(200);
    await addExpense(t, me, 400_000, '2026-12-01');
    await addExpense(t, me, 50_000, '2026-12-27');
  });

  afterAll(async () => {
    await t.close();
  });

  it('Minggu 23.59: potongan 21–27 Des, tinggal hari ini', async () => {
    t.clock.set(SUN_2359);
    expect(await walletWeek(t, me, '2026-12')).toEqual({
      weekStart: '2026-12-21',
      weekEnd: '2026-12-27',
      daysLeftInWeek: 1,
      spentBeforeWeek: 400_000,
      weekAllowance: 731_818, // floor(1.150.000 × 7 / 11)
      spentThisWeek: 50_000,
      remainingThisWeek: 681_818,
      overWeekAmount: 0,
    });
  });

  it('Senin 00.00: potongan pindah ke 28–31 Des, belanja hari Minggu masuk spentBeforeWeek', async () => {
    t.clock.set(MON_0000);
    expect(await walletWeek(t, me, '2026-12')).toEqual({
      weekStart: '2026-12-28',
      weekEnd: '2026-12-31',
      daysLeftInWeek: 4,
      spentBeforeWeek: 450_000,
      weekAllowance: 1_100_000, // potongan terakhir = seluruh sisa anggaran
      spentThisWeek: 0,
      remainingThisWeek: 1_100_000,
      overWeekAmount: 0,
    });
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    contract.check('GET', '/v1/home/today', 200, home.body);
    expect(home.body.budget.week.weekStart).toBe('2026-12-28');
  });
});

describe('QA jatah minggu: Senin dini hari WIB masih Minggu di UTC', () => {
  // Senin 4 Jan 2027 06:30 WIB = Minggu 3 Jan 23:30 UTC.
  let t: TestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createTestApp(new Date('2027-01-03T23:30:00Z'));
    me = await registerUser(t, 'Kos Subuh');
    await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_550_000 }).expect(200);
    await addExpense(t, me, 200_000, '2027-01-02');
    await addExpense(t, me, 20_000, '2027-01-04');
  });

  afterAll(async () => {
    await t.close();
  });

  it('server memakai tanggal WIB: potongan 4–10 Jan, transaksi 4 Jan masuk minggu ini', async () => {
    expect(await walletWeek(t, me, '2027-01')).toEqual({
      weekStart: '2027-01-04',
      weekEnd: '2027-01-10',
      daysLeftInWeek: 7,
      spentBeforeWeek: 200_000,
      weekAllowance: 337_500,
      spentThisWeek: 20_000,
      remainingThisWeek: 317_500,
      overWeekAmount: 0,
    });
  });
});

describe('QA jatah minggu: ganti bulan tengah minggu (Jumat 1 Jan 2027 00.00 WIB)', () => {
  let t: TestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createTestApp(new Date('2026-12-31T17:00:00Z'));
    me = await registerUser(t, 'Kos Tahun Baru');
  });

  afterAll(async () => {
    await t.close();
  });

  it('belum ada anggaran Januari → 404 di Dompet, Beranda budget null', async () => {
    expectError((await t.http.get('/v1/wallet/budgets/2027-01').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body.budget).toBeNull();
  });

  it('PUT Januari → potongan 1–3 Jan, jatah 150.000 (17.7 no. 1)', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_550_000 }).expect(200);
    contract.check('PUT', '/v1/wallet/budgets/{month}', 200, res.body);
    expect(res.body.week).toMatchObject({ weekStart: '2027-01-01', weekEnd: '2027-01-03', daysLeftInWeek: 3, weekAllowance: 150_000 });
  });

  it('PUT bulan lalu (Desember) sudah tidak bisa: 422 MONTH_NOT_EDITABLE', async () => {
    const res = await t.http.put('/v1/wallet/budgets/2026-12').set(me.auth).send({ amount: 1_000_000 }).expect(422);
    expectError(res.body, 'MONTH_NOT_EDITABLE');
  });
});

describe('QA jatah minggu: ubah dan hapus transaksi (Rabu 6 Jan 2027)', () => {
  let t: TestApp;
  let me: Session;
  let jan2: string;
  let jan5: string;

  beforeAll(async () => {
    t = await createTestApp(new Date('2027-01-06T05:00:00Z'));
    me = await registerUser(t, 'Kos Revisi');
    await t.http.put('/v1/wallet/budgets/2027-01').set(me.auth).send({ amount: 1_550_000 }).expect(200);
    jan2 = await addExpense(t, me, 200_000, '2027-01-02');
    jan5 = await addExpense(t, me, 100_000, '2027-01-05');
  });

  afterAll(async () => {
    await t.close();
  });

  it('nominal transaksi minggu ini diubah → jatah tetap (dibekukan), hanya sisa yang berubah', async () => {
    await t.http.patch(`/v1/wallet/transactions/${jan5}`).set(me.auth).send({ amount: 150_000 }).expect(200);
    expect(await walletWeek(t, me, '2027-01')).toMatchObject({
      spentBeforeWeek: 200_000,
      weekAllowance: 337_500,
      spentThisWeek: 150_000,
      remainingThisWeek: 187_500,
    });
  });

  it('tanggal transaksi dimundurkan ke sebelum weekStart → jatah minggu dihitung ulang', async () => {
    await t.http.patch(`/v1/wallet/transactions/${jan5}`).set(me.auth).send({ date: '2027-01-03' }).expect(200);
    expect(await walletWeek(t, me, '2027-01')).toMatchObject({
      spentBeforeWeek: 350_000,
      weekAllowance: 300_000, // floor(1.200.000 × 7 / 28)
      spentThisWeek: 0,
      remainingThisWeek: 300_000,
    });
  });

  it('transaksi dihapus → jatah kembali', async () => {
    await t.http.delete(`/v1/wallet/transactions/${jan5}`).set(me.auth).expect(204);
    expect(await walletWeek(t, me, '2027-01')).toMatchObject({ spentBeforeWeek: 200_000, weekAllowance: 337_500, spentThisWeek: 0 });
  });

  it('anggaran sudah jebol sebelum minggu ini → jatah 0, belanja hari ini jadi over, tetap lolos kontrak (tidak negatif)', async () => {
    await t.http.patch(`/v1/wallet/transactions/${jan2}`).set(me.auth).send({ amount: 2_000_000 }).expect(200);
    await addExpense(t, me, 30_000, '2027-01-06');
    expect(await walletWeek(t, me, '2027-01')).toEqual({
      weekStart: '2027-01-04',
      weekEnd: '2027-01-10',
      daysLeftInWeek: 5,
      spentBeforeWeek: 2_000_000,
      weekAllowance: 0,
      spentThisWeek: 30_000,
      remainingThisWeek: 0,
      overWeekAmount: 30_000,
    });
  });
});

describe('QA jatah minggu: tahun kabisat (Selasa 29 Feb 2028)', () => {
  let t: TestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createTestApp(new Date('2028-02-29T03:00:00Z'));
    me = await registerUser(t, 'Kos Kabisat');
    await t.http.put('/v1/wallet/budgets/2028-02').set(me.auth).send({ amount: 2_900_000 }).expect(200);
    await addExpense(t, me, 2_000_000, '2028-02-01');
  });

  afterAll(async () => {
    await t.close();
  });

  it('potongan 28–29 Feb, jatah = seluruh sisa anggaran', async () => {
    expect(await walletWeek(t, me, '2028-02')).toEqual({
      weekStart: '2028-02-28',
      weekEnd: '2028-02-29',
      daysLeftInWeek: 1,
      spentBeforeWeek: 2_000_000,
      weekAllowance: 900_000,
      spentThisWeek: 0,
      remainingThisWeek: 900_000,
      overWeekAmount: 0,
    });
  });
});
