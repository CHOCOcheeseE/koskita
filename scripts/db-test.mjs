// PostgreSQL sekali pakai untuk smoke test (npm run test:db), lewat Docker.
//   node scripts/db-test.mjs up     -> nyalakan PostgreSQL koskita_test di port 5434, tunggu sampai sehat
//   node scripts/db-test.mjs down   -> matikan dan hapus volumenya
//
// Selalu memakai project compose terpisah "koskita-test" (volume sendiri), jadi
// tidak pernah menyentuh volume database koskita milik project "koskita".
// Docker tidak wajib: tanpa Docker, pakai Jalur A di docs/cara-menjalankan.md.
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const COMPOSE_FILE = join(ROOT, 'infra', 'docker-compose.yml');
const PROJECT = 'koskita-test';
// 5434, bukan 5433: port 5433 dipakai PostgreSQL project "koskita" (docker compose biasa),
// jadi keduanya bisa jalan bersamaan tanpa bentrok.
const PORT = '5434';
const DATABASE = 'koskita_test';
const TEST_URL = `postgresql://koskita:koskita@localhost:${PORT}/${DATABASE}?schema=public`;

const action = process.argv[2];
if (action !== 'up' && action !== 'down') {
  fail('Pakai: node scripts/db-test.mjs up | down');
}

if (!commandWorks(['--version'])) {
  fail(
    'Docker tidak ditemukan (perintah "docker --version" gagal).\n' +
      'Tidak apa-apa: pakai Jalur A (PostgreSQL Windows) di docs/cara-menjalankan.md,\n' +
      'bagian "Smoke test ke PostgreSQL asli".',
  );
}
if (!commandWorks(['compose', 'version'])) {
  fail(
    'Docker ada, tapi "docker compose" (Compose v2) tidak tersedia atau Docker Desktop belum jalan.\n' +
      'Buka Docker Desktop dulu, atau pakai Jalur A di docs/cara-menjalankan.md.',
  );
}
if (!commandWorks(['info'])) {
  fail(
    'Docker terpasang, tapi mesinnya belum jalan (Docker Desktop belum dibuka).\n' +
      'Buka Docker Desktop, tunggu sampai statusnya "running", lalu ulangi.\n' +
      'Atau pakai Jalur A (PostgreSQL Windows) di docs/cara-menjalankan.md.',
  );
}

const base = ['compose', '-p', PROJECT, '-f', COMPOSE_FILE];
const env = {
  ...process.env,
  POSTGRES_USER: 'koskita',
  POSTGRES_PASSWORD: 'koskita',
  POSTGRES_DB: DATABASE,
  POSTGRES_PORT: PORT,
  // compose meminta variabel ini walau layanan backend tidak dinyalakan.
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'smoke-test-tidak-memakai-backend-container',
};

if (action === 'up') {
  const ok = run([...base, 'up', '-d', '--wait', 'db']);
  if (!ok) {
    fail(
      `PostgreSQL tes gagal dinyalakan. Cek apakah port ${PORT} sudah dipakai program lain\n` +
        `(lihat keluaran docker di atas), lalu coba lagi.`,
    );
  }
  console.log('');
  console.log(`PostgreSQL tes siap di localhost:${PORT} (project ${PROJECT}, database ${DATABASE}).`);
  console.log('Isi baris ini di apps/backend/.env (atau set di terminal), lalu npm run test:db:');
  console.log('');
  console.log(`DATABASE_URL_TEST="${TEST_URL}"`);
  console.log('');
  console.log('Selesai? npm run db:test:down (menghapus database tes ini).');
} else {
  const ok = run([...base, 'down', '-v']);
  if (!ok) fail('Gagal mematikan PostgreSQL tes. Coba lagi setelah Docker Desktop jalan.');
  console.log(`PostgreSQL tes (project ${PROJECT}) sudah dimatikan dan volumenya dihapus.`);
}

function commandWorks(args) {
  const result = spawnSync('docker', args, { stdio: 'ignore' });
  return !result.error && result.status === 0;
}

function run(args) {
  const result = spawnSync('docker', args, { cwd: ROOT, env, stdio: 'inherit' });
  return !result.error && result.status === 0;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
