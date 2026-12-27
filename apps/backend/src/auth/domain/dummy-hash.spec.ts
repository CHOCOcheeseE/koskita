import { FixedClock } from '../../common/domain/clock';
import { MemoryDb, MemoryRefreshTokenRepository, MemoryUserRepository } from '../../../test/support/in-memory';
import { InMemoryLoginAttemptStore } from '../data/in-memory-login-attempt.store';
import { AuthUseCases } from './auth.use-cases';
import { AccessTokenSigner, PasswordHasher, RefreshTokenFactory } from './ports';

// Contoh uji bersama arsitektur 21.6 C (PMT-19, K161, K162).

const T0 = new Date('2026-12-27T03:00:00.000Z');
const settings = { refreshTokenTtlDays: 30, loginMaxFailures: 5, loginWindowMs: 900_000 };
const signer: AccessTokenSigner = {
  sign: async (userId, now) => ({ token: `jwt:${userId}`, expiresAt: new Date(now.getTime() + 900_000) }),
};
let n = 0;
const factory: RefreshTokenFactory = { generate: () => `dh-rt-${++n}`, hash: (t) => `h-${t}` };

function setup() {
  const db = new MemoryDb();
  const clock = new FixedClock(T0);
  const state = { hashFails: false };
  const hashSpy = jest.fn();
  const hasher: PasswordHasher = {
    hash: async (p) => {
      hashSpy(p);
      if (state.hashFails) throw new Error('bcrypt gagal');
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
  return { uc, state, hashSpy };
}

const nextTurn = () => new Promise<void>((resolve) => setImmediate(resolve));

describe('dummyHash tidak pernah jadi unhandled rejection (21.6 C)', () => {
  let unhandled: jest.Mock;

  beforeEach(() => {
    unhandled = jest.fn();
    process.on('unhandledRejection', unhandled);
  });

  afterEach(() => {
    process.off('unhandledRejection', unhandled);
  });

  it('1 dan 2. hash ditolak, login email terdaftar sandi benar -> 200 tanpa unhandledRejection; lalu hash pulih -> 401 dan cache dibuat ulang', async () => {
    const { uc, state, hashSpy } = setup();
    await uc.register({ email: 'a@b.id', password: 'rahasia123', name: 'Aa' });

    state.hashFails = true;
    hashSpy.mockClear();
    await expect(uc.login({ email: 'a@b.id', password: 'rahasia123' })).resolves.toMatchObject({ user: { email: 'a@b.id' } });
    expect(hashSpy).toHaveBeenCalledTimes(1);
    await nextTurn();
    await nextTurn();
    expect(unhandled).not.toHaveBeenCalled();

    state.hashFails = false;
    await expect(uc.login({ email: 'hantu@b.id', password: 'x' })).rejects.toMatchObject({
      status: 401,
      code: 'INVALID_CREDENTIALS',
    });
    expect(hashSpy).toHaveBeenCalledTimes(2);
  });

  it('4. hash sehat, dua login email tak terdaftar -> hash hanya dipanggil 1 kali', async () => {
    const { uc, hashSpy } = setup();
    for (let i = 0; i < 2; i++) {
      await expect(uc.login({ email: 'hantu@b.id', password: 'x' })).rejects.toMatchObject({ status: 401 });
    }
    expect(hashSpy).toHaveBeenCalledTimes(1);
    await nextTurn();
    expect(unhandled).not.toHaveBeenCalled();
  });
});
