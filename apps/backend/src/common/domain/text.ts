/**
 * Teks satu baris (PRB-01/02, kontrak 1.3.0; K154, kontrak 1.7.0).
 * Kelas karakter ini harus identik dengan `pattern` di `contracts/openapi.yaml`
 * dan dengan `apps/mobile/src/domain/shared/text.ts`:
 * kontrol C0 (U+0000-001F, termasuk \n \r \t), DEL dan C1 (U+007F-009F),
 * penanda arah Arab U+061C, spasi lebar nol U+200B,
 * penanda arah U+200E/200F, pemisah baris/paragraf U+2028/2029,
 * embedding/override arah U+202A-202E, word joiner U+2060,
 * isolasi arah U+2066-2069, dan BOM/ZWNBSP U+FEFF.
 * U+200C (ZWNJ), U+200D (ZWJ), dan U+FE0F sengaja tidak termasuk
 * supaya emoji gabungan dan aksara yang butuh ZWNJ tetap utuh.
 */
const CLASS =
  '\\u0000-\\u001F\\u007F-\\u009F\\u061C\\u200B\\u200E\\u200F\\u2028\\u2029\\u202A-\\u202E\\u2060\\u2066-\\u2069\\uFEFF';

/** Sumber `pattern` kontrak, dipakai tes untuk memastikan ketiga daftar sama. */
export const CONTROL_CHARS_PATTERN = `^[^${CLASS}]*$`;

/** Versi global untuk `replace`. Jangan dipakai dengan `.test()` (lastIndex berpindah). */
export const CONTROL_CHARS = new RegExp(`[${CLASS}]`, 'g');

const CONTROL_CHAR_ONCE = new RegExp(`[${CLASS}]`);

/** true jika teks berisi baris baru, tab, kontrol C0/C1, U+2028/2029, atau karakter arah teks. */
export function hasControlChars(s: string): boolean {
  return CONTROL_CHAR_ONCE.test(s);
}

/** Ganti tiap karakter terlarang dengan spasi, rapikan spasi beruntun, lalu trim. Bisa mengembalikan ''. */
export function safeText(s: string): string {
  return s.replace(CONTROL_CHARS, ' ').replace(/ {2,}/g, ' ').trim();
}
