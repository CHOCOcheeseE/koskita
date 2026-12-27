import { ApiClient } from '../src/data/api/client';
import type { TokenStorage } from '../src/data/api/token-storage';
import { HttpAuthRepository } from '../src/data/auth/http-auth-repository';

// QA (Gilang) - klien refresh 1.6.0 (PMT-01, PMT-02b) dan interaksinya dengan logout.

type Tokens = { accessToken: string; refreshToken: string };
type Call = { url: string; method: string; auth: string | undefined; body: unknown };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const expired = () => json(401, { error: { code: 'TOKEN_EXPIRED', message: 'Sesi habis' } });
const rotated = (n: number) => json(200, { accessToken: `akses-${n}`, refreshToken: `r${n}`, accessTokenExpiresAt: 'x' });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function memoryTokens(initial: Tokens | null) {
  let current = initial;
  return {
    get: async () => current,
    save: async (t: Tokens) => {
      current = t;
    },
    clear: async () => {
      current = null;
    },
    peek: () => current,
  };
}

function fakeFetch(handler: (call: Call) => Response | Promise<Response>) {
  const calls: Call[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    const headers = (init.headers ?? {}) as Record<string, string>;
    const call: Call = { url, method: String(init.method), auth: headers.Authorization, body: init.body ? JSON.parse(String(init.body)) : undefined };
    calls.push(call);
    return handler(call);
  }) as typeof fetch;
  return { calls, restore: () => (globalThis.fetch = original) };
}

describe('QA klien refresh 1.6.0', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  const client = (tokens: ReturnType<typeof memoryTokens>, onSessionExpired: () => void = jest.fn()) =>
    new ApiClient({ baseUrl: 'http://localhost:3000', tokens: tokens as unknown as TokenStorage, onSessionExpired });

  it('request yang 401-nya datang terlambat (sesudah refresh selesai) memakai refresh token terbaru, bukan yang lama', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    let n = 1;
    const sent: unknown[] = [];
    const f = fakeFetch(async (c) => {
      if (c.url.endsWith('/v1/auth/refresh')) {
        sent.push(c.body);
        await sleep(10);
        return rotated(++n);
      }
      if (c.url.endsWith('/v1/lambat') && c.auth === 'Bearer akses-1') await sleep(40);
      return c.auth === 'Bearer akses-1' ? expired() : json(200, { ok: true });
    });
    restore = f.restore;
    const api = client(tokens);
    await Promise.all([api.request('GET', '/v1/cepat'), api.request('GET', '/v1/lambat')]);
    // Tidak boleh ada refresh token yang dikirim dua kali (itu memicu deteksi reuse di server).
    const used = sent.map((b) => (b as { refreshToken: string }).refreshToken);
    expect(new Set(used).size).toBe(used.length);
  });

  it('429 dari refresh tidak membuat request kedua yang menunggu ikut keluar sesi', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(async (c) => {
      if (c.url.endsWith('/v1/auth/refresh')) {
        await sleep(10);
        return json(429, { error: { code: 'TOO_MANY_REQUESTS', message: 'Terlalu banyak percobaan. Coba lagi sebentar.' } });
      }
      return expired();
    });
    restore = f.restore;
    const api = client(tokens, onExpired);
    const results = await Promise.allSettled([api.request('GET', '/v1/a'), api.request('GET', '/v1/b')]);
    expect(results.map((r) => (r.status === 'rejected' ? (r.reason as { code: string }).code : 'ok'))).toEqual([
      'TOO_MANY_REQUESTS',
      'TOO_MANY_REQUESTS',
    ]);
    expect(onExpired).toHaveBeenCalledTimes(0);
    expect(tokens.peek()).toEqual({ accessToken: 'akses-1', refreshToken: 'r1' });
  });

  it('status refresh tak terduga (403, 418) dianggap sementara: sesi tetap (K112 default transient)', async () => {
    for (const status of [403, 418]) {
      const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
      const onExpired = jest.fn();
      const f = fakeFetch((c) => (c.url.endsWith('/v1/auth/refresh') ? json(status, { error: { code: 'X', message: 'x' } }) : expired()));
      restore = f.restore;
      await expect(client(tokens, onExpired).request('GET', '/v1/me')).rejects.toMatchObject({ status });
      expect(onExpired).toHaveBeenCalledTimes(0);
      expect(tokens.peek()).not.toBeNull();
      f.restore();
    }
  });

  // QA-PMT-04 (diperbaiki): request kedua yang 401-nya datang sesudah sesi dihapus tidak memanggil callback lagi.
  it('401 dari request kedua yang datang setelah sesi dihapus tidak memanggil onSessionExpired lagi', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(async (c) => {
      if (c.url.endsWith('/v1/auth/refresh')) {
        await sleep(5);
        return json(401, { error: { code: 'SESSION_EXPIRED', message: 'Sesi berakhir, silakan masuk lagi' } });
      }
      if (c.url.endsWith('/v1/lambat')) await sleep(40);
      return expired();
    });
    restore = f.restore;
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/cepat'), api.request('GET', '/v1/lambat')]);
    expect(onExpired.mock.calls.length).toBe(1);
  });

  // QA-PMT-07 (diperbaiki, PMT-12): `expireSession` memakai satu janji bersama seperti `refreshOnce`.
  // Dua request paralel yang sama-sama dibalas 401 bukan TOKEN_EXPIRED (mis. UNAUTHENTICATED setelah
  // JWT_SECRET backend diganti) hanya memanggil callback sekali.
  it('dua 401 UNAUTHENTICATED paralel -> onSessionExpired cukup sekali', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(() => json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } }));
    restore = f.restore;
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(tokens.peek()).toBeNull();
    expect(onExpired.mock.calls.length).toBe(1);
  });

  it('PMT-12: tiga 401 UNAUTHENTICATED paralel -> onSessionExpired cukup sekali, semua request tetap ditolak', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(() => json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } }));
    restore = f.restore;
    const api = client(tokens, onExpired);
    const results = await Promise.allSettled([
      api.request('GET', '/v1/home/today'),
      api.request('GET', '/v1/study/tasks'),
      api.request('GET', '/v1/wallet/budget'),
    ]);
    expect(results.map((r) => (r.status === 'rejected' ? (r.reason as { code: string }).code : 'ok'))).toEqual([
      'UNAUTHENTICATED',
      'UNAUTHENTICATED',
      'UNAUTHENTICATED',
    ]);
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('PMT-12: 401 langsung dan refresh gagal bersamaan -> onSessionExpired cukup sekali', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(async (c) => {
      if (c.url.endsWith('/v1/auth/refresh')) return json(401, { error: { code: 'SESSION_EXPIRED', message: 'x' } });
      if (c.url.endsWith('/v1/me')) return json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } });
      return expired();
    });
    restore = f.restore;
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(1);
  });

  it('PMT-12: sesi berakhir -> masuk lagi -> sesi berakhir lagi = callback total 2 kali (flag tidak macet)', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const onExpired = jest.fn();
    const f = fakeFetch(() => json(401, { error: { code: 'UNAUTHENTICATED', message: 'Silakan masuk dulu' } }));
    restore = f.restore;
    const api = client(tokens, onExpired);
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(onExpired).toHaveBeenCalledTimes(1);
    // Pengguna masuk lagi: token baru tersimpan.
    await tokens.save({ accessToken: 'akses-2', refreshToken: 'r2' });
    await Promise.allSettled([api.request('GET', '/v1/me'), api.request('GET', '/v1/groups')]);
    expect(tokens.peek()).toBeNull();
    expect(onExpired).toHaveBeenCalledTimes(2);
  });

  it('logout tanpa sesi tidak mengirim request apa pun', async () => {
    const tokens = memoryTokens(null);
    const f = fakeFetch(() => json(500, {}));
    restore = f.restore;
    await new HttpAuthRepository(client(tokens)).logout();
    expect(f.calls.length).toBe(0);
  });

  it('logout: refresh dibalas 401 -> tetap keluar, token terhapus, tidak ada logout dengan token lama', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const f = fakeFetch((c) =>
      c.url.endsWith('/v1/auth/refresh') ? json(401, { error: { code: 'SESSION_EXPIRED', message: 'x' } }) : expired(),
    );
    restore = f.restore;
    await expect(new HttpAuthRepository(client(tokens)).logout()).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
    expect(tokens.peek()).toBeNull();
    expect(f.calls.filter((c) => c.url.endsWith('/v1/auth/logout')).length).toBe(1);
  });

  it('bodyFrom dibaca ulang tiap kirim: request biasa (body tetap) tidak terpengaruh', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const f = fakeFetch((c) => {
      if (c.url.endsWith('/v1/auth/refresh')) return rotated(2);
      return c.auth === 'Bearer akses-2' ? json(200, { ok: true }) : expired();
    });
    restore = f.restore;
    await client(tokens).request('PATCH', '/v1/me', { body: { name: 'Nadia' } });
    const me = f.calls.filter((c) => c.url.endsWith('/v1/me'));
    expect(me.map((c) => c.body)).toEqual([{ name: 'Nadia' }, { name: 'Nadia' }]);
  });

  // QA-PMT-03 (diperbaiki): logout membaca refresh token saat dikirim, jadi setelah refresh otomatis
  // yang dicabut server adalah token hasil rotasi, bukan token lama yang sudah terpakai.
  it('logout dengan access token kedaluwarsa mengirim refresh token TERBARU ke /auth/logout', async () => {
    const tokens = memoryTokens({ accessToken: 'akses-1', refreshToken: 'r1' });
    const f = fakeFetch((c) => {
      if (c.url.endsWith('/v1/auth/refresh')) return rotated(2);
      if (c.url.endsWith('/v1/auth/logout')) return c.auth === 'Bearer akses-2' ? new Response(null, { status: 204 }) : expired();
      return json(404, {});
    });
    restore = f.restore;
    const repo = new HttpAuthRepository(client(tokens));
    await repo.logout();
    const logoutCalls = f.calls.filter((c) => c.url.endsWith('/v1/auth/logout'));
    const last = logoutCalls[logoutCalls.length - 1];
    expect(last.body).toEqual({ refreshToken: 'r2' });
    expect(tokens.peek()).toBeNull();
  });
});
