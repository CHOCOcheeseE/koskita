import { MutationObserver, QueryClient, QueryObserver } from '@tanstack/query-core';

import type { HomeSummary } from '../src/domain/home/home';
import { AppError, isAppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import {
  budgetMonthFromParam,
  createWalletUseCases,
  resolveCurrentMonth,
  serverMonthOf,
  type BudgetStatus,
  type WalletRepository,
} from '../src/domain/wallet/wallet';
import {
  createSingleFlight,
  DEVICE_CLOCK_TOAST,
  isMonthChanged,
  MONTH_CHANGED_TOAST,
  monthNotEditableToast,
  savedBudgetToast,
  setBudgetMutationOptions,
  type SetBudgetInput,
} from '../src/presentation/wallet/budget-save';
import { queryKeys } from '../src/presentation/shared/query-keys';

/**
 * QA PRB-05/06/07 (Gilang, 24 Des 2026): kasus tepi produk 18.6 di atas query-core asli.
 * Alur simpan dirangkai seperti di layar: mutasi `setBudgetMutationOptions` → 422 → `monthNotEditableToast`,
 * dengan observer `home` aktif (Beranda/Dompet terpasang). Bug terbuka ditandai `it.failing`.
 */

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

function status(month: string, amount: number): BudgetStatus {
  return { month, amount, totalExpense: 0, remainingBudget: amount, overBudgetAmount: 0, today: null, week: null };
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

/** Retry bawaan aplikasi (app/_layout.tsx), dengan jeda 1 ms supaya tes cepat. */
function appClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retryDelay: 1,
        retry: (count, error) => !(isAppError(error) && error.status >= 400 && error.status < 500) && count < 1,
      },
    },
  });
}

/**
 * Server tiruan. `homeAnswers` = antrean jawaban `GET /v1/home/today` (tanggal, atau `null` = gagal jaringan);
 * jawaban terakhir dipakai terus. `PUT` ditolak 422 bila bulan bukan bulan server (sama dengan backend).
 */
function world(serverDate: string, homeAnswers: (string | null)[] = [serverDate]) {
  const qc = appClient();
  let homeCalls = 0;
  let puts = 0;
  const home = {
    getToday: (): Promise<HomeSummary> => {
      const answer = homeAnswers[Math.min(homeCalls, homeAnswers.length - 1)];
      homeCalls += 1;
      return answer === null
        ? Promise.reject(new AppError(0, NETWORK_ERROR_CODE, 'offline'))
        : Promise.resolve({ date: answer } as HomeSummary);
    },
  };
  const wallet = createWalletUseCases(
    repoWith({
      setBudget: async (month, amount) => {
        puts += 1;
        if (month !== serverDate.slice(0, 7)) {
          throw new AppError(422, 'MONTH_NOT_EDITABLE', 'Anggaran hanya bisa diatur untuk bulan berjalan');
        }
        return status(month, amount);
      },
    }),
    { now: () => new Date() },
  );
  // Beranda/Dompet terpasang: observer aktif dengan key dan queryFn yang sama dengan useHomeToday/useServerMonth.
  const screen = new QueryObserver<HomeSummary>(qc, { queryKey: queryKeys.home, queryFn: () => home.getToday() });
  const unsubscribe = screen.subscribe(() => undefined);
  const mutation = new MutationObserver<BudgetStatus, unknown, SetBudgetInput>(qc, setBudgetMutationOptions(wallet, qc));

  /** Satu ketukan simpan, persis rangkaian di budget-screen / budget-reuse-prompt. */
  async function tapSave(month: string, amount = 1_500_000): Promise<string> {
    return mutation.mutate({ month, amount }).then(
      (s) => savedBudgetToast(s),
      async (error: unknown) => (isMonthChanged(error) ? monthNotEditableToast(qc, home, month) : 'error-lain'),
    );
  }

  return {
    qc,
    home,
    screen,
    unsubscribe,
    tapSave,
    homeCalls: () => homeCalls,
    puts: () => puts,
  };
}

describe('alur 422 di atas query-core asli (PRB-06, K87, K93)', () => {
  it('PRB-06 no. 3: ajakan Desember, server sudah 1 Jan → toast bulan berganti, satu PUT, layar sudah Januari', async () => {
    const w = world('2027-01-01', ['2026-12-31', '2027-01-01']);
    await flush(); // Beranda dimuat 31 Des
    expect(w.screen.getCurrentResult().data?.date).toBe('2026-12-31');

    expect(await w.tapSave('2026-12')).toBe(MONTH_CHANGED_TOAST);
    expect(w.puts()).toBe(1);
    // Toast muncul setelah muat ulang (desain 17.4): layar di belakang sudah bulan server.
    expect(w.screen.getCurrentResult().data?.date).toBe('2027-01-01');
    // K93 opsi (a): GET awal + GET invalidasi + GET segar helper.
    expect(w.homeCalls()).toBe(3);
    w.unsubscribe();
  });

  it('keadaan B (jam HP kecepatan): dicoba Februari, server 15 Jan → toast jam HP', async () => {
    const w = world('2027-01-15');
    await flush();
    expect(await w.tapSave('2027-02')).toBe(DEVICE_CLOCK_TOAST);
    expect(w.puts()).toBe(1);
    w.unsubscribe();
  });

  it('422 berturut-turut tanpa pergantian bulan → selalu toast jam HP, satu PUT per ketukan', async () => {
    const w = world('2027-01-15');
    await flush();
    for (let i = 0; i < 3; i += 1) {
      expect(await w.tapSave('2027-02')).toBe(DEVICE_CLOCK_TOAST);
    }
    expect(w.puts()).toBe(3);
    w.unsubscribe();
  });

  it('PRB-06 no. 2: ringkasan Beranda selalu gagal → toast jam HP, helper tidak menolak', async () => {
    const w = world('2027-01-15', [null]);
    await flush();
    expect(await w.tapSave('2027-02')).toBe(DEVICE_CLOCK_TOAST);
    expect(w.puts()).toBe(1);
    w.unsubscribe();
  });

  it('PRB-06 no. 4 (regresi): jam HP benar → tersimpan, helper 422 tidak dipanggil', async () => {
    const w = world('2027-01-15');
    await flush();
    const before = w.homeCalls();
    expect(await w.tapSave('2027-01')).toBe('Anggaran disimpan');
    // Hanya GET invalidasi onSuccess, tanpa GET helper.
    expect(w.homeCalls()).toBe(before + 1);
    w.unsubscribe();
  });

  it('error selain 422 (400) → bukan toast 422, tanpa GET helper', async () => {
    const qc = appClient();
    let homeCalls = 0;
    const home = { getToday: () => ((homeCalls += 1), Promise.resolve({ date: '2027-01-15' } as HomeSummary)) };
    const wallet = createWalletUseCases(
      repoWith({ setBudget: async () => Promise.reject(new AppError(400, 'VALIDATION_FAILED', 'amount')) }),
      { now: () => new Date() },
    );
    const m = new MutationObserver<BudgetStatus, unknown, SetBudgetInput>(qc, setBudgetMutationOptions(wallet, qc));
    const out = await m.mutate({ month: '2027-01', amount: 0 }).then(
      () => 'ok',
      async (e: unknown) => (isMonthChanged(e) ? monthNotEditableToast(qc, home, '2027-01') : 'error-lain'),
    );
    expect(out).toBe('error-lain');
    expect(homeCalls).toBe(0);
  });

  // QA-PRB-01 (PMT-24, K168): GET invalidasi sudah sukses dengan bulan baru, lalu GET segar helper gagal
  // (jaringan putus sesaat). Helper memanggil `home.getToday()` langsung, jadi kegagalannya tidak pernah
  // menulis status error ke query `home` (Beranda tidak jadi ErrorPanel), dan cadangannya tanggal di cache.
  it('QA-PRB-01a: GET helper gagal tidak membuat query home berstatus error', async () => {
    const w = world('2027-01-01', ['2026-12-31', '2027-01-01', null]);
    await flush();
    await w.tapSave('2026-12');
    expect(w.qc.getQueryState(queryKeys.home)?.status).toBe('success');
    w.unsubscribe();
  });

  it('QA-PRB-01b: muat ulang (invalidasi) sudah dapat Januari → toast bulan berganti walau GET kedua gagal', async () => {
    const w = world('2027-01-01', ['2026-12-31', '2027-01-01', null]);
    await flush();
    expect(await w.tapSave('2026-12')).toBe(MONTH_CHANGED_TOAST);
    w.unsubscribe();
  });

  it('pengganti bukti QA-PRB-01: data segar tetap ada, isError false, toast bulan berganti', async () => {
    const w = world('2027-01-01', ['2026-12-31', '2027-01-01', null]);
    await flush();
    expect(await w.tapSave('2026-12')).toBe(MONTH_CHANGED_TOAST);
    const result = w.screen.getCurrentResult();
    expect(result.data?.date).toBe('2027-01-01');
    expect(result.isError).toBe(false);
    w.unsubscribe();
  });

  it('muat ulang dan helper sama-sama gagal → toast jam HP (cache masih Desember), helper tidak menolak', async () => {
    const w = world('2027-01-01', ['2026-12-31', null, null]);
    await flush();
    expect(await w.tapSave('2026-12')).toBe(DEVICE_CLOCK_TOAST);
    expect(w.screen.getCurrentResult().data?.date).toBe('2026-12-31');
    w.unsubscribe();
  });
});

describe('bulan berjalan Dompet: jam HP meleset menit dan minggu (K85)', () => {
  const cases: [string, string, string][] = [
    // [tanggal server, bulan HP, hasil]
    ['2027-01-01', '2026-12', '2027-01'], // HP telat beberapa menit lewat tengah malam
    ['2026-12-31', '2027-01', '2026-12'], // HP cepat beberapa menit
    ['2027-01-15', '2027-02', '2027-01'], // HP cepat beberapa minggu (keadaan B)
    ['2027-02-10', '2027-01', '2027-02'], // HP telat beberapa minggu
    ['2027-01-15', '2027-01', '2027-01'], // HP benar
  ];
  for (const [server, device, expected] of cases) {
    it(`server ${server}, HP ${device} → ${expected}`, () => {
      expect(resolveCurrentMonth(server, device)).toBe(expected);
    });
  }

  it('tanggal server rusak atau kosong → bulan HP tanpa error', () => {
    for (const bad of [null, undefined, '', ' 2027-01-0', '2027/01/01', '2027-1-01', '20270101xx']) {
      expect(resolveCurrentMonth(bad, '2027-02')).toBe('2027-02');
    }
  });
});

describe('D3 dari tautan tanpa bulan atau bulan aneh (K86)', () => {
  it('param dengan spasi, satu digit, tanggal penuh, newline, kosong → cadangan cache Beranda', () => {
    for (const weird of [' 2027-01', '2027-01 ', '2027-1', '2027-01-01', '2027-01\n', '', '2027-00', '27-01']) {
      expect(budgetMonthFromParam(weird, '2027-01-15', '2027-02')).toBe('2027-01');
    }
  });

  it('param array dua nilai → cadangan, walau isinya sah', () => {
    expect(budgetMonthFromParam(['2027-01', '2027-02'], undefined, '2026-12')).toBe('2026-12');
  });

  it('param sah tapi jauh dari bulan berjalan → bulan berjalan (K173 menggantikan K86)', () => {
    expect(budgetMonthFromParam('2020-01', '2027-01-15', '2027-01')).toBe('2027-01');
    expect(budgetMonthFromParam('2099-12', '2027-01-15', '2027-01')).toBe('2027-01');
  });

  it('cache Beranda berisi tanggal rusak → jam HP', () => {
    expect(budgetMonthFromParam(undefined, 'rusak', '2026-12')).toBe('2026-12');
  });
});

describe('serverMonthOf: validasi tanggal', () => {
  // QA-PRB-02 (PMT-25, K169): bagian hari ikut dicek, harus tanggal kalender nyata.
  it('QA-PRB-02: tanggal dengan hari tidak sah → null', () => {
    expect(serverMonthOf('2027-01-99')).toBeNull();
    expect(serverMonthOf('2027-01T00')).toBeNull();
  });

  it('29 Februari: kabisat sah, bukan kabisat null', () => {
    expect(serverMonthOf('2028-02-29')).toBe('2028-02');
    expect(serverMonthOf('2027-02-29')).toBeNull();
    expect(serverMonthOf('2027-02-30')).toBeNull();
  });
});

describe('createSingleFlight (PRB-07): kasus tepi', () => {
  it('tugas melempar non-Error (string) sinkron → tetap dilepas', async () => {
    const guard = createSingleFlight();
    guard.run(() => {
      throw 'aneh';
    });
    await flush();
    expect(guard.busy).toBe(false);
  });

  it('tugas mengembalikan nilai non-Promise → tetap dilepas', async () => {
    const guard = createSingleFlight();
    guard.run((() => 42) as unknown as () => Promise<unknown>);
    await flush();
    expect(guard.busy).toBe(false);
  });

  it('tugas menolak → dilepas, run berikutnya jalan', async () => {
    const guard = createSingleFlight();
    guard.run(() => Promise.reject(new Error('x')));
    await flush();
    let ran = false;
    expect(
      guard.run(async () => {
        ran = true;
      }),
    ).toBe(true);
    expect(ran).toBe(true);
  });

  it('penjaga Beranda dan Dompet tidak saling mengunci', () => {
    const homeGuard = createSingleFlight();
    const walletGuard = createSingleFlight();
    homeGuard.run(() => new Promise(() => undefined));
    expect(walletGuard.run(async () => undefined)).toBe(true);
  });

  it('busy tetap true selama alasan 422 dicari (tugas = mutasi + helper)', async () => {
    const w = world('2027-01-15', ['2027-01-15']);
    await flush();
    const guard = createSingleFlight();
    let done = false;
    guard.run(() => w.tapSave('2027-02').then(() => (done = true)));
    expect(guard.busy).toBe(true);
    await new Promise((r) => setTimeout(r, 20));
    expect(done).toBe(true);
    expect(guard.busy).toBe(false);
    w.unsubscribe();
  });
});
