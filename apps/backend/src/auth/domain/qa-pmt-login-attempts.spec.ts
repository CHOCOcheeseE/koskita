import { FixedClock } from '../../common/domain/clock';
import { MemoryDb, MemoryRefreshTokenRepository, MemoryUserRepository } from '../../../test/support/in-memory';
import { InMemoryLoginAttemptStore } from '../data/in-memory-login-attempt.store';
import { AuthUseCases } from './auth.use-cases';
import { AccessTokenSigner, PasswordHasher, RefreshTokenFactory, UserRepository } from './ports';

// QA (Gilang) - review ulang ke-1 QA-PMT-01: hitungan per email yang kini dicatat di depan (reserveAttempt).

const hasher: PasswordHasher = {
  hash: async (p) => `hash:${p}`,
  compare: async (p, h) => h === `hash:${p}`,
};
const signer: AccessTokenSigner = {
  sign: async (userId, now) => ({ token: `jwt:${userId}`, expiresAt: new Date(now.getTime() + 900_000) }),
};
let n = 0;
const factory: RefreshTokenFactory = { generate: () => `qa-rt-${++n}`, hash: (t) => `h-${t}` };
const settings = { refreshTokenTtlDays: 30, loginMaxFailures: 5, loginWindowMs: 900_000 };
const MIN = 60_000;

function setup(wrapUsers?: (inner: UserRepository) => UserRepository) {
  const db = new MemoryDb();
  const clock = new FixedClock(new Date('2026-12-27T03:00:00Z'));
  const attempts = new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now());
  const inner = new MemoryUserRepository(db);
  const users = wrapUsers ? wrapUsers(inner) : inner;
  const uc = new AuthUseCases(users, new MemoryRefreshTokenRepository(db), hasher, signer, factory, clock, settings, attempts);
  return { uc, clock, attempts };
}

async function status(p: Promise<unknown>): Promise<number> {
  try {
    await p;
    return 200;
  } catch (err) {
    return (err as { status?: number }).status ?? 500;
  }
}

describe('QA-PMT-01 review ulang: hitungan gagal per email', () => {
  it('4 gagal lalu berhasil -> hitungan reset, 5 gagal berikutnya semuanya 401 lalu 429', async () => {
    const { uc } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    for (let i = 0; i < 4; i++) expect(await status(uc.login({ email: 'a@b.id', password: 'salah' }))).toBe(401);
    expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(200);
    for (let i = 0; i < 5; i++) expect(await status(uc.login({ email: 'a@b.id', password: 'salah' }))).toBe(401);
    expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(429);
  });

  it('email tidak terdaftar: 10 bersamaan -> tepat 5 x 401, 5 x 429 (sama dengan email terdaftar)', async () => {
    const { uc } = setup();
    const results = await Promise.all(Array.from({ length: 10 }, (_, i) => status(uc.login({ email: 'hantu@b.id', password: `x${i}` }))));
    expect(results.filter((s) => s === 401)).toHaveLength(5);
    expect(results.filter((s) => s === 429)).toHaveLength(5);
  });

  it('login berhasil ganda (double tap) bersamaan -> dua-duanya 200', async () => {
    const { uc } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    const results = await Promise.all([1, 2].map(() => status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))));
    expect(results).toEqual([200, 200]);
  });

  it('jendela lewat saat terkunci -> jendela baru, 5 percobaan lagi', async () => {
    const { uc, clock } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    const start = clock.now().getTime();
    for (let i = 0; i < 5; i++) await status(uc.login({ email: 'a@b.id', password: 'salah' }));
    clock.set(new Date(start + 15 * MIN));
    for (let i = 0; i < 5; i++) expect(await status(uc.login({ email: 'a@b.id', password: 'salah' }))).toBe(401);
    expect(await status(uc.login({ email: 'a@b.id', password: 'salah' }))).toBe(429);
  });

  // QA-PMT-06 (ditutup PMT-11): error server sebelum vonis sandi mengembalikan jatah yang dipesan `hit`,
  // jadi hanya `401 INVALID_CREDENTIALS` yang dihitung gagal.
  it('5 kali error server (bukan 401) tidak boleh mengunci email; sandi benar sesudahnya -> 200', async () => {
    let down = true;
    const { uc } = setup((inner): UserRepository => ({
      create: (input) => inner.create(input),
      findById: (id) => inner.findById(id),
      update: (id, input) => inner.update(id, input),
      findByEmail: async (email) => {
        if (down) throw new Error('koneksi database putus');
        return inner.findByEmail(email);
      },
    }));
    down = false;
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    down = true;
    for (let i = 0; i < 5; i++) expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(500);
    down = false;
    expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(200);
  });
});

// QA (Gilang) - review PMT-11 (K140 s.d. K146, K155): kasus tepi di luar contoh uji 20.7.
describe('QA PMT-11: pengembalian jatah login', () => {
  function flaky() {
    const state = { down: false };
    const s = setup((inner): UserRepository => ({
      create: (input) => inner.create(input),
      findById: (id) => inner.findById(id),
      update: (id, input) => inner.update(id, input),
      findByEmail: async (email) => {
        if (state.down) throw new Error('koneksi database putus');
        return inner.findByEmail(email);
      },
    }));
    return { ...s, state };
  }

  it('10 error server PARALEL tidak meninggalkan sisa hitungan; sandi benar sesudahnya 200', async () => {
    const { uc, state, attempts } = flaky();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    state.down = true;
    const results = await Promise.all(Array.from({ length: 10 }, () => status(uc.login({ email: 'a@b.id', password: 'x' }))));
    // Lima pertama memesan jatah lalu mengembalikannya; sisanya bisa kena 429 selama jatah masih dipesan.
    expect(results.every((s) => s === 500 || s === 429)).toBe(true);
    expect(await attempts.get('a@b.id')).toBeNull();
    state.down = false;
    expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(200);
  });

  it('error server untuk email beda huruf/spasi mengembalikan jatah ke kunci yang sama', async () => {
    const { uc, state, attempts } = flaky();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    for (let i = 0; i < 4; i++) expect(await status(uc.login({ email: 'a@b.id', password: 'salah' }))).toBe(401);
    state.down = true;
    expect(await status(uc.login({ email: '  A@B.ID ', password: 'salah' }))).toBe(500);
    expect((await attempts.get('a@b.id'))?.failures).toBe(4);
    state.down = false;
    expect(await status(uc.login({ email: 'A@b.id', password: 'salah' }))).toBe(401);
    expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(429);
  });

  it('release gagal (store rusak) -> klien tetap terima error asli, jatah tetap terpakai (perilaku lama, K142)', async () => {
    const { uc, state, attempts } = flaky();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    attempts.release = async () => {
      throw new Error('store rusak');
    };
    state.down = true;
    const err = await uc.login({ email: 'a@b.id', password: 'rahasia123' }).catch((e: Error) => e);
    expect((err as Error).message).toBe('koneksi database putus');
    expect((await attempts.get('a@b.id'))?.failures).toBe(1);
  });

  it('sandi 73 byte yang 72 byte pertamanya benar -> 401 dan TETAP dihitung (bukan jalur release)', async () => {
    const { uc, attempts } = setup();
    const base = 'a'.repeat(72);
    await uc.register({ email: 'a@b.id', password: base, name: 'Aa' });
    expect(await status(uc.login({ email: 'a@b.id', password: `${base}b` }))).toBe(401);
    expect((await attempts.get('a@b.id'))?.failures).toBe(1);
  });

  it('hash tiruan ditolak saat login email TERDAFTAR -> login itu 200, tanpa unhandledRejection, email tak terdaftar berikutnya langsung 401 (PMT-19, K161)', async () => {
    let failDummy = true;
    const db = new MemoryDb();
    const clock = new FixedClock(new Date('2026-12-27T03:00:00Z'));
    const attempts = new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now());
    const flakyHasher: PasswordHasher = {
      hash: async (p) => {
        if (p === 'akun-tidak-ada' && failDummy) {
          failDummy = false;
          throw new Error('bcrypt gagal');
        }
        return `hash:${p}`;
      },
      compare: hasher.compare,
    };
    const uc = new AuthUseCases(new MemoryUserRepository(db), new MemoryRefreshTokenRepository(db), flakyHasher, signer, factory, clock, settings, attempts);
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    const swallowed: unknown[] = [];
    const onUnhandled = (reason: unknown) => swallowed.push(reason);
    process.on('unhandledRejection', onUnhandled);
    try {
      expect(await status(uc.login({ email: 'a@b.id', password: 'rahasia123' }))).toBe(200);
      await new Promise<void>((resolve) => setImmediate(resolve));
      expect(swallowed).toEqual([]);
      // K161: penangkap saat dibuat membuang promise tiruan yang ditolak, jadi cache dibuat ulang tanpa 500.
      expect(await status(uc.login({ email: 'hantu@b.id', password: 'x' }))).toBe(401);
      expect((await attempts.get('hantu@b.id'))!.failures).toBe(1);
    } finally {
      process.off('unhandledRejection', onUnhandled);
    }
  });
});
