import { QueryClient, QueryObserver, onlineManager, type QueryObserverOptions } from '@tanstack/query-core';

import type { HomeSummary } from '../src/domain/home/home';
import { isAppError, AppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import { budgetMonthFromParam, resolveCurrentMonth, usableServerDate } from '../src/domain/wallet/wallet';
import { queryKeys } from '../src/presentation/shared/query-keys';

/**
 * QA (Gilang, 28 Des 2026) PMT-33: kasus tepi D3 di luar contoh 23.6.
 * Bedanya dengan tes Dimas: QueryClient memakai opsi aplikasi asli (`app/_layout.tsx`: staleTime 30 dtk,
 * retry 1 untuk error jaringan), dan tiap kasus membandingkan bulan D3 dengan bulan berjalan D1 pada saat
 * yang sama. Syarat K179: tanpa param, D3 = D1, apa pun status query `home`.
 */

type Answer = string | null | 'hang';

function appClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: true,
        retryDelay: 5,
        retry: (count, error) => !(isAppError(error) && error.status >= 400 && error.status < 500) && count < 1,
      },
    },
  });
}

function setup(answers: Answer[]) {
  const qc = appClient();
  let call = 0;
  const options: QueryObserverOptions<HomeSummary, Error, string, HomeSummary, typeof queryKeys.home> = {
    queryKey: queryKeys.home,
    queryFn: (): Promise<HomeSummary> => {
      const answer = answers[Math.min(call, answers.length - 1)];
      call += 1;
      if (answer === 'hang') return new Promise(() => undefined);
      return answer === null
        ? Promise.reject(new AppError(0, NETWORK_ERROR_CODE, 'offline'))
        : Promise.resolve({ date: answer } as HomeSummary);
    },
    select: (d: HomeSummary) => d.date,
  };
  // D1 (Dompet) sudah terbuka dan memegang query `home`.
  const d1 = new QueryObserver(qc, options);
  const unsubscribe = d1.subscribe(() => undefined);
  const d1Month = (deviceMonth: string) =>
    resolveCurrentMonth(usableServerDate(d1.getCurrentResult()), deviceMonth);
  // Render pertama D3, persis seperti `budget-screen.tsx` (useQuery memakai hasil optimistik).
  const d3Month = (param: string | string[] | undefined, deviceMonth: string) => {
    const d3 = new QueryObserver(qc, options);
    return budgetMonthFromParam(param, usableServerDate(d3.getOptimisticResult(qc.defaultQueryOptions(options))), deviceMonth);
  };
  return { qc, d1, unsubscribe, d1Month, d3Month, calls: () => call };
}

const wait = (ms = 0) => new Promise((r) => setTimeout(r, ms));

afterEach(() => onlineManager.setOnline(true));

describe('QA PMT-33: D3 = D1 dengan opsi QueryClient aplikasi', () => {
  it('Q1. refetch gagal di dalam staleTime (tidak ada fetch saat D3 dibuka) → jam HP, sama dengan D1', async () => {
    const s = setup(['2026-12-31', null]);
    await wait();
    await s.d1.refetch(); // gagal 2x (retry 1)
    expect(s.d1.getCurrentResult().isError).toBe(true);
    expect(s.d3Month(undefined, '2027-01')).toBe('2027-01');
    expect(s.d3Month(undefined, '2027-01')).toBe(s.d1Month('2027-01'));
    s.unsubscribe();
  });

  it('Q2. di tengah retry (percobaan pertama gagal, retry belum jalan) → D3 sama dengan D1', async () => {
    const s = setup(['2026-12-31', null, 'hang']);
    await wait();
    void s.d1.refetch();
    await wait(1); // percobaan pertama gagal, retry menunggu
    expect(s.d3Month(undefined, '2027-01')).toBe(s.d1Month('2027-01'));
    s.unsubscribe();
  });

  it('Q3. HP offline setelah refetch gagal (fetch D3 tertahan/paused) → jam HP, sama dengan D1', async () => {
    const s = setup(['2026-12-31', null]);
    await wait();
    await s.d1.refetch();
    onlineManager.setOnline(false);
    expect(s.d3Month(undefined, '2027-01')).toBe('2027-01');
    expect(s.d3Month(undefined, '2027-01')).toBe(s.d1Month('2027-01'));
    s.unsubscribe();
  });

  it('Q4. muat pertama gagal (error tanpa data) → jam HP', async () => {
    const s = setup([null]);
    await wait(30);
    expect(s.d1.getCurrentResult().isError).toBe(true);
    expect(s.d3Month(undefined, '2027-01')).toBe('2027-01');
    expect(s.d3Month(undefined, '2027-01')).toBe(s.d1Month('2027-01'));
    s.unsubscribe();
  });

  it('Q5. pulih: gagal lalu refetch sukses 1 Jan → D3 Januari (bukan jam HP Desember)', async () => {
    const s = setup(['2026-12-31', null, null, '2027-01-01']);
    await wait();
    await s.d1.refetch();
    await s.d1.refetch();
    expect(s.d1.getCurrentResult().isError).toBe(false);
    expect(s.d3Month(undefined, '2026-12')).toBe('2027-01');
    s.unsubscribe();
  });

  it('Q6. tanggal server tidak sah (2026-02-30) → jam HP, sama dengan D1', async () => {
    const s = setup(['2026-02-30']);
    await wait();
    expect(s.d3Month(undefined, '2026-12')).toBe('2026-12');
    expect(s.d3Month(undefined, '2026-12')).toBe(s.d1Month('2026-12'));
    s.unsubscribe();
  });

  it('Q7. param ganda (?month=a&month=b) atau format aneh → bulan berjalan, tanpa crash', async () => {
    const s = setup(['2026-12-28']);
    await wait();
    expect(s.d3Month(['2026-12', '2026-11'], '2026-12')).toBe('2026-12');
    expect(s.d3Month('2026-13', '2026-12')).toBe('2026-12');
    expect(s.d3Month('2026-1', '2026-12')).toBe('2026-12');
    expect(s.d3Month(' 2026-11', '2026-12')).toBe('2026-12');
    expect(s.d3Month('', '2026-12')).toBe('2026-12');
    s.unsubscribe();
  });

  it('Q8. membuka D3 hanya menambah paling banyak satu GET home (K181), tidak berulang tiap render', async () => {
    const s = setup(['2026-12-28']);
    await wait();
    const before = s.calls();
    const d3 = new QueryObserver(s.qc, {
      queryKey: queryKeys.home,
      queryFn: () => Promise.resolve({ date: '2026-12-28' } as HomeSummary),
      select: (d: HomeSummary) => d.date,
    });
    const un = d3.subscribe(() => undefined);
    await wait();
    // Masih dalam staleTime 30 dtk → tidak ada GET tambahan sama sekali.
    expect(s.calls() - before).toBe(0);
    un();
    s.unsubscribe();
  });
});
