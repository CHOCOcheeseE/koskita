import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../../src/app.module';
import { configureApp } from '../../../src/app.setup';
import { PrismaService } from '../../../src/common/data/prisma.service';
import { CLOCK, FixedClock } from '../../../src/common/domain/clock';
import { DEFAULT_NOW } from '../../support/app';

export { DEFAULT_NOW, expectError, registerUser } from '../../support/app';
export type { Session } from '../../support/app';

export interface DbTestApp {
  app: INestApplication;
  http: ReturnType<typeof request>;
  clock: FixedClock;
  /** Dari app.get(PrismaService), untuk reset dan cek nilai kolom. */
  prisma: PrismaService;
  close(): Promise<void>;
}

/**
 * AppModule asli ke PostgreSQL tes (K134). Hanya CLOCK yang ditimpa; PrismaService,
 * HEALTH_CHECKER, dan semua repository tetap versi Prisma.
 */
export async function createDbTestApp(now: Date = DEFAULT_NOW): Promise<DbTestApp> {
  const clock = new FixedClock(now);
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(CLOCK)
    .useValue(clock)
    .compile();

  // Log error tetap tampil supaya error Prisma di balik respons 500 kelihatan saat smoke test.
  const app = moduleRef.createNestApplication({ logger: ['error'] });
  configureApp(app);
  await app.init();

  return {
    app,
    http: request(app.getHttpServer()),
    clock,
    prisma: app.get(PrismaService),
    close: () => app.close(),
  };
}

/** Tabel yang tidak boleh dikosongkan (K133): riwayat migrasi dan tabel acuan kategori Dompet. */
const KEEP_TABLES = ['_prisma_migrations', 'wallet_categories'];

/** Kosongkan semua tabel aplikasi di schema public. Daftar dinamis supaya tabel baru ikut terhapus. */
export async function resetDatabase(prisma: PrismaService): Promise<void> {
  const rows = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename`;
  const tables = rows.map((r) => r.tablename).filter((name) => !KEEP_TABLES.includes(name));
  if (tables.length === 0) return;
  const list = tables.map((name) => `"public"."${name.replace(/"/g, '""')}"`).join(', ');
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${list} RESTART IDENTITY CASCADE`);
}
