import type { QueryClient } from '@tanstack/react-query';

import type { HomeSummary, HomeUseCases } from '@/domain/home/home';
import { hasCode } from '@/domain/shared/errors';
import {
  monthNotEditableReason,
  serverMonthOf,
  type BudgetStatus,
  type WalletUseCases,
} from '@/domain/wallet/wallet';
import { formatRupiah } from '@/shared/format';

import { queryKeys } from '../shared/query-keys';

/** Bulan dikirim dari layar (K74), bukan dihitung ulang saat diketuk. */
export type SetBudgetInput = { month: string; amount: number };

/** Toast 422 `MONTH_NOT_EDITABLE` saat bulan server sudah lewat bulan yang dicoba (desain 9.9, K81, K87). */
export const MONTH_CHANGED_TOAST = 'Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya.';

/** Toast 422 `MONTH_NOT_EDITABLE` saat bulan server tidak maju: tanggal HP beda (desain 17, K94). */
export const DEVICE_CLOCK_TOAST = 'Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya.';

/** Rute D3 untuk bulan layar asal (K88, K90). */
export function budgetFormRoute(month: string) {
  return { pathname: '/anggaran' as const, params: { month } };
}

/**
 * Pilih toast untuk 422 `MONTH_NOT_EDITABLE` (K168, revisi K93). Ringkasan Beranda diambil segar lewat
 * use case langsung, jadi kegagalannya tidak pernah menulis status error ke cache Beranda. Berhasil →
 * cache diisi ringkasan segar. Gagal → tanggal di cache (hasil muat ulang `onError`). Bulannya lalu
 * dibandingkan dengan bulan yang dicoba (K87). Tidak pernah menolak, dan tidak mengirim `PUT` ulang (K81).
 */
export async function monthNotEditableToast(
  qc: QueryClient,
  home: Pick<HomeUseCases, 'getToday'>,
  attemptedMonth: string,
): Promise<string> {
  let serverDate: string | undefined;
  try {
    const summary = await home.getToday();
    qc.setQueryData(queryKeys.home, summary);
    serverDate = summary.date;
  } catch {
    serverDate = qc.getQueryData<HomeSummary>(queryKeys.home)?.date;
  }
  return monthNotEditableReason(attemptedMonth, serverMonthOf(serverDate)) === 'month-changed'
    ? MONTH_CHANGED_TOAST
    : DEVICE_CLOCK_TOAST;
}

/** Toast berhasil, sama untuk D3, Beranda, dan Dompet. Jatah harian dari respons server. */
export function savedBudgetToast(status: BudgetStatus): string {
  return status.today
    ? `Anggaran disimpan, jatah hari ini ${formatRupiah(status.today.dailyAllowance)}`
    : 'Anggaran disimpan';
}

/** 422 `MONTH_NOT_EDITABLE`: bulan yang tampil sudah bukan bulan berjalan. */
export function isMonthChanged(error: unknown): boolean {
  return hasCode(error, 'MONTH_NOT_EDITABLE');
}

/** Muat ulang Dompet dan Beranda. */
export function invalidateWalletAndHome(qc: QueryClient) {
  return Promise.all([
    qc.invalidateQueries({ queryKey: queryKeys.wallet.all }),
    qc.invalidateQueries({ queryKey: queryKeys.home }),
  ]);
}

/**
 * Opsi mutasi simpan anggaran (K81, K83). Sukses → muat ulang. `422` → muat ulang juga supaya layar
 * menggambar bulan yang baru, tetapi **tidak** ada request ulang ke bulan lain (mutasi tanpa retry).
 */
export function setBudgetMutationOptions(wallet: Pick<WalletUseCases, 'setBudget'>, qc: QueryClient) {
  return {
    mutationFn: ({ month, amount }: SetBudgetInput) => wallet.setBudget(month, amount),
    retry: false as const,
    onSuccess: () => invalidateWalletAndHome(qc),
    onError: (error: unknown) => (isMonthChanged(error) ? invalidateWalletAndHome(qc) : undefined),
  };
}

/**
 * Penjaga ketuk dua kali: selama satu penyimpanan berjalan, ketukan berikutnya diabaikan.
 * `isPending` TanStack baru berubah di render berikutnya, jadi dua ketukan cepat perlu penjaga sinkron.
 */
export function createSingleFlight() {
  let busy = false;
  return {
    get busy() {
      return busy;
    },
    /**
     * Jalankan `task` bila tidak ada yang berjalan. Mengembalikan `false` jika ketukan diabaikan.
     * `task` tetap dipanggil sinkron (executor Promise), tetapi lemparan sinkron jadi rejection
     * sehingga penjaga selalu dilepas (K95).
     */
    run(task: () => Promise<unknown>): boolean {
      if (busy) return false;
      busy = true;
      const release = () => {
        busy = false;
      };
      new Promise((resolve) => resolve(task())).then(release, release);
      return true;
    },
  };
}

/** Layar yang perlu memindahkan fokus pembaca layar ke judul jatah setelah "Pakai lagi" berhasil. */
export type FocusTarget = 'home' | 'wallet';

/**
 * Masa berlaku permintaan fokus. Cukup untuk PUT + refetch Beranda/Dompet di jaringan lokal.
 * Lewat dari ini (mis. PUT sukses tapi refetch gagal), permintaan dibuang supaya tidak "mencuri"
 * fokus pembaca layar saat bagian jatah tergambar jauh kemudian.
 */
export const ALLOWANCE_FOCUS_TTL_MS = 8_000;

let pendingFocus: { target: FocusTarget; expiresAt: number } | null = null;

export function requestAllowanceFocus(target: FocusTarget, now: number = Date.now()) {
  pendingFocus = { target, expiresAt: now + ALLOWANCE_FOCUS_TTL_MS };
}

/** Ambil permintaan fokus sekali pakai untuk layar ini. Permintaan kedaluwarsa ikut dibuang. */
export function takeAllowanceFocus(target: FocusTarget, now: number = Date.now()): boolean {
  if (!pendingFocus) return false;
  if (now > pendingFocus.expiresAt) {
    pendingFocus = null;
    return false;
  }
  if (pendingFocus.target !== target) return false;
  pendingFocus = null;
  return true;
}

/** Buang permintaan fokus: alur gagal, alur selesai tanpa bagian jatah tergambar, atau sesi berakhir. */
export function clearAllowanceFocus() {
  pendingFocus = null;
}

/**
 * Turunan hasil query anggaran bulan lalu untuk layar (K77, K78, K80).
 * - `data`: `undefined` saat gagal/belum ada data, `null` saat 404.
 * - `isPending`: juga `true` saat query berstatus error tapi sedang mengambil ulang. Tanpa ini D3
 *   memasang form kosong dari cache error, lalu isian awal tidak pernah muncul (defaultValues dibaca sekali).
 */
export function previousBudgetView(query: {
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  data: BudgetStatus | null | undefined;
}): { data: BudgetStatus | null | undefined; isPending: boolean } {
  return {
    data: query.isError ? undefined : query.data,
    isPending: query.isPending || (query.isError && query.isFetching),
  };
}
