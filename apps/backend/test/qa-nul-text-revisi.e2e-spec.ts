import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { JoinGroupDto } from '../src/split-bill/presentation/split-bill.dto';
import { createTestApp, registerUser, TestApp } from './support/app';

/**
 * QA Gilang, alur 2026-12-29 #7, review ulang ke-1 (QA-PMT7-01 v2).
 *
 * Melengkapi qa-nul-text.e2e-spec.ts: jalur PATCH, kasus tepi (isi hanya NUL),
 * email ber-NUL, dan field teks lain yang ikut dicari ke PostgreSQL (inviteCode).
 */
const NUL = String.fromCharCode(0);
const ESCAPED_NUL = '\\u0000';

describe('QA-PMT7-01 v2: NUL di field teks (e2e, review ulang)', () => {
  let t: TestApp;

  beforeEach(async () => {
    t = await createTestApp(new Date('2026-12-29T03:00:00Z'));
  });

  afterEach(async () => {
    await t.close();
  });

  it('PATCH transaksi: note ber-NUL tersimpan tanpa NUL', async () => {
    const a = await registerUser(t, 'Raka');
    const created = await t.http
      .post('/v1/wallet/transactions')
      .set(a.auth)
      .send({ type: 'expense', amount: 15_000, category: 'food', date: '2026-12-29', note: 'awal' })
      .expect(201);
    const res = await t.http
      .patch(`/v1/wallet/transactions/${created.body.id}`)
      .set(a.auth)
      .send({ note: `Es${NUL}teh` })
      .expect(200);
    expect(res.text).not.toContain(ESCAPED_NUL);
    expect(res.body.note).toBe('Esteh');
  });

  it('PATCH jadwal: courseName dan room ber-NUL tersimpan tanpa NUL', async () => {
    const a = await registerUser(t, 'Raka');
    const created = await t.http
      .post('/v1/study/schedules')
      .set(a.auth)
      .send({ courseName: 'Kalkulus', dayOfWeek: 2, startTime: '08:00', endTime: '09:40', room: 'B1' })
      .expect(201);
    const res = await t.http
      .patch(`/v1/study/schedules/${created.body.id}`)
      .set(a.auth)
      .send({ courseName: ` Fisika${NUL} `, room: `C${NUL}2` })
      .expect(200);
    expect(res.text).not.toContain(ESCAPED_NUL);
    expect(res.body.courseName).toBe('Fisika');
  });

  it('PATCH tugas: title dan note ber-NUL tersimpan tanpa NUL', async () => {
    const a = await registerUser(t, 'Raka');
    const created = await t.http
      .post('/v1/study/tasks')
      .set(a.auth)
      .send({ title: 'Laporan praktikum', deadline: '2027-01-05T10:00:00Z' })
      .expect(201);
    const res = await t.http
      .patch(`/v1/study/tasks/${created.body.id}`)
      .set(a.auth)
      .send({ title: `Kuis${NUL} bab 2`, note: `${NUL}` })
      .expect(200);
    expect(res.text).not.toContain(ESCAPED_NUL);
    expect(res.body.title).toBe('Kuis bab 2');
  });

  it('kasus tepi: title yang setelah NUL dibuang jadi terlalu pendek ditolak 400 details.title', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/study/tasks')
      .set(a.auth)
      .send({ title: `ab${NUL}${NUL}`, deadline: '2027-01-05T10:00:00Z' })
      .expect(400);
    expect(res.body.error.details.title).toBeDefined();
  });

  it('kasus tepi: courseName isi NUL saja ditolak 400 details.courseName', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/study/schedules')
      .set(a.auth)
      .send({ courseName: `${NUL}${NUL}${NUL}`, dayOfWeek: 2, startTime: '08:00', endTime: '09:40' })
      .expect(400);
    expect(res.body.error.details.courseName).toBeDefined();
  });

  it('kasus tepi: campus isi NUL dan spasi saja jadi null', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http.patch('/v1/me').set(a.auth).send({ campus: ` ${NUL} ` }).expect(200);
    expect(res.body.campus).toBeNull();
  });

  it('kasus tepi: note 100 karakter + 5 NUL tetap diterima (panjang dihitung setelah NUL dibuang)', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http
      .post('/v1/wallet/transactions')
      .set(a.auth)
      .send({ type: 'expense', amount: 1_000, category: 'food', date: '2026-12-29', note: `${'a'.repeat(100)}${NUL.repeat(5)}` })
      .expect(201);
    expect(res.body.note).toBe('a'.repeat(100));
  });

  it('register dan login: email ber-NUL ditolak 400 details.email (tidak sampai ke DB)', async () => {
    const reg = await t.http
      .post('/v1/auth/register')
      .send({ email: `raka${NUL}@kampus.ac.id`, password: 'rahasia123', name: 'Raka' })
      .expect(400);
    expect(reg.body.error.details.email).toBeDefined();
    const login = await t.http
      .post('/v1/auth/login')
      .send({ email: `raka${NUL}@kampus.ac.id`, password: 'rahasia123' })
      .expect(400);
    expect(login.body.error.details.email).toBeDefined();
  });

  // Diperbarui setelah QA-PMT7-03 diperbaiki (Eko, alur #7 v3): NUL dibuang dulu,
  // jadi "ABCDE" (5 karakter) ditolak MinLength, bukan dicari lalu 404.
  it('pembanding: inviteCode ber-NUL dibalas 400 details.inviteCode, bukan 500', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http.post('/v1/groups/join').set(a.auth).send({ inviteCode: `ABC${NUL}DE` });
    expect(res.status).toBe(400);
    expect(res.body.error.details.inviteCode).toBeDefined();
  });

  // QA-PMT7-03: inviteCode dulu tidak membuang/menolak NUL, lalu dipakai di
  // prisma.group.findUnique({ where: { inviteCode } }). Di PostgreSQL asli query itu gagal
  // "invalid byte sequence for encoding UTF8: 0x00" dan dibalas 500. Repo memori tidak bisa
  // memperlihatkan 500-nya, jadi tes ini memeriksa nilai DTO yang diteruskan ke use case.
  // Diperbaiki (Eko, alur #7 v3) dengan @Trim({ stripNul: true }).
  it('QA-PMT7-03: JoinGroupDto tidak meneruskan inviteCode ber-NUL ke use case', async () => {
    const dto = plainToInstance(JoinGroupDto, { inviteCode: `ABC${NUL}DE` });
    const errors = await validate(dto);
    const rejected = errors.some((e) => e.property === 'inviteCode');
    expect(rejected || !dto.inviteCode.includes(NUL)).toBe(true);
  });

  // Review ulang ke-2: kasus tepi sesudah perbaikan v3.
  it('kasus tepi: kode undangan asli + NUL di ujung tetap bisa dipakai gabung (NUL dibuang, bukan 500)', async () => {
    const owner = await registerUser(t, 'Raka');
    const group = await t.http.post('/v1/groups').set(owner.auth).send({ name: 'Kos Melati' }).expect(201);
    const code: string = group.body.inviteCode;
    const b = await registerUser(t, 'Sinta');
    const res = await t.http
      .post('/v1/groups/join')
      .set(b.auth)
      .send({ inviteCode: `${NUL}${code.toLowerCase()}${NUL}` });
    expect([200, 201]).toContain(res.status);
    expect(res.body.id).toBe(group.body.id);
  });

  it('kasus tepi: inviteCode isi NUL saja ditolak 400 details.inviteCode', async () => {
    const a = await registerUser(t, 'Raka');
    const res = await t.http.post('/v1/groups/join').set(a.auth).send({ inviteCode: NUL.repeat(6) });
    expect(res.status).toBe(400);
    expect(res.body.error.details.inviteCode).toBeDefined();
  });
});
