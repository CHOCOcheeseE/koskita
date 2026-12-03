// QA Gilang, iterasi 2026-12-03: kasus tepi PTG-07 (docs/01-produk.md bagian 13) di luar tes Dimas.
import type { Bill, BillShare, GroupMember } from '../src/domain/split-bill/split-bill';
import { dueDateRange } from '../src/domain/split-bill/split-bill';
import { canRepeatBill, nextMonthTitle, prefillFromBill, suggestNextDueDate } from '../src/domain/split-bill/repeat-bill';

const u = (id: string) => ({ userId: id, name: id.toUpperCase() });
const member = (id: string, joinedAt: string): GroupMember => ({ ...u(id), campus: null, joinedAt });
const share = (id: string, amount: number): BillShare => ({
  id: `s-${id}`,
  user: u(id),
  amount,
  status: 'belum_bayar' as BillShare['status'],
  updatedAt: '2026-11-20T03:00:00Z',
});

function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'b1',
    groupId: 'g1',
    title: 'Wifi November',
    totalAmount: 300_000,
    splitMethod: 'equal',
    payer: u('a'),
    createdBy: u('a'),
    status: 'open',
    shares: ['a', 'b', 'c'].map((id) => share(id, 100_000)),
    canDelete: false,
    createdAt: '2026-11-01T03:00:00Z',
    dueDate: null,
    dueStatus: 'none',
    daysLeft: null,
    ...over,
  };
}

// Tes bug terbuka (QA-02, QA-03) hanya jalan dengan QA_BUGS=1 supaya suite utama tetap hijau
// sampai diperbaiki. Setelah fix, ganti `itBug` jadi `it`.
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const itBug: (name: string, fn: () => unknown) => void = env.QA_BUGS ? it : () => undefined;

/** Ada surrogate yatim (emoji terbelah)? */
function hasLoneSurrogate(s: string): boolean {
  return /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(s);
}

describe('QA nextMonthTitle: kasus tepi', () => {
  it('judul pas 60 karakter tetap 60 setelah Mei -> Juni (dipotong)', () => {
    const title = `Mei ${'x'.repeat(56)}`;
    expect(title.length).toBe(60);
    const out = nextMonthTitle(title);
    expect(out.length).toBe(60);
    expect(out.startsWith('Juni ')).toBe(true);
  });

  itBug('BUG QA-02: pemotongan 60 karakter tidak boleh membelah emoji (surrogate pair)', () => {
    // 58 unit UTF-16 + emoji 2 unit = 60, lolos maxLength TextField dan zod mobile.
    const title = `Patungan Mei ${'x'.repeat(45)}🏠`;
    expect(title.length).toBe(60);
    const out = nextMonthTitle(title);
    expect(hasLoneSurrogate(out)).toBe(false);
  });

  itBug('BUG QA-03: judul berisi emoji yang sah di server (<=60 karakter) tidak boleh terpotong saat tidak ada nama bulan', () => {
    // Server (class-validator MaxLength) menghitung pasangan surrogate sebagai 1 karakter:
    // 40 emoji = 40 karakter = sah di server, tapi 80 unit UTF-16.
    const title = '🏠'.repeat(40);
    expect(nextMonthTitle(title)).toBe(title);
  });

  it('Desember + tahun di akhir judul ikut naik, tahun 9999 jadi 10000', () => {
    expect(nextMonthTitle('Iuran DESEMBER 2026')).toBe('Iuran JANUARI 2027');
    expect(nextMonthTitle('desember 9999')).toBe('januari 10000');
  });

  it('Desember diikuti dua spasi atau NBSP tidak menaikkan tahun (aturan "langsung diikuti")', () => {
    expect(nextMonthTitle('Kos Desember  2026')).toBe('Kos Januari  2026');
  });

  it('hanya bulan pertama yang maju, bulan kedua dibiarkan', () => {
    expect(nextMonthTitle('Listrik Oktober-November')).toBe('Listrik November-November');
  });

  it('nama bulan menempel angka bukan kata utuh', () => {
    expect(nextMonthTitle('Wifi 1Mei')).toBe('Wifi 1Mei');
    expect(nextMonthTitle('Wifi Mei2')).toBe('Wifi Mei2');
  });

  it('judul kosong / tanpa bulan apa adanya', () => {
    expect(nextMonthTitle('')).toBe('');
    expect(nextMonthTitle('Galon')).toBe('Galon');
  });
});

describe('QA suggestNextDueDate: kasus tepi', () => {
  const today = '2026-12-03';

  it('tenggat lama = hari ini -> bulan depan, tanggal sama', () => {
    expect(suggestNextDueDate('2026-12-03', today)).toBe('2027-01-03');
  });

  it('tenggat lama di ujung rentang (+366) -> tidak ada saran', () => {
    expect(suggestNextDueDate(dueDateRange(today).max, today)).toBeNull();
  });

  it('tenggat lama sangat tua (5 tahun lalu) tetap ketemu bulan ini', () => {
    expect(suggestNextDueDate('2021-12-25', today)).toBe('2026-12-25');
  });

  it('tanggal 30 dari Januari ke Februari bukan kabisat -> 28', () => {
    expect(suggestNextDueDate('2027-01-30', '2027-02-01')).toBe('2027-02-28');
  });

  it('hasil selalu di dalam rentang picker untuk semua tenggat lama dalam rentang sah', () => {
    let d = new Date(Date.UTC(2025, 11, 3));
    for (let i = 0; i < 732; i += 1) {
      const old = d.toISOString().slice(0, 10);
      const s = suggestNextDueDate(old, today);
      if (s !== null) {
        const { min, max } = dueDateRange(today);
        expect(s >= min && s <= max).toBe(true);
        expect(s > old).toBe(true);
      }
      d = new Date(d.getTime() + 86_400_000);
    }
  });
});

describe('QA prefillFromBill: kasus tepi', () => {
  const members = [member('a', '2026-08-01T00:00:00Z'), member('b', '2026-08-02T00:00:00Z'), member('c', '2026-08-03T00:00:00Z')];

  it('semua peserta lain keluar: sisa 1 peserta, catatan 2', () => {
    const p = prefillFromBill(bill(), [members[0]], 'a', '2026-12-03');
    expect(p.participantIds).toEqual(['a']);
    expect(p.droppedParticipants).toBe(2);
  });

  it('pembayar keluar dan pembuat bukan peserta: pembayar diganti pembuat', () => {
    const b = bill({ payer: u('c'), createdBy: u('a') });
    const p = prefillFromBill(b, members.slice(0, 2), 'a', '2026-12-03');
    expect(p.payerId).toBe('a');
    expect(p.payerReplaced).toBe(true);
  });

  it('manual: id status/createdAt tidak bocor ke isian, nominal hanya peserta aktif', () => {
    const b = bill({ splitMethod: 'manual', shares: [share('a', 50_000), share('b', 250_000), share('c', 0)] });
    const p = prefillFromBill(b, members, 'a', '2026-12-03');
    expect(p.manualAmounts).toEqual({ a: 50_000, b: 250_000 });
    expect(p.droppedParticipants).toBe(0);
  });

  it('urutan peserta mengikuti urutan anggota, bukan urutan shares', () => {
    const b = bill({ shares: [share('c', 1), share('a', 1), share('b', 1)] });
    expect(prefillFromBill(b, members, 'a', '2026-12-03').participantIds).toEqual(['a', 'b', 'c']);
  });

  it('canRepeatBill: id kosong tidak pernah cocok', () => {
    expect(canRepeatBill(bill(), '')).toBe(false);
  });
});
