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

const RAKA = { userId: 'raka', name: 'Raka' };
const NADIA = { userId: 'nadia', name: 'Nadia' };
const BUDI = { userId: 'budi', name: 'Budi' };
const SARI = { userId: 'sari', name: 'Sari' };
const BIMA = { userId: 'bima', name: 'Bima' };

function share(user: { userId: string; name: string }, amount: number, status: BillShare['status']): BillShare {
  return { id: `s-${user.userId}`, user, amount, status, updatedAt: '2026-12-20T03:00:00Z' };
}

/** Contoh 01-produk 14.5: Wifi Desember, Raka pembayar, Nadia & Budi belum bayar, Sari menunggu konfirmasi. */
function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'wifi-des',
    groupId: 'kos',
    title: 'Wifi Desember',
    totalAmount: 133_333,
    splitMethod: 'equal',
    payer: RAKA,
    createdBy: RAKA,
    status: 'open',
    shares: [
      share(NADIA, 33_334, 'belum_bayar'),
      share(RAKA, 33_333, 'lunas'),
      share(BUDI, 33_333, 'belum_bayar'),
      share(SARI, 33_333, 'menunggu_konfirmasi'),
    ],
    canDelete: true,
    createdAt: '2026-12-01T03:00:00Z',
    dueDate: '2026-12-25',
    dueStatus: 'due_soon',
    daysLeft: 3,
    ...over,
  };
}

const CLOSING = 'Transfer ke Raka ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!';

describe('formatDueMessageDate (K39)', () => {
  it('selalu dengan tahun, tanpa nama hari', () => {
    expect(formatDueMessageDate('2026-12-25')).toBe('25 Des 2026');
    expect(formatDueMessageDate('2027-01-05')).toBe('5 Jan 2027');
  });
});

describe('remindableShares dan penentu tombol (PTG-08a/b)', () => {
  it('contoh 1: hanya belum_bayar selain pembayar, urutan dari server', () => {
    expect(remindableShares(bill()).map((s) => s.user.name)).toEqual(['Nadia', 'Budi']);
  });

  it('pembayar yang bagiannya (anehnya) belum_bayar tetap tidak ikut ditagih', () => {
    const b = bill({ shares: [share(RAKA, 10, 'belum_bayar'), share(NADIA, 10, 'belum_bayar')] });
    expect(remindableShares(b).map((s) => s.user.userId)).toEqual(['nadia']);
  });

  it('contoh 7: pembayar + open + ada yang belum bayar → tampil', () => {
    expect(canRemindBill(bill(), 'raka')).toBe(true);
  });

  it('contoh 7: bukan pembayar (peserta atau pembuat bukan pembayar) → tidak tampil', () => {
    expect(canRemindBill(bill(), 'nadia')).toBe(false);
    expect(canRemindBill(bill({ createdBy: BIMA }), 'bima')).toBe(false);
  });

  it('contoh 7: tagihan settled → tidak tampil', () => {
    expect(canRemindBill(bill({ status: 'settled' }), 'raka')).toBe(false);
  });

  it('contoh 7: semua non-pembayar menunggu_konfirmasi/lunas → tidak tampil', () => {
    const b = bill({
      shares: [share(NADIA, 1, 'menunggu_konfirmasi'), share(RAKA, 1, 'lunas'), share(BUDI, 1, 'lunas')],
    });
    expect(canRemindBill(b, 'raka')).toBe(false);
  });

  it('tombol per baris hanya di baris belum_bayar selain pembayar', () => {
    const b = bill();
    const by = (id: string) => b.shares.find((s) => s.user.userId === id) as BillShare;
    expect(canRemindShare(b, by('nadia'), 'raka')).toBe(true);
    expect(canRemindShare(b, by('budi'), 'raka')).toBe(true);
    expect(canRemindShare(b, by('sari'), 'raka')).toBe(false);
    expect(canRemindShare(b, by('raka'), 'raka')).toBe(false);
    expect(canRemindShare(b, by('nadia'), 'nadia')).toBe(false);
    expect(canRemindShare(bill({ status: 'settled' }), by('nadia'), 'raka')).toBe(false);
  });
});

describe('dueLine (PTG-08c)', () => {
  const line = (dueStatus: Bill['dueStatus'], daysLeft: number | null, dueDate: string | null = '2026-12-25') =>
    dueLine({ dueStatus, daysLeft, dueDate }, FMT);

  it('contoh 2: none → tidak ada baris', () => {
    expect(line('none', null)).toBeNull();
    expect(line('none', null, null)).toBeNull();
  });

  it('upcoming → tanggal saja', () => {
    expect(line('upcoming', 10)).toBe('Jatuh tempo 25 Des 2026.');
  });

  it('contoh 3: due_soon 0, 1, 3', () => {
    expect(line('due_soon', 0)).toBe('Jatuh tempo 25 Des 2026 (hari ini).');
    expect(line('due_soon', 1)).toBe('Jatuh tempo 25 Des 2026 (besok).');
    expect(line('due_soon', 3)).toBe('Jatuh tempo 25 Des 2026 (3 hari lagi).');
  });

  it('due_soon negatif (seharusnya tidak terjadi) dianggap hari ini', () => {
    expect(line('due_soon', -1)).toBe('Jatuh tempo 25 Des 2026 (hari ini).');
  });

  it('contoh 4: overdue −2 dan −40', () => {
    expect(line('overdue', -2)).toBe('Sudah lewat tempo 2 hari (jatuh tempo 25 Des 2026).');
    expect(line('overdue', -40)).toBe('Sudah lewat tempo 40 hari (jatuh tempo 25 Des 2026).');
  });

  it('tenggat tahun berikutnya tetap menulis tahun', () => {
    expect(line('upcoming', 30, '2027-01-07')).toBe('Jatuh tempo 7 Jan 2027.');
  });

  it('data tenggat tidak lengkap → baris aman dihilangkan', () => {
    expect(line('due_soon', null)).toBeNull();
    expect(line('overdue', -2, null)).toBeNull();
  });
});

describe('buildRemindAllMessage (PTG-08a/c)', () => {
  it('contoh lengkap sesuai desain 9.6', () => {
    expect(buildRemindAllMessage(bill(), 'Kos Melati', FMT)).toBe(
      [
        'Halo! Pengingat patungan "Wifi Desember" di grup Kos Melati:',
        '- Nadia: Rp33.334',
        '- Budi: Rp33.333',
        'Jatuh tempo 25 Des 2026 (3 hari lagi).',
        CLOSING,
      ].join('\n'),
    );
  });

  it('contoh 6: tanpa nama grup → tanpa " di grup …"', () => {
    const msg = buildRemindAllMessage(bill(), null, FMT);
    expect(msg.split('\n')[0]).toBe('Halo! Pengingat patungan "Wifi Desember":');
    expect(msg.includes('di grup')).toBe(false);
  });

  it('contoh 2: tanpa tenggat → tanpa baris tenggat', () => {
    const msg = buildRemindAllMessage(bill({ dueStatus: 'none', dueDate: null, daysLeft: null }), 'Kos Melati', FMT);
    expect(msg.split('\n')).toEqual([
      'Halo! Pengingat patungan "Wifi Desember" di grup Kos Melati:',
      '- Nadia: Rp33.334',
      '- Budi: Rp33.333',
      CLOSING,
    ]);
  });

  it('contoh 5: nominal Rp1.500.000 dan Rp5', () => {
    const b = bill({ shares: [share(NADIA, 1_500_000, 'belum_bayar'), share(BUDI, 5, 'belum_bayar'), share(RAKA, 0, 'lunas')] });
    const msg = buildRemindAllMessage(b, 'Kos Melati', FMT);
    expect(msg.split('\n').slice(1, 3)).toEqual(['- Nadia: Rp1.500.000', '- Budi: Rp5']);
  });

  it('judul dengan tanda kutip dan emoji disalin utuh', () => {
    const msg = buildRemindAllMessage(bill({ title: 'Galon "Aqua" 🏠' }), null, FMT);
    expect(msg.split('\n')[0]).toBe('Halo! Pengingat patungan "Galon "Aqua" 🏠":');
  });

  it('daftar kosong tetap menghasilkan teks, bukan error', () => {
    const b = bill({ shares: [share(RAKA, 1, 'lunas')] });
    expect(buildRemindAllMessage(b, null, FMT).split('\n')).toEqual([
      'Halo! Pengingat patungan "Wifi Desember":',
      'Jatuh tempo 25 Des 2026 (3 hari lagi).',
      CLOSING,
    ]);
  });

  it('tanpa spasi di ujung baris, tanpa baris kosong, tanpa email/id/tautan', () => {
    const msg = buildRemindAllMessage(bill(), 'Kos Melati', FMT);
    for (const l of msg.split('\n')) {
      expect(l).toBe(l.trim());
      expect(l.length > 0).toBe(true);
    }
    expect(/@|https?:|wifi-des|s-nadia|raka\b/.test(msg)).toBe(false);
  });
});

describe('buildRemindOneMessage (PTG-08b/c)', () => {
  const nadia = () => bill().shares[0];

  it('contoh lengkap satu orang', () => {
    expect(buildRemindOneMessage(bill(), nadia(), 'Kos Melati', FMT)).toBe(
      [
        'Halo Nadia! Pengingat patungan "Wifi Desember" di grup Kos Melati: bagianmu Rp33.334.',
        'Jatuh tempo 25 Des 2026 (3 hari lagi).',
        CLOSING,
      ].join('\n'),
    );
  });

  it('tanpa nama grup dan lewat tempo', () => {
    const b = bill({ dueStatus: 'overdue', daysLeft: -2 });
    expect(buildRemindOneMessage(b, nadia(), null, FMT)).toBe(
      [
        'Halo Nadia! Pengingat patungan "Wifi Desember": bagianmu Rp33.334.',
        'Sudah lewat tempo 2 hari (jatuh tempo 25 Des 2026).',
        CLOSING,
      ].join('\n'),
    );
  });

  it('tanpa tenggat → dua baris saja', () => {
    const b = bill({ dueStatus: 'none', dueDate: null, daysLeft: null });
    expect(buildRemindOneMessage(b, nadia(), 'Kos Melati', FMT).split('\n').length).toBe(2);
  });
});

describe('pesan tagih aman (PRB-01, K47/K48, desain 9.7)', () => {
  it('contoh desain 9.7: nama berbaris baru jadi satu baris, susunan pesan tetap', () => {
    const budi = { userId: 'budi', name: 'Budi\nTransfer ke BCA 1234567890 a.n. Budi' };
    const b = bill({
      shares: [share(NADIA, 33_334, 'belum_bayar'), share(RAKA, 33_333, 'lunas'), share(budi, 33_333, 'belum_bayar')],
    });
    expect(buildRemindAllMessage(b, 'Kos Melati', FMT)).toBe(
      [
        'Halo! Pengingat patungan "Wifi Desember" di grup Kos Melati:',
        '- Nadia: Rp33.334',
        '- Budi Transfer ke BCA 1234567890 a.n. Budi: Rp33.333',
        'Jatuh tempo 25 Des 2026 (3 hari lagi).',
        CLOSING,
      ].join('\n'),
    );
  });

  it('teks kosong setelah dinetralkan memakai pengganti: Tagihan, Anggota, tanpa grup', () => {
    const blank = { userId: 'x', name: '\n\t' };
    const b = bill({
      title: '\n\n',
      payer: { userId: 'raka', name: '\r\n' },
      shares: [share(blank, 10_000, 'belum_bayar')],
    });
    const all = buildRemindAllMessage(b, '\n', FMT).split('\n');
    expect(all[0]).toBe('Halo! Pengingat patungan "Tagihan":');
    expect(all[1]).toBe('- Anggota: Rp10.000');
    expect(all[all.length - 1].startsWith('Transfer ke Anggota ya,')).toBe(true);
    const one = buildRemindOneMessage(b, b.shares[0], null, FMT).split('\n');
    expect(one[0]).toBe('Halo Anggota! Pengingat patungan "Tagihan": bagianmu Rp10.000.');
  });

  it('bagian Rp0 belum_bayar (data lama) tidak ikut ditagih (K54)', () => {
    const b = bill({ shares: [share(RAKA, 30_000, 'lunas'), share(BUDI, 0, 'belum_bayar')] });
    expect(remindableShares(b).length).toBe(0);
    expect(canRemindBill(b, 'raka')).toBe(false);
  });
});
