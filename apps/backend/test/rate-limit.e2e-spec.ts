import request from 'supertest';
import type { Session, TestApp } from './support/app';

// Batas sesuai default produk. Env dibaca saat AppModule di-import, jadi app di-import dinamis.
process.env.REFRESH_THROTTLE_LIMIT = '30';
process.env.REFRESH_THROTTLE_TTL_MS = '60000';
process.env.BILL_THROTTLE_LIMIT = '20';
process.env.BILL_THROTTLE_TTL_MS = '600000';

describe('batas laju refresh dan buat tagihan (e2e)', () => {
  let t: TestApp;
  let support: typeof import('./support/app');

  beforeAll(async () => {
    support = await import('./support/app');
    t = await support.createTestApp();
  });

  afterAll(async () => {
    await t.close();
  });

  const server = () => t.app.getHttpServer();

  describe('PMT-06 buat tagihan 20 per 10 menit per pengguna', () => {
    let a: Session;
    let b: Session;
    let groupId: string;

    beforeAll(async () => {
      a = await support.registerUser(t, 'Ayu');
      b = await support.registerUser(t, 'Bima');
      const g = await request(server()).post('/v1/groups').set(a.auth).send({ name: 'Kos Melati' }).expect(201);
      groupId = g.body.id;
      await request(server()).post('/v1/groups/join').set(b.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    });

    const bill = (s: Session, body: Record<string, unknown>) =>
      request(server()).post(`/v1/groups/${groupId}/bills`).set(s.auth).send(body);
    const valid = { title: 'Galon', totalAmount: 10_000, splitMethod: 'equal' };

    it('percobaan gagal ikut dihitung; ke-21 dibalas 429 walau isiannya benar', async () => {
      for (let i = 0; i < 5; i++) await bill(a, { ...valid, totalAmount: 0 }).expect(400);
      for (let i = 0; i < 15; i++) await bill(a, valid).expect(201);
      const blocked = await bill(a, valid).expect(429);
      support.expectError(blocked.body, 'TOO_MANY_REQUESTS');
    });

    it('pengguna B di grup yang sama tidak terpengaruh', async () => {
      await bill(b, valid).expect(201);
    });

    it('endpoint lain milik A tetap jalan', async () => {
      await request(server()).get(`/v1/groups/${groupId}/bills`).set(a.auth).expect(200);
      await request(server()).post('/v1/groups').set(a.auth).send({ name: 'Kos Mawar' }).expect(201);
    });
  });

  describe('PMT-02 refresh 30 per menit per IP', () => {
    it('30 percobaan dilayani, ke-31 dibalas 429', async () => {
      for (let i = 0; i < 30; i++) await request(server()).post('/v1/auth/refresh').send({ refreshToken: `asal-${i}` }).expect(401);
      const res = await request(server()).post('/v1/auth/refresh').send({ refreshToken: 'asal' }).expect(429);
      support.expectError(res.body, 'TOO_MANY_REQUESTS');
    });

    it('login dan register dari IP yang sama tetap jalan (bucket tidak bocor)', async () => {
      const s = await support.registerUser(t, 'Citra');
      const me = await request(server()).get('/v1/me').set(s.auth);
      const email = me.body.email as string;
      await request(server()).post('/v1/auth/login').send({ email, password: 'rahasia123' }).expect(200);
    });

    it('gabung grup tidak ikut kena batas refresh', async () => {
      const s = await support.registerUser(t, 'Dodi');
      await request(server()).post('/v1/groups/join').set(s.auth).send({ inviteCode: 'ZZZZZZ' }).expect(404);
    });
  });
});
