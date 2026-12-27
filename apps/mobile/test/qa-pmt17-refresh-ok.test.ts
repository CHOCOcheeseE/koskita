import { ApiClient } from '../src/data/api/client';
import type { StoredTokens, TokenStorage } from '../src/data/api/token-storage';
import { AppError } from '../src/domain/shared/errors';

// QA (Gilang) PMT-17: pasangan "ok" dari contoh uji 21.6 D no. 2.
// No. 2 menjaga refresh basi yang GAGAL agar tidak menghapus sesi baru.
// Di sini refresh basi yang BERHASIL: hasilnya tidak boleh menimpa sesi yang berganti
// selama refresh berjalan (keluar manual, atau masuk lagi dengan akun lain).
// PMT-23 (K165, K166): contoh uji arsitektur 22.6 A.

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const expired = () => json(401, { error: { code: 'TOKEN_EXPIRED', message: 'x' } });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const A1: StoredTokens = { accessToken: 'akses-A1', refreshToken: 'rA1' };
const A1b: StoredTokens = { accessToken: 'akses-A1b', refreshToken: 'rA1b' };
const B1: StoredTokens = { accessToken: 'akses-B1', refreshToken: 'rB1' };

function memoryTokens(initial: StoredTokens | null) {
  let current = initial;
  const counts = { save: 0, clear: 0 };
  let failGet = false;
  return {
    get: async () => {
      if (failGet) throw new Error('penyimpanan rusak');
      return current;
    },
    save: async (t: StoredTokens) => {
      counts.save += 1;
      current = t;
    },
    clear: async () => {
      counts.clear += 1;
      current = null;
    },
    peek: () => current,
    counts,
    breakGet: () => {
      failGet = true;
    },
  };
}

function counter() {
  let n = 0;
  const fn = () => {
    n += 1;
  };
  return Object.assign(fn, { count: () => n });
}

type Call = { url: string; auth: string | undefined };

function fakeFetch(handler: (url: string, init: RequestInit) => Response | Promise<Response>) {
  const original = globalThis.fetch;
  const calls: Call[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, auth: ((init.headers ?? {}) as Record<string, string>).Authorization });
    return handler(url, init);
  }) as typeof fetch;
  return { calls, restore: () => (globalThis.fetch = original) };
}

async function rejection(p: Promise<unknown>): Promise<unknown> {
  try {
    await p;
  } catch (e) {
    return e;
  }
  return undefined;
}

describe('QA-PMT17-01: refresh basi yang berhasil tidak boleh menimpa sesi yang sudah berganti', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  const client = (tokens: ReturnType<typeof memoryTokens>, onSessionExpired: () => void = () => undefined) =>
    new ApiClient({
      baseUrl: 'http://localhost:3000',
      tokens: tokens as unknown as TokenStorage,
      onSessionExpired,
    });

  /** Refresh rA1 lambat; selama itu `during` dijalankan, lalu server membalas token baru untuk akun A. */
  function slowRefreshOk(during: () => Promise<void>) {
    const fake = fakeFetch(async (url, init) => {
      if (url.endsWith('/v1/auth/refresh')) {
        await during();
        await sleep(10);
        return json(200, { accessToken: 'akses-A2', refreshToken: 'rA2', expiresIn: 900 });
      }
      const auth = ((init.headers ?? {}) as Record<string, string>).Authorization;
      return auth === 'Bearer akses-A1' ? expired() : json(200, { id: 'u' });
    });
    restore = fake.restore;
    return fake;
  }

  it('masuk lagi sebagai akun B selagi refresh akun A berjalan -> sesi B tetap', async () => {
    const tokens = memoryTokens(A1);
    const onExpired = counter();
    slowRefreshOk(() => tokens.save(B1));
    const err = await rejection(client(tokens, onExpired).request('GET', '/v1/me'));
    // PMT-23 (K165): token hasil refresh rA1 dibuang karena sesi sudah berganti.
    expect(tokens.peek()).toEqual(B1);
    expect(err instanceof AppError).toBe(true);
    expect((err as AppError).code).toBe('SESSION_EXPIRED');
    expect(onExpired.count()).toBe(0);
  });

  it('keluar manual selagi refresh berjalan -> sesi tetap kosong', async () => {
    const tokens = memoryTokens(A1);
    const onExpired = counter();
    slowRefreshOk(() => tokens.clear());
    const err = await rejection(client(tokens, onExpired).request('GET', '/v1/me'));
    // PMT-23 (K165): sesi A tidak hidup lagi setelah tombol Keluar.
    expect(tokens.peek()).toBeNull();
    expect((err as AppError).code).toBe('SESSION_EXPIRED');
    expect(onExpired.count()).toBe(0);
  });

  it('kontrol: refresh dari sesi yang sama tetap menyimpan token baru', async () => {
    const tokens = memoryTokens(A1);
    const fake = slowRefreshOk(async () => undefined);
    const res = await client(tokens).request('GET', '/v1/me');
    expect(tokens.peek()).toEqual({ accessToken: 'akses-A2', refreshToken: 'rA2' });
    expect(res).toEqual({ id: 'u' });
    // Request asal diulang tepat sekali dengan token baru.
    expect(fake.calls.filter((c) => c.url.endsWith('/v1/me')).map((c) => c.auth)).toEqual([
      'Bearer akses-A1',
      'Bearer akses-A2',
    ]);
  });

  it('PMT-23 no. 3: dua 401 bersamaan dari A lalu masuk sebagai B -> satu refresh, tanpa akses-A2', async () => {
    const tokens = memoryTokens(A1);
    const onExpired = counter();
    const fake = slowRefreshOk(() => tokens.save(B1));
    const api = client(tokens, onExpired);
    const [e1, e2] = await Promise.all([
      rejection(api.request('GET', '/v1/me')),
      rejection(api.request('GET', '/v1/home/today')),
    ]);
    expect(fake.calls.filter((c) => c.url.endsWith('/v1/auth/refresh'))).toHaveLength(1);
    expect(tokens.peek()).toEqual(B1);
    expect(fake.calls.some((c) => c.auth === 'Bearer akses-A2')).toBe(false);
    expect((e1 as AppError).code).toBe('SESSION_EXPIRED');
    expect((e2 as AppError).code).toBe('SESSION_EXPIRED');
    expect(onExpired.count()).toBe(0);
  });

  it('keluar lalu masuk lagi ke akun yang sama (refresh token beda) -> token hasil rA1 tetap dibuang', async () => {
    const tokens = memoryTokens(A1);
    slowRefreshOk(async () => {
      await tokens.clear();
      await tokens.save(A1b);
    });
    const err = await rejection(client(tokens).request('GET', '/v1/me'));
    expect(tokens.peek()).toEqual(A1b);
    expect((err as AppError).code).toBe('SESSION_EXPIRED');
  });

  it('penyimpanan gagal dibaca saat cek ulang -> tanpa save, tanpa clear, tanpa callback', async () => {
    const tokens = memoryTokens(A1);
    const onExpired = counter();
    const fake = fakeFetch(async (url, init) => {
      if (url.endsWith('/v1/auth/refresh')) {
        tokens.breakGet();
        return json(200, { accessToken: 'akses-A2', refreshToken: 'rA2', expiresIn: 900 });
      }
      const auth = ((init.headers ?? {}) as Record<string, string>).Authorization;
      return auth === 'Bearer akses-A1' ? expired() : json(200, { id: 'u' });
    });
    restore = fake.restore;
    const err = await rejection(client(tokens, onExpired).request('GET', '/v1/me'));
    expect((err as AppError).code).toBe('SESSION_EXPIRED');
    expect(tokens.counts.save).toBe(0);
    expect(tokens.counts.clear).toBe(0);
    expect(onExpired.count()).toBe(0);
    expect(tokens.peek()).toEqual(A1);
  });
});
