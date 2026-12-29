import { createTestApp, registerUser, TestApp } from './support/app';

/**
 * QA Gilang, alur 2026-12-29 #7 (QA-PMT7-01).
 *
 * PostgreSQL tidak bisa menyimpan karakter U+0000 (NUL) di kolom teks/varchar
 * ("invalid byte sequence for encoding UTF8: 0x00"). Field teks bebas di bawah ini
 * tidak memakai @NoControlChars dan tidak membuang NUL, jadi di database asli request
 * yang sah menurut skema kontrak berakhir 500 INTERNAL_ERROR, status yang tidak ada di kontrak.
 *
 * Repo in-memory e2e menerima NUL apa adanya (201/200 dengan NUL di respons), jadi tes ini
 * memeriksa syarat yang aman untuk PostgreSQL: request ditolak 400, atau tersimpan tanpa NUL.
 * Diperbaiki (Eko, alur #7 v2): NUL dibuang lewat transform di DTO, jadi tes ini sekarang it biasa.
 */
const NUL = String.fromCharCode(0);

function safeForPostgres(res: { status: number; text: string; body: { error?: { details?: Record<string, string> } } }, field: string): void {
  if (res.status === 400) {
    // Ditolak boleh, asal karena field ber-NUL itu (bukan karena request contoh salah).
    expect(res.body.error?.details?.[field]).toBeDefined();
    return;
  }
  expect(res.status).toBeLessThan(300);
  // JSON.stringify menulis NUL sebagai \u0000.
  expect(res.text).not.toContain('\\u0000');
}

describe('QA-PMT7-01 NUL di field teks bebas (e2e)', () => {
  let t: TestApp;

  beforeEach(async () => {
    t = await createTestApp(new Date('2026-12-29T03:00:00Z'));
  });

  afterEach(async () => {
    await t.close();
  });

  it('pembanding: nama grup (PRB-02) sudah menolak NUL dengan 400', async () => {
    const a = await registerUser(t, 'Raka');
    await t.http.post('/v1/groups').set(a.auth).send({ name: `Kos${NUL}Mawar` }).expect(400);
  });

  it('pembanding: request contoh yang sama tanpa NUL diterima (jadi kegagalan di bawah memang karena NUL)', async () => {
    const a = await registerUser(t, 'Raka');
    await t.http
      .post('/v1/wallet/transactions')
      .set(a.auth)
      .send({ type: 'expense', amount: 15_000, category: 'food', date: '2026-12-29', note: 'Nasi goreng' })
      .expect(201);
    await t.http
      .post('/v1/study/schedules')
      .set(a.auth)
      .send({ courseName: 'Kalkulus', dayOfWeek: 2, startTime: '08:00', endTime: '09:40', room: 'B1' })
      .expect(201);
    await t.http
      .post('/v1/study/tasks')
      .set(a.auth)
      .send({ title: 'Laporan praktikum', deadline: '2027-01-05T10:00:00Z', note: 'bab 1' })
      .expect(201);
    await t.http.patch('/v1/me').set(a.auth).send({ campus: 'ITB' }).expect(200);
  });

  it('createTransaction: note berisi NUL tidak boleh tersimpan apa adanya', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/wallet/transactions')
      .set(a.auth)
      .send({ type: 'expense', amount: 15_000, category: 'food', date: '2026-12-29', note: `Nasi${NUL}goreng` });
    safeForPostgres(res, 'note');
  });

  it('createSchedule: courseName berisi NUL tidak boleh tersimpan apa adanya', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/study/schedules')
      .set(a.auth)
      .send({ courseName: `Kalkulus${NUL}`, dayOfWeek: 2, startTime: '08:00', endTime: '09:40', room: 'B1' });
    safeForPostgres(res, 'courseName');
  });

  it('createTask: title dan note berisi NUL tidak boleh tersimpan apa adanya', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/study/tasks')
      .set(a.auth)
      .send({ title: `Laporan${NUL}praktikum`, deadline: '2027-01-05T10:00:00Z', note: `bab${NUL}1` });
    safeForPostgres(res, 'title');
  });

  it('updateMyProfile: campus berisi NUL tidak boleh tersimpan apa adanya', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http.patch('/v1/me').set(a.auth).send({ campus: `ITB${NUL}` });
    safeForPostgres(res, 'campus');
  });
});
