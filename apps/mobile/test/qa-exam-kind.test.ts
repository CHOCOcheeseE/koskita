import type { ApiClient } from '../src/data/api/client';
import { HttpStudyRepository } from '../src/data/study/http-study-repository';
import { createStudyUseCases, deadlineBadge, isPastExam, kindFromParam, type StudyTask } from '../src/domain/study/study';
import { queryKeys } from '../src/presentation/shared/query-keys';
import { taskSchema } from '../src/presentation/study/forms';

// QA KLH-04 sisi mobile: kasus tepi di luar tes pemilik.
const NOW = '2026-12-17T03:00:00.000Z';

const base: StudyTask = {
  id: 't1',
  title: 'UAS Kalkulus',
  kind: 'ujian',
  scheduleId: null,
  courseName: null,
  deadline: '2026-12-18T01:00:00.000Z',
  note: null,
  status: 'belum',
  completedAt: null,
  deadlineLabel: 'due_soon',
  createdAt: '2026-12-10T00:00:00.000Z',
};

function fakeApi() {
  const calls: { method: string; path: string; options?: { query?: Record<string, unknown>; body?: unknown } }[] = [];
  const api = {
    request: async (method: string, path: string, options?: { query?: Record<string, unknown>; body?: unknown }) => {
      calls.push({ method, path, options });
      if (path === '/v1/study/tasks' && method === 'GET') return { items: [base], nextCursor: null };
      return base;
    },
  } as unknown as ApiClient;
  return { api, calls };
}

describe('QA query key saringan (K69)', () => {
  it('Semua dan Ujian beda cache, keduanya di bawah prefix taskLists dan study.all', () => {
    const all = queryKeys.study.tasks('belum');
    const exam = queryKeys.study.tasks('belum', 'ujian');
    expect(all).toEqual(['study', 'tasks', 'belum', 'all']);
    expect(exam).toEqual(['study', 'tasks', 'belum', 'ujian']);
    for (const key of [all, exam, queryKeys.study.tasks('selesai', 'ujian')]) {
      expect(key.slice(0, 2)).toEqual([...queryKeys.study.taskLists]);
      expect(key[0]).toBe(queryKeys.study.all[0]);
    }
  });
});

describe('QA HttpStudyRepository kind', () => {
  it('saringan Semua tidak mengirim kind (undefined dibuang client); Ujian mengirim kind=ujian', async () => {
    const { api, calls } = fakeApi();
    const repo = new HttpStudyRepository(api);
    await repo.listTasks('belum');
    await repo.listTasks('selesai', 'ujian', 'c1');
    expect(calls[0].options?.query).toEqual({ status: 'belum', kind: undefined, cursor: undefined, limit: 20 });
    expect(calls[1].options?.query).toEqual({ status: 'selesai', kind: 'ujian', cursor: 'c1', limit: 20 });
  });

  it('centang lewat setTaskStatus hanya mengirim status (tidak menimpa kind)', async () => {
    const { api, calls } = fakeApi();
    const uc = createStudyUseCases(new HttpStudyRepository(api));
    await uc.setTaskStatus('t1', 'selesai');
    expect(calls[0]).toEqual({ method: 'PATCH', path: '/v1/study/tasks/t1', options: { body: { status: 'selesai' } } });
  });
});

describe('QA form tugas (Zod)', () => {
  const valid = { kind: 'ujian', title: 'UAS Kalkulus', scheduleId: null, date: '2026-12-18', time: '08:00', note: '' };
  it('kind wajib dan hanya tugas/ujian', () => {
    expect(taskSchema.safeParse(valid).success).toBe(true);
    expect(taskSchema.safeParse({ ...valid, kind: 'tugas' }).success).toBe(true);
    for (const kind of [undefined, '', 'UJIAN', 'kuis', null]) {
      expect(taskSchema.safeParse({ ...valid, kind }).success).toBe(false);
    }
  });
  it('validasi judul sama untuk kedua jenis', () => {
    for (const kind of ['tugas', 'ujian']) {
      expect(taskSchema.safeParse({ ...valid, kind, title: 'ab' }).success).toBe(false);
      expect(taskSchema.safeParse({ ...valid, kind, title: 'x'.repeat(81) }).success).toBe(false);
      expect(taskSchema.safeParse({ ...valid, kind, title: 'x'.repeat(80) }).success).toBe(true);
    }
  });
});

describe('QA lencana ujian', () => {
  it('ujian due_soon besok -> "tomorrow", hari ini -> "today"; ujian null tidak berlencana', () => {
    expect(deadlineBadge(base, '2026-12-17')).toBe('tomorrow');
    expect(deadlineBadge({ ...base, deadline: '2026-12-17T03:00:00.000Z' }, '2026-12-17')).toBe('today');
    expect(deadlineBadge({ ...base, deadlineLabel: null, deadline: '2026-12-21T01:00:00.000Z' }, '2026-12-17')).toBeNull();
  });
  it('isPastExam: deadline tidak valid tidak dianggap lewat (NaN), ujian selesai tidak pernah lewat', () => {
    expect(isPastExam({ ...base, deadline: 'bukan-tanggal' }, NOW)).toBe(false);
    expect(isPastExam({ ...base, status: 'selesai', deadline: '2020-01-01T00:00:00Z' }, NOW)).toBe(false);
  });
  it('kindFromParam aman untuk array berisi satu "ujian" (expo-router bisa memberi array)', () => {
    // Desain K71: nilai selain tepat "ujian" dianggap tugas. Array tunggal ikut aturan itu.
    expect(kindFromParam(['ujian'])).toBe('tugas');
  });
});
