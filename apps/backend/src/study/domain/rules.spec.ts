import { assertTimeRange, deadlineLabel, findConflicts, isUpcomingOnHome, minutesToTime, timeToMinutes } from './rules';

const slot = (id: string, start: string, end: string, dayOfWeek = 1) => ({
  id,
  courseName: id,
  dayOfWeek,
  startMinute: timeToMinutes(start),
  endMinute: timeToMinutes(end),
});

describe('jadwal', () => {
  it('konversi jam', () => {
    expect(timeToMinutes('08:30')).toBe(510);
    expect(minutesToTime(510)).toBe('08:30');
    expect(minutesToTime(0)).toBe('00:00');
  });

  it('10:00-09:00 dan 10:00-10:00 -> TIME_RANGE_INVALID', () => {
    expect(() => assertTimeRange(600, 540)).toThrow(expect.objectContaining({ code: 'TIME_RANGE_INVALID', status: 422 }));
    expect(() => assertTimeRange(600, 600)).toThrow(expect.objectContaining({ code: 'TIME_RANGE_INVALID' }));
    expect(() => assertTimeRange(480, 600)).not.toThrow();
  });

  it('08:00-10:00 vs 09:00-11:00 bentrok; vs 10:00-12:00 tidak', () => {
    const a = slot('a', '08:00', '10:00');
    expect(findConflicts(a, [slot('b', '09:00', '11:00')])).toHaveLength(1);
    expect(findConflicts(a, [slot('c', '10:00', '12:00')])).toHaveLength(0);
  });

  it('beda hari dan diri sendiri tidak dihitung bentrok', () => {
    const a = slot('a', '08:00', '10:00');
    expect(findConflicts(a, [a, slot('b', '09:00', '11:00', 2)])).toEqual([]);
  });
});

describe('deadlineLabel tugas (perilaku 1.3.0 tetap)', () => {
  const now = new Date('2026-11-24T03:00:00Z');
  const hours = (h: number) => new Date(now.getTime() + h * 3600_000);

  it('kemarin -> overdue, 23 jam -> due_soon, 25 jam -> null', () => {
    expect(deadlineLabel(hours(-24), 'belum', 'tugas', now)).toBe('overdue');
    expect(deadlineLabel(hours(23), 'belum', 'tugas', now)).toBe('due_soon');
    expect(deadlineLabel(hours(24), 'belum', 'tugas', now)).toBe('due_soon');
    expect(deadlineLabel(hours(25), 'belum', 'tugas', now)).toBeNull();
  });

  it('tepat sekarang -> due_soon; lewat 1 ms -> overdue', () => {
    expect(deadlineLabel(now, 'belum', 'tugas', now)).toBe('due_soon');
    expect(deadlineLabel(new Date(now.getTime() - 1), 'belum', 'tugas', now)).toBe('overdue');
  });

  it('status selesai -> null', () => {
    expect(deadlineLabel(hours(-24), 'selesai', 'tugas', now)).toBeNull();
  });
});

// Contoh uji bersama docs/02-arsitektur.md 14.6. "Sekarang" = Kamis 17 Des 2026 10.00 WIB.
describe('KLH-04 ujian: label dan Beranda (contoh 14.6)', () => {
  const now = new Date('2026-12-17T03:00:00Z');
  const wib = (iso: string) => new Date(`${iso}+07:00`);
  const cases: Array<[number, 'tugas' | 'ujian', 'belum' | 'selesai', string, 'overdue' | 'due_soon' | null, boolean]> = [
    [1, 'ujian', 'belum', '2026-12-18T08:00:00', 'due_soon', true],
    [2, 'ujian', 'belum', '2026-12-21T08:00:00', null, true],
    [3, 'ujian', 'belum', '2026-12-16T13:00:00', null, false],
    [4, 'tugas', 'belum', '2026-12-16T23:59:00', 'overdue', true],
    [5, 'ujian', 'belum', '2026-12-17T10:00:00', 'due_soon', true],
    [6, 'ujian', 'belum', '2026-12-18T10:00:00', 'due_soon', true],
    [7, 'ujian', 'belum', '2026-12-17T09:59:00', null, false],
    [8, 'ujian', 'selesai', '2026-12-16T13:00:00', null, false],
  ];

  it.each(cases)('baris %i: %s %s %s', (_n, kind, status, at, label, upcoming) => {
    const deadline = wib(at);
    expect(deadlineLabel(deadline, status, kind, now)).toBe(label);
    expect(isUpcomingOnHome({ kind, status, deadline }, now)).toBe(upcoming);
  });

  it('baris 9: tugas terlambat diubah jadi ujian -> overdue jadi null, keluar dari Beranda', () => {
    const deadline = wib('2026-12-16T23:59:00');
    expect(deadlineLabel(deadline, 'belum', 'tugas', now)).toBe('overdue');
    expect(isUpcomingOnHome({ kind: 'tugas', status: 'belum', deadline }, now)).toBe(true);
    expect(deadlineLabel(deadline, 'belum', 'ujian', now)).toBeNull();
    expect(isUpcomingOnHome({ kind: 'ujian', status: 'belum', deadline }, now)).toBe(false);
  });

  it('tugas selesai tidak masuk Beranda', () => {
    expect(isUpcomingOnHome({ kind: 'tugas', status: 'selesai', deadline: wib('2026-12-20T08:00:00') }, now)).toBe(false);
  });
});
