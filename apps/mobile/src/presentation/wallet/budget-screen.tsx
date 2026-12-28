import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { container } from '@/data/container';
import {
  budgetMonthFromParam,
  budgetPrefill,
  lastMonthRecap,
  usableServerDate,
  type LastMonthRecap as Recap,
} from '@/domain/wallet/wallet';
import { formatMonthName, formatRupiah, rupiahSpeech } from '@/shared/format';
import { fonts, spacing } from '@/shared/theme/tokens';
import { useColors } from '@/shared/theme/use-theme';
import { Button } from '@/shared/ui/button';
import { ErrorPanel, InfoBar, ScreenSkeleton, useToast } from '@/shared/ui/feedback';
import { AmountField } from '@/shared/ui/fields';
import { Gap, Screen, ScreenHeader } from '@/shared/ui/layout';
import { Txt } from '@/shared/ui/text';
import { TOAST_LONG_MS } from '@/shared/ui/toast-duration';

import { errorMessage } from '../shared/error-messages';
import { createSingleFlight, isMonthChanged, monthNotEditableToast, savedBudgetToast } from './budget-save';
import { budgetSchema, type BudgetForm } from './forms';
import { useBudget, usePreviousBudget, useServerMonth, useSetBudget } from './hooks';

/** D3 · Atur anggaran (hanya bulan berjalan). */
export function BudgetScreen() {
  const params = useLocalSearchParams<{ month?: string | string[] }>();
  // Sumber tanggal sama dengan D1/D2/D4 (K179). Saat refetch gagal, jatuh ke jam HP (QA-PMT26-01).
  const serverDate = usableServerDate(useServerMonth());
  // Bulan dikunci saat layar dibuka (K75, K89, K180): bulan dari layar asal, tanggal server lalu jam HP.
  // Lewat tengah malam judul tidak berubah, server yang menolak (422).
  const [month] = useState(() => budgetMonthFromParam(params.month, serverDate, container.wallet.currentMonth()));
  const budget = useBudget(month);
  const previous = usePreviousBudget(month);
  const header = (
    <ScreenHeader title={`Anggaran ${formatMonthName(month)}`} left={{ label: 'Batal', onPress: () => router.back() }} />
  );

  // Form dipasang setelah dua query selesai, karena defaultValues hanya dibaca sekali (K80).
  if (budget.isPending || previous.isPending) {
    return (
      <Screen header={header}>
        <ScreenSkeleton label="anggaran" rows={2} />
      </Screen>
    );
  }
  if (budget.isError) {
    return (
      <Screen header={header}>
        <ErrorPanel message={errorMessage(budget.error)} onRetry={() => budget.refetch()} />
      </Screen>
    );
  }
  const prefill = budgetPrefill(budget.data, previous.data);
  return (
    <Screen header={header}>
      <BudgetFormBody
        key={month}
        month={month}
        initial={prefill.amount}
        fromMonth={prefill.fromMonth}
        recap={lastMonthRecap(previous.data)}
        totalExpense={budget.data?.totalExpense ?? null}
      />
    </Screen>
  );
}

function BudgetFormBody({
  month,
  initial,
  fromMonth,
  recap,
  totalExpense,
}: {
  month: string;
  initial: number | null;
  fromMonth: string | null;
  recap: Recap | null;
  totalExpense: number | null;
}) {
  const toast = useToast();
  const qc = useQueryClient();
  const setBudget = useSetBudget();
  const [guard] = useState(createSingleFlight);
  // `isPending` mutasi sudah false saat alasan 422 dicari, jadi tombol ditahan lewat state lokal (desain 17).
  const [resolving, setResolving] = useState(false);
  const form = useForm<BudgetForm>({ resolver: zodResolver(budgetSchema), defaultValues: { amount: initial } });
  const submit = form.handleSubmit((values) => {
    guard.run(() =>
      setBudget.mutateAsync({ month, amount: values.amount as number }).then(
        (status) => {
          toast.show(savedBudgetToast(status));
          router.back();
        },
        async (error: unknown) => {
          if (!isMonthChanged(error)) return;
          // K81, K93: layar asal sudah dimuat ulang lewat invalidasi; tidak ada PUT kedua.
          setResolving(true);
          const message = await monthNotEditableToast(qc, container.home, month);
          toast.show(message, { durationMs: TOAST_LONG_MS });
          router.back();
        },
      ),
    );
  });
  const helper = fromMonth ? `↻ Diisi dari anggaran ${formatMonthName(fromMonth)}. Ubah kalau perlu.` : undefined;
  return (
    <>
      <Txt variant="heading">Berapa jatah pengeluaranmu bulan ini?</Txt>
      <Gap />
      {recap ? <LastMonthRecap recap={recap} /> : null}
      <Controller
        control={form.control}
        name="amount"
        render={({ field, fieldState }) => (
          <AmountField
            label="Anggaran bulan ini"
            large
            autoFocus
            value={field.value}
            onChange={field.onChange}
            inputRef={field.ref}
            error={fieldState.error?.message}
            helper={helper}
          />
        )}
      />
      {totalExpense ? (
        <Txt variant="body" color="inkMuted">
          Sudah keluar {formatRupiah(totalExpense)}.
        </Txt>
      ) : null}
      <Txt variant="body" color="inkMuted">
        Jatah harian langsung dihitung ulang setelah disimpan.
      </Txt>
      <Gap />
      {setBudget.isError && !isMonthChanged(setBudget.error) ? (
        <InfoBar message={errorMessage(setBudget.error)} tone="unpaid" />
      ) : null}
      <Button label="Simpan anggaran" onPress={submit} loading={setBudget.isPending || resolving} />
    </>
  );
}

/** Kilas bulan lalu (DPT-07b, desain 16.2): garis kiri putus-putus, nada hanya di bagian kurung. */
function LastMonthRecap({ recap }: { recap: Recap }) {
  const colors = useColors();
  const name = formatMonthName(recap.month);
  const over = recap.tone === 'over';
  const word = over ? 'lebih' : 'sisa';
  return (
    <View
      style={[styles.recap, { borderLeftColor: colors.line }]}
      accessible
      accessibilityLabel={`${name}, keluar ${rupiahSpeech(recap.totalExpense)} dari anggaran ${rupiahSpeech(recap.amount)}, ${word} ${rupiahSpeech(recap.difference)}`}
      testID="kilas-bulan-lalu"
    >
      <Txt variant="label" color="inkMuted">
        {name}: keluar{' '}
        <Txt variant="label" tabular>
          {formatRupiah(recap.totalExpense)}
        </Txt>{' '}
        dari anggaran{' '}
        <Txt variant="label" tabular>
          {formatRupiah(recap.amount)}
        </Txt>{' '}
        {over ? (
          <Txt variant="label" color="statusUnpaid" tabular style={styles.strong}>
            ! (lebih {formatRupiah(recap.difference)})
          </Txt>
        ) : (
          <Txt variant="label" tabular>
            (sisa {formatRupiah(recap.difference)})
          </Txt>
        )}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  recap: {
    borderLeftWidth: 2,
    borderStyle: 'dashed',
    paddingLeft: spacing.md,
    marginBottom: spacing.lg,
  },
  strong: { fontFamily: fonts.bodyBold },
});
