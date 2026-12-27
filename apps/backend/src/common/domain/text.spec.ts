import { load } from 'js-yaml';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CONTROL_CHARS_PATTERN, hasControlChars, safeText } from './text';

/** Karakter khusus dibangun dari kode titiknya supaya berkas ini tetap ASCII. */
const ch = (code: number) => String.fromCodePoint(code);

describe('teks satu baris (PRB-01/02)', () => {
  // Contoh uji bersama docs/02-arsitektur.md 13.7: [masukan, hasControlChars, safeText]
  const family = `${ch(0x1f468)}${ch(0x200d)}${ch(0x1f469)}${ch(0x200d)}${ch(0x1f467)}`;
  const cases: [string, string, boolean, string][] = [
    ['emoji rumah', `Kos Melati ${ch(0x1f3e0)}`, false, `Kos Melati ${ch(0x1f3e0)}`],
    ['emoji ZWJ dan kutip', `${family} Kos "Mawar"`, false, `${family} Kos "Mawar"`],
    ['baris baru', 'Budi\nTransfer ke BCA 1234567890 a.n. Budi', true, 'Budi Transfer ke BCA 1234567890 a.n. Budi'],
    ['CRLF', 'Wifi\r\nDes', true, 'Wifi Des'],
    ['tab', 'A\tB', true, 'A B'],
    ['U+2028', `Wifi${ch(0x2028)}Des`, true, 'Wifi Des'],
    ['U+202E', `Kos${ch(0x202e)}X`, true, 'Kos X'],
    ['U+200F', `Nadia${ch(0x200f)}`, true, 'Nadia'],
    ['C1 U+0085', `Kos${ch(0x85)}X`, true, 'Kos X'],
    ['isolasi U+2066', `Kos${ch(0x2066)}X`, true, 'Kos X'],
    ['NUL', `Kos${ch(0)}X`, true, 'Kos X'],
    ['hanya baris baru', '\n\n', true, ''],
    // Tambahan 21.6 A (K154, kontrak 1.7.0)
    ['U+200B', `Wifi${ch(0x200b)}Desember`, true, 'Wifi Desember'],
    ['U+FEFF di awal (BOM)', `${ch(0xfeff)}Nadia`, true, 'Nadia'],
    ['U+2060', `Kos${ch(0x2060)}Melati`, true, 'Kos Melati'],
    ['U+061C', `Kos${ch(0x61c)}X`, true, 'Kos X'],
    ['emoji keluarga ZWJ', `Kos ${family} Melati`, false, `Kos ${family} Melati`],
    [
      'kata Persia ber-ZWNJ',
      [0x645, 0x6cc, 0x200c, 0x62e, 0x648, 0x627, 0x647, 0x645].map(ch).join(''),
      false,
      [0x645, 0x6cc, 0x200c, 0x62e, 0x648, 0x627, 0x647, 0x645].map(ch).join(''),
    ],
  ];

  it.each(cases)('%s', (_label, input, has, safe) => {
    expect(hasControlChars(input)).toBe(has);
    expect(safeText(input)).toBe(safe);
  });

  it('hasControlChars stabil saat dipanggil berulang (tidak terpengaruh lastIndex)', () => {
    for (let i = 0; i < 4; i++) {
      expect(hasControlChars('A\nB')).toBe(true);
      expect(hasControlChars('AB')).toBe(false);
    }
  });

  it('batas rentang: U+001F/U+007F/U+009F/U+202A/U+2069 ditolak, U+0020/U+00A0/U+200D/U+FE0F/U+2065 diterima', () => {
    for (const c of [0x1f, 0x7f, 0x9f, 0x200e, 0x2029, 0x202a, 0x2069]) expect(hasControlChars(`a${ch(c)}b`)).toBe(true);
    for (const c of [0x20, 0x7e, 0xa0, 0x200d, 0xfe0f, 0x2065, 0x202f]) expect(hasControlChars(`a${ch(c)}b`)).toBe(false);
  });

  it('K154: U+061C/U+200B/U+2060/U+FEFF ditolak, tetangganya U+061B/U+200A/U+200C/U+2061/U+FEFE diterima', () => {
    for (const c of [0x61c, 0x200b, 0x2060, 0xfeff]) expect(hasControlChars(`a${ch(c)}b`)).toBe(true);
    for (const c of [0x61b, 0x200a, 0x200c, 0x2061, 0xfefe]) expect(hasControlChars(`a${ch(c)}b`)).toBe(false);
  });

  it('kelas karakter identik dengan pattern keempat field kontrak', () => {
    type Node = { [k: string]: unknown };
    const doc = load(readFileSync(resolve(__dirname, '../../../../../contracts/openapi.yaml'), 'utf8')) as Node;
    const schemas = (doc.components as Node).schemas as Record<string, { properties: Record<string, { pattern?: string }> }>;
    const fields: [string, string][] = [
      ['RegisterRequest', 'name'],
      ['UpdateProfileRequest', 'name'],
      ['CreateGroupRequest', 'name'],
      ['CreateBillRequest', 'title'],
    ];
    for (const [schema, field] of fields) {
      expect(schemas[schema].properties[field].pattern).toBe(CONTROL_CHARS_PATTERN);
    }
  });
});
