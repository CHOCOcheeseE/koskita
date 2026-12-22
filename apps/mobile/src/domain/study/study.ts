import type { Page } from '../shared/page';
import { addDays, dateWibOf } from '../shared/wib';

export type ScheduleConflict = { id: string; courseName: string; startTime: string; endTime: string };

export type ClassSchedule = {
  id: string;
  courseName: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  room: string | null;
  conflictsWith: ScheduleConflict[];
};

export type ScheduleInput = {
  courseName: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  room?: string | null;
};

export type TaskStatus = 'belum' | 'selesai';
export type DeadlineLabel = 'overdue' | 'due_soon';
/** Jenis item berwaktu di modul Kuliah (KLH-04). */
export type TaskKind = 'tugas' | 'ujian';

export type StudyTask = {
  id: string;
  title: string;
  kind: TaskKind;
  scheduleId: string | null;
  courseName: string | null;
  deadline: string;
  note: string | null;
  status: TaskStatus;
  completedAt: string | null;
  deadlineLabel: DeadlineLabel | null;
  createdAt: string;
};

export type TaskInput = {
  title: string;
  kind?: TaskKind;
  scheduleId?: string | null;
  deadline: string;
  note?: string | null;
};

export interface StudyRepository {
  listSchedules(): Promise<ClassSchedule[]>;
  getSchedule(id: string): Promise<ClassSchedule>;
  createSchedule(input: ScheduleInput): Promise<ClassSchedule>;
  updateSchedule(id: string, input: Partial<ScheduleInput>): Promise<ClassSchedule>;
  deleteSchedule(id: string): Promise<void>;
  listTasks(status: TaskStatus, kind?: TaskKind, cursor?: string | null): Promise<Page<StudyTask>>;
  getTask(id: string): Promise<StudyTask>;
  createTask(input: TaskInput): Promise<StudyTask>;
  updateTask(id: string, patch: Partial<TaskInput> & { status?: TaskStatus }): Promise<StudyTask>;
  deleteTask(id: string): Promise<void>;
}

const emptyToNull = (v: string | null | undefined) => {
  const t = v?.trim() ?? '';
  return t === '' ? null : t;
};

export function createStudyUseCases(repo: StudyRepository) {
  const cleanSchedule = (input: ScheduleInput): ScheduleInput => ({
    ...input,
    courseName: input.courseName.trim(),
    room: emptyToNull(input.room),
  });
  const cleanTask = (input: TaskInput): TaskInput => ({
    ...input,
    title: input.title.trim(),
    note: emptyToNull(input.note),
    scheduleId: input.scheduleId ?? null,
  });
  return {
    listSchedules: () => repo.listSchedules(),
    getSchedule: (id: string) => repo.getSchedule(id),
    createSchedule: (input: ScheduleInput) => repo.createSchedule(cleanSchedule(input)),
    updateSchedule: (id: string, input: ScheduleInput) => repo.updateSchedule(id, cleanSchedule(input)),
    deleteSchedule: (id: string) => repo.deleteSchedule(id),
    listTasks: (status: TaskStatus, kind?: TaskKind, cursor?: string | null) => repo.listTasks(status, kind, cursor),
    getTask: (id: string) => repo.getTask(id),
    createTask: (input: TaskInput) => repo.createTask(cleanTask(input)),
    updateTask: (id: string, input: TaskInput) => repo.updateTask(id, cleanTask(input)),
    setTaskStatus: (id: string, status: TaskStatus) => repo.updateTask(id, { status }),
    deleteTask: (id: string) => repo.deleteTask(id),
  };
}

export type StudyUseCases = ReturnType<typeof createStudyUseCases>;

export function isTimeRangeValid(start: string, end: string): boolean {
  return end > start;
}

export function schedulesOfDay(items: ClassSchedule[], dayOfWeek: number): ClassSchedule[] {
  return items
    .filter((s) => s.dayOfWeek === dayOfWeek)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export function conflictText(schedule: Pick<ClassSchedule, 'conflictsWith'>): string | null {
  if (schedule.conflictsWith.length === 0) return null;
  return `Bentrok dengan ${schedule.conflictsWith.map((c) => c.courseName).join(', ')}`;
}

/** Lencana deadline untuk tampilan: label backend + pilihan "Hari ini"/"Besok" dari tanggal WIB. */
export type DeadlineBadge = 'overdue' | 'today' | 'tomorrow' | 'soon' | null;

export function deadlineBadge(task: Pick<StudyTask, 'deadline' | 'deadlineLabel'>, todayWibDate: string): DeadlineBadge {
  if (task.deadlineLabel === 'overdue') return 'overdue';
  if (task.deadlineLabel !== 'due_soon') return null;
  const deadlineDate = dateWibOf(task.deadline);
  if (deadlineDate === todayWibDate) return 'today';
  if (deadlineDate === addDays(todayWibDate, 1)) return 'tomorrow';
  return 'soon';
}

/**
 * Ujian yang belum dicentang dan waktunya sudah lewat (K68).
 * Dipakai hanya untuk teks netral, bukan lencana: server tidak pernah memberi `overdue` untuk ujian.
 */
export function isPastExam(task: Pick<StudyTask, 'kind' | 'status' | 'deadline'>, nowIso: string): boolean {
  return task.kind === 'ujian' && task.status === 'belum' && Date.parse(task.deadline) < Date.parse(nowIso);
}

/** Isi "Tugas terdekat" di Beranda: ujian yang sudah lewat tidak pernah tampil, walau dari cache basi. */
export function homeUpcomingTasks<T extends Pick<StudyTask, 'kind' | 'status' | 'deadline'>>(tasks: T[], nowIso: string): T[] {
  return tasks.filter((t) => !isPastExam(t, nowIso));
}

/** Nilai jenis dari parameter rute: hanya `ujian` yang dikenali, selain itu `tugas` (K71). */
export function kindFromParam(value: string | string[] | undefined): TaskKind {
  return value === 'ujian' ? 'ujian' : 'tugas';
}
