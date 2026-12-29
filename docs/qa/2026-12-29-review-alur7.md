# Review QA alur #7 (29 Desember 2026): verifikasi status penutup

Ditulis Gilang (QA). Yang ditinjau: langkah Dimas (mobile) dan Eko (backend). Sesuai produk 27.4 no. 5 dan arsitektur K189/K190, keduanya hanya memverifikasi dan tidak mengubah kode.

## 1. Hasil tes pembanding (dijalankan sendiri)

| Perintah | Hasil | Acuan |
|---|---|---|
| `git diff --stat 46698a3 HEAD` | hanya `docs/01-produk.md`, `docs/02-arsitektur.md`, `docs/03-desain.md`, `docs/04-database.md` | `apps/`, `contracts/`, `prisma/` kosong ✔ |
| `npm run test:mobile` | 29 suite / 476 tes lulus | 29 / 476 ✔ |
| `tsc --noEmit` + `lint` mobile | bersih | ✔ |
| `npm --prefix apps/backend test` (sebelum tes QA baru) | unit 23 / 281, e2e 21 / 253 lulus | ✔ |
| `tsc --noEmit` backend (termasuk `test/`) + `lint` | bersih | ✔ |
| `npm --prefix apps/backend test` (sesudah tes QA baru) | unit 23 / 281, e2e 22 / 259 lulus | +1 suite e2e / +6 tes (4 `it.failing`) |

Klaim Dimas dan Eko soal angka tes dan diff kosong cocok dengan hasilku.

## 2. Temuan

### QA-PMT7-01 · sedang · backend: karakter NUL (U+0000) di field teks bebas menghasilkan 500 di PostgreSQL asli

- **Lokasi:** DTO tanpa penyaring NUL:
  - `apps/backend/src/wallet/presentation/wallet.dto.ts:28-31` dan `:53-56` (`note`)
  - `apps/backend/src/study/presentation/study.dto.ts:11-16`, `:34-37`, `:41-46`, `:64-67` (`courseName`, `room`)
  - `apps/backend/src/study/presentation/study.dto.ts:84-89`, `:99-102`, `:110-115`, `:125-128` (`title`, `note`)
  - `apps/backend/src/profile/presentation/profile.controller.ts:18-22` (`campus`)
  - Pembanding: `name`/`title` PRB-02 sudah memakai `@NoControlChars()`, jadi NUL di sana sudah ditolak 400.
- **Langkah reproduksi:**
  1. Masuk, lalu `POST /v1/wallet/transactions` dengan body `{"type":"expense","amount":15000,"category":"food","date":"2026-12-29","note":"Nasi\u0000goreng"}`.
  2. Sama untuk `POST /v1/study/schedules` (`courseName: "Kalkulus\u0000"`), `POST /v1/study/tasks` (`title: "Laporan\u0000praktikum"`), dan `PATCH /v1/me` (`campus: "ITB\u0000"`).
- **Diharapkan:** request ini sah menurut skema kontrak (string, panjang di bawah `maxLength`, tanpa `pattern`). Jadi balasannya harus status yang ada di kontrak: 201/200, dan tersimpan tanpa NUL, atau `400 VALIDATION_FAILED` dengan `details.<field>`. Tidak boleh 500.
- **Sebenarnya:**
  - Repo memori (e2e): 201/200, dan NUL ikut tersimpan lalu dikirim balik apa adanya di respons. Terbukti di `apps/backend/test/qa-nul-text.e2e-spec.ts`: 4 `it.failing` gagal sesuai dugaan, 2 tes pembanding lulus. Tes pembanding itu menunjukkan request yang sama tanpa NUL diterima, dan nama grup ber-NUL sudah 400.
  - PostgreSQL asli: kolom `text`/`varchar` tidak bisa menyimpan U+0000 (dokumentasi PostgreSQL, Character Types: karakter berkode nol tidak bisa disimpan). Insert gagal dengan `invalid byte sequence for encoding "UTF8": 0x00`, dan error itu bukan `AppError`, jadi `http-exception.filter.ts:62-66` membalas **500 `INTERNAL_ERROR`**. Kontrak tidak punya respons 500 sama sekali.
  - **Belum teruji di mesin ini**, karena tidak ada Docker/PostgreSQL, dan memasang PGlite ditolak izin sesi. Tes `apps/backend/test/db/qa-nul-text.db-spec.ts` (4 `it.failing`) akan memastikannya waktu Lead PM menjalankan `npm run test:db` (butir 2).
- **Dampak:** dari keyboard HP, NUL hampir mustahil diketik. Yang paling mungkin terjadi: teks tempelan dari web atau PDF, atau klien lain yang memanggil API langsung. Tidak ada data rusak, karena request gagal utuh, tapi pengguna melihat "Terjadi kesalahan di server" untuk input yang menurut kontrak sah. Masalah ini **tidak menghalangi** tes di HP memakai `docs/qa/cek-manual-hp.md`, karena tidak ada butir cek yang memakai NUL.
- **Perbaikan (Eko, `backend`):** pilih salah satu, dan terapkan ke semua field di atas:
  1. (Rekomendasi) Buang U+0000 sebelum trim di DTO, misalnya transform `value.replace(/\u0000/g, '')` dipasang sebelum `@Trim()`/`@TrimToNull()`. Bentuk request/respons kontrak tidak berubah, jadi tetap kompatibel dengan 1.7.0.
  2. Atau tolak dengan `400 VALIDATION_FAILED` `details.<field>`. Ini lebih ketat dari skema, jadi Bagus perlu menulisnya di kontrak (catatan teks, K192).
  Setelah diperbaiki, ubah `it.failing` di kedua berkas tes QA jadi `it`.
- **Saran pengaman tambahan (Eko):** filter error bisa memetakan error Prisma `22021`/`invalid byte sequence` ke 400, supaya field teks baru di masa depan tidak jatuh ke 500. Ini opsional.

### Catatan non-blok (rendah)

- QA-PMT7-02 · rendah · `note` dan `room` dicek `MaxLength` **sebelum** spasi di ujung dibuang (tidak ada `@Trim()`, trim baru di use case) (`wallet.dto.ts:30`, `study.dto.ts:36,101`). Catatan 100 huruf dengan spasi di depan dibalas 400, padahal hasil simpannya ≤ 100. Ini sesuai skema kontrak (panjang dihitung dari request), jadi bukan selisih kontrak. Cukup dicatat.

## 3. Keputusan

**Tolak, kembali ke `backend`.** QA-PMT7-01 adalah selisih kontrak: request yang sah menurut skema dibalas 500 di database asli. Perbaikannya kecil (satu transform di beberapa DTO) dan tidak mengubah bentuk kontrak. Mobile **lolos**: kode tidak berubah, 29/476, typecheck dan lint hijau. Dari mobile tidak ada yang perlu diperbaiki, karena server yang jadi penentu.

## 4. Review ulang ke-1 (revisi Eko v2)

### Hasil tes (dijalankan sendiri)

| Perintah | Hasil |
|---|---|
| `npm --prefix apps/backend run test:unit` | 23 suite / 281 tes lulus |
| `npm --prefix apps/backend test` (e2e, termasuk tes QA baru) | 23 suite / 269 tes lulus (+1 suite, +10 tes, 1 di antaranya `it.failing`) |
| `typecheck` + `lint` backend | bersih |
| `npm run test:mobile` + `typecheck` mobile | 29 / 476 lulus, bersih |
| `test:db` | belum bisa dijalankan, tidak ada PostgreSQL di mesin ini |

### QA-PMT7-01: sudah diperbaiki ✔

Keenam field yang dilaporkan sekarang membuang NUL di DTO: `note` wallet, `courseName`/`room`, `title`/`note` tugas, dan `campus`, baik di jalur POST maupun PATCH. Tes tambahan di `apps/backend/test/qa-nul-text-revisi.e2e-spec.ts` mengecek:
- PATCH transaksi, jadwal, dan tugas tersimpan tanpa NUL.
- `title` yang tinggal 2 huruf setelah NUL dibuang ditolak 400 `details.title`. `courseName` yang isinya NUL saja juga ditolak 400.
- `campus` yang isinya spasi + NUL saja jadi `null`.
- `note` 100 huruf + 5 NUL diterima, karena panjang dihitung setelah NUL dibuang.
- Email ber-NUL di register dan login ditolak 400 `details.email` oleh `@IsEmail`, jadi tidak sampai ke DB.
- Path param aman, karena semua memakai `UuidParamPipe`. `cursor` didekode dan divalidasi, `refreshToken` di-hash dulu, dan sandi di-hash dengan bcryptjs, yang aman untuk NUL.

### QA-PMT7-03 · sedang · backend: `inviteCode` ber-NUL tetap jadi 500 di PostgreSQL asli

Temuan ini lolos dari review pertamaku. Jenisnya sama dengan QA-PMT7-01, dan klaim di laporan v2 bahwa "semua sumber NUL sudah ditutup" belum benar.

- **Lokasi:** `apps/backend/src/split-bill/presentation/split-bill.dto.ts:37-44` (`JoinGroupDto.inviteCode`: `@Trim()` tanpa `stripNul` dan tanpa `@NoControlChars`). Nilainya lewat `normalizeInviteCode` (`split-bill/domain/rules.ts:109`, hanya trim + upper), lalu dipakai di `prisma.group.findUnique({ where: { inviteCode } })` (`split-bill/data/prisma-split-bill.repositories.ts:67`).
- **Langkah reproduksi:**
  1. Masuk, lalu `POST /v1/groups/join` dengan body `{"inviteCode":"ABC\u0000DE"}`. Panjangnya 6, jadi lolos `minLength`/`maxLength` 6 di kontrak (`JoinGroupRequest`, tanpa `pattern`).
- **Diharapkan:** status yang ada di kontrak. Kode tidak dikenal harus `404`, atau `400 VALIDATION_FAILED` `details.inviteCode`. Tidak boleh 500.
- **Sebenarnya:**
  - Repo memori: 404 (tes pembanding lulus).
  - DTO meneruskan `"ABC\u0000DE"` apa adanya ke use case. Ini terbukti oleh `it.failing` QA-PMT7-03 di `qa-nul-text-revisi.e2e-spec.ts`.
  - Di PostgreSQL asli, `findUnique` dengan parameter ber-NUL gagal `invalid byte sequence for encoding "UTF8": 0x00`. Error itu bukan `AppError`, jadi dibalas **500 `INTERNAL_ERROR`**. Bagian PostgreSQL ini **belum teruji di mesin ini**. Tes `it.failing` baru di `apps/backend/test/db/qa-nul-text.db-spec.ts` akan memastikannya saat `npm run test:db` dijalankan.
- **Perbaikan (Eko):** ganti jadi `@Trim({ stripNul: true })` di `JoinGroupDto.inviteCode`. `"ABC\u0000DE"` lalu jadi `"ABCDE"`, gagal `MinLength(6)`, dan dibalas 400 `details.inviteCode`. Ini sesuai kontrak, karena panjang dihitung setelah trim. Sesudah itu ubah kedua `it.failing` QA-PMT7-03 jadi `it`.
- **Saran pengaman (opsional, diulang):** filter error bisa memetakan Prisma/PG `22021` ke `400 VALIDATION_FAILED` dengan `details.body`. Dengan begitu, field teks baru tidak jatuh ke 500 lagi. Temuan ini menunjukkan sapu-per-DTO gampang terlewat.

### Keputusan review ulang ke-1

**Tolak, kembali ke `backend`** karena QA-PMT7-03. Ini selisih kontrak yang sejenis dengan QA-PMT7-01 dan bisa diperbaiki dengan mengubah satu baris. Mobile **lolos**.

## 5. Review ulang ke-2 (revisi Eko v3)

### Hasil tes (dijalankan sendiri)

| Perintah | Hasil |
|---|---|
| `npm --prefix apps/backend run test:unit` | 25 suite / 293 tes lulus (+7 tes filter dari Eko, +5 tes QA baru) |
| `npm --prefix apps/backend test` (e2e) | 23 suite / 271 tes lulus (+2 tes QA baru), tidak ada `it.failing` tersisa untuk QA-PMT7 |
| `typecheck` + `lint` backend | bersih |
| `typecheck` mobile + `npm run test:mobile` | bersih, 29 / 476 lulus |
| `git diff --stat -- apps/mobile contracts apps/backend/prisma` | kosong |
| `test:db` | belum bisa dijalankan, tidak ada PostgreSQL di mesin ini |

### QA-PMT7-03: sudah diperbaiki ✔

- `split-bill.dto.ts:39` sekarang `@Trim({ stripNul: true })`. `ABC\u0000DE` dibalas 400 `details.inviteCode`. Kedua `it.failing` QA-PMT7-03 sudah jadi `it` dan lulus.
- Tes QA baru (`qa-nul-text-revisi.e2e-spec.ts`): kode asli dengan NUL di depan/belakang dan huruf kecil tetap bisa dipakai gabung ke grup yang benar. `inviteCode` yang isinya NUL saja ditolak 400 `details.inviteCode`.

### Jaring pengaman SQLSTATE 22021 (opsional): sudah ada ✔

`http-exception.filter.ts:73-79`. Tes QA baru `src/common/presentation/qa-filter-22021.spec.ts` menguji jalur `catch()` utuh:
- Error Prisma ber-pesan `invalid byte sequence` dibalas 400 `VALIDATION_FAILED` dengan `details.body`, sesuai bentuk `Error` kontrak.
- Respons tidak membocorkan teks Prisma, query, atau SQLSTATE.
- `meta.code` 22021 juga dikenali. `AppError` tetap didahulukan. Error lain tetap 500.

### Catatan non-blok (rendah)

- QA-PMT7-04 · rendah · `inviteCode` 6 huruf + NUL (panjang request 7) diterima, karena panjang dihitung setelah NUL dibuang. Ini sedikit lebih longgar dari `maxLength: 6` di skema, sejenis QA-PMT7-02. Tidak ada dampak ke data. Cukup dicatat.
- Bagian PostgreSQL asli dari QA-PMT7-01/03 masih **belum teruji di mesin ini**. Pastikan lewat `npm run test:db` (butir 2 checklist pematangan).

### Keputusan review ulang ke-2

**Lolos** untuk `backend` dan `mobile`. Tidak ada temuan kritis, tinggi, atau sedang yang tersisa, dan tidak ada selisih kontrak.
