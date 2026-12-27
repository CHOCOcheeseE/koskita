/**
 * Pengaman database tes (PMT-08, arsitektur K126/K128).
 * Murni: tidak membaca env dan tidak membuka koneksi. Dipanggil sebelum Prisma CLI dan PrismaClient.
 */
export type TestDbUrlCheck =
  | { ok: true; url: string; database: string; host: string; port: string }
  | {
      ok: false;
      reason: 'missing' | 'invalid' | 'not_test' | 'same_as_main' | 'unknown_param' | 'wrong_schema';
      message: string;
    };

const ALLOWED_PARAMS = new Set(['schema', 'connection_limit', 'connect_timeout', 'pool_timeout', 'sslmode']);
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);
const DEFAULT_PORT = '5432';

interface ParsedUrl {
  host: string;
  port: string;
  database: string;
  params: URLSearchParams;
}

/** `null` kalau bukan URL PostgreSQL yang bisa dipakai. Pesan error tidak pernah memuat isi URL. */
function parsePostgresUrl(raw: string): ParsedUrl | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:') return null;
  const host = url.hostname.toLowerCase();
  if (host === '') return null;
  const path = url.pathname.replace(/^\//, '');
  if (path === '' || path.includes('/')) return null;
  let database: string;
  try {
    database = decodeURIComponent(path);
  } catch {
    return null;
  }
  if (database.trim() === '') return null;
  return { host, port: url.port === '' ? DEFAULT_PORT : url.port, database, params: url.searchParams };
}

/** Kunci pembanding: host (alias loopback disamakan) + port + nama database, tanpa peduli huruf besar. */
function identity(p: ParsedUrl): string {
  const host = LOOPBACK.has(p.host) ? 'localhost' : p.host;
  return `${host}:${p.port}/${p.database.toLowerCase()}`;
}

export function checkTestDatabaseUrl(testUrl: string | undefined, mainUrl: string | undefined): TestDbUrlCheck {
  const raw = testUrl?.trim() ?? '';
  if (raw === '') {
    return { ok: false, reason: 'missing', message: 'Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md' };
  }

  const test = parsePostgresUrl(raw);
  if (!test) {
    return { ok: false, reason: 'invalid', message: 'DATABASE_URL_TEST bukan URL PostgreSQL yang valid' };
  }

  for (const name of test.params.keys()) {
    if (!ALLOWED_PARAMS.has(name)) {
      return { ok: false, reason: 'unknown_param', message: `Parameter ${name} tidak diizinkan di DATABASE_URL_TEST` };
    }
  }

  const schemas = test.params.getAll('schema');
  if (schemas.some((s) => s !== 'public')) {
    return { ok: false, reason: 'wrong_schema', message: 'DATABASE_URL_TEST harus memakai schema=public' };
  }

  if (!test.database.toLowerCase().endsWith('_test')) {
    return {
      ok: false,
      reason: 'not_test',
      message: `Nama database di DATABASE_URL_TEST harus berakhiran _test (sekarang: ${test.database})`,
    };
  }

  const mainRaw = mainUrl?.trim() ?? '';
  const main = mainRaw === '' ? null : parsePostgresUrl(mainRaw);
  if (main && identity(main) === identity(test)) {
    return {
      ok: false,
      reason: 'same_as_main',
      message: 'DATABASE_URL_TEST menunjuk database yang sama dengan DATABASE_URL. Tes ini mengosongkan tabel, pakai database terpisah',
    };
  }

  return { ok: true, url: raw, database: test.database, host: test.host, port: test.port };
}

/** Nama database hasil decode, apa adanya (tanpa huruf kecil). null kalau URL tidak valid atau tanpa nama. */
export function databaseNameOf(url: string | undefined): string | null {
  const raw = url?.trim() ?? '';
  if (raw === '') return null;
  return parsePostgresUrl(raw)?.database ?? null;
}

export type ResetTargetCheck =
  | { ok: true }
  | { ok: false; reason: 'no_expected' | 'not_test' | 'mismatch'; message: string };

/**
 * Pengaman kedua sebelum TRUNCATE (K149, K150). Murni. Urutan cek: no_expected → not_test → mismatch.
 * `actual` = hasil `SELECT current_database()`, `expected` = nama database dari URL tes.
 * Akhiran `_test` dicek tanpa peduli huruf besar (sama dengan K128); kesamaan nama dicek persis.
 */
export function checkResetTarget(actual: string, expected: string | null): ResetTargetCheck {
  if (expected === null) {
    return { ok: false, reason: 'no_expected', message: 'resetDatabase dibatalkan: nama database tes tidak terbaca dari DATABASE_URL' };
  }
  if (!actual.toLowerCase().endsWith('_test')) {
    return { ok: false, reason: 'not_test', message: `resetDatabase dibatalkan: database ${actual} tidak berakhiran _test` };
  }
  if (actual !== expected) {
    return {
      ok: false,
      reason: 'mismatch',
      message: `resetDatabase dibatalkan: terhubung ke ${actual}, padahal URL tes menunjuk ${expected}`,
    };
  }
  return { ok: true };
}

/**
 * Samarkan URL tes dan sandinya di keluaran Prisma (K148). Bentuk yang disamarkan, terpanjang dulu:
 * URL utuh, sandi mentah ter-encode, sandi hasil decode. Bentuk kosong dilewati, bentuk sama tidak diulang.
 */
export function redact(output: string, testUrl: string): string {
  let encoded = '';
  try {
    encoded = new URL(testUrl).password;
  } catch {
    encoded = '';
  }
  let decoded = '';
  try {
    decoded = decodeURIComponent(encoded);
  } catch {
    decoded = '';
  }
  const forms: [string, string][] = [
    [testUrl, '<DATABASE_URL_TEST>'],
    [encoded, '***'],
    [decoded, '***'],
  ];
  const seen = new Set<string>();
  let text = output;
  for (const [form, mask] of forms.sort((a, b) => b[0].length - a[0].length)) {
    if (form === '' || seen.has(form)) continue;
    seen.add(form);
    text = text.split(form).join(mask);
  }
  return text;
}

/** Lempar Error(message) kalau ditolak; balas url tes kalau lolos. Dipakai global setup dan db-env. */
export function requireTestDatabaseUrl(env: Record<string, string | undefined>): string {
  const result = checkTestDatabaseUrl(env.DATABASE_URL_TEST, env.DATABASE_URL);
  if (!result.ok) throw new Error(result.message);
  return result.url;
}
