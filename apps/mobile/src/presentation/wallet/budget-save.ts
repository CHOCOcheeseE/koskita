import type { QueryClient } from '@tanstack/react-query';

import { hasCode } from '@/domain/shared/errors';
import type { BudgetStatus, WalletUseCases } from '@/domain/wallet/wallet';
import { formatRupiah } from '@/shared/format';

import { queryKeys } from '../shared/query-keys';

/** Bulan dikirim dari layar (K74), bukan dihitung ulang saat diketuk. */
export type SetBudgetInput = { month: string; amount: number };

/** Toast 422 `MONTH_NOT_EDITABLE` (desain 9.9, final K81). */
export const MONTH_CHANGED_TOAST = 'Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya.';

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
    /** Jalankan `task` bila tidak ada yang berjalan. Mengembalikan `false` jika ketukan diabaikan. */
    run(task: () => Promise<unknown>): boolean {
      if (busy) return false;
      busy = true;
      task().then(
        () => {
          busy = false;
        },
        () => {
          busy = false;
        },
      );
      return true;
    },
  };
}

/** Layar yang perlu memindahkan fokus pembaca layar ke judul jatah setelah "Pakai lagi" berhasil. */
export type FocusTarget = 'home' | 'wallet';

let pendingFocus: FocusTarget | null = null;

export function requestAllowanceFocus(target: FocusTarget) {
  pendingFocus = target;
}

/** Ambil permintaan fokus sekali pakai untuk layar ini. */
export function takeAllowanceFocus(target: FocusTarget): boolean {
  if (pendingFocus !== target) return false;
  pendingFocus = null;
  return true;
}
