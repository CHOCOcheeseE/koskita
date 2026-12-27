import { AppError, tooManyRequests, validationFailed } from '../../common/domain/app-error';
import { Clock } from '../../common/domain/clock';
import { loginAttemptKey } from './login-attempts';
import {
  AccessTokenSigner,
  AuthSettings,
  LoginAttemptStore,
  PasswordHasher,
  RefreshTokenFactory,
  RefreshTokenRepository,
  User,
  UserRepository,
} from './ports';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: Date;
}

export interface AuthSession {
  user: User;
  tokens: AuthTokens;
}

const DAY_MS = 24 * 60 * 60 * 1000;
export const MAX_PASSWORD_BYTES = 72;

export class AuthUseCases {
  // Hash tiruan agar waktu respons login sama walau email tidak terdaftar.
  private dummyHash?: Promise<string>;

  constructor(
    private readonly users: UserRepository,
    private readonly refreshTokens: RefreshTokenRepository,
    private readonly hasher: PasswordHasher,
    private readonly signer: AccessTokenSigner,
    private readonly tokenFactory: RefreshTokenFactory,
    private readonly clock: Clock,
    private readonly settings: AuthSettings,
    private readonly attempts: LoginAttemptStore,
  ) {}

  async register(input: { email: string; password: string; name: string }): Promise<AuthSession> {
    const email = input.email.trim().toLowerCase();
    const emailTaken = new AppError(409, 'EMAIL_TAKEN', 'Email sudah terdaftar, silakan masuk');
    if (new TextEncoder().encode(input.password).length > MAX_PASSWORD_BYTES) {
      throw validationFailed({ password: `password maksimal ${MAX_PASSWORD_BYTES} byte` });
    }
    if (await this.users.findByEmail(email)) throw emailTaken;

    const passwordHash = await this.hasher.hash(input.password);
    const user = await this.users.create({ email, name: input.name.trim(), passwordHash });
    if (!user) throw emailTaken;
    return { user, tokens: await this.issueTokens(user.id) };
  }

  async login(input: { email: string; password: string }): Promise<AuthSession> {
    const key = loginAttemptKey(input.email);
    const now = this.clock.now();
    const limit = { maxFailures: this.settings.loginMaxFailures, windowMs: this.settings.loginWindowMs };
    // Cek kunci + catat percobaan dalam satu langkah atomik, paling awal (sebelum mencari email dan bcrypt).
    // Percobaan dihitung gagal di depan, jadi request bersamaan tidak bisa mencoba lebih dari batas.
    // Balasan sama untuk email terdaftar atau tidak, dan sandi saat terkunci tidak pernah dicek.
    if (!(await this.attempts.hit(key, now, limit))) throw tooManyRequests();

    // Fase vonis sandi. Hanya bagian ini yang dibungkus try: kalau error sebelum vonis diketahui
    // (DB putus, bcrypt gagal), jatah dikembalikan supaya hanya kredensial salah yang dihitung gagal.
    // INVALID_CREDENTIALS sengaja dilempar di luar try, jadi tebakan yang sampai ke compare selalu terhitung.
    let found: Awaited<ReturnType<UserRepository['findByEmail']>>;
    let ok: boolean;
    try {
      found = await this.users.findByEmail(key);
      const pending = this.dummyHashOnce();
      const matches = await this.hasher.compare(input.password, found?.passwordHash ?? (await pending));
      // bcrypt hanya membaca 72 byte pertama; sandi yang lebih panjang tidak pernah terdaftar, jadi pasti salah.
      ok = matches && new TextEncoder().encode(input.password).length <= MAX_PASSWORD_BYTES;
    } catch (error) {
      // Jangan simpan promise hash tiruan yang mungkin ditolak; dibuat ulang di login berikutnya.
      this.dummyHash = undefined;
      // Gagal mengembalikan jatah tidak boleh menutupi error asli.
      await this.attempts.release(key, now, limit).catch(() => undefined);
      throw error;
    }
    if (!found || !ok) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Email atau kata sandi salah');
    }
    await this.attempts.delete(key);
    const { passwordHash: _hidden, ...user } = found;
    void _hidden;
    return { user, tokens: await this.issueTokens(user.id) };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const now = this.clock.now();
    const result = await this.refreshTokens.consume(this.tokenFactory.hash(refreshToken), now);
    // Token yang sudah pernah ditukar muncul lagi = tanda dicuri: cabut semua sesi pengguna itu.
    if (result.status === 'reused') await this.refreshTokens.revokeAllForUser(result.userId, now);
    // Satu error yang sama untuk semua penolakan supaya deteksi tidak bocor ke pemanggil.
    if (result.status !== 'ok') {
      throw new AppError(401, 'SESSION_EXPIRED', 'Sesi berakhir, silakan masuk lagi');
    }
    return this.issueTokens(result.userId);
  }

  async logout(userId: string, refreshToken: string): Promise<void> {
    await this.refreshTokens.revoke(this.tokenFactory.hash(refreshToken), userId, this.clock.now());
  }

  /**
   * Hash tiruan untuk email tak terdaftar, dibuat sekali lalu dipakai ulang.
   * Penangkap dipasang saat promise dibuat, jadi promise yang ditolak tanpa pernah ditunggu
   * (jalur email terdaftar) tidak jadi unhandled rejection. Syarat `this.dummyHash === p`
   * mencegah penangkap promise lama mengosongkan promise baru yang sehat.
   */
  private dummyHashOnce(): Promise<string> {
    if (!this.dummyHash) {
      const p = this.hasher.hash('akun-tidak-ada');
      p.catch(() => {
        if (this.dummyHash === p) this.dummyHash = undefined;
      });
      this.dummyHash = p;
    }
    return this.dummyHash;
  }

  private async issueTokens(userId: string): Promise<AuthTokens> {
    const now = this.clock.now();
    const access = await this.signer.sign(userId, now);
    const refreshToken = this.tokenFactory.generate();
    await this.refreshTokens.create({
      userId,
      tokenHash: this.tokenFactory.hash(refreshToken),
      expiresAt: new Date(now.getTime() + this.settings.refreshTokenTtlDays * DAY_MS),
    });
    return { accessToken: access.token, refreshToken, accessTokenExpiresAt: access.expiresAt };
  }
}
