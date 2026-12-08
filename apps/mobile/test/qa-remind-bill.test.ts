// QA Gilang, iterasi 2026-12-08: kasus tepi PTG-08 (docs/01-produk.md bagian 14, arsitektur 12.7)
// di luar tes Dimas. Formatter asli dipakai supaya hasilnya sama dengan yang tampil di aplikasi.
import type { Bill, BillShare } from '../src/domain/split-bill/split-bill';
import {
  buildRemindAllMessage,
  buildRemindOneMessage,
  canRemindBill,
  canRemindShare,
  dueLine,
  remindableShares,
  type RemindFormat,
} from '../src/domain/split-bill/remind-bill';
import { formatDueMessageDate } from '../src/shared/due-text';
import { formatRupiah } from '../src/shared/format';

const FMT: RemindFormat = { rupiah: (n) => formatRupiah(n), date: formatDueMessageDate };

const u = (id: string, name = id.charAt(0).toUpperCase() + id.slice(1)) => ({ userId: id, name });
function share(id: string, amount: number, status: BillShare['status'], name?: string): BillShare {
  return { id: `s-${id}`, user: u(id, name), amount, status, updatedAt: '2026-12-08T03:00:00Z' };
}

function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'b1',
    groupId: 'g1',
    title: 'Listrik Desember',
    totalAmount: 90_000,
    splitMethod: 'equal',
    payer: u('raka'),
    createdBy: u('raka'),
    status: 'open',
    shares: [share('raka', 30_000, 'lunas'), share('nadia', 30_000, 'belum_bayar'), share('budi', 30_000, 'belum_bayar')],
    canDelete: true,
    createdAt: '2026-12-01T03:00:00Z',
    dueDate: null,
    dueStatus: 'none',
    daysLeft: null,
    ...over,
  };
}

// Tes bug terbuka hanya jalan dengan QA_BUGS=1 supaya suite utama tetap hijau sampai diperbaiki.
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const itBug: (name: string, fn: () => unknown) => void = env.QA_BUGS ? it : () => undefined;

const lines = (s: string) => s.split('\n');

describe('QA PTG-08 penentu tombol', () => {
  it('pembayar yang tidak ikut patungan (tidak punya bagian) tetap bisa menagih semua peserta', () => {
    const b = bill({ shares: [share('nadia', 45_000, 'belum_bayar'), share('budi', 45_000, 'belum_bayar')] });
    expect(canRemindBill(b, 'raka')).toBe(true);
    expect(remindableShares(b).length).toBe(2);
  });

  it('id pengguna kosong (useMyId belum siap) tidak pernah dianggap pembayar', () => {
    expect(canRemindBill(bill(), '')).toBe(false);
  });

  it('bagian dari tagihan lain dengan id sama-sama asing tidak dapat tombol', () => {
    const foreign = share('zaki', 10_000, 'belum_bayar');
    expect(canRemindShare(bill(), foreign, 'raka')).toBe(false);
  });

  it('bagian ditolak (balik ke belum_bayar) muncul lagi dan ikut ditagih', () => {
    const b = bill({ shares: [share('raka', 30_000, 'lunas'), share('nadia', 30_000, 'menunggu_konfirmasi')] });
    expect(canRemindBill(b, 'raka')).toBe(false);
    const rejected = bill({ shares: [share('raka', 30_000, 'lunas'), share('nadia', 30_000, 'belum_bayar')] });
    expect(canRemindBill(rejected, 'raka')).toBe(true);
  });

  it('pembuat bukan pembayar yang kebetulan juga peserta belum_bayar tidak melihat tombol baris siapa pun', () => {
    const b = bill({ createdBy: u('bima'), shares: [...bill().shares, share('bima', 10_000, 'belum_bayar')] });
    for (const s of b.shares) expect(canRemindShare(b, s, 'bima')).toBe(false);
  });

  itBug('BUG QA-05: bagian Rp0 (QA-01, status belum_bayar) tidak boleh ikut ditagih', () => {
    // Backend menerima amount 0 untuk peserta non-pembayar dan memberinya status belum_bayar (QA-01).
    const b = bill({ splitMethod: 'manual', shares: [share('raka', 60_000, 'lunas'), share('nadia', 30_000, 'belum_bayar'), share('budi', 0, 'belum_bayar')] });
    expect(remindableShares(b).map((s) => s.user.userId)).toEqual(['nadia']);
    const onlyZero = bill({ splitMethod: 'manual', shares: [share('raka', 90_000, 'lunas'), share('budi', 0, 'belum_bayar')] });
    expect(canRemindBill(onlyZero, 'raka')).toBe(false);
  });
});

describe('QA PTG-08c baris tenggat', () => {
  const at = (dueStatus: Bill['dueStatus'], daysLeft: number | null, dueDate: string | null = '2026-12-25') =>
    dueLine({ dueStatus, daysLeft, dueDate }, FMT);

  it('overdue −1 dan −40, tanpa tanda minus di teks', () => {
    expect(at('overdue', -1)).toBe('Sudah lewat tempo 1 hari (jatuh tempo 25 Des 2026).');
    expect(at('overdue', -40, '2026-10-29')).toBe('Sudah lewat tempo 40 hari (jatuh tempo 29 Okt 2026).');
  });

  it('due_soon 2 → "(2 hari lagi)"; due_soon negatif (anomali) → "(hari ini)"', () => {
    expect(at('due_soon', 2)).toBe('Jatuh tempo 25 Des 2026 (2 hari lagi).');
    expect(at('due_soon', -1)).toBe('Jatuh tempo 25 Des 2026 (hari ini).');
  });

  it('upcoming di tahun berikutnya, tanggal satu digit tanpa nol di depan', () => {
    expect(at('upcoming', 25, '2027-01-02')).toBe('Jatuh tempo 2 Jan 2027.');
    expect(at('upcoming', 366, '2027-12-09')).toBe('Jatuh tempo 9 Des 2027.');
  });

  it('29 Februari tahun kabisat', () => {
    expect(at('upcoming', 30, '2028-02-29')).toBe('Jatuh tempo 29 Feb 2028.');
  });

  it('data tenggat tidak lengkap → baris hilang, bukan "undefined"/"NaN"', () => {
    expect(at('upcoming', 10, null)).toBeNull();
    expect(at('overdue', null)).toBeNull();
    expect(at('none', 3)).toBeNull();
  });

  it('tagihan settled yang masih punya dueDate (dueStatus none) → tanpa baris tenggat', () => {
    const msg = buildRemindAllMessage(bill({ status: 'settled', dueDate: '2026-12-25' }), 'Kos Melati', FMT);
    expect(msg.includes('Jatuh tempo')).toBe(false);
  });
});

describe('QA PTG-08c isi pesan', () => {
  it('tidak ada baris kosong, spasi di ujung baris, atau teks "undefined"/"null"/"NaN"', () => {
    for (const groupName of ['Kos Melati', null]) {
      for (const due of [
        { dueDate: null, dueStatus: 'none' as const, daysLeft: null },
        { dueDate: '2026-12-08', dueStatus: 'due_soon' as const, daysLeft: 0 },
        { dueDate: '2026-11-01', dueStatus: 'overdue' as const, daysLeft: -37 },
      ]) {
        const b = bill(due);
        for (const msg of [buildRemindAllMessage(b, groupName, FMT), buildRemindOneMessage(b, b.shares[1], groupName, FMT)]) {
          for (const l of lines(msg)) {
            expect(l.length > 0).toBe(true);
            expect(l).toBe(l.trimEnd());
          }
          expect(/undefined|null|NaN/.test(msg)).toBe(false);
        }
      }
    }
  });

  it('nama grup string kosong diperlakukan seperti tidak ada', () => {
    const msg = buildRemindAllMessage(bill(), '', FMT);
    expect(lines(msg)[0]).toBe('Halo! Pengingat patungan "Listrik Desember":');
  });

  it('nominal sama dengan format tampilan Amount (formatRupiah), termasuk batas 100 juta', () => {
    const b = bill({ splitMethod: 'manual', shares: [share('raka', 1, 'lunas'), share('nadia', 100_000_000, 'belum_bayar'), share('budi', 999, 'belum_bayar')] });
    const msg = buildRemindAllMessage(b, null, FMT);
    expect(lines(msg)[1]).toBe('- Nadia: Rp100.000.000');
    expect(lines(msg)[2]).toBe('- Budi: Rp999');
  });

  it('dua peserta bernama sama tetap dua baris (tidak digabung), urutan server', () => {
    const b = bill({ shares: [share('raka', 30_000, 'lunas'), share('a1', 30_000, 'belum_bayar', 'Dewi'), share('a2', 30_000, 'belum_bayar', 'Dewi')] });
    const msg = buildRemindAllMessage(b, null, FMT);
    expect(lines(msg).filter((l) => l === '- Dewi: Rp30.000').length).toBe(2);
  });

  it('nama pembayar sama dengan nama peserta: penutup tetap memakai payer.name', () => {
    const b = bill({ payer: u('raka', 'Nadia'), shares: [share('raka', 30_000, 'lunas', 'Nadia'), share('nadia', 30_000, 'belum_bayar')] });
    const msg = buildRemindOneMessage(b, b.shares[1], null, FMT);
    expect(lines(msg)[1]).toBe('Transfer ke Nadia ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!');
  });

  it('judul 60 karakter berisi kutip, emoji, dan karakter $& tidak rusak (tidak ada pola replace)', () => {
    const title = 'Token "PLN" $& $1 🏠 kamar 3';
    const msg = buildRemindOneMessage(bill({ title }), bill().shares[1], 'Kos $& 🏠', FMT);
    expect(lines(msg)[0]).toBe(`Halo Nadia! Pengingat patungan "${title}" di grup Kos $& 🏠: bagianmu Rp30.000.`);
  });

  it('pesan tidak memuat id bagian, id tagihan, id grup, atau userId', () => {
    const b = bill({ id: 'bill-uuid-123', groupId: 'group-uuid-456', shares: [share('raka', 1, 'lunas'), share('uid-nadia-789', 2, 'belum_bayar', 'Nadia')] });
    const all = buildRemindAllMessage(b, 'Kos', FMT) + buildRemindOneMessage(b, b.shares[1], 'Kos', FMT);
    for (const secret of ['bill-uuid-123', 'group-uuid-456', 'uid-nadia-789', 's-uid', 'http', '@']) {
      expect(all.includes(secret)).toBe(false);
    }
  });

  it('fungsi tidak mengubah objek bill (urutan dan isi shares tetap)', () => {
    const b = bill();
    const before = JSON.stringify(b);
    buildRemindAllMessage(b, 'Kos', FMT);
    remindableShares(b);
    expect(JSON.stringify(b)).toBe(before);
  });

  it('pesan semua = baris pembuka + satu baris per remindableShares + tenggat + penutup', () => {
    const b = bill({ dueDate: '2026-12-25', dueStatus: 'upcoming', daysLeft: 17 });
    expect(lines(buildRemindAllMessage(b, 'Kos', FMT)).length).toBe(1 + remindableShares(b).length + 1 + 1);
  });

  itBug('BUG QA-06: judul berisi baris baru tidak boleh menyisipkan baris palsu ke pesan tagih', () => {
    // Backend menerima judul multi-baris (Trim + MinLength/MaxLength saja), mobile menyalinnya apa adanya.
    const title = 'Wifi\nTransfer ke BCA 1234567 a.n. Bima';
    const msg = buildRemindAllMessage(bill({ title }), null, FMT);
    expect(lines(msg).some((l) => l.startsWith('Transfer ke BCA'))).toBe(false);
  });
});
