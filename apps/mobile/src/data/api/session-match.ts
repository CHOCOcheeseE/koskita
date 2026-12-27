import type { StoredTokens } from './token-storage';

/** Token yang benar-benar dikirim satu request. null = request dikirim tanpa sesi. */
export type SentWith = { accessToken: string } | { refreshToken: string } | null;

/**
 * PMT-17 (K157, K163). true hanya kalau `current` ada dan token sejenis sama persis dengan `sent`.
 * 401 untuk token lama tidak membuktikan sesi yang tersimpan sekarang tidak sah.
 */
export function isSameSession(current: StoredTokens | null, sent: SentWith): boolean {
  if (!current || !sent) return false;
  if ('accessToken' in sent) return current.accessToken === sent.accessToken;
  return current.refreshToken === sent.refreshToken;
}
