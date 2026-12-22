import { PrismaService } from '../../common/data/prisma.service';
import { isUpcomingOnHome, TaskKind, TaskStatus } from '../domain/rules';
import { PrismaTaskRepository } from './prisma-study.repositories';

/**
 * QA KLH-04: query Prisma belum pernah dijalankan ke PostgreSQL di tes otomatis.
 * Tes ini menangkap argumen findMany lalu mengevaluasi `where` secara sederhana
 * terhadap data contoh, dan membandingkannya dengan fungsi murni isUpcomingOnHome.
 */
type Row = { id: string; userId: string; kind: TaskKind; status: TaskStatus; deadline: Date };

// Evaluator kecil untuk subset operator Prisma yang dipakai repository ini.
function matches(row: Record<string, unknown>, where: Record<string, unknown>): boolean {
  return Object.entries(where).every(([key, cond]) => {
    if (key === 'NOT') return !matches(row, cond as Record<string, unknown>);
    if (key === 'OR') return (cond as Record<string, unknown>[]).some((c) => matches(row, c));
    const value = row[key];
    if (cond instanceof Date) return (value as Date).getTime() === cond.getTime();
    if (cond && typeof cond === 'object') {
      const ops = cond as { lt?: Date; gt?: Date };
      if (ops.lt) return (value as Date).getTime() < ops.lt.getTime();
      if (ops.gt) return (value as Date).getTime() > ops.gt.getTime();
    }
    return value === cond;
  });
}

function fakePrisma() {
  const calls: { where: Record<string, unknown>; orderBy: unknown; take: number }[] = [];
  const prisma = {
    studyTask: {
      findMany: async (args: { where: Record<string, unknown>; orderBy: unknown; take: number }) => {
        calls.push(args);
        return [];
      },
    },
  } as unknown as PrismaService;
  return { prisma, calls };
}

const NOW = new Date('2026-12-17T03:00:00Z');
const at = (iso: string) => new Date(iso);
const rows: Row[] = [
  { id: 'a', userId: 'u1', kind: 'ujian', status: 'belum', deadline: at('2026-12-16T06:00:00Z') },
  { id: 'b', userId: 'u1', kind: 'ujian', status: 'belum', deadline: NOW },
  { id: 'c', userId: 'u1', kind: 'ujian', status: 'belum', deadline: at('2026-12-17T02:59:59Z') },
  { id: 'd', userId: 'u1', kind: 'tugas', status: 'belum', deadline: at('2026-12-16T16:59:00Z') },
  { id: 'e', userId: 'u1', kind: 'ujian', status: 'selesai', deadline: at('2026-12-20T00:00:00Z') },
  { id: 'f', userId: 'u1', kind: 'tugas', status: 'belum', deadline: at('2026-12-20T00:00:00Z') },
  { id: 'g', userId: 'u2', kind: 'tugas', status: 'belum', deadline: at('2026-12-20T00:00:00Z') },
  { id: 'h', userId: 'u1', kind: 'ujian', status: 'belum', deadline: at('2026-12-21T01:00:00Z') },
];

describe('QA PrismaTaskRepository KLH-04', () => {
  it('listUpcoming: where setara isUpcomingOnHome untuk semua baris contoh, urut deadline,id, take diteruskan', async () => {
    const { prisma, calls } = fakePrisma();
    await new PrismaTaskRepository(prisma).listUpcoming('u1', NOW, 3);
    expect(calls).toHaveLength(1);
    const { where, orderBy, take } = calls[0];
    expect(orderBy).toEqual([{ deadline: 'asc' }, { id: 'asc' }]);
    expect(take).toBe(3);
    for (const r of rows) {
      const expected = r.userId === 'u1' && isUpcomingOnHome(r, NOW);
      expect([r.id, matches(r, where)]).toEqual([r.id, expected]);
    }
  });

  it('list: tanpa kind tidak menambah filter kind (perilaku 1.3.0); dengan kind menyaring', async () => {
    const { prisma, calls } = fakePrisma();
    const repo = new PrismaTaskRepository(prisma);
    await repo.list('u1', 'belum', undefined, null, 21);
    await repo.list('u1', 'belum', 'ujian', null, 21);
    expect(calls[0].where).toEqual({ userId: 'u1', status: 'belum' });
    expect('kind' in calls[0].where).toBe(false);
    expect(calls[1].where).toEqual({ userId: 'u1', status: 'belum', kind: 'ujian' });
  });

  it('list dengan kursor + kind: filter kind tetap ada bersama OR kursor', async () => {
    const { prisma, calls } = fakePrisma();
    await new PrismaTaskRepository(prisma).list('u1', 'selesai', 'ujian', { value: NOW, id: 'x' }, 2);
    expect(calls[0].where).toMatchObject({ userId: 'u1', status: 'selesai', kind: 'ujian' });
    expect(calls[0].where.OR).toHaveLength(2);
  });
});
