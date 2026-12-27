import { checkResetTarget, databaseNameOf } from './test-db-url';

/**
 * Bagian Prisma yang dipakai `resetDatabase`. Dipisah dari db-app.ts supaya bisa dites di proyek unit
 * dengan Prisma tiruan tanpa memuat AppModule.
 */
export interface ResetClient {
  $queryRaw<T = unknown>(query: TemplateStringsArray, ...values: unknown[]): PromiseLike<T>;
  $executeRawUnsafe(query: string, ...values: unknown[]): PromiseLike<number>;
}

/** Tabel yang tidak boleh dikosongkan (K133): riwayat migrasi dan tabel acuan kategori Dompet. */
const KEEP_TABLES = ['_prisma_migrations', 'wallet_categories'];

/**
 * Kosongkan semua tabel aplikasi di schema public. Daftar dinamis supaya tabel baru ikut terhapus.
 * Sebelum membaca pg_tables, nama database yang benar-benar tersambung dicek dulu (K149):
 * harus berakhiran _test dan sama persis dengan nama di URL tes. Gagal = error, nol TRUNCATE.
 */
export async function resetDatabase(
  prisma: ResetClient,
  expected: string | null = databaseNameOf(process.env.DATABASE_URL),
): Promise<void> {
  const current = await prisma.$queryRaw<{ name: string }[]>`SELECT current_database() AS name`;
  const check = checkResetTarget(current[0]?.name ?? '', expected);
  if (!check.ok) throw new Error(check.message);

  const rows = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename`;
  const tables = rows.map((r) => r.tablename).filter((name) => !KEEP_TABLES.includes(name));
  if (tables.length === 0) return;
  const list = tables.map((name) => `"public"."${name.replace(/"/g, '""')}"`).join(', ');
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${list} RESTART IDENTITY CASCADE`);
}
