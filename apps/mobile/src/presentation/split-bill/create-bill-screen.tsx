import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, StyleSheet, View, type TextInput } from 'react-native';
import { z } from 'zod';

import { clock } from '@/data/container';
import { hasCode } from '@/domain/shared/errors';
import { todayWib } from '@/domain/shared/wib';
import { dayOfDate, prefillFromBill } from '@/domain/split-bill/repeat-bill';
import {
  daysBetween,
  dueDateRange,
  dueDateShortcuts,
  manualSplitGap,
  type Bill,
  type GroupDetail,
  type SplitMethod,
} from '@/domain/split-bill/split-bill';
import { duePreviewText, formatDueFullDate } from '@/shared/due-text';
import { formatRupiah, MONTH_NAMES } from '@/shared/format';
import { spacing } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { ErrorPanel, InfoBar, ScreenSkeleton, useToast } from '@/shared/ui/feedback';
import { AmountField, ChipGroup, OptionalDateField, Segmented, TextField } from '@/shared/ui/fields';
import { Gap, Screen, ScreenHeader } from '@/shared/ui/layout';
import { CopyRibbon, NoteLine, TaskCheckbox } from '@/shared/ui/misc';
import { Txt } from '@/shared/ui/text';

import { useMyId } from '../auth/hooks';
import { errorMessage, fieldErrors } from '../shared/error-messages';
import { isSingleLine, SINGLE_LINE_MESSAGE } from '../shared/single-line';
import { rupiahField } from '../wallet/forms';
import { useBill, useCreateBill, useGroup } from './hooks';

/** Cadangan jika `details.dueDate` kosong (desain 9.2). */
function dueFallbackMessage(dueDate: string | null, today: string): string {
  return dueDate && dueDate > today ? 'Jatuh tempo paling lambat 1 tahun dari hari ini' : 'Jatuh tempo tidak boleh sebelum hari ini';
}

/** Nama bulan dari tanggal `YYYY-MM-DD`, mis. "Februari". */
function monthNameOf(date: string): string {
  return MONTH_NAMES[Number(date.slice(5, 7)) - 1];
}

const LOCK_NOTE = 'Tenggat tidak bisa diubah setelah tagihan dibuat.';

const titleSchema = z
  .string()
  .trim()
  .min(3, { error: 'Judul minimal 3 karakter' })
  .max(60, { error: 'Judul maksimal 60 karakter' })
  .refine(isSingleLine, { error: SINGLE_LINE_MESSAGE });

/** Desain 9.7: helper P5 salinan jika judul lama dirapikan (PRB-02). */
const TITLE_CLEANED_HELPER = 'Baris baru dan karakter tersembunyi dari judul lama sudah dibuang.';

/** P5 · Buat tagihan. Dengan `?dariTagihan=<billId>` = mode salinan (PTG-07b/c). */
export function CreateBillScreen() {
  const { id, dariTagihan } = useLocalSearchParams<{ id: string; dariTagihan?: string }>();
  const sourceId = typeof dariTagihan === 'string' && dariTagihan.length > 0 ? dariTagihan : null;
  const group = useGroup(id);
  const source = useBill(sourceId ?? '', { enabled: sourceId !== null });
  const myId = useMyId();
  const header = <ScreenHeader title="Tagihan baru" left={{ label: 'Batal', onPress: () => router.back() }} />;

  // Aturan umum: begitu data sudah ada, form tetap dirender. Error refetch latar belakang
  // (isError=true padahal data lama masih ada) tidak boleh meng-unmount form dan menghapus isian (K33).
  // Error dan gagal salin hanya dicek selama datanya belum ada.
  if (sourceId) {
    // Tagihan milik grup lain (K34): diputuskan dari data, jadi tetap dicek walau data sudah ada.
    if (source.data && source.data.groupId !== id) {
      return (
        <Screen header={header}>
          <CopyFailed />
        </Screen>
      );
    }
    if (source.data && group.data && myId) {
      return (
        <Screen header={header}>
          <BillForm group={group.data} myId={myId} source={source.data} onReloadMembers={() => group.refetch()} />
        </Screen>
      );
    }
    // Gagal salin (403/404) saat muat pertama: form tidak dirender sama sekali.
    const sourceLoadError = !source.data && source.isError;
    if (sourceLoadError && (hasCode(source.error, 'NOT_FOUND') || hasCode(source.error, 'NOT_GROUP_MEMBER'))) {
      return (
        <Screen header={header}>
          <CopyFailed />
        </Screen>
      );
    }
    const groupLoadError = !group.data && group.isError;
    if (sourceLoadError || groupLoadError) {
      return (
        <Screen header={header}>
          <ErrorPanel
            message={errorMessage(sourceLoadError ? source.error : group.error)}
            onRetry={() => {
              if (sourceLoadError) source.refetch();
              if (groupLoadError) group.refetch();
            }}
          />
        </Screen>
      );
    }
    return (
      <Screen header={header}>
        <CopyRibbon />
        <ScreenSkeleton label="tagihan yang disalin" rows={8} />
      </Screen>
    );
  }

  if (!group.data || !myId) {
    return (
      <Screen header={header}>
        {!group.data && group.isError ? (
          <ErrorPanel message={errorMessage(group.error)} onRetry={() => group.refetch()} />
        ) : (
          <ScreenSkeleton label="anggota grup" rows={5} />
        )}
      </Screen>
    );
  }
  return (
    <Screen header={header}>
      <BillForm group={group.data} myId={myId} onReloadMembers={() => group.refetch()} />
    </Screen>
  );
}

/** Gagal salin: tanpa form setengah terisi (desain P5 mode salinan, state). */
function CopyFailed() {
  return (
    <View style={styles.failed} testID="gagal-salin">
      <Txt variant="heading" accessibilityRole="header">
        Tagihan tidak bisa disalin
      </Txt>
      <Txt variant="body">Tagihan ini sudah dihapus atau kamu bukan anggota grupnya lagi.</Txt>
      <Button label="Kembali" onPress={() => router.back()} />
    </View>
  );
}

type BillFormProps = {
  group: GroupDetail;
  myId: string;
  /** Tagihan sumber untuk mode salinan (PTG-07). */
  source?: Bill;
  onReloadMembers: () => void;
};

function BillForm({ group, myId, source, onReloadMembers }: BillFormProps) {
  const toast = useToast();
  const create = useCreateBill(group.id);
  const members = group.members; // sudah urut joinedAt
  // Satu sumber "hari ini" (WIB perangkat) untuk batas picker, pratinjau, dan saran tenggat salinan (K32).
  // Status resmi tetap dihitung server.
  const today = todayWib(clock.now());
  const dueRange = dueDateRange(today);
  // Isian awal salinan dihitung sekali saat form pertama dirender (K33); refetch tidak menimpa isian.
  const [prefill] = useState(() => (source ? prefillFromBill(source, members, myId, today) : null));
  const [title, setTitle] = useState(prefill?.title ?? '');
  const [total, setTotal] = useState<number | null>(prefill?.totalAmount ?? null);
  const [payerId, setPayerId] = useState(prefill?.payerId ?? myId);
  const [method, setMethod] = useState<SplitMethod>(prefill?.splitMethod ?? 'equal');
  const [checked, setChecked] = useState<string[]>(prefill?.participantIds ?? members.map((m) => m.userId));
  const [manual, setManual] = useState<Record<string, number | null>>(prefill?.manualAmounts ?? {});
  const [errors, setErrors] = useState<{ title?: string; total?: string; participants?: string }>({});
  const [dueDate, setDueDate] = useState<string | null>(prefill?.dueDate ?? null);
  // Teks bantu saran hilang begitu field terkait disentuh pengguna (desain 12.2 no. 4).
  const [touched, setTouched] = useState({ title: false, payer: false, due: false });
  const dueRef = useRef<ComponentRef<typeof View>>(null);
  const ribbonRef = useRef<ComponentRef<typeof View>>(null);
  const titleRef = useRef<ComponentRef<typeof TextInput>>(null);
  const details = fieldErrors(create.error);
  const dueError = 'dueDate' in details ? details.dueDate || dueFallbackMessage(dueDate, today) : undefined;
  // 400 details.title (PRB-02) tampil di bawah kolom Judul, seperti error Zod (desain 14.2).
  const titleError = errors.title ?? ('title' in details ? details.title || SINGLE_LINE_MESSAGE : undefined);

  // Error judul (Zod atau server): fokus dan keyboard pindah ke kolom Judul (desain 14.2).
  useEffect(() => {
    if (titleError) titleRef.current?.focus();
  }, [titleError]);

  // 400 details.dueDate: pindahkan fokus pembaca layar ke kolom, isi kolom tidak dihapus.
  useEffect(() => {
    if (!dueError || !dueRef.current) return;
    const node = findNodeHandle(dueRef.current);
    if (node) AccessibilityInfo.setAccessibilityFocus(node);
  }, [dueError]);

  // Mode salinan: pembaca layar mendarat di pita salinan dulu; keyboard tidak dibuka otomatis.
  const isCopy = source !== undefined;
  useEffect(() => {
    if (!isCopy || !ribbonRef.current) return;
    const node = findNodeHandle(ribbonRef.current);
    if (node) AccessibilityInfo.setAccessibilityFocus(node);
  }, [isCopy]);

  // Anggota bisa berubah setelah muat ulang: peserta yang sudah keluar tidak ikut dikirim.
  const memberIds = new Set(members.map((m) => m.userId));
  const participants = checked.filter((x) => memberIds.has(x));

  const manualAmounts = members.map((m) => manual[m.userId] ?? 0);
  const gap = manualSplitGap(total ?? 0, manualAmounts);
  const manualShares = members
    .filter((m) => (manual[m.userId] ?? 0) > 0)
    .map((m) => ({ userId: m.userId, amount: manual[m.userId] as number }));

  const nameOf = (userId: string) => (userId === myId ? 'Kamu' : (members.find((m) => m.userId === userId)?.name ?? ''));

  const toggle = (userId: string) =>
    setChecked((p) => (p.includes(userId) ? p.filter((x) => x !== userId) : [...p, userId]));

  const submit = () => {
    const next: typeof errors = {};
    const t = titleSchema.safeParse(title);
    if (!t.success) next.title = t.error.issues[0]?.message;
    const a = rupiahField.safeParse(total);
    if (!a.success) next.total = a.error.issues[0]?.message;
    if (method === 'equal' && participants.length < 2) next.participants = 'Minimal 2 orang ikut patungan';
    if (method === 'manual' && manualShares.length < 2) next.participants = 'Minimal 2 orang ikut patungan';
    if (method === 'manual' && total !== null && gap !== 0) next.participants = 'Jumlah bagian belum sama dengan total';
    setErrors(next);
    // K177: setiap percobaan gagal karena judul memindahkan fokus ke Judul, termasuk error yang sama dua kali.
    if (next.title) titleRef.current?.focus();
    if (Object.keys(next).length > 0) return;
    // Hanya field CreateBillRequest; id, status, dan createdAt tagihan sumber tidak pernah ikut (K35).
    create.mutate(
      method === 'equal'
        ? { title, totalAmount: total as number, payerId, splitMethod: 'equal', participantIds: participants, dueDate }
        : { title, totalAmount: total as number, payerId, splitMethod: 'manual', shares: manualShares, dueDate },
      {
        onSuccess: (bill) => {
          toast.show('Tagihan dibuat');
          router.replace({ pathname: '/tagihan/[id]', params: { id: bill.id } });
        },
        onError: (error) => {
          if (hasCode(error, 'PARTICIPANT_NOT_MEMBER')) onReloadMembers();
        },
      },
    );
  };

  // Teks bantu saran salinan (desain P5 mode salinan, 9.5).
  const titleHelper =
    prefill && !touched.title
      ? prefill.titleCleaned
        ? TITLE_CLEANED_HELPER
        : prefill.titleMonthMoved
          ? 'Bulan di judul sudah dimajukan'
          : undefined
      : undefined;
  const payerHelper =
    prefill?.payerReplaced && !touched.payer ? 'Yang bayar dulu sebelumnya sudah keluar grup, diganti kamu.' : null;
  let dueHelper = dueDate ? `${duePreviewText(daysBetween(today, dueDate))}. ${LOCK_NOTE}` : LOCK_NOTE;
  if (prefill?.dueDate && source?.dueDate && !touched.due && dueDate === prefill.dueDate) {
    const oldDay = dayOfDate(source.dueDate);
    const month = monthNameOf(dueDate);
    dueHelper =
      dayOfDate(dueDate) < oldDay
        ? `Tanggal terakhir ${month}, karena ${month} tidak punya tanggal ${oldDay}. ${LOCK_NOTE}`
        : `Tanggal ${oldDay} bulan berikutnya, ${daysBetween(today, dueDate)} hari lagi dari hari ini. ${LOCK_NOTE}`;
  }
  const droppedNote =
    prefill && prefill.droppedParticipants > 0 ? (
      <NoteLine
        text={`${prefill.droppedParticipants} peserta lama sudah keluar grup dan tidak diikutkan.`}
        testID="catatan-peserta-keluar"
      />
    ) : null;

  const approxEach = total && participants.length >= 2 ? Math.floor(total / participants.length) : null;
  const gapText =
    gap === 0 ? 'pas' : gap > 0 ? `kurang ${formatRupiah(gap)}` : `lebih ${formatRupiah(-gap)}`;

  return (
    <>
      {source ? <CopyRibbon sourceTitle={source.title} ribbonRef={ribbonRef} /> : null}
      <TextField
        label="Judul"
        placeholder="Wifi November"
        value={title}
        onChangeText={(v) => {
          setTitle(v);
          setTouched((s) => ({ ...s, title: true }));
          // Isi kolom berubah → error judul hilang (pola form yang ada).
          if (errors.title) setErrors((e) => ({ ...e, title: undefined }));
          if ('title' in details) create.reset();
        }}
        inputRef={titleRef}
        maxLength={60}
        showCounter
        helper={titleHelper}
        error={titleError}
      />
      <AmountField label="Total" value={total} onChange={setTotal} error={errors.total} />
      <Txt variant="label" color="inkMuted" style={styles.label}>
        Yang bayar dulu
      </Txt>
      <ChipGroup
        accessibilityLabel="Yang bayar dulu"
        value={payerId}
        onChange={(v) => {
          setPayerId(v);
          setTouched((s) => ({ ...s, payer: true }));
        }}
        options={members.map((m) => ({ value: m.userId, label: nameOf(m.userId) }))}
      />
      {payerHelper ? (
        <Txt variant="label" color="inkMuted" style={styles.helper}>
          {payerHelper}
        </Txt>
      ) : null}
      <Gap />
      <OptionalDateField
        label="Jatuh tempo (boleh kosong)"
        value={dueDate}
        display={dueDate ? formatDueFullDate(dueDate) : ''}
        emptyText="Tanpa tenggat"
        onChange={(v) => {
          setDueDate(v);
          setTouched((s) => ({ ...s, due: true }));
          if (dueError) create.reset();
        }}
        minDate={dueRange.min}
        maxDate={dueRange.max}
        shortcuts={dueDateShortcuts(today).map((s) => ({ label: s.label, value: s.date }))}
        clearLabel="Hapus jatuh tempo"
        helper={dueHelper}
        error={dueError}
        fieldRef={dueRef}
        testID="kolom-jatuh-tempo"
      />
      <Txt variant="label" color="inkMuted" style={styles.label}>
        Cara bagi
      </Txt>
      <Segmented<SplitMethod>
        accessibilityLabel="Cara bagi"
        value={method}
        onChange={setMethod}
        options={[
          { value: 'equal', label: 'Rata' },
          { value: 'manual', label: 'Manual' },
        ]}
      />
      <Gap />
      {method === 'equal' ? (
        <>
          <View style={styles.pair}>
            <Txt variant="bodyStrong">Ikut patungan</Txt>
            <Txt variant="label" color="inkMuted">
              {participants.length} orang
            </Txt>
          </View>
          {droppedNote}
          {members.map((m) => (
            <View key={m.userId} style={styles.memberRow}>
              <TaskCheckbox
                checked={participants.includes(m.userId)}
                onPress={() => toggle(m.userId)}
                label={`${nameOf(m.userId)} ikut patungan`}
              />
              <Txt variant="body" style={styles.flex}>
                {nameOf(m.userId)}
              </Txt>
            </View>
          ))}
          {approxEach !== null ? (
            <Txt variant="label" color="inkMuted">
              Kira-kira ± {formatRupiah(approxEach)} per orang. Angka pasti muncul setelah tagihan dibuat.
            </Txt>
          ) : null}
        </>
      ) : (
        <>
          {droppedNote}
          {members.map((m) => (
            <AmountField
              key={m.userId}
              label={nameOf(m.userId)}
              value={manual[m.userId] ?? null}
              onChange={(v) => setManual((s) => ({ ...s, [m.userId]: v }))}
            />
          ))}
          <Txt
            variant="bodyStrong"
            color={gap === 0 ? 'statusPaid' : 'statusUnpaid'}
            accessibilityLiveRegion="polite"
          >
            Terbagi {formatRupiah((total ?? 0) - gap)} dari {formatRupiah(total ?? 0)} · {gapText}
          </Txt>
        </>
      )}
      {errors.participants ? (
        <Txt variant="label" color="statusUnpaid" style={styles.error}>
          ! {errors.participants}
        </Txt>
      ) : null}
      <Gap />
      {create.isError && !dueError && !('title' in details) ? (
        <InfoBar
          message={errorMessage(create.error, { gap: method === 'manual' ? gap : undefined })}
          // 429 bukan kesalahan isian: nada "tunggu" (kuning), sama dengan A1 (desain 19.5).
          tone={hasCode(create.error, 'TOO_MANY_REQUESTS') ? 'pending' : 'unpaid'}
        />
      ) : null}
      <Button
        label="Buat tagihan"
        onPress={submit}
        loading={create.isPending}
        loadingLabel="Membuat…"
        disabled={method === 'manual' && (total === null || gap !== 0)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  label: { marginBottom: spacing.xs },
  helper: { marginTop: spacing.xs },
  pair: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  error: { marginTop: spacing.sm },
  failed: { gap: spacing.md, paddingVertical: spacing.lg },
});
