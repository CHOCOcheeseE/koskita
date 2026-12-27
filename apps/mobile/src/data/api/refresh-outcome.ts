import type { AppError } from '@/domain/shared/errors';

/**
 * Hasil satu percobaan `POST /v1/auth/refresh` (arsitektur K112).
 * `superseded` = server setuju, tapi sesi di HP sudah berganti selama refresh berjalan (K165).
 */
export type RefreshOutcome = 'ok' | 'expired' | 'superseded' | { kind: 'transient'; error: AppError };

/**
 * Pemilah status gagal refresh: hanya `400` dan `401` (token tidak sah, termasuk reuse terdeteksi)
 * yang mengakhiri sesi. Selain itu (`429`, `5xx`, status tak terduga) dianggap gangguan sementara,
 * jadi sesi tetap dan permintaan asal gagal dengan error biasa.
 */
export function classifyRefreshFailure(status: number): 'expired' | 'transient' {
  return status === 400 || status === 401 ? 'expired' : 'transient';
}
