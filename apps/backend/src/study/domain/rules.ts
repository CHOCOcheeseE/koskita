import { AppError } from '../../common/domain/app-error';

export type TaskStatus = 'belum' | 'selesai';
export type DeadlineLabel = 'overdue' | 'due_soon';
/** KLH-04. `ujian`: `deadline` berarti waktu mulai ujian. */
export type TaskKind = 'tugas' | 'ujian';
export const TASK_KINDS: readonly TaskKind[] = ['tugas', 'ujian'];

export interface ScheduleSlot {
  id: string;
  courseName: string;
  dayOfWeek: number;
  startMinute: number;
  endMinute: number;
}

export interface ScheduleConflict {
  id: string;
  courseName: string;
  startMinute: number;
  endMinute: number;
}

/** "08:30" -> 510 */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/** 510 -> "08:30" */
export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function assertTimeRange(startMinute: number, endMinute: number): void {
  if (endMinute <= startMinute) {
    throw new AppError(422, 'TIME_RANGE_INVALID', 'Jam selesai harus setelah jam mulai');
  }
}

/** Jadwal lain di hari sama yang jamnya beririsan: start < other.end dan other.start < end. */
export function findConflicts(target: ScheduleSlot, others: ScheduleSlot[]): ScheduleConflict[] {
  return others
    .filter(
      (o) =>
        o.id !== target.id &&
        o.dayOfWeek === target.dayOfWeek &&
        target.startMinute < o.endMinute &&
        o.startMinute < target.endMinute,
    )
    .sort((a, b) => a.startMinute - b.startMinute || a.id.localeCompare(b.id))
    .map((o) => ({ id: o.id, courseName: o.courseName, startMinute: o.startMinute, endMinute: o.endMinute }));
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Hanya untuk item `belum`:
 * - overdue: hanya `tugas`, deadline < sekarang. Ujian yang sudah lewat -> null (KLH-04b).
 * - due_soon: kedua jenis, sekarang <= deadline <= sekarang + 24 jam
 */
export function deadlineLabel(deadline: Date, status: TaskStatus, kind: TaskKind, now: Date): DeadlineLabel | null {
  if (status !== 'belum') return null;
  const d = deadline.getTime();
  const n = now.getTime();
  if (d < n) return kind === 'tugas' ? 'overdue' : null;
  if (d <= n + DAY_MS) return 'due_soon';
  return null;
}

/**
 * Item yang boleh tampil di Beranda (`upcomingTasks`): status `belum`, kecuali ujian yang waktunya sudah lewat.
 * Repository `listUpcoming` memakai `where` yang setara dengan fungsi ini.
 */
export function isUpcomingOnHome(task: { status: TaskStatus; kind: TaskKind; deadline: Date }, now: Date): boolean {
  if (task.status !== 'belum') return false;
  return !(task.kind === 'ujian' && task.deadline.getTime() < now.getTime());
}
