import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { container } from '@/data/container';
import { previousMonth } from '@/domain/shared/wib';
import type { LoadedBudget, TransactionInput } from '@/domain/wallet/wallet';

import { queryKeys } from '../shared/query-keys';
import { invalidateWalletAndHome, previousBudgetView, setBudgetMutationOptions } from './budget-save';

const wallet = container.wallet;

export function useCategories() {
  return useQuery({ queryKey: queryKeys.wallet.categories, queryFn: () => wallet.listCategories(), staleTime: Infinity });
}

export function useTransactions(month: string) {
  return useInfiniteQuery({
    queryKey: queryKeys.wallet.transactions(month),
    queryFn: ({ pageParam }) => wallet.listTransactions(month, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,
  });
}

export function useTransaction(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.wallet.transaction(id ?? ''),
    queryFn: () => wallet.getTransaction(id as string),
    enabled: !!id,
  });
}

export function useMonthSummary(month: string) {
  return useQuery({ queryKey: queryKeys.wallet.summary(month), queryFn: () => wallet.getMonthSummary(month) });
}

export function useBudget(month: string) {
  return useQuery({ queryKey: queryKeys.wallet.budget(month), queryFn: () => wallet.getBudgetStatus(month) });
}

/** Setelah mutasi transaksi/anggaran: muat ulang Dompet dan Beranda. */
function useInvalidateWallet() {
  const qc = useQueryClient();
  return () => invalidateWalletAndHome(qc);
}

export function useSaveTransaction(id?: string) {
  const invalidate = useInvalidateWallet();
  return useMutation({
    mutationFn: (input: TransactionInput) =>
      id ? wallet.updateTransaction(id, input) : wallet.createTransaction(input),
    onSuccess: invalidate,
  });
}

export function useDeleteTransaction() {
  const invalidate = useInvalidateWallet();
  return useMutation({ mutationFn: (id: string) => wallet.deleteTransaction(id), onSuccess: invalidate });
}

/**
 * Anggaran bulan lalu (DPT-07, K77). Key sama dengan `useBudget`, jadi cache dipakai bersama dan ikut
 * terinvalidasi setelah simpan. Tanpa retry: fitur ini hanya bantuan, gagal = "tidak ada data" (K78).
 */
export function usePreviousBudget(month: string): { data: LoadedBudget; isPending: boolean } {
  const previous = previousMonth(month);
  const query = useQuery({
    queryKey: queryKeys.wallet.budget(previous),
    queryFn: () => wallet.getBudgetStatus(previous),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
  return previousBudgetView(query);
}

/**
 * Tanggal server dari ringkasan Beranda (K91). Key dan `queryFn` sama dengan `useHomeToday`, jadi cache
 * dipakai bersama. Error sengaja tidak ditampilkan: selama belum ada data atau gagal, pemanggil memakai jam HP.
 */
export function useServerMonth() {
  return useQuery({
    queryKey: queryKeys.home,
    queryFn: () => container.home.getToday(),
    select: (d) => d.date,
  });
}

/** Simpan anggaran `{ month, amount }` (K74, K83). `422` ikut memuat ulang (K81). */
export function useSetBudget() {
  const qc = useQueryClient();
  return useMutation(setBudgetMutationOptions(wallet, qc));
}
