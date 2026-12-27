import { FixedClock } from '../../common/domain/clock';
import { MemoryDb, MemoryRefreshTokenRepository, MemoryUserRepository } from '../../../test/support/in-memory';
import { InMemoryLoginAttemptStore } from '../data/in-memory-login-attempt.store';
import { AuthUseCases } from './auth.use-cases';
import {
  AccessTokenSigner,
  ConsumeResult,
  PasswordHasher,
  RefreshTokenFactory,
  RefreshTokenRepository,
  UserRepository,
} from './ports';

const hasher: PasswordHasher = {
  hash: async (p) => `hash:${p}`,
  compare: async (p, h) => h === `hash:${p}`,
};
const signer: AccessTokenSigner = {
  sign: async (userId, now) => ({ token: `jwt:${userId}`, expiresAt: new Date(now.getTime() + 900_000) }),
};
let n = 0;
const factory: RefreshTokenFactory = { generate: () => `rt-${++n}`, hash: (t) => `h-${t}` };

const settings = { refreshTokenTtlDays: 30, loginMaxFailures: 5, loginWindowMs: 900_000 };

function setup(overrides: { refreshTokens?: RefreshTokenRepository; users?: UserRepository; hasher?: PasswordHasher } = {}) {
  const db = new MemoryDb();
  const clock = new FixedClock(new Date('2026-11-24T03:00:00Z'));
  const attempts = new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now());
  const uc = new AuthUseCases(
    overrides.users ?? new MemoryUserRepository(db),
    overrides.refreshTokens ?? new MemoryRefreshTokenRepository(db),
    overrides.hasher ?? hasher,
    signer,
    factory,
    clock,
    settings,
    attempts,
  );
  return { db, clock, uc, attempts };
}

/** Repository tiruan yang selalu membalas `result` dari consume. */
function fakeTokens(result: ConsumeResult) {
  const repo = {
    create: jest.fn(async () => undefined),
    consume: jest.fn(async () => result),
    revoke: jest.fn(async () => undefined),
    revokeAllForUser: jest.fn(async () => 1),
  };
  return repo satisfies RefreshTokenRepository;
}

async function rejection(p: Promise<unknown>): Promise<{ status: number; code: string; message: string }> {
  try {
    await p;
  } catch (err) {
    return err as { status: number; code: string; message: string };
  }
  throw new Error('seharusnya ditolak');
}

describe('AuthUseCases', () => {
  it('register: email huruf kecil, nama di-trim, kata sandi di-hash', async () => {
    const { db, uc } = setup();
    const s = await uc.register({ email: ' Eko@Mail.COM ', password: 'rahasia123', name: ' Eko ' });
    expect(s.user).toMatchObject({ email: 'eko@mail.com', name: 'Eko' });
    expect(db.users.get(s.user.id)!.passwordHash).toBe('hash:rahasia123');
    expect(s.user).not.toHaveProperty('passwordHash');
  });

  it('register email dobel -> EMAIL_TAKEN 409', async () => {
    const { uc } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    await expect(uc.register({ email: 'A@B.ID', password: 'rahasia123', name: 'Bb' })).rejects.toMatchObject({ status: 409, code: 'EMAIL_TAKEN' });
  });

  it('login salah -> INVALID_CREDENTIALS', async () => {
    const { uc } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    await expect(uc.login({ email: 'a@b.id', password: 'salah' })).rejects.toMatchObject({ code: 'INVALID_CREDENTIALS' });
    await expect(uc.login({ email: 'x@b.id', password: 'salah' })).rejects.toMatchObject({ code: 'INVALID_CREDENTIALS' });
    await expect(uc.login({ email: 'A@B.id', password: 'rahasia123' })).resolves.toMatchObject({ user: { email: 'a@b.id' } });
  });

  it('refresh token kedaluwarsa setelah 30 hari -> SESSION_EXPIRED', async () => {
    const { uc, clock } = setup();
    const s = await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    clock.set(new Date('2026-12-24T03:00:01Z'));
    await expect(uc.refresh(s.tokens.refreshToken)).rejects.toMatchObject({ status: 401, code: 'SESSION_EXPIRED' });
  });

  it('logout hanya mencabut token milik sendiri', async () => {
    const { uc } = setup();
    const a = await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    const b = await uc.register({ email: 'b@b.id', password: 'rahasia123', name: 'Bb' });
    await uc.logout(b.user.id, a.tokens.refreshToken);
    await expect(uc.refresh(a.tokens.refreshToken)).resolves.toBeDefined();
  });

  describe('refresh: deteksi pemakaian ulang (PMT-01)', () => {
    it('reused -> revokeAllForUser dipanggil sekali, 401 SESSION_EXPIRED', async () => {
      const tokens = fakeTokens({ status: 'reused', userId: 'U' });
      const { uc } = setup({ refreshTokens: tokens });
      await expect(uc.refresh('lama')).rejects.toMatchObject({ status: 401, code: 'SESSION_EXPIRED' });
      expect(tokens.revokeAllForUser).toHaveBeenCalledTimes(1);
      expect(tokens.revokeAllForUser).toHaveBeenCalledWith('U', expect.any(Date));
    });

    it.each<ConsumeResult>([{ status: 'revoked' }, { status: 'expired' }, { status: 'not_found' }, { status: 'race' }])(
      '%p -> tanpa pencabutan massal, error identik dengan reused',
      async (result) => {
        const reused = await rejection(setup({ refreshTokens: fakeTokens({ status: 'reused', userId: 'U' }) }).uc.refresh('x'));
        const tokens = fakeTokens(result);
        const err = await rejection(setup({ refreshTokens: tokens }).uc.refresh('x'));
        expect(tokens.revokeAllForUser).not.toHaveBeenCalled();
        expect({ status: err.status, code: err.code, message: err.message }).toEqual({
          status: reused.status,
          code: reused.code,
          message: reused.message,
        });
      },
    );

    it('ok -> token baru terbit tanpa pencabutan massal', async () => {
      const tokens = fakeTokens({ status: 'ok', userId: 'U' });
      const { uc } = setup({ refreshTokens: tokens });
      const out = await uc.refresh('x');
      expect(out.accessToken).toBe('jwt:U');
      expect(tokens.create).toHaveBeenCalledTimes(1);
      expect(tokens.revokeAllForUser).not.toHaveBeenCalled();
    });

    it('alur nyata: token lama dipakai ulang -> semua sesi pengguna itu dicabut, pengguna lain aman', async () => {
      const { uc } = setup();
      const hp = await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      const laptop = await uc.login({ email: 'a@b.id', password: 'rahasia123' });
      const other = await uc.register({ email: 'c@b.id', password: 'rahasia123', name: 'Cc' });
      const rotated = await uc.refresh(hp.tokens.refreshToken);
      await expect(uc.refresh(hp.tokens.refreshToken)).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
      await expect(uc.refresh(rotated.refreshToken)).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
      await expect(uc.refresh(laptop.tokens.refreshToken)).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
      await expect(uc.refresh(other.tokens.refreshToken)).resolves.toBeDefined();
    });
  });

  describe('login: batas gagal per email (PMT-03)', () => {
    it('terkunci + sandi benar -> 429, findByEmail dan compare tidak dipanggil', async () => {
      const { uc, attempts, clock } = setup();
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      const limit = { maxFailures: settings.loginMaxFailures, windowMs: settings.loginWindowMs };
      for (let i = 0; i < 5; i++) await attempts.hit('a@b.id', clock.now(), limit);
      const users = { findByEmail: jest.fn(), findById: jest.fn(), create: jest.fn(), update: jest.fn() };
      const spyHasher = { hash: jest.fn(async (p: string) => `hash:${p}`), compare: jest.fn(async () => true) };
      const locked = setup({ users, hasher: spyHasher });
      for (let i = 0; i < 5; i++) await locked.attempts.hit('a@b.id', locked.clock.now(), limit);
      await expect(locked.uc.login({ email: ' A@B.id ', password: 'rahasia123' })).rejects.toMatchObject({
        status: 429,
        code: 'TOO_MANY_REQUESTS',
        message: 'Terlalu banyak percobaan. Coba lagi sebentar.',
      });
      expect(users.findByEmail).not.toHaveBeenCalled();
      expect(spyHasher.compare).not.toHaveBeenCalled();
      await expect(uc.login({ email: 'a@b.id', password: 'rahasia123' })).rejects.toMatchObject({ status: 429 });
    });

    it('sandi salah -> failures + 1, 401', async () => {
      const { uc, attempts } = setup();
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      await expect(uc.login({ email: 'a@b.id', password: 'salah' })).rejects.toMatchObject({ status: 401, code: 'INVALID_CREDENTIALS' });
      await expect(uc.login({ email: 'A@b.id', password: 'salah' })).rejects.toMatchObject({ status: 401 });
      expect((await attempts.get('a@b.id'))!.failures).toBe(2);
    });

    it('email tidak terdaftar -> tetap dihitung, 401', async () => {
      const { uc, attempts } = setup();
      await expect(uc.login({ email: 'hantu@b.id', password: 'salah' })).rejects.toMatchObject({ status: 401 });
      expect((await attempts.get('hantu@b.id'))!.failures).toBe(1);
    });

    it('4 gagal lalu berhasil -> hitungan dihapus', async () => {
      const { uc, attempts } = setup();
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      for (let i = 0; i < 4; i++) await expect(uc.login({ email: 'a@b.id', password: 'salah' })).rejects.toMatchObject({ status: 401 });
      await expect(uc.login({ email: 'a@b.id', password: 'rahasia123' })).resolves.toBeDefined();
      expect(await attempts.get('a@b.id')).toBeNull();
    });

    it('sandi > 72 byte -> dihitung gagal, 401', async () => {
      const { uc, attempts } = setup();
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      await expect(uc.login({ email: 'a@b.id', password: 'x'.repeat(73) })).rejects.toMatchObject({ status: 401 });
      expect((await attempts.get('a@b.id'))!.failures).toBe(1);
    });

    it('QA-PMT-01: 10 tebakan bersamaan -> paling banyak 5 dicek bcrypt, sisanya 429', async () => {
      const spyHasher = { hash: jest.fn(async (p: string) => `hash:${p}`), compare: jest.fn(async (p: string, h: string) => h === `hash:${p}`) };
      const { uc } = setup({ hasher: spyHasher });
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      const results = await Promise.allSettled(Array.from({ length: 10 }, (_, i) => uc.login({ email: 'a@b.id', password: `tebak-${i}` })));
      const statuses = results.map((r) => (r.status === 'rejected' ? (r.reason as { status: number }).status : 200));
      expect(statuses.filter((s) => s === 401)).toHaveLength(5);
      expect(statuses.filter((s) => s === 429)).toHaveLength(5);
      expect(spyHasher.compare).toHaveBeenCalledTimes(5);
    });

    it('5 gagal -> terkunci sampai 15 menit sejak gagal pertama, lalu bisa masuk', async () => {
      const { uc, clock } = setup();
      await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
      const start = clock.now().getTime();
      for (let i = 0; i < 5; i++) await expect(uc.login({ email: 'a@b.id', password: 'salah' })).rejects.toMatchObject({ status: 401 });
      clock.set(new Date(start + 900_000 - 1));
      await expect(uc.login({ email: 'a@b.id', password: 'rahasia123' })).rejects.toMatchObject({ status: 429 });
      clock.set(new Date(start + 900_000));
      await expect(uc.login({ email: 'a@b.id', password: 'rahasia123' })).resolves.toBeDefined();
    });
  });
});
