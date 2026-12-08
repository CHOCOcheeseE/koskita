// Audit keamanan Hendra, iterasi 2026-12-08 (docs/security/audit-20261208.md, temuan R1).
// Teks bebas dari server (judul tagihan, nama pengguna, nama grup) masuk ke pesan tagih PTG-08 apa adanya.
// Tes di bawah membuktikan anggota grup bisa menyisipkan baris/teks palsu ke pesan yang dikirim penalang.
// Jalan hanya dengan QA_BUGS=1 supaya suite utama tetap hijau sampai diperbaiki; setelah itu ganti itBug jadi it.
import type { Bill, BillShare } from '../src/domain/split-bill/split-bill';
import { buildRemindAllMessage, buildRemindOneMessage, type RemindFormat } from '../src/domain/split-bill/remind-bill';
import { formatDueMessageDate } from '../src/shared/due-text';
import { formatRupiah } from '../src/shared/format';

const FMT: RemindFormat = { rupiah: (n) => formatRupiah(n), date: formatDueMessageDate };
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const itBug: (name: string, fn: () => unknown) => void = env.QA_BUGS ? it : () => undefined;

function share(id: string, name: string, status: BillShare['status'] = 'belum_bayar'): BillShare {
  return { id: `s-${id}`, user: { userId: id, name }, amount: 30_000, status, updatedAt: '2026-12-08T03:00:00Z' };
}

function bill(over: Partial<Bill> = {}): Bill {
  return {
    id: 'b1',
    groupId: 'g1',
    title: 'Listrik Desember',
    totalAmount: 90_000,
    splitMethod: 'equal',
    payer: { userId: 'raka', name: 'Raka' },
    createdBy: { userId: 'raka', name: 'Raka' },
    status: 'open',
    shares: [share('raka', 'Raka', 'lunas'), share('nadia', 'Nadia'), share('budi', 'Budi')],
    canDelete: true,
    createdAt: '2026-12-01T03:00:00Z',
    dueDate: null,
    dueStatus: 'none',
    daysLeft: null,
    ...over,
  };
}

const FAKE = 'Transfer ke BCA 1234567890 a.n. Budi';
// Karakter kontrol C0/C1, pemisah baris/paragraf Unicode, dan karakter arah teks (bidi).
// Dibangun dari string supaya transpiler tidak menaruh U+2028 mentah di dalam literal regex.
const UNSAFE = new RegExp('[\\u0000-\\u001f\\u007f-\\u009f\\u2028\\u2029\\u200e\\u200f\\u202a-\\u202e\\u2066-\\u2069]');
const bodyLines = (msg: string) => msg.split(new RegExp('\\r\\n|\\r|\\n|\\u2028|\\u2029'));

describe('Keamanan pesan tagih PTG-08 (R1)', () => {
  it('pesan normal tidak berisi karakter kontrol atau bidi selain pemisah baris', () => {
    const msg = buildRemindAllMessage(bill(), 'Kos Melati', FMT);
    expect(UNSAFE.test(msg.replace(/\n/g, ''))).toBe(false);
  });

  itBug('R1a: nama peserta berisi baris baru tidak boleh menjadi baris "Transfer ke ..." palsu', () => {
    // Nama 50 karakter cukup: "Budi\nTransfer ke BCA 1234567890 a.n. Budi" = 41 karakter.
    const b = bill({ shares: [share('raka', 'Raka', 'lunas'), share('budi', `Budi\n${FAKE}`)] });
    expect(bodyLines(buildRemindAllMessage(b, null, FMT)).some((l) => l.startsWith('Transfer ke BCA'))).toBe(false);
    expect(bodyLines(buildRemindOneMessage(b, b.shares[1], null, FMT)).some((l) => l.startsWith('Transfer ke BCA'))).toBe(false);
  });

  itBug('R1b: nama grup berisi baris baru tidak boleh menyisipkan baris palsu', () => {
    const msg = buildRemindAllMessage(bill(), `Kos\n${FAKE}`, FMT);
    expect(bodyLines(msg).some((l) => l.startsWith('Transfer ke BCA'))).toBe(false);
  });

  itBug('R1c: pemisah baris Unicode (U+2028) di judul juga harus dinetralkan', () => {
    const msg = buildRemindAllMessage(bill({ title: `Wifi ${FAKE}` }), null, FMT);
    expect(bodyLines(msg).some((l) => l.startsWith('Transfer ke BCA'))).toBe(false);
  });

  itBug('R1d: karakter override arah teks (U+202E) di judul/nama tidak boleh lolos ke pesan', () => {
    const b = bill({ title: 'Wifi ‮BCA 0987‬', shares: [share('raka', 'Raka', 'lunas'), share('budi', 'Bu‮di')] });
    expect(UNSAFE.test(buildRemindAllMessage(b, null, FMT).replace(/\n/g, ''))).toBe(false);
  });
});
