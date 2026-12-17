import { hasControlChars } from '@/domain/shared/text';

/** PRB-02: teks error persis sama dengan server (arsitektur K49, desain 9.7). */
export const SINGLE_LINE_MESSAGE = 'Tidak boleh berisi baris baru atau karakter tersembunyi';

/** Dipakai di `.refine` Zod setelah `.trim()` dan aturan panjang (arsitektur 13.4). */
export const isSingleLine = (value: string) => !hasControlChars(value);
