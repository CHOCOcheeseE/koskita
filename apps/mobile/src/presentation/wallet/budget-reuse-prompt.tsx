import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, StyleSheet, View } from 'react-native';

import { container } from '@/data/container';
import { reuseOffer } from '@/domain/wallet/wallet';
import { formatMonthName, formatRupiah, rupiahSpeech } from '@/shared/format';
import { spacing } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { EmptyState, InfoBar, Skeleton, useToast } from '@/shared/ui/feedback';
import { Txt } from '@/shared/ui/text';
import { TOAST_LONG_MS } from '@/shared/ui/toast-duration';

import { errorMessage } from '../shared/error-messages';
import {
  clearAllowanceFocus,
  createSingleFlight,
  isMonthChanged,
  monthNotEditableToast,
  requestAllowanceFocus,
  savedBudgetToast,
  takeAllowanceFocus,
  type FocusTarget,
} from './budget-save';
import { usePreviousBudget, useSetBudget } from './hooks';
import { openBudgetForm } from './open-budget-form';

type ViewRef = ComponentRef<typeof View>;

/**
 * Bagian anggaran saat bulan berjalan belum punya anggaran (B1 dan D1, desain 16.3).
 * Bulan lalu ada → `BudgetReusePrompt`; 404/gagal → ajakan lama; masih dimuat → kerangka.
 */
export function NoBudgetSection({
  month,
  target,
  emptyMessage,
}: {
  /** Bulan yang sedang tampil (K75): B1 dari `HomeSummary.date`, D1 dari state `month`. */
  month: string;
  target: FocusTarget;
  /** Teks ajakan lama bila tidak ada anggaran bulan lalu. */
  emptyMessage: string;
}) {
  const previous = usePreviousBudget(month);
  if (previous.isPending) {
    return (
      <View style={styles.block} accessibilityLabel="Memuat anggaran" testID="kerangka-ajakan-anggaran">
        <Skeleton width="80%" />
        <Skeleton width="55%" />
        <Skeleton height={48} />
      </View>
    );
  }
  const offer = reuseOffer(previous.data);
  if (!offer) {
    return <EmptyState message={emptyMessage} actionLabel="Atur anggaran" onAction={() => openBudgetForm(month)} />;
  }
  return <BudgetReusePrompt month={month} offer={offer} target={target} />;
}

/** Ajakan dua tombol "Pakai Rp… lagi" / "Atur sendiri" (DPT-07c, K82). Teks dari desain 9.9. */
export function BudgetReusePrompt({
  month,
  offer,
  target,
}: {
  month: string;
  offer: { amount: number; fromMonth: string };
  target: FocusTarget;
}) {
  const toast = useToast();
  const qc = useQueryClient();
  const save = useSetBudget();
  const [guard] = useState(createSingleFlight);
  // Tombol tetap "memuat" selama alasan 422 dicari; `isPending` mutasi sudah false saat itu (desain 17).
  const [resolving, setResolving] = useState(false);
  const monthName = formatMonthName(month);
  const fromName = formatMonthName(offer.fromMonth);
  const busy = save.isPending || resolving;

  const reuse = () => {
    guard.run(() => {
      // Judul jatah baru tergambar sebelum mutateAsync selesai (invalidasi menunggu refetch),
      // jadi permintaan fokus dipasang dulu. Gagal → dibuang; PUT sukses tapi refetch gagal →
      // kedaluwarsa sendiri (ALLOWANCE_FOCUS_TTL_MS), jadi tidak tertinggal.
      requestAllowanceFocus(target);
      return save.mutateAsync({ month, amount: offer.amount }).then(
        (status) => toast.show(savedBudgetToast(status)),
        async (error: unknown) => {
          clearAllowanceFocus();
          if (!isMonthChanged(error)) return;
          setResolving(true);
          try {
            toast.show(await monthNotEditableToast(qc, container.home, month), { durationMs: TOAST_LONG_MS });
          } finally {
            setResolving(false);
          }
        },
      );
    });
  };

  return (
    <View style={styles.block} testID="ajakan-pakai-lagi">
      <Txt variant="body">Anggaran {monthName} belum diatur.</Txt>
      <Txt variant="body">
        {fromName} kamu pakai{' '}
        <Txt variant="bodyStrong" tabular>
          {formatRupiah(offer.amount)}
        </Txt>
        .
      </Txt>
      <View style={styles.actions}>
        <Button
          label={`Pakai ${formatRupiah(offer.amount)} lagi`}
          onPress={reuse}
          loading={busy}
          accessibilityLabel={`Pakai ${rupiahSpeech(offer.amount)} lagi untuk anggaran ${monthName}`}
          accessibilityHint={`Langsung menyimpan anggaran ${monthName}. Jatah harian dihitung ulang.`}
          testID="tombol-pakai-lagi"
        />
        <Button
          label="Atur sendiri"
          variant="secondary"
          disabled={busy}
          onPress={() => openBudgetForm(month)}
          accessibilityHint={`Buka form anggaran. Angka ${fromName} sudah terisi, bisa diubah.`}
          testID="tombol-atur-sendiri"
        />
      </View>
      {save.isError && !isMonthChanged(save.error) ? (
        <InfoBar message={errorMessage(save.error)} tone="unpaid" />
      ) : null}
    </View>
  );
}

/**
 * Ref untuk judul bagian jatah. Setelah "Pakai lagi" berhasil, fokus pembaca layar pindah ke sini
 * begitu bagian jatah tergambar (desain 16.7).
 */
export function useAllowanceFocus(target: FocusTarget) {
  const ref = useRef<ViewRef>(null);
  useEffect(() => {
    if (!takeAllowanceFocus(target)) return;
    const timer = setTimeout(() => {
      const node = ref.current ? findNodeHandle(ref.current) : null;
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    }, 300);
    return () => clearTimeout(timer);
  }, [target]);
  return ref;
}

const styles = StyleSheet.create({
  block: { gap: spacing.xs, paddingVertical: spacing.lg },
  actions: { gap: spacing.sm, marginTop: spacing.md, marginBottom: spacing.sm },
});
