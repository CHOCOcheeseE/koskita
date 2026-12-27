import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/** Paket "Pesan tagih aman" (iterasi 2026-12-16): PRB-02 validasi teks satu baris, PRB-03 bagian Rp0. */
const MSG = 'Tidak boleh berisi baris baru atau karakter tersembunyi';
const ch = (code: number) => String.fromCodePoint(code);

describe('Pesan tagih aman (e2e)', () => {
  let t: TestApp;

  beforeEach(async () => {
    t = await createTestApp(new Date('2026-12-16T03:00:00Z'));
  });

  afterEach(async () => {
    await t.close();
  });

  async function groupOf(owner: Session, others: Session[]): Promise<{ id: string; inviteCode: string }> {
    const g = await t.http.post('/v1/groups').set(owner.auth).send({ name: 'Kos Melati' }).expect(201);
    for (const o of others) {
      await t.http.post('/v1/groups/join').set(o.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    }
    return g.body;
  }

  describe('PRB-02: tolak baris baru dan karakter tersembunyi', () => {
    const bad: [string, string][] = [
      ['baris baru', 'Wifi\nTransfer ke BCA'],
      ['tab', 'Wifi\tDes'],
      ['U+2028', `Wifi${ch(0x2028)}Des`],
      ['U+202E', `Kos${ch(0x202e)}Xyz`],
      ['C1 U+0085', `Kos${ch(0x85)}Xyz`],
      ['U+200B (K154)', `Wifi${ch(0x200b)}Des`],
    ];

    it.each(bad)('daftar akun: nama berisi %s → 400', async (_l, name) => {
      const res = await t.http
        .post('/v1/auth/register')
        .send({ email: `prb-${Date.now()}-${Math.random()}@kampus.ac.id`, password: 'rahasia123', name })
        .expect(400);
      expectValidation(res.body, 'name');
    });

    it.each(bad)('ubah profil: nama berisi %s → 400', async (_l, name) => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.patch('/v1/me').set(a.auth).send({ name }).expect(400);
      expectValidation(res.body, 'name');
    });

    it.each(bad)('buat grup: nama berisi %s → 400', async (_l, name) => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.post('/v1/groups').set(a.auth).send({ name }).expect(400);
      expectValidation(res.body, 'name');
    });

    it.each(bad)('buat tagihan: judul berisi %s → 400', async (_l, title) => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({ title, totalAmount: 20_000, splitMethod: 'equal' })
        .expect(400);
      expectValidation(res.body, 'title');
    });

    it('emoji, emoji ZWJ, dan tanda kutip tetap diterima', async () => {
      const family = `${ch(0x1f468)}${ch(0x200d)}${ch(0x1f469)}${ch(0x200d)}${ch(0x1f467)}`;
      const a = await registerUser(t, `Raka ${family}`);
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const title = `Wifi "Des" ${ch(0x1f3e0)}`;
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({ title, totalAmount: 20_000, splitMethod: 'equal' })
        .expect(201);
      expect(res.body.title).toBe(title);
      await t.http.patch('/v1/me').set(a.auth).send({ name: `Nadia ${family}` }).expect(200);
    });

    it('K154: U+FEFF/U+2060/U+061C di tengah ditolak, ZWNJ dan emoji ZWJ diterima', async () => {
      const a = await registerUser(t, 'Raka');
      for (const c of [0xfeff, 0x2060, 0x61c]) {
        const res = await t.http.post('/v1/groups').set(a.auth).send({ name: `Kos${ch(c)}Melati` }).expect(400);
        expectValidation(res.body, 'name');
      }
      const persian = [0x645, 0x6cc, 0x200c, 0x62e, 0x648, 0x627, 0x647, 0x645].map(ch).join('');
      const zwnj = await t.http.post('/v1/groups').set(a.auth).send({ name: persian }).expect(201);
      expect(zwnj.body.name).toBe(persian);
      const family = `Kos ${ch(0x1f468)}${ch(0x200d)}${ch(0x1f469)}${ch(0x200d)}${ch(0x1f467)} Melati`;
      const zwj = await t.http.post('/v1/groups').set(a.auth).send({ name: family }).expect(201);
      expect(zwj.body.name).toBe(family);
    });

    it('U+FEFF di ujung ikut dibuang trim JS sebelum dicek, hasil simpan bersih (K50)', async () => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.patch('/v1/me').set(a.auth).send({ name: `${ch(0xfeff)}Nadia` }).expect(200);
      expect(res.body.name).toBe('Nadia');
    });

    it('baris baru di ujung dibuang oleh trim, hasil simpan bersih (K50)', async () => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.post('/v1/groups').set(a.auth).send({ name: 'Kos Mawar\n' }).expect(201);
      expect(res.body.name).toBe('Kos Mawar');
    });
  });

  describe('PRB-03: bagian Rp0 otomatis lunas', () => {
    it('bagi manual: bagian Rp0 lunas, tagihan tetap open, dan pembuat masih boleh hapus', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Citra');
      const g = await groupOf(a, [b, c]);
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({
          title: 'Galon',
          totalAmount: 20_000,
          splitMethod: 'manual',
          shares: [
            { userId: a.userId, amount: 10_000 },
            { userId: b.userId, amount: 0 },
            { userId: c.userId, amount: 10_000 },
          ],
        })
        .expect(201);
      const status = (id: string) => res.body.shares.find((s: { user: { userId: string } }) => s.user.userId === id).status;
      expect([status(a.userId), status(b.userId), status(c.userId)]).toEqual(['lunas', 'lunas', 'belum_bayar']);
      expect(res.body.status).toBe('open');
      expect(res.body.canDelete).toBe(true);
      await t.http.delete(`/v1/bills/${res.body.id}`).set(a.auth).expect(204);
    });

    it('semua bagian non-pembayar Rp0 → tagihan langsung settled', async () => {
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
      expect(res.body.status).toBe('settled');
      expect(res.body.shares.every((s: { status: string }) => s.status === 'lunas')).toBe(true);
    });

    it('bagi rata Rp1 untuk 3 orang (pembayar bukan yang dapat Rp1): bagian Rp0 lunas', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Citra');
      const g = await groupOf(a, [b, c]);
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({ title: 'Permen', totalAmount: 1, splitMethod: 'equal', payerId: c.userId })
        .expect(201);
      const rows = res.body.shares.map((s: { user: { userId: string }; amount: number; status: string }) => [
        s.user.userId,
        s.amount,
        s.status,
      ]);
      expect(rows).toEqual([
        [a.userId, 1, 'belum_bayar'],
        [b.userId, 0, 'lunas'],
        [c.userId, 0, 'lunas'],
      ]);
      expect(res.body.status).toBe('open');
    });
  });
});

function expectValidation(body: unknown, field: string): void {
  expectError(body, 'VALIDATION_FAILED');
  expect((body as { error: { details: Record<string, string> } }).error.details[field]).toBe(MSG);
}
