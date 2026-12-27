import request from 'supertest';
import type { TestApp } from './support/app';

// QA (Gilang) - paket pengerasan keamanan 1.6.0. Batas per email sesuai default produk.
process.env.LOGIN_EMAIL_MAX_FAILURES = '5';
process.env.LOGIN_EMAIL_WINDOW_MS = '900000';

const PASSWORD = 'rahasia123';

describe('QA pengerasan keamanan 1.6.0 (e2e)', () => {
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
  const freshEmail = () => `qa${++n}-${Date.now()}@kampus.ac.id`;
  const register = async (email: string) =>
    (await request(server()).post('/v1/auth/register').send({ email, password: PASSWORD, name: 'Nadia' }).expect(201)).body;
  const login = (email: string, password: string) => request(server()).post('/v1/auth/login').send({ email, password });
  const refresh = (refreshToken: string) => request(server()).post('/v1/auth/refresh').send({ refreshToken });

  describe('PMT-03 batas gagal per email', () => {
    // QA-PMT-01 (sudah diperbaiki): cek kunci dan pencatatan percobaan kini satu langkah atomik sebelum bcrypt.
    it('10 tebakan salah yang dikirim bersamaan -> paling banyak 5 yang dicek (sisanya 429)', async () => {
      const email = freshEmail();
      await register(email);
      const results = await Promise.all(Array.from({ length: 10 }, (_, i) => login(email, `tebak-${i}`)));
      const evaluated = results.filter((r) => r.status === 401).length;
      expect(evaluated).toBeLessThanOrEqual(5);
    });

    // QA-PMT-01 (dampak, sudah diperbaiki): sandi benar tidak bisa menang setelah lebih dari 5 tebakan dicek.
    it('9 tebakan salah + sandi benar bersamaan -> sandi benar tidak boleh menang setelah 5 gagal', async () => {
      const email = freshEmail();
      await register(email);
      const wrong = Array.from({ length: 9 }, (_, i) => login(email, `tebak-${i}`));
      const results = await Promise.all([...wrong, login(email, PASSWORD)]);
      const failures = results.filter((r) => r.status === 401).length;
      const success = results.some((r) => r.status === 200);
      // Kontrak: setelah 5x 401, percobaan berikutnya 429. Tidak boleh ada 6+ gagal sekaligus diikuti berhasil.
      // Hasil nyata saat QA: [401 x9, 200] -> 9 tebakan dicek, sandi benar tetap masuk, hitungan malah dihapus.
      expect(failures > 5 && success).toBe(false);
    });

    it('saat terkunci, percobaan salah tidak memperpanjang kunci (jendela tetap sejak gagal pertama)', async () => {
      const email = freshEmail();
      await register(email);
      const start = t.clock.now().getTime();
      for (let i = 0; i < 5; i++) await login(email, 'salah').expect(401);
      t.clock.set(new Date(start + 10 * 60_000));
      await login(email, 'salah').expect(429);
      t.clock.set(new Date(start + 15 * 60_000));
      await login(email, PASSWORD).expect(200);
      t.clock.set(new Date(start));
    });

    it('variasi huruf besar dan spasi dihitung ke email yang sama', async () => {
      const email = freshEmail();
      await register(email);
      const variants = [email, email.toUpperCase(), ` ${email} `, email.replace('qa', 'QA'), `${email}  `];
      for (const v of variants) await login(v, 'salah').expect(401);
      support.expectError((await login(email, PASSWORD).expect(429)).body, 'TOO_MANY_REQUESTS');
    });

    it('kunci per email tidak menghalangi register dan refresh sesi yang sudah ada', async () => {
      const email = freshEmail();
      const s = await register(email);
      for (let i = 0; i < 5; i++) await login(email, 'salah').expect(401);
      await login(email, PASSWORD).expect(429);
      await refresh(s.tokens.refreshToken).expect(200);
    });

    it('balasan 429 terkunci identik dengan 429 throttler (tidak menyebut akun dikunci)', async () => {
      const email = freshEmail();
      await register(email);
      for (let i = 0; i < 5; i++) await login(email, 'salah').expect(401);
      const res = await login(email, PASSWORD).expect(429);
      expect(res.body).toEqual({ error: { code: 'TOO_MANY_REQUESTS', message: 'Terlalu banyak percobaan. Coba lagi sebentar.' } });
      expect(JSON.stringify(res.body).toLowerCase()).not.toContain('kunci');
    });
  });

  describe('PMT-01 deteksi pemakaian ulang', () => {
    it('reuse lalu login ulang -> sesi baru jalan; reuse kedua dengan token lama yang sama mencabut sesi baru juga', async () => {
      const email = freshEmail();
      const s = await register(email);
      await refresh(s.tokens.refreshToken).expect(200);
      await refresh(s.tokens.refreshToken).expect(401);
      const again = (await login(email, PASSWORD).expect(200)).body;
      // Perilaku sesuai kontrak (token pernah ditukar = selalu tanda bahaya). Dicatat sebagai risiko DoS untuk Hendra.
      await refresh(s.tokens.refreshToken).expect(401);
      await refresh(again.tokens.refreshToken).expect(401);
    });

    it('rotasi berantai normal (5x) tidak pernah memicu pencabutan', async () => {
      const s = await register(freshEmail());
      let token = s.tokens.refreshToken as string;
      for (let i = 0; i < 5; i++) token = (await refresh(token).expect(200)).body.refreshToken;
      await refresh(token).expect(200);
    });

    it('access token lama tetap berlaku sampai kedaluwarsa setelah semua sesi dicabut (sesuai kontrak)', async () => {
      const s = await register(freshEmail());
      await refresh(s.tokens.refreshToken).expect(200);
      await refresh(s.tokens.refreshToken).expect(401);
      await request(server()).get('/v1/me').set({ Authorization: `Bearer ${s.tokens.accessToken}` }).expect(200);
    });

    it('refresh dengan body rusak -> 400, bukan 401, dan tidak mencabut apa pun', async () => {
      const s = await register(freshEmail());
      await request(server()).post('/v1/auth/refresh').send({}).expect(400);
      await request(server()).post('/v1/auth/refresh').send({ refreshToken: 123 }).expect(400);
      await refresh(s.tokens.refreshToken).expect(200);
    });
  });

  describe('PMT-04/05 CORS dan header', () => {
    it('GET biasa dari origin lokal mendapat Access-Control-Allow-Origin', async () => {
      const res = await request(server()).get('/v1/health').set('Origin', 'http://127.0.0.1:8081').expect(200);
      expect(res.headers['access-control-allow-origin']).toBe('http://127.0.0.1:8081');
    });

    it('origin "null" dan origin mirip (prefix) tidak diizinkan', async () => {
      for (const origin of ['null', 'http://localhost:8081.evil.example', 'http://localhost:80810']) {
        const res = await request(server()).get('/v1/health').set('Origin', origin);
        expect(res.headers['access-control-allow-origin']).toBeUndefined();
      }
    });

    it('header helmet juga ada di respons 429 dan 404', async () => {
      const email = freshEmail();
      await register(email);
      for (let i = 0; i < 5; i++) await login(email, 'salah');
      for (const res of [await login(email, PASSWORD), await request(server()).get('/v1/tidak-ada')]) {
        expect([404, 429]).toContain(res.status);
        expect(res.headers['x-content-type-options']).toBe('nosniff');
        expect(res.headers['x-powered-by']).toBeUndefined();
      }
    });
  });
});
