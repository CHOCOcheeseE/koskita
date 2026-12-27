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

  // QA-PMT-06 (bug terbuka): percobaan dihitung gagal SEBELUM hasilnya diketahui, dan hitungan hanya dihapus
  // bila login berhasil. Error server (DB putus saat findByEmail) ikut dihitung sebagai gagal, padahal kontrak
  // hanya menghitung `401 INVALID_CREDENTIALS`. 5 kali 500 -> pengguna dengan sandi benar dibalas 429.
  it.failing('5 kali error server (bukan 401) tidak boleh mengunci email; sandi benar sesudahnya -> 200', async () => {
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
