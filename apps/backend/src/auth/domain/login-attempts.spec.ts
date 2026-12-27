import { isLocked, loginAttemptKey, recordFailure, reserveAttempt } from './login-attempts';

const limit = { maxFailures: 5, windowMs: 900_000 };
const T = new Date('2026-12-27T03:00:00Z');
const at = (ms: number): Date => new Date(T.getTime() + ms);
const MIN = 60_000;

describe('login-attempts', () => {
  it('isLocked: belum ada rekaman -> false', () => {
    expect(isLocked(null, T, limit)).toBe(false);
  });

  it('isLocked: 4 gagal -> false', () => {
    expect(isLocked({ firstFailureAt: T, failures: 4 }, at(MIN), limit)).toBe(false);
  });

  it('isLocked: 5 gagal, 1 ms sebelum 15 menit -> true', () => {
    expect(isLocked({ firstFailureAt: T, failures: 5 }, at(15 * MIN - 1), limit)).toBe(true);
  });

  it('isLocked: 5 gagal, tepat 15 menit -> false', () => {
    expect(isLocked({ firstFailureAt: T, failures: 5 }, at(15 * MIN), limit)).toBe(false);
  });

  it('recordFailure: jendela lewat -> jendela baru dengan 1 gagal', () => {
    expect(recordFailure({ firstFailureAt: T, failures: 5 }, at(15 * MIN), limit)).toEqual({ firstFailureAt: at(15 * MIN), failures: 1 });
  });

  it('recordFailure: null -> 1 gagal; dalam jendela -> +1 dengan awal jendela tetap', () => {
    expect(recordFailure(null, T, limit)).toEqual({ firstFailureAt: T, failures: 1 });
    expect(recordFailure({ firstFailureAt: T, failures: 2 }, at(5 * MIN), limit)).toEqual({ firstFailureAt: T, failures: 3 });
  });

  it('reserveAttempt: belum terkunci -> diizinkan dan langsung dihitung gagal', () => {
    expect(reserveAttempt(null, T, limit)).toEqual({ allowed: true, record: { firstFailureAt: T, failures: 1 } });
    expect(reserveAttempt({ firstFailureAt: T, failures: 4 }, at(MIN), limit)).toEqual({
      allowed: true,
      record: { firstFailureAt: T, failures: 5 },
    });
  });

  it('reserveAttempt: terkunci -> ditolak, rekaman tidak berubah (kunci tidak diperpanjang)', () => {
    const locked = { firstFailureAt: T, failures: 5 };
    expect(reserveAttempt(locked, at(10 * MIN), limit)).toEqual({ allowed: false, record: locked });
  });

  it('reserveAttempt: jendela lewat -> diizinkan dengan jendela baru', () => {
    expect(reserveAttempt({ firstFailureAt: T, failures: 5 }, at(15 * MIN), limit)).toEqual({
      allowed: true,
      record: { firstFailureAt: at(15 * MIN), failures: 1 },
    });
  });

  it('loginAttemptKey: trim + huruf kecil', () => {
    expect(loginAttemptKey(' Nadia@Kampus.ac.id ')).toBe('nadia@kampus.ac.id');
  });
});
