import { ApiClient } from '../src/data/api/client';
import type { StoredTokens, TokenStorage } from '../src/data/api/token-storage';

// QA (Gilang) PMT-17: pasangan "ok" dari contoh uji 21.6 D no. 2.
// No. 2 menjaga refresh basi yang GAGAL agar tidak menghapus sesi baru.
// Di sini refresh basi yang BERHASIL: hasilnya tidak boleh menimpa sesi yang berganti
// selama refresh berjalan (keluar manual, atau masuk lagi dengan akun lain).

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const expired = () => json(401, { error: { code: 'TOKEN_EXPIRED', message: 'x' } });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const A1: StoredTokens = { accessToken: 'akses-A1', refreshToken: 'rA1' };
const B1: StoredTokens = { accessToken: 'akses-B1', refreshToken: 'rB1' };

function memoryTokens(initial: StoredTokens | null) {
  let current = initial;
  return {
    get: async () => current,
    save: async (t: StoredTokens) => {
      current = t;
    },
    clear: async () => {
      current = null;
    },
    peek: () => current,
  };
}

function fakeFetch(handler: (url: string, init: RequestInit) => Response | Promise<Response>) {
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => handler(url, init)) as typeof fetch;
  return () => (globalThis.fetch = original);
}

describe('QA-PMT17-01: refresh basi yang berhasil tidak boleh menimpa sesi yang sudah berganti', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  const client = (tokens: ReturnType<typeof memoryTokens>) =>
    new ApiClient({
      baseUrl: 'http://localhost:3000',
      tokens: tokens as unknown as TokenStorage,
      onSessionExpired: () => undefined,
    });

  /** Refresh rA1 lambat; selama itu `during` dijalankan, lalu server membalas token baru untuk akun A. */
  function slowRefreshOk(tokens: ReturnType<typeof memoryTokens>, during: () => Promise<void>) {
    return fakeFetch(async (url, init) => {
      if (url.endsWith('/v1/auth/refresh')) {
        await during();
        await sleep(10);
        return json(200, { accessToken: 'akses-A2', refreshToken: 'rA2', expiresIn: 900 });
      }
      const auth = ((init.headers ?? {}) as Record<string, string>).Authorization;
      return auth === 'Bearer akses-A1' ? expired() : json(200, { id: 'u' });
    });
  }

  it.failing('masuk lagi sebagai akun B selagi refresh akun A berjalan -> sesi B tetap', async () => {
    const tokens = memoryTokens(A1);
    restore = slowRefreshOk(tokens, () => tokens.save(B1));
    await client(tokens)
      .request('GET', '/v1/me')
      .catch(() => undefined);
    // Sebenarnya: tersimpan { akses-A2, rA2 } -> HP yang menampilkan akun B memakai sesi akun A.
    expect(tokens.peek()).toEqual(B1);
  });

  it.failing('keluar manual selagi refresh berjalan -> sesi tetap kosong', async () => {
    const tokens = memoryTokens(A1);
    restore = slowRefreshOk(tokens, () => tokens.clear());
    await client(tokens)
      .request('GET', '/v1/me')
      .catch(() => undefined);
    // Sebenarnya: sesi A hidup lagi setelah tombol Keluar; buka ulang aplikasi langsung masuk sebagai A.
    expect(tokens.peek()).toBeNull();
  });

  it('kontrol: refresh dari sesi yang sama tetap menyimpan token baru', async () => {
    const tokens = memoryTokens(A1);
    restore = slowRefreshOk(tokens, async () => undefined);
    await client(tokens)
      .request('GET', '/v1/me')
      .catch(() => undefined);
    expect(tokens.peek()).toEqual({ accessToken: 'akses-A2', refreshToken: 'rA2' });
  });
});
