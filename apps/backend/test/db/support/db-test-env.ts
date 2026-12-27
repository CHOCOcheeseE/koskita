import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';

/** Akar apps/backend. */
export const BACKEND_ROOT = resolve(__dirname, '../../..');

/**
 * Nama env tempat db-env menyimpan DATABASE_URL asli sebelum ditimpa url tes (K130),
 * supaya berkas tes berikutnya tetap membandingkan dengan database utama, bukan dengan dirinya sendiri.
 */
export const MAIN_URL_SNAPSHOT = 'KOSKITA_DB_TEST_MAIN_URL';

/**
 * Sumber env suite db (K129): process.env dulu, lalu apps/backend/.env untuk yang belum ada.
 * Hanya DATABASE_URL_TEST dan DATABASE_URL yang diambil dari .env, dan process.env tidak diubah,
 * jadi batas laju dan rahasia JWT tetap dari test/support/env.ts.
 */
export function readDbTestEnv(): { DATABASE_URL_TEST?: string; DATABASE_URL?: string } {
  const file = resolve(BACKEND_ROOT, '.env');
  const fromFile: Record<string, string | undefined> = existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {};
  return {
    DATABASE_URL_TEST: process.env.DATABASE_URL_TEST ?? fromFile.DATABASE_URL_TEST,
    DATABASE_URL: process.env[MAIN_URL_SNAPSHOT] ?? process.env.DATABASE_URL ?? fromFile.DATABASE_URL,
  };
}
