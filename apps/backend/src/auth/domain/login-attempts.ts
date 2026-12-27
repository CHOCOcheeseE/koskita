import { LoginAttemptLimit, LoginAttemptRecord } from './ports';

export type LoginLimit = LoginAttemptLimit;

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

/**
 * Satu langkah cek + catat: terkunci → tidak diizinkan dan rekaman tidak berubah (kunci tidak diperpanjang);
 * selain itu percobaan langsung dihitung gagal di depan supaya request bersamaan tidak bisa melewati batas.
 * Login yang berhasil menghapus rekaman sesudahnya.
 */
export function reserveAttempt(
  record: LoginAttemptRecord | null,
  now: Date,
  limit: LoginLimit,
): { allowed: boolean; record: LoginAttemptRecord | null } {
  if (isLocked(record, now, limit)) return { allowed: false, record };
  return { allowed: true, record: recordFailure(record, now, limit) };
}

/** Kunci = email.trim().toLowerCase(), sama dengan normalisasi login. */
export function loginAttemptKey(email: string): string {
  return email.trim().toLowerCase();
}
