import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/** QA PTG-06: kasus tepi tenggat patungan (kontrak 1.2.0). */
describe('QA tenggat patungan (e2e)', () => {
  let t: TestApp;
  // Kamis 26 November 2026 10:00 WIB.
  const NOW = new Date('2026-11-26T03:00:00Z');

  beforeEach(async () => {
    t = await createTestApp(NOW);
  });

  afterEach(async () => {
    await t.close();
  });

  async function groupOf(owner: Session, others: Session[]): Promise<{ id: string; inviteCode: string }> {
    const g = await t.http.post('/v1/groups').set(owner.auth).send({ name: 'Kos QA' }).expect(201);
    for (const o of others) {
      await t.http.post('/v1/groups/join').set(o.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    }
    return g.body;
  }

  const bill = (s: Session, groupId: string, body: Record<string, unknown>) =>
    t.http.post(`/v1/groups/${groupId}/bills`).set(s.auth).send({ title: 'Tagihan QA', totalAmount: 20_000, splitMethod: 'equal', ...body });

  const home = async (s: Session) => (await t.http.get('/v1/home/today').set(s.auth).expect(200)).body;

  it('dueDate dengan input aneh ditolak 400 VALIDATION_FAILED + details.dueDate', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const weird: unknown[] = ['', ' 2026-11-30', '2026-11-30 ', '2026-11-30T00:00:00Z', '2026-13-01', '2026-11-31', '0000-00-00', true, {}, ['2026-11-30']];
    for (const dueDate of weird) {
      const res = await bill(a, g.id, { dueDate }).expect(400);
      expectError(res.body, 'VALIDATION_FAILED');
      expect(res.body.error.details).toHaveProperty('dueDate');
    }
  });

  it('batas hari WIB: 26 Nov 00:30 WIB (25 Nov 17:30 UTC) dueDate 26 Nov diterima, 25 Nov ditolak', async () => {
    t.clock.set(new Date('2026-11-25T17:30:00Z'));
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const ok = await bill(a, g.id, { dueDate: '2026-11-26' }).expect(201);
    expect(ok.body).toMatchObject({ dueStatus: 'due_soon', daysLeft: 0 });
    const bad = await bill(a, g.id, { dueDate: '2026-11-25' }).expect(400);
    expect(bad.body.error.details).toEqual({ dueDate: 'Jatuh tempo tidak boleh sebelum hari ini' });
  });

  it('tahun kabisat: 28 Feb 2027 + 366 hari = 29 Feb 2028 diterima, 1 Mar 2028 ditolak', async () => {
    t.clock.set(new Date('2027-02-28T03:00:00Z'));
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const ok = await bill(a, g.id, { dueDate: '2028-02-29' }).expect(201);
    expect(ok.body).toMatchObject({ dueStatus: 'upcoming', daysLeft: 366 });
    await bill(a, g.id, { dueDate: '2028-03-01' }).expect(400);
  });

  it('daysLeft 4 = upcoming, 3 = due_soon (batas DUE_SOON_DAYS)', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    expect((await bill(a, g.id, { dueDate: '2026-11-30' }).expect(201)).body).toMatchObject({ dueStatus: 'upcoming', daysLeft: 4 });
    expect((await bill(a, g.id, { dueDate: '2026-11-29' }).expect(201)).body).toMatchObject({ dueStatus: 'due_soon', daysLeft: 3 });
  });

  it('dueDate salah tetap 400 walau bagian manual juga salah (400 sebelum 422)', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const res = await bill(a, g.id, {
      splitMethod: 'manual',
      shares: [
        { userId: a.userId, amount: 1 },
        { userId: b.userId, amount: 1 },
      ],
      dueDate: '2020-01-01',
    }).expect(400);
    expect(res.body.error.details).toEqual({ dueDate: 'Jatuh tempo tidak boleh sebelum hari ini' });
  });

  it('pengguna di dua grup: dueShares lintas grup diurut dueDate, maks 3, tanpa bagian orang lain', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const c = await registerUser(t, 'Cici');
    const g1 = await groupOf(a, [b]);
    const g2 = await groupOf(c, [b]);
    await bill(a, g1.id, { title: 'G1 Desember', dueDate: '2026-12-15' }).expect(201);
    await bill(c, g2.id, { title: 'G2 Besok', dueDate: '2026-11-27' }).expect(201);
    await bill(a, g1.id, { title: 'G1 Hari ini', dueDate: '2026-11-26' }).expect(201);
    await bill(c, g2.id, { title: 'G2 Januari', dueDate: '2027-01-05' }).expect(201);

    const s = await home(b);
    expect(s.dueShares.map((d: { billTitle: string }) => d.billTitle)).toEqual(['G1 Hari ini', 'G2 Besok', 'G1 Desember']);
    // Ana dan Cici pembayar → bagian mereka lunas, tidak ada baris.
    expect((await home(a)).dueShares).toEqual([]);
    expect((await home(c)).dueShares).toEqual([]);
  });

  it('reject mengembalikan bagian ke belum_bayar → muncul lagi di dueShares', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const created = await bill(a, g.id, { dueDate: '2026-11-28' }).expect(201);
    const share = created.body.shares.find((s: { user: { userId: string } }) => s.user.userId === b.userId);
    await t.http.post(`/v1/bills/${created.body.id}/shares/${share.id}/mark-paid`).set(b.auth).expect(200);
    expect((await home(b)).dueShares).toEqual([]);
    await t.http.post(`/v1/bills/${created.body.id}/shares/${share.id}/reject`).set(a.auth).expect(200);
    expect((await home(b)).dueShares).toHaveLength(1);
  });

  it('hapus tagihan bertenggat → hilang dari dueShares', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const created = await bill(a, g.id, { dueDate: '2026-11-28' }).expect(201);
    expect((await home(b)).dueShares).toHaveLength(1);
    await t.http.delete(`/v1/bills/${created.body.id}`).set(a.auth).expect(204);
    expect((await home(b)).dueShares).toEqual([]);
  });

  // BUG QA-01 (laporan QA iterasi 2026-11-26): saat ini Rp0 ikut tampil. Ganti ke `it` setelah diperbaiki.
  it.failing('bagian manual Rp0 milik non-pembayar tidak tampil sebagai "Patungan jatuh tempo"', async () => {
    const a = await registerUser(t, 'Ana');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const created = await bill(a, g.id, {
      splitMethod: 'manual',
      shares: [
        { userId: a.userId, amount: 20_000 },
        { userId: b.userId, amount: 0 },
      ],
      dueDate: '2026-11-26',
    }).expect(201);
    // Budi tidak berutang apa pun: Beranda tidak boleh menyuruhnya membayar Rp0.
    const s = await home(b);
    expect(s.split.totalIOwe).toBe(0);
    expect(s.dueShares.filter((d: { billId: string }) => d.billId === created.body.id)).toEqual([]);
  });
});
