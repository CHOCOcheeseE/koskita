import { calendarDaysBetween, checkDueDate, computeDueStatus } from './rules';

describe('computeDueStatus (PTG-06b, dueDate 2026-11-25)', () => {
  const due = '2026-11-25';
  it.each([
    ['2026-11-21', 'open', 'upcoming', 4],
    ['2026-11-22', 'open', 'due_soon', 3],
    ['2026-11-24', 'open', 'due_soon', 1],
    ['2026-11-25', 'open', 'due_soon', 0],
    ['2026-11-26', 'open', 'overdue', -1],
    ['2026-12-05', 'open', 'overdue', -10],
  ] as const)('hari ini %s, %s → %s (%d)', (today, billStatus, dueStatus, daysLeft) => {
    expect(computeDueStatus({ dueDate: due, billStatus, today })).toEqual({ dueStatus, daysLeft });
  });

  it('tagihan settled → none walau sudah lewat tempo', () => {
    expect(computeDueStatus({ dueDate: due, billStatus: 'settled', today: '2026-11-26' })).toEqual({ dueStatus: 'none', daysLeft: null });
  });

  it('tanpa dueDate → none', () => {
    expect(computeDueStatus({ dueDate: null, billStatus: 'open', today: '2026-11-26' })).toEqual({ dueStatus: 'none', daysLeft: null });
  });

  it('lintas tahun dan tahun kabisat dihitung per hari kalender', () => {
    expect(calendarDaysBetween('2026-12-31', '2027-01-01')).toBe(1);
    expect(calendarDaysBetween('2028-02-28', '2028-03-01')).toBe(2);
  });
});

describe('checkDueDate (PTG-06a, hari ini 2026-11-26)', () => {
  const today = '2026-11-26';
  it.each([
    ['2026-11-26', null],
    ['2026-11-25', 'BEFORE_TODAY'],
    ['2027-11-27', null],
    ['2027-11-28', 'TOO_FAR'],
    ['2026-02-30', 'INVALID_DATE'],
    ['26-11-2026', 'INVALID_DATE'],
    ['2026-11-26T00:00:00Z', 'INVALID_DATE'],
  ] as const)('%s → %s', (dueDate, expected) => {
    expect(checkDueDate(dueDate, today)).toBe(expected);
  });
});
