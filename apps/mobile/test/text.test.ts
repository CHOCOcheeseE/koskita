// PRB-01/02: contoh uji bersama docs/02-arsitektur.md bagian 13.7 (sama dengan backend).
// Karakter khusus dibangun dari kode supaya berkas ini tidak berisi karakter tak terlihat.
import { CONTROL_CHARS, hasControlChars, safeText } from '../src/domain/shared/text';

// Disediakan Jest (CommonJS); tsc mobile tidak memuat tipe Node.
declare const __dirname: string;

const c = (code: number) => String.fromCharCode(code);
const FAMILY = '\u{1F468}‍\u{1F469}‍\u{1F467}';

const CASES: [string, boolean, string][] = [
  ['Kos Melati \u{1F3E0}', false, 'Kos Melati \u{1F3E0}'],
  [`${FAMILY} Kos "Mawar"`, false, `${FAMILY} Kos "Mawar"`],
  ['Budi\nTransfer ke BCA 1234567890 a.n. Budi', true, 'Budi Transfer ke BCA 1234567890 a.n. Budi'],
  ['Wifi\r\nDes', true, 'Wifi Des'],
  ['A\tB', true, 'A B'],
  [`Wifi${c(0x2028)}Des`, true, 'Wifi Des'],
  [`Kos${c(0x202e)}X`, true, 'Kos X'],
  [`Nadia${c(0x200f)}`, true, 'Nadia'],
  [`Kos${c(0x85)}X`, true, 'Kos X'],
  [`Kos${c(0x2066)}X`, true, 'Kos X'],
  [`Kos${c(0)}X`, true, 'Kos X'],
  ['\n\n', true, ''],
];

describe('teks satu baris (13.7)', () => {
  for (const [input, has, safe] of CASES) {
    it(`${JSON.stringify(input)} → hasControlChars ${has}, safeText ${JSON.stringify(safe)}`, () => {
      expect(hasControlChars(input)).toBe(has);
      expect(safeText(input)).toBe(safe);
    });
  }

  it('hasControlChars dipanggil berulang tetap konsisten (tanpa efek lastIndex)', () => {
    for (let i = 0; i < 4; i += 1) expect(hasControlChars('A\nB')).toBe(true);
    expect('A\nB'.replace(CONTROL_CHARS, ' ')).toBe('A B');
    expect(hasControlChars('A\nB')).toBe(true);
  });

  it('batas daftar: U+0020, U+00A0, U+200D (ZWJ), U+FE0F, U+2065, U+206A tidak termasuk', () => {
    for (const code of [0x20, 0xa0, 0x200d, 0xfe0f, 0x2065, 0x206a, 0x202f, 0x2027]) {
      expect(hasControlChars(`A${c(code)}B`)).toBe(false);
    }
    for (const code of [0x1f, 0x7f, 0x9f, 0x200e, 0x2029, 0x202a, 0x2069]) {
      expect(hasControlChars(`A${c(code)}B`)).toBe(true);
    }
  });

  it('sama dengan pattern kontrak openapi.yaml (4 field request)', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('fs') as { readFileSync: (p: string, e: string) => string };
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require('path') as { join: (...p: string[]) => string };
    const yaml = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'contracts', 'openapi.yaml'), 'utf8');
    const patterns = [...yaml.matchAll(/pattern:\s*['"]?(\^\[\^\\u0000[^'"\n]*)['"]?/g)].map((m) => m[1]);
    expect(patterns.length).toBe(4);
    // Kelas karakter mobile = kelas di pattern kontrak, huruf demi huruf.
    const expected = `^[^${CONTROL_CHARS.source.slice(1, -1)}]*$`;
    for (const p of patterns) expect(p).toBe(expected);
    const contract = new RegExp(patterns[0]);
    for (const [input, has] of CASES) expect(contract.test(input)).toBe(!has);
  });
});
