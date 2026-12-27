import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Reanimated, { FadeOut, ReduceMotion } from 'react-native-reanimated';

import { clock, container } from '@/data/container';
import { initialsOf } from '@/domain/auth/auth';
import { allowanceState, splitState, type AllowanceState, type HomeSummary } from '@/domain/home/home';
import { homeUpcomingTasks } from '@/domain/study/study';
import { resolveCurrentMonth, weekLine, type BudgetStatus } from '@/domain/wallet/wallet';
import { formatLongDate, formatRupiah } from '@/shared/format';
import { fonts, motion, spacing } from '@/shared/theme/tokens';
import { Amount, HighlightAmount } from '@/shared/ui/amount';
import { Button, Fab } from '@/shared/ui/button';
import { DueShareRow } from '@/shared/ui/due';
import { EmptyState, ErrorPanel, KindBadge, ScreenSkeleton } from '@/shared/ui/feedback';
import { Screen, SectionDivider } from '@/shared/ui/layout';
import { Avatar, ListRow } from '@/shared/ui/misc';
import { Txt } from '@/shared/ui/text';

import { useMe } from '../auth/hooks';
import { errorMessage } from '../shared/error-messages';
import { studyOpenParams, type Segment } from '../study/open-request';
import { deadlineText, TaskDeadlineBadge, taskSpeech } from '../study/task-badge';
import { NoBudgetSection, useAllowanceFocus } from '../wallet/budget-reuse-prompt';
import { openBudgetForm } from '../wallet/open-budget-form';
import { weekHomeSpeech, weekHomeText } from '../wallet/week-line-text';
import { useHomeToday } from './hooks';

/** Baris yang hilang (sudah transfer) memudar 220 ms; diam jika kurangi gerakan aktif. */
const fadeOut = FadeOut.duration(motion.base).reduceMotion(ReduceMotion.System);

/** Buka K1 dengan token unik, supaya tiap ketukan terdeteksi walau tab Kuliah tetap ter-mount. */
const openStudy = (segment: Segment) =>
  router.push({ pathname: '/kuliah', params: studyOpenParams(segment, clock.now().getTime()) });

const addExpense = () => router.push({ pathname: '/transaksi/baru', params: { dari: 'beranda' } });

/** B1 · Beranda */
export function HomeScreen() {
  const home = useHomeToday();
  const me = useMe();
  const fab = <Fab label="+ Pengeluaran" onPress={addExpense} testID="fab-pengeluaran" />;

  const header = (
    <View style={styles.top}>
      <Txt variant="bodyStrong" accessibilityRole="header">
        {home.data ? formatLongDate(home.data.date) : 'Beranda'}
      </Txt>
      <Avatar
        initials={me.data ? initialsOf(me.data.name) : '·'}
        onPress={() => router.push('/profil')}
        accessibilityLabel="Buka profil"
      />
    </View>
  );

  return (
    <Screen
      testID="screen-beranda"
      floating={fab}
      refreshing={home.isRefetching}
      onRefresh={() => home.refetch()}
    >
      {header}
      {home.isPending ? (
        <ScreenSkeleton label="Beranda" rows={8} />
      ) : home.isError ? (
        <ErrorPanel message={errorMessage(home.error)} onRetry={() => home.refetch()} />
      ) : (
        <HomeContent data={home.data} />
      )}
    </Screen>
  );
}

function HomeContent({ data }: { data: HomeSummary }) {
  return (
    <>
      <AllowanceSection data={data} />
      <DueSharesSection data={data} />
      <SplitSection data={data} />
      <ClassesSection data={data} />
      <TasksSection data={data} />
    </>
  );
}

const NO_BUDGET_MESSAGE = 'Belum ada anggaran bulan ini. Atur sekali, nanti kelihatan jatah harianmu.';

function AllowanceSection({ data }: { data: HomeSummary }) {
  const state = allowanceState(data.budget);
  // DPT-07c: bulan dari tanggal WIB server bila sah, cadangan jam HP (K75, K169). Jalur sama dengan Dompet.
  const month = resolveCurrentMonth(data.date, container.wallet.currentMonth());
  if (data.budget === null) {
    return <NoBudgetSection month={month} target="home" emptyMessage={NO_BUDGET_MESSAGE} />;
  }
  if (state.kind === 'no-budget' || !data.budget.today) {
    return <EmptyState message={NO_BUDGET_MESSAGE} actionLabel="Atur anggaran" onAction={() => openBudgetForm(month)} />;
  }
  return <AllowanceBlock budget={data.budget} state={state} />;
}

function AllowanceBlock({ budget, state }: { budget: BudgetStatus; state: AllowanceState }) {
  const titleRef = useAllowanceFocus('home');
  const today = budget.today!;
  return (
    <View style={styles.block}>
      <View ref={titleRef} accessible accessibilityRole="header">
        <Txt variant="label" color="inkMuted">
          Sisa jajan hari ini
        </Txt>
      </View>
      {state.kind === 'over-budget' ? (
        <>
          <HighlightAmount value={0} highlighted={false} label="Sisa jajan hari ini" />
          <Txt variant="bodyStrong" color="statusUnpaid">
            Anggaran terlampaui {formatRupiah(state.overBudgetAmount)}
          </Txt>
        </>
      ) : (
        <>
          <HighlightAmount value={today.remainingToday} label="Sisa jajan hari ini" testID="angka-sisa-hari-ini" />
          {state.kind === 'over-today' ? (
            <Txt variant="bodyStrong" color="statusUnpaid">
              Lewat {formatRupiah(state.overTodayAmount)} dari jatah hari ini
            </Txt>
          ) : null}
        </>
      )}
      <Txt variant="label" color="inkMuted">
        dari jatah {formatRupiah(today.dailyAllowance)} · sisa anggaran {formatRupiah(budget.remainingBudget)},{' '}
        {today.daysLeftIncludingToday} hari
      </Txt>
      <WeekHomeRow week={budget.week} />
    </View>
  );
}

/** DPT-08c: satu baris ringkas "Minggu ini"; `week = null` → tidak dirender (desain 18.3). */
function WeekHomeRow({ week }: { week: BudgetStatus['week'] }) {
  const line = weekLine(week);
  if (!line) return null;
  if (line.kind === 'remaining') {
    return (
      <Txt variant="label" color="inkMuted" accessibilityLabel={weekHomeSpeech(line)}>
        {'Minggu ini sisa '}
        <Txt variant="label" style={styles.strong} tabular>
          {formatRupiah(line.remaining)}
        </Txt>
      </Txt>
    );
  }
  return (
    <Txt
      variant="label"
      color={line.kind === 'over' ? 'statusUnpaid' : 'inkMuted'}
      style={line.kind === 'over' ? styles.strong : null}
      tabular={line.kind === 'over'}
      accessibilityLabel={weekHomeSpeech(line)}
    >
      {weekHomeText(line)}
    </Txt>
  );
}

/** PTG-06c: maks 3 bagian jatuh tempo, urutan server. Kosong = seluruh bagian (dan garisnya) disembunyikan. */
function DueSharesSection({ data }: { data: HomeSummary }) {
  if (data.dueShares.length === 0) return null;
  return (
    <Reanimated.View exiting={fadeOut} testID="bagian-jatuh-tempo">
      <SectionDivider title="Patungan jatuh tempo" />
      {data.dueShares.map((s) => (
        <Reanimated.View key={s.shareId} exiting={fadeOut}>
          <DueShareRow
            share={s}
            today={data.date}
            onPress={() => router.push({ pathname: '/tagihan/[id]', params: { id: s.billId } })}
          />
        </Reanimated.View>
      ))}
    </Reanimated.View>
  );
}

function SplitSection({ data }: { data: HomeSummary }) {
  const state = splitState(data.split);
  return (
    <>
      <SectionDivider title="Patungan" />
      {state === 'no-groups' ? (
        <EmptyState
          message="Patungan wifi atau galon? Buat grup kos atau gabung pakai kode."
          actionLabel="Buka Patungan"
          onAction={() => router.push('/patungan')}
        />
      ) : state === 'settled' ? (
        <View style={styles.inline}>
          <Txt variant="bodyStrong" color="statusPaid">
            ✓ Semua patungan beres
          </Txt>
          <Button label="Lihat grup" variant="text" onPress={() => router.push('/patungan')} />
        </View>
      ) : (
        <View>
          <View style={styles.pair}>
            <Txt variant="body">Kamu utang</Txt>
            <Amount value={data.split.totalIOwe} />
          </View>
          <View style={styles.pair}>
            <Txt variant="body">Diutangi</Txt>
            <Amount value={data.split.totalOwedToMe} />
          </View>
          <Button label="Lihat grup" variant="text" onPress={() => router.push('/patungan')} style={styles.alignEnd} />
        </View>
      )}
    </>
  );
}

function ClassesSection({ data }: { data: HomeSummary }) {
  return (
    <>
      <SectionDivider title="Kelas hari ini" />
      {data.classesToday.length === 0 ? (
        <View style={styles.inline}>
          <Txt variant="body" color="inkMuted">
            Tidak ada kelas hari ini.
          </Txt>
          <Button label="Atur jadwal" variant="text" onPress={() => openStudy('jadwal')} />
        </View>
      ) : (
        data.classesToday.map((c) => (
          <ListRow
            key={c.id}
            title={`${c.startTime}–${c.endTime}  ${c.courseName}`}
            right={
              c.room ? (
                <Txt variant="label" color="inkMuted">
                  {c.room}
                </Txt>
              ) : undefined
            }
            accessibilityLabel={`${c.courseName}, jam ${c.startTime} sampai ${c.endTime}${c.room ? `, ruang ${c.room}` : ''}`}
            onPress={() => openStudy('jadwal')}
          />
        ))
      )}
    </>
  );
}

function TasksSection({ data }: { data: HomeSummary }) {
  const now = clock.now().toISOString();
  // Server sudah membuang ujian lewat (K62), tapi data cache bisa basi: saring lagi di sini (desain 15.3).
  const tasks = homeUpcomingTasks(data.upcomingTasks, now);
  const openTasks = () => openStudy('tugas');
  return (
    <>
      <SectionDivider title="Tugas terdekat" />
      {tasks.length === 0 ? (
        <View style={styles.inline}>
          <Txt variant="body" color="inkMuted">
            Belum ada tugas yang menunggu.
          </Txt>
          <Button label="Tambah tugas" variant="text" onPress={() => router.push('/tugas/baru')} />
        </View>
      ) : (
        <>
          {tasks.map((t) => (
            <ListRow
              key={t.id}
              title={`○ ${t.title}`}
              titleLines={1}
              titleBadge={t.kind === 'ujian' ? <KindBadge kind={t.kind} /> : undefined}
              right={<TaskDeadlineBadge task={t} today={data.date} now={now} />}
              subtitle={deadlineText(t)}
              accessibilityLabel={taskSpeech(t, data.date, now)}
              onPress={openTasks}
            />
          ))}
          <Button label="Semua tugas" variant="text" onPress={openTasks} style={styles.alignEnd} />
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md, marginBottom: spacing.xl },
  block: { gap: spacing.xs },
  // Atkinson 700 di ukuran label 14 (desain 18.3).
  strong: { fontFamily: fonts.bodyBold },
  pair: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 36 },
  inline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: spacing.sm },
  alignEnd: { alignSelf: 'flex-end' },
});
