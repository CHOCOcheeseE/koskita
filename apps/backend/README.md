# KosKita Backend

API NestJS untuk KosKita. Acuan tunggal: `contracts/openapi.yaml` (v1.4.1). Semua rute diawali `/v1`.

## Menjalankan

Semua perintah dijalankan dari root repo.

```bash
npm --prefix apps/backend install          # sekaligus prisma generate
cp apps/backend/.env.example apps/backend/.env   # lalu isi DATABASE_URL dan JWT_ACCESS_SECRET
npx --prefix apps/backend prisma migrate deploy --schema apps/backend/prisma/schema.prisma
npm --prefix apps/backend run start:dev    # http://localhost:3000/v1/health
```

Build produksi lokal: `npm --prefix apps/backend run build` lalu `npm --prefix apps/backend run start`.

## Skrip

| Skrip | Fungsi |
|---|---|
| `build` | `prisma generate` + kompilasi TypeScript ke `dist/` |
| `start` / `start:dev` | Jalankan hasil build / mode pantau |
| `typecheck` | Cek tipe termasuk tes |
| `test` | Semua tes (unit + e2e) |
| `test:unit` / `test:e2e` | Hanya unit (rumus dan use case) / hanya e2e (HTTP) |
| `test:db` | Smoke test ke PostgreSQL asli (butuh `DATABASE_URL_TEST`, tidak ikut `test`) |
| `gen:contract` | Buat ulang `src/contract/schema.d.ts` dari kontrak |

## Struktur

```
src/
  main.ts, app.module.ts, app.setup.ts   # prefix v1, ValidationPipe, filter error
  config/env.ts                          # validasi env saat start
  contract/schema.d.ts                   # tipe dari kontrak (jangan diedit tangan)
  common/
    domain/       AppError, Clock, format rupiah
    time/wib.ts   helper kalender WIB (Asia/Jakarta)
    pagination/   kursor base64url { v, i }
    presentation/ guard JWT + @Public + @CurrentUser, filter error, validasi, pipe UUID
    data/         PrismaService
  <modul>/                                # health, auth, profile, wallet, split-bill, study, home
    domain/       rumus murni, port repository, use case (tanpa import Nest/Prisma)
    data/         repository Prisma
    presentation/ controller, DTO class-validator, mapper ke tipe kontrak
test/
  support/        app tes + repository in-memory + validator kontrak (Ajv)
  *.e2e-spec.ts   Supertest per modul + contract.e2e-spec.ts
  db/             smoke test ke PostgreSQL asli (*.db-spec.ts, support/ berisi pengaman URL dan global setup)
```

## Aturan penting

- **Error** selalu `{ "error": { "code", "message", "details?" } }`. 400 = validasi field (`details` per field), 422 = aturan bisnis.
- **Data pribadi orang lain** (transaksi, jadwal, tugas) selalu 404. Grup/tagihan yang ada tapi bukan anggota: 403 `NOT_GROUP_MEMBER`.
- **ID di path yang bukan UUID** dibalas 404 `NOT_FOUND` (pasti tidak ada).
- **Waktu**: semua "hari ini" dan "bulan berjalan" dihitung di WIB lewat `Clock` yang di-inject, jadi tes bisa memakai tanggal tetap.
- **Token**: access JWT HS256 15 menit (`TOKEN_EXPIRED` saat habis), refresh token buram 30 hari yang disimpan hash SHA-256-nya dan dirotasi sekali pakai.
- **Kata sandi**: bcrypt cost 10 (`bcryptjs`, tanpa build native).
- **Throttle**: `login` dan `register` dibatasi `AUTH_THROTTLE_LIMIT` per `AUTH_THROTTLE_TTL_MS` per IP. `groups/join` punya batas sendiri, `JOIN_THROTTLE_LIMIT` per `JOIN_THROTTLE_TTL_MS` (default 10/menit), supaya kode undangan tidak bisa ditebak beruntun. Keduanya membalas 429 `TOO_MANY_REQUESTS`.
- **Kode undangan** dibuat dengan `crypto.randomInt` (CSPRNG), bukan `Math.random`.
- **Teks satu baris** (kontrak 1.3.0, PRB-02): nama daftar akun, nama profil, nama grup, dan judul tagihan ditolak 400 `VALIDATION_FAILED` ("Tidak boleh berisi baris baru atau karakter tersembunyi") jika berisi baris baru, tab, kontrol C0/C1, U+2028/2029, atau karakter arah teks. Dicek setelah trim. Daftar karakternya ada di `src/common/domain/text.ts` dan dites sama persis dengan `pattern` kontrak.
- **Bagian Rp0** (kontrak 1.3.0, PRB-03): bagian ber-`amount` 0 langsung `lunas` saat tagihan dibuat, tidak menghalangi hapus tagihan, dan tidak muncul di `dueShares` Beranda. Data lama dibereskan migrasi `20261216000000_zero_share_settled`.
- **Jenis tugas/ujian** (kontrak 1.4.0, KLH-04): `kind` = `tugas` (bawaan bila tidak dikirim) atau `ujian`; nilai lain di body atau query → 400 `details.kind`. Label tenggat dihitung satu fungsi `deadlineLabel` di `src/study/domain/rules.ts`: ujian tidak pernah `overdue`. `GET /study/tasks?kind=` menyaring tanpa mengubah urutan atau bentuk kursor. Beranda memakai `listUpcoming` yang membuang ujian `belum` yang waktunya sudah lewat di query (setara `isUpcomingOnHome`), jadi tetap 3 item bila masih ada.
- **Anggaran saat bulan berganti** (kontrak 1.4.1, DPT-07, tanpa perubahan kode): anggaran bulan lalu tetap bisa dibaca dengan `today: null`, `PUT` ke bulan selain bulan berjalan WIB dibalas 422 `MONTH_NOT_EDITABLE` tanpa menyimpan apa pun, dan bulan baru diisi lewat `PUT` biasa. Dikunci oleh `test/budget-rollover.e2e-spec.ts` (jam tiruan 31 Des 23:55 → 1 Jan 00:05 WIB).
- **Jatah minggu ini** (kontrak 1.5.0, DPT-08): `BudgetStatus.week` diisi di `GET`/`PUT /wallet/budgets/{month}` dan `GET /home/today` hanya untuk bulan berjalan WIB; bulan lampau selalu `week: null` (key tetap dikirim). Minggu = Senin s.d. Minggu WIB, dipotong di batas bulan. `weekAllowance = max(0, floor((amount − spentBeforeWeek) × weekDays / daysLeftFromWeekStart))`, kali dulu baru bagi; pengeluaran minggu ini hanya mengurangi `remainingThisWeek`. Rumus ada di `src/wallet/domain/weekly-allowance.ts` (fungsi murni), dihitung tiap request tanpa disimpan dan tanpa method repository baru.
- **Env**: backend menolak start kalau `JWT_ACCESS_SECRET` kurang dari 32 karakter atau masih nilai contoh dari `.env.example` (mengandung "ganti"). Buat nilai acak dengan `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

## Tes

Tes e2e memakai repository in-memory (`test/support/in-memory.ts`) yang meniru perilaku repository Prisma. Jadi tes bisa jalan tanpa PostgreSQL. `test/contract.e2e-spec.ts` memanggil ke-34 operasi kontrak. Setiap respons (sukses dan error) divalidasi dengan Ajv terhadap skema OpenAPI, dan field di luar kontrak juga ditolak.

Repository Prisma (`*/data/prisma-*.ts`) tidak ikut dites di `npm test`. Untuk itu ada lapisan ketiga, **smoke test ke PostgreSQL asli** (`test/db/`, PMT-07):

| Lapisan | Pola berkas | Perintah | Database |
|---|---|---|---|
| Unit | `src/**/*.spec.ts`, `test/db/**/*.spec.ts` | `test:unit` | tidak ada |
| E2e memori | `test/**/*.e2e-spec.ts` | `test:e2e` | repository in-memory |
| Smoke DB asli | `test/db/**/*.db-spec.ts` | `test:db` (konfigurasi sendiri `test/db/jest.config.json`, tidak ikut `npm test`) | PostgreSQL, nama database wajib berakhiran `_test` |

- `test:db` butuh `DATABASE_URL_TEST` (dari shell atau `apps/backend/.env`). Pengaman `test/db/support/test-db-url.ts` menolak jalan **sebelum** ada query kalau URL kosong, bukan PostgreSQL, punya parameter di luar `schema`/`connection_limit`/`connect_timeout`/`pool_timeout`/`sslmode`, schema selain `public`, nama database tidak berakhiran `_test`, atau host+port+database sama dengan `DATABASE_URL`.
- Global setup menjalankan Prisma CLI lokal (`node_modules/prisma/build/index.js`, bukan `npx`) dengan `DATABASE_URL` = url tes: `migrate deploy`, lalu `migrate diff --exit-code` untuk cek drift.
- Tiap berkas mulai dari tabel kosong (`TRUNCATE ... CASCADE`, kecuali `_prisma_migrations` dan `wallet_categories`). App memakai `AppModule` asli, hanya `CLOCK` yang ditimpa.
- `wallet.db-spec.ts` menjalankan skenario Dompet yang sama ke repository memori dan PostgreSQL lalu membandingkan hasilnya.
- **Tes ini mengosongkan database tes.** Langkah menyiapkan PostgreSQL ada di `docs/cara-menjalankan.md`.
