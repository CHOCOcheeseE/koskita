/** Origin bawaan untuk Expo web lokal bila CORS_ORIGINS tidak diisi. */
export const DEFAULT_CORS_ORIGINS = ['http://localhost:8081', 'http://127.0.0.1:8081'];

/** Pecah CORS_ORIGINS (dipisah koma). Kosong atau tidak diisi → origin bawaan lokal. */
export function resolveCorsOrigins(raw: string | undefined): string[] {
  const origins = (raw ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  return origins.length > 0 ? origins : [...DEFAULT_CORS_ORIGINS];
}
