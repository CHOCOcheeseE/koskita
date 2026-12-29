import { createDbTestApp, DbTestApp, registerUser, resetDatabase, Session } from './support/db-app';

/**
 * QA Gilang, alur 2026-12-29 #7 (QA-PMT7-01), versi PostgreSQL asli.
 *
 * PostgreSQL menolak U+0000 di kolom teks ("invalid byte sequence for encoding UTF8: 0x00"),
 * jadi tanpa perbaikan request di bawah dibalas 500 INTERNAL_ERROR. Yang diharapkan: tidak pernah 500.
 * Diperbaiki (Eko, alur #7 v2): NUL dibuang lewat transform di DTO, jadi tes ini sekarang it biasa.
 */
const NUL = String.fromCharCode(0);

describe('QA-PMT7-01 NUL di field teks bebas (DB asli)', () => {
  let t: DbTestApp;
  let me: Session;

  beforeAll(async () => {
    t = await createDbTestApp(new Date('2026-12-29T03:00:00Z'));
    await resetDatabase(t.prisma);
    me = await registerUser(t, 'Raka');
  });

  afterAll(async () => {
    await t.close();
  });

  it('createTransaction note ber-NUL tidak membuat 500', async () => {
    const res = await t.http
      .post('/v1/wallet/transactions')
      .set(me.auth)
      .send({ type: 'expense', amount: 15_000, category: 'food', date: '2026-12-29', note: `Nasi${NUL}goreng` });
    expect(res.status).toBeLessThan(500);
  });

  it('createSchedule courseName ber-NUL tidak membuat 500', async () => {
    const res = await t.http
      .post('/v1/study/schedules')
      .set(me.auth)
      .send({ courseName: `Kalkulus${NUL}`, dayOfWeek: 2, startTime: '08:00', endTime: '09:40' });
    expect(res.status).toBeLessThan(500);
  });

  it('createTask title ber-NUL tidak membuat 500', async () => {
    const res = await t.http
      .post('/v1/study/tasks')
      .set(me.auth)
      .send({ title: `Laporan${NUL}praktikum`, deadline: '2027-01-05T10:00:00Z' });
    expect(res.status).toBeLessThan(500);
  });

  it('updateMyProfile campus ber-NUL tidak membuat 500', async () => {
    const res = await t.http.patch('/v1/me').set(me.auth).send({ campus: `ITB${NUL}` });
    expect(res.status).toBeLessThan(500);
  });

  // QA-PMT7-03 (review ulang ke-1): inviteCode ber-NUL dulu masuk ke findUnique apa adanya.
  // Diperbaiki (Eko, alur #7 v3): NUL dibuang di DTO, jadi dibalas 400 details.inviteCode.
  it('joinGroup inviteCode ber-NUL tidak membuat 500 (harusnya 404/400)', async () => {
    const res = await t.http.post('/v1/groups/join').set(me.auth).send({ inviteCode: `ABC${NUL}DE` });
    expect(res.status).toBeLessThan(500);
  });
});
