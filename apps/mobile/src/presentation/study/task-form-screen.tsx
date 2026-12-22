import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { clock } from '@/data/container';
import { hasCode, isAppError } from '@/domain/shared/errors';
import { addDays, dateWibOf, timeWibOf, todayWib, wibToUtcIso } from '@/domain/shared/wib';
import { kindFromParam, type TaskKind } from '@/domain/study/study';
import { DAY_SHORT, formatDayShortDate } from '@/shared/format';
import { spacing } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { confirmAction, EmptyState, ErrorPanel, InfoBar, ScreenSkeleton, Skeleton, useToast } from '@/shared/ui/feedback';
import { ChipGroup, PickerField, TextField } from '@/shared/ui/fields';
import { Screen, ScreenHeader } from '@/shared/ui/layout';
import { Txt } from '@/shared/ui/text';

import { errorMessage } from '../shared/error-messages';
import { taskSchema, type TaskForm } from './forms';
import { useDeleteTask, useSaveTask, useSchedules, useTask } from './hooks';

const NO_COURSE = '__none__';

type KindText = {
  noun: string;
  newTitle: string;
  editTitle: string;
  timeLabel: string;
  titlePlaceholder: string;
  notePlaceholder: string;
  saved: string;
  deleted: string;
};

/** Teks K3 yang ikut jenis (desain 9.8). */
const TEXT: Record<TaskKind, KindText> = {
  tugas: {
    noun: 'tugas',
    newTitle: 'Tugas baru',
    editTitle: 'Ubah tugas',
    timeLabel: 'Deadline',
    titlePlaceholder: 'Kuis Statistika',
    notePlaceholder: 'Bab 3–4',
    saved: 'Tugas disimpan',
    deleted: 'Tugas dihapus',
  },
  ujian: {
    noun: 'ujian',
    newTitle: 'Ujian baru',
    editTitle: 'Ubah ujian',
    timeLabel: 'Waktu ujian',
    titlePlaceholder: 'UAS Kalkulus',
    notePlaceholder: 'Ruang, nomor kursi, bahan yang dibawa',
    saved: 'Ujian disimpan',
    deleted: 'Ujian dihapus',
  },
};

/** K3 · Form tugas (tambah / ubah) */
export function TaskFormScreen() {
  const params = useLocalSearchParams<{ id?: string; kind?: string }>();
  const id = params.id;
  const existing = useTask(id);
  const close = () => router.back();
  // Nilai awal jenis: dari item (mode ubah) atau parameter rute `kind=ujian`; selain itu `tugas` (K71).
  const startKind: TaskKind = existing.data?.kind ?? kindFromParam(params.kind);
  const title = id ? TEXT[startKind].editTitle : TEXT[startKind].newTitle;

  if (id && existing.isPending) {
    return (
      <Screen header={<ScreenHeader title={title} left={{ label: 'Batal', onPress: close }} />}>
        <ScreenSkeleton label="tugas" rows={5} />
      </Screen>
    );
  }
  if (id && existing.isError) {
    return (
      <Screen header={<ScreenHeader title={title} left={{ label: 'Kembali', onPress: close }} />}>
        {hasCode(existing.error, 'NOT_FOUND') ? (
          <EmptyState message="Tugas ini sudah tidak ada." actionLabel="Kembali" onAction={close} />
        ) : (
          <ErrorPanel message={errorMessage(existing.error)} onRetry={() => existing.refetch()} />
        )}
      </Screen>
    );
  }

  const today = todayWib(clock.now());
  const initial: TaskForm = existing.data
    ? {
        kind: existing.data.kind,
        title: existing.data.title,
        scheduleId: existing.data.scheduleId,
        date: dateWibOf(existing.data.deadline),
        time: timeWibOf(existing.data.deadline),
        note: existing.data.note ?? '',
      }
    : { kind: startKind, title: '', scheduleId: null, date: addDays(today, 1), time: '23:59', note: '' };

  return <TaskFormBody id={id} initial={initial} />;
}

function TaskFormBody({ id, initial }: { id?: string; initial: TaskForm }) {
  const toast = useToast();
  const schedules = useSchedules();
  const save = useSaveTask(id);
  const remove = useDeleteTask();
  const form = useForm<TaskForm>({ resolver: zodResolver(taskSchema), defaultValues: initial });
  const [kind, date, time] = useWatch({ control: form.control, name: ['kind', 'date', 'time'] });
  const isPast = new Date(wibToUtcIso(date, time)).getTime() < clock.now().getTime();
  const text = TEXT[kind];
  const title = id ? text.editTitle : text.newTitle;
  // Item di server (untuk dialog dan tombol hapus) memakai jenis yang tersimpan.
  const stored = TEXT[initial.kind];
  // `400 details.kind` tidak mungkin dari UI; kalau tetap terjadi, pesan server tampil di bawah baris Jenis.
  const kindServerError = isAppError(save.error) ? save.error.details?.kind : undefined;

  const refetchSchedules = schedules.refetch;
  useEffect(() => {
    if (hasCode(save.error, 'SCHEDULE_NOT_FOUND')) {
      form.setValue('scheduleId', null);
      form.setError('scheduleId', { message: 'Jadwal yang dipilih sudah dihapus. Pilih lagi.' });
      refetchSchedules();
    }
  }, [save.error, form, refetchSchedules]);

  const submit = form.handleSubmit((values) =>
    save.mutate(
      {
        kind: values.kind,
        title: values.title,
        scheduleId: values.scheduleId,
        deadline: wibToUtcIso(values.date, values.time),
        note: values.note,
      },
      {
        onSuccess: () => {
          toast.show(text.saved);
          router.back();
        },
      },
    ),
  );

  const onDelete = async () => {
    const ok = await confirmAction({ title: `Hapus ${stored.noun} ${initial.title}?`, confirmLabel: 'Hapus', destructive: true });
    if (!ok || !id) return;
    remove.mutate(id, {
      onSuccess: () => {
        toast.show(stored.deleted);
        router.back();
      },
    });
  };

  const courseOptions = [
    { value: NO_COURSE, label: 'Tanpa mata kuliah' },
    ...(schedules.data ?? []).map((s) => ({
      value: s.id,
      label: `${s.courseName} · ${DAY_SHORT[s.dayOfWeek - 1]} ${s.startTime}`,
    })),
  ];

  return (
    <Screen header={<ScreenHeader title={title} left={{ label: 'Batal', onPress: () => router.back() }} />}>
      <Txt variant="label" color="inkMuted" style={styles.label}>
        Jenis
      </Txt>
      <Controller
        control={form.control}
        name="kind"
        render={({ field, fieldState }) => (
          <ChipGroup<TaskKind>
            accessibilityLabel="Jenis"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: 'tugas', label: 'Tugas' },
              { value: 'ujian', label: 'Ujian' },
            ]}
            error={fieldState.error?.message ?? kindServerError}
          />
        )}
      />
      <View style={styles.kindGap} />
      <Controller
        control={form.control}
        name="title"
        render={({ field, fieldState }) => (
          <TextField
            label="Judul"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            error={fieldState.error?.message}
            placeholder={text.titlePlaceholder}
            maxLength={80}
            showCounter
          />
        )}
      />
      <Txt variant="label" color="inkMuted" style={styles.label}>
        Mata kuliah (boleh kosong)
      </Txt>
      {schedules.isPending ? (
        <Skeleton height={48} />
      ) : schedules.isError ? (
        <ErrorPanel bar message={errorMessage(schedules.error)} onRetry={() => schedules.refetch()} />
      ) : (
        <Controller
          control={form.control}
          name="scheduleId"
          render={({ field, fieldState }) => (
            <ChipGroup
              accessibilityLabel="Mata kuliah"
              value={field.value ?? NO_COURSE}
              onChange={(v) => field.onChange(v === NO_COURSE ? null : v)}
              options={courseOptions}
              error={fieldState.error?.message}
            />
          )}
        />
      )}
      <View style={styles.deadline}>
        <View style={styles.flex}>
          <Controller
            control={form.control}
            name="date"
            render={({ field }) => (
              <PickerField
                label={text.timeLabel}
                mode="date"
                value={field.value}
                display={formatDayShortDate(field.value)}
                onChange={field.onChange}
              />
            )}
          />
        </View>
        <View style={styles.flex}>
          <Controller
            control={form.control}
            name="time"
            render={({ field, fieldState }) => (
              <PickerField
                label="Jam"
                mode="time"
                value={field.value}
                display={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </View>
      </View>
      {isPast && kind === 'tugas' ? (
        <Txt variant="label" color="statusPending" style={styles.pastHint}>
          Deadline sudah lewat, tugas akan berlabel Terlambat.
        </Txt>
      ) : null}
      <Controller
        control={form.control}
        name="note"
        render={({ field, fieldState }) => (
          <TextField
            label="Catatan (boleh kosong)"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder={text.notePlaceholder}
            maxLength={300}
            showCounter
            multiline
          />
        )}
      />
      {save.isError && !hasCode(save.error, 'SCHEDULE_NOT_FOUND') && !kindServerError ? (
        <InfoBar message={errorMessage(save.error)} tone="unpaid" />
      ) : null}
      <Button label={`Simpan ${text.noun}`} onPress={submit} loading={save.isPending} />
      {id ? (
        <View style={styles.delete}>
          {remove.isError ? <InfoBar message={errorMessage(remove.error)} tone="unpaid" /> : null}
          <Button label={`Hapus ${stored.noun}`} variant="danger-text" onPress={onDelete} loading={remove.isPending} loadingLabel="Menghapus…" />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  label: { marginBottom: spacing.xs },
  kindGap: { height: spacing.lg },
  deadline: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  pastHint: { marginTop: -spacing.sm, marginBottom: spacing.md },
  delete: { marginTop: spacing.xl },
});
