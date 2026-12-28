import { QueryClient, QueryObserver, type QueryObserverOptions } from '@tanstack/query-core';

import type { HomeSummary } from '../src/domain/home/home';
import { AppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import { budgetMonthFromParam, usableServerDate } from '../src/domain/wallet/wallet';
import { queryKeys } from '../src/presentation/shared/query-keys';

/**
 * PMT-33 (arsitektur 23.6): D3 Anggaran memilih bulan dari `usableServerDate(useServerMonth())`,
 * sumber yang sama dengan D1/D2/D4. Render pertama layar baru ditiru dengan observer kedua di
 * QueryClient yang sama lewat `getOptimisticResult` (yang dipakai `useQuery` di render pertama).
 */

declare const __dirname: string;

type Answer = string | null;

function setup(answers: Answer[]) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  let call = 0;
  // Opsi sama dengan `useServerMonth` (hooks.ts): key `home`, `select: d => d.date`.
  const options: QueryObserverOptions<HomeSummary, Error, string, HomeSummary, typeof queryKeys.home> = {
    queryKey: queryKeys.home,
    queryFn: (): Promise<HomeSummary> => {
      const answer = answers[Math.min(call, answers.length - 1)];
      call += 1;
      return answer === null
        ? Promise.reject(new AppError(0, NETWORK_ERROR_CODE, 'offline'))
        : Promise.resolve({ date: answer } as HomeSummary);
    },
    select: (d: HomeSummary) => d.date,
  };
  /** Layar lain (misal D1) yang memuat `home` lebih dulu. */
  const first = new QueryObserver(qc, options);
  const unsubscribe = first.subscribe(() => undefined);
  /** Bulan yang dikunci D3 di render pertama, dihitung persis seperti `budget-screen.tsx`. */
  const openBudget = (param: string | string[] | undefined, deviceMonth: string) => {
    const d3 = new QueryObserver(qc, options);
    const result = d3.getOptimisticResult(qc.defaultQueryOptions(options));
    return budgetMonthFromParam(param, usableServerDate(result), deviceMonth);
  };
  return { first, unsubscribe, openBudget };
}

const flush = () => new Promise((r) => setTimeout(r, 0));

describe('PMT-33: D3 memakai sumber tanggal server yang sama dengan D1/D2/D4', () => {
  it('1. data 28 Des lalu refetch gagal, jam HP Januari, tanpa param → Januari 2027 (sama dengan D1)', async () => {
    const { first, unsubscribe, openBudget } = setup(['2026-12-28', null]);
    await flush();
    await first.refetch();
    expect(first.getCurrentResult().isError).toBe(true);
    expect(openBudget(undefined, '2027-01')).toBe('2027-01');
    unsubscribe();
  });

  it('1b. kontrol: jalur lama (data cache mentah) memberi Desember, jadi beda dengan D1', async () => {
    const { first, unsubscribe } = setup(['2026-12-28', null]);
    await flush();
    await first.refetch();
    const raw = first.getCurrentResult().data;
    expect(raw).toBe('2026-12-28');
    expect(budgetMonthFromParam(undefined, raw, '2027-01')).toBe('2026-12');
    unsubscribe();
  });

  it('2. data 28 Des sukses, jam HP Januari, tanpa param → Desember 2026', async () => {
    const { unsubscribe, openBudget } = setup(['2026-12-28']);
    await flush();
    expect(openBudget(undefined, '2027-01')).toBe('2026-12');
    unsubscribe();
  });

  it('3. param 2026-11 dengan bulan server Desember → November 2026', async () => {
    const { unsubscribe, openBudget } = setup(['2026-12-28']);
    await flush();
    expect(openBudget('2026-11', '2026-12')).toBe('2026-11');
    unsubscribe();
  });

  it('4. param 2026-10 dengan bulan server Desember → Desember 2026 (K173 tetap)', async () => {
    const { unsubscribe, openBudget } = setup(['2026-12-28']);
    await flush();
    expect(openBudget('2026-10', '2026-12')).toBe('2026-12');
    unsubscribe();
  });

  it('5. cache kosong (belum pernah dimuat) → jam HP', () => {
    const { unsubscribe, openBudget } = setup(['2026-12-28']);
    expect(openBudget(undefined, '2026-12')).toBe('2026-12');
    unsubscribe();
  });

  it('8. lewat tahun: 31 Des sukses, jam HP Januari, param 2027-01 → Januari 2027 (dalam ±1)', async () => {
    const { unsubscribe, openBudget } = setup(['2026-12-31']);
    await flush();
    expect(openBudget('2027-01', '2027-01')).toBe('2027-01');
    unsubscribe();
  });
});

describe('PMT-33: cek statis budget-screen.tsx (23.6 no. 6 dan 7)', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fs = require('fs') as { readFileSync: (p: string, e: string) => string };
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const path = require('path') as { join: (...p: string[]) => string };
  const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'presentation', 'wallet', 'budget-screen.tsx'), 'utf8');
  const screen = source.slice(source.indexOf('export function BudgetScreen'), source.indexOf('function BudgetFormBody'));

  it('7. tidak lagi membaca cache lewat getQueryData; memakai useServerMonth + usableServerDate', () => {
    expect(source).not.toContain('getQueryData');
    expect(/usableServerDate\(\s*useServerMonth\(\)\s*\)/.test(screen)).toBe(true);
  });

  it('6. bulan dikunci di render pertama: hanya dari useState(() => ...), tanpa setMonth atau efek', () => {
    expect(/const \[month\] = useState\(\(\) =>/.test(screen)).toBe(true);
    expect(screen).not.toContain('setMonth');
    expect(screen).not.toContain('useEffect');
    expect(screen).not.toContain('useMemo');
  });

  it('hook tanggal server dipanggil sebelum return mana pun (aturan hooks)', () => {
    expect(screen.includes('useServerMonth()')).toBe(true);
    expect(screen.indexOf('useServerMonth()') < screen.indexOf('return')).toBe(true);
  });
});
