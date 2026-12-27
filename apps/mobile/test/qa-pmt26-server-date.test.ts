import { QueryClient, QueryObserver } from '@tanstack/query-core';

import type { HomeSummary } from '../src/domain/home/home';
import { AppError, NETWORK_ERROR_CODE } from '../src/domain/shared/errors';
import { resolveCurrentMonth, resolveToday } from '../src/domain/wallet/wallet';
import { queryKeys } from '../src/presentation/shared/query-keys';
import { useFollowCurrentMonth } from '../src/presentation/wallet/use-follow-current-month';

/**
 * QA (Gilang, 28 Des 2026) PMT-26: perilaku di luar fungsi murni.
 * 1. `useFollowCurrentMonth` (K92 + asumsi Dimas no. 2) dijalankan di atas pengganti React kecil.
 * 2. Jalur data layar D1/D2/D4: `useServerMonth` (query `home` + `select: d => d.date`) diteruskan apa adanya
 *    ke `resolveToday`/`resolveCurrentMonth`. Diuji di query-core asli.
 */

type Slot = { value: unknown };
type Harness = { slots: Slot[]; i: number; effects: (() => void)[]; dirty: boolean };

jest.mock('react', () => {
  const h: Harness = { slots: [], i: 0, effects: [], dirty: false };
  const sameDeps = (a: unknown[] | undefined, b: unknown[]) => !!a && a.length === b.length && a.every((v, k) => Object.is(v, b[k]));
  return {
    __harness: h,
    useState: (init: unknown) => {
      const i = h.i++;
      if (!h.slots[i]) h.slots[i] = { value: typeof init === 'function' ? (init as () => unknown)() : init };
      const slot = h.slots[i];
      const set = (v: unknown) => {
        const next = typeof v === 'function' ? (v as (p: unknown) => unknown)(slot.value) : v;
        if (!Object.is(next, slot.value)) {
          slot.value = next;
          h.dirty = true;
        }
      };
      return [slot.value, set];
    },
    useRef: (init: unknown) => {
      const i = h.i++;
      if (!h.slots[i]) h.slots[i] = { value: { current: init } };
      return h.slots[i].value;
    },
    useEffect: (fn: () => void, deps: unknown[]) => {
      const i = h.i++;
      const prev = h.slots[i]?.value as unknown[] | undefined;
      if (!sameDeps(prev, deps)) {
        h.slots[i] = { value: deps };
        h.effects.push(fn);
      }
    },
  };
});

// eslint-disable-next-line @typescript-eslint/no-require-imports
const harness = (require('react') as { __harness: Harness }).__harness;

/** Satu "render" sampai stabil (efek yang memanggil setState memicu render ulang), seperti React. */
function render<T>(fn: () => T): T {
  for (let n = 0; n < 20; n += 1) {
    harness.i = 0;
    harness.effects = [];
    harness.dirty = false;
    const out = fn();
    harness.effects.forEach((e) => e());
    if (!harness.dirty) return out;
  }
  throw new Error('render tidak stabil');
}

function mount() {
  harness.slots = [];
}

describe('QA PMT-26: useFollowCurrentMonth (D1 dan D4)', () => {
  beforeEach(mount);

  it('jam HP Januari, tanggal server Desember datang belakangan → layar turun ke Desember', () => {
    expect(render(() => useFollowCurrentMonth('2027-01'))[0]).toBe('2027-01');
    expect(render(() => useFollowCurrentMonth('2026-12'))[0]).toBe('2026-12');
  });

  it('sedang melihat bulan lampau lain, bulan berjalan maju → pilihan pengguna tidak diubah (K92)', () => {
    const [, setMonth] = render(() => useFollowCurrentMonth('2026-12'));
    setMonth('2026-10');
    expect(render(() => useFollowCurrentMonth('2026-12'))[0]).toBe('2026-10');
    expect(render(() => useFollowCurrentMonth('2027-01'))[0]).toBe('2026-10');
  });

  it('masih di bulan berjalan saat lewat tengah malam 1 Januari → ikut pindah ke Januari', () => {
    render(() => useFollowCurrentMonth('2026-12'));
    expect(render(() => useFollowCurrentMonth('2027-01'))[0]).toBe('2027-01');
  });

  it('D4 dibuka dari param November, tanggal server Desember datang (jam HP Januari) → tetap November', () => {
    expect(render(() => useFollowCurrentMonth('2027-01', '2026-11'))[0]).toBe('2026-11');
    expect(render(() => useFollowCurrentMonth('2026-12', '2026-11'))[0]).toBe('2026-11');
  });

  it('render ulang tanpa perubahan bulan berjalan tidak mengubah apa pun', () => {
    const [, setMonth] = render(() => useFollowCurrentMonth('2026-12'));
    setMonth('2026-11');
    for (let k = 0; k < 3; k += 1) expect(render(() => useFollowCurrentMonth('2026-12'))[0]).toBe('2026-11');
  });

  it('bulan berjalan bolak-balik (HP Jan → server Des → server Jan) tetap mengikuti', () => {
    render(() => useFollowCurrentMonth('2027-01'));
    expect(render(() => useFollowCurrentMonth('2026-12'))[0]).toBe('2026-12');
    expect(render(() => useFollowCurrentMonth('2027-01'))[0]).toBe('2027-01');
  });
});

describe('QA-PMT26-01: GET tanggal server gagal setelah pernah berhasil (produk PMT-26 contoh wajib no. 4)', () => {
  /** Query sama dengan `useServerMonth` (hooks.ts:80-85), retry dimatikan supaya cepat. */
  function serverDateObserver(answers: (string | null)[]) {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 30_000 } } });
    let call = 0;
    const observer = new QueryObserver(qc, {
      queryKey: queryKeys.home,
      queryFn: (): Promise<HomeSummary> => {
        const answer = answers[Math.min(call, answers.length - 1)];
        call += 1;
        return answer === null
          ? Promise.reject(new AppError(0, NETWORK_ERROR_CODE, 'offline'))
          : Promise.resolve({ date: answer } as HomeSummary);
      },
      select: (d: HomeSummary) => d.date,
    });
    const unsubscribe = observer.subscribe(() => undefined);
    return { observer, unsubscribe };
  }

  const flush = () => new Promise((r) => setTimeout(r, 0));

  it('kontrol: GET pertama gagal tanpa data lama → jam HP (sudah benar)', async () => {
    const { observer, unsubscribe } = serverDateObserver([null]);
    await flush();
    const r = observer.getCurrentResult();
    expect(r.status).toBe('error');
    expect(resolveToday(r.data, '2026-12-28')).toBe('2026-12-28');
    unsubscribe();
  });

  // Bukti bug terbuka (sedang). Layar meneruskan `serverDate.data` apa adanya, padahal query-core tetap
  // menyimpan data lama saat refetch gagal. Hasilnya tanggal server KEMARIN yang dipakai, bukan jam HP.
  // Setelah diperbaiki (mis. pemilih murni yang mengabaikan data saat `isError`), ubah tes ini ke perilaku baru.
  it('bukti: data 27 Des, lewat tengah malam refetch gagal → layar memakai 27 Des, bukan jam HP 28 Des', async () => {
    const { observer, unsubscribe } = serverDateObserver(['2026-12-27', null]);
    await flush();
    expect(observer.getCurrentResult().data).toBe('2026-12-27');
    await observer.refetch();
    const r = observer.getCurrentResult();
    expect(r.status).toBe('error');
    expect(r.isError).toBe(true);
    // Yang dipakai D1 (label Hari ini/Kemarin) dan D2 (nilai awal + batas tanggal):
    expect(resolveToday(r.data, '2026-12-28')).toBe('2026-12-27');
    unsubscribe();
  });

  it('bukti: lewat tahun, data 31 Des lalu refetch gagal → D1/D4 masih Desember padahal HP Januari', async () => {
    const { observer, unsubscribe } = serverDateObserver(['2026-12-31', null]);
    await flush();
    await observer.refetch();
    const r = observer.getCurrentResult();
    expect(r.isError).toBe(true);
    expect(resolveCurrentMonth(r.data, '2027-01')).toBe('2026-12');
    unsubscribe();
  });
});
