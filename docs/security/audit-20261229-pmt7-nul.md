# Audit keamanan 29 Des 2026: alur #7, perbaikan teks ber-NUL (QA-PMT7-01/03)

Auditor: Hendra (Security). Cakupan: commit `82180a7`, yaitu `validation.ts` (`stripNul`, `StripNul`, opsi `Trim/TrimToNull({ stripNul })`), DTO wallet/study/profile/split-bill, `http-exception.filter.ts` (`isInvalidByteSequence`, peta SQLSTATE 22021 ke 400), plus tes unit, e2e, dan db baru. Mobile dan `contracts/` tidak berubah, kontrak tetap 1.7.0.

## Kesimpulan

**Lolos.** Tidak ada temuan kritis atau tinggi. Perubahan ini justru menutup jalur 500 yang bisa dipicu dari luar (NUL di teks bebas atau `inviteCode`), dan respons 400 yang baru tidak membocorkan detail query atau engine.

## Yang dicek

| Area | Hasil |
|---|---|
| `JoinGroupDto.inviteCode` | `@Trim({ stripNul: true })` jalan sebelum `MinLength/MaxLength(6)`. `ABC\u0000DE` jadi `ABCDE` lalu ditolak 400 `details.inviteCode`. Kode undangan tetap harus pas 6 karakter, jadi enumerasi kode tidak jadi lebih mudah. Rate limit `join` tetap terpasang. |
| Teks bebas lain | `note` (wallet, study), `room`, `courseName`, `title` tugas, dan `campus` sekarang membuang NUL. `name` (register, profil, grup) dan `title` tagihan sudah memakai `@NoControlChars()`. Email lewat `@IsEmail()`. |
| Sisa jalur tanpa strip | `password` login/register (hanya dipakai untuk bcrypt, tidak disimpan mentah), `refreshToken` (dicari lewat hash), `cursor` (di-decode dulu). Kalau tetap sampai ke PostgreSQL, jaring pengaman filter membalas 400 dan tidak lagi 500. |
| Filter 22021 | Dicek setelah `AppError` dan `HttpException`, jadi tidak bisa membajak error domain (ada tesnya). Body 400 hanya berisi pesan generik, tanpa `prisma`, `ConnectorError`, `22021`, atau `0x00` (ada tesnya). Error lain tetap 500 `INTERNAL_ERROR`. |
| Header dan transport | `helmet`, CORS allowlist (`CORS_ORIGINS`), batas body JSON 100kb, dan bucket throttle auth/join/refresh/bill masih terpasang. |
| Rahasia | Tidak ada kunci atau kata sandi baru di diff. |

## Temuan

| ID | Tingkat | Lokasi | Penjelasan | Perbaikan | Pemilik |
|---|---|---|---|---|---|
| N7-1 | Info | `http-exception.filter.ts`, cabang `isInvalidByteSequence` | Cabang 22021 langsung membalas 400 tanpa log, jadi kalau ada DTO baru yang lupa strip NUL, tim tidak akan melihatnya di log. Ini bukan celah. | Opsional: `this.logger.warn('22021 ditangkap filter')` tanpa isi pesan atau data pengguna. | backend |
| N7-2 | Info | sama | Pencocokan lewat pesan (`/invalid byte sequence for encoding/`) bisa menangkap error non-Postgres yang kebetulan memakai pesan itu. Dampaknya cuma status 400 dan bukan 500, tidak ada data yang bocor. | Biarkan. Kalau `test:db` sudah bisa jalan, persempit ke bentuk error Prisma yang asli. | backend |

## Dependensi (`npm audit --omit=dev`)

- Backend: 4 high, semuanya rantai CLI Prisma → `effect`. Ini sama dengan D1 di audit sebelumnya dan tetap **Rendah** karena hanya ada di mesin dev. Jangan `--force` (paksa naik ke prisma 8).
- Mobile: 1 high dan 3 moderate. Ini sama dengan D4 (`node-forge` di tooling CLI Expo), tidak ikut ke bundel aplikasi. Tetap **Rendah**.

## Verifikasi

- `npm --prefix apps/backend run test:unit`: 25 suite, 293 tes, hijau. Ini termasuk spec filter milik Eko dan `qa-filter-22021.spec.ts` milik QA.
- `npm --prefix apps/backend run test:e2e`: 23 suite, 271 tes, hijau.
- `test:db` **belum teruji** karena tidak ada PostgreSQL lokal. Bentuk error 22021 yang asli dari Prisma belum terkonfirmasi.

## Status pengerasan

S3–S7 dan N1 tidak berubah dari audit sebelumnya (sudah terpasang). D1 dan D4 masih terbuka sebagai Rendah.
