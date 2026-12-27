import type { DbTestApp, Session } from './support/db-app';

// K137: batas buat tagihan sesuai default produk. Env dibaca saat AppModule di-import, jadi app di-import dinamis.
process.env.BILL_THROTTLE_LIMIT = '20';
process.env.BILL_THROTTLE_TTL_MS = '600000';

/** PMT-07 no. 5: tagihan ke-21 dalam 10 menit -> 429 walau repository tagihan memakai DB asli. */
describe('batas buat tagihan (DB asli)', () => {
  let t: DbTestApp;
  let support: typeof import('./support/db-app');
  let a: Session;
  let b: Session;
  let groupId: string;

  beforeAll(async () => {
    support = await import('./support/db-app');
    t = await support.createDbTestApp();
    await support.resetDatabase(t.prisma);
    a = await support.registerUser(t, 'Ayu');
    b = await support.registerUser(t, 'Bima');
    const g = await t.http.post('/v1/groups').set(a.auth).send({ name: 'Kos Melati' }).expect(201);
    groupId = g.body.id;
    await t.http.post('/v1/groups/join').set(b.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
  });

  afterAll(async () => {
    await t?.close();
  });

  it('20 tagihan tersimpan, ke-21 dibalas 429 TOO_MANY_REQUESTS dan tidak tersimpan', async () => {
    const valid = { title: 'Galon', totalAmount: 10_000, splitMethod: 'equal' };
    for (let i = 0; i < 20; i++) {
      await t.http.post(`/v1/groups/${groupId}/bills`).set(a.auth).send(valid).expect(201);
    }
    const blocked = await t.http.post(`/v1/groups/${groupId}/bills`).set(a.auth).send(valid).expect(429);
    support.expectError(blocked.body, 'TOO_MANY_REQUESTS');
    expect(await t.prisma.bill.count({ where: { groupId } })).toBe(20);
  });

  it('pengguna lain di grup yang sama tetap bisa membuat tagihan', async () => {
    await t.http.post(`/v1/groups/${groupId}/bills`).set(b.auth).send({ title: 'Wifi', totalAmount: 20_000, splitMethod: 'equal' }).expect(201);
    expect(await t.prisma.bill.count({ where: { groupId } })).toBe(21);
  });
});
