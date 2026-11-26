import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/** PTG-06 tenggat bayar patungan (kontrak 1.2.0). */
describe('tenggat patungan (e2e)', () => {
  let t: TestApp;

  // Kamis 26 November 2026 10:00 WIB.
  const NOW = new Date('2026-11-26T03:00:00Z');

  beforeEach(async () => {
    t = await createTestApp(NOW);
  });

  afterEach(async () => {
    await t.close();
  });

  async function groupOf(owner: Session, others: Session[], name = 'Kos Melati'): Promise<{ id: string }> {
    const g = await t.http.post('/v1/groups').set(owner.auth).send({ name }).expect(201);
    for (const o of others) {
      await t.http.post('/v1/groups/join').set(o.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    }
    return g.body;
  }

  const bill = (s: Session, groupId: string, body: Record<string, unknown>) =>
    t.http.post(`/v1/groups/${groupId}/bills`).set(s.auth).send({ totalAmount: 20_000, splitMethod: 'equal', ...body });

  const home = async (s: Session) => (await t.http.get('/v1/home/today').set(s.auth).expect(200)).body;

  describe('createBill dueDate (PTG-06a)', () => {
    it('dengan dueDate: tersimpan, dueStatus dan daysLeft dihitung', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const res = await bill(a, g.id, { title: 'WiFi', dueDate: '2026-11-28' }).expect(201);
      expect(res.body).toMatchObject({ dueDate: '2026-11-28', dueStatus: 'due_soon', daysLeft: 2 });

      const got = await t.http.get(`/v1/bills/${res.body.id}`).set(b.auth).expect(200);
      expect(got.body).toMatchObject({ dueDate: '2026-11-28', dueStatus: 'due_soon', daysLeft: 2 });
      const list = await t.http.get(`/v1/groups/${g.id}/bills`).set(b.auth).expect(200);
      expect(list.body.items[0]).toMatchObject({ dueDate: '2026-11-28', dueStatus: 'due_soon', daysLeft: 2 });
    });

    it('tanpa dueDate atau null → dueDate null, dueStatus none, daysLeft null', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      for (const body of [{ title: 'Air' }, { title: 'Gas', dueDate: null }]) {
        const res = await bill(a, g.id, body).expect(201);
        expect(res.body).toMatchObject({ dueDate: null, dueStatus: 'none', daysLeft: null });
      }
    });

    it('batas: hari ini dan +366 hari diterima; kemarin, +367, tanggal mustahil, format salah ditolak 400', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const today = await bill(a, g.id, { title: 'Hari ini', dueDate: '2026-11-26' }).expect(201);
      expect(today.body).toMatchObject({ dueStatus: 'due_soon', daysLeft: 0 });
      const far = await bill(a, g.id, { title: 'Tahun depan', dueDate: '2027-11-27' }).expect(201);
      expect(far.body).toMatchObject({ dueStatus: 'upcoming', daysLeft: 366 });

      const cases: [unknown, string][] = [
        ['2026-11-25', 'Jatuh tempo tidak boleh sebelum hari ini'],
        ['2027-11-28', 'Jatuh tempo paling lama 366 hari dari hari ini'],
        ['2026-02-30', 'Format tanggal harus YYYY-MM-DD'],
        ['26-11-2026', 'Format tanggal harus YYYY-MM-DD'],
        [20261126, 'Format tanggal harus YYYY-MM-DD'],
      ];
      for (const [dueDate, message] of cases) {
        const res = await bill(a, g.id, { title: 'Salah', dueDate }).expect(400);
        expectErrorWithDetails(res.body, message);
      }
    });

    it('bukan anggota tetap 403 walau dueDate salah (akses dicek dulu)', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Cici');
      const g = await groupOf(a, [b]);
      expectError((await bill(c, g.id, { title: 'Nyusup', dueDate: '2020-01-01' }).expect(403)).body, 'NOT_GROUP_MEMBER');
    });
  });

  describe('dueStatus berubah sesuai hari WIB (PTG-06b)', () => {
    it('25 Nov 23:30 WIB → due_soon 0; 26 Nov 00:30 WIB → overdue -1; lunas semua → none', async () => {
      t.clock.set(new Date('2026-11-21T03:00:00Z'));
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const created = await bill(a, g.id, { title: 'Listrik', dueDate: '2026-11-25' }).expect(201);
      expect(created.body).toMatchObject({ dueStatus: 'upcoming', daysLeft: 4 });
      // Token akses ikut jam palsu, jadi perbarui token tiap kali jam dimajukan.
      let refreshToken = a.refreshToken;
      let auth = a.auth;
      const moveTo = async (iso: string) => {
        t.clock.set(new Date(iso));
        const r = await t.http.post('/v1/auth/refresh').send({ refreshToken }).expect(200);
        refreshToken = r.body.refreshToken;
        auth = { Authorization: `Bearer ${r.body.accessToken}` };
      };
      const get = async () => (await t.http.get(`/v1/bills/${created.body.id}`).set(auth).expect(200)).body;

      await moveTo('2026-11-25T16:30:00Z');
      expect(await get()).toMatchObject({ dueStatus: 'due_soon', daysLeft: 0 });
      await moveTo('2026-11-25T17:30:00Z');
      expect(await get()).toMatchObject({ dueStatus: 'overdue', daysLeft: -1 });

      const budiShare = created.body.shares.find((s: { user: { userId: string } }) => s.user.userId === b.userId);
      const confirmed = await t.http.post(`/v1/bills/${created.body.id}/shares/${budiShare.id}/confirm`).set(auth).expect(200);
      expect(confirmed.body).toMatchObject({ status: 'settled', dueDate: '2026-11-25', dueStatus: 'none', daysLeft: null });
    });
  });

  describe('Beranda dueShares (PTG-06c)', () => {
    it('kosong kalau tidak ada bagian bertenggat', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      await bill(a, g.id, { title: 'Tanpa tenggat' }).expect(201);
      expect((await home(b)).dueShares).toEqual([]);
    });

    it('maks 3, urut dueDate lalu createdAt; bentuk DueShare lengkap', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b], 'Kos Mawar');
      t.clock.set(new Date('2026-11-20T03:00:00Z'));
      await bill(a, g.id, { title: 'Lewat tempo', dueDate: '2026-11-22' }).expect(201);
      t.clock.set(NOW);
      await bill(a, g.id, { title: 'Jauh', dueDate: '2026-12-20' }).expect(201);
      await bill(a, g.id, { title: 'Besok A', dueDate: '2026-11-27' }).expect(201);
      await bill(a, g.id, { title: 'Besok B', dueDate: '2026-11-27' }).expect(201);
      await bill(a, g.id, { title: 'Tanpa tenggat' }).expect(201);

      const s = await home(b);
      expect(s.dueShares.map((d: { billTitle: string }) => d.billTitle)).toEqual(['Lewat tempo', 'Besok A', 'Besok B']);
      expect(s.dueShares[0]).toEqual({
        shareId: expect.any(String),
        billId: expect.any(String),
        groupId: g.id,
        groupName: 'Kos Mawar',
        billTitle: 'Lewat tempo',
        amount: 10_000,
        dueDate: '2026-11-22',
        dueStatus: 'overdue',
        daysLeft: -4,
      });
      expect(s.dueShares[1]).toMatchObject({ dueStatus: 'due_soon', daysLeft: 1 });
      // Tidak memengaruhi total patungan (5 tagihan x 10.000, termasuk yang tanpa tenggat).
      expect(s.split).toEqual({ hasGroups: true, totalIOwe: 50_000, totalOwedToMe: 0 });
    });

    it('bagian pembayar, bagian menunggu_konfirmasi, dan tagihan settled tidak muncul', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Cici');
      const g = await groupOf(a, [b, c]);
      const waiting = await bill(a, g.id, { title: 'Ditandai bayar', totalAmount: 30_000, dueDate: '2026-11-27' }).expect(201);
      const settled = await bill(a, g.id, { title: 'Lunas', totalAmount: 30_000, participantIds: [a.userId, b.userId], dueDate: '2026-11-27' }).expect(201);
      const share = (body: { shares: { id: string; user: { userId: string } }[] }) => body.shares.find((s) => s.user.userId === b.userId)!.id;
      await t.http.post(`/v1/bills/${waiting.body.id}/shares/${share(waiting.body)}/mark-paid`).set(b.auth).expect(200);
      await t.http.post(`/v1/bills/${settled.body.id}/shares/${share(settled.body)}/confirm`).set(a.auth).expect(200);

      expect((await home(a)).dueShares).toEqual([]);
      expect((await home(b)).dueShares).toEqual([]);
      // Cici masih belum bayar di tagihan pertama.
      expect((await home(c)).dueShares.map((d: { billTitle: string }) => d.billTitle)).toEqual(['Ditandai bayar']);
    });

    it('keluar grup → bagian grup itu tidak muncul lagi', async () => {
      const a = await registerUser(t, 'Ana');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      // Budi utang 10.000 ke Ana (bertenggat), Ana utang 10.000 ke Budi: netto 0, Budi boleh keluar
      // padahal bagian `belum_bayar`-nya di tagihan pertama masih tercatat.
      await bill(a, g.id, { title: 'Sewa', dueDate: '2026-11-30' }).expect(201);
      await bill(b, g.id, { title: 'Galon', payerId: b.userId }).expect(201);
      expect((await home(b)).dueShares).toHaveLength(1);

      await t.http.post(`/v1/groups/${g.id}/leave`).set(b.auth).expect(204);
      expect((await home(b)).dueShares).toEqual([]);
    });
  });
});

function expectErrorWithDetails(body: unknown, message: string): void {
  expectError(body, 'VALIDATION_FAILED');
  expect((body as { error: { details: Record<string, string> } }).error.details).toEqual({ dueDate: message });
}
