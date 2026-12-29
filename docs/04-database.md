# 04 · Database: KosKita

> Pemilik dokumen: Fitri (Database) · Versi 1.15 · 29 Desember 2026 (Versi 1.14: 28 Desember 2026; Versi 1.13: 28 Desember 2026; Versi 1.12: 27 Desember 2026; Versi 1.11: 27 Desember 2026; Versi 1.10: 27 Desember 2026; Versi 1.9: 27 Desember 2026; Versi 1.0: 24 November 2026; Versi 1.1: 26 November 2026; Versi 1.2: 3 Desember 2026; Versi 1.3: 8 Desember 2026; Versi 1.4: 16 Desember 2026; Versi 1.5: 17 Desember 2026; Versi 1.6: 22 Desember 2026; Versi 1.7: 24 Desember 2026; Versi 1.8: 25 Desember 2026)
> Acuan: [`contracts/openapi.yaml`](../contracts/openapi.yaml) v1.7.0 · [`docs/02-arsitektur.md`](02-arsitektur.md) · [`docs/01-produk.md`](01-produk.md)
> Skema: [`apps/backend/prisma/schema.prisma`](../apps/backend/prisma/schema.prisma) · Migrasi: [`20261124000000_init`](../apps/backend/prisma/migrations/20261124000000_init/migration.sql), [`20261126000000_bill_due_date`](../apps/backend/prisma/migrations/20261126000000_bill_due_date/migration.sql), [`20261216000000_zero_share_settled`](../apps/backend/prisma/migrations/20261216000000_zero_share_settled/migration.sql), [`20261217000000_task_kind`](../apps/backend/prisma/migrations/20261217000000_task_kind/migration.sql)

**Perubahan versi 1.1 (Iterasi 26 Nov 2026, PTG-06 tenggat bayar patungan):** satu kolom baru `bills.due_date` (`date`, nullable) dan satu index `bills_status_due_date_created_at_idx`. Tidak ada tabel baru, tidak ada kolom yang dihapus atau diganti tipe. `dueStatus` dan `daysLeft` **tidak** disimpan (N10). Detail di bagian 4, 6, 7, 9, dan 12.

**Perubahan versi 1.2 (Iterasi 3 Des 2026, PTG-07 "Buat lagi" tagihan):** **skema dan migrasi tidak berubah.** Tidak ada tabel, kolom, index, constraint, atau migrasi baru. Bagian 13 menjelaskan kenapa skema yang ada sudah cukup, query mana yang dipakai fitur ini dan index yang menutupnya, serta kenapa sengaja tidak ada kolom `source_bill_id` atau unique "anti tagihan kembar".

**Perubahan versi 1.3 (Iterasi 8 Des 2026, PTG-08 pesan tagih siap kirim):** **skema dan migrasi tidak berubah lagi.** Pesan tagih disusun di mobile dari `getBill` + `getGroup` lalu dikirim lewat menu bagikan HP; tidak ada yang tersimpan. Bagian 14 menjelaskan kolom sumber tiap isi pesan, index yang menutup query-nya, kenapa sengaja tidak ada tabel log pengingat, dan konfirmasi dari sisi database untuk keputusan QA-03 (K44: panjang judul dihitung per code point).

**Perubahan versi 1.4 (Iterasi 16 Des 2026, paket perbaikan "Pesan tagih aman" PRB-01 s.d. PRB-04):** **struktur tabel tidak berubah** (tidak ada tabel, kolom, index, enum, atau constraint baru). Ada **satu migrasi data** `20261216000000_zero_share_settled` untuk PRB-03: bagian Rp0 lama yang masih `belum_bayar`/`menunggu_konfirmasi` jadi `lunas`, lalu tagihan `open` yang semua bagiannya `lunas` jadi `settled`. Isinya hanya `UPDATE`, idempoten. Di `schema.prisma` yang berubah hanya komentar acuan kontrak (1.2.0 → 1.3.0) dan daftar migrasi. Detail di bagian 15.

**Perubahan versi 1.5 (Iterasi 17 Des 2026, KLH-04 "Tandai ujian"):** satu enum baru `TaskKind` (`tugas`, `ujian`) dan satu kolom baru `study_tasks.kind` (`NOT NULL DEFAULT 'tugas'`), lewat migrasi `20261217000000_task_kind`. Tidak ada tabel baru, tidak ada index atau CHECK baru, tidak ada kolom yang dihapus atau diganti tipe. Semua tugas lama otomatis `tugas` tanpa skrip data. Label tenggat tetap dihitung saat request (N12). Keputusan indeks K67: **tidak menambah index** (alasan di 16.3). Detail di bagian 3, 4, 6, 9, 12, dan 16.

**Perubahan versi 1.6 (Iterasi 22 Des 2026, DPT-07 "Lanjut anggaran bulan lalu"):** **skema dan migrasi tidak berubah.** Tidak ada tabel, kolom, index, enum, constraint, atau migrasi baru, dan `schema.prisma` tidak disentuh sama sekali (komentar acuan tetap 1.4.0, sesuai arsitektur 15.6 Langkah B; kontrak 1.4.1 hanya berubah teks). Bagian 17 menjelaskan kenapa tabel `budgets` yang ada sudah cukup, query bulan lalu dan index yang menutupnya, apa yang terjadi di database saat bulan berganti, dan kenapa sengaja tidak ada kolom "disalin dari bulan" atau baris anggaran yang dibuat otomatis.

**Perubahan versi 1.7 (Iterasi 24 Des 2026, paket perbaikan "Bulan anggaran ikut server" PRB-05 s.d. PRB-07):** **skema dan migrasi tidak berubah.** Semua perbaikan ada di mobile (arsitektur 16.5, "Backend dan database: tidak ada perubahan"). `schema.prisma` tidak disentuh (komentar acuan tetap 1.4.0). Bagian 18 menjelaskan kenapa tidak ada yang perlu disimpan, sumber "bulan server" dari sisi database, dan apa yang terjadi di tabel `budgets` pada tiap skenario 422.

**Perubahan versi 1.8 (Iterasi 25 Des 2026, DPT-08 "Jatah minggu ini"):** **skema dan migrasi tidak berubah.** Kontrak 1.5.0 hanya menambah skema respons `WeeklyAllowance` dan field `BudgetStatus.week`; semua angkanya turunan dari `budgets.amount` dan `transactions` yang sudah ada, jadi dihitung saat request dan tidak disimpan. `schema.prisma` tidak disentuh (komentar acuan tetap 1.4.0, sesuai arsitektur 17.6 Langkah B dan cek Joko "`git diff apps/backend/prisma/` kosong"). Bagian 19 menjelaskan pemetaan tiap field ke tabel, dua query agregat tambahan dan index yang menutupnya (konfirmasi asumsi arsitektur 17.11 no. 1), serta kenapa sengaja tidak ada tabel atau kolom "jatah mingguan".

**Perubahan versi 1.9 (Pematangan 27 Des 2026, paket pengerasan keamanan PMT-01 s.d. PMT-06):** **skema dan migrasi tidak berubah.** Deteksi reuse refresh token memakai kolom `refresh_tokens.used_at`/`revoked_at` yang sudah ada sejak 1.0; kunci login per email dan semua batas laju disimpan di memori proses, bukan database (arsitektur K107, K114, K119). `schema.prisma` tidak disentuh (komentar acuan tetap 1.4.0), sesuai cek Joko "`git diff apps/backend/prisma/` kosong". Bagian 20 menjawab pertanyaan arsitektur 18.6 Langkah B: **index `refresh_tokens_user_id_idx` sudah ada sejak migrasi init**, jadi `revokeAllForUser` tidak perlu index baru. Juga ada pemetaan tiap status `ConsumeResult` ke kolom, satu saran kecil untuk `where` di `revokeAllForUser`, dan syarat retensi baris supaya deteksi reuse tetap jalan.

**Perubahan versi 1.10 (Pematangan 27 Des 2026 #2, smoke test ke PostgreSQL asli PMT-07 s.d. PMT-10):** **skema dan migrasi tidak berubah**, karena cek drift tidak menemukan beda. Bagian 21 berisi hasil PMT-09 (Langkah B arsitektur 19.6): perbandingan isi empat migrasi dengan `schema.prisma` (cocok, 57 pernyataan DDL ditambah 12 CHECK), kenapa CHECK tulisan tangan tidak dianggap drift oleh `migrate diff` (K132), konfirmasi bahwa hanya `wallet_categories` yang tidak boleh di-truncate (K133), dan bukti dari kode Prisma 6.19.3 bahwa `migrate deploy` membuat `koskita_test` sendiri kalau belum ada. Ada satu catatan untuk Indah/Bagus: port 5433 di jalur Docker bisa bentrok dengan container `koskita` milik Lead PM. Langkah yang butuh PostgreSQL hidup (`migrate deploy`, `migrate status`, `migrate diff --from-url`) **belum dijalankan** di langkah ini dan tercatat sebagai belum teruji.

**Perubahan versi 1.11 (Pematangan 27 Des 2026 #2 lanjutan, rapikan temuan rendah dan nit PMT-11 s.d. PMT-16):** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh (komentar acuan tetap 1.4.0, kontrak tetap 1.6.0). Bagian 22 menjawab tugas Langkah A arsitektur 20.6: cek K150 dari sisi PostgreSQL. Nama database di URL koneksi **peka huruf besar** dan tidak dilipat, sedangkan `current_database()` mengembalikan nama persis seperti tersimpan di `pg_database`. Bagian itu juga memuat jebakan `CREATE DATABASE` tanpa tanda kutip, perilaku nama yang lebih dari 63 byte (ditolak dengan aman), dan saran `::text` untuk query `current_database()` di `resetDatabase`.

**Perubahan versi 1.12 (Pematangan 27 Des 2026 #3, "Sesi dan teks aman" PMT-17 s.d. PMT-22):** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh (komentar acuan di `schema.prisma` tetap 1.4.0). Kontrak naik ke 1.7.0 hanya karena empat `pattern` K154; database tidak punya CHECK untuk pola teks, jadi tidak ada yang perlu diubah. Data lama **tidak dibersihkan** (K154, produk 23.4 no. 5). Bagian 23 menjelaskan kenapa tidak ada butir yang menyentuh database, kenapa karakter tak terlihat tidak bisa membuat baris dobel di kunci unik nama/judul (memang tidak ada kunci unik di sana), satu query baca saja untuk menghitung data lama yang berisi empat karakter itu, dan satu catatan info untuk Bagus/Hendra soal email.

**Perubahan versi 1.13 (Pematangan 28 Des 2026 #4, "Sesi tuntas dan Beranda/Dompet ikut tanggal server" PMT-23 s.d. PMT-29):** **tidak ada perubahan skema atau migrasi.** Semua perubahan ada di `apps/mobile/` (arsitektur 22.5). `apps/backend/prisma/` tidak disentuh (komentar acuan tetap 1.4.0, kontrak tetap 1.7.0). Bagian 24 menjelaskan apa yang terjadi di tabel `refresh_tokens` saat refresh basi dibuang (K165–K167): satu baris token "yatim" tetap aktif sampai kedaluwarsa (30 hari), tidak bisa dipakai dari HP, dan tetap ikut tercabut kalau deteksi reuse menyala. Tanggal server untuk Beranda/Dompet datang dari jam server (`Clock`), bukan dari tabel, jadi tidak ada kolom yang perlu ditambah.

**Perubahan versi 1.14 (Pematangan 28 Des 2026 #5, "Siap tes di HP" PMT-30 s.d. PMT-34):** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh (komentar acuan tetap 1.4.0, kontrak tetap 1.7.0). Bagian 25 menjelaskan data apa yang tersimpan di database lokal saat Lead PM mencoba KosKita di HP, butir daftar cek mana yang dijaga database dan mana yang tidak (misalnya email dobel ditolak `users_email_key`, tapi transaksi kembar tidak dicegah di database), kenapa sesi tetap hidup setelah backend di-restart sementara kunci gagal masuk hilang, kenapa `npm run test:db` aman dijalankan tanpa menghapus data tes HP, serta query baca saja untuk mengecek hasil tes.

**Perubahan versi 1.15 (Pematangan 29 Des 2026 #6, "Tutup butir 4" PMT-35 s.d. PMT-38):** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh (komentar acuan tetap 1.4.0, kontrak tetap 1.7.0). Satu-satunya perubahan adalah nit PMT-37 dari review Joko #5: query bersih-bersih di 25.4 langkah 1 sekarang hanya menghapus grup yang **punya anggota akun uji** dan tidak punya anggota lain. Sebelumnya grup tanpa anggota sama sekali (bisa terjadi lewat `leaveGroup`) ikut terhapus walau milik akun lain. Detail dan tabel uji logika di bagian 26.

Tujuan utama skema ini: **data tidak dobel**. Tiap fakta disimpan sekali (3NF), duplikat dicegah oleh unique constraint di database (bukan cuma di kode), dan aturan angka yang paling penting dijaga lagi oleh CHECK constraint.

---

## 1. Ringkasan

| Hal | Pilihan |
|---|---|
| Database | PostgreSQL lokal (13 ke atas, karena memakai `gen_random_uuid()` bawaan) |
| ORM | Prisma **6.x** (`prisma` dan `@prisma/client` versi 6). Prisma 7 memindahkan `url` ke `prisma.config.ts`, jadi jangan naik versi tanpa menyesuaikan skema. |
| Primary key | `id` UUID (`@default(uuid())`, kolom `uuid`) di semua tabel |
| Waktu | `created_at`, `updated_at` di semua tabel, tipe `timestamptz(3)` (UTC) |
| Uang | `Int` rupiah utuh. Nilai input dibatasi 1..100.000.000 lewat CHECK. Total agregat dihitung saat query, tidak disimpan. |
| Tanggal transaksi | `date` (tanpa jam, kalender WIB) |
| Bulan anggaran | `char(7)` format `YYYY-MM`, sama dengan skema `Month` di kontrak |
| Jam kuliah | `smallint` menit sejak 00:00 WIB (08:00 = 480) |
| Penamaan | Model PascalCase di Prisma, tabel dan kolom snake_case di PostgreSQL (`@@map`/`@map`) |
| Soft delete | Tidak dipakai. Tidak ada fitur MVP yang butuh "pulihkan data terhapus". |

## 2. Diagram relasi (ER)

```mermaid
erDiagram
  users ||--o{ refresh_tokens : "punya"
  users ||--o{ transactions : "mencatat"
  users ||--o{ budgets : "mengatur"
  wallet_categories ||--o{ transactions : "mengelompokkan"
  users ||--o{ group_members : "ikut"
  groups ||--o{ group_members : "beranggota"
  groups ||--o{ bills : "punya"
  users ||--o{ bills : "membayar (payer_id)"
  users ||--o{ bills : "membuat (created_by_id)"
  bills ||--|{ bill_shares : "dibagi jadi"
  users ||--o{ bill_shares : "menanggung"
  users ||--o{ class_schedules : "punya"
  users ||--o{ study_tasks : "punya"
  class_schedules |o--o{ study_tasks : "ditaut (opsional)"

  users {
    uuid id PK
    varchar email UK "huruf kecil"
    varchar password_hash
    varchar name
    varchar campus "nullable"
    timestamptz created_at
    timestamptz updated_at
  }
  refresh_tokens {
    uuid id PK
    uuid user_id FK
    char token_hash UK "SHA-256 hex"
    timestamptz expires_at
    timestamptz used_at "nullable"
    timestamptz revoked_at "nullable"
  }
  wallet_categories {
    uuid id PK
    CategoryCode code UK
    TransactionType type
    varchar label
    smallint sort_order
  }
  transactions {
    uuid id PK
    uuid user_id FK
    CategoryCode category FK "ke wallet_categories.code"
    int amount
    date date
    varchar note "nullable"
  }
  budgets {
    uuid id PK
    uuid user_id FK
    char month "YYYY-MM"
    int amount
  }
  groups {
    uuid id PK
    varchar name
    char invite_code UK
  }
  group_members {
    uuid id PK
    uuid group_id FK
    uuid user_id FK
    timestamptz joined_at
  }
  bills {
    uuid id PK
    uuid group_id FK
    varchar title
    int total_amount
    SplitMethod split_method
    uuid payer_id FK
    uuid created_by_id FK
    BillStatus status
    date due_date "nullable, PTG-06a"
  }
  bill_shares {
    uuid id PK
    uuid bill_id FK
    uuid user_id FK
    int amount
    ShareStatus status
  }
  class_schedules {
    uuid id PK
    uuid user_id FK
    varchar course_name
    smallint day_of_week
    smallint start_minute
    smallint end_minute
    varchar room "nullable"
  }
  study_tasks {
    uuid id PK
    uuid user_id FK
    uuid schedule_id FK "nullable"
    varchar title
    timestamptz deadline
    varchar note "nullable"
    TaskStatus status
    TaskKind kind "default tugas, KLH-04"
    timestamptz completed_at "nullable"
  }
```

(Kolom `created_at` dan `updated_at` ada di semua tabel; di diagram hanya ditulis di `users` supaya ringkas.)

## 3. Enum

| Enum Prisma | Nilai | Skema kontrak |
|---|---|---|
| `TransactionType` | `income`, `expense` | `TransactionType` |
| `CategoryCode` | `food`, `transport`, `housing_bills`, `study`, `leisure`, `other_expense`, `allowance`, `side_job`, `scholarship`, `other_income` | `Category` |
| `SplitMethod` | `equal`, `manual` | `SplitMethod` |
| `BillStatus` | `open`, `settled` | `BillStatus` |
| `ShareStatus` | `belum_bayar`, `menunggu_konfirmasi`, `lunas` | `ShareStatus` |
| `TaskStatus` | `belum`, `selesai` | `TaskStatus` |
| `TaskKind` (1.5) | `tugas`, `ujian` | `TaskKind` (kontrak 1.4.0) |

Nilai enum sama persis dengan kontrak, jadi mapper cukup meneruskan nilainya tanpa tabel konversi. Bahasa nilai mengikuti K17 di arsitektur.

## 4. Keputusan normalisasi (supaya data tidak dobel)

| # | Keputusan | Alasan |
|---|---|---|
| N1 | **Tipe transaksi tidak disimpan di `transactions`.** Tipe (`income`/`expense`) diturunkan dari `wallet_categories.type` lewat relasi `category → code`. | Kategori menentukan tipe. Kalau tipe disimpan juga di tiap transaksi, ada ketergantungan transitif (melanggar 3NF) dan bisa muncul baris "Makan" bertipe `income`. Dengan cara ini `CATEGORY_TYPE_MISMATCH` mustahil tersimpan. Backend tetap mengecek `type` dari request terhadap kategori untuk membalas 422. |
| N2 | **Label kategori disimpan sekali** di `wallet_categories`, diisi oleh migrasi (bukan seed). | `listWalletCategories` dan `CategoryTotal.label` membaca tabel ini. Label tidak diulang di tiap transaksi. Karena diisi di migrasi, FK `transactions.category` selalu punya pasangan di database mana pun yang sudah dimigrasi. |
| N3 | **Total dan saldo tidak disimpan.** `MonthSummary`, `BudgetStatus.totalExpense`, `DailyAllowance`, `WeeklyAllowance` (1.8), `GroupBalances`, `SplitTotals`, `memberCount` dihitung saat request. | Angka turunan yang disimpan bisa basi kalau satu transaksi/bagian berubah. Data per user kecil, jadi query agregat dengan index di bawah sudah cepat. |
| N4 | **`GroupMember` hanya menyimpan anggota aktif.** Keluar grup = baris dihapus. Gabung lagi = baris baru dengan `joined_at` baru. | Sesuai Review Focus no. 4: gabung ulang tidak membuat duplikat (unik `group_id + user_id`) dan `joinedAt` baru. Tagihan lama tetap utuh karena `bill_shares.user_id` menunjuk ke `users`, bukan ke `group_members`. `memberCount` = `COUNT(*)` tanpa filter tambahan. |
| N5 | **`bill_shares.user_id` ke `users`**, bukan ke `group_members`. | Bagian tagihan harus tetap ada walau pemiliknya keluar grup setelah lunas. |
| N6 | **`bills.status` disimpan** walau sebenarnya bisa diturunkan dari bagian. Ini satu-satunya denormalisasi yang disengaja. | `listGroupBills?status=` butuh filter plus paginasi kursor yang cepat, dan arsitektur K15 sudah mewajibkan status bagian dan status tagihan diubah dalam satu transaksi Prisma. Aturan: setiap perubahan `bill_shares.status` → di transaksi yang sama hitung ulang `bills.status` (`settled` jika semua bagian `lunas`, selain itu `open`). |
| N7 | **`bills.total_amount` disimpan** bersama bagian. | Total adalah input pengguna dan muncul di kontrak (`Bill.totalAmount`). Jumlah `bill_shares.amount` = `total_amount` dijaga use case `createBill` (bagi rata menghasilkan jumlah tepat; manual dicek `SHARES_SUM_MISMATCH`). Bagian tidak bisa diubah setelah tagihan dibuat, jadi tidak bisa menyimpang. |
| N8 | **`StudyTask.courseName` tidak disimpan.** Diambil dari `class_schedules.course_name` lewat `schedule_id`. | Kalau nama mata kuliah diubah di jadwal, tugas otomatis ikut. Hapus jadwal → `schedule_id` jadi `NULL` (`onDelete: SetNull`), `courseName` di respons jadi `null` sesuai kontrak. |
| N9 | **Email disimpan huruf kecil** (CHECK `email = lower(email)`). | Unique `users.email` jadi tidak bisa diakali dengan `Ani@x.id` vs `ani@x.id`. Backend wajib `toLowerCase()` + trim sebelum simpan dan sebelum cari saat login. |
| N10 | **Tenggat disimpan sekali di `bills.due_date`; `dueStatus` dan `daysLeft` tidak disimpan.** | Tenggat milik tagihan, bukan milik tiap bagian, jadi tidak diulang di `bill_shares` (satu tagihan, satu tanggal; `DueShare.dueDate` diambil lewat join). `dueStatus`/`daysLeft` tergantung "hari ini WIB", jadi kalau disimpan akan basi tiap tengah malam; dihitung `computeDueStatus` saat request (K24). Kolom nullable tanpa default: tagihan lama otomatis `NULL` = tanpa tenggat, sesuai `Bill.dueDate: null` di kontrak. |
| N11 | **`DueShare.groupName`, `billTitle`, `amount` tidak disalin** ke tabel lain. | Semua sudah ada di `groups.name`, `bills.title`, `bill_shares.amount`. `HomeSummary.dueShares` cuma hasil query gabungan, tidak ada tabel "pengingat". |
| N12 | **Jenis item disimpan sekali di `study_tasks.kind`; ujian tidak punya tabel sendiri, dan "ujian sudah lewat" tidak disimpan.** | Ujian dan tugas punya atribut yang sama (judul, waktu, catatan, mata kuliah, status), jadi tabel `exams` terpisah akan mengulang struktur dan memecah daftar campur + paginasi (K59). Jenis adalah fakta milik item itu sendiri, satu nilai per baris, jadi cukup satu kolom enum (3NF tetap terjaga). `deadlineLabel`, `isPastExam`, dan "masuk Beranda" tergantung jam sekarang, jadi kalau disimpan akan basi; dihitung saat request (K60–K62, K68). |

## 5. Unique constraint dan alasannya

| Constraint | Kolom | Mencegah |
|---|---|---|
| `users_email_key` | `users.email` | Dua akun dengan email sama (`409 EMAIL_TAKEN`). Backend menangkap error Prisma `P2002` dan membalas 409, jadi aman juga saat dua request daftar datang bersamaan. |
| `refresh_tokens_token_hash_key` | `refresh_tokens.token_hash` | Satu token terdaftar dua kali; juga jadi index pencarian saat `refreshTokens`/`logout`. |
| `wallet_categories_code_key` | `wallet_categories.code` | Kategori ganda; jadi target FK `transactions.category`. |
| `wallet_categories_type_sort_order_key` | `type, sort_order` | Dua kategori dengan urutan tampil sama dalam satu tipe. |
| `budgets_user_id_month_key` | `user_id, month` | Dua anggaran untuk bulan yang sama. `setBudget` (PUT) memakai `upsert` dengan kunci ini. |
| `groups_invite_code_key` | `groups.invite_code` | Dua grup dengan kode undangan sama. Jika `createInviteCode` kebetulan menghasilkan kode yang sudah ada, backend menangkap `P2002` lalu membuat kode baru (coba ulang maks 5 kali). |
| `group_members_group_id_user_id_key` | `group_id, user_id` | Anggota ganda. `joinGroup` yang idempoten memakai kunci ini: sudah ada → kembalikan grup tanpa insert. |
| `bill_shares_bill_id_user_id_key` | `bill_id, user_id` | Satu orang punya dua bagian di tagihan yang sama (misal `shares` manual berisi userId ganda). |

## 6. Index dan alasannya

Semua foreign key punya index (sendiri atau sebagai kolom pertama dari index gabungan).

| Index | Kolom | Dipakai oleh |
|---|---|---|
| `refresh_tokens_user_id_idx` | `user_id` | FK; cabut semua token user bila diperlukan. |
| `refresh_tokens_expires_at_idx` | `expires_at` | Bersih-bersih token kedaluwarsa (`DELETE ... WHERE expires_at < now()`). |
| `transactions_user_id_date_created_at_id_idx` | `user_id, date DESC, created_at DESC, id DESC` | `listTransactions` (filter bulan + urutan + kursor `(date, created_at, id)`), `getMonthSummary`, jatah harian (`spentBeforeToday`, `spentToday`), Beranda. Juga menutup FK `user_id`. (1.8) Juga jatah minggu (`spentBeforeWeek`, `spentThisWeek`), lihat 19.2. |
| `transactions_category_idx` | `category` | FK ke `wallet_categories.code`. |
| `budgets_user_id_month_key` | `user_id, month` (unik) | `getBudgetStatus`, Beranda. Menutup FK `user_id`. (1.6) Juga `GET` anggaran bulan lalu untuk DPT-07: satu lookup unik per layar, lihat 17.2. |
| `group_members_group_id_joined_at_idx` | `group_id, joined_at` | `getGroup` (anggota urut `joinedAt` menaik), `splitEqually` (urutan sisa Rp1), `assertMember`, `memberCount`. |
| `group_members_user_id_joined_at_idx` | `user_id, joined_at DESC` | `listMyGroups` (urut `joinedAt` menurun), Beranda `hasGroups`. |
| `bills_group_id_created_at_id_idx` | `group_id, created_at DESC, id DESC` | `listGroupBills` tanpa filter + kursor. Menutup FK `group_id`. |
| `bills_group_id_status_created_at_id_idx` | `group_id, status, created_at DESC, id DESC` | `listGroupBills?status=open|settled`. |
| `bills_status_due_date_created_at_idx` (baru 1.1) | `status, due_date, created_at` | PTG-06c `dueShares`: filter `status = 'open' AND due_date IS NOT NULL`, urut `due_date` lalu `created_at` (K28). Planner bisa mulai dari sisi tagihan (rentang `due_date` per status) atau dari `bill_shares_user_id_status_idx` (bagian `belum_bayar` milik user) lalu join `bills` lewat PK; dua jalur sama-sama tertutup index. Index yang sama siap dipakai pengingat jatuh tempo di backlog (scan semua tagihan `open` per tanggal) tanpa migrasi lagi. Tagihan tanpa tenggat (`NULL`) tersimpan di ujung index, jadi tidak mengganggu rentang tanggal. |
| `bills_payer_id_idx`, `bills_created_by_id_idx` | `payer_id`, `created_by_id` | FK. |
| `bill_shares_bill_id_status_idx` | `bill_id, status` | Detail tagihan, cek `BILL_HAS_PAYMENTS`, hitung ulang `bills.status`, saldo grup (join `bills` per grup lalu filter status belum lunas). |
| `bill_shares_user_id_status_idx` | `user_id, status` | FK; bagian saya yang belum lunas (Beranda, `leaveGroup`). |
| `class_schedules_user_id_day_of_week_start_minute_idx` | `user_id, day_of_week, start_minute` | `listSchedules` (urut hari lalu jam), `?dayOfWeek=`, `classesToday`, `findConflicts` (jadwal lain di hari sama). |
| `study_tasks_user_id_status_deadline_id_idx` | `user_id, status, deadline, id` | `listTasks?status=belum` (urut deadline menaik + kursor), Beranda `upcomingTasks` (3 teratas). (1.5) Juga `?kind=` dan syarat "buang ujian lewat" di Beranda sebagai filter tambahan, lihat 16.3. |
| `study_tasks_user_id_status_completed_at_id_idx` | `user_id, status, completed_at DESC, id DESC` | `listTasks?status=selesai` (urut `completedAt` menurun + kursor). (1.5) Juga `?status=selesai&kind=`. |
| `study_tasks_schedule_id_idx` | `schedule_id` | FK; `SET NULL` saat jadwal dihapus. |

## 7. Aturan di level database (CHECK constraint)

Prisma belum bisa menulis CHECK di `schema.prisma`, jadi ditulis tangan di akhir `migration.sql`. Ini lapis terakhir: validasi utama tetap di backend supaya error yang keluar berbentuk kontrak (400/422). Kalau CHECK sampai kena, itu tanda ada bug di backend.

| Constraint | Aturan | Sumber |
|---|---|---|
| `users_email_lowercase_chk` | `email = lower(email)` | N9 |
| `refresh_tokens_token_hash_chk` | 64 karakter hex huruf kecil | K4 (simpan hash SHA-256) |
| `transactions_amount_chk`, `budgets_amount_chk`, `bills_total_amount_chk` | 1..100.000.000 | `PositiveRupiah` |
| `bill_shares_amount_chk` | 0..100.000.000 | `ShareInput.amount` = `Rupiah` (boleh 0, misal tagihan Rp1 dibagi 3) |
| `budgets_month_chk` | `^[0-9]{4}-(0[1-9]|1[0-2])$` | `Month` |
| `groups_invite_code_chk` | `^[A-HJ-NP-Z2-9]{6}$` | `InviteCode` |
| `class_schedules_day_of_week_chk` | 1..7 | `DayOfWeek` |
| `class_schedules_minutes_chk` | 0..1439 | `Time` |
| `class_schedules_time_range_chk` | `end_minute > start_minute` | `TIME_RANGE_INVALID` |
| `study_tasks_completed_at_chk` | `completed_at` terisi jika dan hanya jika `status = 'selesai'` | KLH-02 (centang selesai / batal) |

**Sengaja tidak ada CHECK untuk `bills.due_date`.** Rentang "hari ini s.d. +366 hari" bergantung pada tanggal saat request, bukan nilai tetap. CHECK berbasis `now()` atau `created_at` akan menolak data tes yang memakai jam palsu (`today` disuntik ke use case) dan bisa membuat restore backup gagal. Validasi rentang cukup di `checkDueDate` + DTO (400 `details.dueDate`, K22). Karena tenggat tidak bisa diubah setelah dibuat, tidak ada jalur update yang perlu dijaga.

## 8. Aturan hapus (onDelete)

| Relasi | Aksi | Alasan |
|---|---|---|
| `users` → `refresh_tokens`, `transactions`, `budgets`, `class_schedules`, `study_tasks`, `group_members` | `Cascade` | Data pribadi ikut pemiliknya. (Hapus akun belum ada di MVP; ini hanya untuk kebersihan data tes.) |
| `users` → `bills.payer_id`, `bills.created_by_id`, `bill_shares.user_id` | `Restrict` | Catatan patungan menyangkut orang lain; user tidak boleh terhapus diam-diam dan membuat utang hilang. |
| `groups` → `group_members`, `bills` | `Cascade` | Hapus grup belum ada di MVP; kalau nanti ada, isinya ikut. |
| `bills` → `bill_shares` | `Cascade` | `deleteBill` cukup hapus baris tagihan; bagiannya ikut terhapus. |
| `class_schedules` → `study_tasks.schedule_id` | `SetNull` | Kontrak `deleteSchedule`: tugas jadi tanpa mata kuliah. |
| `wallet_categories` → `transactions` | `Restrict` | Kategori yang dipakai tidak boleh hilang. |

## 9. Pemetaan tabel ke skema kontrak

| Skema kontrak | Sumber data | Catatan mapper |
|---|---|---|
| `User` | `users` | `passwordHash` **tidak pernah** ikut respons. `campus` null tetap null. String kosong dari `updateMyProfile` disimpan sebagai `NULL`. |
| `AuthTokens.refreshToken` | `refresh_tokens` | Token asli (acak, mis. 32 byte base64url) hanya dikirim ke klien. DB menyimpan `sha256(token)` hex. Rotasi: cari hash → harus `used_at IS NULL`, `revoked_at IS NULL`, `expires_at > now()` → isi `used_at`, buat baris baru. Gagal → `401 SESSION_EXPIRED`. `logout` mengisi `revoked_at` (tetap 204 walau tidak ketemu). |
| `CategoryInfo` | `wallet_categories` | Urut `type` (`expense` dulu) lalu `sort_order`. |
| `Transaction` | `transactions` + `wallet_categories` | `type` = `categoryInfo.type` (pakai `include: { categoryInfo: true }`). `date` kolom `date` → string `YYYY-MM-DD` (ambil bagian tanggal UTC dari objek Date Prisma; jangan dikonversi ke WIB lagi). |
| `TransactionPage` | `transactions` | Kursor = base64 `(date, createdAt, id)`; filter `date` di antara hari pertama dan terakhir bulan. |
| `MonthSummary`, `CategoryTotal` | `transactions` `groupBy category` + `wallet_categories` | `totalIncome`/`totalExpense` = jumlah per tipe kategori. Hasil `_sum` dari Prisma bisa melebihi `Int` 32-bit di level agregat; PostgreSQL mengembalikan `bigint` untuk `SUM(integer)`, Prisma mengubahnya ke `number`, aman di bawah 2^53 (K8). |
| `BudgetStatus`, `DailyAllowance`, `WeeklyAllowance` (1.8) | `budgets` + jumlah `transactions` pengeluaran | `budgets.amount` → `amount`; sisanya dari rumus domain. `week` dan `today` hanya terisi untuk bulan berjalan (rincian 19.1). |
| `GroupSummary` | `group_members` (milik saya) + `groups` + hitung anggota + saldo | `memberCount` = `_count.members`. `myNetBalance`, `isSettledForMe` dari `computeNetBalances`. |
| `GroupDetail`, `GroupMember` | `groups` + `group_members` + `users` | Anggota urut `joined_at` menaik. `campus` dari `users`. |
| `BalanceEntry`, `GroupBalances` | `bill_shares` (status `belum_bayar`/`menunggu_konfirmasi`, `user_id <> bills.payer_id`) join `bills` (per `group_id`) | Satu baris = `user_id` utang `amount` ke `bills.payer_id`. Netto per pasangan di domain. |
| `SplitTotals` | Sama, untuk semua grup yang saya ikuti | `hasGroups` = ada baris `group_members` untuk saya. |
| `Bill`, `BillShare`, `MemberRef` | `bills` + `bill_shares` + `users` (payer, createdBy, pemilik bagian) | Bagian urut `joined_at` peserta di grup (join `group_members`); peserta yang sudah keluar ditaruh di akhir, urut `bill_shares.created_at`. `canDelete` dari `canDeleteBill`. |
| `Bill.dueDate`, `dueStatus`, `daysLeft` (1.2.0) | `bills.due_date` | `dueDate`: `NULL` → `null`; selain itu `utcMidnightToDate(due_date)` → `YYYY-MM-DD` (sama seperti `transactions.date`, jangan `toISOString()` zona lokal). Simpan dengan `dateToUtcMidnight`. `dueStatus` + `daysLeft` dari `computeDueStatus({ dueDate, billStatus: bills.status, today: todayWib(now) })`, tidak dibaca dari DB. `CreateBillRequest.dueDate` `null`/tidak dikirim → kolom `NULL`. |
| `DueShare` (1.2.0) | `bill_shares` join `bills` join `groups` join `group_members` | Query `HomeSources.dueShares(userId)`: `bill_shares.user_id = :me AND bill_shares.status = 'belum_bayar' AND bills.status = 'open' AND bills.due_date IS NOT NULL` dan ada baris `group_members (group_id = bills.group_id, user_id = :me)` (grup yang **masih** diikuti; unik `group_id+user_id` membuat cek ini satu lookup index). `ORDER BY bills.due_date, bills.created_at, bill_shares.id LIMIT 3` (K28). Bagian milik pembayar otomatis tidak ikut karena statusnya sudah `lunas` sejak dibuat. (1.4, kontrak 1.3.0) Bagian Rp0 juga `lunas` sejak dibuat (K51) dan data lamanya dibereskan migrasi `zero_share_settled`; backend tetap menambah syarat `bill_shares.amount > 0` sebagai pengaman eksplisit (arsitektur 13.1). `shareId` = `bill_shares.id`, `groupName` = `groups.name`, `billTitle` = `bills.title`, `amount` = `bill_shares.amount`. Contoh Prisma: `billShare.findMany({ where: { userId, status: 'belum_bayar', bill: { status: 'open', dueDate: { not: null }, group: { members: { some: { userId } } } } }, include: { bill: { include: { group: true } } }, orderBy: [{ bill: { dueDate: 'asc' } }, { bill: { createdAt: 'asc' } }, { id: 'asc' }], take: 3 })`. |
| `ClassSchedule`, `ScheduleConflict` | `class_schedules` | `startTime`/`endTime` = menit → `HH:mm` (`480` → `08:00`). Input `HH:mm` → menit. `conflictsWith` dari `findConflicts`. |
| `StudyTask` | `study_tasks` + `class_schedules` | `courseName` = `schedule?.courseName ?? null`. `deadlineLabel` dihitung saat request. Status `selesai` → isi `completed_at = now()`; kembali `belum` → `completed_at = NULL`. (1.5, kontrak 1.4.0) `kind` = `study_tasks.kind` apa adanya (nilai enum sama dengan kontrak, selalu terisi karena `NOT NULL`). `TaskInput.kind` tidak dikirim → backend boleh tidak mengisi field di `create` dan DEFAULT database memberi `tugas`, tapi use case tetap menulis `kind ?? 'tugas'` (arsitektur 14.4) supaya aturan terlihat di kode. `TaskPatch.kind` → `update` hanya bila ada. |
| `HomeSummary` | Gabungan query di atas, termasuk `dueShares` | Tidak ada tabel sendiri (arsitektur bagian 1). |

## 10. Cara menjalankan migrasi

Prasyarat: PostgreSQL lokal jalan (disiapkan Indah di `infra/`) dan `DATABASE_URL` terisi, contoh `postgresql://koskita:koskita@localhost:5432/koskita?schema=public`.

```bash
# terapkan migrasi yang sudah ada (dev/tes)
npx prisma@6.19.0 migrate deploy --schema apps/backend/prisma/schema.prisma

# saat skema berubah, buat migrasi baru
npx prisma@6.19.0 migrate dev --name <nama-perubahan> --schema apps/backend/prisma/schema.prisma

# cek dan rapikan skema
npx prisma@6.19.0 validate --schema apps/backend/prisma/schema.prisma
npx prisma@6.19.0 format --schema apps/backend/prisma/schema.prisma

# buat Prisma Client untuk backend
npx prisma@6.19.0 generate --schema apps/backend/prisma/schema.prisma
```

Setelah `apps/backend/package.json` ada dan memasang `prisma@6`, perintah di atas cukup ditulis `npx prisma ...` tanpa versi.

Penting saat membuat migrasi baru: `migrate dev` membandingkan skema dengan database, dan CHECK constraint tidak dikenal Prisma. Prisma **tidak** akan menghapusnya, tapi jangan pernah mengedit `20261124000000_init/migration.sql` yang sudah diterapkan. Perubahan CHECK ditulis di migrasi baru (`migrate dev --create-only`, lalu tambah SQL tangan).

## 11. Asumsi

1. Prisma dipin di versi 6.x karena skill proyek mewajibkan `url = env("DATABASE_URL")` di `schema.prisma`, dan itu sudah tidak didukung di Prisma 7 ke atas.
2. Refresh token disimpan sebagai SHA-256 (bukan bcrypt) karena token sudah acak panjang dan perlu dicari lewat index unik. Kata sandi tetap bcrypt (K5).
3. Jam kuliah disimpan sebagai menit, bukan `time`, supaya Prisma tidak memaksa tipe `Date` dan cek bentrok cukup membandingkan angka.
4. Tidak ada `createdBy` di `groups` karena kontrak tidak memakainya dan semua anggota setara di MVP.
5. Kategori diisi di migrasi awal. Kalau nanti label berubah, ubah lewat migrasi baru (`UPDATE wallet_categories ...`), bukan seed.
6. Pembersihan token kedaluwarsa belum dijadwalkan. Backend boleh menghapus token kedaluwarsa milik user saat login.
7. (1.1) `due_date` cukup di `bills`, tidak di `bill_shares`: produk menetapkan satu tenggat per tagihan (PTG-06a), bukan per orang.
8. (1.1) Index tenggat memakai `status, due_date, created_at` (saran arsitektur `status, dueDate` ditambah `created_at` supaya urutan K28 kedua juga tertutup). Partial index `WHERE due_date IS NOT NULL` lebih kecil, tapi Prisma 6 tidak bisa menulisnya di `schema.prisma` dan akan terlihat sebagai drift; data per grup kecil, jadi index biasa sudah cukup.

## 12. Riwayat migrasi

| Migrasi | Isi | Aman untuk data lama? |
|---|---|---|
| `20261124000000_init` | Semua tabel MVP, enum, index, CHECK, isi `wallet_categories` | - |
| `20261126000000_bill_due_date` | `ALTER TABLE bills ADD COLUMN due_date DATE` + `CREATE INDEX bills_status_due_date_created_at_idx` | Ya. Kolom nullable tanpa default, PostgreSQL menambahkannya tanpa menulis ulang tabel; semua tagihan lama jadi `NULL` (= `dueStatus: none`). |
| `20261216000000_zero_share_settled` (1.4) | Migrasi data saja: `UPDATE bill_shares` (Rp0 → `lunas`) lalu `UPDATE bills` (`open` yang semua bagiannya `lunas` → `settled`). Tanpa DDL. | Ya. Hanya mengubah baris yang memang salah status menurut aturan PRB-03; idempoten (bagian 15.2). |
| `20261217000000_task_kind` (1.5) | `CREATE TYPE "TaskKind"` + `ALTER TABLE study_tasks ADD COLUMN kind "TaskKind" NOT NULL DEFAULT 'tugas'` | Ya. Default konstan: PostgreSQL 11+ menambah kolom tanpa menulis ulang tabel, dan semua baris lama terbaca `tugas` (contoh uji arsitektur 14.6 no. 11). |
| (1.6, tanpa migrasi) | DPT-07 hanya membaca `budgets` bulan lalu dan memakai `upsert` yang sudah ada (bagian 17). | - |
| (1.7, tanpa migrasi) | PRB-05 s.d. PRB-07 murni mobile; database hanya melayani `GET /v1/home/today` dan `PUT /v1/wallet/budgets/{month}` yang sudah ada (bagian 18). | - |

SQL migrasi 1.1 dicek sama dengan keluaran `prisma migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` (kolom `"due_date" DATE` dan nama index identik), jadi `migrate dev` berikutnya tidak akan melihat drift.

Iterasi 3 Des 2026 (PTG-07) dan 8 Des 2026 (PTG-08) **tidak menambah migrasi**. Iterasi 16 Des 2026 (PRB) menambah satu migrasi data tanpa DDL, jadi hasil `migrate diff --from-empty` tetap sama dengan dua migrasi pertama. Iterasi 17 Des 2026 (KLH-04) menambah satu enum dan satu kolom; hasil `migrate diff --from-empty` naik dari 56 ke 57 objek (bagian 16.6).

## 13. Iterasi 2026-12-03: "Buat lagi" tagihan (PTG-07), tanpa perubahan skema

Acuan: produk bagian 13 (PTG-07a/b/c), arsitektur bagian 11 (K29–K36). Fitur ini murni di mobile: form tagihan baru diisi dari `getBill` + `getGroup`, lalu disimpan lewat `createBill` yang sudah ada. Database cuma melayani tiga query lama.

### 13.1 Kebutuhan data PTG-07 dan sumbernya di tabel

| Kebutuhan | Kolom yang sudah ada | Perlu kolom baru? |
|---|---|---|
| Judul, total, cara bagi, tenggat lama | `bills.title`, `total_amount`, `split_method`, `due_date` | Tidak |
| Pembayar dan pembuat (siapa yang melihat tombol) | `bills.payer_id`, `bills.created_by_id` | Tidak |
| Peserta dan nominal manual | `bill_shares.user_id`, `bill_shares.amount` | Tidak |
| Anggota aktif (saring peserta yang sudah keluar) | `group_members` (N4: hanya anggota aktif) | Tidak |
| Saran judul dan tenggat bulan depan | Dihitung mobile dari `title` dan `due_date` (K31) | Tidak, dan memang **tidak boleh disimpan** (nilai awal form, bukan fakta) |

Kenapa skema lama langsung pas: N4 dan N5 dari versi 1.0 membuat "peserta lama yang sudah keluar" bisa dideteksi tanpa kolom tambahan. Bagian tagihan lama tetap menunjuk ke `users` (tidak hilang saat orang keluar), sedangkan `group_members` hanya berisi anggota yang masih aktif. Jadi `droppedParticipants` = peserta di `bill_shares` yang tidak ada di `group_members`. Itu cukup dihitung dari dua respons kontrak.

### 13.2 Query yang dipakai dan index yang menutupnya

| Langkah PTG-07 | Endpoint | Query utama | Index |
|---|---|---|---|
| Muat tagihan sumber | `getBill` | `bills` by PK, cek keanggotaan `group_members (group_id, user_id)`, `bill_shares WHERE bill_id = ?`, join `users` | `bills_pkey`, `group_members_group_id_user_id_key`, `bill_shares_bill_id_status_idx` (kolom pertama `bill_id`) |
| Muat anggota aktif | `getGroup` | `group_members WHERE group_id = ? ORDER BY joined_at` + `users` | `group_members_group_id_joined_at_idx` |
| Simpan tagihan baru | `createBill` | `INSERT bills` + `INSERT bill_shares` dalam satu transaksi | `bill_shares_bill_id_user_id_key` menolak peserta ganda, CHECK nominal tetap berlaku |
| Muncul di daftar dan Beranda | `listGroupBills`, `getHome` | Sama seperti versi 1.1 | `bills_group_id_created_at_id_idx`, `bills_status_due_date_created_at_idx` |

Tidak ada pola query baru, jadi tidak ada index baru. Tiap baris di atas sudah memakai index yang tercatat di bagian 6.

### 13.3 Penjaga "data tidak dobel" yang tetap berlaku untuk tagihan salinan

- **Peserta ganda di satu tagihan:** ditolak `bill_shares_bill_id_user_id_key`, walau mobile salah menyalin daftar `shares`.
- **Mantan anggota ikut ditagih:** dijaga backend `createBill` (pembayar dan peserta harus ada di daftar anggota aktif yang dimuat lewat `group_members_group_id_joined_at_idx`, kalau tidak 422 `PARTICIPANT_NOT_MEMBER`) dan disaring dua lapis di mobile (K36). FK `bill_shares.user_id → users` sendiri tidak membedakan anggota aktif, jadi pagar utamanya memang di use case, bukan di DB.
- **Status dan bagian lama ikut tersalin:** tidak bisa terjadi. `bills.status` dan `bill_shares.status` punya default di DB (`open`, `belum_bayar`), dan body `CreateBillRequest` tidak punya field status atau id (K35). Tagihan baru selalu baris baru dengan `id` UUID baru.
- **Nominal di luar batas:** CHECK `bills_total_amount_chk` dan `bill_shares_amount_chk` tetap jadi lapis terakhir.

### 13.4 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Kolom `bills.source_bill_id` (FK ke tagihan asal) | Tidak diminta produk dan tidak ada di kontrak (arsitektur 11.7). Kolom tanpa pembaca cuma jadi data mati. Kalau DPT-05 (tagihan rutin otomatis) nanti dikerjakan, relasi yang tepat kemungkinan tabel `bill_templates` tersendiri, bukan rantai tagihan ke tagihan. Jadi menambah kolom sekarang berisiko salah bentuk. |
| Unique `(group_id, title)` atau `(group_id, title, due_date)` untuk mencegah tagihan kembar | Tagihan berjudul sama itu **sah**: "Galon" dibuat tiap bulan tanpa nama bulan (contoh PTG-07c, judul disalin apa adanya), dan dua tagihan tanpa tenggat (`NULL`) juga sah. Unique seperti ini akan menolak pemakaian normal. Risiko dobel karena tombol Simpan diketuk dua kali dijaga di mobile: tombol Simpan memakai `loading={create.isPending}`, dan `shared/ui/button.tsx` menonaktifkan tombol selama `loading` (perilaku form yang sudah ada). Kalau nanti dibutuhkan, solusi yang benar adalah header idempotency di kontrak, bukan unique di data. |
| Kolom penanda "salinan" atau penghitung pengulangan | Kebutuhan ukur "apakah orang benar-benar mengulang tagihan" (produk 13.4) belum diminta sebagai data. Tanpa analitik di MVP, kolom ini tidak punya pembaca. |

### 13.5 Bukti pengecekan (3 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error (skema terbaca valid). Hasilnya 11 tabel, 25 index/unique, 14 FK, sama dengan isi dua migrasi (`init`: 11 + 24 + 14, `bill_due_date`: 1 kolom + 1 index). Jadi tidak ada drift antara skema dan migrasi.
- `git status` untuk `apps/backend/prisma/` bersih: `schema.prisma` dan folder `migrations/` tidak disentuh.
- `prisma validate` dan `migrate status` butuh `DATABASE_URL`. Di sesi ini variabel itu tidak terpasang, jadi dua perintah itu belum dijalankan ke PostgreSQL asli. Karena tidak ada migrasi baru, tidak ada yang perlu diterapkan.

### 13.6 Asumsi

9. (1.2) PTG-07 tidak menyentuh database. Kalau di review ternyata produk ingin melacak "tagihan ini disalin dari mana", itu perubahan kontrak dulu (Bagus), baru kolom di sini.
10. (1.2) Dobel karena ketuk dua kali dianggap urusan UI. Unique berbasis judul ditolak karena bertabrakan dengan data sah.

## 14. Iterasi 2026-12-08: Pesan tagih siap kirim (PTG-08), tanpa perubahan skema

Acuan: produk bagian 14 (PTG-08a/b/c), arsitektur bagian 12 (K37–K44), desain bagian 13. Pembayar membuka menu bagikan HP berisi pesan tagih untuk semua yang belum bayar atau untuk satu orang. Pesan disusun fungsi murni di `apps/mobile/src/domain/split-bill/remind-bill.ts` dari dua respons kontrak yang sudah ada, lalu dikirim lewat `Share.share`. Tidak ada endpoint baru, jadi database hanya melayani dua query lama.

### 14.1 Isi pesan dan kolom sumbernya

| Isi pesan / aturan tombol | Field kontrak | Kolom di database | Perlu kolom baru? |
|---|---|---|---|
| Tombol hanya untuk pembayar | `Bill.payer.userId` | `bills.payer_id` | Tidak |
| Tombol hanya untuk tagihan `open` | `Bill.status` | `bills.status` (N6, dijaga satu transaksi dengan status bagian) | Tidak |
| Siapa yang belum bayar | `Bill.shares[].status = belum_bayar` | `bill_shares.status` | Tidak |
| Nama dan nominal tiap orang | `shares[].user.name`, `shares[].amount` | `users.name`, `bill_shares.amount` | Tidak |
| Urutan nama di pesan | Urutan `Bill.shares` | `group_members.joined_at` (mapper bagian 9, peserta yang sudah keluar di akhir) | Tidak |
| Judul tagihan | `Bill.title` | `bills.title` | Tidak |
| "Transfer ke …" | `Bill.payer.name` | `users.name` lewat `bills.payer_id` | Tidak |
| Baris tenggat | `Bill.dueDate`, `dueStatus`, `daysLeft` | `bills.due_date`; status dan sisa hari dihitung saat request (N10) | Tidak |
| Nama grup | `GroupDetail.name` | `groups.name` | Tidak |

Semua isi pesan adalah fakta yang **sudah disimpan sekali**. Pesannya sendiri adalah teks turunan, jadi kalau disimpan akan jadi salinan data yang bisa basi (misal setelah seseorang lunas). Karena itu pesan tidak disimpan di mana pun.

### 14.2 Query yang dipakai dan index yang menutupnya

| Langkah PTG-08 | Endpoint | Query utama | Index |
|---|---|---|---|
| Muat tagihan | `getBill` | `bills` by PK, cek anggota `group_members (group_id, user_id)`, `bill_shares WHERE bill_id = ?`, join `users` | `bills_pkey`, `group_members_group_id_user_id_key`, `bill_shares_bill_id_status_idx` |
| Muat nama grup (opsional, K41) | `getGroup` | `groups` by PK + `group_members WHERE group_id = ? ORDER BY joined_at` | `groups_pkey`, `group_members_group_id_joined_at_idx` |
| Kirim pesan | (tidak lewat API) | Tidak ada query | - |

Tidak ada pola query baru, jadi tidak ada index baru. Ketuk tombol "Ingatkan" berkali-kali juga tidak menambah beban DB karena tidak memanggil server.

### 14.3 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Tabel `bill_reminders` / kolom `bill_shares.last_reminded_at` | Aplikasi tidak tahu apakah pesan benar-benar terkirim (menu bagikan bisa dibatalkan, dan hasil `dismissedAction` sengaja diabaikan, K42). Mencatat "sudah diingatkan" berarti menyimpan fakta yang belum tentu benar. Tidak ada di kontrak dan tidak ada pembacanya. Kalau nanti produk ingin "terakhir diingatkan", itu perubahan kontrak dulu (Bagus), lalu kolom `last_reminded_at` di `bill_shares` cukup, tanpa tabel baru. |
| Kolom template pesan | Teks pesan tetap di kode mobile (`remind-bill.ts`, arsitektur 12.4). Tidak ada fitur ubah template. |
| Nomor HP atau nomor rekening di `users` | Catatan keamanan K43: pesan hanya berisi judul, grup, nama, nominal, tanggal, nama pembayar. Kolom data pribadi baru tanpa kebutuhan justru menambah risiko. |

### 14.4 Konfirmasi database untuk keputusan QA-03 (K44)

Arsitektur 12.6 memutuskan "60 karakter" judul = 60 **code point** Unicode. Dari sisi database ini sudah aman tanpa migrasi:

- Kolom `bills.title` bertipe `varchar(60)`. Di PostgreSQL, `varchar(n)` membatasi jumlah **karakter**, bukan byte. Pada database ber-encoding UTF8, satu karakter = satu code point, jadi judul 60 emoji 🏠 muat dan judul 61 code point ditolak. Aturannya sama persis dengan `@MaxLength(60)` di backend.
- Encoding database: `infra/docker-compose.yml` memakai image `postgres:17-alpine`, yang membuat cluster baru dengan encoding UTF8 bawaan. Kalau ada yang memakai PostgreSQL lokal non-Docker, database harus dibuat dengan `ENCODING 'UTF8'` (bawaan installer Windows/macOS juga UTF8).
- Kolom lain yang punya batas panjang di kontrak (`users.name` 50, `groups.name` 40, `class_schedules.course_name` 60, `study_tasks.title` 80, dll.) mengikuti aturan yang sama, jadi kalau Bagus menambah keterangan "dihitung per code point" di kontrak 1.2.1, database tidak perlu diubah.
- Batas minimal 3 karakter tidak dijaga CHECK (sejak 1.0 memang di DTO). Tidak ditambah sekarang karena butuh migrasi dan tidak ada jalur tulis selain `createBill`.

### 14.5 Bukti pengecekan (8 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Jumlah `CREATE TABLE` + `CREATE [UNIQUE] INDEX` + `FOREIGN KEY` + `CREATE TYPE` di hasilnya = **56**, sama dengan jumlah di dua migrasi (`init` 55 + `bill_due_date` 1). Tidak ada drift.
- `git status --short apps/backend/prisma` kosong: `schema.prisma` dan `migrations/` tidak disentuh.
- `prisma validate` dan `migrate status` ke PostgreSQL asli belum dijalankan karena butuh `DATABASE_URL` aktif. Tidak ada migrasi baru, jadi tidak ada yang perlu diterapkan.

### 14.6 Asumsi

11. (1.3) PTG-08 tidak menyimpan apa pun. "Sudah diingatkan" tidak dicatat karena aplikasi tidak bisa memastikan pesan terkirim.
12. (1.3) Database KosKita selalu ber-encoding UTF8 (bawaan image Docker yang dipakai Indah), sehingga `varchar(n)` = n code point sesuai K44.

## 15. Iterasi 2026-12-16: Paket perbaikan "Pesan tagih aman" (PRB), migrasi data tanpa perubahan skema

Acuan: produk bagian 15 (PRB-01 s.d. PRB-04), arsitektur bagian 13 (K45–K55, migrasi 13.5), kontrak 1.3.0. Dari empat butir, hanya **PRB-03** yang menyentuh database. PRB-01 (`safeText`) dan PRB-04 (tombol nonaktif) murni di mobile. PRB-02 (tolak baris baru/karakter tersembunyi) dijaga DTO backend.

### 15.1 Dampak tiap butir ke database

| Butir | Perlu perubahan DB? | Keterangan |
|---|---|---|
| PRB-01 `safeText` | Tidak | Pesan tagih tetap tidak disimpan (bagian 14.3). Data lama berisi baris baru tetap tersimpan apa adanya, dinetralkan saat menyusun pesan. |
| PRB-02 tolak karakter kontrol | Tidak | Lihat 15.4: sengaja tidak ada CHECK baru. |
| PRB-03 bagian Rp0 → `lunas` | **Migrasi data saja** | Data baru dijaga use case `createBill` (K51). Data lama dibereskan migrasi `20261216000000_zero_share_settled`. |
| PRB-04 tombol Ingatkan | Tidak | Murni status UI di mobile. |

### 15.2 Migrasi `20261216000000_zero_share_settled` (PRB-03, K53)

Berkas: [`apps/backend/prisma/migrations/20261216000000_zero_share_settled/migration.sql`](../apps/backend/prisma/migrations/20261216000000_zero_share_settled/migration.sql). Isinya dua `UPDATE` dan tidak ada DDL, jadi `prisma migrate diff` tidak melihat perbedaan skema dan `migrate dev` berikutnya tidak menganggapnya drift.

```sql
-- Langkah 1: bagian Rp0 yang belum lunas → lunas
UPDATE "bill_shares"
SET "status" = 'lunas', "updated_at" = CURRENT_TIMESTAMP
WHERE "amount" = 0
  AND "status" IN ('belum_bayar', 'menunggu_konfirmasi');

-- Langkah 2: tagihan open yang semua bagiannya lunas → settled (aturan N6)
UPDATE "bills" AS b
SET "status" = 'settled', "updated_at" = CURRENT_TIMESTAMP
WHERE b."status" = 'open'
  AND EXISTS (SELECT 1 FROM "bill_shares" s WHERE s."bill_id" = b."id")
  AND NOT EXISTS (SELECT 1 FROM "bill_shares" s WHERE s."bill_id" = b."id" AND s."status" <> 'lunas');
```

| Sifat | Bagaimana dijamin |
|---|---|
| **Idempoten** | Langkah 1 hanya memilih bagian yang statusnya *belum* `lunas`; setelah jalan sekali, tidak ada lagi. Langkah 2 hanya memilih tagihan `open`; yang sudah `settled` tidak terpilih. Jalan kedua = 0 baris berubah. (`prisma migrate` sendiri juga hanya menjalankan migrasi sekali, dicatat di `_prisma_migrations`; idempoten di sini untuk jaga-jaga kalau SQL dijalankan manual.) |
| **Tidak menyentuh bagian > Rp0** | Syarat `amount = 0` di langkah 1. |
| **Tidak membuka ulang tagihan** | Tidak ada `UPDATE` yang menulis `open`. |
| **Urutan** | Langkah 1 harus sebelum langkah 2 (urutan di berkas). Kalau migrasi berhenti di tengah jalan (misal koneksi putus), menjalankannya lagi tetap aman karena kedua langkah idempoten: langkah 1 melanjutkan sisa bagian, langkah 2 menutup tagihan yang belum tertutup. |
| **`updated_at` ikut berubah** | Diisi manual (`CURRENT_TIMESTAMP`) karena `@updatedAt` diisi Prisma Client, bukan default database (arsitektur 13.10 no. 3). |
| **Bagian pembayar** | Tidak perlu syarat `user_id <> payer_id`: bagian pembayar sudah `lunas` sejak dibuat, jadi tidak ikut terpilih langkah 1 walau nominalnya Rp0. |
| **Tagihan tanpa bagian** | Seharusnya tidak ada (setiap `createBill` menulis bagian). Syarat `EXISTS` menjaga agar tagihan seperti itu tidak ikut ditutup diam-diam. |
| **Langkah 2 lebih luas dari Rp0** | Langkah 2 menutup *semua* tagihan `open` yang bagiannya sudah `lunas`, bukan hanya yang baru disentuh langkah 1. Menurut N6 kondisi itu memang tidak boleh ada, jadi kalau ditemukan berarti datanya sudah tidak konsisten dan memang perlu dibetulkan. |
| **Kecepatan** | Langkah 1 memindai `bill_shares` (data per kos kecil; tidak ada index di `amount` dan memang tidak perlu untuk migrasi sekali jalan). Subquery langkah 2 memakai `bill_shares_bill_id_status_idx`. Tagihan `open` dipilih lewat `bills_status_due_date_created_at_idx` (kolom pertama `status`). |

Contoh hasil (sama dengan contoh uji produk PRB-03):

| Data lama | Sesudah migrasi |
|---|---|
| Rp20.000: Raka (pembayar) Rp20.000 `lunas`, Budi Rp0 `belum_bayar`, tagihan `open` | Budi `lunas`, tagihan `settled` |
| Rp30.000: Raka Rp10.000 `lunas`, Nadia Rp20.000 `belum_bayar`, Budi Rp0 `menunggu_konfirmasi`, tagihan `open` | Budi `lunas`, Nadia tetap `belum_bayar`, tagihan tetap `open` |
| Tagihan `settled` | Tidak berubah |
| Jalankan migrasi lagi | 0 baris berubah |

### 15.3 Aturan baru yang dijaga kode (bukan DB)

| Aturan | Tempat | Kenapa tidak di DB |
|---|---|---|
| Bagian Rp0 dibuat langsung `lunas` (K51) | `split-bill.use-cases.ts` / `domain/` | Default kolom `bill_shares.status` tetap `belum_bayar`. Status awal tergantung `amount` dan `payer_id`, dan default PostgreSQL tidak bisa bergantung pada kolom lain. |
| `canDelete` hanya menghitung bagian non-pembayar `amount > 0` yang `lunas` (K52) | `canDeleteBill` | Aturan baca, tidak mengubah data. Query sudah memuat `amount` bersama `shares` lewat `bill_shares_bill_id_status_idx`. |
| `dueShares` dengan `amount > 0` | `HomeSources.dueShares` | Filter tambahan pada baris yang sudah dibaca lewat `bill_shares_user_id_status_idx`; tidak butuh index baru. |

### 15.4 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| CHECK `amount = 0 → status = 'lunas'` di `bill_shares` | Menarik sebagai lapis terakhir, tapi butuh DDL (melanggar "skema Prisma tidak berubah, hanya migrasi data", produk 15.8 dan arsitektur 13.6) dan bisa menggagalkan tes backend lama yang menyisipkan bagian Rp0 berstatus `belum_bayar` lewat fixture. Kandidat backlog setelah Eko memastikan semua jalur tulis sudah mengikuti K51. |
| CHECK karakter kontrol di `bills.title`, `groups.name`, `users.name` (PRB-02) | Produk PRB-02: data lama yang sudah berisi karakter itu **tidak** diubah dan tetap sah. CHECK baru akan gagal dipasang (atau memaksa membersihkan data lama). Penjaga data baru cukup di DTO (`NoControlChars`), penjaga pesan di `safeText`. |
| Index di `bill_shares.amount` | Hanya migrasi sekali jalan dan filter kecil di baris yang sudah dibatasi index lain yang membaca `amount`. |
| Pembersihan data lama berisi baris baru | Di luar lingkup (arsitektur 13.9). |

### 15.5 Bukti pengecekan (16 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Jumlah `CREATE TABLE` + `CREATE [UNIQUE] INDEX` + `FOREIGN KEY` + `CREATE TYPE` = **56**, sama seperti versi 1.3. Migrasi baru tanpa DDL, jadi tidak ada drift.
- Perubahan `schema.prisma` hanya di komentar kepala (acuan kontrak 1.3.0 dan baris daftar migrasi).
- **Belum dijalankan ke PostgreSQL asli**: di sesi ini Docker Desktop tidak menyala dan tidak ada PostgreSQL lokal, jadi `prisma migrate deploy`/`migrate status` dan uji "jalan dua kali" perlu dilakukan saat DB tersedia (langkah di 15.6).

### 15.6 Cara mengecek migrasi di PostgreSQL lokal

```bash
# 1. terapkan semua migrasi (termasuk zero_share_settled)
npx prisma@6.19.0 migrate deploy --schema apps/backend/prisma/schema.prisma
npx prisma@6.19.0 migrate status --schema apps/backend/prisma/schema.prisma   # "Database schema is up to date!"

# 2. tidak boleh ada bagian Rp0 yang belum lunas, dan tidak ada tagihan open yang semua bagiannya lunas
#    (keduanya harus 0)
#    SELECT count(*) FROM bill_shares WHERE amount = 0 AND status <> 'lunas';
#    SELECT count(*) FROM bills b WHERE status = 'open'
#      AND NOT EXISTS (SELECT 1 FROM bill_shares s WHERE s.bill_id = b.id AND s.status <> 'lunas');

# 3. idempoten: jalankan SQL migrasi sekali lagi secara manual → "UPDATE 0" dua kali
#    psql "$DATABASE_URL" -f apps/backend/prisma/migrations/20261216000000_zero_share_settled/migration.sql
```

### 15.7 Asumsi

13. (1.4) Keamanan saat gagal di tengah jalan bersandar pada sifat idempoten, bukan pada transaksi: berkas migrasi tidak memakai `BEGIN`/`COMMIT` sendiri, sama seperti dua migrasi sebelumnya.
14. (1.4) Langkah 2 sengaja juga menutup tagihan `open` yang sudah semua `lunas` karena sebab lain (kalau ada), karena kondisi itu melanggar N6.
15. (1.4) CHECK "Rp0 harus lunas" ditunda ke backlog supaya iterasi ini tetap "tanpa perubahan skema" sesuai produk 15.8.

## 16. Iterasi 2026-12-17: Tandai ujian (KLH-04), satu enum + satu kolom

Acuan: produk bagian 16 (KLH-04a/b/c), arsitektur bagian 14 (K57–K71, terutama K66 dan K67), desain bagian 15, kontrak 1.4.0. Ujian dicatat di tabel yang sama dengan tugas (`study_tasks`), dibedakan satu kolom enum `kind`.

### 16.1 Perubahan skema

| Bagian | Sebelum (1.4) | Sesudah (1.5) |
|---|---|---|
| Enum | `TaskStatus` | `TaskStatus`, **`TaskKind { tugas ujian }`** |
| `study_tasks` | `id, user_id, schedule_id, title, deadline, note, status, completed_at, created_at, updated_at` | sama + **`kind "TaskKind" NOT NULL DEFAULT 'tugas'`** |
| Index | 3 index di `study_tasks` | tidak berubah (16.3) |
| CHECK | `study_tasks_completed_at_chk` | tidak berubah (16.4) |
| Komentar `schema.prisma` | acuan kontrak 1.3.0 | acuan kontrak 1.4.0 + baris migrasi `task_kind` |

Nama kolom `kind` tanpa `@map` karena sudah satu kata huruf kecil, sama seperti `status`, `title`, `deadline`.

```prisma
enum TaskKind {
  tugas
  ujian
}

model StudyTask {
  // ...
  status      TaskStatus @default(belum)
  kind        TaskKind   @default(tugas)
  // ...
}
```

### 16.2 Migrasi `20261217000000_task_kind`

Berkas: [`apps/backend/prisma/migrations/20261217000000_task_kind/migration.sql`](../apps/backend/prisma/migrations/20261217000000_task_kind/migration.sql). Nama mengikuti format arsitektur K66 (`20261217xxxxxx_task_kind`), tanggal iterasi, dan urut setelah `20261216000000_zero_share_settled`.

```sql
CREATE TYPE "TaskKind" AS ENUM ('tugas', 'ujian');
ALTER TABLE "study_tasks" ADD COLUMN "kind" "TaskKind" NOT NULL DEFAULT 'tugas';
```

| Sifat | Bagaimana dijamin |
|---|---|
| **Data lama aman** | `DEFAULT 'tugas'` mengisi semua baris lama sekaligus saat `ADD COLUMN`, jadi `NOT NULL` langsung terpenuhi tanpa `UPDATE` terpisah. Label tenggat tugas lama tidak berubah (arsitektur 14.6 no. 11). |
| **Cepat dan tanpa kunci lama** | Default konstan disimpan di katalog (PostgreSQL 11+, image yang dipakai `postgres:17-alpine`), tabel tidak ditulis ulang. |
| **Sama dengan keluaran Prisma** | Teks `CREATE TYPE` dan definisi kolom identik dengan hasil `prisma migrate diff --from-empty` (16.6), jadi `migrate dev` berikutnya tidak melihat drift. |
| **Klien lama** | Insert yang tidak menyebut `kind` tetap sah (DEFAULT), jadi backend versi lama yang belum di-deploy ulang tidak gagal. |
| **Rollback (kalau perlu manual)** | `ALTER TABLE "study_tasks" DROP COLUMN "kind"; DROP TYPE "TaskKind";` Data jenis ujian akan hilang (jadi tugas biasa lagi). Prisma tidak membuat down migration; ini hanya catatan darurat. |

### 16.3 Keputusan indeks (K67): tidak menambah index

Arsitektur membolehkan `@@index([userId, status, kind, deadline, id])`. Aku memilih **tidak menambahkannya**. Alasannya:

| Query | `where` / urutan | Index yang dipakai | Kenapa sudah cukup |
|---|---|---|---|
| `listTasks?status=belum&kind=ujian` | `user_id = ? AND status = 'belum' AND kind = 'ujian'` urut `deadline, id`, kursor `(deadline, id) > (?, ?)`, `LIMIT n+1` | `study_tasks_user_id_status_deadline_id_idx` | Index sudah mengunci `user_id, status` dan memberi urutan `deadline, id` siap pakai. `kind` dicek per baris saat membaca index lalu heap. Satu mahasiswa punya puluhan item per semester, jadi baris yang dilewati paling banyak puluhan. |
| `listTasks?status=selesai&kind=ujian` | urut `completed_at DESC, id DESC` | `study_tasks_user_id_status_completed_at_id_idx` | Sama: `kind` jadi filter tambahan. |
| `listTasks` tanpa `kind` | persis 1.4 | index lama | Tidak berubah. |
| Beranda `listUpcoming` (K62) | `user_id = ? AND status = 'belum' AND NOT (kind = 'ujian' AND deadline < now)` urut `deadline, id` `LIMIT 3` | `study_tasks_user_id_status_deadline_id_idx` | Scan berurutan dari `deadline` paling awal; ujian yang sudah lewat ada di depan dan dilewati, lalu berhenti setelah 3 baris lolos. Ujian lewat yang `belum` dicentang jumlahnya kecil (satu musim UAS ≈ 5–8 mata kuliah). |

Kenapa tidak ditambah walau murah:

1. **Dua index, bukan satu.** Supaya benar-benar menolong, perlu versi `deadline` dan versi `completed_at DESC`. Itu menggandakan jumlah index `study_tasks` (3 → 5) dan memperlambat setiap insert/centang/ubah untuk keuntungan yang tidak terasa di data sekecil ini.
2. **Kardinalitas rendah.** `kind` cuma dua nilai dan mayoritas baris `tugas`. Untuk saringan `kind=tugas`, index baru hampir sama dengan index lama.
3. **Mudah ditambah nanti.** Kalau suatu saat data per pengguna besar (misal impor jadwal portal kampus di backlog), index bisa ditambah lewat migrasi `CREATE INDEX` biasa tanpa mengubah kontrak atau kode.

### 16.4 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Tabel `exams` terpisah | K59 dan N12: atribut sama, daftar campur dan paginasi jadi rumit, data jadi dua tempat. |
| Tabel acuan `task_kinds` (seperti `wallet_categories`) | Jenis tidak punya atribut lain (label, urutan) yang perlu disimpan; label "Ujian"/"Tugas" urusan tampilan mobile. Enum cukup dan nilainya sama dengan kontrak. Kalau nanti ada jenis baru (kuis, praktikum), cukup `ALTER TYPE "TaskKind" ADD VALUE ...`. |
| Kolom `is_past`, `exam_ended_at`, atau durasi ujian | Arsitektur 14.9 no. 1: `deadline` = waktu mulai ujian, durasi tidak dicatat. "Lewat" dihitung dari `deadline < now`, tidak disimpan supaya tidak basi. |
| Kolom ruang/kursi ujian | Produk: cukup di `note`. |
| CHECK baru (misal ujian wajib punya `schedule_id`) | Produk tidak mewajibkan ujian ditaut ke jadwal. Tidak ada aturan antar-kolom baru yang perlu dijaga DB. Nilai di luar `tugas`/`ujian` sudah mustahil karena tipe enum. |
| Unique "anti ujian kembar" (`user_id, schedule_id, kind, deadline`) | Dua item di waktu sama itu sah (misal UAS teori dan praktikum satu mata kuliah di jam berurutan dicatat dengan jam yang sama, atau ujian tanpa mata kuliah). Sama dengan alasan 13.4: risiko dobel karena ketuk dua kali dijaga tombol Simpan yang nonaktif saat memuat. |

### 16.5 Penjaga "data tidak dobel" untuk KLH-04

- **Satu fakta, satu tempat:** jenis hanya ada di `study_tasks.kind`. Nama mata kuliah ujian tetap dari `class_schedules.course_name` lewat `schedule_id` (N8), tidak disalin.
- **Nilai tidak sah:** enum PostgreSQL menolak nilai selain `tugas`/`ujian` (lapis terakhir; validasi utama di DTO, K64/K65, 400 `details.kind`).
- **Baris tanpa jenis:** mustahil karena `NOT NULL DEFAULT 'tugas'`.
- **Ubah jenis:** `PATCH` mengubah kolom di baris yang sama, tidak membuat baris baru, jadi item tidak muncul dua kali di daftar Semua.

### 16.6 Bukti pengecekan (22 Des 2026)

- `npx prisma@6.19.0 format --schema apps/backend/prisma/schema.prisma` lalu `format --check` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error (skema terbaca valid). Jumlah `CREATE TABLE` + `CREATE [UNIQUE] INDEX` + `FOREIGN KEY` + `CREATE TYPE` = **57** (versi 1.4: 56, tambahan 1 = `CREATE TYPE "TaskKind"`). Baris `CREATE TYPE "TaskKind" AS ENUM ('tugas', 'ujian');` dan kolom `"kind" "TaskKind" NOT NULL DEFAULT 'tugas'` sama persis dengan isi migrasi.
- **Belum dijalankan ke PostgreSQL asli**: di sesi ini Docker Desktop tidak menyala, jadi `migrate deploy`/`migrate status` perlu dicek saat DB tersedia (16.7). `prisma validate` juga butuh `DATABASE_URL` aktif.

### 16.7 Cara mengecek migrasi di PostgreSQL lokal

```bash
# 1. terapkan semua migrasi (termasuk task_kind)
npx prisma@6.19.0 migrate deploy --schema apps/backend/prisma/schema.prisma
npx prisma@6.19.0 migrate status --schema apps/backend/prisma/schema.prisma   # "Database schema is up to date!"

# 2. semua baris lama jadi tugas, tidak ada NULL (harus 0)
#    SELECT count(*) FROM study_tasks WHERE kind IS DISTINCT FROM 'tugas';   -- tepat setelah migrasi di DB lama
#    SELECT column_default, is_nullable FROM information_schema.columns
#      WHERE table_name = 'study_tasks' AND column_name = 'kind';            -- 'tugas'::"TaskKind", NO

# 3. nilai di luar enum ditolak
#    UPDATE study_tasks SET kind = 'kuis' WHERE false;   -- ERROR: invalid input value for enum "TaskKind"
```

### 16.8 Asumsi

16. (1.5) Nama migrasi memakai tanggal iterasi `20261217000000` (format K66), walau dikerjakan 22 Des, supaya urutan migrasi cocok dengan riwayat iterasi dan tetap setelah `20261216000000`.
17. (1.5) Tidak menambah index (K67, keputusan di Fitri). Data per pengguna puluhan baris dan aplikasi berjalan lokal.
18. (1.5) Default `tugas` ditaruh di database **dan** diisi use case (`kind ?? 'tugas'`). Dua-duanya memberi hasil sama; default DB menjaga baris lama dan insert dari kode lama.

## 17. Iterasi 2026-12-22: Lanjut anggaran bulan lalu (DPT-07), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 17 (DPT-07a/b/c), `docs/02-arsitektur.md` bagian 15 (K72–K83, Langkah B), kontrak 1.4.1 (teks saja).

**Ringkasnya:** tabel `budgets` sudah menyimpan satu baris per `(user_id, month)`. Anggaran Desember tetap ada saat Januari datang; yang "hilang" pada 1 Januari hanya karena belum ada baris untuk `2027-01`. Fitur ini cukup **membaca** baris bulan lalu (sudah bisa sejak 1.0) lalu **menulis** baris bulan berjalan lewat `setBudget` yang sudah ada. Tidak ada fakta baru yang perlu disimpan.

### 17.1 Kenapa skema yang ada sudah pas

| Kebutuhan DPT-07 | Dipenuhi oleh | Catatan |
|---|---|---|
| a. Isian awal D3 = nominal bulan lalu | `budgets.amount` baris `(user, bulanLalu)` | Dibaca lewat `getBudgetStatus`. Mobile yang memilih angkanya (K79), DB tidak menyimpan "saran". |
| b. Kilas bulan lalu: keluar berapa dari berapa | `budgets.amount` + `SUM(transactions.amount)` pengeluaran di rentang tanggal bulan itu | Angka kilas dihitung saat request (sama seperti 1.0), jadi transaksi Desember yang dicatat telat di Januari ikut terhitung. Kalau disimpan, angka itu akan basi. |
| c. Tombol "Pakai Rp… lagi" | `upsert` di `budgets_user_id_month_key` untuk bulan berjalan | Satu baris baru `(user, 2027-01)`. Baris Desember tidak disentuh. |
| Bulan sudah berganti → tolak | Use case backend (`month !== monthWib(now)` → 422), bukan DB | Aturan ini bergantung pada jam sekarang, jadi tidak cocok sebagai CHECK (alasan sama dengan `bills.due_date`, bagian 7). |

### 17.2 Query dan index yang dipakai

Jalur baca (dipanggil hanya kalau bulan berjalan belum punya anggaran di Beranda/Dompet, dan selalu di D3, K77):

| Langkah di `findBudgetStatus(userId, bulanLalu)` | Query | Index |
|---|---|---|
| Ambil anggaran | `budget.findUnique({ where: { userId_month } })` | `budgets_user_id_month_key` (satu lookup unik). Tidak ketemu → `404 BUDGET_NOT_FOUND`, berhenti di sini, tanpa query transaksi. |
| Total pengeluaran sebulan | `transactions` `groupBy category` di `user_id = :me AND date BETWEEN first AND last` | `transactions_user_id_date_created_at_id_idx` (rentang `date` per user). |
| Jatah harian | Tidak dijalankan untuk bulan lalu (`today = null`) | - |

Jadi bulan lalu **lebih murah** daripada bulan berjalan: dua query, bukan empat. Jalur tulis tetap `upsert` satu baris lewat kunci unik yang sama.

Isolasi data: kedua query selalu memakai `user_id` dari token (bukan dari URL), jadi bulan lalu milik orang lain tidak bisa terbaca. Tidak ada jalur baru di sini; Hendra cukup memastikan yang lama.

### 17.3 Apa yang terjadi di database saat bulan berganti

| Waktu (WIB) | Baris `budgets` milik pengguna | Hasil |
|---|---|---|
| 31 Des 23.59 | `(u, 2026-12, 1.500.000)` | Dompet/Beranda normal. |
| 1 Jan 00.05, belum ketuk apa-apa | `(u, 2026-12, 1.500.000)` | `GET 2027-01` → 404; `GET 2026-12` → 200 `today: null`. Data Desember utuh. |
| Ketuk "Pakai Rp1.500.000 lagi" | `(u, 2026-12, 1.500.000)`, `(u, 2027-01, 1.500.000)` | Dua baris terpisah: satu fakta per bulan. Mengubah Januari nanti tidak mengubah Desember. |
| Ketuk dua kali / dua HP bersamaan | Tetap satu baris `2027-01` | Unik `(user_id, month)` + `upsert`: permintaan kedua jadi update dengan nilai yang sama. |
| Form dibuka 31 Des, disimpan 1 Jan | Tidak ada baris yang berubah | `PUT 2026-12` → 422 sebelum `upsert` dipanggil (K74, K81). |

### 17.4 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Kolom `copied_from_month` / `source_budget_id` di `budgets` | Tidak ada fitur yang membacanya. Asal angka hanya ditampilkan sebagai petunjuk di form (dari respons `GET` bulan lalu), tidak perlu diingat setelah disimpan. Kalau disimpan, `amount` bisa diubah pengguna lalu kolom asal jadi menyesatkan. Alasan serupa dengan 13.4 (tanpa `source_bill_id`). |
| Baris anggaran yang dibuat otomatis tiap awal bulan (job/trigger) | Produk 17.3 dan arsitektur 15.9: pengguna harus sadar memakai angka lama. Baris otomatis juga mengubah arti `404` dan `HomeSummary.budget = null` diam-diam. Aplikasi lokal juga tidak punya penjadwal. |
| Tabel "anggaran default per pengguna" atau kolom `users.default_budget` | Akan jadi fakta kedua yang bisa berbeda dari `budgets` (data dobel). "Anggaran terakhir" sudah bisa didapat dari baris bulan lalu. |
| Index baru (misal `budgets(user_id, month DESC)` untuk "anggaran terakhir") | Fitur hanya membaca **tepat** bulan lalu (produk 17.5), jadi kunci unik sudah cukup. Index lain baru perlu kalau nanti ada endpoint "anggaran terakhir" (K73, backlog). |
| Menyimpan angka kilas (`total_expense`, `over_budget_amount`) | Turunan dari `transactions`; menyimpannya melanggar 3NF dan basi saat transaksi lama diubah. |
| CHECK "hanya bulan berjalan" | Bergantung pada `now()`, akan menolak data tes dengan jam tiruan dan restore backup. Sudah dijaga use case (422). |

### 17.5 Penjaga "data tidak dobel" untuk DPT-07

- **Satu fakta, satu tempat:** nominal tiap bulan hanya di `budgets.amount` baris bulan itu. Angka bulan lalu tidak disalin ke kolom lain; saat dipakai lagi, ia jadi fakta baru untuk bulan baru (memang beda bulan, beda fakta).
- **Anggaran ganda di bulan yang sama:** mustahil karena `budgets_user_id_month_key`.
- **Format bulan salah:** `budgets_month_chk` tetap menolak selain `YYYY-MM` yang sah.
- **Nominal tidak sah:** `budgets_amount_chk` (1..100.000.000) tetap berlaku untuk nominal yang dipakai ulang.

### 17.6 Bukti pengecekan (22 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Jumlah `CREATE TABLE` + `CREATE [UNIQUE] INDEX` + `FOREIGN KEY` + `CREATE TYPE` = **57**, sama persis dengan versi 1.5 (tidak ada drift). `budgets_user_id_month_key` dan FK `budgets_user_id_fkey` ada.
- `git diff apps/backend/prisma` kosong: skema dan folder migrasi tidak berubah.
- Query backend dicek ke kode: `prisma-wallet.repositories.ts` (`findUnique`/`upsert` lewat `userId_month`) dan `wallet.use-cases.ts` (`findBudgetStatus`: 404 tanpa query transaksi, `today` hanya dihitung untuk bulan berjalan; `setBudget` menolak bulan lain sebelum `upsert`).
- Tidak ada migrasi baru, jadi tidak ada yang perlu diterapkan ke PostgreSQL. Cek opsional di DB lokal: setelah skenario 17.3, `SELECT month, amount FROM budgets WHERE user_id = :u ORDER BY month;` harus menampilkan dua baris terpisah (`2026-12`, `2027-01`).

### 17.7 Asumsi

19. (1.6) Komentar acuan kontrak di `schema.prisma` dibiarkan 1.4.0 (arsitektur 15.6 Langkah B mengizinkan). Kontrak 1.4.1 hanya mengubah teks, tidak ada yang menyentuh data, dan membiarkan file tanpa diff memudahkan cek Joko (`apps/backend/prisma` tidak berubah).
20. (1.6) "Bulan lalu" selalu `shiftMonth(bulanBerjalan, -1)` di mobile (K76). DB tidak perlu tahu urutan bulan: string `YYYY-MM` sudah urut leksikal kalau nanti diperlukan.

## 18. Iterasi 2026-12-24: "Bulan anggaran ikut server" (PRB-05 s.d. PRB-07), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 18 (PRB-05, PRB-06, PRB-07), `docs/02-arsitektur.md` bagian 16 (K84–K95, Langkah B: "Tidak ada perubahan"), `docs/03-desain.md` bagian 17, kontrak 1.4.1 (tidak berubah).

**Ringkasnya:** iterasi ini memperbaiki cara mobile **memilih** bulan (D3 membuka bulan dari layar asal, Dompet memakai bulan server, toast 422 menyebut alasan yang benar, penjaga ketuk dua kali tidak terkunci). Tidak ada fakta baru yang perlu disimpan, dan tidak ada query baru ke database. Tabel `budgets` tetap satu baris per `(user_id, month)`.

### 18.1 Kenapa tidak ada yang perlu disimpan

| Kebutuhan | Dipenuhi oleh | Kenapa bukan kolom/tabel baru |
|---|---|---|
| PRB-05: D3 membuka bulan layar asal | Param rute `month` di mobile (K88, K89) | Status navigasi di HP, bukan fakta data. Baris yang ditulis tetap `budgets (user, month)` lewat `upsert` yang sama. |
| PRB-06: bulan server untuk Dompet | `HomeSummary.date` = `todayWib(clock.now())` di `home.use-cases.ts` | Dihitung dari jam server saat request, **tidak dibaca dari tabel mana pun**. Menyimpannya (misal tabel "jam server") hanya membuat salinan yang langsung basi. |
| PRB-06: toast 422 "bulan berganti" vs "jam HP" | Fungsi murni `monthNotEditableReason` di mobile (K87) | Alasan dipilih klien dari dua bulan yang sudah diketahuinya. Server tidak tahu jam HP, jadi DB tidak punya bahan untuk menyimpan alasannya. |
| PRB-07: `createSingleFlight` tidak terkunci | Logika `Promise` di mobile (K95) | Tidak menyentuh data sama sekali. |

### 18.2 Satu sumber "bulan berjalan" di server

Dari sisi data, yang penting dipastikan: bulan yang dipakai mobile sebagai "bulan server" **sama** dengan bulan yang dipakai backend untuk menolak `PUT`. Dicek ke kode backend:

| Tempat | Rumus | Sumber jam |
|---|---|---|
| `GET /v1/home/today` → `HomeSummary.date` | `todayWib(this.clock.now())` (`home.use-cases.ts:32`) | `Clock` server |
| `PUT /v1/wallet/budgets/{month}` → 422 | `month !== monthWib(this.clock.now())` (`wallet.use-cases.ts:112`) | `Clock` server yang sama |

Keduanya memakai helper WIB yang sama (`common/time/wib.ts`), jadi `HomeSummary.date.slice(0, 7)` selalu sama dengan bulan yang lolos cek 422 (kecuali request jatuh tepat di pergantian bulan; untuk kasus itu justru toast "Bulan sudah berganti" yang benar, K87). Tidak ada kolom tanggal di DB yang ikut menentukan bulan berjalan, jadi tidak ada risiko DB dan aplikasi beda pendapat.

### 18.3 Apa yang terjadi di tabel `budgets` pada tiap skenario

| Skenario (WIB) | Request | Baris `budgets` | Toast |
|---|---|---|---|
| Jam HP benar, Dompet sudah pakai bulan server `2027-01` | `PUT 2027-01` | `upsert` satu baris `(u, 2027-01)` | Tersimpan |
| Jam HP lebih cepat (Februari), server Januari; sebelum perbaikan Dompet mengirim `2027-02` | `PUT 2027-02` → 422 | Tidak ada yang berubah (ditolak sebelum `upsert`) | Jam HP (`device-clock`) |
| Form dibuka 31 Des, disimpan 1 Jan | `PUT 2026-12` → 422 | Tidak ada yang berubah | Bulan berganti (`month-changed`) |
| Ketuk "Simpan" dua kali | Satu `PUT` (PRB-07); seandainya lolos dua, tetap satu baris | Unik `budgets_user_id_month_key` + `upsert` | Tersimpan |
| Bulan server belum termuat, Dompet pakai jam HP | Sama seperti perilaku lama | Server tetap penjaga terakhir lewat 422 | Sesuai K87 |

Intinya: perbaikan mobile **mengurangi** `PUT` yang ditolak, tetapi tidak membuka jalan tulis baru. Penjaga data tetap sama seperti 17.5: kunci unik `(user_id, month)`, `budgets_month_chk`, `budgets_amount_chk`, dan cek bulan berjalan di use case.

### 18.4 Query dan beban database

- `GET /v1/home/today` tidak berubah. Yang berubah hanya **berapa kali** dipanggil: Dompet berbagi cache `queryKeys.home` dengan Beranda (K91), jadi biasanya tidak ada request tambahan. Saat 422, ada dua `GET` (K93, opsi a, disengaja). Kejadian langka, aplikasi lokal, data per pengguna kecil; index yang ada (`budgets_user_id_month_key`, `transactions_user_id_date_created_at_id_idx`, `study_tasks_user_id_status_deadline_id_idx`, `bill_shares_user_id_status_idx`) sudah menutup semua query Beranda.
- `PUT /v1/wallet/budgets/{month}` tidak berubah: 422 dilempar sebelum `upsert`, jadi request yang ditolak tidak menyentuh tabel sama sekali.
- Tidak ada index baru. Tidak ada pola query baru yang perlu ditutup.

### 18.5 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Tabel log penolakan 422 / kolom `last_rejected_month` | Tidak ada fitur yang membacanya. Toast cukup dihitung saat itu juga (K87). |
| Kolom zona waktu atau offset jam HP di `users` | Server tidak menerima jam HP (K84), dan semua tanggal sudah WIB (aturan kontrak). Kolom itu akan jadi fakta yang tidak pernah terisi dengan jujur. |
| CHECK "hanya bulan berjalan" di `budgets` | Alasan sama dengan 17.4: bergantung pada `now()`, akan merusak data tes dengan jam tiruan dan restore backup. |

### 18.6 Bukti pengecekan (24 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Isinya 7 `CREATE TYPE` + 11 `CREATE TABLE` + 25 `CREATE [UNIQUE] INDEX` + 14 `FOREIGN KEY` = **57**, sama persis dengan versi 1.5 dan 1.6 (tidak ada drift).
- `git status` sebelum dokumen ini diedit bersih; `apps/backend/prisma` tidak berubah di iterasi ini.
- Kode backend dicek: `home.use-cases.ts:32` dan `wallet.use-cases.ts:112` memakai `Clock` dan helper WIB yang sama (18.2).
- `npx prisma validate` butuh variabel `DATABASE_URL` di lingkungan; di sesi ini variabel itu tidak tersedia, jadi yang dipakai sebagai bukti adalah `format --check` dan `migrate diff` di atas (keduanya membaca dan memvalidasi skema yang sama). Tidak ada migrasi baru, jadi tidak ada yang perlu diterapkan ke PostgreSQL.

### 18.7 Asumsi

21. (1.7) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0, sama seperti 1.6 (asumsi 19). Kontrak tetap 1.4.1 dan tidak berubah, jadi `apps/backend/prisma` dibiarkan tanpa diff untuk memudahkan cek Joko (`git diff contracts/ apps/backend/` kosong).
22. (1.7) Tidak ada data lama yang perlu diperbaiki: penolakan 422 dari bug QA-DPT07-01 tidak pernah menulis baris, jadi tidak ada baris `budgets` "bulan salah" yang tertinggal di database.

## 19. Iterasi 2026-12-25: Jatah minggu ini (DPT-08), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 19 (DPT-08a/b/c), `docs/02-arsitektur.md` bagian 17 (K96–K105, Langkah B: "Tidak ada perubahan skema"), `docs/03-desain.md` bagian 18, kontrak 1.5.0 (`WeeklyAllowance`, `BudgetStatus.week`).

**Ringkasnya:** jatah minggu ini adalah **angka turunan**: anggaran bulan (`budgets.amount`) dikurangi pengeluaran sebelum minggu ini, dibagi rata ke sisa hari, lalu dikurangi pengeluaran minggu ini. Bahannya sudah tersimpan sejak 1.0. Sama seperti jatah harian (N3), angka ini dihitung tiap request dan **tidak disimpan**, jadi tidak ada tabel, kolom, index, enum, constraint, atau migrasi baru.

### 19.1 Pemetaan field `WeeklyAllowance` ke sumber data

| Field kontrak | Sumber | Disimpan? |
|---|---|---|
| `weekStart`, `weekEnd` | `weekSliceOf(todayWib(clock.now()))`: Senin/Minggu WIB, dipotong di batas bulan (K97) | Tidak. Murni dari tanggal hari ini; tidak membaca tabel. |
| `daysLeftInWeek` | `weekEnd − hari ini + 1` | Tidak. Berubah tiap tengah malam, jadi akan basi kalau disimpan. |
| `spentBeforeWeek` | `SUM(transactions.amount)` pengeluaran, `user_id = :me AND date BETWEEN tanggal1 AND weekStart−1` | Tidak. `0` tanpa query bila `weekStart` = tanggal 1 (K101). |
| `spentThisWeek` | `SUM(transactions.amount)` pengeluaran, `user_id = :me AND date BETWEEN weekStart AND hari ini` | Tidak. |
| `weekAllowance` | `max(0, floor((budgets.amount − spentBeforeWeek) × weekDays / daysLeftFromWeekStart))` | Tidak. "Dibekukan di awal minggu" (K98) artinya **rumusnya** hanya memakai pengeluaran sebelum `weekStart`, bukan angka yang ditulis ke tabel. Hasilnya sama setiap kali dihitung selama data sebelum minggu ini tidak berubah. |
| `remainingThisWeek`, `overWeekAmount` | Selisih `weekAllowance` dan `spentThisWeek` | Tidak. |
| `BudgetStatus.week = null` | Bulan yang diminta ≠ bulan berjalan WIB (syarat sama dengan `today`, K102) | Tidak ada baris yang dibaca untuk `week`. Bulan tanpa anggaran tetap `404` / `HomeSummary.budget = null` karena `budgets` tidak punya baris. |

"Pengeluaran" = kategori bertipe `expense` di `wallet_categories` (N1). Query mengembalikan jumlah per kategori, lalu `summarizeMonth(...).totalExpense` membuang kategori pemasukan, jadi pemasukan tidak pernah mengubah jatah (contoh arsitektur 17.7 no. 15).

### 19.2 Query dan index (konfirmasi asumsi arsitektur 17.11 no. 1)

Jalur bulan berjalan di `findBudgetStatus` (`wallet.use-cases.ts:119`), dipakai `getBudgetStatus`, `setBudget`, dan Beranda:

| # | Query | Sebelum 1.8 | Sesudah 1.8 | Index |
|---|---|---|---|---|
| 1 | `budget.findUnique` lewat `userId_month` | ada | ada | `budgets_user_id_month_key` (lookup unik) |
| 2 | `sumByCategory(first, last)` total bulan | ada | ada | `transactions_user_id_date_created_at_id_idx` |
| 3 | `sumByCategory(first, kemarin)` jatah harian | ada (lewati bila hari ini tanggal 1) | ada | sama |
| 4 | `sumByCategory(hari ini, hari ini)` jatah harian | ada | ada | sama |
| 5 | `sumByCategory(first, weekStart−1)` = `spentBeforeWeek` | - | **baru** (lewati bila `weekStart` = tanggal 1) | sama |
| 6 | `sumByCategory(weekStart, hari ini)` = `spentThisWeek` | - | **baru** | sama |

Kenapa index yang ada cukup:
- Query 5 dan 6 bentuknya persis sama dengan query 2–4 (`prisma-wallet.repositories.ts:70`): `WHERE user_id = $1 AND date BETWEEN $2 AND $3 GROUP BY category`. Kolom pertama index adalah `user_id` (kesamaan) dan kolom kedua `date` (rentang), jadi PostgreSQL bisa memindai rentang tanggal milik satu pengguna saja. Urutan `DESC` pada `date` tidak masalah karena B-tree bisa dipindai dua arah.
- Rentang query 5 dan 6 selalu **di dalam** rentang query 2 (satu bulan), jadi baris yang disentuh tidak pernah lebih banyak dari query total bulan yang sudah ada sejak 1.0.
- Beban: paling banyak dua agregat tambahan per request, hanya untuk bulan berjalan. Data satu mahasiswa sebulan biasanya puluhan sampai ratusan transaksi, jadi tiap agregat menyentuh ratusan baris paling banyak.
- Index tambahan seperti `(user_id, date) INCLUDE (amount, category)` untuk *index-only scan* **tidak** ditambahkan: untungnya kecil di data sebesar ini, sementara setiap index baru memperlambat semua `INSERT`/`UPDATE` transaksi dan butuh migrasi. Bisa dipertimbangkan kalau suatu saat ada laporan lambat.

Isolasi data: kedua query baru memakai `user_id` dari token lewat repository yang sama (`::uuid` terparameter di `$queryRaw`), jadi transaksi pengguna lain tidak ikut (contoh arsitektur 17.7 no. 10). Tidak ada jalur SQL baru yang perlu diaudit Hendra selain yang sudah ada.

### 19.3 Apa yang terjadi di database pada skenario DPT-08

| Skenario | Yang terjadi di tabel | Hasil `week` |
|---|---|---|
| Buka Dompet/Beranda bulan berjalan | Hanya `SELECT` (6 query di atas, atau 5 bila `weekStart` tanggal 1) | Objek `WeeklyAllowance` |
| Catat pengeluaran minggu ini | `INSERT` satu baris `transactions` (jalur lama) | Request berikutnya: `spentThisWeek` naik, `weekAllowance` tetap (K98) |
| Ubah/hapus transaksi minggu lalu di bulan yang sama | `UPDATE`/`DELETE` satu baris (jalur lama) | `spentBeforeWeek` berubah → `weekAllowance` ikut berubah di request berikutnya. Inilah alasan angka tidak disimpan: tidak ada salinan yang bisa basi. |
| Ubah anggaran (`PUT`) | `upsert` satu baris `budgets` (jalur lama) | Respons `setBudget` langsung memakai nominal baru |
| Minggu berganti (Senin 00.00 WIB) | Tidak ada yang ditulis; tidak ada job/trigger | `weekStart` baru dari jam server |
| Bulan lampau | Hanya query 1 dan 2 | `week: null` |

### 19.4 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Tabel `weekly_allowances` / snapshot jatah per minggu | Turunan dari `budgets` + `transactions` (melanggar 3NF, N3). Snapshot akan basi saat transaksi lama diedit, dan butuh penjadwal tiap Senin yang tidak ada di aplikasi lokal. "Dibekukan" sudah dijamin rumus (K98). |
| Kolom `budgets.weekly_amount` atau anggaran mingguan terpisah | Produk 19.5 dan arsitektur 17.10: jatah minggu selalu turunan anggaran bulanan. Dua nominal untuk bulan yang sama = data dobel yang bisa saling bertentangan. |
| Kolom `users.week_start_day` | Minggu selalu Senin–Minggu WIB, tidak bisa diatur pengguna (K97). |
| Kolom `transactions.iso_week` / kolom tanggal turunan | Bisa dihitung dari `transactions.date`; menyimpannya menambah fakta transitif dan perlu dijaga tiap `UPDATE`. Filter rentang `date` sudah tertutup index. |
| Index baru di `transactions` | 19.2: index `(user_id, date …)` sudah menutup kedua query. |
| Method repository baru (`sumExpense(userId, from, to)`) | Bukan wilayah database; arsitektur K101 memilih `sumByCategory` yang ada. Dari sisi DB, SQL-nya sama saja. |

### 19.5 Penjaga "data tidak dobel" untuk DPT-08

- **Satu fakta, satu tempat:** nominal anggaran tetap hanya di `budgets.amount`; pengeluaran tetap hanya di `transactions`. `week` tidak menambah salinan apa pun.
- **Tidak ada jalan tulis baru:** fitur ini hanya membaca. Semua constraint lama (`budgets_user_id_month_key`, `budgets_amount_chk`, `budgets_month_chk`, `transactions_amount_chk`, FK kategori) tetap jadi penjaga data yang dibaca rumus.
- **`today` dan `week` selalu sepakat soal bulan:** keduanya diisi di blok `month === monthWib(now)` yang sama (K102), dan tanggal transaksi disimpan sebagai `date` kalender WIB (bagian 1), jadi batas minggu tidak bergeser karena zona waktu.

### 19.6 Bukti pengecekan (25 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Jumlah `CREATE TYPE` + `CREATE TABLE` + `CREATE [UNIQUE] INDEX` + `FOREIGN KEY` = **57**, sama persis dengan versi 1.5–1.7 (tidak ada drift). Baris index yang dipakai DPT-08 ada: `CREATE INDEX "transactions_user_id_date_created_at_id_idx" ON "transactions"("user_id", "date" DESC, "created_at" DESC, "id" DESC);`
- `git status` sebelum dokumen ini diedit bersih; `apps/backend/prisma` tidak berubah di iterasi ini.
- Kode dicek: `sumByCategory` (`prisma-wallet.repositories.ts:70`) memakai `WHERE user_id = … AND date BETWEEN …`, dan `findBudgetStatus` (`wallet.use-cases.ts:119–132`) saat ini menjalankan query 1–4 di 19.2.
- Tidak ada migrasi baru, jadi tidak ada yang perlu diterapkan ke PostgreSQL. Cek opsional di DB lokal setelah backend selesai: `EXPLAIN SELECT category, SUM(amount) FROM transactions WHERE user_id = '<uuid>' AND date BETWEEN '2027-01-04' AND '2027-01-06' GROUP BY category;` di tabel yang sudah berisi cukup banyak baris akan memakai `transactions_user_id_date_created_at_id_idx` (di tabel yang sangat kecil PostgreSQL boleh memilih `Seq Scan`, itu normal).

### 19.7 Asumsi

23. (1.8) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 19 dan 21). Kontrak 1.5.0 hanya menambah skema **respons**, tidak ada yang disimpan, dan arsitektur 17.6 meminta `git diff apps/backend/prisma/` kosong.
24. (1.8) Transaksi bertanggal masa depan tetap ditolak backend (arsitektur 17.11 no. 3), jadi rentang `weekStart..hari ini` dan `weekStart..weekEnd` memberi jumlah yang sama di database.

---

## 20. Pematangan 2026-12-27: Paket pengerasan keamanan (PMT-01 s.d. PMT-06), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 20 (PMT-01 s.d. PMT-06), `docs/02-arsitektur.md` bagian 18 (K106–K123, Langkah B: "Tidak ada perubahan skema. Di laporan: apakah ada indeks pada `refresh_tokens(user_id)` untuk `revokeAllForUser`"), kontrak 1.6.0.

**Ringkasnya:** dari enam butir paket ini, hanya PMT-01 (deteksi reuse refresh token) yang menyentuh database, dan itu cukup dengan kolom yang sudah ada. Sisanya tidak menyimpan apa pun di PostgreSQL:

| Butir | Menyentuh database? | Di mana datanya |
|---|---|---|
| PMT-01 deteksi reuse (S3) | Ya, `refresh_tokens` | Kolom lama `used_at`, `revoked_at`, `expires_at`; satu `UPDATE` massal baru |
| PMT-02 throttle `/auth/refresh` (S4) | Tidak | Bucket `refresh` di `@nestjs/throttler`, memori proses |
| PMT-03 batas gagal per email (S5) | Tidak | `InMemoryLoginAttemptStore` (K113, K114) |
| PMT-04 CORS default lokal (S6) | Tidak | Env `CORS_ORIGINS` |
| PMT-05 helmet (S7) | Tidak | Header HTTP |
| PMT-06 batas buat tagihan (N1) | Tidak | Bucket `bill`, memori proses. Tagihan yang ditolak `429` tidak pernah sampai ke `INSERT`, jadi tidak ada baris setengah jadi di `bills`/`bill_shares`. |

### 20.1 Jawaban Langkah B: index untuk `revokeAllForUser`

**Sudah ada.** `refresh_tokens_user_id_idx` dibuat di migrasi `20261124000000_init` (baris 175) dan tercantum di `schema.prisma` sebagai `@@index([userId])`. Query yang akan ditulis Eko (K107):

```sql
UPDATE refresh_tokens SET revoked_at = $now, updated_at = $now
WHERE user_id = $userId AND revoked_at IS NULL;
```

`user_id = …` adalah kesamaan pada kolom pertama (satu-satunya) index itu, jadi PostgreSQL hanya menyentuh baris milik satu pengguna. Syarat `revoked_at IS NULL` disaring dari baris itu. Jumlah baris per pengguna kecil (satu baris per login atau refresh selama umur refresh token), jadi index komposit `(user_id, revoked_at)` atau index parsial **tidak** ditambahkan: untungnya tidak terasa, sementara setiap index baru memperlambat `INSERT` di setiap login/refresh dan butuh migrasi.

### 20.2 Status `ConsumeResult` dan kolom yang dibaca (K109)

`consume` tetap mencari lewat `refresh_tokens_token_hash_key` (lookup unik), lalu memilah dari kolom baris itu. Urutannya penting:

| Urutan | Syarat di baris | Status | Tulis ke database |
|---|---|---|---|
| 1 | Tidak ada baris dengan `token_hash` itu | `not_found` | - |
| 2 | `used_at IS NOT NULL` | `reused` | Use case memanggil `revokeAllForUser` (20.1) |
| 3 | `revoked_at IS NOT NULL` | `revoked` | - |
| 4 | `expires_at <= now` | `expired` | - |
| 5 | `UPDATE … SET used_at = now WHERE id = … AND used_at IS NULL AND revoked_at IS NULL` → 1 baris | `ok` | `used_at` terisi + baris baru dari `issueTokens` |
| 6 | `UPDATE` yang sama → 0 baris | `race` | - (K110: tanpa pencabutan) |

Kenapa skema lama cukup: `used_at` hanya pernah diisi oleh langkah 5, sedangkan logout dan `revokeAllForUser` hanya mengisi `revoked_at`. Jadi dua kolom itu sudah membedakan "token yang pernah ditukar" (tanda pencurian) dari "token yang dicabut" (logout biasa) tanpa kolom "family" atau tabel baru. Langkah 5 sudah ada sejak 1.0 (`prisma-auth.repositories.ts:57`), yang membuat dua permintaan bersamaan tidak bisa sama-sama lolos.

### 20.3 Saran kecil untuk Eko (bukan blok)

`revokeAllForUser` boleh menambah `used_at IS NULL` di `where`, jadi `{ userId, revokedAt: null, usedAt: null }`:
- Token yang sudah dipakai punya `revoked_at = NULL` juga. Tanpa syarat ini, semua token lama yang sudah ditukar ikut di-`UPDATE`, padahal statusnya tetap `reused` (langkah 2 dicek sebelum langkah 3). Hasil akhirnya sama, hanya baris yang ditulis lebih banyak dan angka kembalian `number` jadi lebih besar dari jumlah sesi yang benar-benar dicabut.
- Dengan syarat ini, angka kembalian = jumlah sesi aktif yang dicabut, cocok dengan kalimat port "Cabut semua token aktif". Token kedaluwarsa yang belum dipakai ikut dicabut, dan itu tidak masalah (tetap ditolak).

Kalau Eko memilih tanpa `used_at IS NULL`, perilaku ke pengguna tetap benar. Tes no. 7 di arsitektur 18.7 hanya memeriksa pemanggilan, bukan angka barisnya.

### 20.4 Syarat retensi supaya deteksi reuse tetap jalan

Deteksi reuse bergantung pada **baris token yang sudah dipakai tetap ada** di `refresh_tokens`. Saat ini tidak ada kode yang menghapus baris refresh token (dicek: satu-satunya `deleteMany` di backend ada di `group_members`), jadi syarat ini terpenuhi. Baris hanya hilang lewat `ON DELETE CASCADE` saat pengguna dihapus, dan itu memang benar.

Catatan untuk masa depan (tidak dikerjakan di fase ini): kalau nanti ada pembersihan baris lama, hapus **hanya** baris dengan `expires_at < now` (pakai `refresh_tokens_expires_at_idx` yang sudah ada). Token yang dipakai lagi setelah kedaluwarsa memang akan jadi `not_found`, bukan `reused`, tapi tetap ditolak `401` yang sama (K111). Jangan menghapus baris yang `used_at` terisi tapi belum kedaluwarsa, karena di situlah pencurian masih bisa terdeteksi.

### 20.5 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Kolom `refresh_tokens.family_id` / `parent_id` | K107: pencabutan semua sesi pengguna cukup dengan `user_id` yang sudah ada. Kolom family butuh migrasi dan pengisian ulang data lama. |
| Tabel `login_attempts` | K114: hitungan di memori proses (backend lokal satu proses). Port `LoginAttemptStore` sudah berbentuk `Promise` (K113), jadi kalau nanti perlu dipindah ke database, cukup tambah tabel `(email_key UNIQUE, first_failure_at, failures)` dan satu implementasi baru tanpa mengubah use case. |
| Tabel log keamanan / "reuse terdeteksi" | Arsitektur 18.9: fitur baru, dibekukan selama fase pematangan. |
| Index baru di `refresh_tokens` | 20.1: `refresh_tokens_user_id_idx` dan `refresh_tokens_token_hash_key` sudah menutup semua query PMT-01. |
| Penanda batas buat tagihan di `bills` | PMT-06 dihitung throttler per pengguna; menghitung dari `bills.created_at` akan menambah query di setiap `createBill` dan tidak menghitung percobaan yang gagal validasi (produk: semua percobaan dihitung). |

### 20.6 Penjaga "data tidak dobel" untuk paket ini

- **Satu fakta, satu tempat:** status sesi tetap hanya di `refresh_tokens` (`used_at`, `revoked_at`, `expires_at`). Tidak ada salinan status di tabel `users`.
- **Satu token, satu baris:** `refresh_tokens_token_hash_key` (unik) membuat `consume` selalu menemukan paling banyak satu baris, jadi klasifikasi 20.2 tidak pernah ambigu.
- **Pencabutan idempoten:** `revokeAllForUser` hanya menyentuh baris `revoked_at IS NULL`; dipanggil dua kali, panggilan kedua menulis 0 baris dan `revoked_at` yang pertama tidak tertimpa.
- **Format hash dijaga database:** `refresh_tokens_token_hash_chk` (hex 64 karakter, sejak 1.0) tetap berlaku untuk setiap token baru.

### 20.7 Bukti pengecekan (27 Des 2026)

- `npx prisma@6.19.0 format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `npx prisma@6.19.0 migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` jalan tanpa error. Isinya 7 `CREATE TYPE` + 11 `CREATE TABLE` + 25 `CREATE [UNIQUE] INDEX` + 14 `FOREIGN KEY` = **57**, sama persis dengan versi 1.5–1.8 (tidak ada drift). Baris yang dipakai PMT-01 ada: `CREATE UNIQUE INDEX "refresh_tokens_token_hash_key" ON "refresh_tokens"("token_hash");` dan `CREATE INDEX "refresh_tokens_user_id_idx" ON "refresh_tokens"("user_id");`.
- `npx prisma validate` di shell ini berhenti di `P1012 Environment variable not found: DATABASE_URL` (env tidak diset di sesi ini). Itu soal env, bukan isi skema; `migrate diff` di atas sudah membaca dan memeriksa seluruh skema.
- `git status` sebelum dokumen ini diedit bersih; `apps/backend/prisma` tidak berubah di iterasi ini.
- Kode dicek: `consume` saat ini (`prisma-auth.repositories.ts:53–61`) sudah memakai `findUnique` lewat `tokenHash` lalu `updateMany` bersyarat `usedAt: null, revokedAt: null`; `revoke` (`:65`) hanya mengisi `revokedAt`.
- Tidak ada migrasi baru, jadi tidak ada yang perlu diterapkan ke PostgreSQL. Cek opsional di DB lokal setelah backend selesai: `EXPLAIN UPDATE refresh_tokens SET revoked_at = now() WHERE user_id = '<uuid>' AND revoked_at IS NULL;` di tabel yang sudah cukup berisi akan memakai `refresh_tokens_user_id_idx` (di tabel sangat kecil `Seq Scan` itu normal). Smoke test ke PostgreSQL asli tetap jadi paket pematangan 2.

### 20.8 Asumsi

25. (1.9) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 19, 21, dan 23). Kontrak 1.6.0 hanya menambah deskripsi dan respons `429`, tidak ada yang disimpan, dan arsitektur 18.6 meminta `git diff apps/backend/prisma/` kosong.
26. (1.9) Umur refresh token tetap mengikuti `AuthSettings.refreshTokenTtlDays` yang ada; jumlah baris `refresh_tokens` per pengguna tumbuh satu per login/refresh dan tidak dibersihkan. Untuk aplikasi lokal ini masih kecil; pembersihan (20.4) baru dipertimbangkan kalau ada keluhan ukuran tabel.

---

## 21. Pematangan 2026-12-27 #2: Smoke test ke PostgreSQL asli (PMT-09), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 21 (PMT-07 s.d. PMT-10), `docs/02-arsitektur.md` bagian 19 (K124–K138, Langkah B di 19.6), kontrak 1.6.0 (tidak berubah).

**Ringkasnya:** `schema.prisma` dan empat folder migrasi **cocok satu sama lain**, jadi `apps/backend/prisma/` tidak diubah (`git diff apps/backend/prisma/` kosong). Ketiga butir Langkah B dijawab di bawah. Yang butuh PostgreSQL hidup belum bisa dijalankan di sesi ini (lihat 21.5), dan akan terbukti otomatis lewat cek K132 saat `npm run test:db` pertama kali jalan.

### 21.1 PMT-09: skema vs migrasi

**Cara cek (tanpa database):** keluaran `migrate diff --from-empty --to-schema-datamodel` (DDL yang seharusnya dibuat oleh `schema.prisma`) dibandingkan per pernyataan dengan isi gabungan empat migrasi. Prisma CLI yang dipakai adalah paket lokal `apps/backend/node_modules/prisma` versi **6.19.3** (sesuai K131, bukan `npx prisma@latest`).

| Jenis DDL | Dari `schema.prisma` | Dari migrasi | Asal di migrasi |
|---|---|---|---|
| `CREATE TYPE` (enum) | 7 | 7 | 6 di `init` + `TaskKind` di `task_kind` |
| `CREATE TABLE` | 11 | 11 | `init` |
| Kolom tambahan | `bills.due_date DATE`, `study_tasks.kind "TaskKind" NOT NULL DEFAULT 'tugas'` | sama | `ADD COLUMN` di `bill_due_date` dan `task_kind` |
| `CREATE [UNIQUE] INDEX` | 25 | 25 | 24 di `init` + `bills_status_due_date_created_at_idx` di `bill_due_date` |
| `FOREIGN KEY` | 14 | 14 | `init`, aksi `ON DELETE` sama persis (CASCADE / RESTRICT / SET NULL) |
| `CHECK` | 0 (Prisma tidak menulis CHECK) | 12 | tulisan tangan di akhir `init` |
| Data | - | `INSERT` 10 baris `wallet_categories`, `UPDATE` di `zero_share_settled` | bukan DDL, tidak dibandingkan `migrate diff` |

Nama tiap index, urutan kolom, arah `DESC`, tipe kolom (`UUID`, `VARCHAR(n)`, `CHAR(n)`, `SMALLINT`, `DATE`, `TIMESTAMPTZ(3)`), dan default sudah dicocokkan satu per satu. **Tidak ada drift.** Urutan fisik kolom (`due_date` dan `kind` ada di akhir tabel karena `ADD COLUMN`) tidak dianggap beda oleh Prisma.

**Kenapa 12 CHECK tidak membuat `migrate diff --exit-code` gagal (K132):** Prisma 6 tidak memodelkan CHECK constraint di `schema.prisma` dan tidak memasukkannya ke perbandingan. CHECK yang dibuat lewat SQL migrasi dibiarkan (tidak dihapus dan tidak dilaporkan). Jadi database tes hasil `migrate deploy` yang punya 12 CHECK tetap dianggap sama dengan `schema.prisma`. Kalau ternyata keluar kode `2` hanya karena CHECK, itu temuan penting dan harus dicatat Eko/Gilang di laporan (bukan diakali dengan menghapus CHECK).

**Baris `CREATE SCHEMA IF NOT EXISTS "public"`** muncul di keluaran `--from-empty` Prisma 6.19, tapi tidak ada di migrasi. Ini bukan drift: di bentuk `--from-url` (K132) schema `public` sudah ada di database tes, jadi tidak muncul sebagai beda.

### 21.2 Tabel yang tidak boleh di-truncate (K133)

Dikonfirmasi: **hanya `_prisma_migrations` dan `wallet_categories`.**

| Tabel | Ada data dari migrasi? | Boleh di-truncate per berkas tes? |
|---|---|---|
| `_prisma_migrations` | dicatat Prisma | **Tidak**. Kalau kosong, `migrate deploy` berikutnya mencoba menjalankan ulang `init` dan gagal karena tabel sudah ada. |
| `wallet_categories` | ya, `INSERT` 10 baris di `init` | **Tidak**. FK `transactions.category → wallet_categories.code` (RESTRICT) membuat semua transaksi Dompet gagal. |
| 10 tabel lain (`users`, `refresh_tokens`, `transactions`, `budgets`, `groups`, `group_members`, `bills`, `bill_shares`, `class_schedules`, `study_tasks`) | tidak, migrasi `zero_share_settled` hanya `UPDATE` baris yang sudah ada | ya |

Catatan untuk `TRUNCATE ... CASCADE`:
- `CASCADE` hanya merambat ke tabel yang **mereferensikan** tabel yang di-truncate. `wallet_categories` tidak mereferensikan tabel apa pun, jadi tidak akan ikut terhapus walaupun `transactions` di-truncate. Pengecualiannya aman.
- FK `ON DELETE RESTRICT` (`bills.payer_id`, `bills.created_by_id`, `bill_shares.user_id`) tidak berlaku untuk `TRUNCATE`. Karena semua tabel itu ada di satu daftar yang sama, PostgreSQL menerimanya tanpa error.
- `RESTART IDENTITY` tidak berpengaruh apa-apa (semua `id` UUID, tidak ada sequence). Boleh tetap ditulis.
- Tabel baru di masa depan: kalau tabelnya diisi data acuan lewat migrasi (seperti `wallet_categories`), Fitri wajib menambahkannya ke daftar pengecualian di helper Eko dan menulisnya di bagian ini.

### 21.3 Apakah `migrate deploy` membuat `koskita_test` sendiri?

**Ya, dengan syarat user punya izin `CREATEDB`.** Dicek langsung di kode CLI lokal (`apps/backend/node_modules/prisma/build/index.js`, perintah `migrate deploy`): sebelum menerapkan migrasi, CLI mencoba konek, dan kalau gagal dengan kode `P1003` (database tidak ada), CLI membuat database itu lalu mencetak pesan "PostgreSQL database koskita_test created at ...". Kode error lain (mis. `P1001` server mati, `P1000` sandi salah) langsung dilempar.

Bahan untuk Indah (`docs/cara-menjalankan.md`):
- **Jalur A (PostgreSQL Windows):** user `koskita` sudah diberi `CREATEDB` di panduan, jadi `npm run test:db` pertama kali membuat `koskita_test` sendiri. Kalau user tidak punya izin itu, buat manual sekali: `CREATE DATABASE koskita_test OWNER koskita;` (sebagai `postgres`).
- **Jalur B (Docker, K136):** initdb sudah membuat `koskita_test` dari `POSTGRES_DB`, jadi tidak ada langkah tambahan.
- Pesan ramah `P1003` di 19.5 tetap berguna untuk kasus user tanpa `CREATEDB`.
- Versi minimum PostgreSQL untuk Jalur A: **13**, karena `init` memakai `gen_random_uuid()` bawaan. Compose memakai 17.

### 21.4 Catatan untuk Indah/Bagus: port 5433 di jalur Docker

`apps/backend/.env` di mesin ini memakai `DATABASE_URL=...@localhost:5433/koskita`, artinya container `koskita` milik Lead PM (compose default `POSTGRES_PORT=5433`, `restart: unless-stopped`) dipakai sebagai database utama. K136 juga menjalankan project `koskita-test` di **5433**. Akibatnya:

1. Kalau container utama sedang hidup, `npm run db:test:up` gagal karena port 5433 sudah dipakai. Data tidak rusak, tapi Lead PM bingung.
2. Kalau Lead PM menulis `DATABASE_URL_TEST=...@localhost:5433/koskita_test`, pengaman K128 meloloskannya (nama database beda). Lalu `migrate deploy` (21.3) **membuat `koskita_test` di dalam container utama** dan suite mengosongkan tabel di sana. Database `koskita` sendiri tetap aman, karena `TRUNCATE` hanya di `koskita_test`. Hanya saja servernya bukan server tes yang dimaksud, dan `down -v` tidak membersihkannya.

Saran (bukan blok, keputusan di Bagus/Indah): pakai **port 5434** untuk project `koskita-test` (`POSTGRES_PORT=5434`), dan `db:test:up` mencetak `DATABASE_URL_TEST` dengan port 5434. `infra/docker-compose.yml` tetap tidak perlu diubah karena port sudah dibaca dari env.

### 21.5 Yang belum teruji (butuh PostgreSQL hidup)

Di sesi langkah ini perintah yang menyentuh Docker, `psql`, atau layanan PostgreSQL tidak bisa dijalankan, jadi tiga cek berikut **belum dijalankan** dan baru terbukti saat Eko/Gilang/Indah menjalankan `npm run test:db`:

| Cek | Perintah (selalu ke URL tes, env K131) | Hasil yang diharapkan |
|---|---|---|
| Migrasi bersih | `migrate deploy` | `4 migrations found`, keempatnya diterapkan, tanpa error |
| Status | `migrate status` | `Database schema is up to date!` |
| Drift (K132) | `migrate diff --from-url <url tes> --to-schema-datamodel prisma/schema.prisma --exit-code` | kode keluar `0`, keluaran kosong |
| Data acuan | `SELECT count(*) FROM wallet_categories;` | `10` |
| CHECK ikut terpasang | `SELECT count(*) FROM pg_constraint WHERE contype = 'c' AND connamespace = 'public'::regnamespace;` | `12` |

Contoh pemanggilan manual yang aman (PowerShell, Jalur A), hanya kalau ingin cek di luar suite:

```powershell
$env:DATABASE_URL = "postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public"
node apps/backend/node_modules/prisma/build/index.js migrate status --schema apps/backend/prisma/schema.prisma
```

Pastikan nama database berakhiran `_test` sebelum menekan Enter. Jangan pernah menjalankan perintah ini dengan `DATABASE_URL` yang menunjuk `koskita`.

### 21.6 Bukti pengecekan (27 Des 2026)

- `node apps/backend/node_modules/prisma/build/index.js format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `node apps/backend/node_modules/prisma/build/index.js migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` → 7 `CREATE TYPE` + 11 `CREATE TABLE` + 25 index + 14 FK = **57**, sama dengan 20.7.
- Hitung pernyataan DDL di folder migrasi: `init` 67 (6 enum + 11 tabel + 24 index + 14 FK + 12 CHECK), `bill_due_date` 2, `task_kind` 2, `zero_share_settled` 0 (hanya `UPDATE`). Total 71. Dikurangi 12 CHECK dan 2 `ADD COLUMN` (sudah tercakup di `CREATE TABLE` versi skema), sisa **57**, sama dengan keluaran skema.
- Versi Prisma lokal: `apps/backend/node_modules/prisma/package.json` → 6.19.3 (rentang `package.json` `^6.16.2`).
- `apps/backend/prisma/` tidak berubah di iterasi ini.

### 21.7 Asumsi

27. (1.10) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0. Kontrak tetap 1.6.0 dan arsitektur 19.5 meminta `apps/backend/prisma/` tidak berubah kecuali ada drift. Drift tidak ditemukan.
28. (1.10) Sikap Prisma 6 yang mengabaikan CHECK constraint saat diffing dianggap benar berdasarkan perilaku Prisma yang terdokumentasi. Ini baru benar-benar terbukti saat K132 jalan di database tes (21.5).

---

## 22. Pematangan 2026-12-27 #2 (lanjutan): Rapikan temuan rendah dan nit (PMT-11 s.d. PMT-16), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 22 (PMT-11 s.d. PMT-16, peran Fitri), `docs/02-arsitektur.md` bagian 20 (K139–K155, Langkah A di 20.6), kontrak 1.6.0 (tidak berubah).

**Ringkasnya:** **tidak ada perubahan skema atau migrasi.** Tidak ada butir paket ini yang menyimpan data baru:

| Butir | Menyentuh database? | Catatan |
|---|---|---|
| PMT-11 jatah login hanya habis kalau sandi salah | Tidak | `LoginAttemptStore` tetap di memori proses (K114, K143). `release` tidak menulis ke PostgreSQL. |
| PMT-12 layar Masuk sekali saja | Tidak | Murni mobile (K147). |
| PMT-13 pengaman tes db | Hanya **membaca** `current_database()` di database tes | Tidak ada DDL. Bahan cek K150 ada di 22.1–22.3. |
| PMT-14 lint backend | Tidak | `prisma/` bukan berkas `.ts`, dan `schema.prisma` tidak ikut lint. |
| PMT-15 worker Jest | Tidak | Suite db (`test:db`) tetap terpisah dan tetap `runInBand`. |
| PMT-16 nit | Tidak | - |

### 22.1 Cek K150: bagaimana PostgreSQL memperlakukan nama database

Jawaban untuk tugas Langkah A ("nama database di URL koneksi PostgreSQL peka huruf besar dan `current_database()` mengembalikan nama persis"): **benar, keduanya.**

| Hal | Perilaku PostgreSQL | Akibat untuk K149/K150 |
|---|---|---|
| Nama database di URL / paket koneksi | Dicocokkan **persis, byte per byte** dengan `pg_database.datname`. Tidak ada pelipatan ke huruf kecil. Pelipatan hanya berlaku untuk identifier SQL **tanpa tanda kutip** di dalam query, bukan untuk paket koneksi. | URL `.../KOSKITA_TEST` hanya bisa tersambung ke database bernama persis `KOSKITA_TEST`. Kalau yang ada cuma `koskita_test`, koneksi gagal dengan `P1003` (database tidak ada), bukan nyasar ke `koskita_test`. |
| `current_database()` | Mengembalikan `datname` database yang sedang tersambung, apa adanya (tipe `name`). | Membandingkan `actual` dengan `expected` secara persis (K150) itu benar. Kalau koneksi berhasil, keduanya pasti sama persis, kecuali koneksi ternyata ke database lain. Kasus itulah yang memang ingin ditangkap H27-5. |
| Persen-encoding di URL | Prisma men-decode path URL sebelum mengirim nama database (`koskita%5Ftest` → `koskita_test`). | `databaseNameOf` wajib memakai `decodeURIComponent` seperti `parsePostgresUrl` (`test-db-url.ts:39`). Kalau tidak, `expected` jadi `koskita%5Ftest` dan selalu `mismatch`. Contoh uji 20.7 C baris `databaseNameOf` sudah menutup ini. |
| Spasi di nama | Spasi adalah bagian sah dari nama database dan ikut dicocokkan. | `databaseNameOf` **jangan** `trim()` hasil decode ("apa adanya", 20.4). `checkTestDatabaseUrl` juga tidak memotong nama (baris 43 hanya menolak nama yang isinya cuma spasi), jadi keduanya konsisten. |

Kesimpulan: aturan K150 (sama persis, peka huruf besar; akhiran `_test` tanpa peduli huruf besar seperti K128) **cocok dengan perilaku PostgreSQL dan aman.** Tidak ada usulan perubahan.

### 22.2 Dua jebakan yang perlu diketahui Lead PM, Indah, dan Gilang

**a. `CREATE DATABASE` tanpa tanda kutip melipat nama ke huruf kecil.**

```sql
CREATE DATABASE KOSKITA_TEST;    -- yang dibuat: koskita_test
CREATE DATABASE "KOSKITA_TEST";  -- yang dibuat: KOSKITA_TEST
```

Kalau Lead PM membuat database dengan perintah pertama lalu menulis `DATABASE_URL_TEST=.../KOSKITA_TEST`, koneksi gagal `P1003`. Lalu `migrate deploy` (21.3), kalau user punya `CREATEDB`, **membuat database kedua** bernama persis `KOSKITA_TEST` dan suite jalan di sana. Ini tidak berbahaya (dua-duanya database tes, `koskita` tidak tersentuh), tapi membingungkan karena ada dua database tes. Saran untuk `docs/cara-menjalankan.md` (bagian Indah): **pakai huruf kecil saja** (`koskita_test`) dan contoh `CREATE DATABASE` tetap seperti sekarang (huruf kecil, tanpa kutip). Docker (`POSTGRES_DB`) membuat nama persis seperti ditulis.

**b. Nama lebih dari 63 byte dipotong saat koneksi, dan pengaman menolaknya (aman).**

PostgreSQL menyimpan nama database maksimal 63 byte (`NAMEDATALEN - 1`). Saat koneksi, nama yang lebih panjang dipotong ke 63 byte dulu, baru dicari. Akibatnya untuk nama tes yang sangat panjang:
- K128 melihat nama utuh (berakhiran `_test`) dan meloloskannya;
- koneksi tersambung ke database bernama potongannya (kalau ada), dan potongan itu **tidak** berakhiran `_test`;
- K149 melihat `current_database()` = potongan → `not_test` (atau `mismatch`) → **nol TRUNCATE**.

Jadi pengaman gagal ke arah aman (fail closed). Ini salah satu kasus nyata di mana cek `current_database()` menangkap hal yang tidak terlihat dari URL saja. Gilang boleh menambahkannya sebagai contoh uji unit `checkResetTarget` (tanpa PostgreSQL): `actual` = 63 karakter pertama dari `'a'.repeat(60) + '_koskita_test'`, `expected` = nama utuhnya → `not_test`. Ini opsional, bukan syarat iterasi.

### 22.3 Saran kecil untuk Eko: query `current_database()` (bukan blok)

```ts
const [row] = await prisma.$queryRaw<{ name: string }[]>`SELECT current_database()::text AS name`;
```

- **`::text`**: `current_database()` bertipe `name`, bukan `text`. `pg_tables.tablename` yang sudah dipakai `resetDatabase` juga bertipe `name`, jadi kemungkinan besar Prisma 6 membacanya sebagai string tanpa masalah. Cast ke `text` membuat hasilnya pasti string di semua versi Prisma dan tidak menambah biaya apa pun.
- **`AS name`**: tanpa alias, nama kolomnya `current_database`. Alias membuat tipe hasil di TS jelas.
- Kalau `row` tidak ada atau `row.name` bukan string, perlakukan sebagai gagal (lempar error, nol TRUNCATE), jangan dianggap cocok.
- Query ini hanya membaca fungsi bawaan server, jadi tidak butuh izin tambahan untuk user `koskita` dan tidak mengubah data.

### 22.4 Penjaga "data tidak dobel" dan keamanan data untuk paket ini

- **Tidak ada tabel baru untuk jatah login.** `release` (K140) tetap di memori. Kalau suatu hari dipindah ke PostgreSQL, rancangan di 20.5 tetap berlaku (`email_key UNIQUE`), dan `release` harus satu `UPDATE ... SET failures = failures - 1 WHERE email_key = $1 AND failures > 0` yang atomik (arsitektur 20.8 no. 3), ditambah `DELETE` kalau hasilnya 0.
- **Database utama `koskita` tidak pernah dikosongkan:** sekarang ada tiga lapis berurutan, yaitu K128 (URL tes berakhiran `_test` dan beda dari URL utama), K130 (`DATABASE_URL` proses tes ditimpa URL tes), dan K149 (`current_database()` sama persis dengan nama di URL tes dan berakhiran `_test`).
- **Daftar tabel yang tidak boleh di-truncate tidak berubah:** tetap `_prisma_migrations` dan `wallet_categories` (21.2), karena tidak ada tabel baru.

### 22.5 Bukti pengecekan (27 Des 2026)

- `node apps/backend/node_modules/prisma/build/index.js format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!"
- `node apps/backend/node_modules/prisma/build/index.js migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script`, lalu dihitung baris `CREATE TYPE` / `CREATE TABLE` / `CREATE [UNIQUE] INDEX` / `FOREIGN KEY` → **57**, sama dengan 20.7 dan 21.6. Tidak ada drift.
- `git status --short` sebelum dokumen ini diedit: bersih. Commit terakhir yang menyentuh `apps/backend/prisma/` tetap commit lama; `apps/backend/prisma/` tidak berubah di iterasi ini.
- Kode dicek: `parsePostgresUrl` sudah `decodeURIComponent` dan tidak `trim()` nama (`test-db-url.ts:35–43`); akhiran `_test` dicek tanpa peduli huruf besar (`:75`); `resetDatabase` saat ini belum punya cek `current_database()` (`db-app.ts:51–58`). Cek itu memang pekerjaan Eko di Langkah B (K149).
- Perilaku PostgreSQL di 22.1–22.2 diambil dari perilaku server yang terdokumentasi (pencocokan nama di paket koneksi, pelipatan identifier tanpa kutip, batas `NAMEDATALEN`). **Belum dicoba di PostgreSQL hidup** di sesi ini (Docker/`psql` tidak bisa dijalankan, sama dengan 21.5). Cara cek cepatnya, kalau database tes sudah ada: `psql "postgresql://koskita:koskita@localhost:5432/KOSKITA_TEST" -c "select current_database()"` harus gagal "database does not exist" kalau yang ada hanya `koskita_test`.

### 22.6 Asumsi

29. (1.11) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 19, 21, 23, 25, dan 27). Kontrak tetap 1.6.0 dan arsitektur 20.5 menyatakan `apps/backend/prisma/` tidak berubah.
30. (1.11) `db-env.ts` (K130) tetap menimpa `DATABASE_URL` dengan URL tes yang sudah di-`trim()` oleh `requireTestDatabaseUrl`, jadi `databaseNameOf(process.env.DATABASE_URL)` membaca nama yang sama dengan yang dipakai Prisma untuk koneksi.

## 23. Pematangan 2026-12-27 #3: Sesi dan teks aman (PMT-17 s.d. PMT-22), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 23 (peran Fitri di 23.6), `docs/02-arsitektur.md` bagian 21 (K154, K156–K164, Langkah A di 21.7), kontrak 1.7.0.

**Ringkasnya:** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh, dan komentar acuan di `schema.prisma` tetap 1.4.0. Data lama **tidak dibersihkan** (K154).

| Butir | Menyentuh database? | Catatan |
|---|---|---|
| PMT-17 401 basi tidak menghapus sesi baru | Tidak | Murni `apps/mobile/src/data/api/` (K157–K159, K163). Tabel `refresh_tokens` tetap jadi sumber kebenaran di server: token lama yang sudah dirotasi atau dicabut tetap ditolak oleh rotasi di bagian 9 (`used_at IS NULL`, `revoked_at IS NULL`). PMT-17 hanya mencegah klien menghapus sesi **baru** di HP, bukan membuat token lama sah lagi. |
| PMT-18 error tetap `UNAUTHENTICATED` | Tidak | Murni mobile. |
| PMT-19 `dummyHash` | Tidak | Hash tiruan hanya hidup di memori proses (K155, K161, K162). Tidak ada baris `users` yang dibuat atau dibaca untuk email tak terdaftar selain `findByEmail` yang sudah ada (pakai index unik `users_email_key`). |
| PMT-20 karakter terlarang K154 | Tidak | Lihat 23.1. |
| PMT-21 filter tes | Tidak | Suite `test:db` tetap terpisah dan tetap `runInBand`. |
| PMT-22 D3 + nit | Tidak | `audit fix` tanpa `--force` tidak boleh menaikkan `prisma`/`@prisma/client` (D1 tetap ditunda). Kalau lockfile ternyata ikut mengubah versi Prisma, itu harus dibatalkan (K164). |

### 23.1 Kenapa K154 tidak butuh migrasi

| Pertanyaan | Jawaban dari sisi database |
|---|---|
| Ada CHECK di PostgreSQL untuk pola teks? | **Tidak.** Ke-12 CHECK di bagian 7 hanya untuk email huruf kecil, hash token, angka rupiah, bulan, kode undangan, jam, dan status tugas. Pola karakter terlarang hanya dijaga di DTO backend (`@NoControlChars`) dan form mobile, sejak PRB-02. Jadi menambah empat karakter ke pola tidak perlu `ALTER TABLE`. |
| Panjang kolom berubah? | **Tidak.** `VarChar(n)` di PostgreSQL menghitung **karakter**, bukan byte (arsitektur 13.x, K44). U+061C, U+200B, U+2060, U+FEFF masing-masing satu code point di BMP, jadi batas `users.name` 50, `groups.name` 40, `bills.title` 60 tetap sama artinya. |
| Bisakah karakter tak terlihat membuat data **dobel** yang lolos kunci unik? | **Tidak di nama dan judul**, karena memang tidak ada kunci unik di `users.name`, `groups.name`, atau `bills.title`. Dua grup boleh sama-sama bernama "Kos Melati" sejak 1.0. Identitas grup adalah `id` dan `invite_code` (unik, pola tetap `^[A-HJ-NP-Z2-9]{6}$` lewat CHECK), jadi tidak bisa dipalsukan dengan karakter tersembunyi. Risiko yang ditutup K154 adalah **tampilan yang menipu** (T53), bukan baris dobel. |
| Data lama? | Tidak dimigrasi (produk 23.4 no. 5). Data lama tetap sah di database dan tampil aman lewat `safeText` (K47). Kalau nanti nama/judul lama itu diedit, nilai baru wajib lolos pola 1.7.0, jadi jumlahnya hanya bisa turun. |

### 23.2 Query baca saja untuk menghitung data lama (opsional)

Kalau Lead PM penasaran berapa baris lama yang berisi salah satu dari empat karakter itu, query ini hanya membaca dan tidak mengubah apa pun. PostgreSQL mengenali escape `\uXXXX` di dalam regex (bawaan `standard_conforming_strings = on`, database UTF-8 seperti di `infra/`):

```sql
SELECT 'users.name' AS kolom, count(*) FROM users WHERE name ~ '[\u061C\u200B\u2060\uFEFF]'
UNION ALL
SELECT 'groups.name', count(*) FROM groups WHERE name ~ '[\u061C\u200B\u2060\uFEFF]'
UNION ALL
SELECT 'bills.title', count(*) FROM bills WHERE title ~ '[\u061C\u200B\u2060\uFEFF]';
```

Untuk data lokal yang diisi lewat aplikasi sebelum 1.7.0, hasilnya hampir pasti `0` semua (karakter ini tidak bisa diketik dari keyboard HP biasa). Query ini **belum dijalankan** di PostgreSQL hidup di sesi ini (alasannya sama dengan 21.5).

**Sengaja tidak ada migrasi pembersihan.** Mengganti karakter itu dengan spasi lewat `UPDATE` akan mengubah judul tagihan yang sudah dikirim di pesan tagih, tanpa sepengetahuan pemiliknya. Selain itu, K154 memutuskan tidak ada migrasi data. Kalau suatu hari diputuskan lain, bentuknya cukup satu migrasi data tanpa DDL seperti `zero_share_settled` (bagian 15): `regexp_replace(..., '[\u061C\u200B\u2060\uFEFF]', ' ', 'g')` lalu rapikan spasi, idempoten.

### 23.3 Dua catatan untuk peran lain (bukan blok, tidak mengubah skema)

**a. U+FEFF di awal/akhir nama kemungkinan dibuang dulu oleh `trim()`, bukan ditolak (untuk Gilang, Eko, Bagus).**

`@Trim()` jalan sebelum `@NoControlChars()` (`apps/backend/src/common/presentation/validation.ts:69` dan `:118`, "Pasang setelah `@Trim()`"), sesuai kontrak ("Spasi di awal/akhir dibuang sebelum dicek"). `String.prototype.trim()` di JavaScript menganggap U+FEFF sebagai spasi. Sudah kucek di Node:

| Karakter di awal `Nadia` | Dibuang `trim()`? |
|---|---|
| `\t`, `\n`, `\r`, U+2028, U+2029, **U+FEFF** | Ya |
| U+001F, U+0085, U+061C, U+200B, U+200E, U+2060 | Tidak |

Akibatnya, kirim `\uFEFFNadia` lewat API kemungkinan besar hasilnya **sukses (`201` daftar/grup/tagihan, `200` profil), tersimpan `Nadia`** (bersih), bukan `400`. Ini sama dengan perilaku `\nNadia` sejak PRB-02. **Dari sisi database ini aman**: yang tersimpan tidak berisi karakter tersembunyi sama sekali. Yang perlu disamakan hanya ekspektasi kasus tepi produk 23.6 ("U+FEFF di awal nama ditolak"). Usulku untuk tes e2e: "U+FEFF **di tengah** ditolak `400`; U+FEFF di awal/akhir boleh `400` atau tersimpan tanpa U+FEFF, tapi **tidak pernah** tersimpan dengan U+FEFF". Contoh unit 21.6 A (`hasControlChars('\uFEFFNadia') = true`) tetap benar, karena itu menguji fungsinya langsung tanpa trim. Keputusan akhir di Bagus.

**b. Kolom `users.email` unik, tapi `@IsEmail()` menerima karakter tak terlihat (info, untuk Bagus/Hendra).**

`validator.isEmail` bawaan (`allow_utf8_local_part`) menerima U+200B, U+2060, U+061C, U+FEFF, dan U+200D di bagian lokal maupun domain. Sudah kucek: `isEmail('nadia<U+200B>@contoh.com')` → `true`. Jadi `nadia@contoh.com` dan versi dengan U+200B adalah dua nilai berbeda bagi index unik `users_email_key`, dan keduanya bisa terdaftar sebagai dua akun. Dampaknya **rendah**: email hanya tampil ke pemiliknya sendiri (`User`), tidak ke anggota grup (`GroupMember` dan `MemberRef` tidak memuat email), dan tidak ada verifikasi email atau undangan lewat email. Ini di luar paket ini (tidak ada fitur baru, kontrak bukan milikku). Kalau mau ditutup nanti, cukup di DTO/kontrak (pola ASCII untuk email, atau `@NoControlChars` di field email), dan tidak perlu migrasi. CHECK `users_email_lowercase_chk` tetap berlaku. Kalau dipasang, CHECK tambahan di database untuk email harus lewat migrasi baru dan baru aman setelah dipastikan tidak ada baris lama yang melanggar.

(Masih soal teks yang terlihat orang lain: `users.campus` ikut tampil ke anggota grup lewat `GroupMember.campus`, tapi di kontrak tidak punya `pattern`. Kalau ini belum pernah diputuskan, layak masuk backlog Bagus. Sekali lagi, tidak ada efek ke skema.)

### 23.4 Bukti pengecekan (27 Des 2026)

- `node apps/backend/node_modules/prisma/build/index.js format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!" (Prisma CLI 6.19.3).
- `migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script`, lalu dihitung baris `CREATE TYPE` / `CREATE TABLE` / `CREATE [UNIQUE] INDEX` / `FOREIGN KEY` → **57**, sama dengan 20.7, 21.6, dan 22.5. Tidak ada drift.
- `prisma validate` butuh `DATABASE_URL` di env dan tidak bisa diisi di sesi ini. `format --check` dan `migrate diff` sudah membaca dan mem-parse skema yang sama tanpa error.
- `grep CHECK apps/backend/prisma/migrations` → 12 CHECK, tidak ada yang menyentuh `name` atau `title` (23.1).
- Kode dicek: urutan `@Trim()` → `@NoControlChars()` (`validation.ts:69`, `:118–122`); normalisasi email `trim().toLowerCase()` (`auth.use-cases.ts:45`); perilaku `trim()` dan `isEmail` dicoba langsung di Node (23.3).
- Status git di awal sesi bersih. Yang kuubah di iterasi ini hanya `docs/04-database.md`.

### 23.5 Asumsi

31. (1.12) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 29). Arsitektur 21.5 menyatakan `apps/backend/prisma/` tidak berubah, dan Gilang/Joko mengecek `git diff apps/backend/prisma/` kosong.
32. (1.12) Database lokal memakai encoding UTF-8 (bawaan image `postgres` dan `initdb` modern). Query 23.2 bergantung pada itu.

---

## 24. Pematangan 2026-12-28 #4: Sesi tuntas dan Beranda/Dompet ikut tanggal server (PMT-23 s.d. PMT-29), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 24 (peran Fitri: "tidak ada perubahan skema atau migrasi"), `docs/02-arsitektur.md` bagian 22 (K165–K178, Langkah A di 22.7), `docs/03-desain.md` bagian 23, kontrak 1.7.0.

**Ringkasnya:** **tidak ada perubahan skema atau migrasi.** `apps/backend/prisma/` tidak disentuh, komentar acuan di `schema.prisma` tetap 1.4.0, dan tidak ada migrasi data. Yang kuubah di langkah ini hanya `docs/04-database.md`.

| Butir | Menyentuh database? | Catatan |
|---|---|---|
| PMT-23 refresh basi tidak menimpa sesi baru (K165, K166) | Tidak (skema) | Murni `apps/mobile/src/data/api/`. Server tetap memproses refresh seperti biasa; efeknya ke baris `refresh_tokens` dijelaskan di 24.1. |
| PMT-24 helper 422 tanpa `fetchQuery` (K168) | Tidak | Murni cache TanStack di mobile. Tabel `budgets` tetap hanya ditulis oleh `PUT` yang lolos; 422 `MONTH_NOT_EDITABLE` tidak menulis apa pun (sama dengan 18.3). |
| PMT-25, PMT-26 tanggal server sah, "hari ini" dari server (K169–K172) | Tidak | `HomeSummary.date` dihitung dari `todayWib(clock.now())` (`apps/backend/src/home/domain/home.use-cases.ts:32`), bukan dibaca dari tabel. Tidak ada kolom "tanggal server" yang perlu disimpan (sama dengan 18.1). |
| PMT-27 param bulan D3 ±1, durasi toast (K173, K174) | Tidak | Batas ±1 hanya di layar. Penjaga di server tetap: CHECK `budgets_month_chk` (format) dan aturan bulan berjalan/bulan lalu di use case (422). Unik `budgets_user_id_month_key` tetap mencegah dua anggaran di bulan yang sama. |
| PMT-28 `DueShare.dueStatus` tanpa `none`, pesan undangan, fokus Judul (K175–K177) | Tidak | `dueStatus` tetap dihitung saat request dari `bills.due_date` (N10), tidak disimpan. `invite_code` tetap unik dan dijaga CHECK `groups_invite_code_chk`; pesan undangan hanya menyusun teks di HP. |
| PMT-29 nit Jest "worker failed to exit" | Tidak | Suite `test:db` tetap terpisah dan `runInBand` (bagian 21). |
| K178 butir yang ditunda (QA-03, urutan `dueDate`, `slice` backend, H28-1, H28-2) | Tidak | Tidak ada yang butuh kolom, index, atau constraint baru. |

### 24.1 Apa yang terjadi di `refresh_tokens` saat refresh basi dibuang (K165–K167)

Contoh produk QA-PMT17-01: sesi A punya `rA1`, refresh `rA1` sedang berjalan, lalu pengguna keluar atau masuk sebagai B.

| Langkah | Baris `refresh_tokens` di server | Di HP |
|---|---|---|
| 1. Server menerima `POST /v1/auth/refresh { rA1 }` | `rA1`: `used_at` terisi (langkah 5 di 20.2). Baris baru `rA2` dibuat, `used_at`/`revoked_at` kosong, `expires_at` = sekarang + 30 hari (`REFRESH_TOKEN_TTL_DAYS`). | Belum tahu. |
| 2. Pengguna keluar (`POST /v1/auth/logout { rA1 }`) | `revoke` hanya mengubah baris dengan `revoked_at IS NULL` milik user itu, jadi `rA1` ikut dapat `revoked_at`. Status `rA1` tetap terbaca `reused` kalau dikirim lagi (`used_at` dicek lebih dulu). | Sesi dihapus. |
| 3. Balasan `{akses-A2, rA2}` tiba, K165 mendeteksi sesi sudah berganti | **Tidak ada tulisan baru.** `rA2` tetap aktif di tabel. | `rA2` dibuang tanpa `save` (K166). |

Akibatnya ada **satu baris "yatim"** (`rA2`) per kejadian. Dari sisi database ini aman:

1. **Tidak bisa dipakai dari aplikasi.** Token mentahnya tidak pernah tersimpan di HP, dan di database yang tersimpan hanya `token_hash` (SHA-256, CHECK `refresh_tokens_token_hash_chk`), jadi isi tabel tidak bisa dipakai untuk membuat ulang token.
2. **Hilang sendiri.** Setelah `expires_at` lewat, baris itu terbaca `expired` (langkah 4 di 20.2) dan ditolak.
3. **Tetap ikut deteksi reuse.** Kalau `rA1` dikirim lagi oleh siapa pun, hasilnya `reused` lalu `revokeAllForUser` mencabut semua baris user dengan `revoked_at IS NULL`, termasuk `rA2`.
4. **Tidak membuat data dobel.** `rA2` punya `token_hash` unik sendiri (`refresh_tokens_token_hash_key`). Baris yatim hanya menambah satu baris sesi tak terpakai, sama seperti pengguna yang menghapus aplikasi tanpa keluar.

Jumlahnya kecil: satu baris per refresh yang kebetulan bertabrakan dengan keluar/masuk dalam hitungan detik. Index yang ada (`refresh_tokens_user_id_idx`, `refresh_tokens_expires_at_idx`) tetap menutup semua query. Syarat retensi di 20.4 tetap berlaku: kalau nanti ada pembersihan, hapus hanya baris yang `expires_at < now`, dan itu otomatis ikut membersihkan baris yatim.

**Info untuk Hendra (sejalan K167, bukan blok):** kalau pencabutan token yatim suatu hari diinginkan, tidak perlu skema baru. Cukup panggil `POST /v1/auth/logout` dengan `rA2` (yang mengisi `revoked_at` lewat `revoke`). Tidak ada kolom atau tabel yang perlu ditambah.

### 24.2 Yang sengaja tidak ditambahkan

| Tidak ditambahkan | Alasan |
|---|---|
| Kolom `refresh_tokens.superseded_at` / tabel log refresh basi | Fase pematangan tanpa fitur baru. Server tidak tahu HP membuang balasan, jadi kolom itu tidak bisa diisi tanpa request tambahan (K167). |
| Job pembersihan `refresh_tokens` | Di luar fase ini (20.4). Baris yatim sudah kedaluwarsa sendiri dalam 30 hari. |
| Kolom tanggal server atau zona waktu per pengguna | Tanggal server dihitung dari `Clock` WIB setiap request (K169–K172 hanya memakainya di mobile). |
| Index baru | Tidak ada query baru di backend; diff backend kosong (arsitektur 22.5). |

### 24.3 Bukti pengecekan (28 Des 2026)

- `git status --short` di awal sesi bersih. Commit terakhir yang menyentuh `apps/backend/prisma/` adalah `4fc7217` (22 Des 2026, KLH-04), jadi skema tidak berubah sejak migrasi `20261217000000_task_kind`.
- `node apps/backend/node_modules/prisma/build/index.js format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!" (Prisma CLI 6.19.3).
- `migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` → baris `CREATE TYPE` / `CREATE TABLE` / `CREATE [UNIQUE] INDEX` / `FOREIGN KEY` dihitung **57**, sama dengan 20.7, 21.6, 22.5, dan 23.4. Tidak ada drift. Hasil DDL disalin ke folder laporan (`ddl-dari-skema.sql`).
- CHECK di `migrations/20261124000000_init/migration.sql` tetap **12** (13 kemunculan kata `CHECK`, satu di antaranya baris komentar).
- Kode dicek: `HomeSummary.date` dari `todayWib(this.clock.now())` (`home.use-cases.ts:32`); `consume`, `revoke`, `revokeAllForUser` di `apps/backend/src/auth/data/prisma-auth.repositories.ts:57-80`; `refreshTokenTtlDays` bawaan 30 (`auth.module.ts:43`).
- `prisma validate` dan `migrate status` butuh `DATABASE_URL` dan PostgreSQL hidup; tidak dijalankan di sesi ini (status sama dengan 21.5).

### 24.4 Asumsi

33. (1.13) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 29 dan 31). Arsitektur 22.5 menyatakan `apps/backend/**` tidak berubah, dan Gilang/Joko mengecek `git diff apps/backend/` kosong.
34. (1.13) `REFRESH_TOKEN_TTL_DAYS` di `.env` lokal tidak diubah dari bawaan 30 hari. Kalau diubah, umur baris yatim di 24.1 ikut nilai itu.

---

## 25. Pematangan 2026-12-28 #5: Siap tes di HP (PMT-30 s.d. PMT-34), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 25 (peran Fitri: "tidak ada perubahan skema atau migrasi"), `docs/02-arsitektur.md` bagian 23 (K179–K183, Langkah A di 23.7), `docs/03-desain.md` bagian 24, kontrak 1.7.0.

**Ringkasnya:** **tidak ada perubahan skema.** Tidak ada tabel, kolom, index, enum, constraint, migrasi, atau migrasi data baru. `apps/backend/prisma/` tidak disentuh dan komentar acuan di `schema.prisma` tetap 1.4.0. Yang kuubah di langkah ini hanya `docs/04-database.md`. Bagian ini membantu Indah dan Gilang menulis panduan dan daftar cek HP dengan fakta yang benar dari sisi database.

| Butir | Menyentuh database? | Catatan |
|---|---|---|
| PMT-30 panduan tes di HP | Tidak (skema) | HP memakai backend yang sama, jadi semua data tes masuk ke database pengembangan dari `DATABASE_URL` (bawaan `koskita`), lihat 25.1. `npm run db:migrate` di langkah persiapan cukup dijalankan sekali; kalau sudah pernah, hasilnya "No pending migrations". |
| PMT-31 daftar cek manual | Tidak (skema) | Pemetaan butir cek ke penjaga di database ada di 25.2. |
| PMT-32 peta layar dan teks | Tidak | Teks layar tidak tersimpan di database. Satu-satunya teks dari tabel adalah label kategori `wallet_categories.label` (diisi migrasi init, tidak berubah). |
| PMT-33 D3 pakai `useServerMonth` + `usableServerDate` (K179, K180) | Tidak | Murni presentation mobile. Penjaga di server tetap: CHECK `budgets_month_chk`, unik `budgets_user_id_month_key`, dan 422 `MONTH_NOT_EDITABLE` dari use case (tidak menulis apa pun, sama dengan 18.3). GET latar belakang K181 hanya membaca `Clock`, bukan tabel. |
| PMT-34 status checklist | Tidak | Butir 2 tetap "belum teruji ke PostgreSQL asli" dari sisiku (25.5). |
| K183 butir yang diterima (N-b, H28-3) | Tidak | Sama dengan 24.1 dan 24.2; tidak butuh kolom atau index baru. |

### 25.1 Data apa yang tersimpan saat tes di HP

| Langkah di HP | Tabel yang ditulis | Catatan |
|---|---|---|
| Daftar `uji1@koskita.local`, `uji2@koskita.local` | `users` (1 baris per akun), `refresh_tokens` (1 baris per sesi) | Email disimpan setelah `trim().toLowerCase()` (`apps/backend/src/auth/domain/auth.use-cases.ts:45`). Sandi hanya tersimpan sebagai `password_hash`. |
| Masuk, keluar, refresh | `refresh_tokens` | Tiap refresh membuat satu baris baru dan mengisi `used_at` baris lama (20.2). Keluar mengisi `revoked_at`. Baris lama **tidak dihapus**, jadi jumlah baris tumbuh selama tes; itu normal (20.4). |
| Sandi salah 5 kali (PMT-03) | **Tidak ada** | Hitungan gagal disimpan di memori proses (`in-memory-login-attempt.store.ts`), bukan di tabel (K107). |
| Dompet: transaksi, anggaran | `transactions`, `budgets` | Paling banyak satu baris `budgets` per akun per bulan. |
| Patungan: grup, gabung, tagihan, lunas, "Buat lagi" | `groups`, `group_members`, `bills`, `bill_shares` | "Buat lagi" membuat baris `bills` baru (13). Gabung dua kali dengan kode yang sama tetap satu baris anggota. |
| Kuliah: jadwal, tugas, tandai ujian | `class_schedules`, `study_tasks` | `kind` = `ujian` untuk tugas yang ditandai ujian (16). |
| Jam HP diubah (PMT-26, PMT-33) | **Tidak ada** | Tanggal server dihitung dari `Clock` WIB tiap request (18.1, 24). Kolom `date` di `transactions` tetap tanggal yang dikirim form. |

Database tes otomatis (`DATABASE_URL_TEST`, wajib berakhiran `_test`, bagian 21 dan 22) **terpisah** dari database pengembangan. Jadi `npm run test:db` boleh dijalankan sebelum atau sesudah tes di HP: yang di-truncate hanya `koskita_test`, data akun uji di `koskita` tidak tersentuh. Sebaliknya, kalau `DATABASE_URL` di `.env` ternyata sama dengan `DATABASE_URL_TEST`, suite menolak jalan (K150), bukan menghapus data.

### 25.2 Butir daftar cek yang dijaga database

Dipakai Gilang saat menulis "hasil yang diharapkan" dan untuk tahu mana yang memang perilaku sengaja.

| Butir cek (produk PMT-31) | Penjaga di database | Hasil yang diharapkan |
|---|---|---|
| 1. Daftar akun yang sudah ada (misalnya `UJI1@koskita.local` setelah `uji1@koskita.local`) | Unik `users_email_key` di atas email yang sudah dinormalisasi | Ditolak 409 `EMAIL_TAKEN`. Tidak ada akun kedua. |
| 4. Akun 2 gabung grup yang sama dua kali | Unik `group_members_group_id_user_id_key` | Tetap satu anggota (`joinGroup` idempoten, kontrak 1.7.0). |
| 4. Kode undangan | Unik `groups_invite_code_key` + CHECK `groups_invite_code_chk` | Tiap grup punya kode sendiri, tidak ada dua grup dengan kode sama. |
| 4. Satu orang dua bagian di satu tagihan | Unik `bill_shares_bill_id_user_id_key` | Tidak mungkin; tiap anggota paling banyak satu bagian per tagihan. |
| 3. Atur anggaran dua kali di bulan yang sama | Unik `budgets_user_id_month_key` | Anggaran lama diperbarui, bukan bertambah. |
| 3 dan 7. Nominal | CHECK `transactions_amount_chk` dan `budgets_amount_chk` (`BETWEEN 1 AND 100000000`, bagian 7) | Server menolak nominal di luar batas walau form dilewati. |
| 7. Simpan transaksi saat Wi-Fi putus | **Tidak ada unik untuk transaksi** (sengaja, bagian 4: dua pengeluaran sama persis di hari yang sama itu sah) | Kalau putus **sebelum** request sampai server: tidak ada baris baru. Kalau putus **setelah** request sampai server lalu disimpan ulang: bisa ada dua baris. Ini batas kontrak (tanpa kunci idempoten), bukan bug baru; sesuai desain 24.5.1 kasus b. Hapus salah satunya lewat layar detail transaksi. |
| 7 dan 9. Backend dimatikan lalu dinyalakan | Sesi ada di `refresh_tokens` (tabel), bukan di memori | Akun **tetap masuk** setelah restart, selama `JWT_ACCESS_SECRET` di `.env` tidak diganti dan sesi belum lewat `REFRESH_TOKEN_TTL_DAYS`. |
| 11. Batas percobaan masuk | Tidak di database | Restart backend menghapus hitungan gagal (arsitektur 23.10 no. 3). Karena itu restart **tidak** mengeluarkan akun yang sudah masuk (baris sebelumnya). |
| 6. Teks dengan karakter tersembunyi | Tidak ada CHECK pola teks (23) | Penolakan datang dari validasi backend (kontrak `pattern`), bukan dari database. |

### 25.3 Query baca saja untuk mengecek hasil tes (opsional)

Untuk Gilang atau Lead PM yang punya `psql` atau pgAdmin. Semua hanya `SELECT`, tidak mengubah data. Jalankan di database `koskita`.

```sql
-- Akun uji yang terbentuk (harus tepat dua kalau dibuat sesuai panduan)
SELECT email, name, created_at FROM users WHERE email LIKE '%@koskita.local' ORDER BY created_at;

-- Transaksi kembar akun uji (cek butir 7 kasus b): grup dengan jumlah > 1
SELECT u.email, t.date, t.category, t.amount, count(*) AS jumlah
FROM transactions t JOIN users u ON u.id = t.user_id
WHERE u.email LIKE '%@koskita.local'
GROUP BY u.email, t.date, t.category, t.amount, t.note
HAVING count(*) > 1;

-- Sesi per akun uji: aktif = belum dipakai, belum dicabut, belum kedaluwarsa
SELECT u.email,
       count(*) FILTER (WHERE r.used_at IS NULL AND r.revoked_at IS NULL AND r.expires_at > now()) AS sesi_aktif,
       count(*) AS total_baris
FROM refresh_tokens r JOIN users u ON u.id = r.user_id
WHERE u.email LIKE '%@koskita.local'
GROUP BY u.email;
```

`sesi_aktif` lebih dari satu per akun itu wajar kalau pernah masuk di HP dan di Expo web, atau ada baris yatim (24.1).

### 25.4 Membersihkan akun uji (opsional, setelah tes)

Tidak wajib: datanya hanya ada di database lokal. Kalau Lead PM mau bersih, `DELETE FROM users` saja **tidak cukup** untuk akun yang pernah ikut Patungan, karena `bills.payer_id`, `bills.created_by_id`, dan `bill_shares.user_id` memakai `ON DELETE RESTRICT` (bagian 8, supaya riwayat tagihan orang lain tidak hilang diam-diam). Urutan yang aman, dalam satu transaksi:

```sql
BEGIN;
-- 1. Grup yang punya anggota akun uji DAN tidak punya anggota lain
--    (ikut menghapus anggota, tagihan, dan bagiannya lewat CASCADE).
--    Syarat EXISTS pertama mencegah grup kosong milik akun lain ikut terhapus (PMT-37).
DELETE FROM groups g
WHERE EXISTS (
  SELECT 1 FROM group_members m JOIN users u ON u.id = m.user_id
  WHERE m.group_id = g.id AND u.email LIKE '%@koskita.local'
)
AND NOT EXISTS (
  SELECT 1 FROM group_members m JOIN users u ON u.id = m.user_id
  WHERE m.group_id = g.id AND u.email NOT LIKE '%@koskita.local'
);
-- 2. Akun uji (ikut menghapus sesi, transaksi, anggaran, jadwal, tugas lewat CASCADE)
DELETE FROM users WHERE email LIKE '%@koskita.local';
COMMIT;
```

Kalau langkah 2 gagal dengan pelanggaran foreign key, artinya akun uji masih tercatat di tagihan grup yang tidak ikut terhapus di langkah 1: grup yang juga berisi akun lain, atau grup yang sudah kosong karena semua akun uji keluar (`leaveGroup`) tapi tagihan lamanya masih ada (lihat 26.1). Transaksi otomatis batal dan tidak ada yang terhapus. Biarkan saja datanya, atau hapus grup itu lewat SQL setelah yakin isinya hanya data tes. Ini bukan skrip baru di repo (produk 25.3 pilihan C), hanya catatan.

### 25.5 Bukti pengecekan (28 Des 2026)

- `git status --short` di awal sesi bersih. Commit terakhir yang menyentuh `apps/backend/prisma/` tetap `4fc7217` (22 Des 2026, KLH-04), jadi skema tidak berubah sejak migrasi `20261217000000_task_kind`.
- `node apps/backend/node_modules/prisma/build/index.js format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!".
- `migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` → 7 `CREATE TYPE`, 11 `CREATE TABLE`, 25 `CREATE [UNIQUE] INDEX`, 14 `FOREIGN KEY` = **57**, sama dengan 20.7, 21.6, 22.5, 23.4, dan 24.3. Tidak ada drift. Hasil DDL disalin ke folder laporan (`ddl-dari-skema.sql`).
- CHECK di `migrations/20261124000000_init/migration.sql` tetap **12** (13 kemunculan kata `CHECK`, satu baris komentar).
- Kode dicek: normalisasi email `auth.use-cases.ts:45`, umur access token bawaan 900 detik (`prisma-auth.repositories.ts:111`), `DATABASE_URL` dan `DATABASE_URL_TEST` di `apps/backend/.env.example`.
- **Belum teruji:** cek Docker/PostgreSQL di mesin build, `prisma validate`, `migrate status`, dan query 25.3/25.4 ke PostgreSQL hidup. Perintah pengecekan Docker/layanan PostgreSQL diblokir izin sesi, jadi status butir 2 dari sisiku tetap sama dengan 21.5.

### 25.6 Asumsi

35. (1.14) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 29, 31, 33). Arsitektur 23.5 menyatakan `apps/backend/**` dan `prisma/` tidak berubah.
36. (1.14) Akun uji memakai domain `@koskita.local` sesuai produk PMT-30 no. 6. Query 25.3 dan 25.4 bergantung pada pola itu; kalau Lead PM memakai email lain, ganti pola `LIKE`.
37. (1.14) HP dan Expo web memakai backend dan database pengembangan yang sama (`DATABASE_URL`), bukan database tes.

---

## 26. Pematangan 2026-12-29 #6: Tutup butir 4 (PMT-35 s.d. PMT-38), tanpa perubahan skema

> Acuan: `docs/01-produk.md` bagian 26 (PMT-37, peran Fitri: "PMT-37 di dokumen saja"), review akhir Joko iterasi #5 (nit query bersih-bersih), kontrak 1.7.0.

**Ringkasnya:** **tidak ada perubahan skema.** Tidak ada tabel, kolom, index, enum, constraint, migrasi, atau migrasi data baru. `apps/backend/prisma/` tidak disentuh. Yang berubah hanya dokumen ini: query 25.4 langkah 1 dan satu kalimat penjelasan di bawahnya.

| Butir | Menyentuh database? | Catatan |
|---|---|---|
| PMT-35 daftar cek manual HP | Tidak (skema) | Pemetaan butir cek ke penjaga di database tetap memakai 25.2. Daftar cek sendiri tidak boleh menyuruh membuka database (produk PMT-35 kriteria 3), jadi query 25.3 dan 25.4 tetap **opsional** untuk Lead PM. |
| PMT-36 audit panduan HP | Tidak | Firewall dan Expo Go, bukan database. |
| PMT-37 nit query bersih-bersih | Dokumen saja | Dibetulkan di 25.4, alasannya di 26.1. |
| PMT-38 status checklist | Tidak | Butir 2 dari sisiku tetap "belum teruji ke PostgreSQL asli" (26.3). |

### 26.1 PMT-37: kenapa query lama salah dan apa yang diubah

Query lama hanya punya syarat "tidak ada anggota yang **bukan** akun uji". Untuk grup yang **tidak punya anggota sama sekali**, `NOT EXISTS` bernilai benar, jadi grup itu ikut terhapus walau tidak pernah disentuh akun uji.

Grup kosong memang bisa terjadi. `createGroup` selalu memasukkan pembuat sebagai anggota (`prisma-split-bill.repositories.ts:52`), tapi `leaveGroup` (`split-bill.use-cases.ts:133`) mengizinkan anggota terakhir keluar asalkan saldonya lunas, lalu `removeMember` menghapus baris `group_members` (`prisma-split-bill.repositories.ts:99`). Baris `groups` dan tagihannya tetap ada. Jadi di database Lead PM bisa ada grup kosong milik akun lain (misalnya dari percobaan lewat Expo web sebelum tes HP), dan query lama akan menghapusnya beserta riwayat tagihannya lewat CASCADE.

Query baru menambah syarat `EXISTS`: grup baru dihapus kalau **masih punya minimal satu anggota akun uji** dan **tidak punya anggota lain**. Syarat itu dicek sebelum langkah 2 menghapus akun uji, jadi keanggotaan akun uji masih ada saat dicek.

Uji logika per jenis grup:

| Jenis grup | Query lama | Query baru |
|---|---|---|
| Anggota hanya akun uji | Dihapus | Dihapus |
| Anggota akun uji + akun lain | Tetap | Tetap |
| Anggota hanya akun lain | Tetap | Tetap |
| Tanpa anggota (semua sudah keluar), pernah dipakai akun lain | **Dihapus (salah)** | Tetap |
| Tanpa anggota, dulu dibuat akun uji lalu semua akun uji keluar | Dihapus | Tetap (lihat di bawah) |

Baris terakhir adalah batas yang sengaja diterima. Dari tabel `group_members` saja tidak bisa dibedakan siapa yang pernah jadi anggota, karena baris anggota dihapus saat keluar dan skema tidak menyimpan riwayat keanggotaan (dan memang tidak perlu untuk fitur). Kalau grup kosong semacam itu masih punya tagihan dengan `payer_id`, `created_by_id`, atau `bill_shares.user_id` akun uji, langkah 2 gagal karena `ON DELETE RESTRICT` dan **seluruh transaksi batal**, jadi tidak ada data yang terhapus setengah jalan. Kalau grup itu tidak punya tagihan, langkah 2 berhasil dan grup kosongnya tertinggal tanpa merugikan siapa pun. Untuk kasus yang gagal, Lead PM bisa melihat grupnya dulu dengan query baca saja ini sebelum memutuskan:

```sql
-- Grup kosong yang tagihannya masih merujuk akun uji (penyebab langkah 2 gagal)
SELECT DISTINCT g.id, g.name, g.created_at
FROM groups g
JOIN bills b ON b.group_id = g.id
LEFT JOIN bill_shares s ON s.bill_id = b.id
JOIN users u ON u.id IN (b.payer_id, b.created_by_id, s.user_id)
WHERE u.email LIKE '%@koskita.local'
  AND NOT EXISTS (SELECT 1 FROM group_members m WHERE m.group_id = g.id);
```

Aku sengaja tidak menambah langkah otomatis untuk menghapus grup kosong itu. Kalau ditambah, query perlu menebak pemilik dari tagihan, dan tebakan itu bisa salah untuk grup campuran yang anggotanya sudah keluar semua. Lebih aman gagal utuh lalu dilihat manusia.

### 26.2 Yang sengaja tidak ditambahkan

- **Tabel riwayat keanggotaan atau kolom `left_at` di `group_members`.** Itu akan membuat langkah bersih-bersih bisa tahu "pernah jadi anggota", tapi berarti perubahan skema dan perilaku `leaveGroup` hanya demi query opsional di dokumen. Produk 26.4 no. 5 melarang perubahan kode di iterasi ini.
- **Skrip bersih-bersih di repo.** Tetap hanya catatan di dokumen (produk 25.3 pilihan C).

### 26.3 Bukti pengecekan (29 Des 2026)

- `git status --short` di awal sesi bersih. Commit terakhir yang menyentuh `apps/backend/prisma/` tetap `4fc7217` (22 Des 2026, KLH-04).
- `prisma format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!".
- `migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` → **57** baris `CREATE TYPE` / `CREATE TABLE` / `CREATE [UNIQUE] INDEX` / `FOREIGN KEY`, sama dengan 25.5. Tidak ada drift. Hasil DDL disalin ke folder laporan (`ddl-dari-skema.sql`).
- Kata `CHECK` di `migrations/20261124000000_init/migration.sql` tetap 13 kemunculan (12 CHECK + satu komentar).
- Kode dicek untuk 26.1: `prisma-split-bill.repositories.ts:52` dan `:99`, `split-bill.use-cases.ts:133`; `onDelete` di `schema.prisma` (grup → anggota/tagihan `Cascade`; tagihan → `payer`/`createdBy` dan bagian → `user` `Restrict`) cocok dengan bagian 8.
- **Belum teruji:** query 25.4 versi baru dan query 26.1 belum dijalankan ke PostgreSQL hidup. Uji logika di 26.1 dilakukan dengan membaca query dan kode, bukan dengan data. Status butir 2 dari sisiku tetap sama dengan 21.5.

### 26.4 Asumsi

38. (1.15) "Pernah punya anggota akun uji" di produk PMT-37 diartikan sebagai "masih punya anggota akun uji saat langkah 1 dijalankan", karena skema tidak menyimpan riwayat keanggotaan. Akibatnya untuk grup kosong bekas akun uji dijelaskan di 26.1.
39. (1.15) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 35), karena `prisma/` tidak boleh berubah di iterasi ini.

## 27. Pematangan 2026-12-29 #7: status penutup, skema dibekukan

> Acuan: `docs/01-produk.md` bagian 27 (butir 1–4 selesai, tidak ada iterasi baru), `docs/02-arsitektur.md` bagian 25 (arsitektur dan kontrak beku di 1.7.0), `docs/03-desain.md` bagian 26.

**Ringkasnya:** **tidak ada perubahan skema.** Tidak ada tabel, kolom, index, enum, constraint, migrasi, atau migrasi data baru. `apps/backend/prisma/` tidak disentuh. Skema dibekukan di keadaan ini sampai ada hasil tes HP atau arahan Lead PM, sama seperti kontrak.

### 27.1 Keadaan skema yang dibekukan

| Hal | Nilai |
|---|---|
| Commit terakhir yang menyentuh `apps/backend/prisma/` | `4fc7217` (22 Des 2026, KLH-04) |
| Migrasi | 4: `20261124000000_init`, `20261126000000_bill_due_date`, `20261216000000_zero_share_settled`, `20261217000000_task_kind` |
| Objek DDL dari skema (`CREATE TYPE` / `CREATE TABLE` / `CREATE [UNIQUE] INDEX` / `FOREIGN KEY`) | 57, sama dengan 25.5 dan 26.3 |
| `CHECK` di migrasi `init` | 13 kemunculan (12 CHECK + satu komentar), sama dengan 26.3 |
| Kontrak | 1.7.0, tidak ada skema kontrak baru yang perlu dipetakan (pemetaan bagian 9 tetap berlaku) |

### 27.2 Status butir pematangan dari sisi database

| Butir | Status dari sisiku |
|---|---|
| 1. Pengerasan keamanan | Selesai tanpa perubahan skema. Indeks `refresh_tokens(user_id)` yang dipakai pencabutan per pengguna sudah ada (bagian 20). |
| 2. Smoke test ke PostgreSQL asli | **Belum teruji.** `migrate deploy`, `migrate diff` (folder migrasi → skema), dan `migrate status` ke database hidup belum pernah dijalankan karena mesin tim tidak punya PostgreSQL/Docker. Langkahnya tetap di 21 dan `docs/cara-menjalankan.md`. |
| 3. Kerapian dan bug | Selesai tanpa perubahan skema (bagian 22–24). |
| 4. Kesiapan tes HP | Selesai. Query bersih-bersih opsional ada di 25.3, 25.4, dan 26.1 (belum dijalankan ke database hidup). |

### 27.3 Bukti pengecekan (29 Des 2026)

- `git status --short` di awal sesi bersih. `git log -- apps/backend/prisma` terakhir tetap `4fc7217`.
- Prisma dipanggil dari biner lokal backend (`apps/backend/node_modules/prisma`, versi 6.19.3).
- `format --check --schema apps/backend/prisma/schema.prisma` → "All files are formatted correctly!".
- `migrate diff --from-empty --to-schema-datamodel apps/backend/prisma/schema.prisma --script` → 57 objek DDL (27.1). Skema terbaca tanpa error. Hasilnya disalin ke folder laporan (`ddl-dari-skema.sql`).
- `validate` berhenti di "Environment variable not found: DATABASE_URL" karena sesi ini tidak bisa mengisi variabel lingkungan. Itu soal lingkungan, bukan isi skema: `format` dan `migrate diff` di atas membaca skema yang sama tanpa error.
- `migrate diff --from-migrations ...` butuh shadow database, jadi gagal dengan P1001 (tidak ada server PostgreSQL). Cek drift sungguhan tetap bagian dari butir 2 yang belum teruji.

### 27.4 Catatan untuk tim: jangan pakai `npx prisma` dari root

Di sesi ini `npx prisma format` dari root repo mengunduh **Prisma 8.0.1** (bukan versi proyek) karena root tidak punya `prisma` terpasang, lalu gagal dengan "`prisma format` is a Prisma 7 command and is not available in Prisma 8". Ini mendukung aturan "Prisma dipanggil dari biner lokal yang terkunci, bukan `@latest`" (produk bagian PMT-08, T48): selalu pakai Prisma lokal backend. Yang sudah aku coba dan jalan di sesi ini: `node apps/backend/node_modules/prisma/build/index.js <perintah> --schema apps/backend/prisma/schema.prisma`. Skrip `npm --prefix apps/backend run prisma:migrate` juga memakai biner lokal. Kenaikan ke Prisma 7/8 (D1) tetap ditunda sampai smoke test butir 2 punya baseline.

### 27.5 Asumsi

40. (1.7.0) "Desain database" di langkah ini diartikan sebagai cek bahwa skema masih cocok dengan kontrak beku 1.7.0 dan catatan statusnya, bukan desain ulang, karena produk 27 melarang iterasi dan fitur baru.
41. (1.7.0) Komentar acuan kontrak di `schema.prisma` tetap 1.4.0 (sama dengan asumsi 35 dan 39), karena `prisma/` dibekukan.
