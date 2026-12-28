import type { Clock } from '../shared/clock';
import type { Page } from '../shared/page';
import { isValidIsoDate, isValidMonth, monthWib, shiftMonth, todayWib } from '../shared/wib';

export type TransactionType = 'income' | 'expense';
export type Category =
  | 'food'
  | 'transport'
  | 'housing_bills'
  | 'study'
  | 'leisure'
  | 'other_expense'
  | 'allowance'
  | 'side_job'
  | 'scholarship'
  | 'other_income';

export type CategoryInfo = { code: Category; type: TransactionType; label: string };

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  date: string;
  note: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TransactionInput = {
  type: TransactionType;
  amount: number;
  category: Category;
  date: string;
  note?: string | null;
};

export type CategoryTotal = { category: Category; label: string; amount: number; percent: number };

export type MonthSummary = {
  month: string;
  totalIncome: number;
  totalExpense: number;
  expenseByCategory: CategoryTotal[];
};

export type DailyAllowance = {
  date: string;
  daysLeftIncludingToday: number;
  spentBeforeToday: number;
  spentToday: number;
  dailyAllowance: number;
  remainingToday: number;
  overTodayAmount: number;
};

/** Jatah minggu ini (DPT-08). Semua angka dan tanggal dihitung server (K105). */
export type WeeklyAllowance = {
  weekStart: string;
  weekEnd: string;
  daysLeftInWeek: number;
  spentBeforeWeek: number;
  weekAllowance: number;
  spentThisWeek: number;
  remainingThisWeek: number;
  overWeekAmount: number;
};

export type BudgetStatus = {
  month: string;
  amount: number;
  totalExpense: number;
  remainingBudget: number;
  overBudgetAmount: number;
  today: DailyAllowance | null;
  /** `null` untuk bulan lampau atau server lama tanpa field ini (K103). */
  week: WeeklyAllowance | null;
};

export interface WalletRepository {
  listCategories(): Promise<CategoryInfo[]>;
  listTransactions(month: string, cursor?: string | null): Promise<Page<Transaction>>;
  getTransaction(id: string): Promise<Transaction>;
  createTransaction(input: TransactionInput): Promise<Transaction>;
  updateTransaction(id: string, patch: Partial<TransactionInput>): Promise<Transaction>;
  deleteTransaction(id: string): Promise<void>;
  getMonthSummary(month: string): Promise<MonthSummary>;
  /** `null` jika backend membalas 404 `BUDGET_NOT_FOUND`. */
  getBudgetStatus(month: string): Promise<BudgetStatus | null>;
  setBudget(month: string, amount: number): Promise<BudgetStatus>;
}

export function createWalletUseCases(repo: WalletRepository, clock: Clock) {
  const normalizeNote = (note: string | null | undefined) => {
    const trimmed = note?.trim() ?? '';
    return trimmed === '' ? null : trimmed;
  };
  return {
    currentMonth: () => monthWib(clock.now()),
    today: () => todayWib(clock.now()),
    listCategories: () => repo.listCategories(),
    listTransactions: (month: string, cursor?: string | null) => repo.listTransactions(month, cursor),
    getTransaction: (id: string) => repo.getTransaction(id),
    createTransaction: (input: TransactionInput) =>
      repo.createTransaction({ ...input, note: normalizeNote(input.note) }),
    updateTransaction: (id: string, input: TransactionInput) =>
      repo.updateTransaction(id, { ...input, note: normalizeNote(input.note) }),
    deleteTransaction: (id: string) => repo.deleteTransaction(id),
    getMonthSummary: (month: string) => repo.getMonthSummary(month),
    getBudgetStatus: (month: string) => repo.getBudgetStatus(month),
    /**
     * `month` = bulan yang tampil di layar, bukan dihitung ulang saat diketuk (DPT-07c).
     * Kalau bulan sudah berganti, server membalas 422 `MONTH_NOT_EDITABLE` dan tidak menyimpan apa pun.
     */
    setBudget: (month: string, amount: number) => repo.setBudget(month, amount),
    isCurrentMonth: (month: string) => month === monthWib(clock.now()),
  };
}

export type WalletUseCases = ReturnType<typeof createWalletUseCases>;

/** Kategori yang cocok dengan tipe transaksi, urutan sama dengan daftar dari API. */
export function categoriesFor(type: TransactionType, all: CategoryInfo[]): CategoryInfo[] {
  return all.filter((c) => c.type === type);
}

/** Kelompokkan transaksi per tanggal, urutan tetap seperti dari API (terbaru di atas). */
export function groupByDate(items: Transaction[]): { date: string; items: Transaction[] }[] {
  const groups: { date: string; items: Transaction[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.date === item.date) last.items.push(item);
    else groups.push({ date: item.date, items: [item] });
  }
  return groups;
}

/**
 * Hasil memuat anggaran satu bulan: `BudgetStatus` jika ada, `null` jika 404 (belum diatur),
 * `undefined` jika gagal dimuat atau belum ada data.
 */
export type LoadedBudget = BudgetStatus | null | undefined;

/** Isian awal form anggaran D3 (DPT-07a). `fromMonth` terisi hanya jika angkanya dari bulan lalu. */
export function budgetPrefill(
  current: LoadedBudget,
  previous: LoadedBudget,
): { amount: number | null; fromMonth: string | null } {
  if (current) return { amount: current.amount, fromMonth: null };
  if (previous) return { amount: previous.amount, fromMonth: previous.month };
  return { amount: null, fromMonth: null };
}

export type LastMonthRecap = {
  month: string;
  amount: number;
  totalExpense: number;
  tone: 'over' | 'under';
  difference: number;
};

/** Kilas bulan lalu (DPT-07b). Angka diambil apa adanya dari server. */
export function lastMonthRecap(previous: LoadedBudget): LastMonthRecap | null {
  if (!previous) return null;
  const over = previous.overBudgetAmount > 0;
  return {
    month: previous.month,
    amount: previous.amount,
    totalExpense: previous.totalExpense,
    tone: over ? 'over' : 'under',
    difference: over ? previous.overBudgetAmount : previous.remainingBudget,
  };
}

/**
 * Tawaran "Pakai Rp… lagi" (DPT-07c) bila bulan lalu ada. Pemanggil hanya memakainya saat bulan
 * berjalan pasti belum punya anggaran (ajakan di Beranda/Dompet tampil untuk status `null` saja).
 */
export function reuseOffer(previous: LoadedBudget): { amount: number; fromMonth: string } | null {
  if (!previous) return null;
  return { amount: previous.amount, fromMonth: previous.month };
}

/** Bulan `YYYY-MM` dari tanggal server `YYYY-MM-DD`; `null` kecuali tanggalnya tanggal kalender nyata (K169). */
export function serverMonthOf(serverDate: string | null | undefined): string | null {
  return isValidIsoDate(serverDate) ? serverDate.slice(0, 7) : null;
}

/** Bulan berjalan: bulan server bila ada dan sah, selain itu bulan HP (K85). */
export function resolveCurrentMonth(serverDate: string | null | undefined, deviceMonth: string): string {
  return serverMonthOf(serverDate) ?? deviceMonth;
}

/**
 * Tanggal server yang boleh dipakai layar (QA-PMT26-01). Saat refetch gagal, query tetap menyimpan data lama
 * (bisa tanggal kemarin), jadi `isError` = tidak dipakai, dan pemanggil jatuh ke jam HP.
 */
export function usableServerDate(query: { data: string | undefined; isError: boolean }): string | undefined {
  return query.isError ? undefined : query.data;
}

/** Hari ini: tanggal server bila sah, selain itu hari ini menurut HP (K170). */
export function resolveToday(serverDate: string | null | undefined, deviceToday: string): string {
  return isValidIsoDate(serverDate) ? serverDate : deviceToday;
}

/** Bulan awal Ringkasan D4 (K172): param tunggal sah dan tidak melewati `currentMonth`, selain itu `currentMonth`. */
export function summaryStartMonth(param: string | string[] | undefined, currentMonth: string): string {
  return typeof param === 'string' && isValidMonth(param) && param <= currentMonth ? param : currentMonth;
}

/**
 * Bulan D3 dari param rute (K173, revisi K86). Param tunggal sah yang berada di bulan berjalan ±1
 * dipakai (boleh-tidaknya diubah tetap diputuskan server, 422). Selain itu bulan berjalan
 * (bulan server, cadangan bulan HP), tanpa toast.
 */
export function budgetMonthFromParam(
  param: string | string[] | undefined,
  serverDate: string | null | undefined,
  deviceMonth: string,
): string {
  const current = resolveCurrentMonth(serverDate, deviceMonth);
  if (typeof param !== 'string' || !isValidMonth(param)) return current;
  return param >= shiftMonth(current, -1) && param <= shiftMonth(current, 1) ? param : current;
}

/**
 * Alasan 422 `MONTH_NOT_EDITABLE` setelah ringkasan Beranda dimuat ulang (K87).
 * "Bulan berganti" hanya bila bulan server sudah lewat bulan yang dicoba. Sama, lebih kecil
 * (jam HP lebih cepat), atau gagal dimuat (`null`) → jam HP.
 */
export function monthNotEditableReason(
  attemptedMonth: string,
  refreshedServerMonth: string | null,
): 'month-changed' | 'device-clock' {
  return refreshedServerMonth !== null && refreshedServerMonth > attemptedMonth ? 'month-changed' : 'device-clock';
}

/** Jenis baris "Minggu ini" (K104). Urutan cek: lewat dulu, baru Rp0. */
export type WeekLine =
  | { kind: 'remaining'; remaining: number; allowance: number; daysLeft: number }
  | { kind: 'over'; amount: number }
  | { kind: 'empty' };

export function weekLine(week: WeeklyAllowance | null | undefined): WeekLine | null {
  if (!week) return null;
  if (week.overWeekAmount > 0) return { kind: 'over', amount: week.overWeekAmount };
  if (week.weekAllowance === 0) return { kind: 'empty' };
  return {
    kind: 'remaining',
    remaining: week.remainingThisWeek,
    allowance: week.weekAllowance,
    daysLeft: week.daysLeftInWeek,
  };
}

const WEEK_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const dayAndMonth = (date: string) => ({ day: Number(date.slice(8, 10)), month: Number(date.slice(5, 7)) });

/**
 * Rentang potongan minggu: `'4–10 Jan'`, `'28–31 Des'`, atau `'31 Mei'` bila satu hari.
 * Potongan selalu di satu bulan (K97), jadi bulan cukup ditulis sekali.
 */
export function weekRangeLabel(weekStart: string, weekEnd: string): string {
  const start = dayAndMonth(weekStart);
  const end = dayAndMonth(weekEnd);
  const month = WEEK_MONTH_SHORT[end.month - 1];
  if (weekStart === weekEnd) return `${end.day} ${month}`;
  return `${start.day}–${end.day} ${month}`;
}

/** Porsi bilah anggaran 0..1 untuk tampilan (bukan rumus jatah harian). */
export function budgetUsageRatio(status: Pick<BudgetStatus, 'amount' | 'totalExpense'>): number {
  if (status.amount <= 0) return 0;
  return Math.min(1, status.totalExpense / status.amount);
}
