import type { ReactNode } from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import type { DueShare } from '@/domain/home/home';
import type { DueStatus } from '@/domain/split-bill/split-bill';

import { dueLabelText, dueSpeech } from '../due-text';
import { rupiahSpeech } from '../format';
import { radius, spacing, touchTarget } from '../theme/tokens';
import { useColors } from '../theme/use-theme';
import { Amount } from './amount';
import { Txt } from './text';

const ICON: Record<Exclude<DueStatus, 'none'>, string> = {
  upcoming: '▭',
  due_soon: '◔',
  overdue: '!',
};

type DueLabelProps = {
  dueStatus: DueStatus;
  daysLeft: number | null;
  dueDate: string | null;
  /** Tanggal WIB hari ini, hanya untuk memutuskan tahun perlu ditulis atau tidak. */
  today: string;
  testID?: string;
};

/**
 * Lencana tenggat (desain 2.1 dan 9.4). Satu-satunya tempat teks tenggat dibuat.
 * Tidak menjadi elemen fokus sendiri: teksnya digabung ke `accessibilityLabel` baris induk.
 */
export function DueLabel({ dueStatus, daysLeft, dueDate, today, testID }: DueLabelProps) {
  const colors = useColors();
  const dark = useColorScheme() === 'dark';
  const text = dueLabelText(dueStatus, daysLeft, dueDate, today);
  if (!text || dueStatus === 'none') return null;
  const fg = dueStatus === 'overdue' ? colors.statusUnpaid : dueStatus === 'due_soon' ? colors.statusPending : colors.inkMuted;
  const soft = dueStatus === 'overdue' ? colors.statusUnpaidSoft : dueStatus === 'due_soon' ? colors.statusPendingSoft : 'transparent';
  // Mode gelap: tanpa latar soft, cukup teks + garis tepi warna status.
  const bg = dark ? 'transparent' : soft;
  const border = dueStatus === 'upcoming' ? colors.line : dark ? fg : soft;
  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: border }]} importantForAccessibility="no-hide-descendants" testID={testID}>
      <Txt variant="caption" style={{ color: fg }}>
        {ICON[dueStatus]} {text}
      </Txt>
    </View>
  );
}

/** Tanda margin: garis tegak 3 dp di tepi kiri baris yang mendesak. Penegas saja, tidak dibaca. */
export function MarginMark({ variant }: { variant: 'pending' | 'unpaid' }) {
  const colors = useColors();
  return (
    <View
      pointerEvents="none"
      importantForAccessibility="no"
      accessibilityElementsHidden
      style={[styles.mark, { backgroundColor: variant === 'unpaid' ? colors.statusUnpaid : colors.statusPending }]}
    />
  );
}

/** Pembungkus baris yang memasang tanda margin sesuai `dueStatus` tanpa menggeser isi. */
export function MarginMarked({ dueStatus, children }: { dueStatus: DueStatus; children: ReactNode }) {
  const variant = dueStatus === 'overdue' ? 'unpaid' : dueStatus === 'due_soon' ? 'pending' : null;
  return (
    <View style={styles.marked}>
      {variant ? <MarginMark variant={variant} /> : null}
      {children}
    </View>
  );
}

/** Kalimat pembaca layar untuk satu baris jatuh tempo di Beranda. */
export function dueShareSpeech(share: DueShare, today: string): string {
  const due = dueSpeech(share.dueStatus, share.daysLeft, share.dueDate, today) ?? '';
  return `${share.billTitle}, grup ${share.groupName}, bagianmu ${rupiahSpeech(share.amount)}, ${due}. Buka detail tagihan.`;
}

/** Satu baris "Patungan jatuh tempo" di Beranda; seluruh baris satu target sentuh ke P6. */
export function DueShareRow({ share, today, onPress }: { share: DueShare; today: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <MarginMarked dueStatus={share.dueStatus}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={dueShareSpeech(share, today)}
        testID={`due-share-${share.shareId}`}
        style={({ pressed }) => [styles.row, { borderBottomColor: colors.lineSoft }, pressed ? styles.pressed : null]}
      >
        <View style={styles.main}>
          <View style={styles.top}>
            <Txt variant="bodyStrong" numberOfLines={1} style={styles.flex}>
              {share.billTitle}
            </Txt>
            <Amount value={share.amount} />
          </View>
          <Txt variant="label" color="inkMuted" numberOfLines={1}>
            {share.groupName}
          </Txt>
          <View style={styles.bottom}>
            <DueLabel dueStatus={share.dueStatus} daysLeft={share.daysLeft} dueDate={share.dueDate} today={today} />
            <Txt variant="body" color="inkMuted">
              ›
            </Txt>
          </View>
        </View>
      </Pressable>
    </MarginMarked>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.7 },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
  },
  marked: { position: 'relative' },
  // Diletakkan di area gutter layar (20 dp) supaya isi baris tidak bergeser.
  mark: { position: 'absolute', left: -12, top: spacing.sm, bottom: spacing.sm, width: 3, borderRadius: 2 },
  row: { minHeight: touchTarget + 8, paddingVertical: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth * 2 },
  main: { gap: 2 },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
});
