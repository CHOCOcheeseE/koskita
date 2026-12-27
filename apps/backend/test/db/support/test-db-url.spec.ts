import { checkResetTarget, checkTestDatabaseUrl, databaseNameOf, redact, requireTestDatabaseUrl } from './test-db-url';
import { resetDatabase, type ResetClient } from './reset-database';

/** Contoh uji bersama arsitektur 19.7. */
const MAIN = 'postgresql://koskita:koskita@localhost:5432/koskita?schema=public';
const OK_URL = 'postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public';

describe('checkTestDatabaseUrl (PMT-08, K128)', () => {
  it.each([undefined, '', '   '])('1. %p -> missing', (url) => {
    expect(checkTestDatabaseUrl(url, MAIN)).toEqual({
      ok: false,
      reason: 'missing',
      message: 'Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md',
    });
  });

  it('2. bukan url -> invalid', () => {
    expect(checkTestDatabaseUrl('bukan url', MAIN)).toEqual({
      ok: false,
      reason: 'invalid',
      message: 'DATABASE_URL_TEST bukan URL PostgreSQL yang valid',
    });
  });

  it('3. mysql:// -> invalid', () => {
    expect(checkTestDatabaseUrl('mysql://u:p@localhost:3306/koskita_test', MAIN)).toMatchObject({ ok: false, reason: 'invalid' });
  });

  it('4. database utama -> not_test dengan nama database', () => {
    expect(checkTestDatabaseUrl(MAIN, MAIN)).toEqual({
      ok: false,
      reason: 'not_test',
      message: 'Nama database di DATABASE_URL_TEST harus berakhiran _test (sekarang: koskita)',
    });
  });

  it('5. koskita_testing -> not_test', () => {
    expect(checkTestDatabaseUrl('postgresql://koskita:koskita@localhost:5432/koskita_testing', MAIN)).toMatchObject({
      ok: false,
      reason: 'not_test',
    });
  });

  it('6. koskita_test -> ok', () => {
    expect(checkTestDatabaseUrl(OK_URL, MAIN)).toEqual({
      ok: true,
      url: OK_URL,
      database: 'koskita_test',
      host: 'localhost',
      port: '5432',
    });
  });

  it('7. akhiran dicek tanpa peduli huruf besar', () => {
    expect(checkTestDatabaseUrl('postgresql://koskita:koskita@localhost:5432/KOSKITA_TEST', MAIN)).toMatchObject({ ok: true });
  });

  it('8. sama persis dengan DATABASE_URL -> same_as_main', () => {
    expect(checkTestDatabaseUrl(OK_URL, OK_URL)).toEqual({
      ok: false,
      reason: 'same_as_main',
      message: 'DATABASE_URL_TEST menunjuk database yang sama dengan DATABASE_URL. Tes ini mengosongkan tabel, pakai database terpisah',
    });
  });

  it('9. beda huruf host, port kosong, sandi, dan parameter tetap same_as_main', () => {
    expect(
      checkTestDatabaseUrl(
        'postgresql://koskita:x@LOCALHOST/koskita_test',
        'postgresql://koskita:y@localhost:5432/koskita_test?connect_timeout=5',
      ),
    ).toMatchObject({ ok: false, reason: 'same_as_main' });
  });

  it('9b. localhost dan 127.0.0.1 dianggap host yang sama', () => {
    expect(
      checkTestDatabaseUrl('postgresql://u:p@127.0.0.1:5432/koskita_test', 'postgresql://u:p@localhost:5432/Koskita_Test'),
    ).toMatchObject({ ok: false, reason: 'same_as_main' });
  });

  it('10. parameter host= -> unknown_param', () => {
    expect(checkTestDatabaseUrl('postgresql://koskita:koskita@localhost:5432/koskita_test?host=/tmp', MAIN)).toEqual({
      ok: false,
      reason: 'unknown_param',
      message: 'Parameter host tidak diizinkan di DATABASE_URL_TEST',
    });
  });

  it('11. schema selain public -> wrong_schema', () => {
    expect(checkTestDatabaseUrl('postgresql://koskita:koskita@localhost:5432/koskita_test?schema=lain', MAIN)).toEqual({
      ok: false,
      reason: 'wrong_schema',
      message: 'DATABASE_URL_TEST harus memakai schema=public',
    });
  });

  it('12. jalur Docker port 5433 tanpa DATABASE_URL -> ok', () => {
    expect(checkTestDatabaseUrl('postgresql://koskita:koskita@localhost:5433/koskita_test?schema=public', undefined)).toMatchObject({
      ok: true,
      port: '5433',
    });
  });

  it('parameter yang diizinkan lolos', () => {
    const url = 'postgresql://u:p@localhost:5432/koskita_test?schema=public&connection_limit=5&connect_timeout=5&pool_timeout=5&sslmode=disable';
    expect(checkTestDatabaseUrl(url, MAIN)).toMatchObject({ ok: true });
  });

  it('nama database ber-%-encoding di-decode sebelum dicek', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/koskita%5Ftest', MAIN)).toMatchObject({ ok: true, database: 'koskita_test' });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/koskita%5Ftest', 'postgresql://u:p@localhost/koskita_test')).toMatchObject({
      reason: 'same_as_main',
    });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/koskita%2', MAIN)).toMatchObject({ reason: 'invalid' });
  });

  it('postgres:// juga diterima; tanpa nama database -> invalid', () => {
    expect(checkTestDatabaseUrl('postgres://u:p@localhost/koskita_test', MAIN)).toMatchObject({ ok: true });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/', MAIN)).toMatchObject({ reason: 'invalid' });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/a/koskita_test', MAIN)).toMatchObject({ reason: 'invalid' });
  });

  it('urutan cek: parameter asing dilaporkan sebelum nama database', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost/koskita?host=/tmp', MAIN)).toMatchObject({ reason: 'unknown_param' });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost/koskita?schema=lain', MAIN)).toMatchObject({ reason: 'wrong_schema' });
  });

  it('tidak ada pesan yang memuat sandi', () => {
    const cases: [string | undefined, string | undefined][] = [
      ['bukan url', MAIN],
      ['postgresql://koskita:koskita@localhost:5432/koskita?schema=public', MAIN],
      ['postgresql://koskita:koskita@localhost:5432/koskita_test?host=/tmp', MAIN],
      ['postgresql://koskita:koskita@localhost:5432/koskita_test?schema=lain', MAIN],
      [OK_URL, OK_URL],
      ['postgresql://koskita:RahasiaSekali@localhost/koskita_testing', MAIN],
    ];
    for (const [testUrl, mainUrl] of cases) {
      const r = checkTestDatabaseUrl(testUrl, mainUrl);
      expect(r.ok).toBe(false);
      if (!r.ok) {
        expect(r.message).not.toContain('koskita:koskita');
        expect(r.message).not.toContain('RahasiaSekali');
      }
    }
  });
});

describe('requireTestDatabaseUrl', () => {
  it('lempar Error berisi pesan kalau ditolak', () => {
    expect(() => requireTestDatabaseUrl({ DATABASE_URL: MAIN })).toThrow('Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md');
    expect(() => requireTestDatabaseUrl({ DATABASE_URL_TEST: MAIN, DATABASE_URL: MAIN })).toThrow(/harus berakhiran _test/);
    expect(() => requireTestDatabaseUrl({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: OK_URL })).toThrow(/database yang sama/);
  });

  it('balas url tes (sudah di-trim) kalau lolos', () => {
    expect(requireTestDatabaseUrl({ DATABASE_URL_TEST: `  ${OK_URL} `, DATABASE_URL: MAIN })).toBe(OK_URL);
  });
});

/** Contoh uji bersama arsitektur 20.7 C (PMT-13, K149, K150). */
describe('databaseNameOf', () => {
  it('nama hasil decode, apa adanya', () => {
    expect(databaseNameOf('postgresql://u:p@h:5432/koskita%5Ftest?schema=public')).toBe('koskita_test');
    expect(databaseNameOf('postgresql://u:p@h/KOSKITA_TEST')).toBe('KOSKITA_TEST');
  });

  it('url tidak valid atau tanpa nama -> null', () => {
    expect(databaseNameOf('bukan url')).toBeNull();
    expect(databaseNameOf('postgresql://u:p@h:5432/')).toBeNull();
    expect(databaseNameOf(undefined)).toBeNull();
  });
});

describe('checkResetTarget', () => {
  it.each<[string, string | null, { ok: true } | { ok: false; reason: string }]>([
    ['koskita_test', 'koskita_test', { ok: true }],
    ['koskita', 'koskita_test', { ok: false, reason: 'not_test' }],
    ['koskita', 'koskita', { ok: false, reason: 'not_test' }],
    ['lain_test', 'koskita_test', { ok: false, reason: 'mismatch' }],
    ['KOSKITA_TEST', 'KOSKITA_TEST', { ok: true }],
    ['koskita_test', 'KOSKITA_TEST', { ok: false, reason: 'mismatch' }],
    ['koskita_test', null, { ok: false, reason: 'no_expected' }],
  ])('%s vs %s', (actual, expected, want) => {
    expect(checkResetTarget(actual, expected)).toMatchObject(want);
  });

  it('pesan persis sesuai arsitektur 20.4', () => {
    expect(checkResetTarget('x_test', null)).toEqual({
      ok: false,
      reason: 'no_expected',
      message: 'resetDatabase dibatalkan: nama database tes tidak terbaca dari DATABASE_URL',
    });
    expect(checkResetTarget('koskita', 'koskita_test')).toEqual({
      ok: false,
      reason: 'not_test',
      message: 'resetDatabase dibatalkan: database koskita tidak berakhiran _test',
    });
    expect(checkResetTarget('lain_test', 'koskita_test')).toEqual({
      ok: false,
      reason: 'mismatch',
      message: 'resetDatabase dibatalkan: terhubung ke lain_test, padahal URL tes menunjuk koskita_test',
    });
  });
});

describe('resetDatabase dengan Prisma tiruan', () => {
  function fakePrisma(current: string) {
    const queries: string[] = [];
    return {
      queries,
      // Generik $queryRaw<T> tidak bisa dipenuhi jest.fn biasa, jadi tipenya disamakan lewat cast.
      $queryRaw: (async (strings: TemplateStringsArray) => {
        const sql = strings.join('?');
        queries.push(sql);
        if (sql.includes('current_database()')) return [{ name: current }];
        return [{ tablename: '_prisma_migrations' }, { tablename: 'users' }, { tablename: 'wallet_categories' }];
      }) as unknown as ResetClient['$queryRaw'],
      $executeRawUnsafe: jest.fn(async () => 0),
    };
  }

  it('8. current_database() = koskita -> error, pg_tables tidak dibaca, TRUNCATE tidak dipanggil', async () => {
    const prisma = fakePrisma('koskita');
    await expect(resetDatabase(prisma, 'koskita_test')).rejects.toThrow('resetDatabase dibatalkan: database koskita tidak berakhiran _test');
    expect(prisma.queries.some((q) => q.includes('pg_tables'))).toBe(false);
    expect(prisma.$executeRawUnsafe).not.toHaveBeenCalled();
  });

  it('lain_test padahal URL tes koskita_test -> error, TRUNCATE tidak dipanggil', async () => {
    const prisma = fakePrisma('lain_test');
    await expect(resetDatabase(prisma, 'koskita_test')).rejects.toThrow(/terhubung ke lain_test/);
    expect(prisma.$executeRawUnsafe).not.toHaveBeenCalled();
  });

  it('9. current_database() = koskita_test dan cocok -> TRUNCATE sekali, tabel acuan tidak ikut', async () => {
    const prisma = fakePrisma('koskita_test');
    await resetDatabase(prisma, 'koskita_test');
    expect(prisma.queries[0]).toContain('current_database()');
    expect(prisma.$executeRawUnsafe).toHaveBeenCalledTimes(1);
    expect(prisma.$executeRawUnsafe).toHaveBeenCalledWith('TRUNCATE TABLE "public"."users" RESTART IDENTITY CASCADE');
  });
});

/** Contoh uji bersama arsitektur 20.7 D (PMT-13, K148). */
describe('redact', () => {
  const URL_TEST = 'postgresql://koskita:S%40ndi%23Rahasia@localhost:5432/koskita_test';

  it('1. URL utuh -> tidak ada URL, sandi ter-encode, atau sandi decode', () => {
    const out = redact(`gagal: ${URL_TEST} selesai`, URL_TEST);
    expect(out).toBe('gagal: <DATABASE_URL_TEST> selesai');
    for (const s of [URL_TEST, 'S%40ndi%23Rahasia', 'S@ndi#Rahasia']) expect(out).not.toContain(s);
  });

  it('2. sandi ter-encode saja -> disamarkan (QA-PMT-08)', () => {
    expect(redact('sandi S%40ndi%23Rahasia ditolak', URL_TEST)).toBe('sandi *** ditolak');
  });

  it('3. sandi decode saja -> disamarkan', () => {
    expect(redact('sandi S@ndi#Rahasia ditolak', URL_TEST)).toBe('sandi *** ditolak');
  });

  it('4. URL tanpa sandi -> tidak error, teks lain utuh', () => {
    const url = 'postgresql://koskita@localhost/koskita_test';
    expect(redact('host localhost tidak jawab', url)).toBe('host localhost tidak jawab');
    expect(redact(`url ${url}`, url)).toBe('url <DATABASE_URL_TEST>');
  });

  it('URL rusak tidak membuat crash', () => {
    expect(redact('teks biasa', 'bukan url')).toBe('teks biasa');
  });
});
