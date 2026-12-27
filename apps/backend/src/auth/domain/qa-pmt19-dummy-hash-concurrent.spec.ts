import { FixedClock } from '../../common/domain/clock';
import { MemoryDb, MemoryRefreshTokenRepository, MemoryUserRepository } from '../../../test/support/in-memory';
import { InMemoryLoginAttemptStore } from '../data/in-memory-login-attempt.store';
import { AuthUseCases } from './auth.use-cases';
import { AccessTokenSigner, PasswordHasher, RefreshTokenFactory } from './ports';

// QA (Gilang) PMT-19: kasus tepi paralel di luar contoh uji 21.6 C.

const T0 = new Date('2026-12-28T03:00:00.000Z');
const settings = { refreshTokenTtlDays: 30, loginMaxFailures: 5, loginWindowMs: 900_000 };
const signer: AccessTokenSigner = {
  sign: async (userId, now) => ({ token: `jwt:${userId}`, expiresAt: new Date(now.getTime() + 900_000) }),
};
let n = 0;
const factory: RefreshTokenFactory = { generate: () => `qa-dh-${++n}`, hash: (t) => `h-${t}` };
const tick = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const nextTurn = () => new Promise<void>((r) => setImmediate(r));

function setup() {
  const db = new MemoryDb();
  const clock = new FixedClock(T0);
  const state = { dummyFails: false };
  const dummyCalls = jest.fn();
  const hasher: PasswordHasher = {
    hash: async (p) => {
      if (p === 'akun-tidak-ada') {
        dummyCalls();
        // Lambat, supaya beberapa login sempat berbagi promise yang sama.
        await tick(20);
        if (state.dummyFails) throw new Error('bcrypt gagal');
      }
      return `hash:${p}`;
    },
    compare: async (p, h) => h === `hash:${p}`,
  };
  const uc = new AuthUseCases(
    new MemoryUserRepository(db),
    new MemoryRefreshTokenRepository(db),
    hasher,
    signer,
    factory,
    clock,
    settings,
    new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now()),
  );
  return { uc, state, dummyCalls };
}

describe('QA PMT-19: dummyHash saat login paralel', () => {
  let unhandled: jest.Mock;
  beforeEach(() => {
    unhandled = jest.fn();
    process.on('unhandledRejection', unhandled);
  });
  afterEach(() => {
    process.off('unhandledRejection', unhandled);
  });

  it('hash tiruan gagal, 3 login terdaftar + 2 tak terdaftar bersamaan -> terdaftar 200, tak terdaftar ditolak, tanpa unhandledRejection', async () => {
    const { uc, state, dummyCalls } = setup();
    for (const e of ['a@b.id', 'b@b.id', 'c@b.id']) await uc.register({ email: e, password: 'rahasia123', name: 'Aa' });
    state.dummyFails = true;

    const results = await Promise.allSettled([
      uc.login({ email: 'a@b.id', password: 'rahasia123' }),
      uc.login({ email: 'hantu1@b.id', password: 'x' }),
      uc.login({ email: 'b@b.id', password: 'rahasia123' }),
      uc.login({ email: 'hantu2@b.id', password: 'x' }),
      uc.login({ email: 'c@b.id', password: 'rahasia123' }),
    ]);
    expect(results.map((r) => r.status)).toEqual(['fulfilled', 'rejected', 'fulfilled', 'rejected', 'fulfilled']);
    // Semua login paralel berbagi satu promise hash tiruan.
    expect(dummyCalls).toHaveBeenCalledTimes(1);
    await nextTurn();
    await nextTurn();
    expect(unhandled).toHaveBeenCalledTimes(0);

    // Setelah pulih: cache dibuat ulang sekali, lalu dipakai ulang.
    state.dummyFails = false;
    for (let i = 0; i < 2; i++) {
      await expect(uc.login({ email: 'hantu3@b.id', password: 'x' })).rejects.toMatchObject({
        status: 401,
        code: 'INVALID_CREDENTIALS',
      });
    }
    expect(dummyCalls).toHaveBeenCalledTimes(2);
  });

  it('hanya login terdaftar saat hash tiruan gagal (promise tidak pernah ditunggu) -> semua 200, tanpa unhandledRejection, cache kosong lagi', async () => {
    const { uc, state, dummyCalls } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });
    state.dummyFails = true;
    await Promise.all([1, 2, 3].map(() => uc.login({ email: 'a@b.id', password: 'rahasia123' })));
    await tick(40);
    await nextTurn();
    expect(unhandled).toHaveBeenCalledTimes(0);
    expect(dummyCalls).toHaveBeenCalledTimes(1);

    state.dummyFails = false;
    await expect(uc.login({ email: 'hantu@b.id', password: 'x' })).rejects.toMatchObject({ status: 401 });
    expect(dummyCalls).toHaveBeenCalledTimes(2);
  });
});
