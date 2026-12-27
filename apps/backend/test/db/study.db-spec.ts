import { createDbTestApp, DbTestApp, registerUser, resetDatabase, Session } from './support/db-app';

/** PMT-07 no. 6: Kuliah ke DB asli. Selasa 24 November 2026 10:00 WIB. */
describe('Kuliah (DB asli)', () => {
  let t: DbTestApp;
  let me: Session;
  let scheduleId: string;

  beforeAll(async () => {
    t = await createDbTestApp();
    await resetDatabase(t.prisma);
    me = await registerUser(t, 'Mahasiswa');
  });

  afterAll(async () => {
    await t.close();
  });

  const task = (body: Record<string, unknown>) => t.http.post('/v1/study/tasks').set(me.auth).send(body);

  it('buat jadwal; bentrok terbaca dari DB; daftar urut hari dan jam; ubah jadwal', async () => {
    const a = await t.http
      .post('/v1/study/schedules')
      .set(me.auth)
      .send({ courseName: 'Kalkulus', dayOfWeek: 1, startTime: '08:00', endTime: '10:00', room: 'R101' })
      .expect(201);
    expect(a.body).toEqual({
      id: expect.any(String),
      courseName: 'Kalkulus',
      dayOfWeek: 1,
      startTime: '08:00',
      endTime: '10:00',
      room: 'R101',
      conflictsWith: [],
    });
    scheduleId = a.body.id;
    const b = await t.http.post('/v1/study/schedules').set(me.auth).send({ courseName: 'Fisika', dayOfWeek: 1, startTime: '09:00', endTime: '11:00' }).expect(201);
    expect(b.body.conflictsWith).toEqual([{ id: scheduleId, courseName: 'Kalkulus', startTime: '08:00', endTime: '10:00' }]);
    await t.http.post('/v1/study/schedules').set(me.auth).send({ courseName: 'Kimia', dayOfWeek: 3, startTime: '07:30', endTime: '09:00' }).expect(201);

    const list = await t.http.get('/v1/study/schedules').set(me.auth).expect(200);
    expect(list.body.items.map((x: { courseName: string }) => x.courseName)).toEqual(['Kalkulus', 'Fisika', 'Kimia']);
    const monday = await t.http.get('/v1/study/schedules?dayOfWeek=1').set(me.auth).expect(200);
    expect(monday.body.items).toHaveLength(2);

    const patched = await t.http.patch(`/v1/study/schedules/${b.body.id}`).set(me.auth).send({ startTime: '10:00', room: 'Lab 2' }).expect(200);
    expect(patched.body).toMatchObject({ startTime: '10:00', endTime: '11:00', room: 'Lab 2', conflictsWith: [] });
  });

  it('tugas biasa dan ujian (task_kind), saring Ujian, tandai selesai', async () => {
    const normal = await task({ title: 'Laporan praktikum', scheduleId, deadline: '2026-11-25T02:00:00Z', note: ' Bab 1 ' }).expect(201);
    expect(normal.body).toMatchObject({
      kind: 'tugas',
      courseName: 'Kalkulus',
      scheduleId,
      note: 'Bab 1',
      status: 'belum',
      deadline: '2026-11-25T02:00:00.000Z',
      deadlineLabel: 'due_soon',
    });
    const exam = await task({ kind: 'ujian', title: 'UTS Kalkulus', scheduleId, deadline: '2026-11-30T01:00:00Z' }).expect(201);
    expect(exam.body).toMatchObject({ kind: 'ujian', courseName: 'Kalkulus' });

    const exams = await t.http.get('/v1/study/tasks?kind=ujian').set(me.auth).expect(200);
    expect(exams.body.items.map((x: { id: string }) => x.id)).toEqual([exam.body.id]);
    const all = await t.http.get('/v1/study/tasks').set(me.auth).expect(200);
    expect(all.body.items.map((x: { id: string }) => x.id)).toEqual([normal.body.id, exam.body.id]);

    const done = await t.http.patch(`/v1/study/tasks/${normal.body.id}`).set(me.auth).send({ status: 'selesai' }).expect(200);
    expect(done.body).toMatchObject({ status: 'selesai', completedAt: '2026-11-24T03:00:00.000Z', deadlineLabel: null });
    const finished = await t.http.get('/v1/study/tasks?status=selesai').set(me.auth).expect(200);
    expect(finished.body.items.map((x: { id: string }) => x.id)).toEqual([normal.body.id]);

    const row = await t.prisma.studyTask.findUniqueOrThrow({ where: { id: exam.body.id } });
    expect(row.kind).toBe('ujian');
  });

  it('Beranda memuat tugas yang akan datang dari DB asli', async () => {
    const home = await t.http.get('/v1/home/today').set(me.auth).expect(200);
    expect(home.body.upcomingTasks.map((x: { title: string }) => x.title)).toEqual(['UTS Kalkulus']);
  });

  it('hapus jadwal -> tugas tetap ada tanpa mata kuliah (ON DELETE SET NULL)', async () => {
    const tk = await task({ title: 'Tugas graf', scheduleId, deadline: '2026-11-28T16:59:00Z' }).expect(201);
    await t.http.delete(`/v1/study/schedules/${scheduleId}`).set(me.auth).expect(204);
    const after = await t.http.get(`/v1/study/tasks/${tk.body.id}`).set(me.auth).expect(200);
    expect(after.body).toMatchObject({ scheduleId: null, courseName: null });
    await t.http.delete(`/v1/study/tasks/${tk.body.id}`).set(me.auth).expect(204);
    await t.http.get(`/v1/study/tasks/${tk.body.id}`).set(me.auth).expect(404);
  });
});
