import { createTestApp, expectError, registerUser, Session, TestApp } from './support/app';

/**
 * QA KLH-04 (tandai ujian): kasus tepi di luar tes pemilik.
 * "Sekarang" = Kamis 17 Des 2026 10.00 WIB (contoh uji produk 16.5 / arsitektur 14.6).
 */
const NOW = new Date('2026-12-17T03:00:00Z');

describe('QA KLH-04 ujian (e2e)', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp(NOW);
  });

  afterEach(() => {
    t.clock.set(NOW);
  });

  afterAll(async () => {
    await t.close();
  });

  const post = (s: Session, body: Record<string, unknown>) => t.http.post('/v1/study/tasks').set(s.auth).send(body);
  const patch = (s: Session, id: string, body: Record<string, unknown>) =>
    t.http.patch(`/v1/study/tasks/${id}`).set(s.auth).send(body);
  const home = async (s: Session) =>
    (await t.http.get('/v1/home/today').set(s.auth).expect(200)).body.upcomingTasks as { title: string; kind: string; deadlineLabel: string | null }[];

  it('tujuh contoh uji produk 16.5 (KLH-04b) lewat HTTP', async () => {
    const s = await registerUser(t);
    const c1 = await post(s, { kind: 'ujian', title: 'UAS Kalkulus', deadline: '2026-12-18T01:00:00Z' }).expect(201);
    expect(c1.body).toMatchObject({ kind: 'ujian', deadlineLabel: 'due_soon' });
    const c2 = await post(s, { kind: 'ujian', title: 'UAS Statistika', deadline: '2026-12-21T01:00:00Z' }).expect(201);
    expect(c2.body.deadlineLabel).toBeNull();
    const c3 = await post(s, { kind: 'ujian', title: 'UAS Pancasila', deadline: '2026-12-16T06:00:00Z' }).expect(201);
    expect(c3.body.deadlineLabel).toBeNull();
    const c4 = await post(s, { title: 'Laporan praktikum', deadline: '2026-12-16T16:59:00Z' }).expect(201);
    expect(c4.body).toMatchObject({ kind: 'tugas', deadlineLabel: 'overdue' });
    const c5 = await post(s, { kind: 'ujian', title: 'Kuis tepat sekarang', deadline: '2026-12-17T03:00:00Z' }).expect(201);
    expect(c5.body.deadlineLabel).toBe('due_soon');
    const c6 = await post(s, { title: 'Tanpa kind', deadline: '2026-12-30T00:00:00Z' }).expect(201);
    expect(c6.body.kind).toBe('tugas');

    // Beranda: tugas terlambat paling atas, ujian lewat (c3) tidak ikut.
    expect((await home(s)).map((x) => x.title)).toEqual(['Laporan praktikum', 'Kuis tepat sekarang', 'UAS Kalkulus']);
  });

  it('batas 24 jam: ujian tepat +24 jam due_soon, +24 jam +1 detik null', async () => {
    const s = await registerUser(t);
    const edge = await post(s, { kind: 'ujian', title: 'Tepat 24 jam', deadline: '2026-12-18T03:00:00Z' }).expect(201);
    expect(edge.body.deadlineLabel).toBe('due_soon');
    const over = await post(s, { kind: 'ujian', title: 'Lewat batas', deadline: '2026-12-18T03:00:01Z' }).expect(201);
    expect(over.body.deadlineLabel).toBeNull();
  });

  it('waktu berjalan: ujian due_soon -> lewat 1 menit -> null dan hilang dari Beranda; tugas jadi overdue dan tetap di Beranda', async () => {
    const s = await registerUser(t);
    // Token akses berlaku 15 menit, jadi jam hanya dimajukan 6 menit.
    const exam = await post(s, { kind: 'ujian', title: 'UAS jam 11', deadline: '2026-12-17T03:05:00Z' }).expect(201);
    const task = await post(s, { title: 'Tugas jam 11', deadline: '2026-12-17T03:05:00Z' }).expect(201);
    expect((await home(s)).map((x) => x.title).sort()).toEqual(['Tugas jam 11', 'UAS jam 11']);

    t.clock.set(new Date('2026-12-17T03:06:00Z'));
    const e = await t.http.get(`/v1/study/tasks/${exam.body.id}`).set(s.auth).expect(200);
    expect(e.body.deadlineLabel).toBeNull();
    const k = await t.http.get(`/v1/study/tasks/${task.body.id}`).set(s.auth).expect(200);
    expect(k.body.deadlineLabel).toBe('overdue');
    expect((await home(s)).map((x) => x.title)).toEqual(['Tugas jam 11']);
  });

  it('ujian lewat diubah jadi tugas: label overdue kembali dan masuk Beranda lagi (arah sebaliknya dari contoh 14.6 no. 9)', async () => {
    const s = await registerUser(t);
    const a = await post(s, { kind: 'ujian', title: 'Salah jenis', deadline: '2026-12-16T06:00:00Z' }).expect(201);
    expect(await home(s)).toEqual([]);
    const back = await patch(s, a.body.id, { kind: 'tugas' }).expect(200);
    expect(back.body).toMatchObject({ kind: 'tugas', deadlineLabel: 'overdue' });
    expect((await home(s)).map((x) => x.title)).toEqual(['Salah jenis']);
  });

  it('PATCH deadline ujian ke masa lalu tanpa menyebut kind: tetap ujian, label null, keluar dari Beranda', async () => {
    const s = await registerUser(t);
    const a = await post(s, { kind: 'ujian', title: 'UAS dimajukan', deadline: '2026-12-20T01:00:00Z' }).expect(201);
    expect((await home(s)).map((x) => x.title)).toEqual(['UAS dimajukan']);
    const moved = await patch(s, a.body.id, { deadline: '2026-12-16T01:00:00Z' }).expect(200);
    expect(moved.body).toMatchObject({ kind: 'ujian', deadlineLabel: null });
    expect(await home(s)).toEqual([]);
  });

  it('ujian selesai (lewat atau belum) tidak ada di Beranda; dikembalikan ke belum mengikuti aturan waktu lagi', async () => {
    const s = await registerUser(t);
    const future = await post(s, { kind: 'ujian', title: 'UAS minggu depan', deadline: '2026-12-24T01:00:00Z' }).expect(201);
    await patch(s, future.body.id, { status: 'selesai' }).expect(200);
    expect(await home(s)).toEqual([]);
    const reopened = await patch(s, future.body.id, { status: 'belum' }).expect(200);
    expect(reopened.body).toMatchObject({ kind: 'ujian', status: 'belum', completedAt: null, deadlineLabel: null });
    expect((await home(s)).map((x) => x.title)).toEqual(['UAS minggu depan']);
  });

  it('Beranda: banyak ujian lewat + tugas terlambat sekaligus -> tugas terlambat tetap, slot sisa diisi item mendatang', async () => {
    const s = await registerUser(t);
    for (let i = 1; i <= 5; i += 1) {
      await post(s, { kind: 'ujian', title: `UTS lewat ${i}`, deadline: `2026-12-0${i}T01:00:00Z` }).expect(201);
    }
    await post(s, { title: 'Tugas telat', deadline: '2026-12-10T01:00:00Z' }).expect(201);
    await post(s, { kind: 'ujian', title: 'UAS depan', deadline: '2026-12-19T01:00:00Z' }).expect(201);
    await post(s, { title: 'Tugas depan', deadline: '2026-12-20T01:00:00Z' }).expect(201);
    await post(s, { title: 'Tugas jauh', deadline: '2026-12-28T01:00:00Z' }).expect(201);
    const items = await home(s);
    expect(items.map((x) => [x.title, x.kind, x.deadlineLabel])).toEqual([
      ['Tugas telat', 'tugas', 'overdue'],
      ['UAS depan', 'ujian', null],
      ['Tugas depan', 'tugas', null],
    ]);
  });

  it('item milik orang lain: PATCH kind -> 404, kind tidak berubah', async () => {
    const owner = await registerUser(t);
    const other = await registerUser(t);
    const a = await post(owner, { title: 'Punya owner', deadline: '2026-12-20T01:00:00Z' }).expect(201);
    expectError((await patch(other, a.body.id, { kind: 'ujian' }).expect(404)).body, 'NOT_FOUND');
    const got = await t.http.get(`/v1/study/tasks/${a.body.id}`).set(owner.auth).expect(200);
    expect(got.body.kind).toBe('tugas');
  });

  it('kind dengan spasi / huruf besar / typo nama field ditolak 400 (tidak di-trim diam-diam)', async () => {
    const s = await registerUser(t);
    for (const kind of [' ujian', 'ujian ', 'Ujian', ['ujian'], { v: 'ujian' }, true]) {
      const res = await post(s, { kind, title: 'Coba kind', deadline: '2026-12-20T01:00:00Z' }).expect(400);
      expectError(res.body, 'VALIDATION_FAILED');
      expect(res.body.error.details.kind).toBeDefined();
    }
    const typo = await post(s, { kinds: 'ujian', title: 'Coba kind', deadline: '2026-12-20T01:00:00Z' }).expect(400);
    expectError(typo.body, 'VALIDATION_FAILED');
    for (const q of ['kind=%20ujian', 'kind=Ujian', 'kind[]=ujian']) {
      const res = await t.http.get(`/v1/study/tasks?${q}`).set(s.auth).expect(400);
      expectError(res.body, 'VALIDATION_FAILED');
    }
  });

  it('PATCH hanya {kind} sah (minProperties 1) dan tidak mengubah field lain', async () => {
    const s = await registerUser(t);
    const a = await post(s, { title: 'Field lain tetap', deadline: '2026-12-20T01:00:00Z', note: 'R.301' }).expect(201);
    const res = await patch(s, a.body.id, { kind: 'ujian' }).expect(200);
    expect(res.body).toMatchObject({
      kind: 'ujian',
      title: 'Field lain tetap',
      deadline: '2026-12-20T01:00:00.000Z',
      note: 'R.301',
      status: 'belum',
      createdAt: a.body.createdAt,
    });
  });

  it('saringan + kursor: kursor dari ?kind=ujian dipakai tanpa kind tidak 500 dan tidak mengulang item', async () => {
    const s = await registerUser(t);
    await post(s, { kind: 'ujian', title: 'Ujian 1', deadline: '2026-12-18T01:00:00Z' }).expect(201);
    await post(s, { title: 'Tugas 1', deadline: '2026-12-19T01:00:00Z' }).expect(201);
    await post(s, { kind: 'ujian', title: 'Ujian 2', deadline: '2026-12-20T01:00:00Z' }).expect(201);
    await post(s, { title: 'Tugas 2', deadline: '2026-12-21T01:00:00Z' }).expect(201);
    const p1 = await t.http.get('/v1/study/tasks?kind=ujian&limit=1').set(s.auth).expect(200);
    expect(p1.body.items.map((x: { title: string }) => x.title)).toEqual(['Ujian 1']);
    const mixed = await t.http.get(`/v1/study/tasks?limit=10&cursor=${p1.body.nextCursor}`).set(s.auth).expect(200);
    expect(mixed.body.items.map((x: { title: string }) => x.title)).toEqual(['Tugas 1', 'Ujian 2', 'Tugas 2']);
  });

  it('saringan kind=tugas di tab selesai hanya memuat tugas', async () => {
    const s = await registerUser(t);
    const u = await post(s, { kind: 'ujian', title: 'Ujian selesai', deadline: '2026-12-18T01:00:00Z' }).expect(201);
    const k = await post(s, { title: 'Tugas selesai', deadline: '2026-12-18T01:00:00Z' }).expect(201);
    await patch(s, u.body.id, { status: 'selesai' }).expect(200);
    await patch(s, k.body.id, { status: 'selesai' }).expect(200);
    const res = await t.http.get('/v1/study/tasks?status=selesai&kind=tugas').set(s.auth).expect(200);
    expect(res.body.items.map((x: { title: string }) => x.title)).toEqual(['Tugas selesai']);
  });
});
