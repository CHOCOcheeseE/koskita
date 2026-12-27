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

/** Lempar Error(message) kalau ditolak; balas url tes kalau lolos. Dipakai global setup dan db-env. */
export function requireTestDatabaseUrl(env: Record<string, string | undefined>): string {
  const result = checkTestDatabaseUrl(env.DATABASE_URL_TEST, env.DATABASE_URL);
  if (!result.ok) throw new Error(result.message);
  return result.url;
}
