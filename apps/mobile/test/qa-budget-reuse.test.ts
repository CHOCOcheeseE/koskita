import { MutationObserver, QueryClient, QueryObserver } from '@tanstack/query-core';

import { AppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import { monthWib, previousMonth } from '../src/domain/shared/wib';
import {
  budgetPrefill,
  createWalletUseCases,
  lastMonthRecap,
  reuseOffer,
  type BudgetStatus,
  type LoadedBudget,
  type WalletRepository,
} from '../src/domain/wallet/wallet';
import { formatMonthName } from '../src/shared/format';
import {
  createSingleFlight,
  isMonthChanged,
  previousBudgetView,
  requestAllowanceFocus,
  savedBudgetToast,
  setBudgetMutationOptions,
  takeAllowanceFocus,
  type SetBudgetInput,
} from '../src/presentation/wallet/budget-save';
import { queryKeys } from '../src/presentation/shared/query-keys';

/**
 * QA DPT-07 (Gilang): kasus tepi di luar contoh 15.7.
 * Bug terbuka ditandai `it.failing` supaya suite tetap hijau sampai diperbaiki.
 */

function status(month: string, amount: number, totalExpense: number): BudgetStatus {
  return {
    month,
    amount,
    totalExpense,
    remainingBudget: Math.max(0, amount - totalExpense),
    overBudgetAmount: Math.max(0, totalExpense - amount),
    today: null,
    week: null,
  };
}

function repoWith(overrides: Partial<WalletRepository>): WalletRepository {
  const no = () => Promise.reject(new Error('tidak dipakai'));
  return {
    listCategories: no,
    listTransactions: no,
    getTransaction: no,
    createTransaction: no,
    updateTransaction: no,
    deleteTransaction: no,
    getMonthSummary: no,
    getBudgetStatus: no,
    setBudget: no,
    ...overrides,
  };
}

/** Opsi query persis seperti `usePreviousBudget` (hooks.ts). */
function previousQueryOptions(month: string, fetcher: (m: string) => Promise<BudgetStatus | null>) {
  const previous = previousMonth(month);
  return {
    queryKey: queryKeys.wallet.budget(previous),
    queryFn: () => fetcher(previous),
    retry: false as const,
    staleTime: 5 * 60 * 1000,
  };
}

/** Hasil render pertama `useQuery` (useBaseQuery memasang `_optimisticResults: 'optimistic'`). */
function firstRender(qc: QueryClient, options: ReturnType<typeof previousQueryOptions>) {
  const defaulted = { ...qc.defaultQueryOptions(options), _optimisticResults: 'optimistic' as const };
  const observer = new QueryObserver(qc, defaulted);
  return { observer, result: observer.getOptimisticResult(defaulted) };
}

/** Turunan `data` persis seperti `usePreviousBudget` (lewat `previousBudgetView`). */
function hookData(result: Parameters<typeof previousBudgetView>[0]): LoadedBudget {
  return previousBudgetView(result).data;
}

describe('previousMonth: semua bulan dan batas tahun', () => {
  it('12 bulan berurutan mundur satu', () => {
    const months = Array.from({ length: 12 }, (_, i) => `2027-${String(i + 1).padStart(2, '0')}`);
    expect(months.map(previousMonth)).toEqual([
      '2026-12',
      '2027-01',
      '2027-02',
      '2027-03',
      '2027-04',
      '2027-05',
      '2027-06',
      '2027-07',
      '2027-08',
      '2027-09',
      '2027-10',
      '2027-11',
    ]);
  });

  it('Maret di tahun kabisat dan bukan kabisat tetap Februari (tidak lompat karena tanggal 29-31)', () => {
    expect(previousMonth('2028-03')).toBe('2028-02');
    expect(previousMonth('2027-03')).toBe('2027-02');
  });

  it('batas WIB: 31 Des 16.59.59Z masih Desember, 17.00.00Z sudah Januari', () => {
    expect(monthWib(new Date('2026-12-31T16:59:59.999Z'))).toBe('2026-12');
    expect(monthWib(new Date('2026-12-31T17:00:00.000Z'))).toBe('2027-01');
  });

  it('jam HP di zona lain (mis. UTC-5) tidak mengubah bulan WIB', () => {
    // Instan yang sama: 31 Des 19.30 di New York = 1 Jan 07.30 WIB.
    const nyEvening = new Date('2026-12-31T19:30:00-05:00');
    expect(monthWib(nyEvening)).toBe('2027-01');
    expect(previousMonth(monthWib(nyEvening))).toBe('2026-12');
  });
});

describe('fungsi murni: nilai batas', () => {
  it('anggaran maksimum 100.000.000 ditawarkan apa adanya', () => {
    const max = status('2026-12', 100_000_000, 0);
    expect(reuseOffer(null, max)).toEqual({ amount: 100_000_000, fromMonth: '2026-12' });
    expect(budgetPrefill(null, max)).toEqual({ amount: 100_000_000, fromMonth: '2026-12' });
  });

  it('anggaran minimum Rp1, keluar Rp0 → sisa Rp1, nada under', () => {
    const recap = lastMonthRecap(status('2026-12', 1, 0));
    expect([recap?.tone, recap?.difference]).toEqual(['under', 1]);
  });

  it('lebih Rp1 → nada over, selisih 1', () => {
    const recap = lastMonthRecap(status('2026-12', 1_000_000, 1_000_001));
    expect([recap?.tone, recap?.difference]).toEqual(['over', 1]);
  });

  it('angka kilas diambil dari server, bukan dihitung ulang (server boleh beda dari amount - expense)', () => {
    const odd: BudgetStatus = { ...status('2026-12', 1_000, 400), remainingBudget: 999 };
    expect(lastMonthRecap(odd)?.difference).toBe(999);
  });

  it('bulan ini sudah ada (walau amount sama dengan bulan lalu) → tidak ada petunjuk', () => {
    expect(budgetPrefill(status('2027-01', 1_500_000, 0), status('2026-12', 1_500_000, 0))).toEqual({
      amount: 1_500_000,
      fromMonth: null,
    });
  });

  it('nama bulan petunjuk = bulan lalu, termasuk Desember saat Januari', () => {
    expect(formatMonthName(previousMonth('2027-01'))).toBe('Desember');
  });
});

describe('use case setBudget: bulan dari layar dipakai apa adanya', () => {
  it('31 Des 23.59 → bulan layar Desember; diketuk 1 Jan 00.01 tetap PUT Desember', async () => {
    const calls: string[] = [];
    let now = new Date('2026-12-31T16:59:00Z');
    const wallet = createWalletUseCases(
      repoWith({
        setBudget: async (month, amount) => {
          calls.push(month);
          return status(month, amount, 0);
        },
      }),
      { now: () => now },
    );
    const screenMonth = wallet.currentMonth();
    now = new Date('2026-12-31T17:01:00Z');
    await wallet.setBudget(screenMonth, 1_000_000);
    expect(calls).toEqual(['2026-12']);
    expect(wallet.isCurrentMonth(screenMonth)).toBe(false);
  });
});

describe('mutasi simpan anggaran: error selain 422 bulan berganti', () => {
  function setup(fail: unknown) {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const invalidated: unknown[] = [];
    const original = qc.invalidateQueries.bind(qc);
    qc.invalidateQueries = ((filters?: { queryKey?: unknown }) => {
      invalidated.push(filters?.queryKey);
      return original(filters as never);
    }) as typeof qc.invalidateQueries;
    let puts = 0;
    const wallet = createWalletUseCases(
      repoWith({
        setBudget: async () => {
          puts += 1;
          throw fail;
        },
      }),
      { now: () => new Date('2026-12-31T17:01:00Z') },
    );
    const observer = new MutationObserver<BudgetStatus, unknown, SetBudgetInput>(qc, setBudgetMutationOptions(wallet, qc));
    return { observer, invalidated, puts: () => puts };
  }

  it('400 VALIDATION_FAILED → tidak dianggap bulan berganti, tanpa invalidasi, satu PUT', async () => {
    const t = setup(new AppError(400, 'VALIDATION_FAILED', 'amount'));
    const err = await t.observer.mutate({ month: '2027-01', amount: 0 }).catch((e: unknown) => e);
    expect(isMonthChanged(err)).toBe(false);
    expect(t.invalidated).toEqual([]);
    expect(t.puts()).toBe(1);
  });

  it('422 dengan kode lain → bukan bulan berganti', () => {
    expect(isMonthChanged(new AppError(422, 'CATEGORY_TYPE_MISMATCH', 'x'))).toBe(false);
  });

  it('Error biasa / string / undefined → bukan bulan berganti (tidak melempar)', () => {
    expect(isMonthChanged(new Error('MONTH_NOT_EDITABLE'))).toBe(false);
    expect(isMonthChanged('MONTH_NOT_EDITABLE')).toBe(false);
    expect(isMonthChanged(undefined)).toBe(false);
  });

  it('error jaringan → tidak di-retry (satu PUT saja)', async () => {
    const t = setup(new AppError(0, NETWORK_ERROR_CODE, 'offline'));
    await t.observer.mutate({ month: '2027-01', amount: 1_500_000 }).catch(() => undefined);
    expect(t.puts()).toBe(1);
  });

  it('toast tanpa jatah bila respons today null', () => {
    expect(savedBudgetToast(status('2027-01', 1_500_000, 0))).toBe('Anggaran disimpan');
  });
});

describe('penjaga ketuk dua kali', () => {
  it('tiga ketukan beruntun saat pending → hanya yang pertama jalan', async () => {
    const guard = createSingleFlight();
    let release!: () => void;
    let runs = 0;
    const task = () => {
      runs += 1;
      return new Promise<void>((r) => {
        release = r;
      });
    };
    expect([guard.run(task), guard.run(task), guard.run(task)]).toEqual([true, false, false]);
    release();
    await new Promise((r) => setTimeout(r, 0));
    expect(runs).toBe(1);
    expect(guard.busy).toBe(false);
  });

  it('dua penjaga terpisah (Beranda dan Dompet) tidak saling mengunci', () => {
    const home = createSingleFlight();
    const wallet = createSingleFlight();
    expect(home.run(() => new Promise(() => undefined))).toBe(true);
    expect(wallet.run(() => Promise.resolve())).toBe(true);
  });
});

describe('fokus judul jatah: permintaan yang tidak terpakai', () => {
  afterEach(() => {
    takeAllowanceFocus('home');
    takeAllowanceFocus('wallet');
  });

  it('permintaan Dompet menimpa permintaan Beranda yang belum terpakai', () => {
    requestAllowanceFocus('home');
    requestAllowanceFocus('wallet');
    expect(takeAllowanceFocus('home')).toBe(false);
    expect(takeAllowanceFocus('wallet')).toBe(true);
  });

  // QA-DPT07-04 (rendah): permintaan fokus dipasang sebelum PUT dan hanya dibatalkan saat PUT gagal.
  // Kalau PUT sukses tapi refetch Beranda gagal (bagian jatah tidak tergambar), permintaan tertinggal
  // dan "mencuri" fokus pembaca layar saat bagian jatah tergambar lama kemudian (mis. tarik muat ulang).
  it('permintaan fokus tidak tertinggal setelah alur Pakai lagi selesai', () => {
    const t0 = 1_000_000;
    requestAllowanceFocus('home', t0); // reuse() → PUT sukses, tapi refetch home gagal
    // ... beberapa menit kemudian pengguna tarik muat ulang, AllowanceBlock baru tergambar:
    expect(takeAllowanceFocus('home', t0 + 3 * 60 * 1000)).toBe(false);
  });
});

describe('usePreviousBudget di atas query-core asli (K77, K78, K80)', () => {
  const DES = status('2026-12', 1_500_000, 1_620_000);

  it('K80: cache bulan lalu error tanpa data → observer baru (D3) tetap menunggu (isPending), lalu terisi', async () => {
    const qc = new QueryClient();
    let fail = true;
    const fetcher = async () => {
      if (fail) throw new AppError(500, 'HTTP_500', 'x');
      return DES;
    };
    const first = new QueryObserver(qc, previousQueryOptions('2027-01', fetcher));
    const unsub = first.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
    expect(first.getCurrentResult().isError).toBe(true);
    unsub();

    fail = false;
    const { observer: d3, result: optimistic } = firstRender(qc, previousQueryOptions('2027-01', fetcher));
    expect(optimistic.isPending).toBe(true); // form belum dipasang
    const unsub2 = d3.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
    expect(hookData(d3.getCurrentResult())).toEqual(DES);
    unsub2();
  });

  it('404 → null (bukan undefined), jadi ajakan lama dan tanpa tawaran', async () => {
    const qc = new QueryClient();
    const obs = new QueryObserver(qc, previousQueryOptions('2027-01', async () => null));
    const unsub = obs.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
    expect(hookData(obs.getCurrentResult())).toBeNull();
    expect(reuseOffer(null, hookData(obs.getCurrentResult()))).toBeNull();
    unsub();
  });

  it('retry: false → satu GET saja saat 500', async () => {
    const qc = new QueryClient();
    let gets = 0;
    const obs = new QueryObserver(
      qc,
      previousQueryOptions('2027-01', async () => {
        gets += 1;
        throw new AppError(500, 'HTTP_500', 'x');
      }),
    );
    const unsub = obs.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 20));
    expect(gets).toBe(1);
    unsub();
  });

  // QA-DPT07-02 (rendah): cache bulan lalu punya data lama, lalu refetch (mis. setelah invalidasi) gagal.
  // Query berstatus error DENGAN data. Saat D3 dibuka, refetch-on-mount tidak mengembalikan status ke
  // pending (karena data ada), jadi `isPending` false dan form langsung dipasang tanpa isian awal.
  // Begitu refetch sukses, kilas muncul tapi kolom tetap kosong tanpa petunjuk (defaultValues sudah dibaca).
  it('D3 menunggu refetch bulan lalu bila cache dalam status error (isian awal tidak hilang)', async () => {
    const qc = new QueryClient();
    let fail = false;
    const fetcher = async () => {
      if (fail) throw new AppError(0, NETWORK_ERROR_CODE, 'offline');
      return DES;
    };
    const home = new QueryObserver(qc, previousQueryOptions('2027-01', fetcher));
    const unsub = home.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
    fail = true;
    await qc.invalidateQueries({ queryKey: queryKeys.wallet.all });
    expect(home.getCurrentResult().isError).toBe(true);
    expect(home.getCurrentResult().data).toEqual(DES); // data lama masih ada
    unsub();

    fail = false;
    const { observer: d3, result: atMount } = firstRender(qc, previousQueryOptions('2027-01', fetcher));
    // Hook melaporkan isPending selama refetch dari status error, jadi form belum dipasang kosong.
    const view = previousBudgetView(atMount);
    const mountedEmpty = !view.isPending && view.data === undefined;
    expect(mountedEmpty).toBe(false);
    expect(view.isPending).toBe(true);
    const unsub2 = d3.subscribe(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
    expect(previousBudgetView(d3.getCurrentResult())).toEqual({ data: DES, isPending: false });
    unsub2();
  });
});
