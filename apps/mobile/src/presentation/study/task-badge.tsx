import { deadlineBadge, isPastExam, type StudyTask } from '@/domain/study/study';
import { dateWibOf, timeWibOf } from '@/domain/shared/wib';
import { formatShortDate } from '@/shared/format';
import { StatusBadge } from '@/shared/ui/feedback';
import { Txt } from '@/shared/ui/text';

export const PAST_EXAM_TEXT = 'Sudah lewat, centang kalau sudah ikut';

/**
 * Lencana deadline: "Terlambat" / "Hari ini" / "Besok", atau null (tampil tanggal saja).
 * Ujian yang sudah lewat diganti teks netral abu, bukan lencana (K68).
 */
export function TaskDeadlineBadge({ task, today, now }: { task: StudyTask; today: string; now: string }) {
  if (isPastExam(task, now)) {
    return (
      <Txt variant="label" color="inkMuted">
        {PAST_EXAM_TEXT}
      </Txt>
    );
  }
  const badge = deadlineBadge(task, today);
  if (badge === 'overdue') return <StatusBadge kind="overdue" label="Terlambat" />;
  if (badge === 'today') return <StatusBadge kind="due_soon" label="Hari ini" />;
  if (badge === 'tomorrow') return <StatusBadge kind="due_soon" label="Besok" />;
  if (badge === 'soon') return <StatusBadge kind="due_soon" label="Segera" />;
  return null;
}

export function deadlineText(task: StudyTask): string {
  return `${formatShortDate(dateWibOf(task.deadline))} ${timeWibOf(task.deadline)}`;
}

/** Label baris tugas/ujian untuk pembaca layar (teks 9.8). */
export function taskSpeech(task: StudyTask, today: string, now: string): string {
  const exam = task.kind === 'ujian';
  const prefix = exam ? 'Ujian, ' : '';
  if (isPastExam(task, now)) return `${prefix}${task.title}, ${PAST_EXAM_TEXT.toLowerCase()}`;
  const word = exam ? 'waktu ujian' : 'deadline';
  const badge = deadlineBadge(task, today);
  const when =
    badge === 'overdue'
      ? 'terlambat'
      : badge === 'today'
        ? `${word} hari ini jam ${timeWibOf(task.deadline)}`
        : badge === 'tomorrow'
          ? `${word} besok jam ${timeWibOf(task.deadline)}`
          : `${word} ${deadlineText(task)}`;
  const course = task.courseName ? `, ${task.courseName}` : '';
  return `${prefix}${task.title}${course}, ${when}, ${task.status === 'selesai' ? 'selesai' : 'belum selesai'}`;
}
