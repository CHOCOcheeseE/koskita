import request from 'supertest';
import type { TestApp } from './support/app';

// Batas per email sesuai default produk (5 gagal / 15 menit). Env dibaca saat AppModule di-import, jadi app di-import dinamis.
process.env.LOGIN_EMAIL_MAX_FAILURES = '5';
process.env.LOGIN_EMAIL_WINDOW_MS = '900000';

const PASSWORD = 'rahasia123';

describe('pengerasan keamanan (e2e)', () => {
  let t: TestApp;
  let support: typeof import('./support/app');
  let n = 0;

  beforeAll(async () => {
    support = await import('./support/app');
    t = await support.createTestApp();
  });

  afterAll(async () => {
    await t.close();
  });

  const server = () => t.app.getHttpServer();
  const freshEmail = () => `aman${++n}-${Date.now()}@kampus.ac.id`;
  const register = async (email: string) =>
    (await request(server()).post('/v1/auth/register').send({ email, password: PASSWORD, name: 'Nadia' }).expect(201)).body;
  const login = (email: string, password: string) => request(server()).post('/v1/auth/login').send({ email, password });
  const refresh = (refreshToken: string) => request(server()).post('/v1/auth/refresh').send({ refreshToken });

  describe('PMT-01 deteksi pemakaian ulang refresh token', () => {
    it('token lama dipakai lagi -> 401 SESSION_EXPIRED dan token hasil rotasi ikut dicabut', async () => {
      const s = await register(freshEmail());
      const rotated = (await refresh(s.tokens.refreshToken).expect(200)).body;
      support.expectError((await refresh(s.tokens.refreshToken).expect(401)).body, 'SESSION_EXPIRED');
      support.expectError((await refresh(rotated.refreshToken).expect(401)).body, 'SESSION_EXPIRED');
    });

    it('dua sesi (HP + laptop): reuse di satu sesi mencabut keduanya, pengguna lain tidak terpengaruh', async () => {
      const email = freshEmail();
      const hp = await register(email);
      const laptop = (await login(email, PASSWORD).expect(200)).body;
      const other = await register(freshEmail());
      await refresh(hp.tokens.refreshToken).expect(200);
      await refresh(hp.tokens.refreshToken).expect(401);
      support.expectError((await refresh(laptop.tokens.refreshToken).expect(401)).body, 'SESSION_EXPIRED');
      await refresh(other.tokens.refreshToken).expect(200);
    });

    it('respons reuse identik dengan token asal-asalan (deteksi tidak bocor)', async () => {
      const s = await register(freshEmail());
      await refresh(s.tokens.refreshToken).expect(200);
      const reused = (await refresh(s.tokens.refreshToken).expect(401)).body;
      const unknown = (await refresh('token-tidak-pernah-ada').expect(401)).body;
      expect(reused).toEqual(unknown);
    });

    it('token yang di-logout lalu dipakai -> 401 tanpa mencabut sesi lain', async () => {
      const email = freshEmail();
      const hp = await register(email);
      const laptop = (await login(email, PASSWORD).expect(200)).body;
      await request(server())
        .post('/v1/auth/logout')
        .set({ Authorization: `Bearer ${hp.tokens.accessToken}` })
        .send({ refreshToken: hp.tokens.refreshToken })
        .expect(204);
      support.expectError((await refresh(hp.tokens.refreshToken).expect(401)).body, 'SESSION_EXPIRED');
      await refresh(laptop.tokens.refreshToken).expect(200);
    });
  });

  describe('PMT-03 batas gagal login per email', () => {
    it('5 gagal -> percobaan ke-6 dengan sandi benar dibalas 429', async () => {
      const email = freshEmail();
      await register(email);
      for (let i = 0; i < 5; i++) support.expectError((await login(email, 'salah-terus').expect(401)).body, 'INVALID_CREDENTIALS');
      const res = await login(email.toUpperCase(), PASSWORD).expect(429);
      support.expectError(res.body, 'TOO_MANY_REQUESTS');
    });

    it('email tidak terdaftar: perilaku dan isi balasan sama persis', async () => {
      const registered = freshEmail();
      await register(registered);
      const ghost = freshEmail();
      for (let i = 0; i < 5; i++) {
        await login(registered, 'salah').expect(401);
        await login(ghost, 'salah').expect(401);
      }
      const a = await login(registered, PASSWORD).expect(429);
      const b = await login(ghost, PASSWORD).expect(429);
      expect(a.body).toEqual(b.body);
    });

    it('email lain dari IP yang sama tetap bisa masuk', async () => {
      const locked = freshEmail();
      const fine = freshEmail();
      await register(locked);
      await register(fine);
      for (let i = 0; i < 5; i++) await login(locked, 'salah').expect(401);
      await login(locked, PASSWORD).expect(429);
      await login(fine, PASSWORD).expect(200);
    });

    it('4 gagal lalu berhasil -> hitungan reset', async () => {
      const email = freshEmail();
      await register(email);
      for (let i = 0; i < 4; i++) await login(email, 'salah').expect(401);
      await login(email, PASSWORD).expect(200);
      for (let i = 0; i < 4; i++) await login(email, 'salah').expect(401);
      await login(email, PASSWORD).expect(200);
    });

    it('setelah 15 menit sejak gagal pertama -> bisa masuk lagi', async () => {
      const email = freshEmail();
      await register(email);
      const start = t.clock.now().getTime();
      for (let i = 0; i < 5; i++) await login(email, 'salah').expect(401);
      t.clock.set(new Date(start + 15 * 60_000 - 1));
      await login(email, PASSWORD).expect(429);
      t.clock.set(new Date(start + 15 * 60_000));
      await login(email, PASSWORD).expect(200);
      t.clock.set(new Date(start));
    });
  });

  describe('PMT-04 CORS default lokal', () => {
    it('preflight dari http://localhost:8081 diizinkan', async () => {
      const res = await request(server())
        .options('/v1/auth/login')
        .set('Origin', 'http://localhost:8081')
        .set('Access-Control-Request-Method', 'POST');
      expect(res.status).toBeLessThan(300);
      expect(res.headers['access-control-allow-origin']).toBe('http://localhost:8081');
    });

    it('origin lain tidak mendapat header izin', async () => {
      const res = await request(server())
        .options('/v1/auth/login')
        .set('Origin', 'http://situs-lain.example')
        .set('Access-Control-Request-Method', 'POST');
      expect(res.headers['access-control-allow-origin']).toBeUndefined();
    });

    it('permintaan tanpa Origin (HP, curl) tetap jalan', async () => {
      await request(server()).get('/v1/health').expect(200);
    });
  });

  describe('PMT-05 header keamanan (helmet)', () => {
    it('header helmet terpasang dan X-Powered-By hilang, termasuk di respons error', async () => {
      for (const res of [await request(server()).get('/v1/health'), await refresh('x')]) {
        expect(res.headers['x-content-type-options']).toBe('nosniff');
        expect(res.headers['x-frame-options']).toBe('SAMEORIGIN');
        expect(res.headers['content-security-policy']).toBeDefined();
        expect(res.headers['x-powered-by']).toBeUndefined();
      }
    });
  });
});
