/**
 * QA (Gilang) untuk lapisan tes DB asli (arsitektur 19, K126-K132).
 * Jalan di proyek unit tanpa PostgreSQL: Prisma CLI dan pembaca env di-mock.
 */
import { checkTestDatabaseUrl } from './test-db-url';

const MAIN = 'postgresql://koskita:koskita@localhost:5432/koskita?schema=public';
const OK_URL = 'postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public';

type SpawnCall = [string, string[], { cwd: string; env: Record<string, string | undefined>; encoding: string }];

interface Loaded {
  globalSetup: () => Promise<void>;
  spawnSync: jest.Mock;
  backendRoot: string;
}

/** Muat global-setup dengan env dan hasil Prisma CLI palsu. */
function loadGlobalSetup(
  env: { DATABASE_URL_TEST?: string; DATABASE_URL?: string },
  results: { status: number | null; stdout?: string; stderr?: string }[] = [{ status: 0 }, { status: 0 }],
): Loaded {
  let loaded!: Loaded;
  jest.isolateModules(() => {
    const queue = [...results];
    const spawnSync = jest.fn(() => {
      const r = queue.shift() ?? { status: 0 };
      return { status: r.status, stdout: r.stdout ?? '', stderr: r.stderr ?? '', error: undefined };
    });
    jest.doMock('node:child_process', () => ({ spawnSync }));
    const real = jest.requireActual('./db-test-env');
    jest.doMock('./db-test-env', () => ({ ...real, readDbTestEnv: () => env }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('./global-setup');
    loaded = { globalSetup: mod.default, spawnSync, backendRoot: real.BACKEND_ROOT };
  });
  return loaded;
}

afterEach(() => {
  jest.resetModules();
  jest.dontMock('node:child_process');
  jest.dontMock('./db-test-env');
});

describe('QA global-setup: pengaman jalan sebelum Prisma CLI (K127, nol query)', () => {
  const rejected: [string, { DATABASE_URL_TEST?: string; DATABASE_URL?: string }, string | RegExp][] = [
    ['missing', { DATABASE_URL: MAIN }, 'Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md'],
    ['invalid', { DATABASE_URL_TEST: 'bukan url', DATABASE_URL: MAIN }, 'DATABASE_URL_TEST bukan URL PostgreSQL yang valid'],
    ['unknown_param', { DATABASE_URL_TEST: `${OK_URL}&host=/tmp`, DATABASE_URL: MAIN }, 'Parameter host tidak diizinkan di DATABASE_URL_TEST'],
    ['wrong_schema', { DATABASE_URL_TEST: OK_URL.replace('public', 'lain'), DATABASE_URL: MAIN }, 'DATABASE_URL_TEST harus memakai schema=public'],
    ['not_test', { DATABASE_URL_TEST: MAIN, DATABASE_URL: MAIN }, /harus berakhiran _test \(sekarang: koskita\)/],
    ['same_as_main', { DATABASE_URL_TEST: OK_URL, DATABASE_URL: OK_URL }, /database yang sama dengan DATABASE_URL/],
  ];

  it.each(rejected)('%s -> error berpesan, spawnSync tidak pernah dipanggil', async (_reason, env, message) => {
    const { globalSetup, spawnSync } = loadGlobalSetup(env);
    await expect(globalSetup()).rejects.toThrow(message);
    expect(spawnSync).toHaveBeenCalledTimes(0);
  });
});

describe('QA global-setup: semua pemanggilan Prisma memakai url tes (K131, 19.8 no. 7)', () => {
  const originalDbUrl = process.env.DATABASE_URL;
  afterEach(() => {
    if (originalDbUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = originalDbUrl;
  });

  it('DATABASE_URL di shell menunjuk koskita, tetapi deploy dan diff tetap diberi env url tes', async () => {
    process.env.DATABASE_URL = MAIN;
    const { globalSetup, spawnSync, backendRoot } = loadGlobalSetup({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN });
    await globalSetup();

    expect(spawnSync).toHaveBeenCalledTimes(2);
    const calls = spawnSync.mock.calls as unknown as SpawnCall[];
    for (const [cmd, args, opts] of calls) {
      expect(cmd).toBe(process.execPath);
      expect(args[0].replace(/\\/g, '/')).toMatch(/node_modules\/prisma\/build\/index\.js$/);
      expect(args.join(' ')).not.toContain('npx');
      expect(opts.cwd).toBe(backendRoot);
      expect(opts.env.DATABASE_URL).toBe(OK_URL);
    }
    expect(calls[0][1].slice(1)).toEqual(['migrate', 'deploy']);
    expect(calls[1][1].slice(1)).toEqual([
      'migrate',
      'diff',
      '--from-url',
      OK_URL,
      '--to-schema-datamodel',
      'prisma/schema.prisma',
      '--exit-code',
    ]);
  });

  it('url tes ber-spasi di-trim sebelum dikirim ke Prisma', async () => {
    const { globalSetup, spawnSync } = loadGlobalSetup({ DATABASE_URL_TEST: `  ${OK_URL}\n`, DATABASE_URL: MAIN });
    await globalSetup();
    const calls = spawnSync.mock.calls as unknown as SpawnCall[];
    expect(calls.map((c) => c[2].env.DATABASE_URL)).toEqual([OK_URL, OK_URL]);
  });

  it('deploy gagal -> diff tidak dijalankan', async () => {
    const { globalSetup, spawnSync } = loadGlobalSetup({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN }, [
      { status: 1, stderr: "Error: P1001: Can't reach database server at `localhost:5432`" },
    ]);
    await expect(globalSetup()).rejects.toThrow('PostgreSQL tidak bisa dihubungi di localhost:5432');
    expect(spawnSync).toHaveBeenCalledTimes(1);
  });

  it('P1003 -> arahkan ke SQL di panduan dengan nama database', async () => {
    const { globalSetup } = loadGlobalSetup({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN }, [
      { status: 1, stderr: 'Error: P1003: Database `koskita_test` does not exist' },
    ]);
    await expect(globalSetup()).rejects.toThrow('Database koskita_test belum ada');
  });

  it('diff keluar 2 -> pesan drift persis K132', async () => {
    const { globalSetup } = loadGlobalSetup({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN }, [
      { status: 0 },
      { status: 2, stdout: '[+] Added column `x`' },
    ]);
    await expect(globalSetup()).rejects.toThrow('Skema dan migrasi tidak cocok, lihat docs/04-database.md');
  });

  it('diff diakhiri sinyal (status null) -> gagal, tidak dianggap bersih', async () => {
    const { globalSetup } = loadGlobalSetup({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN }, [{ status: 0 }, { status: null }]);
    await expect(globalSetup()).rejects.toThrow('prisma migrate diff gagal');
  });

  it('sandi di keluaran Prisma disamarkan', async () => {
    const url = 'postgresql://koskita:SandiRahasia9@localhost:5432/koskita_test?schema=public';
    const { globalSetup } = loadGlobalSetup({ DATABASE_URL_TEST: url, DATABASE_URL: MAIN }, [
      { status: 1, stderr: `gagal konek ${url} (sandi SandiRahasia9)` },
    ]);
    const err = await globalSetup().then(
      () => null,
      (e: Error) => e,
    );
    expect(err?.message).toContain('<DATABASE_URL_TEST>');
    expect(err?.message).not.toContain('SandiRahasia9');
  });

  // QA-PMT-08 (rendah): sandi yang mengandung karakter khusus ditulis %-encoded di URL. redact() hanya
  // mengganti URL utuh (persis, dengan query) dan sandi versi ter-decode, jadi bentuk %-encoded lolos.
  it.failing('QA-PMT-08: sandi ber-%-encoding di keluaran Prisma (URL tanpa query) tetap disamarkan', async () => {
    const url = 'postgresql://koskita:S%40ndi%23Rahasia@localhost:5432/koskita_test?schema=public';
    const echoed = 'postgresql://koskita:S%40ndi%23Rahasia@localhost:5432/koskita_test';
    const { globalSetup } = loadGlobalSetup({ DATABASE_URL_TEST: url, DATABASE_URL: MAIN }, [
      { status: 1, stderr: `Error: P1013: The provided database string is invalid. ${echoed}` },
    ]);
    const err = await globalSetup().then(
      () => null,
      (e: Error) => e,
    );
    expect(err?.message).not.toContain('S%40ndi%23Rahasia');
  });
});

describe('QA db-env (setupFiles, K127/K130)', () => {
  const saved = { ...process.env };
  afterEach(() => {
    for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k];
    Object.assign(process.env, saved);
  });

  function loadDbEnv(env: { DATABASE_URL_TEST?: string; DATABASE_URL?: string }): void {
    jest.isolateModules(() => {
      const real = jest.requireActual('./db-test-env');
      jest.doMock('./db-test-env', () => ({ ...real, readDbTestEnv: () => env }));
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require('./db-env');
    });
  }

  it('ditolak -> lempar error dan DATABASE_URL tidak ditimpa', () => {
    process.env.DATABASE_URL = MAIN;
    delete process.env.KOSKITA_DB_TEST_MAIN_URL;
    expect(() => loadDbEnv({ DATABASE_URL_TEST: MAIN, DATABASE_URL: MAIN })).toThrow(/berakhiran _test/);
    expect(process.env.DATABASE_URL).toBe(MAIN);
    expect(process.env.KOSKITA_DB_TEST_MAIN_URL).toBeUndefined();
  });

  it('lolos -> DATABASE_URL = url tes (env.ts tidak mengembalikannya), url utama disimpan di snapshot', () => {
    process.env.DATABASE_URL = MAIN;
    delete process.env.KOSKITA_DB_TEST_MAIN_URL;
    loadDbEnv({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN });
    expect(process.env.DATABASE_URL).toBe(OK_URL);
    expect(process.env.KOSKITA_DB_TEST_MAIN_URL).toBe(MAIN);
    // env.ts ikut termuat: batas laju dinaikkan untuk suite.
    expect(process.env.BILL_THROTTLE_LIMIT).toBeDefined();
  });
});

describe('QA readDbTestEnv (K129: process.env menang atas .env)', () => {
  const saved = { ...process.env };
  afterEach(() => {
    for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k];
    Object.assign(process.env, saved);
  });

  it('nilai dari shell menang; snapshot url utama menang atas DATABASE_URL yang sudah ditimpa', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { readDbTestEnv, MAIN_URL_SNAPSHOT } = jest.requireActual('./db-test-env');
    process.env.DATABASE_URL_TEST = OK_URL;
    process.env.DATABASE_URL = OK_URL; // sudah ditimpa db-env
    process.env[MAIN_URL_SNAPSHOT] = MAIN;
    expect(readDbTestEnv()).toEqual({ DATABASE_URL_TEST: OK_URL, DATABASE_URL: MAIN });
  });
});

describe('QA checkTestDatabaseUrl: kasus tepi tambahan', () => {
  it('schema ganda yang salah satunya bukan public -> wrong_schema', () => {
    expect(checkTestDatabaseUrl(`${OK_URL}&schema=lain`, MAIN)).toMatchObject({ reason: 'wrong_schema' });
  });

  it('nama parameter peka huruf besar: Schema / HOST -> unknown_param', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost/koskita_test?Schema=public', MAIN)).toMatchObject({ reason: 'unknown_param' });
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost/koskita_test?HOST=/tmp', MAIN)).toMatchObject({ reason: 'unknown_param' });
  });

  it('akhiran _test di fragment (#) tidak menipu pengaman', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/koskita#_test', MAIN)).toMatchObject({ reason: 'not_test' });
  });

  it('akhiran _test di query tidak menipu pengaman', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5432/koskita?schema=public&x=_test', MAIN)).toMatchObject({
      reason: 'unknown_param',
    });
  });

  it('postgres:// vs postgresql:// ke database yang sama -> same_as_main', () => {
    expect(checkTestDatabaseUrl('postgres://a:b@localhost/koskita_test', 'postgresql://c:d@localhost:5432/koskita_test')).toMatchObject({
      reason: 'same_as_main',
    });
  });

  it('[::1] dan localhost dianggap host yang sama', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@[::1]:5432/koskita_test', 'postgresql://u:p@localhost/koskita_test')).toMatchObject({
      reason: 'same_as_main',
    });
  });

  it('port berawalan nol (05432) sama dengan 5432', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:05432/koskita_test', 'postgresql://u:p@localhost/koskita_test')).toMatchObject({
      reason: 'same_as_main',
    });
  });

  it('beda port -> boleh (jalur Docker berdampingan dengan PostgreSQL Windows)', () => {
    expect(checkTestDatabaseUrl('postgresql://u:p@localhost:5433/koskita_test', 'postgresql://u:p@localhost:5432/koskita_test')).toMatchObject({
      ok: true,
    });
  });

  it('DATABASE_URL utama rusak tidak membuat crash; url tes valid tetap lolos', () => {
    expect(checkTestDatabaseUrl(OK_URL, 'bukan url')).toMatchObject({ ok: true });
  });

  it('pesan not_test tidak memuat sandi walau sandi mirip nama database', () => {
    const r = checkTestDatabaseUrl('postgresql://koskita:koskita_prod_pw@localhost/koskita', MAIN);
    expect(r).toMatchObject({ reason: 'not_test' });
    if (!r.ok) expect(r.message).not.toContain('koskita_prod_pw');
  });

  it('nama database sangat panjang tidak membuat crash', () => {
    const long = `${'a'.repeat(5000)}_test`;
    expect(checkTestDatabaseUrl(`postgresql://u:p@localhost/${long}`, MAIN)).toMatchObject({ ok: true });
  });
});
