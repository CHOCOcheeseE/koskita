import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { BACKEND_ROOT, readDbTestEnv } from './db-test-env';
import { checkTestDatabaseUrl } from './test-db-url';

/**
 * globalSetup suite db (K127, K129, K131, K132).
 * Urutan: pengaman URL -> migrate deploy -> cek drift. Pengaman gagal = error sebelum Prisma CLI jalan (nol query).
 */
export default async function globalSetup(): Promise<void> {
  const check = checkTestDatabaseUrl(...envPair());
  if (!check.ok) throw new Error(check.message);
  const where = `${check.host}:${check.port}`;

  const deploy = runPrisma(['migrate', 'deploy'], check.url);
  if (deploy.status !== 0) {
    throw new Error(`prisma migrate deploy gagal. ${friendlyHint(deploy.output, where, check.database)}\n${redact(deploy.output, check.url)}`);
  }

  const diff = runPrisma(
    ['migrate', 'diff', '--from-url', check.url, '--to-schema-datamodel', 'prisma/schema.prisma', '--exit-code'],
    check.url,
  );
  if (diff.status === 2) {
    throw new Error(`Skema dan migrasi tidak cocok, lihat docs/04-database.md\n${redact(diff.output, check.url)}`);
  }
  if (diff.status !== 0) {
    throw new Error(`prisma migrate diff gagal. ${friendlyHint(diff.output, where, check.database)}\n${redact(diff.output, check.url)}`);
  }
}

function envPair(): [string | undefined, string | undefined] {
  const env = readDbTestEnv();
  return [env.DATABASE_URL_TEST, env.DATABASE_URL];
}

/** Prisma CLI lokal dari lockfile (bukan npx), selalu dengan DATABASE_URL = url tes yang sudah lolos pengaman. */
function runPrisma(args: string[], testUrl: string): { status: number | null; output: string } {
  const result = spawnSync(process.execPath, [prismaCli(), ...args], {
    cwd: BACKEND_ROOT,
    env: { ...process.env, DATABASE_URL: testUrl },
    encoding: 'utf8',
  });
  if (result.error) throw new Error(`Prisma CLI tidak bisa dijalankan: ${result.error.message}`);
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}` };
}

function prismaCli(): string {
  let pkg: string;
  try {
    pkg = require.resolve('prisma/package.json', { paths: [BACKEND_ROOT] });
  } catch {
    throw new Error('Paket prisma lokal tidak ditemukan. Jalankan npm --prefix apps/backend install dulu');
  }
  const cli = join(dirname(pkg), 'build', 'index.js');
  if (!existsSync(cli)) throw new Error('Prisma CLI lokal tidak ditemukan. Jalankan npm --prefix apps/backend install dulu');
  return cli;
}

function friendlyHint(output: string, where: string, database: string): string {
  if (output.includes('P1001')) return `PostgreSQL tidak bisa dihubungi di ${where}. Nyalakan PostgreSQL atau npm run db:test:up.`;
  if (output.includes('P1003')) return `Database ${database} belum ada. Buat dulu dengan SQL di docs/cara-menjalankan.md.`;
  if (output.includes('P1000')) return 'User atau sandi PostgreSQL ditolak. Cek DATABASE_URL_TEST.';
  return 'Lihat keluaran Prisma di bawah.';
}

/** Sandi di URL tes tidak boleh ikut tercetak. */
function redact(output: string, testUrl: string): string {
  let password = '';
  try {
    password = decodeURIComponent(new URL(testUrl).password);
  } catch {
    password = '';
  }
  let text = output.split(testUrl).join('<DATABASE_URL_TEST>');
  if (password) text = text.split(password).join('***');
  return text;
}
