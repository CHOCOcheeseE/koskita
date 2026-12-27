import { InMemoryLoginAttemptStore } from './in-memory-login-attempt.store';

const T = new Date('2026-12-27T03:00:00Z');

describe('InMemoryLoginAttemptStore', () => {
  it('get/set/delete', async () => {
    const store = new InMemoryLoginAttemptStore(900_000, () => T);
    expect(await store.get('a@b.id')).toBeNull();
    await store.set('a@b.id', { firstFailureAt: T, failures: 2 });
    expect(await store.get('a@b.id')).toEqual({ firstFailureAt: T, failures: 2 });
    await store.delete('a@b.id');
    expect(await store.get('a@b.id')).toBeNull();
  });

  it('rekaman yang dikembalikan adalah salinan', async () => {
    const store = new InMemoryLoginAttemptStore(900_000, () => T);
    await store.set('a@b.id', { firstFailureAt: T, failures: 1 });
    const got = await store.get('a@b.id');
    got!.failures = 99;
    expect((await store.get('a@b.id'))!.failures).toBe(1);
  });

  it('hit bersamaan: tepat 5 diizinkan, sisanya ditolak (atomik)', async () => {
    const store = new InMemoryLoginAttemptStore(900_000, () => T);
    const limit = { maxFailures: 5, windowMs: 900_000 };
    const results = await Promise.all(Array.from({ length: 10 }, () => store.hit('a@b.id', T, limit)));
    expect(results.filter(Boolean)).toHaveLength(5);
    expect(await store.get('a@b.id')).toEqual({ firstFailureAt: T, failures: 5 });
  });

  it('melewati ambang entri -> rekaman yang jendelanya lewat dibuang, yang masih aktif tetap', async () => {
    let now = T;
    const store = new InMemoryLoginAttemptStore(900_000, () => now, 3);
    await store.set('lama1', { firstFailureAt: T, failures: 1 });
    await store.set('lama2', { firstFailureAt: T, failures: 1 });
    now = new Date(T.getTime() + 900_000);
    await store.set('baru1', { firstFailureAt: now, failures: 1 });
    expect(store.size).toBe(3);
    await store.set('baru2', { firstFailureAt: now, failures: 1 });
    expect(store.size).toBe(2);
    expect(await store.get('lama1')).toBeNull();
    expect(await store.get('baru1')).not.toBeNull();
  });
});
