/**
 * Teks satu baris (PRB-01/02, docs/02-arsitektur.md bagian 13.4). Fungsi murni tanpa React/Expo.
 * Daftar karakter harus identik dengan `pattern` kontrak 1.7.0 dan `common/domain/text.ts` backend (K154):
 * kontrol C0/C1, U+061C, U+200B, U+200E/200F, U+2028/2029, U+202A-202E, U+2060, U+2066-2069, U+FEFF.
 * U+200C (ZWNJ) dan U+200D (ZWJ) sengaja tetap boleh (emoji keluarga, aksara Persia).
 * Ditulis sebagai escape ASCII supaya tidak ada karakter tak terlihat di berkas sumber.
 */
const CLASS =
  '[\\u0000-\\u001F\\u007F-\\u009F\\u061C\\u200B\\u200E\\u200F\\u2028\\u2029\\u202A-\\u202E\\u2060\\u2066-\\u2069\\uFEFF]';

/** Karakter yang tidak boleh ada di teks satu baris. Flag `g`: hanya untuk `replace`. */
export const CONTROL_CHARS = new RegExp(CLASS, 'g');

/** Versi tanpa flag `g` untuk `.test()`, supaya hasilnya tidak bergantung `lastIndex` (13.8 no. 1). */
const CONTROL_CHAR = new RegExp(CLASS);

/** true jika teks berisi baris baru, tab, kontrol C0/C1, U+2028/2029, atau karakter arah teks. */
export function hasControlChars(s: string): boolean {
  return CONTROL_CHAR.test(s);
}

/** Ganti tiap karakter terlarang dengan spasi, rapikan spasi beruntun, trim. Bisa mengembalikan ''. */
export function safeText(s: string): string {
  return s.replace(CONTROL_CHARS, ' ').replace(/ {2,}/g, ' ').trim();
}
