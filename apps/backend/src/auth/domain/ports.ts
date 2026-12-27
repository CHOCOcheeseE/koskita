export interface User {
  id: string;
  email: string;
  name: string;
  campus: string | null;
  createdAt: Date;
}

export interface UserWithPassword extends User {
  passwordHash: string;
}

export interface UserRepository {
  findByEmail(email: string): Promise<UserWithPassword | null>;
  findById(id: string): Promise<User | null>;
  /** `null` jika email sudah dipakai (unique constraint). */
  create(input: { email: string; name: string; passwordHash: string }): Promise<User | null>;
  update(id: string, input: { name?: string; campus?: string | null }): Promise<User>;
}

/**
 * Hasil menukar refresh token (K109). Urutan klasifikasi: tidak ada → `not_found`;
 * `usedAt` terisi → `reused`; `revokedAt` terisi → `revoked`; kedaluwarsa → `expired`;
 * kalah balapan di update bersyarat → `race`.
 */
export type ConsumeResult =
  | { status: 'ok'; userId: string }
  | { status: 'reused'; userId: string }
  | { status: 'revoked' }
  | { status: 'expired' }
  | { status: 'not_found' }
  | { status: 'race' };

export interface RefreshTokenRepository {
  create(input: { userId: string; tokenHash: string; expiresAt: Date }): Promise<void>;
  /** Tandai terpakai secara atomik bila masih berlaku. Selain itu laporkan alasannya. */
  consume(tokenHash: string, now: Date): Promise<ConsumeResult>;
  /** Cabut token milik `userId`. Diam saja jika token tidak ada. */
  revoke(tokenHash: string, userId: string, now: Date): Promise<void>;
  /** Cabut semua token aktif milik `userId`. Balas jumlah baris yang dicabut. */
  revokeAllForUser(userId: string, now: Date): Promise<number>;
}

export interface LoginAttemptRecord {
  firstFailureAt: Date;
  failures: number;
}

export interface LoginAttemptLimit {
  maxFailures: number;
  windowMs: number;
}

/** Penyimpanan hitungan gagal login per email. Berbentuk Promise supaya bisa diganti penyimpanan lain. */
export interface LoginAttemptStore {
  /**
   * Cek kunci dan catat satu percobaan sebagai gagal secara **atomik** (lihat `reserveAttempt`).
   * Balas `false` bila terkunci. Implementasi wajib menjamin dua panggilan bersamaan tidak sama-sama
   * membaca hitungan lama.
   */
  hit(key: string, now: Date, limit: LoginAttemptLimit): Promise<boolean>;
  /**
   * Kembalikan satu jatah yang dipesan `hit` secara **atomik** (lihat `releaseAttempt`), dipakai bila login
   * error sebelum vonis sandi diketahui. Tidak ada rekaman = tidak terjadi apa-apa.
   */
  release(key: string, now: Date, limit: LoginAttemptLimit): Promise<void>;
  /** Hapus rekaman setelah login sukses. */
  delete(key: string): Promise<void>;
}

export interface PasswordHasher {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}

export interface AccessTokenSigner {
  sign(userId: string, now: Date): Promise<{ token: string; expiresAt: Date }>;
}

export interface RefreshTokenFactory {
  generate(): string;
  hash(token: string): string;
}

export interface AuthSettings {
  refreshTokenTtlDays: number;
  /** Batas gagal login per email dalam satu jendela (default 5). */
  loginMaxFailures: number;
  /** Panjang jendela kunci login per email dalam milidetik (default 900000). */
  loginWindowMs: number;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
export const REFRESH_TOKEN_REPOSITORY = Symbol('REFRESH_TOKEN_REPOSITORY');
export const PASSWORD_HASHER = Symbol('PASSWORD_HASHER');
export const ACCESS_TOKEN_SIGNER = Symbol('ACCESS_TOKEN_SIGNER');
export const REFRESH_TOKEN_FACTORY = Symbol('REFRESH_TOKEN_FACTORY');
export const AUTH_SETTINGS = Symbol('AUTH_SETTINGS');
export const LOGIN_ATTEMPT_STORE = Symbol('LOGIN_ATTEMPT_STORE');
