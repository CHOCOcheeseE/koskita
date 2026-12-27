import { LoginAttemptRecord } from './ports';

export interface LoginLimit {
  maxFailures: number;
  windowMs: number;
}

function windowOpen(record: LoginAttemptRecord, now: Date, limit: LoginLimit): boolean {
  return now.getTime() < record.firstFailureAt.getTime() + limit.windowMs;
}

/** Terkunci bila failures >= max dan now < firstFailureAt + window (jendela tetap sejak gagal pertama). */
export function isLocked(record: LoginAttemptRecord | null, now: Date, limit: LoginLimit): boolean {
  return record !== null && record.failures >= limit.maxFailures && windowOpen(record, now, limit);
}

/** Rekaman sesudah satu gagal: belum ada / jendela lewat → jendela baru; selain itu failures + 1. */
export function recordFailure(record: LoginAttemptRecord | null, now: Date, limit: LoginLimit): LoginAttemptRecord {
  if (!record || !windowOpen(record, now, limit)) return { firstFailureAt: new Date(now.getTime()), failures: 1 };
  return { firstFailureAt: record.firstFailureAt, failures: record.failures + 1 };
}

/** Kunci = email.trim().toLowerCase(), sama dengan normalisasi login. */
export function loginAttemptKey(email: string): string {
  return email.trim().toLowerCase();
}
