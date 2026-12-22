import { createStudyUseCases, isPastExam, kindFromParam, type StudyRepository, type StudyTask } from '../src/domain/study/study';

// "Sekarang" = Kamis 17 Des 2026 10.00 WIB (contoh uji arsitektur 14.6).
const NOW = '2026-12-17T03:00:00.000Z';

const item = (kind: StudyTask['kind'], status: StudyTask['status'], deadline: string) => ({ kind, status, deadline });

describe('isPastExam (K68, contoh 14.6)', () => {
  it('no. 1: ujian besok 18 Des 08.00 WIB belum lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-18T01:00:00Z'), NOW)).toBe(false);
  });
  it('no. 2: ujian 21 Des 08.00 WIB belum lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-21T01:00:00Z'), NOW)).toBe(false);
  });
  it('no. 3: ujian 16 Des 13.00 WIB sudah lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-16T06:00:00Z'), NOW)).toBe(true);
  });
  it('no. 4: tugas terlambat tidak pernah dianggap ujian lewat', () => {
    expect(isPastExam(item('tugas', 'belum', '2026-12-16T16:59:00Z'), NOW)).toBe(false);
  });
  it('no. 5: ujian tepat pada waktu sekarang belum lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-17T03:00:00Z'), NOW)).toBe(false);
  });
  it('no. 6: ujian tepat +24 jam belum lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-18T03:00:00Z'), NOW)).toBe(false);
  });
  it('no. 7: ujian lewat 1 menit sudah lewat', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-17T02:59:00Z'), NOW)).toBe(true);
  });
  it('no. 8: ujian selesai tidak memunculkan teks lewat', () => {
    expect(isPastExam(item('ujian', 'selesai', '2026-12-16T06:00:00Z'), NOW)).toBe(false);
  });
  it('no. 9: tugas terlambat yang diubah jadi ujian berganti ke teks lewat', () => {
    expect(isPastExam(item('tugas', 'belum', '2026-12-16T16:59:00Z'), NOW)).toBe(false);
    expect(isPastExam(item('ujian', 'belum', '2026-12-16T16:59:00Z'), NOW)).toBe(true);
  });
  it('menerima deadline dengan offset zona waktu', () => {
    expect(isPastExam(item('ujian', 'belum', '2026-12-17T09:59:00+07:00'), NOW)).toBe(true);
    expect(isPastExam(item('ujian', 'belum', '2026-12-17T10:00:00+07:00'), NOW)).toBe(false);
  });
});

describe('kindFromParam (K71)', () => {
  it('hanya "ujian" yang dikenali, selain itu tugas', () => {
    expect(kindFromParam('ujian')).toBe('ujian');
    expect(kindFromParam('tugas')).toBe('tugas');
    expect(kindFromParam('UJIAN')).toBe('tugas');
    expect(kindFromParam('')).toBe('tugas');
    expect(kindFromParam(undefined)).toBe('tugas');
    expect(kindFromParam(['ujian', 'tugas'])).toBe('tugas');
  });
});

describe('use case tugas meneruskan jenis', () => {
  const task: StudyTask = {
    id: 't1',
    title: 'UAS Kalkulus',
    kind: 'ujian',
    scheduleId: null,
    courseName: null,
    deadline: '2026-12-18T01:00:00Z',
    note: null,
    status: 'belum',
    completedAt: null,
    deadlineLabel: 'due_soon',
    createdAt: '2026-12-10T00:00:00Z',
  };
  const makeRepo = () => {
    const calls: { list: unknown[][]; create: unknown[]; update: unknown[][] } = { list: [], create: [], update: [] };
    const repo = {
      listTasks: async (...args: unknown[]) => {
        calls.list.push(args);
        return { items: [task], nextCursor: null };
      },
      createTask: async (input: unknown) => {
        calls.create.push(input);
        return task;
      },
      updateTask: async (...args: unknown[]) => {
        calls.update.push(args);
        return task;
      },
    } as unknown as StudyRepository;
    return { repo, calls };
  };

  it('saringan Ujian mengirim kind, Semua tidak', async () => {
    const { repo, calls } = makeRepo();
    const uc = createStudyUseCases(repo);
    await uc.listTasks('belum', 'ujian', null);
    await uc.listTasks('selesai', undefined, 'c1');
    expect(calls.list).toEqual([
      ['belum', 'ujian', null],
      ['selesai', undefined, 'c1'],
    ]);
  });

  it('simpan ubah tetap membawa kind ujian', async () => {
    const { repo, calls } = makeRepo();
    const uc = createStudyUseCases(repo);
    await uc.createTask({ kind: 'ujian', title: '  UAS Kalkulus ', deadline: task.deadline, note: ' ' });
    await uc.updateTask('t1', { kind: 'ujian', title: 'UAS Kalkulus', deadline: task.deadline, note: 'R.301' });
    expect(calls.create[0]).toEqual({ kind: 'ujian', title: 'UAS Kalkulus', deadline: task.deadline, note: null, scheduleId: null });
    expect(calls.update[0]).toEqual([
      't1',
      { kind: 'ujian', title: 'UAS Kalkulus', deadline: task.deadline, note: 'R.301', scheduleId: null },
    ]);
  });
});
