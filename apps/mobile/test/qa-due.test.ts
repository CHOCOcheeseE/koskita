import {
  createSplitBillUseCases,
  daysBetween,
  dueDateRange,
  dueDateShortcuts,
  isDueDateInRange,
  type SplitBillRepository,
} from '../src/domain/split-bill/split-bill';
import { dueLabelText, duePreviewText, formatDueFullDate } from '../src/shared/due-text';

/** QA PTG-06: kasus tepi tenggat di sisi mobile. */
describe('QA tenggat patungan (mobile)', () => {
  it('rentang picker melewati 29 Feb tahun kabisat', () => {
    expect(dueDateRange('2027-02-28')).toEqual({ min: '2027-02-28', max: '2028-02-29' });
    expect(dueDateRange('2028-02-29').max).toBe('2029-03-01');
    expect(isDueDateInRange('2028-03-01', '2027-02-28')).toBe(false);
  });

  it('daysBetween lintas tahun dan kabisat cocok dengan rumus server', () => {
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1);
    expect(daysBetween('2027-02-28', '2028-02-29')).toBe(366);
    expect(daysBetween('2026-11-26', '2026-11-25')).toBe(-1);
  });

  it('chip pintasan: tanggal 25 sendiri = hari ini; Februari bukan kabisat; Januari 31', () => {
    expect(dueDateShortcuts('2026-11-25').map((s) => [s.key, s.date])).toEqual([
      ['end-of-month', '2026-11-30'],
      ['day-25', '2026-11-25'],
      ['day-10-next-month', '2026-12-10'],
    ]);
    expect(dueDateShortcuts('2027-02-10').find((s) => s.key === 'end-of-month')?.date).toBe('2027-02-28');
    expect(dueDateShortcuts('2028-02-10').find((s) => s.key === 'end-of-month')?.date).toBe('2028-02-29');
    expect(dueDateShortcuts('2027-01-31').map((s) => s.date)).toEqual(['2027-01-31', '2027-02-25', '2027-02-10']);
    // Semua chip selalu di dalam rentang kontrak.
    for (const today of ['2026-11-26', '2026-12-31', '2027-02-28', '2028-02-29']) {
      for (const s of dueDateShortcuts(today)) expect(isDueDateInRange(s.date, today)).toBe(true);
    }
  });

  it('label: lewat tempo lama, angka besar, upcoming tahun yang sama', () => {
    expect(dueLabelText('overdue', -45, '2026-10-12', '2026-11-26')).toBe('Lewat tempo 45 hari');
    expect(dueLabelText('upcoming', 366, '2027-11-27', '2026-11-26')).toBe('Jatuh tempo 27 Nov 2027');
    expect(dueLabelText('upcoming', 4, '2026-12-31', '2026-12-27')).toBe('Jatuh tempo 31 Des');
    // Data rusak (daysLeft null walau status bukan none) tidak boleh memunculkan "NaN".
    expect(dueLabelText('overdue', null, '2026-11-20', '2026-11-26')).toBeNull();
  });

  it('format tanggal kepala P6 untuk hari Minggu dan 29 Feb', () => {
    expect(formatDueFullDate('2026-11-29')).toBe('Min, 29 Nov 2026');
    expect(formatDueFullDate('2028-02-29')).toBe('Sel, 29 Feb 2028');
    expect(duePreviewText(1)).toBe('Besok, 1 hari lagi dari hari ini');
    expect(duePreviewText(0)).toBe('Jatuh tempo hari ini');
  });

  it('createBill: dueDate string kosong tidak dikirim (bukan "" yang ditolak server 400)', async () => {
    const sent: Record<string, unknown>[] = [];
    const repo = { createBill: async (_g: string, input: Record<string, unknown>) => (sent.push(input), {}) } as unknown as SplitBillRepository;
    const uc = createSplitBillUseCases(repo);
    await uc.createBill('g', { title: 'Air', totalAmount: 8_000, splitMethod: 'manual', shares: [], dueDate: '' });
    await uc.createBill('g', { title: 'Air', totalAmount: 8_000, splitMethod: 'manual', shares: [], dueDate: '2026-12-01' });
    expect('dueDate' in sent[0]).toBe(false);
    expect(sent[1].dueDate).toBe('2026-12-01');
    expect('participantIds' in sent[1]).toBe(false);
  });
});
