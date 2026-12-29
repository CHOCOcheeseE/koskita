import { isInvalidByteSequence } from './http-exception.filter';

describe('isInvalidByteSequence (QA-PMT7-03, jaring pengaman SQLSTATE 22021)', () => {
  it.each([
    ['code 22021', { code: '22021' }],
    ['meta.code 22021', { code: 'P2010', meta: { code: '22021' } }],
    ['pesan PostgreSQL', new Error('ERROR: invalid byte sequence for encoding "UTF8": 0x00')],
  ])('mengenali %s', (_label, err) => {
    expect(isInvalidByteSequence(err)).toBe(true);
  });

  it.each([
    ['error biasa', new Error('boom')],
    ['kode lain', { code: 'P2002' }],
    ['null', null],
    ['string', 'invalid'],
  ])('tidak salah tangkap %s', (_label, err) => {
    expect(isInvalidByteSequence(err)).toBe(false);
  });
});
