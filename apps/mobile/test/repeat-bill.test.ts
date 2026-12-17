import type { Bill, BillShare, GroupMember } from '../src/domain/split-bill/split-bill';
import {
  canRepeatBill,
  dayOfDate,
  nextMonthTitle,
  prefillFromBill,
  suggestNextDueDate,
} from '../src/domain/split-bill/repeat-bill';

const RAKA = { userId: 'raka', name: 'Raka' };
const KAMU = { userId: 'kamu', name: 'Kamu' };
const NADIA = { userId: 'nadia', name: 'Nadia' };
const BIMA = { userId: 'bima', name: 'Bima' };
const SARI = { userId: 'sari', name: 'Sari' };

function member(ref: { userId: string; name: string }, joinedAt: string): GroupMember {
  return { ...ref, campus: null, joinedAt };
}

const ALL_MEMBERS = [
  member(RAKA, '2026-08-01T00:00:00Z'),
  member(KAMU, '2026-08-02T00:00:00Z'),
  member(NADIA, '2026-08-03T00:00:00Z'),
  member(BIMA, '2026-08-04T00:00:00Z'),
  member(SARI, '2026-08-05T00:00:00Z'),
];
const WITHOUT = (...ids: string[]) => ALL_MEMBERS.filter((m) => !ids.includes(m.userId));

function share(user: { userId: string; name: string }, amount: number, status: BillShare['status'] = 'lunas'): BillShare {
  return { id: `s-${user.userId}`, user, amount, status, updatedAt: '2026-11-20T03:00:00Z' };
}

function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'wifi-nov',
    groupId: 'kos',
    title: 'Wifi November',
    totalAmount: 350_000,
    splitMethod: 'equal',
    payer: RAKA,
    createdBy: RAKA,
    status: 'settled',
    shares: [RAKA, KAMU, NADIA, BIMA, SARI].map((u) => share(u, 70_000)),
    canDelete: false,
    createdAt: '2026-11-01T03:00:00Z',
    dueDate: '2026-11-25',
    dueStatus: 'none',
    daysLeft: null,
    ...over,
  };
}

describe('canRepeatBill (PTG-07a)', () => {
  it('pembuat atau pembayar melihat tombol, anggota lain tidak', () => {
    const b = bill({ payer: RAKA, createdBy: NADIA });
    expect(canRepeatBill(b, 'raka')).toBe(true);
    expect(canRepeatBill(b, 'nadia')).toBe(true);
    expect(canRepeatBill(b, 'sari')).toBe(false);
  });
});

describe('nextMonthTitle (PTG-07c)', () => {
  const cases: [string, string][] = [
    ['Wifi November', 'Wifi Desember'],
    ['Kos Desember 2026', 'Kos Januari 2027'],
    ['listrik maret', 'listrik april'],
    ['Galon', 'Galon'],
    ['Novembering', 'Novembering'],
    ['WIFI NOVEMBER', 'WIFI DESEMBER'],
    ['Kos Desember', 'Kos Januari'],
    ['Mei-Juni', 'Juni-Juni'],
    ['noVEMber wifi', 'Desember wifi'],
    ['Listrik (Agustus)', 'Listrik (September)'],
    ['Desember 2026 listrik', 'Januari 2027 listrik'],
    ['Kos Desember 20266', 'Kos Januari 20266'],
    ['Kos desember 2026', 'Kos januari 2027'],
    ['2026 Desember', '2026 Januari'],
  ];
  for (const [from, to] of cases) {
    it(`${from} → ${to}`, () => {
      expect(nextMonthTitle(from)).toBe(to);
    });
  }

  it('hasil yang memanjang tetap dipotong 60 karakter', () => {
    const title = `${'x'.repeat(52)} Mei abc`; // 60 karakter
    expect(title.length).toBe(60);
    const next = nextMonthTitle(title);
    expect(next.length).toBe(60);
    expect(next.startsWith(`${'x'.repeat(52)} Juni`)).toBe(true);
  });
});

describe('nextMonthTitle: pemotongan tidak membelah emoji (QA-02)', () => {
  it('emoji yang terbelah di batas 60 dibuang utuh, hasil ≤ 60 unit', () => {
    // 60 unit (sah); setelah "Mei" → "Juni" jadi 61 unit dan batas 60 jatuh di tengah emoji.
    const title = `Mei ${'x'.repeat(54)}🏠`;
    const out = nextMonthTitle(title);
    expect(out).toBe(`Juni ${'x'.repeat(54)}`);
  });

  it('tanpa nama bulan: emoji di batas 60 juga tidak terbelah', () => {
    const out = nextMonthTitle(`${'x'.repeat(59)}🏠`);
    expect(out).toBe('x'.repeat(59));
  });

  it('emoji utuh di dalam batas tetap ada', () => {
    expect(nextMonthTitle('🏠 Wifi November')).toBe('🏠 Wifi Desember');
  });
});

describe('suggestNextDueDate (PTG-07c)', () => {
  const cases: [string, string, string][] = [
    ['2026-11-25', '2026-12-03', '2026-12-25'],
    ['2026-11-02', '2026-12-03', '2027-01-02'],
    ['2026-08-25', '2026-12-03', '2026-12-25'],
    ['2027-01-31', '2027-02-05', '2027-02-28'],
    ['2028-01-31', '2028-02-01', '2028-02-29'],
    ['2026-12-03', '2026-12-03', '2027-01-03'],
    ['2026-11-03', '2026-12-03', '2026-12-03'],
    ['2026-12-31', '2026-12-03', '2027-01-31'],
  ];
  for (const [old, today, expected] of cases) {
    it(`tenggat lama ${old}, hari ini ${today} → ${expected}`, () => {
      expect(suggestNextDueDate(old, today)).toBe(expected);
    });
  }

  it('tanpa tenggat lama → kosong', () => {
    expect(suggestNextDueDate(null, '2026-12-03')).toBeNull();
  });

  it('hasil di luar batas +366 hari → tanpa saran', () => {
    expect(suggestNextDueDate('2027-12-03', '2026-12-03')).toBeNull();
  });

  it('dayOfDate membaca hari ke-D', () => {
    expect(dayOfDate('2027-01-31')).toBe(31);
  });
});

describe('prefillFromBill (PTG-07b)', () => {
  const today = '2026-12-03';

  it('bagi rata, semua masih anggota: semua tersalin, judul dan tenggat maju', () => {
    const p = prefillFromBill(bill(), ALL_MEMBERS, 'kamu', today);
    expect(p).toEqual({
      title: 'Wifi Desember',
      titleCleaned: false,
      titleMonthMoved: true,
      totalAmount: 350_000,
      payerId: 'raka',
      splitMethod: 'equal',
      participantIds: ['raka', 'kamu', 'nadia', 'bima', 'sari'],
      manualAmounts: {},
      dueDate: '2026-12-25',
      droppedParticipants: 0,
      payerReplaced: false,
    });
  });

  it('peserta urut members (joinedAt), bukan urutan shares', () => {
    const b = bill({ shares: [share(SARI, 70_000), share(RAKA, 70_000), share(NADIA, 70_000)] });
    expect(prefillFromBill(b, ALL_MEMBERS, 'kamu', today).participantIds).toEqual(['raka', 'nadia', 'sari']);
  });

  it('bagi rata, satu peserta keluar: dibuang dan dihitung', () => {
    const p = prefillFromBill(bill(), WITHOUT('bima'), 'kamu', today);
    expect(p.participantIds).toEqual(['raka', 'kamu', 'nadia', 'sari']);
    expect(p.droppedParticipants).toBe(1);
  });

  it('bagi manual, peserta keluar: nominal sisa tetap (selisih dibetulkan pengguna)', () => {
    const b = bill({
      splitMethod: 'manual',
      shares: [share(RAKA, 100_000), share(KAMU, 70_000), share(NADIA, 60_000), share(BIMA, 70_000), share(SARI, 50_000)],
    });
    const p = prefillFromBill(b, WITHOUT('bima'), 'kamu', today);
    expect(p.participantIds).toEqual(['raka', 'kamu', 'nadia', 'sari']);
    expect(p.manualAmounts).toEqual({ raka: 100_000, kamu: 70_000, nadia: 60_000, sari: 50_000 });
    expect(p.droppedParticipants).toBe(1);
    expect(p.splitMethod).toBe('manual');
  });

  it('bagian manual Rp0 tidak disalin dan tidak dihitung sebagai peserta keluar', () => {
    const b = bill({
      splitMethod: 'manual',
      totalAmount: 140_000,
      shares: [share(RAKA, 70_000), share(KAMU, 70_000), share(NADIA, 0), share(BIMA, 0)],
    });
    const p = prefillFromBill(b, WITHOUT('bima'), 'kamu', today);
    expect(p.participantIds).toEqual(['raka', 'kamu']);
    expect(p.manualAmounts).toEqual({ raka: 70_000, kamu: 70_000 });
    expect(p.droppedParticipants).toBe(0);
  });

  it('pembayar lama keluar: pembayar = saya', () => {
    const p = prefillFromBill(bill(), WITHOUT('raka'), 'kamu', today);
    expect(p.payerId).toBe('kamu');
    expect(p.payerReplaced).toBe(true);
    expect(p.participantIds.includes('raka')).toBe(false);
  });

  it('sisa peserta < 2 tetap dikembalikan (validasi form yang menahan simpan)', () => {
    const b = bill({ shares: [share(RAKA, 175_000), share(BIMA, 175_000)] });
    const p = prefillFromBill(b, WITHOUT('bima'), 'raka', today);
    expect(p.participantIds).toEqual(['raka']);
    expect(p.droppedParticipants).toBe(1);
  });

  it('tidak pernah memuat userId mantan anggota', () => {
    const b = bill({ splitMethod: 'manual', payer: BIMA, shares: [share(BIMA, 200_000), share(SARI, 150_000)] });
    const p = prefillFromBill(b, WITHOUT('bima', 'sari'), 'kamu', today);
    const ids = [p.payerId, ...p.participantIds, ...Object.keys(p.manualAmounts)];
    expect(ids.includes('bima') || ids.includes('sari')).toBe(false);
  });

  it('tagihan tanpa tenggat → tenggat kosong', () => {
    expect(prefillFromBill(bill({ dueDate: null }), ALL_MEMBERS, 'kamu', today).dueDate).toBeNull();
  });
});

describe('prefillFromBill: judul lama dirapikan (PRB-02, desain 14.1)', () => {
  const today = '2026-12-03';

  it('judul lama multi-baris dirapikan safeText dulu, lalu bulan dimajukan', () => {
    const p = prefillFromBill(bill({ title: 'Wifi\nNovember' }), ALL_MEMBERS, 'kamu', today);
    expect(p.title).toBe('Wifi Desember');
    expect(p.titleCleaned).toBe(true);
    expect(p.titleMonthMoved).toBe(true);
  });

  it('judul lama dengan U+2028 tanpa nama bulan: dirapikan, bulan tidak dimajukan', () => {
    const p = prefillFromBill(bill({ title: `Galon${String.fromCharCode(0x2028)}Bersama` }), ALL_MEMBERS, 'kamu', today);
    expect(p.title).toBe('Galon Bersama');
    expect(p.titleCleaned).toBe(true);
    expect(p.titleMonthMoved).toBe(false);
  });

  it('judul berspasi ganda + nama bulan: spasi dipakai apa adanya, hanya bulan yang dimajukan (QA-07)', () => {
    const p = prefillFromBill(bill({ title: 'Wifi  Kos  November' }), ALL_MEMBERS, 'kamu', today);
    expect(p.title).toBe('Wifi  Kos  Desember');
    expect(p.titleCleaned).toBe(false);
    // Helper P5 yang tampil: "Bulan di judul sudah dimajukan".
    expect(p.titleMonthMoved).toBe(true);
  });

  it('judul berspasi ganda tanpa nama bulan: tidak dirapikan dan tidak dimajukan', () => {
    const p = prefillFromBill(bill({ title: 'Galon  Bersama' }), ALL_MEMBERS, 'kamu', today);
    expect(p.title).toBe('Galon  Bersama');
    expect(p.titleCleaned).toBe(false);
    expect(p.titleMonthMoved).toBe(false);
  });

  it('judul bersih tanpa nama bulan: tidak dirapikan dan tidak dimajukan', () => {
    const p = prefillFromBill(bill({ title: 'Galon' }), ALL_MEMBERS, 'kamu', today);
    expect(p.titleCleaned).toBe(false);
    expect(p.titleMonthMoved).toBe(false);
  });
});
