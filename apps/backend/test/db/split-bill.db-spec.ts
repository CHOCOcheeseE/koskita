import { createDbTestApp, DbTestApp, expectError, registerUser, resetDatabase, Session } from './support/db-app';

interface ShareBody {
  id: string;
  user: { userId: string; name: string };
  amount: number;
  status: string;
}

/** PMT-07 no. 5: Patungan ke DB asli. Selasa 24 November 2026 10:00 WIB. */
describe('Patungan (DB asli)', () => {
  let t: DbTestApp;
  let a: Session;
  let b: Session;
  let c: Session;
  let groupId: string;

  beforeAll(async () => {
    t = await createDbTestApp();
    await resetDatabase(t.prisma);
    a = await registerUser(t, 'Ana');
    b = await registerUser(t, 'Budi');
    c = await registerUser(t, 'Cici');
  });

  afterAll(async () => {
    await t.close();
  });

  const bill = (s: Session, body: Record<string, unknown>) => t.http.post(`/v1/groups/${groupId}/bills`).set(s.auth).send(body);
  const shareOf = (body: { shares: ShareBody[] }, userId: string) => body.shares.find((x) => x.user.userId === userId)!;

  it('buat grup, teman gabung lewat kode (huruf kecil, idempoten), anggota urut joinedAt', async () => {
    const g = await t.http.post('/v1/groups').set(a.auth).send({ name: '  Kos Melati  ' }).expect(201);
    expect(g.body).toMatchObject({ name: 'Kos Melati', inviteCode: expect.stringMatching(/^[A-HJ-NP-Z2-9]{6}$/) });
    groupId = g.body.id;

    await t.http.post('/v1/groups/join').set(b.auth).send({ inviteCode: g.body.inviteCode.toLowerCase() }).expect(200);
    await t.http.post('/v1/groups/join').set(c.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    const again = await t.http.post('/v1/groups/join').set(b.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    expect(again.body.members.map((m: { userId: string }) => m.userId)).toEqual([a.userId, b.userId, c.userId]);
    expectError((await t.http.post('/v1/groups/join').set(b.auth).send({ inviteCode: 'ZZZZZZ' }).expect(404)).body, 'GROUP_NOT_FOUND');

    const mine = await t.http.get('/v1/groups').set(b.auth).expect(200);
    expect(mine.body.items).toEqual([{ id: groupId, name: 'Kos Melati', memberCount: 3, myNetBalance: 0, isSettledForMe: true }]);
  });

  let manualBill: { id: string; shares: ShareBody[] };

  it('tagihan manual bertenggat, porsi nol untuk pembayar dan teman langsung lunas (zero_share_settled)', async () => {
    const res = await bill(a, {
      title: 'Galon',
      totalAmount: 50_000,
      splitMethod: 'manual',
      dueDate: '2026-11-27',
      shares: [
        { userId: c.userId, amount: 0 },
        { userId: a.userId, amount: 0 },
        { userId: b.userId, amount: 50_000 },
      ],
    }).expect(201);
    manualBill = res.body;
    expect(res.body).toMatchObject({
      title: 'Galon',
      totalAmount: 50_000,
      splitMethod: 'manual',
      status: 'open',
      dueDate: '2026-11-27',
      dueStatus: 'due_soon',
      daysLeft: 3,
      payer: { userId: a.userId, name: 'Ana' },
    });
    expect(res.body.shares.map((s: ShareBody) => [s.user.userId, s.amount, s.status])).toEqual([
      [a.userId, 0, 'lunas'],
      [b.userId, 50_000, 'belum_bayar'],
      [c.userId, 0, 'lunas'],
    ]);

    const row = await t.prisma.bill.findUniqueOrThrow({ where: { id: res.body.id } });
    expect(row.dueDate?.toISOString()).toBe('2026-11-27T00:00:00.000Z');
    expect(row.totalAmount).toBe(50_000);
  });

  it('bagi rata 100.000 / 3 = 33.334, 33.333, 33.333 tanpa tenggat', async () => {
    const res = await bill(b, { title: 'Listrik November', totalAmount: 100_000, splitMethod: 'equal', payerId: b.userId }).expect(201);
    expect(res.body).toMatchObject({ dueDate: null, dueStatus: 'none', daysLeft: null });
    expect(res.body.shares.map((s: ShareBody) => [s.user.userId, s.amount, s.status])).toEqual([
      [a.userId, 33_334, 'belum_bayar'],
      [b.userId, 33_333, 'lunas'],
      [c.userId, 33_333, 'belum_bayar'],
    ]);
    const sum = await t.prisma.billShare.aggregate({ where: { billId: res.body.id }, _sum: { amount: true } });
    expect(sum._sum.amount).toBe(100_000);
  });

  it('Beranda: bagian bertenggat muncul untuk Budi, tidak untuk Cici (porsi nol)', async () => {
    const homeB = await t.http.get('/v1/home/today').set(b.auth).expect(200);
    expect(homeB.body.dueShares).toEqual([
      expect.objectContaining({ billId: manualBill.id, groupId, groupName: 'Kos Melati', billTitle: 'Galon', amount: 50_000, dueDate: '2026-11-27', daysLeft: 3 }),
    ]);
    const homeC = await t.http.get('/v1/home/today').set(c.auth).expect(200);
    expect(homeC.body.dueShares).toEqual([]);
  });

  it('saldo grup dihitung dari DB asli (netto per pasangan)', async () => {
    // Budi utang Ana 50.000 (Galon), Ana utang Budi 33.334 (Listrik) -> netto Budi ke Ana 16.666; Cici utang Budi 33.333.
    const res = await t.http.get(`/v1/groups/${groupId}/balances`).set(b.auth).expect(200);
    expect(res.body).toMatchObject({ groupId, totalIOwe: 16_666, totalOwedToMe: 33_333, allSettled: false });
  });

  it('tandai lunas -> tolak -> tandai lagi -> konfirmasi -> tagihan settled', async () => {
    const share = shareOf(manualBill, b.userId);
    const base = `/v1/bills/${manualBill.id}/shares/${share.id}`;
    expectError((await t.http.post(`${base}/mark-paid`).set(a.auth).expect(403)).body, 'NOT_SHARE_OWNER');
    let res = await t.http.post(`${base}/mark-paid`).set(b.auth).expect(200);
    expect(shareOf(res.body, b.userId).status).toBe('menunggu_konfirmasi');
    expectError((await t.http.post(`${base}/mark-paid`).set(b.auth).expect(409)).body, 'INVALID_SHARE_TRANSITION');
    res = await t.http.post(`${base}/reject`).set(a.auth).expect(200);
    expect(shareOf(res.body, b.userId).status).toBe('belum_bayar');
    await t.http.post(`${base}/mark-paid`).set(b.auth).expect(200);
    res = await t.http.post(`${base}/confirm`).set(a.auth).expect(200);
    expect(res.body).toMatchObject({ status: 'settled', dueDate: '2026-11-27', dueStatus: 'none', daysLeft: null });
    // Urutan bagian tetap joinedAt walau baris bagian sudah diperbarui berkali-kali.
    expect(res.body.shares.map((s: ShareBody) => s.user.userId)).toEqual([a.userId, b.userId, c.userId]);

    const row = await t.prisma.bill.findUniqueOrThrow({ where: { id: manualBill.id } });
    expect(row.status).toBe('settled');
  });

  it('daftar tagihan: urut terbaru, filter status, paginasi kursor', async () => {
    const all = await t.http.get(`/v1/groups/${groupId}/bills`).set(c.auth).expect(200);
    expect(all.body.items.map((x: { title: string }) => x.title)).toEqual(['Listrik November', 'Galon']);
    const settled = await t.http.get(`/v1/groups/${groupId}/bills?status=settled`).set(c.auth).expect(200);
    expect(settled.body.items.map((x: { title: string }) => x.title)).toEqual(['Galon']);
    const p1 = await t.http.get(`/v1/groups/${groupId}/bills?limit=1`).set(c.auth).expect(200);
    expect(p1.body.nextCursor).toEqual(expect.any(String));
    const p2 = await t.http.get(`/v1/groups/${groupId}/bills?limit=1&cursor=${p1.body.nextCursor}`).set(c.auth).expect(200);
    expect(p2.body.items.map((x: { title: string }) => x.title)).toEqual(['Galon']);
  });

  it('detail tagihan dan hapus tagihan yang belum ada pembayaran', async () => {
    const created = await bill(c, { title: 'Gas', totalAmount: 30_000, splitMethod: 'equal', payerId: c.userId }).expect(201);
    await t.http.get(`/v1/bills/${created.body.id}`).set(a.auth).expect(200);
    await t.http.delete(`/v1/bills/${created.body.id}`).set(c.auth).expect(204);
    expectError((await t.http.get(`/v1/bills/${created.body.id}`).set(a.auth).expect(404)).body, 'NOT_FOUND');
    expect(await t.prisma.billShare.count({ where: { billId: created.body.id } })).toBe(0);
  });
});
