import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * QA Gilang, iterasi 2026-12-16 (paket "Pesan tagih aman"): kasus tepi PRB-02 dan PRB-03
 * di luar tes Eko (docs/01-produk.md 15.6, catatan untuk Gilang).
 */
const MSG = 'Tidak boleh berisi baris baru atau karakter tersembunyi';
const ch = (code: number) => String.fromCodePoint(code);

describe('QA pesan tagih aman (e2e)', () => {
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

  type ShareRow = { id: string; amount: number; status: string; user: { userId: string } };
  const shareOf = (bill: { shares: ShareRow[] }, userId: string) => bill.shares.find((s) => s.user.userId === userId) as ShareRow;

  describe('PRB-02: kasus tepi karakter', () => {
    // Karakter yang TIDAK dibuang trim() JS, jadi tetap harus ditolak walau letaknya di ujung.
    const edgeBad: [string, number][] = [
      ['U+0085 di ujung', 0x85],
      ['U+200F di ujung', 0x200f],
      ['U+202E di ujung', 0x202e],
      ['U+2069 di ujung', 0x2069],
      ['U+001F batas C0', 0x1f],
      ['U+007F DEL', 0x7f],
      ['U+009F batas C1', 0x9f],
      ['U+200E', 0x200e],
    ];

    it.each(edgeBad)('nama grup dengan %s → 400 details.name', async (_l, code) => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.post('/v1/groups').set(a.auth).send({ name: `Kos Mawar${ch(code)}` }).expect(400);
      expectError(res.body, 'VALIDATION_FAILED');
      expect(res.body.error.details.name).toBe(MSG);
    });

    it('CRLF di tengah judul → 400, tidak ada tagihan tersimpan', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({ title: 'Wifi\r\nDesember', totalAmount: 20_000, splitMethod: 'equal' })
        .expect(400);
      expect(res.body.error.details.title).toBe(MSG);
      const list = await t.http.get(`/v1/groups/${g.id}/bills`).set(a.auth).expect(200);
      expect(list.body.items).toEqual([]);
    });

    it('U+2028 di awal dibuang trim (K50), hasil simpan bersih', async () => {
      const a = await registerUser(t, 'Raka');
      const res = await t.http.post('/v1/groups').set(a.auth).send({ name: `${ch(0x2028)}Kos Mawar${ch(0x2029)}` }).expect(201);
      expect(res.body.name).toBe('Kos Mawar');
    });

    it('emoji bendera dan emoji dengan U+FE0F tetap diterima di nama profil', async () => {
      const a = await registerUser(t, 'Raka');
      const flag = `${ch(0x1f1ee)}${ch(0x1f1e9)}`;
      const heart = `${ch(0x2764)}${ch(0xfe0f)}`;
      const res = await t.http.patch('/v1/me').set(a.auth).send({ name: `Raka ${flag}${heart}` }).expect(200);
      expect(res.body.name).toBe(`Raka ${flag}${heart}`);
    });

    it('huruf non-Latin (Arab, CJK) diterima sebagai judul', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const g = await groupOf(a, [b]);
      const title = 'Wifi 宿舍 مرحبا';
      const res = await t.http.post(`/v1/groups/${g.id}/bills`).set(a.auth).send({ title, totalAmount: 20_000, splitMethod: 'equal' }).expect(201);
      expect(res.body.title).toBe(title);
    });

    it('nama daftar yang isinya cuma baris baru → 400 di details.name (K50/13.10 no. 4)', async () => {
      const res = await t.http
        .post('/v1/auth/register')
        .send({ email: 'kosong@kampus.ac.id', password: 'rahasia123', name: '\n\n\n' })
        .expect(400);
      expectError(res.body, 'VALIDATION_FAILED');
      expect(typeof res.body.error.details.name).toBe('string');
    });
  });

  describe('PRB-03: kasus tepi bagian Rp0', () => {
    async function manualBill(a: Session, groupId: string, shares: { userId: string; amount: number }[], extra = {}) {
      const total = shares.reduce((n, s) => n + s.amount, 0);
      return (
        await t.http
          .post(`/v1/groups/${groupId}/bills`)
          .set(a.auth)
          .send({ title: 'Galon', totalAmount: total, splitMethod: 'manual', shares, ...extra })
          .expect(201)
      ).body;
    }

    it('bagian Rp0 tidak bisa di-mark-paid, confirm, atau reject (409 INVALID_SHARE_TRANSITION)', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Citra');
      const g = await groupOf(a, [b, c]);
      const bill = await manualBill(a, g.id, [
        { userId: a.userId, amount: 10_000 },
        { userId: b.userId, amount: 0 },
        { userId: c.userId, amount: 20_000 },
      ]);
      const zero = shareOf(bill, b.userId);
      for (const [who, action] of [
        [b, 'mark-paid'],
        [a, 'confirm'],
        [a, 'reject'],
      ] as const) {
        const res = await t.http.post(`/v1/bills/${bill.id}/shares/${zero.id}/${action}`).set(who.auth).expect(409);
        expectError(res.body, 'INVALID_SHARE_TRANSITION');
      }
    });

    it('contoh produk 3: hapus boleh selama hanya Rp0 yang lunas, lalu 409 setelah bagian > 0 dilunasi', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Nadia');
      const g = await groupOf(a, [b, c]);
      const bill = await manualBill(a, g.id, [
        { userId: a.userId, amount: 10_000 },
        { userId: c.userId, amount: 20_000 },
        { userId: b.userId, amount: 0 },
      ]);
      expect(bill.canDelete).toBe(true);
      const nadia = shareOf(bill, c.userId);
      const after = await t.http.post(`/v1/bills/${bill.id}/shares/${nadia.id}/confirm`).set(a.auth).expect(200);
      expect(after.body.status).toBe('settled');
      expect(after.body.canDelete).toBe(false);
      const res = await t.http.delete(`/v1/bills/${bill.id}`).set(a.auth).expect(409);
      expectError(res.body, 'BILL_HAS_PAYMENTS');
    });

    it('peserta Rp0 boleh keluar grup (tidak dianggap berutang) dan saldo grup tidak memuatnya', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Nadia');
      const g = await groupOf(a, [b, c]);
      await manualBill(a, g.id, [
        { userId: a.userId, amount: 10_000 },
        { userId: c.userId, amount: 20_000 },
        { userId: b.userId, amount: 0 },
      ]);
      const bal = await t.http.get(`/v1/groups/${g.id}/balances`).set(b.auth).expect(200);
      const mine = bal.body.entries.filter(
        (e: { from: { userId: string } | string; to: { userId: string } | string }) =>
          JSON.stringify(e.from).includes(b.userId) || JSON.stringify(e.to).includes(b.userId),
      );
      expect(mine).toEqual([]);
      expect(bal.body.totalIOwe).toBe(0);
      expect(bal.body.canLeave).toBe(true);
      await t.http.post(`/v1/groups/${g.id}/leave`).set(b.auth).expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('bagi rata Rp2 untuk 3 orang, pembayar dapat Rp0: tagihan open, dua bagian Rp1 ditagih', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Citra');
      const g = await groupOf(a, [b, c]);
      const res = await t.http
        .post(`/v1/groups/${g.id}/bills`)
        .set(a.auth)
        .send({ title: 'Permen', totalAmount: 2, splitMethod: 'equal', payerId: c.userId })
        .expect(201);
      expect(res.body.shares.map((s: { amount: number; status: string }) => [s.amount, s.status])).toEqual([
        [1, 'belum_bayar'],
        [1, 'belum_bayar'],
        [0, 'lunas'],
      ]);
      expect(res.body.status).toBe('open');
    });

    it('bagian Rp0 bertenggat tidak muncul di dueShares Beranda (contoh produk 4)', async () => {
      const a = await registerUser(t, 'Raka');
      const b = await registerUser(t, 'Budi');
      const c = await registerUser(t, 'Nadia');
      const g = await groupOf(a, [b, c]);
      await manualBill(
        a,
        g.id,
        [
          { userId: a.userId, amount: 10_000 },
          { userId: c.userId, amount: 20_000 },
          { userId: b.userId, amount: 0 },
        ],
        { dueDate: '2026-12-17' },
      );
      const hb = (await t.http.get('/v1/home/today').set(b.auth).expect(200)).body;
      expect(hb.dueShares).toEqual([]);
      const hc = (await t.http.get('/v1/home/today').set(c.auth).expect(200)).body;
      expect(hc.dueShares).toHaveLength(1);
    });
  });
});
