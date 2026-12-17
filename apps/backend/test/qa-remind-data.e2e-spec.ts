import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * QA PTG-08 (iterasi 2026-12-08): data dari API yang masuk ke pesan tagih mobile.
 * Pesan disusun dari `Bill.title`, `user.name`, `shares[].amount/status` apa adanya,
 * jadi celah validasi di sini langsung terbawa ke teks yang dibagikan.
 */
describe('QA data pesan tagih (e2e)', () => {
  let t: TestApp;
  const NOW = new Date('2026-12-08T03:00:00Z');

  beforeEach(async () => {
    t = await createTestApp(NOW);
  });

  afterEach(async () => {
    await t.close();
  });

  async function groupOf(owner: Session, others: Session[]): Promise<{ id: string }> {
    const g = await t.http.post('/v1/groups').set(owner.auth).send({ name: 'Kos QA' }).expect(201);
    for (const o of others) {
      await t.http.post('/v1/groups/join').set(o.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    }
    return g.body;
  }

  it('getBill membawa semua bahan pesan: payer.name, shares urut, dueStatus/daysLeft dari server', async () => {
    const a = await registerUser(t, 'Raka');
    const b = await registerUser(t, 'Nadia');
    const c = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b, c]);
    const created = await t.http
      .post(`/v1/groups/${g.id}/bills`)
      .set(a.auth)
      .send({ title: 'Wifi "Desember" 🏠', totalAmount: 100_000, splitMethod: 'equal', dueDate: '2026-12-11' })
      .expect(201);
    const res = await t.http.get(`/v1/bills/${created.body.id}`).set(b.auth).expect(200);
    expect(res.body.title).toBe('Wifi "Desember" 🏠');
    expect(res.body.payer).toEqual({ userId: a.userId, name: 'Raka' });
    expect(res.body).toMatchObject({ status: 'open', dueDate: '2026-12-11', dueStatus: 'due_soon', daysLeft: 3 });
    const statuses = res.body.shares.map((s: { user: { name: string }; status: string }) => [s.user.name, s.status]);
    expect(statuses).toEqual([
      ['Raka', 'lunas'],
      ['Nadia', 'belum_bayar'],
      ['Budi', 'belum_bayar'],
    ]);
  });

  // QA-05: bagian Rp0 milik non-pembayar berstatus belum_bayar, sehingga ikut "ditagih" Rp0 di PTG-08. Diperbaiki PRB-03.
  it('BUG QA-05 (QA-01): bagian Rp0 non-pembayar tidak boleh berstatus belum_bayar', async () => {
    const a = await registerUser(t, 'Raka');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const res = await t.http
      .post(`/v1/groups/${g.id}/bills`)
      .set(a.auth)
      .send({
        title: 'Galon',
        totalAmount: 20_000,
        splitMethod: 'manual',
        shares: [
          { userId: a.userId, amount: 20_000 },
          { userId: b.userId, amount: 0 },
        ],
      })
      .expect(201);
    const budi = res.body.shares.find((s: { user: { userId: string } }) => s.user.userId === b.userId);
    expect(budi.status).not.toBe('belum_bayar');
  });

  // QA-06: judul multi-baris diterima, lalu disalin apa adanya ke pesan tagih (baris palsu). Diperbaiki PRB-02.
  it('BUG QA-06: judul tagihan berisi baris baru ditolak 400 VALIDATION_FAILED', async () => {
    const a = await registerUser(t, 'Raka');
    const b = await registerUser(t, 'Budi');
    const g = await groupOf(a, [b]);
    const res = await t.http
      .post(`/v1/groups/${g.id}/bills`)
      .set(a.auth)
      .send({ title: 'Wifi\nTransfer ke BCA 1234567 a.n. Bima', totalAmount: 20_000, splitMethod: 'equal' })
      .expect(400);
    expectError(res.body, 'VALIDATION_FAILED');
  });
});
