import { ApiClient } from '../src/data/api/client';
import { isSameSession, type SentWith } from '../src/data/api/session-match';
import type { StoredTokens, TokenStorage } from '../src/data/api/token-storage';

// PMT-17 / PMT-18: contoh uji docs/02-arsitektur.md bagian 21.6 B dan D.

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const unauth = () => json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } });
const expired = () => json(401, { error: { code: 'TOKEN_EXPIRED', message: 'x' } });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const S1: StoredTokens = { accessToken: 'akses-1', refreshToken: 'r1' };
const S2: StoredTokens = { accessToken: 'akses-2', refreshToken: 'r2' };

describe('isSameSession (21.6 B)', () => {
  const cases: [StoredTokens | null, SentWith, boolean][] = [
    [null, { accessToken: 'akses-1' }, false],
    [S1, null, false],
    [S1, { accessToken: 'akses-1' }, true],
    [S2, { accessToken: 'akses-1' }, false],
    [S2, { refreshToken: 'r1' }, false],
    [S1, { refreshToken: 'r1' }, true],
  ];
  cases.forEach(([current, sent, expected], i) => {
    it(`no. ${i + 1}: ${JSON.stringify(current)} vs ${JSON.stringify(sent)} -> ${expected}`, () => {
      expect(isSameSession(current, sent)).toBe(expected);
    });
  });

  it('token sejenis saja yang dibandingkan (access tidak dicocokkan ke refresh)', () => {
    expect(isSameSession({ accessToken: 'x', refreshToken: 'y' }, { accessToken: 'y' })).toBe(false);
    expect(isSameSession({ accessToken: 'x', refreshToken: 'y' }, { refreshToken: 'x' })).toBe(false);
  });
});

/** `failGetAfter`: `get()` sukses sebanyak N kali lalu selalu melempar. */
function memoryTokens(initial: StoredTokens | null, opts: { failGetAfter?: number } = {}) {
  let current = initial;
  let reads = 0;
  const clear = jest.fn(async () => {
    current = null;
  });
  return {
    get: async () => {
      reads += 1;
      if (opts.failGetAfter !== undefined && reads > opts.failGetAfter) throw new Error('SecureStore gagal dibaca');
      return current;
    },
    save: async (t: StoredTokens) => {
      current = t;
    },
    clear,
    peek: () => current,
  };
}

function fakeFetch(handler: (url: string, init: RequestInit) => Response | Promise<Response>) {
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => handler(url, init)) as typeof fetch;
  return () => (globalThis.fetch = original);
}

const authOf = (init: RequestInit) => ((init.headers ?? {}) as Record<string, string>).Authorization;

describe('klien API PMT-17/18 (21.6 D)', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  const client = (tokens: ReturnType<typeof memoryTokens>, onSessionExpired: () => void) =>
    new ApiClient({ baseUrl: 'http://localhost:3000', tokens: tokens as unknown as TokenStorage, onSessionExpired });

  it('no. 2: refresh r1 expired setelah masuk lagi dengan r2 -> sesi r2 tetap, SESSION_EXPIRED, tanpa callback', async () => {
    const tokens = memoryTokens(S1);
    const onExpired = jest.fn();
    restore = fakeFetch(async (url, init) => {
      if (url.endsWith('/v1/auth/refresh')) {
        const sent = JSON.parse(String(init.body)).refreshToken;
        // Pengguna masuk lagi selagi refresh r1 masih di jalan.
        await tokens.save(S2);
        await sleep(10);
        return sent === 'r1' ? unauth() : json(500, {});
      }
      return expired();
    });
    await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
    expect(tokens.peek()).toEqual(S2);
    expect(onExpired).toHaveBeenCalledTimes(0);
    expect(tokens.clear).toHaveBeenCalledTimes(0);
  });

  it('no. 2b: refresh expired dari sesi yang sama tetap menghapus sesi, callback 1', async () => {
    const tokens = memoryTokens(S1);
    const onExpired = jest.fn();
    restore = fakeFetch((url) => (url.endsWith('/v1/auth/refresh') ? unauth() : expired()));
    await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('no. 3: 401 dari sesi yang sama -> sesi terhapus, callback 1', async () => {
    const tokens = memoryTokens(S1);
    const onExpired = jest.fn();
    restore = fakeFetch(() => unauth());
    await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ code: 'UNAUTHENTICATED' });
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('no. 4: 401 basi akses-1 dan 401 baru akses-2 bersamaan -> sesi terhapus, callback tepat 1', async () => {
    const tokens = memoryTokens(S1);
    const onExpired = jest.fn();
    const seen: (string | undefined)[] = [];
    restore = fakeFetch(async (_url, init) => {
      seen.push(authOf(init));
      await sleep(30);
      return unauth();
    });
    const api = client(tokens, onExpired);
    const stale = api.request('GET', '/v1/lambat');
    await tokens.save(S2);
    const fresh = api.request('GET', '/v1/baru');
    const results = await Promise.allSettled([stale, fresh]);
    expect(results.map((r) => (r.status === 'rejected' ? (r.reason as { code: string }).code : 'ok'))).toEqual([
      'UNAUTHENTICATED',
      'UNAUTHENTICATED',
    ]);
    expect(seen).toEqual(['Bearer akses-1', 'Bearer akses-2']);
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('no. 5: 401 basi setelah keluar manual -> tanpa callback, UNAUTHENTICATED', async () => {
    const tokens = memoryTokens(S1);
    const onExpired = jest.fn();
    restore = fakeFetch(async () => {
      await sleep(20);
      return unauth();
    });
    const api = client(tokens, onExpired);
    const slow = api.request('GET', '/v1/lambat');
    // Keluar manual = satu clear() dari pengguna; 401 basi tidak boleh menambah clear lagi.
    await tokens.clear();
    await expect(slow).rejects.toMatchObject({ code: 'UNAUTHENTICATED' });
    expect(onExpired).toHaveBeenCalledTimes(0);
    expect(tokens.clear).toHaveBeenCalledTimes(1);
  });

  it('no. 5b: request yang dikirim tanpa sesi lalu dibalas 401 tidak menyentuh sesi yang muncul belakangan', async () => {
    const tokens = memoryTokens(null);
    const onExpired = jest.fn();
    restore = fakeFetch(async (_url, init) => {
      expect(authOf(init)).toBe(undefined);
      await tokens.save(S2);
      return unauth();
    });
    await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ code: 'UNAUTHENTICATED' });
    expect(tokens.peek()).toEqual(S2);
    expect(onExpired).toHaveBeenCalledTimes(0);
  });

  it('no. 6b: listener melempar -> request tetap ditolak UNAUTHENTICATED', async () => {
    const tokens = memoryTokens(S1);
    restore = fakeFetch(() => unauth());
    const onExpired = () => {
      throw new Error('listener rusak');
    };
    await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ code: 'UNAUTHENTICATED' });
  });

  it('no. 7: tokens.get() melempar saat tahap (1) -> UNAUTHENTICATED, clear tidak dipanggil, callback 0', async () => {
    // Bacaan pertama (header di `send`) sukses, bacaan berikutnya (tahap 1) gagal.
    const tokens = memoryTokens(S1, { failGetAfter: 1 });
    const onExpired = jest.fn();
    restore = fakeFetch(() => unauth());
    const result = await client(tokens, onExpired)
      .request('GET', '/v1/me')
      .then(
        () => 'ok',
        (e: { code?: string }) => e.code,
      );
    expect(result).toBe('UNAUTHENTICATED');
    expect(tokens.clear).toHaveBeenCalledTimes(0);
    expect(onExpired).toHaveBeenCalledTimes(0);
  });
});
