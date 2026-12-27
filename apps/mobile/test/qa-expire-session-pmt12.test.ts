import { ApiClient } from '../src/data/api/client';
import type { TokenStorage } from '../src/data/api/token-storage';

// QA (Gilang) - review PMT-12 (K147): satu janji bersama untuk `expireSession`.
// Kasus tepi di luar tes Dimas: penyimpanan token gagal, listener melempar, 401 basi sesudah masuk lagi,
// dan campuran 401 + TOKEN_EXPIRED + refresh sukses.

type Tokens = { accessToken: string; refreshToken: string };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const unauth = () => json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function memoryTokens(initial: Tokens | null, opts: { failClearTimes?: number } = {}) {
  let current = initial;
  let failClear = opts.failClearTimes ?? 0;
  return {
    get: async () => current,
    save: async (t: Tokens) => {
      current = t;
    },
    clear: async () => {
      if (failClear > 0) {
        failClear -= 1;
        throw new Error('SecureStore gagal');
      }
      current = null;
    },
    peek: () => current,
  };
}

function fakeFetch(handler: (url: string, auth: string | undefined) => Response | Promise<Response>) {
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    const headers = (init.headers ?? {}) as Record<string, string>;
    return handler(url, headers.Authorization);
  }) as typeof fetch;
  return () => (globalThis.fetch = original);
}

const codeOf = (r: PromiseSettledResult<unknown>) =>
  r.status === 'rejected' ? ((r.reason as { code?: string; message?: string }).code ?? (r.reason as Error).message) : 'ok';

describe('QA PMT-12 expireSession: kasus tepi', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  const client = (tokens: ReturnType<typeof memoryTokens>, onSessionExpired: () => void) =>
    new ApiClient({ baseUrl: 'http://localhost:3000', tokens: tokens as unknown as TokenStorage, onSessionExpired });

  it('clear() gagal sekali -> flag tetap dikosongkan, 401 berikutnya masih menghapus sesi dan memanggil callback', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' }, { failClearTimes: 1 });
    const onExpired = jest.fn();
    restore = fakeFetch(() => unauth());
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    // Penyimpanan gagal: sesi belum terhapus, callback belum terpanggil.
    expect(tokens.peek()).not.toBeNull();
    await Promise.allSettled([api.request('GET', '/v1/me')]);
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  // QA-PMT12-01 (rendah, sudah ada sebelum PMT-12): error penyimpanan/listener menggantikan error API.
  // Ditutup PMT-18 (K159).
  it('clear() gagal -> request tetap ditolak dengan kode API UNAUTHENTICATED, bukan error penyimpanan', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' }, { failClearTimes: 1 });
    restore = fakeFetch(() => unauth());
    const api = client(tokens, jest.fn());
    const results = await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(results.map(codeOf)).toEqual(['UNAUTHENTICATED', 'UNAUTHENTICATED']);
  });

  it('listener melempar -> flag tetap dikosongkan (sesi berikutnya tetap ke layar Masuk)', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    let calls = 0;
    const onExpired = () => {
      calls += 1;
      if (calls === 1) throw new Error('listener rusak');
    };
    restore = fakeFetch(() => unauth());
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(calls).toBe(1);
    await tokens.save({ accessToken: 'akses-2', refreshToken: 'r2' });
    await Promise.allSettled([api.request('GET', '/v1/me')]);
    expect(calls).toBe(2);
  });

  // QA-PMT12-02 (sedang, sudah ada sebelum PMT-12 tapi menyentuh janji PMT-12 "layar Masuk sekali saja"):
  // respons 401 dari request yang DIKIRIM dengan token lama, tiba sesudah pengguna masuk lagi,
  // menghapus sesi BARU dan menendang pengguna ke layar Masuk untuk kedua kalinya. Ditutup PMT-17 (K157, K158).
  it('401 basi (dikirim dengan akses-1) yang tiba sesudah masuk lagi tidak menghapus sesi baru', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    restore = fakeFetch(async (url, auth) => {
      if (auth === 'Bearer akses-1') {
        if (url.endsWith('/v1/lambat')) await sleep(60);
        return unauth();
      }
      return json(200, { ok: true });
    });
    const api = client(tokens, onExpired);
    const slow = api.request('GET', '/v1/lambat').catch(() => undefined);
    await api.request('GET', '/v1/cepat').catch(() => undefined);
    expect(onExpired).toHaveBeenCalledTimes(1);
    // Pengguna masuk lagi sebelum request lambat selesai.
    await tokens.save({ accessToken: 'akses-2', refreshToken: 'r2' });
    await slow;
    expect(tokens.peek()).toEqual({ accessToken: 'akses-2', refreshToken: 'r2' });
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('401 basi TOKEN_EXPIRED sesudah masuk lagi -> refresh memakai token baru, sesi baru tidak terhapus', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const refreshBodies: string[] = [];
    const original = globalThis.fetch;
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      const auth = ((init.headers ?? {}) as Record<string, string>).Authorization;
      if (url.endsWith('/v1/auth/refresh')) {
        refreshBodies.push(JSON.parse(String(init.body)).refreshToken);
        return json(200, { accessToken: 'akses-3', refreshToken: 'r3', accessTokenExpiresAt: 'x' });
      }
      if (auth === 'Bearer akses-1') {
        await sleep(30);
        return json(401, { error: { code: 'TOKEN_EXPIRED', message: 'x' } });
      }
      return json(200, { ok: true });
    }) as typeof fetch;
    restore = () => (globalThis.fetch = original);
    const api = client(tokens, onExpired);
    const slow = api.request('GET', '/v1/lambat');
    await tokens.save({ accessToken: 'akses-2', refreshToken: 'r2' });
    expect(await slow).toEqual({ ok: true });
    expect(refreshBodies).toEqual(['r2']);
    expect(onExpired).toHaveBeenCalledTimes(0);
  });

  it('sepuluh 401 paralel -> callback tetap sekali, semua ditolak UNAUTHENTICATED', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    restore = fakeFetch(async () => {
      await sleep(Math.floor(Math.random() * 5));
      return unauth();
    });
    const api = client(tokens, onExpired);
    const results = await Promise.allSettled(Array.from({ length: 10 }, (_, i) => api.request('GET', `/v1/r${i}`)));
    expect(results.map(codeOf)).toEqual(Array.from({ length: 10 }, () => 'UNAUTHENTICATED'));
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('request tanpa auth (login) yang dibalas 401 tidak menyentuh sesi', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    restore = fakeFetch(() => json(401, { error: { code: 'INVALID_CREDENTIALS', message: 'x' } }));
    await expect(client(tokens, onExpired).request('POST', '/v1/auth/login', { auth: false, body: {} })).rejects.toMatchObject({
      code: 'INVALID_CREDENTIALS',
    });
    expect(tokens.peek()).not.toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(0);
  });
});
