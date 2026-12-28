import { toHome } from '../src/data/home/http-home-repository';
import type { Schemas } from '../src/data/api/client';
import type { DueShare } from '../src/domain/home/home';
import { isActiveDueStatus } from '../src/domain/home/home';
import { buildInviteMessage } from '../src/domain/split-bill/invite-message';
import { isValidIsoDate } from '../src/domain/shared/wib';
import {
  budgetMonthFromParam,
  resolveCurrentMonth,
  resolveToday,
  serverMonthOf,
  summaryStartMonth,
  usableServerDate,
} from '../src/domain/wallet/wallet';
import { TOAST_DEFAULT_MS, TOAST_LONG_MS, toastDurationMs } from '../src/shared/ui/toast-duration';

// PMT-24 s.d. PMT-28: contoh uji arsitektur 22.6 C, D, E, F.

describe('PMT-25: isValidIsoDate dan serverMonthOf (22.6 C)', () => {
  const valid: [string, string][] = [
    ['2026-12-31', '2026-12'],
    ['2028-02-29', '2028-02'],
  ];
  for (const [input, month] of valid) {
    it(`${input} sah → ${month}`, () => {
      expect(isValidIsoDate(input)).toBe(true);
      expect(serverMonthOf(input)).toBe(month);
    });
  }

  const invalid: unknown[] = [
    '2027-02-29',
    '2027-02-30',
    '2027-04-31',
    '2027-01-99',
    '2027-01T00',
    '2027-13-01',
    '2027-00-10',
    '2027-01-00',
    ' 2026-12-31',
    '2026-12-31 ',
    '2026/12/31',
    '',
    null,
    undefined,
    20261231,
  ];
  for (const input of invalid) {
    it(`${JSON.stringify(input)} tidak sah → null`, () => {
      expect(isValidIsoDate(input)).toBe(false);
      expect(serverMonthOf(input as string | null | undefined)).toBeNull();
    });
  }
});

describe('PMT-26: resolveToday dan summaryStartMonth (22.6 D)', () => {
  it('no. 1: jam HP 27 Des, server 28 Des → hari ini 28 Des', () => {
    expect(resolveToday('2026-12-28', '2026-12-27')).toBe('2026-12-28');
  });

  it('no. 2: jam HP 30 Des, server 28 Des → batas 28 Des', () => {
    expect(resolveToday('2026-12-28', '2026-12-30')).toBe('2026-12-28');
  });

  it('no. 3: tanggal server belum ada atau tidak sah → jam HP', () => {
    expect(resolveToday(undefined, '2026-12-27')).toBe('2026-12-27');
    expect(resolveToday(null, '2026-12-27')).toBe('2026-12-27');
    expect(resolveToday('2027-02-30', '2026-12-27')).toBe('2026-12-27');
  });

  it('no. 4: lewat tahun', () => {
    expect(resolveToday('2027-01-01', '2026-12-31')).toBe('2027-01-01');
  });

  it('no. 5: jam HP 1 Jan, server 31 Des → Ringkasan Desember 2026', () => {
    expect(summaryStartMonth(undefined, resolveCurrentMonth('2026-12-31', '2027-01'))).toBe('2026-12');
  });

  it('no. 6: param bulan depan ditolak', () => {
    expect(summaryStartMonth('2027-01', '2026-12')).toBe('2026-12');
  });

  it('no. 7: param lampau sah dipakai, array dan teks aneh → bulan berjalan', () => {
    expect(summaryStartMonth('2026-11', '2026-12')).toBe('2026-11');
    expect(summaryStartMonth(['2026-11', '2026-10'], '2026-12')).toBe('2026-12');
    expect(summaryStartMonth('abc', '2026-12')).toBe('2026-12');
    expect(summaryStartMonth('2026-13', '2026-12')).toBe('2026-12');
  });
});

describe('QA-PMT26-01: usableServerDate', () => {
  const cases: [{ data: string | undefined; isError: boolean }, string | undefined][] = [
    [{ data: '2026-12-28', isError: false }, '2026-12-28'],
    [{ data: '2026-12-27', isError: true }, undefined], // data lama tetap tersimpan saat refetch gagal
    [{ data: undefined, isError: true }, undefined],
    [{ data: undefined, isError: false }, undefined],
  ];
  for (const [input, expected] of cases) {
    it(`${JSON.stringify(input)} → ${String(expected)}`, () => {
      expect(usableServerDate(input)).toBe(expected);
    });
  }

  it('dipakai untuk today dan currentMonth: refetch gagal → jam HP', () => {
    const stale = { data: '2026-12-31', isError: true };
    expect(resolveToday(usableServerDate(stale), '2027-01-01')).toBe('2027-01-01');
    expect(resolveCurrentMonth(usableServerDate(stale), '2027-01')).toBe('2027-01');
    expect(summaryStartMonth(undefined, resolveCurrentMonth(usableServerDate(stale), '2027-01'))).toBe('2027-01');
  });

  it('berhasil → tanggal server tetap menang atas jam HP', () => {
    const fresh = { data: '2026-12-31', isError: false };
    expect(resolveToday(usableServerDate(fresh), '2027-01-01')).toBe('2026-12-31');
    expect(resolveCurrentMonth(usableServerDate(fresh), '2027-01')).toBe('2026-12');
  });
});

describe('PMT-27: budgetMonthFromParam dibatasi bulan berjalan ±1 (22.6 E)', () => {
  it('no. 1: dalam ±1 → param', () => {
    for (const p of ['2026-11', '2026-12', '2027-01']) {
      expect(budgetMonthFromParam(p, '2026-12-28', '2026-12')).toBe(p);
    }
  });

  it('no. 2: di luar ±1 → bulan berjalan', () => {
    for (const p of ['2026-10', '2027-02', '2030-01']) {
      expect(budgetMonthFromParam(p, '2026-12-28', '2026-12')).toBe('2026-12');
    }
  });

  it('no. 3: tidak sah atau array → bulan berjalan', () => {
    for (const p of ['2026-13', 'abc', '', ['2026-12', '2027-01']]) {
      expect(budgetMonthFromParam(p, '2026-12-28', '2026-12')).toBe('2026-12');
    }
  });

  it('no. 4 dan 5: lewat tahun', () => {
    expect(budgetMonthFromParam('2026-12', '2027-01-05', '2027-01')).toBe('2026-12');
    expect(budgetMonthFromParam('2026-11', '2027-01-05', '2027-01')).toBe('2027-01');
  });

  it('no. 6: tanpa tanggal server, rentang dari jam HP', () => {
    expect(budgetMonthFromParam('2027-02', undefined, '2027-01')).toBe('2027-02');
    expect(budgetMonthFromParam('2027-03', undefined, '2027-01')).toBe('2027-01');
  });
});

describe('PMT-27: durasi toast (22.6 F no. 1-2)', () => {
  it('tanpa opsi, opsi kosong, atau 0 → 3 detik', () => {
    expect(toastDurationMs()).toBe(3000);
    expect(toastDurationMs({})).toBe(3000);
    expect(toastDurationMs({ durationMs: 0 })).toBe(3000);
    expect(toastDurationMs({ durationMs: -5 })).toBe(TOAST_DEFAULT_MS);
  });

  it('TOAST_LONG_MS → 6 detik', () => {
    expect(toastDurationMs({ durationMs: TOAST_LONG_MS })).toBe(6000);
  });
});

describe('PMT-28: pesan undangan (22.6 F no. 3-5)', () => {
  it('nama lama dengan U+200B dirapikan', () => {
    expect(buildInviteMessage('Kos​Melati', 'ABC123')).toBe('Gabung grup Kos Melati di KosKita pakai kode ABC123');
  });

  it('nama biasa → teks sama persis dengan teks lama', () => {
    expect(buildInviteMessage('Kos Melati', 'ABC123')).toBe('Gabung grup Kos Melati di KosKita pakai kode ABC123');
  });

  it('nama habis setelah dirapikan → tanpa nama, tanpa spasi ganda', () => {
    expect(buildInviteMessage('​', 'ABC123')).toBe('Gabung grup di KosKita pakai kode ABC123');
  });
});

describe('PMT-28: DueShare.dueStatus tanpa none (22.6 F no. 6-7)', () => {
  const row = (shareId: string, dueStatus: Schemas['DueShare']['dueStatus']): Schemas['DueShare'] => ({
    shareId,
    billId: 'b',
    groupId: 'g',
    groupName: 'Kos',
    billTitle: 'Listrik',
    amount: 10000,
    dueDate: '2026-12-30',
    dueStatus,
    daysLeft: 2,
  });

  it('typecheck menolak DueShare dengan dueStatus none', () => {
    const bad: DueShare = {
      ...row('x', 'upcoming'),
      // @ts-expect-error K175: `none` tidak pernah ada di DueShare.
      dueStatus: 'none',
    };
    expect(bad.dueStatus).toBe('none');
    expect(isActiveDueStatus('none')).toBe(false);
    expect(isActiveDueStatus('overdue')).toBe(true);
  });

  it('toHome membuang baris none, urutan tetap', () => {
    const dto = {
      date: '2026-12-28',
      budget: null,
      split: { hasGroups: true, totalIOwe: 0, totalOwedToMe: 0 },
      classesToday: [],
      upcomingTasks: [],
      dueShares: [row('a', 'overdue'), row('n', 'none'), row('c', 'due_soon')],
    } as unknown as Schemas['HomeSummary'];
    expect(toHome(dto).dueShares.map((s) => s.shareId)).toEqual(['a', 'c']);
  });
});
