// QA Gilang, iterasi 2026-12-16 (paket "Pesan tagih aman"): kasus tepi PRB-01/02/03 di luar tes Dimas.
import { profileSchema, registerSchema } from '../src/presentation/auth/forms';
import { SINGLE_LINE_MESSAGE } from '../src/presentation/shared/single-line';
import { hasControlChars, safeText } from '../src/domain/shared/text';
import { buildRemindAllMessage, buildRemindOneMessage, canRemindBill, remindableShares } from '../src/domain/split-bill/remind-bill';
import { prefillFromBill } from '../src/domain/split-bill/repeat-bill';
import type { Bill, BillShare, GroupMember } from '../src/domain/split-bill/split-bill';

const ch = (code: number) => String.fromCodePoint(code);
const FMT = { rupiah: (n: number) => `Rp${n}`, date: (d: string) => d };

const RAKA = { userId: 'raka', name: 'Raka' };
const BUDI = { userId: 'budi', name: 'Budi' };
const NADIA = { userId: 'nadia', name: 'Nadia' };

function share(user: { userId: string; name: string }, amount: number, status: BillShare['status'] = 'belum_bayar'): BillShare {
  return { id: `s-${user.userId}`, user, amount, status, updatedAt: '2026-12-16T03:00:00Z' };
}

function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'b1',
    groupId: 'g1',
    title: 'Wifi Desember',
    totalAmount: 30_000,
    splitMethod: 'manual',
    payer: RAKA,
    createdBy: RAKA,
    status: 'open',
    shares: [share(RAKA, 10_000, 'lunas'), share(NADIA, 20_000), share(BUDI, 0, 'lunas')],
    canDelete: true,
    createdAt: '2026-12-16T03:00:00Z',
    dueDate: null,
    dueStatus: 'none',
    daysLeft: null,
    ...over,
  };
}

const MEMBERS: GroupMember[] = [RAKA, NADIA, BUDI].map((u, i) => ({ ...u, campus: null, joinedAt: `2026-08-0${i + 1}T00:00:00Z` }));

describe('QA PRB-01: struktur pesan tidak bisa ditambah baris oleh data', () => {
  // Semua karakter terlarang + beberapa karakter biasa; data acak tapi deterministik.
  const BAD = [0x0a, 0x0d, 0x09, 0x0b, 0x0c, 0x00, 0x1f, 0x7f, 0x85, 0x9f, 0x200e, 0x200f, 0x2028, 0x2029, 0x202a, 0x202e, 0x2066, 0x2069];
  let seed = 42;
  const rnd = (n: number) => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed % n;
  };
  const randomText = () => {
    let s = '';
    const len = rnd(20);
    for (let i = 0; i < len; i++) s += rnd(3) === 0 ? ch(BAD[rnd(BAD.length)]) : 'aZ "🏠'[rnd(6)];
    return s;
  };

  it('200 data acak: pesan semua = 1 + N + 1 baris, pesan satu orang = 2 baris, tanpa karakter terlarang', () => {
    for (let i = 0; i < 200; i++) {
      const payer = { userId: 'p', name: randomText() };
      const others = [0, 1, 2].map((k) => ({ userId: `u${k}`, name: randomText() }));
      const b = bill({
        title: randomText(),
        payer,
        shares: [share(payer, 1000, 'lunas'), ...others.map((u) => share(u, 1000))],
      });
      const group = rnd(2) ? randomText() : null;
      const all = buildRemindAllMessage(b, group, FMT);
      expect(all.split('\n')).toHaveLength(1 + 3 + 1);
      for (const line of all.split('\n')) expect(hasControlChars(line)).toBe(false);
      const one = buildRemindOneMessage(b, b.shares[1], group, FMT);
      expect(one.split('\n')).toHaveLength(2);
      for (const line of one.split('\n')) expect(hasControlChars(line)).toBe(false);
    }
  });

  it('nama grup berisi CRLF + U+202E tidak menyisipkan baris dan tidak menyisakan pembalik arah', () => {
    const msg = buildRemindOneMessage(bill(), share(NADIA, 20_000), `Kos\r\n${ch(0x202e)}Mawar`, FMT);
    expect(msg.split('\n')[0]).toBe('Halo Nadia! Pengingat patungan "Wifi Desember" di grup Kos Mawar: bagianmu Rp20000.');
  });

  it('nama pembayar kosong setelah dinetralkan → "Transfer ke Anggota"', () => {
    const payer = { userId: 'raka', name: `${ch(0x200f)}\n` };
    const msg = buildRemindAllMessage(bill({ payer, shares: [share(payer, 10_000, 'lunas'), share(NADIA, 20_000)] }), null, FMT);
    expect(msg).toContain('Transfer ke Anggota ya');
  });

  it('emoji bendera dan hati U+FE0F di judul tetap utuh', () => {
    const title = `Wifi ${ch(0x1f1ee)}${ch(0x1f1e9)} ${ch(0x2764)}${ch(0xfe0f)}`;
    expect(safeText(title)).toBe(title);
    expect(buildRemindAllMessage(bill({ title }), null, FMT)).toContain(`"${title}"`);
  });
});

describe('QA PRB-03: bagian Rp0 di mobile', () => {
  it('contoh produk 2: pesan semua hanya berisi Nadia (Budi Rp0 lunas)', () => {
    const msg = buildRemindAllMessage(bill(), null, FMT);
    expect(msg).toContain('- Nadia: Rp20000');
    expect(msg).not.toContain('Budi');
  });

  it('data lama belum dimigrasi: Rp0 belum_bayar dan menunggu_konfirmasi tidak ikut ditagih', () => {
    const b = bill({ shares: [share(RAKA, 30_000, 'lunas'), share(BUDI, 0), share(NADIA, 0, 'menunggu_konfirmasi')] });
    expect(remindableShares(b)).toEqual([]);
    expect(canRemindBill(b, 'raka')).toBe(false);
  });
});

describe('QA PRB-02: Zod form nama (A2/A3)', () => {
  const firstError = (r: { success: boolean; error?: { issues: { message: string }[] } }) => r.error?.issues[0]?.message;

  const cases: [string, string][] = [
    ['U+0085 di depan (tidak dibuang trim)', `${ch(0x85)}Raka`],
    ['U+200F di belakang', `Nadia${ch(0x200f)}`],
    ['CRLF di tengah', 'Budi\r\nSantoso'],
    ['tab', 'Budi\tSantoso'],
  ];
  for (const [label, name] of cases) {
    it(`nama ${label} ditolak dengan pesan PRB-02`, () => {
      const r = registerSchema.safeParse({ name, email: 'a@kampus.ac.id', password: 'rahasia123' });
      expect(r.success).toBe(false);
      expect(firstError(r)).toBe(SINGLE_LINE_MESSAGE);
      const p = profileSchema.safeParse({ name, campus: '' });
      expect(p.success).toBe(false);
    });
  }

  it('baris baru di ujung dibuang trim, nilai yang dikirim bersih', () => {
    const p = profileSchema.safeParse({ name: 'Kos Melati\n', campus: '' });
    expect(p.success).toBe(true);
    expect(p.data?.name).toBe('Kos Melati');
  });

  it('emoji keluarga ZWJ tetap lolos', () => {
    const family = `${ch(0x1f468)}${ch(0x200d)}${ch(0x1f469)}${ch(0x200d)}${ch(0x1f467)}`;
    expect(profileSchema.safeParse({ name: `Raka ${family}`, campus: '' }).success).toBe(true);
  });
});

describe('QA PRB-02: perapian data lama di P5 salinan (desain 14.1)', () => {
  it('judul lama berisi baris baru: dirapikan dan ditandai titleCleaned', () => {
    const p = prefillFromBill(bill({ title: 'Wifi\nDesember' }), MEMBERS, 'raka', '2026-12-17');
    expect(p.title).toBe('Wifi Januari');
    expect(p.titleCleaned).toBe(true);
  });

  // BUG QA-07: desain 14.1 "Berisi karakter terlarang? tidak → isi kolom apa adanya".
  // Judul sah dengan dua spasi berturut-turut (lolos backend & Zod) ikut diubah dan diberi helper
  // "Baris baru dan karakter tersembunyi dari judul lama sudah dibuang", padahal tidak ada karakter itu.
  // `it.failing`: hijau selama bug masih ada; setelah diperbaiki Jest menandainya merah → ganti jadi `it`.
  it.failing('BUG QA-07: judul tanpa karakter terlarang tapi berspasi ganda tidak dianggap "dirapikan"', () => {
    const title = 'Wifi  Kos Melati';
    expect(hasControlChars(title)).toBe(false);
    const p = prefillFromBill(bill({ title }), MEMBERS, 'raka', '2026-12-17');
    expect(p.titleCleaned).toBe(false);
    expect(p.title).toBe(title);
  });

  // Bukti akar masalah yang sama di A3 Profil: profile-screen.tsx memakai `safeText(name) !== name`
  // sebagai tanda "nama lama berisi karakter terlarang".
  it('akar QA-07: safeText mengubah teks sah berspasi ganda, jadi tidak bisa dipakai sebagai detektor', () => {
    expect(hasControlChars('Budi  Santoso')).toBe(false);
    expect(safeText('Budi  Santoso')).not.toBe('Budi  Santoso');
  });
});
