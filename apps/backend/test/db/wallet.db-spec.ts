import request from 'supertest';
import { createTestApp, TestApp } from '../support/app';
import { createDbTestApp, DbTestApp, expectError, registerUser, resetDatabase, Session } from './support/db-app';

/**
 * PMT-07 no. 4 + K135: skenario Dompet yang sama dijalankan ke repository memori dan ke PostgreSQL asli,
 * lalu hasilnya dibandingkan. Rabu 6 Januari 2027 12:00 WIB (contoh arsitektur 17.7 no. 2).
 */
const JAN_06_NOON = new Date('2027-01-06T05:00:00Z');

const EXPECTED_WEEK = {
  weekStart: '2027-01-04',
  weekEnd: '2027-01-10',
  daysLeftInWeek: 5,
  spentBeforeWeek: 200_000,
  weekAllowance: 337_500,
  spentThisWeek: 100_000,
  remainingThisWeek: 237_500,
  overWeekAmount: 0,
};

type Http = ReturnType<typeof request>;

/** Buang nilai yang memang beda antar penyimpanan (id acak, cap waktu, kursor yang memuat id). */
function normalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || k === 'createdAt' || k === 'updatedAt') continue;
      out[k] = k === 'nextCursor' ? v !== null : normalize(v);
    }
    return out;
  }
  return value;
}

async function runWalletScenario(http: Http, auth: { Authorization: string }): Promise<Record<string, unknown>> {
  const add = async (body: Record<string, unknown>) => (await http.post('/v1/wallet/transactions').set(auth).send(body).expect(201)).body;

  // Data contoh 17.7 no. 2: transaksi 31 Des dan pemasukan tidak ikut jatah minggu ini.
  await add({ type: 'expense', amount: 300_000, category: 'food', date: '2026-12-31' });
  await add({ type: 'expense', amount: 200_000, category: 'food', date: '2027-01-02' });
  await add({ type: 'expense', amount: 100_000, category: 'transport', date: '2027-01-05' });
  await add({ type: 'income', amount: 500_000, category: 'allowance', date: '2027-01-04' });

  const put = (await http.put('/v1/wallet/budgets/2027-01').set(auth).send({ amount: 1_550_000 }).expect(200)).body;

  // Ubah dan hapus transaksi.
  const leisure = await add({ type: 'expense', amount: 45_500, category: 'leisure', date: '2027-01-06', note: ' Bioskop ' });
  const study = await add({ type: 'expense', amount: 12_345, category: 'study', date: '2027-01-03' });
  const patched = (await http.patch(`/v1/wallet/transactions/${leisure.id}`).set(auth).send({ amount: 50_000, note: null }).expect(200)).body;
  await http.delete(`/v1/wallet/transactions/${study.id}`).set(auth).expect(204);
  await http.get(`/v1/wallet/transactions/${study.id}`).set(auth).expect(404);

  // Total di atas batas Int 32-bit (titik rawan 19.8 no. 4: SUM bigint).
  for (let day = 1; day <= 22; day++) {
    await add({ type: 'expense', amount: 100_000_000, category: 'housing_bills', date: `2026-10-${String(day).padStart(2, '0')}` });
  }

  return {
    put,
    created: leisure,
    patched,
    summary: (await http.get('/v1/wallet/months/2027-01/summary').set(auth).expect(200)).body,
    summaryDec: (await http.get('/v1/wallet/months/2026-12/summary').set(auth).expect(200)).body,
    summaryOct: (await http.get('/v1/wallet/months/2026-10/summary').set(auth).expect(200)).body,
    budget: (await http.get('/v1/wallet/budgets/2027-01').set(auth).expect(200)).body,
    list: (await http.get('/v1/wallet/transactions?month=2027-01').set(auth).expect(200)).body,
    page: (await http.get('/v1/wallet/transactions?month=2026-10&limit=5').set(auth).expect(200)).body,
    homeBudget: (await http.get('/v1/home/today').set(auth).expect(200)).body.budget,
  };
}

describe('Dompet (DB asli, K135)', () => {
  let db: DbTestApp;
  let mem: TestApp;
  let me: Session;
  let fromDb: Record<string, unknown>;
  let fromMemory: Record<string, unknown>;

  beforeAll(async () => {
    db = await createDbTestApp(JAN_06_NOON);
    await resetDatabase(db.prisma);
    mem = await createTestApp(JAN_06_NOON);

    me = await registerUser(db, 'Kos Mingguan');
    fromDb = await runWalletScenario(db.http, me.auth);
    const memUser = await registerUser(mem, 'Kos Mingguan');
    fromMemory = await runWalletScenario(mem.http, memUser.auth);
  });

  afterAll(async () => {
    await db?.close();
    await mem?.close();
  });

  it('jatah minggu ini sesuai contoh kontrak (DPT-08)', () => {
    expect((fromDb.put as { week: unknown }).week).toEqual(EXPECTED_WEEK);
  });

  it('hasil Prisma sama persis dengan hasil memori (tanpa id dan cap waktu)', () => {
    expect(normalize(fromDb)).toEqual(normalize(fromMemory));
  });

  it('ringkasan bulan: angka bulat rupiah, termasuk total di atas 2^31', () => {
    expect(fromDb.summary).toMatchObject({ month: '2027-01', totalIncome: 500_000, totalExpense: 350_000 });
    expect(fromDb.summaryOct).toEqual({
      month: '2026-10',
      totalIncome: 0,
      totalExpense: 2_200_000_000,
      expenseByCategory: [{ category: 'housing_bills', label: 'Kos & Tagihan', amount: 2_200_000_000, percent: 100 }],
    });
  });

  it('ubah transaksi: catatan di-trim saat dibuat, PATCH mengganti nominal dan mengosongkan catatan', () => {
    expect(fromDb.created).toMatchObject({ amount: 45_500, note: 'Bioskop', date: '2027-01-06', category: 'leisure' });
    expect(fromDb.patched).toMatchObject({ amount: 50_000, note: null, date: '2027-01-06', category: 'leisure' });
  });

  it('daftar bulan urut tanggal terbaru; paginasi kursor jalan di DB asli', async () => {
    const list = fromDb.list as { items: { date: string }[]; nextCursor: string | null };
    expect(list.items.map((i) => i.date)).toEqual(['2027-01-06', '2027-01-05', '2027-01-04', '2027-01-02']);
    const page = fromDb.page as { items: { date: string }[]; nextCursor: string };
    expect(page.items.map((i) => i.date)).toEqual(['2026-10-22', '2026-10-21', '2026-10-20', '2026-10-19', '2026-10-18']);
    const next = await db.http.get(`/v1/wallet/transactions?month=2026-10&limit=5&cursor=${page.nextCursor}`).set(me.auth).expect(200);
    expect(next.body.items.map((i: { date: string }) => i.date)).toEqual(['2026-10-17', '2026-10-16', '2026-10-15', '2026-10-14', '2026-10-13']);
  });

  it('kolom amount dan date di DB: bilangan bulat, tanggal tidak bergeser zona waktu', async () => {
    const rows = await db.prisma.transaction.findMany({ where: { userId: me.userId }, orderBy: { date: 'asc' } });
    expect(rows).toHaveLength(26);
    expect(rows.every((r) => Number.isInteger(r.amount) && r.amount > 0)).toBe(true);
    const dec31 = rows.find((r) => r.amount === 300_000)!;
    expect(dec31.date.toISOString()).toBe('2026-12-31T00:00:00.000Z');
    const budget = await db.prisma.budget.findMany({ where: { userId: me.userId } });
    expect(budget.map((b) => [b.month, b.amount])).toEqual([['2027-01', 1_550_000]]);
  });

  it('Beranda memakai anggaran yang sama dengan Dompet', () => {
    expect(fromDb.homeBudget).toEqual(fromDb.budget);
  });

  it('kategori acuan tetap ada setelah reset (wallet_categories tidak ikut dikosongkan)', async () => {
    const res = await db.http.get('/v1/wallet/categories').set(me.auth).expect(200);
    expect(res.body.items).toHaveLength(10);
    expectError((await db.http.get('/v1/wallet/budgets/2026-11').set(me.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
  });
});
