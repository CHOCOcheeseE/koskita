import { createDbTestApp, DbTestApp, expectError, registerUser, resetDatabase } from './support/db-app';

/** PMT-07 no. 1-3: health ke DB asli, rotasi + deteksi reuse refresh token, normalisasi email. */
describe('health dan auth (DB asli)', () => {
  let t: DbTestApp;

  beforeAll(async () => {
    t = await createDbTestApp();
    await resetDatabase(t.prisma);
  });

  afterAll(async () => {
    await t.close();
  });

  const refresh = (refreshToken: string) => t.http.post('/v1/auth/refresh').send({ refreshToken });

  it('GET /v1/health -> 200 { status: ok } lewat PrismaHealthChecker', async () => {
    const res = await t.http.get('/v1/health').expect(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('daftar -> masuk -> refresh R1->R2 -> R1 lagi 401 -> R2 ikut 401; semua token tercabut di DB', async () => {
    const reg = await t.http.post('/v1/auth/register').send({ email: 'reuse@kampus.ac.id', password: 'rahasia123', name: 'Reuse' }).expect(201);
    const login = await t.http.post('/v1/auth/login').send({ email: 'reuse@kampus.ac.id', password: 'rahasia123' }).expect(200);
    expect(login.body.user.id).toBe(reg.body.user.id);

    const r1 = login.body.tokens.refreshToken as string;
    const rotated = await refresh(r1).expect(200);
    const r2 = rotated.body.refreshToken as string;
    expect(r2).not.toBe(r1);

    expectError((await refresh(r1).expect(401)).body, 'SESSION_EXPIRED');
    expectError((await refresh(r2).expect(401)).body, 'SESSION_EXPIRED');

    const rows = await t.prisma.refreshToken.findMany({ where: { userId: reg.body.user.id } });
    expect(rows).toHaveLength(3); // register, login, hasil rotasi
    expect(rows.every((r) => r.revokedAt !== null)).toBe(true);
    expect(rows.filter((r) => r.usedAt !== null)).toHaveLength(1);
  });

  it('keluar dengan token aktif lalu refresh -> 401', async () => {
    const s = await registerUser(t, 'Keluar');
    await t.http.post('/v1/auth/logout').set(s.auth).send({ refreshToken: s.refreshToken }).expect(204);
    expectError((await refresh(s.refreshToken).expect(401)).body, 'SESSION_EXPIRED');
    const active = await t.prisma.refreshToken.count({ where: { userId: s.userId, revokedAt: null } });
    expect(active).toBe(0);
  });

  it('email huruf besar/spasi masuk ke akun yang sama; daftar ulang -> 409 EMAIL_TAKEN', async () => {
    const reg = await t.http.post('/v1/auth/register').send({ email: '  Rina@Kampus.AC.ID ', password: 'rahasia123', name: 'Rina' }).expect(201);
    expect(reg.body.user.email).toBe('rina@kampus.ac.id');

    const login = await t.http.post('/v1/auth/login').send({ email: ' RINA@KAMPUS.AC.ID ', password: 'rahasia123' }).expect(200);
    expect(login.body.user.id).toBe(reg.body.user.id);

    expectError(
      (await t.http.post('/v1/auth/register').send({ email: 'rina@kampus.ac.id', password: 'rahasia123', name: 'Rina Lagi' }).expect(409)).body,
      'EMAIL_TAKEN',
    );
    expectError(
      (await t.http.post('/v1/auth/register').send({ email: 'RINA@kampus.ac.id', password: 'rahasia123', name: 'Rina Lagi' }).expect(409)).body,
      'EMAIL_TAKEN',
    );
    expect(await t.prisma.user.count({ where: { email: { equals: 'rina@kampus.ac.id', mode: 'insensitive' } } })).toBe(1);
  });

  it('GET /v1/me dengan token dari DB asli', async () => {
    const s = await registerUser(t, 'Profil');
    const me = await t.http.get('/v1/me').set(s.auth).expect(200);
    expect(me.body).toMatchObject({ id: s.userId, name: 'Profil', campus: null });
    const patched = await t.http.patch('/v1/me').set(s.auth).send({ campus: 'Universitas Kos' }).expect(200);
    expect(patched.body.campus).toBe('Universitas Kos');
  });
});
