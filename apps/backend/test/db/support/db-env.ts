// setupFiles suite db (K127, K130). Jalan sebelum berkas tes memuat AppModule atau @prisma/client.
// Hanya modul tanpa Prisma yang di-import di sini; env.ts dimuat lewat require setelah DATABASE_URL ditimpa.
import { MAIN_URL_SNAPSHOT, readDbTestEnv } from './db-test-env';
import { requireTestDatabaseUrl } from './test-db-url';

const env = readDbTestEnv();
const testUrl = requireTestDatabaseUrl(env);

if (process.env[MAIN_URL_SNAPSHOT] === undefined) process.env[MAIN_URL_SNAPSHOT] = env.DATABASE_URL ?? '';
process.env.DATABASE_URL = testUrl;

// `import` akan diangkat ke atas dan jalan sebelum DATABASE_URL ditimpa, jadi sengaja pakai require.
// eslint-disable-next-line @typescript-eslint/no-require-imports
require('../../support/env');
