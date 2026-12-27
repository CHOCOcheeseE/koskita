import { resolveCorsOrigins } from './cors';

describe('resolveCorsOrigins', () => {
  it.each([undefined, '', ' , '])('kosong (%p) -> origin bawaan lokal', (raw) => {
    expect(resolveCorsOrigins(raw)).toEqual(['http://localhost:8081', 'http://127.0.0.1:8081']);
  });

  it('diisi -> daftar itu saja, sudah di-trim', () => {
    expect(resolveCorsOrigins('http://192.168.1.5:8081, http://localhost:19006')).toEqual([
      'http://192.168.1.5:8081',
      'http://localhost:19006',
    ]);
  });
});
