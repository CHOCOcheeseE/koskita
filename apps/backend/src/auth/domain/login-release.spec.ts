import { FixedClock } from '../../common/domain/clock';
import { MemoryDb, MemoryRefreshTokenRepository, MemoryUserRepository } from '../../../test/support/in-memory';
import { InMemoryLoginAttemptStore } from '../data/in-memory-login-attempt.store';
import { AuthUseCases } from './auth.use-cases';
import { releaseAttempt } from './login-attempts';
import { AccessTokenSigner, LoginAttemptStore, PasswordHasher, RefreshTokenFactory, RefreshTokenRepository, UserRepository } from './ports';

// Contoh uji bersama arsitektur 20.7 A dan B (PMT-11, K140-K146, K155).

const L = { maxFailures: 5, windowMs: 900_000 };
const T0 = new Date('2026-12-27T03:00:00.000Z');
const at = (ms: number) => new Date(T0.getTime() + ms);
const SEC = 1000;
const MIN = 60 * SEC;

describe('releaseAttempt (20.7 A)', () => {
  it('1. null -> null', () => {
    expect(releaseAttempt(null, T0, L)).toBeNull();
  });

  it('2. failures 1 -> null', () => {
    expect(releaseAttempt({ firstFailureAt: T0, failures: 1 }, at(SEC), L)).toBeNull();
  });

  it('3. failures 3 -> 2, firstFailureAt sama', () => {
    expect(releaseAttempt({ firstFailureAt: T0, failures: 3 }, at(MIN), L)).toEqual({ firstFailureAt: T0, failures: 2 });
  });

  it('4. terkunci (5) -> 4, tidak terkunci lagi', () => {
    expect(releaseAttempt({ firstFailureAt: T0, failures: 5 }, at(MIN), L)).toEqual({ firstFailureAt: T0, failures: 4 });
  });

  it('5. jendela sudah lewat -> null', () => {
    expect(releaseAttempt({ firstFailureAt: T0, failures: 3 }, at(15 * MIN), L)).toBeNull();
  });

  it('rekaman masukan tidak diubah (murni)', () => {
    const record = { firstFailureAt: T0, failures: 3 };
    releaseAttempt(record, at(MIN), L);
    expect(record).toEqual({ firstFailureAt: T0, failures: 3 });
  });
});

describe('InMemoryLoginAttemptStore.release', () => {
  it('mengembalikan satu jatah, rekaman 1 dihapus, kunci tanpa rekaman diam saja', async () => {
    const store = new InMemoryLoginAttemptStore(L.windowMs, () => T0);
    await store.hit('a@b.id', T0, L);
    await store.hit('a@b.id', T0, L);
    await store.release('a@b.id', T0, L);
    expect(await store.get('a@b.id')).toEqual({ firstFailureAt: T0, failures: 1 });
    await store.release('a@b.id', T0, L);
    expect(await store.get('a@b.id')).toBeNull();
    expect(store.size).toBe(0);
    await expect(store.release('kosong@b.id', T0, L)).resolves.toBeUndefined();
    expect(store.size).toBe(0);
  });

  it('release membuka kunci yang terbentuk dari percobaan error', async () => {
    const store = new InMemoryLoginAttemptStore(L.windowMs, () => T0);
    for (let i = 0; i < 5; i++) await store.hit('a@b.id', T0, L);
    expect(await store.hit('a@b.id', T0, L)).toBe(false);
    await store.release('a@b.id', T0, L);
    expect(await store.hit('a@b.id', T0, L)).toBe(true);
  });
});

const baseHasher: PasswordHasher = {
  hash: async (p) => `hash:${p}`,
  compare: async (p, h) => h === `hash:${p}`,
};
const signer: AccessTokenSigner = {
  sign: async (userId, now) => ({ token: `jwt:${userId}`, expiresAt: new Date(now.getTime() + 900_000) }),
};
let n = 0;
const factory: RefreshTokenFactory = { generate: () => `rel-rt-${++n}`, hash: (t) => `h-${t}` };
const settings = { refreshTokenTtlDays: 30, loginMaxFailures: 5, loginWindowMs: 900_000 };

interface Faults {
  findByEmail: boolean;
  compare: boolean;
  hash: boolean;
  tokens: boolean;
}

function setup(wrapAttempts?: (inner: InMemoryLoginAttemptStore) => LoginAttemptStore) {
  const db = new MemoryDb();
  const clock = new FixedClock(T0);
  const faults: Faults = { findByEmail: false, compare: false, hash: false, tokens: false };
  const store = new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now());
  const innerUsers = new MemoryUserRepository(db);
  const users: UserRepository = {
    create: (input) => innerUsers.create(input),
    findById: (id) => innerUsers.findById(id),
    update: (id, input) => innerUsers.update(id, input),
    findByEmail: async (email) => {
      if (faults.findByEmail) throw new Error('koneksi database putus');
      return innerUsers.findByEmail(email);
    },
  };
  const hasher: PasswordHasher = {
    hash: async (p) => {
      if (faults.hash) throw new Error('bcrypt gagal');
      return baseHasher.hash(p);
    },
    compare: async (p, h) => {
      if (faults.compare) throw new Error('bcrypt gagal');
      return baseHasher.compare(p, h);
    },
  };
  const innerTokens = new MemoryRefreshTokenRepository(db);
  const tokens: RefreshTokenRepository = {
    create: async (input) => {
      if (faults.tokens) throw new Error('gagal simpan token');
      return innerTokens.create(input);
    },
    consume: (h, now) => innerTokens.consume(h, now),
    revoke: (h, u, now) => innerTokens.revoke(h, u, now),
    revokeAllForUser: (u, now) => innerTokens.revokeAllForUser(u, now),
  };
  const attempts = wrapAttempts ? wrapAttempts(store) : store;
  const uc = new AuthUseCases(users, tokens, hasher, signer, factory, clock, settings, attempts);
  return { uc, store, faults, clock };
}

async function status(p: Promise<unknown>): Promise<number> {
  try {
    await p;
    return 200;
  } catch (err) {
    return (err as { status?: number }).status ?? 500;
  }
}

const RIGHT = { email: 'a@b.id', password: 'rahasia123' };
const WRONG = { email: 'a@b.id', password: 'salah' };

describe('login: hanya 401 yang menghabiskan jatah (20.7 B)', () => {
  it('1. 5 kali findByEmail melempar, lalu sandi benar -> 500 x5 lalu 200', async () => {
    const { uc, faults, store } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    faults.findByEmail = true;
    for (let i = 0; i < 5; i++) expect(await status(uc.login(RIGHT))).toBe(500);
    expect(await store.get('a@b.id')).toBeNull();
    faults.findByEmail = false;
    expect(await status(uc.login(RIGHT))).toBe(200);
  });

  it('2. 4 sandi salah, 1 kali 500, 1 sandi salah, lalu sandi benar -> 401 x4, 500, 401, 429', async () => {
    const { uc, faults } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    for (let i = 0; i < 4; i++) expect(await status(uc.login(WRONG))).toBe(401);
    faults.findByEmail = true;
    expect(await status(uc.login(WRONG))).toBe(500);
    faults.findByEmail = false;
    expect(await status(uc.login(WRONG))).toBe(401);
    expect(await status(uc.login(RIGHT))).toBe(429);
  });

  it('3. compare melempar -> 500, rekaman kembali seperti sebelum percobaan', async () => {
    const { uc, faults, store } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    for (let i = 0; i < 2; i++) await status(uc.login(WRONG));
    const before = await store.get('a@b.id');
    faults.compare = true;
    expect(await status(uc.login(RIGHT))).toBe(500);
    expect(await store.get('a@b.id')).toEqual(before);
  });

  it('4. sandi benar lalu issueTokens melempar -> 500, rekaman sudah terhapus (tanpa release)', async () => {
    const release = jest.fn();
    const { uc, faults, store } = setup((inner) => ({
      hit: (k, now, l) => inner.hit(k, now, l),
      delete: (k) => inner.delete(k),
      release: async (k, now, l) => {
        release();
        return inner.release(k, now, l);
      },
    }));
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    await status(uc.login(WRONG));
    faults.tokens = true;
    expect(await status(uc.login(RIGHT))).toBe(500);
    expect(await store.get('a@b.id')).toBeNull();
    expect(release).not.toHaveBeenCalled();
  });

  it('5. release melempar saat findByEmail melempar -> klien tetap menerima error asli', async () => {
    const { uc, faults } = setup((inner) => ({
      hit: (k, now, l) => inner.hit(k, now, l),
      delete: (k) => inner.delete(k),
      release: async () => {
        throw new Error('release gagal');
      },
    }));
    faults.findByEmail = true;
    await expect(uc.login(RIGHT)).rejects.toThrow('koneksi database putus');
  });

  it('6. paralel: 1 permintaan 500 + 5 sandi salah dari hitungan 0 -> hitungan akhir <= 5, tidak ada yang lolos batas', async () => {
    // Satu kali dinyalakan setelah pendaftaran; findByEmail sendiri yang mematikannya setelah gagal sekali.
    let failNext = false;
    const db = new MemoryDb();
    const clock = new FixedClock(T0);
    const store = new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now());
    const inner = new MemoryUserRepository(db);
    const users: UserRepository = {
      create: (i) => inner.create(i),
      findById: (id) => inner.findById(id),
      update: (id, i) => inner.update(id, i),
      findByEmail: async (email) => {
        if (failNext) {
          failNext = false;
          throw new Error('koneksi database putus');
        }
        return inner.findByEmail(email);
      },
    };
    const uc = new AuthUseCases(users, new MemoryRefreshTokenRepository(db), baseHasher, signer, factory, clock, settings, store);
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    failNext = true;
    const results = await Promise.all(Array.from({ length: 6 }, () => status(uc.login(WRONG))));
    const wrong = results.filter((s) => s === 401).length;
    expect(results.filter((s) => s === 500)).toHaveLength(1);
    expect(results.filter((s) => s === 200)).toHaveLength(0);
    expect(wrong).toBeLessThanOrEqual(5);
    // Hitungan = jumlah 401 sungguhan; percobaan 500 tidak menambah dan tidak mengurangi.
    expect((await store.get('a@b.id'))!.failures).toBe(wrong);
    for (let i = wrong; i < 5; i++) expect(await status(uc.login(WRONG))).toBe(401);
    expect((await store.get('a@b.id'))!.failures).toBe(5);
    expect(await status(uc.login(RIGHT))).toBe(429);
  });

  // 20.7 B no. 7 (contoh uji PMT-03 tetap lolos) dijaga suite lain, jadi kasus berikut bernomor 7 dan 8 di berkas ini.
  it('7. (20.7 B no. 8) hash dummy ditolak sekali lalu pulih -> 500 dengan jatah kembali, lalu 401 (cache dibuat ulang)', async () => {
    const { uc, faults, store } = setup();
    faults.hash = true;
    expect(await status(uc.login({ email: 'hantu@b.id', password: 'x' }))).toBe(500);
    expect(await store.get('hantu@b.id')).toBeNull();
    faults.hash = false;
    await expect(uc.login({ email: 'hantu@b.id', password: 'x' })).rejects.toMatchObject({ status: 401, code: 'INVALID_CREDENTIALS' });
    expect((await store.get('hantu@b.id'))!.failures).toBe(1);
  });

  it('8. sandi salah tidak pernah memicu release (jalan pintas lewat 500 tertutup, K141)', async () => {
    const release = jest.fn();
    const { uc } = setup((inner) => ({
      hit: (k, now, l) => inner.hit(k, now, l),
      delete: (k) => inner.delete(k),
      release: async (k, now, l) => {
        release();
        return inner.release(k, now, l);
      },
    }));
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    for (let i = 0; i < 5; i++) expect(await status(uc.login(WRONG))).toBe(401);
    expect(await status(uc.login({ email: 'hantu@b.id', password: 'x' }))).toBe(401);
    expect(await status(uc.login({ email: 'a@b.id', password: 'x'.repeat(73) }))).toBe(429);
    expect(release).not.toHaveBeenCalled();
  });
});
