import { QueryClient } from '@tanstack/query-core';

import type { HomeSummary } from '../src/domain/home/home';
import {
  budgetMonthFromParam,
  monthNotEditableReason,
  resolveCurrentMonth,
  serverMonthOf,
} from '../src/domain/wallet/wallet';
import {
  budgetFormRoute,
  createSingleFlight,
  DEVICE_CLOCK_TOAST,
  MONTH_CHANGED_TOAST,
  monthNotEditableToast,
} from '../src/presentation/wallet/budget-save';
import { queryKeys } from '../src/presentation/shared/query-keys';

/** Contoh uji bersama arsitektur 16.7 (PRB-05, PRB-06, PRB-07). */
function summary(date: string): HomeSummary {
  return { date } as HomeSummary;
}

/** `getToday` tiruan yang menghitung panggilan. `date` null → menolak. */
function fakeHome(date: string | null) {
  const home = {
    calls: 0,
    getToday: (): Promise<HomeSummary> => {
      home.calls += 1;
      return date === null ? Promise.reject(new Error('jaringan')) : Promise.resolve(summary(date));
    },
  };
  return home;
}

function newClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('resolveCurrentMonth (K85)', () => {
  it('no. 1: bulan server menang atas bulan HP', () => {
    expect(resolveCurrentMonth('2027-01-01', '2026-12')).toBe('2027-01');
  });

  it('no. 2: tanggal server belum ada → bulan HP', () => {
    expect(resolveCurrentMonth(undefined, '2027-02')).toBe('2027-02');
    expect(resolveCurrentMonth(null, '2027-02')).toBe('2027-02');
  });

  it('no. 3: format tidak sah → bulan HP', () => {
    for (const bad of ['abc', '', '2027-13-01', '2027-01', '2027-01-011']) {
      expect(resolveCurrentMonth(bad, '2027-02')).toBe('2027-02');
    }
  });

  it('serverMonthOf: null untuk tanggal tidak sah', () => {
    expect(serverMonthOf('2026-12-31')).toBe('2026-12');
    expect(serverMonthOf('2026-00-01')).toBeNull();
    expect(serverMonthOf(undefined)).toBeNull();
  });
});

describe('budgetMonthFromParam (K86)', () => {
  it('no. 4: param sah menang', () => {
    expect(budgetMonthFromParam('2027-01', '2026-12-31', '2026-12')).toBe('2027-01');
  });

  it('no. 5: tanpa param → bulan dari cache Beranda', () => {
    expect(budgetMonthFromParam(undefined, '2027-01-01', '2026-12')).toBe('2027-01');
  });

  it('no. 6: param tidak sah dan tanpa cache → jam HP', () => {
    const bads: (string | string[])[] = ['abc', '2027-13', ['2027-01'], ''];
    for (const bad of bads) {
      expect(budgetMonthFromParam(bad, undefined, '2026-12')).toBe('2026-12');
    }
  });
});

describe('monthNotEditableReason (K87)', () => {
  it('no. 7: bulan server lewat bulan yang dicoba → month-changed', () => {
    expect(monthNotEditableReason('2026-12', '2027-01')).toBe('month-changed');
  });

  it('no. 8: bulan server lebih kecil (jam HP lebih cepat) → device-clock', () => {
    expect(monthNotEditableReason('2027-02', '2027-01')).toBe('device-clock');
  });

  it('no. 9: muat ulang gagal → device-clock', () => {
    expect(monthNotEditableReason('2027-02', null)).toBe('device-clock');
  });

  it('no. 10: bulan sama → device-clock', () => {
    expect(monthNotEditableReason('2027-01', '2027-01')).toBe('device-clock');
  });

  it('no. 11: bulan server maju lebih dari satu bulan → month-changed', () => {
    expect(monthNotEditableReason('2026-12', '2027-02')).toBe('month-changed');
  });
});

describe('monthNotEditableToast (K93)', () => {
  it('teks toast jam HP sesuai desain 17', () => {
    expect(DEVICE_CLOCK_TOAST).toBe(
      'Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya.',
    );
  });

  it('no. 12: server 2027-01-01, dicoba 2026-12 → bulan berganti; getToday dipanggil sekali', async () => {
    const home = fakeHome('2027-01-01');
    expect(await monthNotEditableToast(newClient(), home, '2026-12')).toBe(MONTH_CHANGED_TOAST);
    expect(home.calls).toBe(1);
  });

  it('no. 13: getToday menolak → toast jam HP, helper tidak menolak', async () => {
    expect(await monthNotEditableToast(newClient(), fakeHome(null), '2027-02')).toBe(DEVICE_CLOCK_TOAST);
  });

  it('no. 14: server 2027-01-15, dicoba 2027-01 → toast jam HP', async () => {
    expect(await monthNotEditableToast(newClient(), fakeHome('2027-01-15'), '2027-01')).toBe(DEVICE_CLOCK_TOAST);
  });

  it('no. 15: cache segar 2026-12-31 tidak dipakai, ambil ulang 2027-01-01 → bulan berganti', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Infinity } } });
    qc.setQueryData(queryKeys.home, summary('2026-12-31'));
    const home = fakeHome('2027-01-01');
    expect(await monthNotEditableToast(qc, home, '2026-12')).toBe(MONTH_CHANGED_TOAST);
    expect(home.calls).toBe(1);
    expect(qc.getQueryData<HomeSummary>(queryKeys.home)?.date).toBe('2027-01-01');
  });

  it('tanggal server tidak sah dianggap gagal → toast jam HP', async () => {
    expect(await monthNotEditableToast(newClient(), fakeHome('rusak'), '2026-12')).toBe(DEVICE_CLOCK_TOAST);
  });

  it('tidak mencoba ulang walau QueryClient punya retry bawaan (toast tidak tertunda)', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: 3, retryDelay: 1 } } });
    const home = fakeHome(null);
    expect(await monthNotEditableToast(qc, home, '2027-02')).toBe(DEVICE_CLOCK_TOAST);
    expect(home.calls).toBe(1);
  });
});

describe('createSingleFlight (K95)', () => {
  it('no. 16: tugas pertama melempar sinkron → penjaga dilepas, run berikutnya jalan', async () => {
    const guard = createSingleFlight();
    expect(
      guard.run(() => {
        throw new Error('sinkron');
      }),
    ).toBe(true);
    await flush();
    expect(guard.busy).toBe(false);
    let ran = 0;
    expect(
      guard.run(async () => {
        ran += 1;
      }),
    ).toBe(true);
    expect(ran).toBe(1);
  });

  it('no. 17: tugas pertama belum selesai → run kedua false; tugas dipanggil sinkron', async () => {
    const guard = createSingleFlight();
    let finish: () => void = () => undefined;
    let firstCalls = 0;
    expect(
      guard.run(() => {
        firstCalls += 1;
        return new Promise<void>((resolve) => {
          finish = resolve;
        });
      }),
    ).toBe(true);
    expect(firstCalls).toBe(1);
    let secondCalls = 0;
    expect(
      guard.run(async () => {
        secondCalls += 1;
      }),
    ).toBe(false);
    expect(secondCalls).toBe(0);
    finish();
    await flush();
    expect(guard.busy).toBe(false);
  });
});

describe('budgetFormRoute (K88, K90)', () => {
  it('membentuk rute D3 dengan bulan layar asal', () => {
    expect(budgetFormRoute('2027-01')).toEqual({ pathname: '/anggaran', params: { month: '2027-01' } });
  });
});
