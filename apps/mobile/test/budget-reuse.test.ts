import { MutationObserver, QueryClient } from '@tanstack/query-core';

import { AppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import { monthWib, previousMonth } from '../src/domain/shared/wib';
import {
  budgetPrefill,
  createWalletUseCases,
  lastMonthRecap,
  reuseOffer,
  type BudgetStatus,
  type WalletRepository,
} from '../src/domain/wallet/wallet';
import { queryKeys } from '../src/presentation/shared/query-keys';
import {
  ALLOWANCE_FOCUS_TTL_MS,
  clearAllowanceFocus,
  createSingleFlight,
  isMonthChanged,
  MONTH_CHANGED_TOAST,
  previousBudgetView,
  requestAllowanceFocus,
  savedBudgetToast,
  setBudgetMutationOptions,
  takeAllowanceFocus,
  type SetBudgetInput,
} from '../src/presentation/wallet/budget-save';
import { formatMonthName } from '../src/shared/format';

/** Contoh uji bersama arsitektur 15.7 (DPT-07). */
function budget(month: string, amount: number, totalExpense: number): BudgetStatus {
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

const DES_OVER = budget('2026-12', 1_500_000, 1_620_000);
const DES_UNDER = budget('2026-12', 1_500_000, 1_380_000);
const DES_PAS = budget('2026-12', 1_500_000, 1_500_000);
const JAN = budget('2027-01', 1_700_000, 420_000);

describe('previousMonth (15.7 no. 3 dan 7)', () => {
  it('mundur satu bulan, termasuk pindah tahun', () => {
    expect(previousMonth('2027-01')).toBe('2026-12');
    expect(previousMonth('2027-03')).toBe('2027-02');
  });

  it('1 Jan 00.05 WIB: bulan berjalan 2027-01, bulan lalu 2026-12', () => {
    const now = new Date('2026-12-31T17:05:00Z');
    expect(monthWib(now)).toBe('2027-01');
    expect(previousMonth(monthWib(now))).toBe('2026-12');
  });

  it('31 Des 23.59 WIB: bulan berjalan masih 2026-12, bulan lalu 2026-11', () => {
    const now = new Date('2026-12-31T16:59:00Z');
    expect(monthWib(now)).toBe('2026-12');
    expect(previousMonth(monthWib(now))).toBe('2026-11');
  });
});

describe('budgetPrefill / lastMonthRecap / reuseOffer', () => {
  it('no. 1: Januari kosong, Desember lebih', () => {
    expect(budgetPrefill(null, DES_OVER)).toEqual({ amount: 1_500_000, fromMonth: '2026-12' });
    expect(lastMonthRecap(DES_OVER)).toEqual({
      month: '2026-12',
      amount: 1_500_000,
      totalExpense: 1_620_000,
      tone: 'over',
      difference: 120_000,
    });
    expect(reuseOffer(DES_OVER)).toEqual({ amount: 1_500_000, fromMonth: '2026-12' });
  });

  it('no. 2: Desember sisa 120.000 → nada under', () => {
    const recap = lastMonthRecap(DES_UNDER);
    expect([recap?.tone, recap?.difference, recap?.totalExpense]).toEqual(['under', 120_000, 1_380_000]);
  });

  it('no. 4: Desember 404 → tanpa isian, kilas, dan tawaran', () => {
    expect(budgetPrefill(null, null)).toEqual({ amount: null, fromMonth: null });
    expect(lastMonthRecap(null)).toBeNull();
    expect(reuseOffer(null)).toBeNull();
  });

  // Tanpa tawaran untuk no. 5 dan no. 9 dijaga pemanggil: ajakan "Pakai lagi" hanya dirender saat
  // status bulan ini `null` (PMT-16, parameter `current` di `reuseOffer` dihapus).
  it('no. 5: Januari sudah diatur → angka Januari tanpa petunjuk, kilas tetap', () => {
    expect(budgetPrefill(JAN, DES_OVER)).toEqual({ amount: 1_700_000, fromMonth: null });
    expect(lastMonthRecap(DES_OVER)).not.toBeNull();
  });

  it('no. 6: GET Desember gagal (undefined) → sama seperti tidak ada data', () => {
    expect(budgetPrefill(null, undefined)).toEqual({ amount: null, fromMonth: null });
    expect(lastMonthRecap(undefined)).toBeNull();
    expect(reuseOffer(undefined)).toBeNull();
  });

  it('no. 8: keluar pas sama dengan anggaran → under, sisa 0', () => {
    const recap = lastMonthRecap(DES_PAS);
    expect([recap?.tone, recap?.difference]).toEqual(['under', 0]);
  });

  it('no. 9: GET Januari gagal (undefined) → isian D3 tetap dari Desember', () => {
    expect(budgetPrefill(undefined, DES_OVER)).toEqual({ amount: 1_500_000, fromMonth: '2026-12' });
  });

  it('nama bulan kilas tanpa tahun', () => {
    expect(formatMonthName('2026-12')).toBe('Desember');
  });
});

function fakeRepo(setBudget: WalletRepository['setBudget']): WalletRepository {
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
    setBudget,
  };
}

describe('use case setBudget (K74, 15.7 no. 10)', () => {
  it('memakai bulan dari layar walau jam sudah Januari', async () => {
    const calls: [string, number][] = [];
    const repo = fakeRepo(async (month, amount) => {
      calls.push([month, amount]);
      return budget(month, amount, 0);
    });
    const clock = { now: () => new Date('2026-12-31T17:01:00Z') }; // 1 Jan 2027 00.01 WIB
    const wallet = createWalletUseCases(repo, clock);
    await wallet.setBudget('2026-12', 1_000_000);
    expect(calls).toEqual([['2026-12', 1_000_000]]);
  });
});

/** Jalankan mutasi seperti `useSetBudget`, tanpa React. */
function setup(setBudget: WalletRepository['setBudget']) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const calls: string[] = [];
  const repo = fakeRepo(async (month, amount) => {
    calls.push(month);
    return setBudget(month, amount);
  });
  const wallet = createWalletUseCases(repo, { now: () => new Date('2026-12-31T17:01:00Z') });
  const invalidated: unknown[] = [];
  const original = qc.invalidateQueries.bind(qc);
  qc.invalidateQueries = ((filters?: { queryKey?: unknown }) => {
    invalidated.push(filters?.queryKey);
    return original(filters as never);
  }) as typeof qc.invalidateQueries;
  const observer = new MutationObserver<BudgetStatus, unknown, SetBudgetInput>(
    qc,
    setBudgetMutationOptions(wallet, qc),
  );
  return { observer, calls, invalidated };
}

describe('simpan anggaran: Pakai lagi / D3 (K81, K83)', () => {
  it('sukses → invalidasi wallet.all + home, toast jatah dari server', async () => {
    const t = setup(async (month, amount) => ({
      ...budget(month, amount, 0),
      today: {
        date: '2027-01-01',
        daysLeftIncludingToday: 31,
        spentBeforeToday: 0,
        spentToday: 0,
        dailyAllowance: 48_387,
        remainingToday: 48_387,
        overTodayAmount: 0,
      },
    }));
    const status = await t.observer.mutate({ month: '2027-01', amount: 1_500_000 });
    expect(t.calls).toEqual(['2027-01']);
    expect(t.invalidated).toEqual([queryKeys.wallet.all, queryKeys.home]);
    expect(savedBudgetToast(status)).toBe('Anggaran disimpan, jatah hari ini Rp48.387');
  });

  it('422 bulan berganti → muat ulang, satu PUT saja, toast bulan berganti', async () => {
    const t = setup(async () => {
      throw new AppError(422, 'MONTH_NOT_EDITABLE', 'Hanya bulan berjalan');
    });
    const error = await t.observer.mutate({ month: '2026-12', amount: 1_000_000 }).catch((e: unknown) => e);
    expect(isMonthChanged(error)).toBe(true);
    expect(t.calls).toEqual(['2026-12']);
    expect(t.invalidated).toEqual([queryKeys.wallet.all, queryKeys.home]);
    expect(MONTH_CHANGED_TOAST).toBe('Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya.');
  });

  it('error lain → tidak muat ulang, error tetap ada untuk InfoBar', async () => {
    const t = setup(async () => {
      throw new AppError(0, NETWORK_ERROR_CODE, 'offline');
    });
    await t.observer.mutate({ month: '2027-01', amount: 1_500_000 }).catch(() => undefined);
    expect(t.calls).toEqual(['2027-01']);
    expect(t.invalidated).toEqual([]);
    expect(t.observer.getCurrentResult().isError).toBe(true);
    expect(isMonthChanged(t.observer.getCurrentResult().error)).toBe(false);
  });

  it('ketuk dua kali cepat → satu PUT', async () => {
    let release!: () => void;
    const t = setup(
      (month, amount) =>
        new Promise((resolve) => {
          release = () => resolve(budget(month, amount, 0));
        }),
    );
    const guard = createSingleFlight();
    const tap = () => guard.run(() => t.observer.mutate({ month: '2027-01', amount: 1_500_000 }));
    expect(tap()).toBe(true);
    expect(tap()).toBe(false);
    await Promise.resolve();
    release();
    await new Promise((r) => setTimeout(r, 0));
    expect(t.calls).toEqual(['2027-01']);
    expect(guard.busy).toBe(false);
    expect(tap()).toBe(true);
  });

  it('penjaga terbuka lagi setelah gagal', async () => {
    const guard = createSingleFlight();
    guard.run(() => Promise.reject(new Error('x')));
    await new Promise((r) => setTimeout(r, 0));
    expect(guard.busy).toBe(false);
  });
});

describe('fokus judul jatah setelah Pakai lagi', () => {
  afterEach(() => clearAllowanceFocus());

  it('sekali pakai dan per layar', () => {
    requestAllowanceFocus('home');
    expect(takeAllowanceFocus('wallet')).toBe(false);
    expect(takeAllowanceFocus('home')).toBe(true);
    expect(takeAllowanceFocus('home')).toBe(false);
  });

  it('sukses normal: bagian jatah tergambar dalam masa berlaku → fokus pindah (desain 16.7)', () => {
    requestAllowanceFocus('wallet', 0);
    expect(takeAllowanceFocus('wallet', ALLOWANCE_FOCUS_TTL_MS)).toBe(true);
  });

  it('lewat masa berlaku → dibuang, tidak dipakai layar mana pun', () => {
    requestAllowanceFocus('home', 0);
    expect(takeAllowanceFocus('wallet', ALLOWANCE_FOCUS_TTL_MS + 1)).toBe(false);
    expect(takeAllowanceFocus('home', 1)).toBe(false);
  });

  it('logout/sesi berakhir membersihkan permintaan (N1)', () => {
    requestAllowanceFocus('home');
    clearAllowanceFocus();
    expect(takeAllowanceFocus('home')).toBe(false);
  });
});

describe('previousBudgetView (K78, K80)', () => {
  it('error tanpa fetch → tidak ada data, tidak menunggu', () => {
    expect(previousBudgetView({ isPending: false, isError: true, isFetching: false, data: DES_OVER })).toEqual({
      data: undefined,
      isPending: false,
    });
  });

  it('error sedang refetch → masih menunggu', () => {
    expect(previousBudgetView({ isPending: false, isError: true, isFetching: true, data: DES_OVER }).isPending).toBe(true);
  });

  it('sukses sedang refetch di latar → tidak menunggu, data dipakai', () => {
    expect(previousBudgetView({ isPending: false, isError: false, isFetching: true, data: DES_OVER })).toEqual({
      data: DES_OVER,
      isPending: false,
    });
  });
});
