import { checkTestDatabaseUrl, requireTestDatabaseUrl } from './test-db-url';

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
