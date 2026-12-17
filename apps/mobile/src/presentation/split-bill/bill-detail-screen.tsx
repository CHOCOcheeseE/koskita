import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Share, StyleSheet, View } from 'react-native';

import { clock } from '@/data/container';
import { hasCode } from '@/domain/shared/errors';
import { safeText } from '@/domain/shared/text';
import { todayWib } from '@/domain/shared/wib';
import {
  buildRemindAllMessage,
  buildRemindOneMessage,
  canRemindBill,
  canRemindShare,
  remindableShares,
  type RemindFormat,
} from '@/domain/split-bill/remind-bill';
import { canRepeatBill } from '@/domain/split-bill/repeat-bill';
import { isShareLate, paidCount, shareActionsFor, type Bill, type BillShare, type ShareAction } from '@/domain/split-bill/split-bill';
import { dueDateSpeech, dueSpeech, formatDueFullDate, formatDueMessageDate } from '@/shared/due-text';
import { formatRupiah, rupiahSpeech } from '@/shared/format';
import { motion, spacing } from '@/shared/theme/tokens';
import { useReduceMotion } from '@/shared/theme/use-theme';
import { Amount } from '@/shared/ui/amount';
import { Button } from '@/shared/ui/button';
import { DueLabel, MarginMarked } from '@/shared/ui/due';
import { confirmAction, EmptyState, ErrorPanel, InfoBar, ScreenSkeleton, StatusBadge, useToast } from '@/shared/ui/feedback';
import { Screen, ScreenHeader, SectionDivider } from '@/shared/ui/layout';
import { Txt } from '@/shared/ui/text';

import { useMyId } from '../auth/hooks';
import { errorMessage } from '../shared/error-messages';
import { useBill, useChangeShare, useDeleteBill, useGroup } from './hooks';
import { SHARE_STATUS_LABEL } from './share-labels';

/** Formatter yang disuntik ke fungsi pesan tagih (arsitektur K38). */
const REMIND_FORMAT: RemindFormat = { rupiah: (amount) => formatRupiah(amount), date: formatDueMessageDate };

/** Target menu bagikan yang sedang terbuka: "all", atau id bagian satu orang. */
type SharingTarget = string | null;

/** P6 · Detail tagihan */
export function BillDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bill = useBill(id);
  const myId = useMyId();
  const back = () => router.back();

  const header = (
    <ScreenHeader title={bill.data?.title ?? 'Tagihan'} left={{ label: '‹ Kembali', onPress: back, accessibilityLabel: 'Kembali' }} />
  );

  if (bill.isPending || (!bill.isError && !myId)) {
    return (
      <Screen header={header}>
        <ScreenSkeleton label="tagihan" rows={5} />
      </Screen>
    );
  }
  if (bill.isError) {
    return (
      <Screen header={header}>
        {hasCode(bill.error, 'NOT_FOUND') ? (
          <EmptyState message="Tagihan ini sudah dihapus." actionLabel="Kembali" onAction={back} />
        ) : hasCode(bill.error, 'NOT_GROUP_MEMBER') ? (
          <EmptyState message="Kamu bukan anggota grup ini lagi." actionLabel="Kembali ke Patungan" onAction={() => router.replace('/patungan')} />
        ) : (
          <ErrorPanel message={errorMessage(bill.error)} onRetry={() => bill.refetch()} />
        )}
      </Screen>
    );
  }

  return (
    <Screen header={header} refreshing={bill.isRefetching} onRefresh={() => bill.refetch()}>
      <BillBody bill={bill.data} myId={myId as string} onRefetch={() => bill.refetch()} />
    </Screen>
  );
}

function SettledBadge({ settled }: { settled: boolean }) {
  const reduceMotion = useReduceMotion();
  const [scale] = useState(() => new Animated.Value(1));
  const wasSettled = useRef(settled);
  useEffect(() => {
    if (settled && !wasSettled.current && !reduceMotion) {
      scale.setValue(0.6);
      Animated.timing(scale, { toValue: 1, duration: motion.base, useNativeDriver: true }).start();
    }
    wasSettled.current = settled;
  }, [settled, reduceMotion, scale]);
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      {settled ? <StatusBadge kind="settled" label="Selesai" /> : <StatusBadge kind="open" label="Belum selesai" />}
    </Animated.View>
  );
}

/**
 * Baris tenggat di kepala P6 (PTG-06b).
 * - Tanpa `dueDate`: tidak ada baris.
 * - `none` tapi `dueDate` ada (tagihan selesai): catatan riwayat tanpa lencana dan tanpa tanda margin.
 * - Lainnya: tanggal lengkap + DueLabel, tanda margin untuk due_soon/overdue.
 */
function DueHead({ bill }: { bill: Bill }) {
  if (!bill.dueDate) return null;
  const today = todayWib(clock.now());
  if (bill.dueStatus === 'none') {
    return (
      <Txt variant="label" color="inkMuted" style={styles.dueHead} accessibilityLabel={`Jatuh tempo ${dueDateSpeech(bill.dueDate)}`}>
        Jatuh tempo {formatDueFullDate(bill.dueDate)}
      </Txt>
    );
  }
  const due = dueSpeech(bill.dueStatus, bill.daysLeft, bill.dueDate, today);
  return (
    <MarginMarked dueStatus={bill.dueStatus}>
      <View
        style={styles.dueHead}
        accessible
        accessibilityLabel={`Jatuh tempo ${dueDateSpeech(bill.dueDate)}${due ? `, ${due}` : ''}`}
        testID="tenggat-tagihan"
      >
        <Txt variant="body">Jatuh tempo {formatDueFullDate(bill.dueDate)}</Txt>
        <DueLabel dueStatus={bill.dueStatus} daysLeft={bill.daysLeft} dueDate={bill.dueDate} today={today} />
      </View>
    </MarginMarked>
  );
}

function BillBody({ bill, myId, onRefetch }: { bill: Bill; myId: string; onRefetch: () => void }) {
  const toast = useToast();
  const change = useChangeShare(bill.id);
  const remove = useDeleteBill();
  // Nama grup hanya pelengkap pesan tagih; belum termuat atau gagal → pesan tanpa " di grup …" (K41).
  const group = useGroup(bill.groupId);
  const groupName = group.data?.name ?? null;
  const [sharing, setSharing] = useState<SharingTarget>(null);
  const sharingRef = useRef<SharingTarget>(null);
  // PRB-04 (K55): selama perubahan status bagian mana pun berjalan, semua tombol Ingatkan nonaktif,
  // supaya pesan tidak disusun dari data yang sebentar lagi berubah.
  const busy = change.isPending;
  const showRemindAll = canRemindBill(bill, myId);
  const remindCount = remindableShares(bill).length;
  const payerName = bill.payer.userId === myId ? 'kamu' : bill.payer.name;
  const creatorName = bill.createdBy.userId === myId ? 'kamu' : bill.createdBy.name;

  const run = async (share: BillShare, action: ShareAction) => {
    if (action === 'confirm' && share.status === 'belum_bayar') {
      const ok = await confirmAction({
        title: `Tandai bagian ${share.user.name} ${formatRupiah(share.amount)} lunas?`,
        message: 'Pakai ini kalau dibayar tunai.',
        confirmLabel: 'Tandai lunas',
      });
      if (!ok) return;
    }
    change.mutate(
      { shareId: share.id, action },
      {
        onSuccess: (updated) => {
          if (updated.status === 'settled') toast.show('Semua bagian lunas, tagihan selesai');
          else if (action === 'mark-paid') toast.show('Ditandai sudah transfer');
          else if (action === 'confirm') toast.show('Bagian ditandai lunas');
          else toast.show('Dikembalikan ke belum bayar');
        },
        onError: (error) => {
          if (hasCode(error, 'INVALID_SHARE_TRANSITION')) onRefetch();
        },
      },
    );
  };

  /** PTG-08: buka menu bagikan HP. Ditutup tanpa memilih → diam; gagal → toast (K42). */
  const remind = async (target: 'all' | BillShare) => {
    if (sharingRef.current || busy) return;
    const key = target === 'all' ? 'all' : target.id;
    const message =
      target === 'all'
        ? buildRemindAllMessage(bill, groupName, REMIND_FORMAT)
        : buildRemindOneMessage(bill, target, groupName, REMIND_FORMAT);
    sharingRef.current = key;
    setSharing(key);
    try {
      await Share.share({ message });
    } catch {
      toast.show('Menu bagikan tidak bisa dibuka');
    } finally {
      sharingRef.current = null;
      setSharing(null);
    }
  };

  const onDelete = async () => {
    const ok = await confirmAction({
      title: `Hapus tagihan ${bill.title}?`,
      message: 'Semua bagian ikut terhapus.',
      confirmLabel: 'Hapus',
      destructive: true,
    });
    if (!ok) return;
    remove.mutate(bill.id, {
      onSuccess: () => {
        toast.show('Tagihan dihapus');
        router.back();
      },
    });
  };

  const changeErrorActor = hasCode(change.error, 'NOT_BILL_PAYER')
    ? bill.payer.name
    : hasCode(change.error, 'NOT_SHARE_OWNER')
      ? 'pemilik bagian'
      : undefined;

  return (
    <>
      <Amount value={bill.totalAmount} variant="amountL" />
      <Txt variant="body" color="inkMuted">
        {bill.splitMethod === 'equal' ? 'bagi rata' : 'bagi manual'} · Dibayar {payerName} · dibuat {creatorName}
      </Txt>
      <View style={styles.statusRow}>
        <Txt variant="body">
          {paidCount(bill)} dari {bill.shares.length} lunas
        </Txt>
        <SettledBadge settled={bill.status === 'settled'} />
      </View>
      <DueHead bill={bill} />
      {change.isError ? (
        <InfoBar message={errorMessage(change.error, { actorName: changeErrorActor })} tone="unpaid" />
      ) : null}
      <SectionDivider />
      {showRemindAll ? (
        <View style={styles.remindAll}>
          <Txt variant="label" color="inkMuted" importantForAccessibility="no">
            {remindCount} orang belum bayar
          </Txt>
          <Button
            label="Ingatkan yang belum bayar"
            icon="↗"
            variant="secondary"
            onPress={() => remind('all')}
            disabled={busy || sharing === 'all'}
            accessibilityLabel={`Ingatkan yang belum bayar, ${remindCount} orang`}
            accessibilityHint="Membuka menu bagikan HP berisi pesan tagih. Tidak ada yang terkirim otomatis."
            testID="tombol-ingatkan-semua"
          />
        </View>
      ) : null}
      {bill.shares.map((share) => {
        const isMe = share.user.userId === myId;
        const isPayer = share.user.userId === bill.payer.userId;
        const actions = shareActionsFor(bill, share, myId);
        const pending = change.isPending && change.variables?.shareId === share.id;
        const name = `${isMe ? 'Kamu' : share.user.name}${isPayer ? ' (pembayar)' : ''}`;
        const late = isShareLate(bill, share);
        const statusText = SHARE_STATUS_LABEL[share.status];
        const showRemindOne = canRemindShare(bill, share, myId);
        return (
          <View key={share.id} style={styles.share}>
            <View
              accessible
              accessibilityLabel={`${name}, ${rupiahSpeech(share.amount)}, ${statusText.toLowerCase()}${late ? ', telat' : ''}`}
              style={styles.shareInfo}
            >
              <View style={styles.pair}>
                <Txt variant="bodyStrong" style={styles.flex}>
                  {name}
                </Txt>
                <Amount value={share.amount} />
              </View>
              <View style={styles.badges}>
                <StatusBadge kind={share.status} label={statusText} />
                {late ? <StatusBadge kind="late" label="Telat" /> : null}
              </View>
            </View>
            {isMe && !isPayer && share.status === 'menunggu_konfirmasi' ? (
              <Txt variant="label" color="inkMuted">
                Menunggu {bill.payer.name} mengecek
              </Txt>
            ) : null}
            {actions.length > 0 || showRemindOne ? (
              <View style={styles.actions}>
                {showRemindOne ? (
                  <Button
                    label="Ingatkan"
                    icon="↗"
                    variant="secondary"
                    size="compact"
                    onPress={() => remind(share)}
                    disabled={busy || sharing === share.id}
                    accessibilityLabel={`Ingatkan ${safeText(share.user.name) || 'Anggota'}, bagian ${rupiahSpeech(share.amount)}`}
                    accessibilityHint={`Membuka menu bagikan HP berisi pesan untuk ${safeText(share.user.name) || 'Anggota'}.`}
                    testID={`tombol-ingatkan-${share.id}`}
                  />
                ) : null}
                {actions.includes('mark-paid') ? (
                  <Button label="Aku sudah transfer" onPress={() => run(share, 'mark-paid')} loading={pending} style={styles.grow} />
                ) : null}
                {actions.includes('confirm') && share.status === 'menunggu_konfirmasi' ? (
                  <Button label="Terima" onPress={() => run(share, 'confirm')} loading={pending} />
                ) : null}
                {actions.includes('reject') ? (
                  <Button label="Belum masuk" variant="secondary" onPress={() => run(share, 'reject')} disabled={pending} />
                ) : null}
                {actions.includes('confirm') && share.status === 'belum_bayar' ? (
                  <Button
                    label="Tandai lunas"
                    variant="text"
                    onPress={() => run(share, 'confirm')}
                    loading={pending}
                    accessibilityLabel={`Tandai bagian ${share.user.name} lunas`}
                  />
                ) : null}
              </View>
            ) : null}
          </View>
        );
      })}
      {canRepeatBill(bill, myId) ? (
        <View style={styles.repeat}>
          <Button
            label="Buat lagi"
            icon="↻"
            variant="secondary"
            onPress={() =>
              router.push({ pathname: '/grup/[id]/tagihan-baru', params: { id: bill.groupId, dariTagihan: bill.id } })
            }
            accessibilityLabel={`Buat lagi tagihan ${bill.title}`}
            accessibilityHint="Membuka form tagihan baru yang sudah terisi. Tagihan ini tidak berubah."
            testID="tombol-buat-lagi"
          />
          <Txt variant="label" color="inkMuted" importantForAccessibility="no">
            Salin ke tagihan baru. Yang ini tidak berubah.
          </Txt>
        </View>
      ) : null}
      {bill.canDelete ? (
        <View style={styles.delete}>
          {remove.isError ? <InfoBar message={errorMessage(remove.error)} tone="unpaid" /> : null}
          <Button label="Hapus tagihan" variant="danger-text" onPress={onDelete} loading={remove.isPending} loadingLabel="Menghapus…" />
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  grow: { flexGrow: 1 },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  share: { paddingVertical: spacing.md, gap: spacing.xs },
  pair: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  shareInfo: { gap: spacing.xs },
  badges: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
  dueHead: { marginTop: spacing.sm, gap: spacing.xs },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xs },
  remindAll: { gap: spacing.xs, marginTop: spacing.sm, marginBottom: spacing.xs },
  repeat: { marginTop: spacing.xl, gap: spacing.xs },
  delete: { marginTop: spacing.xl },
});
