import { addDays, isoWeekdayOfDate, monthDateRange } from '../../common/time/wib';

/** Potongan minggu (Senin s.d. Minggu WIB) yang dipotong di batas bulan. */
export interface WeekSlice {
  /** max(Senin, tanggal 1). */
  weekStart: string;
  /** min(Minggu, tanggal terakhir). */
  weekEnd: string;
  /** weekEnd - weekStart + 1, 1..7. */
  weekDays: number;
  /** Tanggal terakhir bulan - weekStart + 1. */
  daysLeftFromWeekStart: number;
  /** weekEnd - hari ini + 1, 1..7. */
  daysLeftInWeek: number;
}

function dayOf(date: string): number {
  return Number(date.slice(8, 10));
}

/** Potongan minggu untuk `today` (YYYY-MM-DD, tanggal WIB). */
export function weekSliceOf(today: string): WeekSlice {
  const { first, last } = monthDateRange(today.slice(0, 7));
  const weekday = isoWeekdayOfDate(today);
  const monday = addDays(today, 1 - weekday);
  const sunday = addDays(today, 7 - weekday);
  const weekStart = monday < first ? first : monday;
  const weekEnd = sunday > last ? last : sunday;
  return {
    weekStart,
    weekEnd,
    weekDays: dayOf(weekEnd) - dayOf(weekStart) + 1,
    daysLeftFromWeekStart: dayOf(last) - dayOf(weekStart) + 1,
    daysLeftInWeek: dayOf(weekEnd) - dayOf(today) + 1,
  };
}

export interface WeeklyAllowanceInput {
  budget: number;
  spentBeforeWeek: number;
  spentThisWeek: number;
  weekDays: number;
  daysLeftFromWeekStart: number;
}

export interface WeeklyAllowanceResult {
  weekAllowance: number;
  remainingThisWeek: number;
  overWeekAmount: number;
}

/**
 * weekAllowance = max(0, floor((budget - spentBeforeWeek) * weekDays / daysLeftFromWeekStart))
 * remainingThisWeek = max(0, weekAllowance - spentThisWeek)
 * overWeekAmount = max(0, spentThisWeek - weekAllowance)
 *
 * Kali dulu baru bagi, supaya pembulatan ke bawah hanya terjadi sekali.
 */
export function calculateWeeklyAllowance(input: WeeklyAllowanceInput): WeeklyAllowanceResult {
  const days = Math.max(1, input.daysLeftFromWeekStart);
  const weekAllowance = Math.max(0, Math.floor(((input.budget - input.spentBeforeWeek) * input.weekDays) / days));
  return {
    weekAllowance,
    remainingThisWeek: Math.max(0, weekAllowance - input.spentThisWeek),
    overWeekAmount: Math.max(0, input.spentThisWeek - weekAllowance),
  };
}
