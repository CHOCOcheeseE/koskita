# Cara menjalankan KosKita di laptop

Panduan ini untuk laptop Windows. Semuanya gratis dan jalan lokal: PostgreSQL di laptop, backend NestJS di laptop, dan aplikasi dibuka lewat **Expo Go** di HP. Tidak ada layanan cloud, EAS Build, atau API key.

Semua perintah dijalankan dari **folder root repo** (folder yang berisi `package.json` dan `apps/`), di PowerShell atau Command Prompt.

## Ringkasan cepat

Kalau PostgreSQL sudah terpasang dan database sudah dibuat (langkah 1):

```powershell
npm run setup        # pasang dependensi backend dan mobile
npm run setup:env    # buat apps/backend/.env dan apps/mobile/.env
npm run db:migrate   # buat tabel di database
npm run doctor       # cek kesiapan
npm run dev:backend  # terminal 1: API di http://localhost:3000/v1
npm run dev:mobile   # terminal 2: Expo, pindai QR dengan Expo Go
```

Mau mencoba di HP sendiri dari nol? Ikuti **[7. Tes di HP sungguhan](#7-tes-di-hp-sungguhan)** dari atas ke bawah.

## Yang perlu dipasang

| Program | Versi | Sumber |
|---|---|---|
| Node.js | LTS 22 (minimal 20.19) | https://nodejs.org |
| PostgreSQL | 16 atau 17 | https://www.postgresql.org/download/windows/ (installer resmi EDB) |
| Git | terbaru | https://git-scm.com |
| Expo Go | terbaru, versi yang mendukung Expo SDK 58 | Play Store / App Store di HP |

Cek Node: `node -v`.

## 1. Pasang PostgreSQL dan buat database

1. Unduh installer PostgreSQL untuk Windows dari tautan di atas, lalu jalankan.
2. Saat instalasi:
   - Komponen: centang **PostgreSQL Server** dan **Command Line Tools** (pgAdmin opsional).
   - Isi sandi untuk user `postgres`. Catat sandinya.
   - Port biarkan **5432**.
3. Setelah selesai, PostgreSQL berjalan otomatis sebagai service Windows (`postgresql-x64-17` atau sejenisnya). Kalau mati, buka `services.msc` lalu Start service itu.
4. Buka **SQL Shell (psql)** dari Start Menu (tekan Enter untuk semua isian bawaan, lalu masukkan sandi `postgres`). Jalankan:

   ```sql
   CREATE USER koskita WITH PASSWORD 'koskita' CREATEDB;
   CREATE DATABASE koskita OWNER koskita;
   ```

   Nilai `koskita`/`koskita` cocok dengan contoh `DATABASE_URL`. Kalau memakai sandi lain, ubah juga di `apps/backend/.env` nanti. Izin `CREATEDB` dibutuhkan Prisma untuk database bayangan saat membuat migrasi baru.

   Kalau `psql` dipanggil dari terminal biasa dan tidak dikenali, pakai path lengkap, misalnya `"C:\Program Files\PostgreSQL\17\bin\psql.exe" -U postgres`.

## 2. Pasang dependensi

```powershell
npm run setup
```

Perintah ini menjalankan `npm install` di `apps/backend` (sekaligus `prisma generate`) lalu di `apps/mobile`. Pertama kali bisa beberapa menit.

Repo ini sengaja **tidak** memakai npm workspaces. Backend memakai TypeScript 5.8 dan mobile memakai TypeScript 6 (Expo SDK 58), dan masing-masing punya `package-lock.json` sendiri. Jadi jangan jalankan `npm install` di root untuk memasang paket aplikasi. Pakai `npm run setup` atau `npm --prefix apps/<app> install`.

## 3. Isi file .env dan jalankan migrasi

```powershell
npm run setup:env
```

Skrip ini menyalin `.env.example` menjadi `.env` di `apps/backend` dan `apps/mobile`, **tanpa menimpa** `.env` yang sudah ada:

- `apps/backend/.env`: `JWT_ACCESS_SECRET` langsung diisi string acak 64 karakter.
- `apps/mobile/.env`: `EXPO_PUBLIC_API_URL` diisi `http://<IP-Wi-Fi-laptop>:3000`.

Cara manual (kalau mau):

```powershell
copy apps\backend\.env.example apps\backend\.env
copy apps\mobile\.env.example apps\mobile\.env
npm run secret       # salin hasilnya ke JWT_ACCESS_SECRET di apps/backend/.env
```

Backend menolak start kalau `JWT_ACCESS_SECRET` kurang dari 32 karakter atau masih nilai contoh (mengandung "ganti").

Isi `apps/backend/.env` yang penting:

| Variabel | Arti | Contoh |
|---|---|---|
| `DATABASE_URL` | Koneksi PostgreSQL lokal | `postgresql://koskita:koskita@localhost:5432/koskita?schema=public` |
| `PORT` | Port API | `3000` |
| `JWT_ACCESS_SECRET` | Rahasia tanda tangan token, minimal 32 karakter acak | hasil `npm run secret` |
| `ACCESS_TOKEN_TTL_SECONDS`, `REFRESH_TOKEN_TTL_DAYS` | Umur token | `900`, `30` |
| `BCRYPT_ROUNDS` | Cost hash sandi (4 sampai 15) | `10` |
| `AUTH_THROTTLE_*`, `JOIN_THROTTLE_*` | Batas percobaan login/daftar dan gabung grup per IP | `10` per `60000` ms |
| `REFRESH_THROTTLE_*` | Batas `POST /v1/auth/refresh` per IP | `30` per `60000` ms |
| `BILL_THROTTLE_*` | Batas buat tagihan Patungan per pengguna | `20` per `600000` ms (10 menit) |
| `LOGIN_EMAIL_MAX_FAILURES`, `LOGIN_EMAIL_WINDOW_MS` | Batas salah sandi per email sebelum login email itu dikunci sementara | `5` dalam `900000` ms (15 menit) |
| `CORS_ORIGINS` | Origin browser yang diizinkan, pisahkan koma. Kosong = hanya Expo web lokal (`http://localhost:8081`, `http://127.0.0.1:8081`). `*` ditolak | kosong |

Semua angka batas di atas harus bilangan positif. Kalau tidak, backend menolak start dengan pesan yang menyebut nama variabelnya.

Lalu buat tabel:

```powershell
npm run db:migrate   # prisma migrate deploy
npm run db:status    # cek: "Database schema is up to date!"
```

### Sudah pernah jalan sebelumnya? (update iterasi tenggat tagihan)

Iterasi 2026-11-26 menambah tenggat opsional di tagihan Patungan (kolom `bills.due_date`, migrasi `20261126000000_bill_due_date`). Kalau database kamu dibuat dari versi sebelumnya, cukup:

```powershell
npm run setup        # kalau ada dependensi yang berubah (aman diulang)
npm run db:migrate   # terapkan migrasi baru; tagihan lama otomatis tanpa tenggat (NULL)
npm run doctor       # harus muncul "semua migrasi database sudah diterapkan"
```

Tidak ada variabel `.env` baru. Status tenggat (`dueStatus`, `daysLeft`) dihitung backend dengan kalender WIB (UTC+07:00) yang sudah tertanam di kode, jadi tidak perlu mengatur zona waktu laptop atau `TZ`. Setelah migrasi, restart backend kalau sedang jalan, lalu buka ulang Expo dengan `npm --prefix apps/mobile run start -- -c`.

Lupa migrasi? Gejalanya backend error saat membuka daftar tagihan atau Beranda (Prisma mengeluh kolom `due_date` tidak ada). Jalankan `npm run db:migrate` lalu restart backend.

### Update iterasi 2026-12-03 ("Buat lagi" tagihan)

Iterasi ini (PTG-07) hanya mengubah aplikasi mobile: tombol **↻ Buat lagi** di detail tagihan membuka form tagihan baru yang sudah terisi dari tagihan lama. Tidak ada migrasi, dependensi, variabel `.env`, atau perubahan kontrak API dan backend. Jadi cukup:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Backend yang sudah jalan tidak perlu di-restart. Cara cepat mengecek fiturnya di HP:

1. Masuk dengan akun yang membuat atau membayar sebuah tagihan, lalu buka detail tagihan itu.
2. Ketuk **↻ Buat lagi** di bawah daftar peserta. Form tagihan baru terbuka dengan pita "Disalin dari …".
3. Total, pembayar, peserta, dan cara bagi sudah terisi. Nama bulan di judul dan tenggat maju sebulan (misal "WiFi November" jadi "WiFi Desember").
4. Simpan. Tagihan lama tidak berubah.

Kalau tombolnya tidak muncul, pastikan akun yang dipakai adalah pembuat atau pembayar tagihan (anggota lain memang tidak melihat tombol ini).

### Update iterasi 2026-12-08 (pesan tagih lewat menu bagikan)

Iterasi ini (PTG-08) juga hanya mengubah aplikasi mobile: pembayar tagihan bisa membuka menu bagikan HP berisi pesan tagih yang sopan, untuk semua yang belum bayar atau untuk satu orang. Pesan dikirim lewat menu bagikan bawaan HP (WhatsApp, LINE, Telegram, dan lainnya), tanpa API baru. Tidak ada migrasi, dependensi, variabel `.env`, atau perubahan kontrak API dan backend. Jadi cukup:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Backend yang sudah jalan tidak perlu di-restart. Cara cepat mengecek fiturnya di HP:

1. Masuk dengan akun yang **membayar** sebuah tagihan yang masih punya peserta belum bayar, lalu buka detail tagihan itu.
2. Ketuk **Ingatkan yang belum bayar** di atas daftar peserta. Menu bagikan HP terbuka dengan pesan berisi judul tagihan, nama-nama yang belum bayar, nominal masing-masing, dan baris tenggat kalau tagihannya punya tenggat (misal "Jatuh tempo 25 Des 2026 (3 hari lagi).").
3. Pilih aplikasi chat, cek pesannya, lalu kirim atau batalkan. Membatalkan menu bagikan tidak mengubah apa pun.
4. Untuk satu orang: ketuk tombol kecil **Ingatkan** di baris peserta yang belum bayar. Pesannya hanya untuk orang itu.

Kalau tombolnya tidak muncul: pastikan akun yang dipakai adalah pembayar tagihan, tagihannya masih terbuka, dan masih ada peserta yang belum bayar. Kalau semua sudah lunas, tombol memang disembunyikan. Di emulator tanpa aplikasi chat, menu bagikan bisa kosong; coba di HP sungguhan lewat Expo Go.

### Update iterasi 2026-12-16 ("Pesan tagih aman", PRB-01 s.d. PRB-04)

Iterasi ini paket perbaikan, bukan fitur baru. Yang berubah: backend, mobile, kontrak API (1.3.0, tetap kompatibel), dan **satu migrasi data** `20261216000000_zero_share_settled`. Tidak ada dependensi baru, variabel `.env` baru, atau perubahan struktur tabel. Jadi:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm run db:migrate                             # terapkan migrasi data PRB-03
npm run doctor                                 # harus muncul "semua migrasi database sudah diterapkan"
npm run dev:backend                            # restart backend (Ctrl+C dulu kalau sedang jalan)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Apa yang dilakukan migrasinya (hanya `UPDATE`, tanpa ubah tabel, aman diulang):

1. Bagian tagihan bernilai **Rp0** yang masih `belum_bayar` atau `menunggu_konfirmasi` diubah jadi `lunas`.
2. Tagihan `open` yang semua bagiannya kini lunas diubah jadi `settled`.

Bagian di atas Rp0 tidak disentuh, dan tagihan yang sudah `settled` tidak dibuka ulang. Kalau mau lihat dulu berapa baris yang akan berubah, jalankan di SQL Shell (psql) yang tersambung ke database `koskita` sebelum migrasi:

```sql
SELECT count(*) FROM bill_shares WHERE amount = 0 AND status IN ('belum_bayar', 'menunggu_konfirmasi');
```

Cara cepat mengecek perbaikannya di HP:

1. **PRB-02:** di form daftar, profil, buat grup, atau tagihan baru, tempel teks yang berisi baris baru (misal dari catatan HP) ke kolom nama/judul lalu simpan. Muncul error "Tidak boleh berisi baris baru atau karakter tersembunyi" di bawah kolom, dan isi kolom tidak dihapus. Spasi biasa (termasuk spasi ganda) tetap boleh.
2. **PRB-03:** buat tagihan dengan cara bagi manual dan beri satu peserta Rp0. Bagian Rp0 langsung tampil lunas dan tidak muncul di pesan tagih atau tombol **Ingatkan**.
3. **PRB-04:** sebagai pembayar, ketuk ubah status salah satu bagian. Selama prosesnya berjalan, semua tombol **Ingatkan** nonaktif sebentar.
4. **PRB-01:** data lama yang terlanjur berisi baris baru tetap ditampilkan rapi satu baris di pesan tagih (menu bagikan), tanpa baris palsu.

Lupa migrasi? Aplikasi tetap jalan, tapi bagian Rp0 lama masih terlihat "belum bayar" sampai `npm run db:migrate` dijalankan.

### Update iterasi 2026-12-17 ("Tandai ujian", KLH-04)

Iterasi ini menambah jenis **Tugas/Ujian** di modul Kuliah. Yang berubah: backend, mobile, kontrak API (1.4.0, hanya bertambah dan tetap kompatibel), dan **satu migrasi struktur** `20261217000000_task_kind`. Tidak ada dependensi baru atau variabel `.env` baru. Jadi:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm run db:migrate                             # terapkan migrasi KLH-04
npm run doctor                                 # harus muncul "semua migrasi database sudah diterapkan"
npm run dev:backend                            # restart backend (Ctrl+C dulu kalau sedang jalan)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Apa yang dilakukan migrasinya:

1. Membuat enum `TaskKind` (`tugas`, `ujian`).
2. Menambah kolom `study_tasks.kind` NOT NULL DEFAULT `'tugas'`. Semua tugas lama otomatis jadi **tugas**, tanpa skrip data. PostgreSQL 11 ke atas menyimpan default ini di metadata, jadi tabel tidak ditulis ulang dan migrasinya cepat walau datanya banyak.

Migrasi ini berjalan satu kali (Prisma mencatatnya di `_prisma_migrations`). Kalau mau cek hasilnya di SQL Shell (psql) yang tersambung ke database `koskita`:

```sql
SELECT kind, count(*) FROM study_tasks GROUP BY kind;
```

Cara cepat mengecek fiturnya di HP:

1. Buka tab **Kuliah**, ketuk **+ Ujian** (atau tambah tugas lalu pilih jenis **Ujian**). Label kolom waktu berubah jadi "Waktu ujian".
2. Simpan ujian dengan waktu yang sudah lewat. Ujian itu **tidak** berlabel "Terlambat" (tugas biasa tetap berlabel "Terlambat" seperti sebelumnya).
3. Pakai saringan **Semua/Ujian** di daftar Kuliah. Saringan Ujian hanya menampilkan ujian.
4. Di **Beranda**, ujian yang akan datang muncul di "Tugas terdekat" dengan lencana **Ujian**, sedangkan ujian yang sudah lewat tidak ikut tampil.
5. Ubah sebuah tugas jadi ujian (atau sebaliknya) lewat form ubah. Jenisnya bisa diganti kapan saja.

Lupa migrasi? Backend error saat membuka daftar Kuliah atau Beranda (Prisma mengeluh kolom `kind` atau tipe `TaskKind` tidak ada). Jalankan `npm run db:migrate` lalu restart backend.

### Update iterasi 2026-12-22 ("Lanjut anggaran bulan lalu", DPT-07)

Iterasi ini hanya mengubah aplikasi mobile di modul Dompet dan Beranda. Kontrak API naik ke 1.4.1, tapi **yang berubah hanya teks deskripsi**: tidak ada endpoint, field, atau kode backend baru. Tidak ada migrasi, dependensi, variabel `.env`, atau skrip root baru. Jadi cukup:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Backend yang sudah jalan tidak perlu di-restart dan `npm run db:migrate` tidak perlu dijalankan (kalau tetap dijalankan, hasilnya "No pending migrations", aman).

Fitur ini baru terasa saat bulan berganti, karena memakai anggaran **bulan lalu**. Cara mengeceknya di HP tanpa menunggu 1 Januari:

1. Siapkan anggaran bulan lalu. Cara paling mudah lewat SQL Shell (psql) yang tersambung ke database `koskita`, salin anggaran bulan ini ke bulan lalu untuk akunmu:

   ```sql
   -- lihat dulu anggaran akun uji
   SELECT b.month, b.amount FROM budgets b JOIN users u ON u.id = b.user_id
   WHERE u.email = 'email-akun-uji@contoh.com' ORDER BY b.month DESC;
   -- pindahkan anggaran bulan ini milik akun itu ke bulan lalu (hanya untuk uji)
   UPDATE budgets SET month = '2026-11'
   WHERE month = '2026-12' AND user_id = (SELECT id FROM users WHERE email = 'email-akun-uji@contoh.com');
   ```

   Ganti email dan bulannya sesuai keadaanmu (bulan ini → bulan sebelumnya). Kolom `month` berformat `YYYY-MM`. Kalau bulan lalu sudah punya anggaran, `UPDATE` ditolak karena kunci unik (user, bulan); kalau begitu cukup hapus baris bulan ini (`DELETE FROM budgets WHERE month = '2026-12' AND user_id = (...)`) lalu lanjut ke langkah 2. Pakai akun uji, bukan data yang penting.
2. Tarik untuk muat ulang **Beranda**. Ajakan anggaran sekarang punya dua tombol: **Pakai Rp… lagi** dan **Atur sendiri** (DPT-07c).
3. Ketuk **Pakai Rp… lagi**. Tombol menampilkan status memuat, lalu jatah harian langsung muncul tanpa perlu muat ulang.
4. Ulangi langkah 1, lalu ketuk **Atur sendiri** (atau buka **Dompet → Anggaran**). Kolom anggaran sudah terisi angka bulan lalu dengan teks petunjuk (DPT-07a), dan di atasnya ada kilas bulan lalu: "November 2026: keluar Rp… dari anggaran Rp… (sisa Rp…)", atau nada merah "! (lebih Rp…)" kalau boros (DPT-07b).
5. Akun yang bulan lalunya tidak punya anggaran tetap melihat ajakan lama "Atur anggaran" dengan kolom kosong.

Cara lain tanpa SQL: biarkan saja, lalu cek di pagi **1 Januari 2027**. Anggaran Desember tetap tersimpan, dan Beranda akan menawarkan "Pakai Rp… lagi".

Tes otomatis yang mengunci perilaku ini (tanpa database): `npm run test:mobile` (fungsi murni kilas dan isian awal, ajakan dua tombol) dan `npm run test:backend` (termasuk `test/budget-rollover.e2e-spec.ts` dengan jam tiruan 31 Des 23:55 lalu 1 Jan 00:05 WIB).

### Update iterasi 2026-12-24 ("Bulan anggaran ikut server", PRB-05 s.d. PRB-07)

Iterasi ini paket perbaikan kecil di aplikasi mobile (modul Dompet dan Beranda). Kontrak API **tetap 1.4.1**, backend tidak berubah, dan tidak ada migrasi, dependensi, variabel `.env`, atau skrip root baru. Jadi cukup:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Backend tidak perlu di-restart dan `npm run db:migrate` tidak perlu dijalankan (kalau tetap dijalankan, hasilnya "No pending migrations", aman).

Yang berubah:

1. **PRB-05**: form anggaran (D3) membuka bulan yang dikirim layar asal (Beranda atau Dompet). Kalau tidak ada, pakai bulan dari data Beranda yang sudah dimuat, baru terakhir jam HP. Bulannya dikunci saat form dibuka.
2. **PRB-06**: layar Dompet memakai bulan dari tanggal server (WIB). Selama data server belum ada atau gagal, Dompet memakai jam HP tanpa menampilkan error. Toast saat simpan ditolak (422 `MONTH_NOT_EDITABLE`) sekarang dua macam:
   - "Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya." kalau bulan server memang sudah maju dari bulan yang dicoba.
   - "Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya." untuk kasus lain (jam HP lebih cepat, bulan sama, atau server gagal dicek).
3. **PRB-07**: tombol simpan tidak bisa macet "memuat" walau ada error saat diketuk dua kali.

Cara mengecek di HP tanpa menunggu 1 Januari (pakai akun uji):

1. Buka **Dompet**, catat bulan yang tampil. Ketuk **Anggaran**: judul form harus bulan yang sama.
2. Di pengaturan HP, matikan tanggal otomatis lalu majukan tanggal HP ke **1 bulan berikutnya** (misal 2 Januari 2027). Tutup lalu buka lagi Expo Go.
3. Tarik untuk muat ulang **Dompet**. Bulan yang tampil tetap bulan server (Desember 2026), bukan bulan di jam HP.
4. Ketuk **Anggaran** dan simpan. Anggaran tersimpan untuk bulan server, tanpa toast error (sebelumnya form membuka Januari lalu ditolak).
5. Kembalikan tanggal HP ke otomatis setelah selesai.

Toast "jam HP" bisa terlihat kalau form dibuka saat backend mati (Dompet memakai jam HP yang dimajukan), lalu backend dinyalakan dan simpan ditekan. Dalam kondisi normal toast ini jarang muncul.

Tes otomatis yang mengunci perilaku ini (tanpa database): `npm run test:mobile` (termasuk `apps/mobile/test/qa-budget-month.test.ts`).

### Update iterasi 2026-12-25 ("Jatah minggu ini", DPT-08)

Iterasi ini menambah baris **Minggu ini** di blok anggaran Dompet dan kartu anggaran Beranda. Yang berubah: backend (hitungan baru `BudgetStatus.week`), mobile, dan kontrak API 1.5.0 (hanya bertambah, tetap kompatibel). **Tidak ada migrasi**, dependensi, variabel `.env`, atau skrip root baru. Jatah minggu dihitung saat request dari anggaran dan transaksi yang sudah ada, jadi tidak ada yang disimpan di database. Langkahnya:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm run dev:backend                            # restart backend (Ctrl+C dulu kalau sedang jalan)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Backend **wajib** di-restart, karena field `week` dihitung oleh backend. `npm run db:migrate` tidak perlu (kalau tetap dijalankan hasilnya "No pending migrations", aman).

Aturan singkatnya (lengkapnya di `docs/01-produk.md` bagian 19):

- Minggu = **Senin s.d. Minggu, kalender WIB**, dipotong di batas bulan (misal 28–31 Des, lalu 1–3 Jan). Kalender WIB sudah tertanam di kode, jadi tidak perlu mengatur zona waktu laptop.
- Jatah minggu dikunci di awal minggu: `sisa anggaran sebelum minggu ini × hari di minggu ini ÷ sisa hari bulan`. Belanja minggu ini mengurangi **sisa**, bukan jatahnya.
- Hanya untuk **bulan berjalan** yang punya anggaran. Bulan lampau atau bulan tanpa anggaran: barisnya disembunyikan.

Cara cepat mengecek di HP (pakai akun uji):

1. Pastikan bulan ini punya anggaran (**Dompet → Anggaran**, misal Rp1.500.000).
2. Buka **Dompet**. Di bawah jatah harian muncul **"Minggu ini (21–27 Des)"** dengan baris di bawahnya **"sisa Rp… dari Rp… · 3 hari lagi"** (di hari Minggu: "tinggal hari ini"). Rentang tanggalnya mengikuti minggu yang sedang berjalan.
3. Catat pengeluaran bertanggal hari ini. Angka **sisa** turun, tapi angka **dari Rp…** (jatah minggu) tetap.
4. Catat pengeluaran bertanggal **sebelum Senin minggu ini** (masih di bulan ini). Kali ini jatah minggunya ikut turun.
5. Kalau belanja minggu ini melewati jatah, baris keduanya berubah jadi **"! Lewat jatah minggu ini Rp…"** dengan warna label terlampaui, bukan angka negatif. Kalau anggaran bulan sudah habis sebelum minggu ini, tampil "Jatah minggu ini Rp0".
6. Buka **Beranda**. Di kartu anggaran ada baris ringkas **"Minggu ini sisa Rp…"** (atau "! Lewat jatah minggu ini Rp…"). Ketuk kartu tetap membuka Dompet.
7. Buka bulan lalu di Dompet: baris "Minggu ini" tidak tampil (memang disengaja).

Mau melihat angka mentahnya? Setelah masuk, buka `GET http://localhost:3000/v1/home/today` dengan token (misal lewat Thunder Client/Postman). Di `budget.week` ada `weekStart`, `weekEnd`, `weekAllowance`, `spentThisWeek`, `remainingThisWeek`, `overWeekAmount`, dan `daysLeftInWeek`.

Tes otomatis yang mengunci perilaku ini (tanpa database): `npm run test:backend` (`src/wallet/domain/weekly-allowance.spec.ts`, `qa-weekly-allowance.spec.ts`, `test/weekly-allowance.e2e-spec.ts`, `test/qa-weekly-allowance.e2e-spec.ts`, termasuk pergantian Minggu 23.59 ke Senin 00.00 WIB) dan `npm run test:mobile` (`week-allowance.test.ts`, `qa-week-allowance.test.ts`).

### Update iterasi 2026-12-27 (pematangan paket 1: pengerasan keamanan, PMT-01 s.d. PMT-06)

Iterasi ini bukan fitur baru. Yang berubah: backend (deteksi pemakaian ulang refresh token, batas laju baru, kunci login per email, CORS default lokal, header keamanan `helmet`), mobile (penanganan 429 dan sesi habis), dan kontrak API 1.6.0 (hanya menambah respons 429, tetap kompatibel). **Tidak ada migrasi.** Ada **satu dependensi backend baru** (`helmet`, gratis) dan **variabel `.env` baru yang opsional**. Langkahnya:

```powershell
git pull                                       # ambil kode terbaru (dilakukan sendiri)
npm run setup                                  # wajib: memasang helmet di backend
npm run doctor                                 # cek kesiapan (migrasi tetap "sudah diterapkan")
npm run dev:backend                            # restart backend (Ctrl+C dulu kalau sedang jalan)
npm --prefix apps/mobile run start -- -c       # buka ulang Expo dengan cache bersih
```

Lupa `npm run setup`? Backend gagal start dengan `Cannot find module 'helmet'`.

**Variabel `.env` baru** (`REFRESH_THROTTLE_*`, `BILL_THROTTLE_*`, `LOGIN_EMAIL_*`, lihat tabel di langkah 3) semuanya punya nilai bawaan di kode, jadi `apps/backend/.env` yang lama **tetap jalan tanpa diubah**. `npm run setup:env` tidak menimpa `.env` yang sudah ada; kalau mau mengatur angkanya, salin barisnya dari `apps/backend/.env.example`.

**CORS sekarang default lokal.** Dulu `CORS_ORIGINS` kosong berarti semua origin boleh. Sekarang kosong berarti hanya `http://localhost:8081` dan `http://127.0.0.1:8081` (Expo web di laptop). Ini tidak memengaruhi Expo Go di HP, emulator, `curl`, Postman, atau Thunder Client, karena CORS hanya berlaku di browser. Kalau kamu membuka aplikasi lewat Expo web di port lain (misal Metro pindah ke `8082` karena `8081` terpakai) atau dari IP laptop di browser, tambahkan origin itu, misalnya:

```
CORS_ORIGINS=http://localhost:8082,http://192.168.1.10:8081
```

Tulis origin satu per satu dipisah koma (tanpa garis miring di akhir), lalu restart backend. Tanda `*` ditolak: backend berhenti dengan pesan "CORS_ORIGINS tidak boleh berisi *; tulis origin satu per satu, pisahkan koma".

Cara cepat mengecek di laptop/HP (pakai akun uji):

1. **Header keamanan (PMT-05):** buka http://localhost:3000/v1/health di browser, lalu lihat tab Network di DevTools. Respons punya header seperti `X-Content-Type-Options: nosniff` dan `Strict-Transport-Security`, dan tidak ada `X-Powered-By`.
2. **Kunci login per email (PMT-03):** di Expo Go, masuk dengan email akun uji dan sandi salah **5 kali**. Percobaan ke-6 ditolak dengan pesan terlalu banyak percobaan, **walau sandinya benar**. Tunggu 15 menit (atau restart backend, karena hitungannya disimpan di memori backend), lalu masuk normal. Email yang tidak terdaftar diperlakukan sama.
3. **Batas buat tagihan (PMT-06):** buat tagihan Patungan lebih dari 20 kali dalam 10 menit. Tagihan ke-21 ditolak dengan pesan terlalu banyak percobaan, dan isi form tidak hilang.
4. **Sesi tetap saat dibatasi (PMT-02):** kalau refresh token kena 429 (jarang terjadi dalam pemakaian biasa), aplikasi tidak mengeluarkanmu ke layar masuk.
5. **Reuse refresh token (PMT-01):** tidak bisa dicek lewat HP biasa. Ini dikunci tes otomatis: memakai refresh token lama yang sudah ditukar mencabut **semua** sesi pengguna itu, jadi semua HP yang masuk dengan akun itu harus masuk lagi.

Catatan: hitungan batas laju dan kunci per email disimpan di memori backend. Restart backend = semua hitungan kembali nol. Ini disengaja untuk jalan lokal satu proses.

Tes otomatis yang mengunci perilaku ini (tanpa database): `npm run test:backend` (termasuk `test/qa-pmt-security.e2e-spec.ts`) dan `npm run test:mobile`.

### Update iterasi 2026-12-27 #2 (pematangan paket 2: smoke test ke PostgreSQL asli, PMT-07 s.d. PMT-10)

Bukan fitur baru. Aplikasi, kontrak API (tetap 1.6.0), dan migrasi **tidak berubah**, jadi backend dan Expo yang sudah jalan tidak perlu diapa-apakan. Yang baru hanya tes: `npm run test:db` menjalankan alur inti (daftar/masuk, Dompet, Patungan, Kuliah, akses antar pengguna) lewat HTTP ke **PostgreSQL sungguhan**, bukan ke database tiruan di memori. Caranya ada di [langkah 6](#6-smoke-test-ke-postgresql-asli-opsional).

```powershell
git pull                 # ambil kode terbaru (dilakukan sendiri)
npm run doctor           # tetap hijau, tidak ada migrasi baru
```

`npm test` / `npm run test:backend` tetap **tidak butuh** PostgreSQL dan tidak pernah menjalankan smoke test ini.

### Update iterasi 2026-12-27 #2 lanjutan (pematangan paket 3b: rapikan temuan rendah dan nit, PMT-11 s.d. PMT-16)

Bukan fitur baru. Kontrak API tetap 1.6.0, tidak ada migrasi dan tidak ada dependensi baru yang perlu dipasang manual, jadi cukup:

```powershell
git pull                 # ambil kode terbaru (dilakukan sendiri)
npm run setup            # pasang ulang dependensi (ESLint backend ikut terpasang)
npm run lint             # typecheck + ESLint backend dan mobile
npm test                 # tes backend lalu mobile, tanpa database
```

Yang berubah untuk perintah di laptop:

- **`npm run lint` sekarang ikut mengecek backend dengan ESLint** (PMT-14). Mau cek satu aplikasi saja: `npm run lint:backend` atau `npm run lint:mobile`.
- **`npm test` backend lebih cepat** (PMT-15): tes unit jalan paralel (setengah jumlah core CPU), tes e2e tetap berurutan supaya stabil. `npm run test:backend` memakai pengaturan ini apa adanya.
- **Smoke test `npm run test:db` makin aman** (PMT-13): sandi di URL koneksi selalu disamarkan di pesan error (termasuk sandi yang ter-encode seperti `%40`), dan setelah tersambung tes mengecek lagi nama database lewat `current_database()`. Kalau ternyata bukan database berakhiran `_test`, tes berhenti sebelum mengosongkan tabel. Cara menjalankannya tetap sama (langkah 6).

Yang bisa dirasakan di HP:

- Salah ketik sandi tetap dihitung untuk kunci 5 kali per email, tapi gangguan server (misal backend sempat error) **tidak lagi** ikut menghabiskan jatah percobaan (PMT-11).
- Kalau sesi berakhir, layar Masuk dan bilah "Sesi berakhir" muncul **sekali saja**, walau beberapa permintaan gagal bersamaan (PMT-12).

### Update iterasi 2026-12-27 #3 (pematangan: sesi dan teks aman, PMT-17 s.d. PMT-22)

Bukan fitur baru. Kontrak API naik ke **1.7.0**, tapi bentuk request dan respons tidak berubah (hanya pola validasi nama/judul). **Tidak ada migrasi** dan tidak ada dependensi baru (lockfile backend hanya menaikkan satu paket alat dev lewat `npm audit fix`). Cukup:

```powershell
git pull                 # ambil kode terbaru (dilakukan sendiri)
npm run setup            # sinkronkan dependensi dengan lockfile terbaru
npm run doctor           # tetap hijau, tidak ada migrasi baru
npm run lint             # typecheck + ESLint backend dan mobile
npm test                 # tes backend lalu mobile, tanpa database
```

Backend yang sedang jalan perlu di-restart (Ctrl+C lalu `npm run dev:backend`), dan Expo dibuka ulang dengan cache bersih: `npm --prefix apps/mobile run start -- -c`. Backend dan aplikasi di HP harus versi yang sama, karena keduanya sama-sama memakai daftar karakter terlarang yang baru.

Yang berubah untuk perintah di laptop (PMT-21):

- Skrip baru `npm run test:backend:unit -- <pola>` dan `npm run test:backend:e2e -- <pola>` untuk menyaring tes backend dengan benar. Penjelasan lengkap, termasuk kenapa `npm test -- <pola>` menyesatkan, ada di [Menyaring tes](#menyaring-tes).
- `npm run test:backend` tidak meneruskan flag tambahan ke npm, dan kode keluarnya tetap bukan nol kalau unit atau e2e gagal.

Yang bisa dirasakan di HP:

- Baru masuk lagi setelah "Sesi berakhir", lalu ada balasan lama dari sesi sebelumnya yang telat datang (sinyal lambat): kamu **tetap masuk**, tidak ditendang ke layar Masuk lagi (PMT-17).
- Saat sesi memang berakhir, pesan yang muncul tetap "Sesi berakhir", bukan pesan error umum, walau penyimpanan HP sedang bermasalah (PMT-18).
- Nama, nama grup, atau judul tagihan yang ditempel dan membawa karakter tak terlihat (misal spasi lebar-nol) sekarang ditolak dengan pesan yang sama seperti sebelumnya: "Tidak boleh berisi baris baru atau karakter tersembunyi". Emoji gabungan seperti 👨‍👩‍👧 tetap boleh (PMT-20). Data lama tidak diubah dan tetap tampil rapi.
- Backend tidak lagi bisa mati mendadak karena satu proses hash login yang gagal (PMT-19).

### Update iterasi 2026-12-28 #4 (pematangan: sesi tuntas dan tanggal server, PMT-23 s.d. PMT-29)

Bukan fitur baru. Semua perubahan ada di `apps/mobile`. Kontrak API tetap **1.7.0**, backend dan `apps/backend/prisma` tidak berubah, **tidak ada migrasi**, tidak ada variabel `.env` baru, dan tidak ada dependensi baru (lockfile tidak berubah). Cukup:

```powershell
git pull                 # ambil kode terbaru (dilakukan sendiri)
npm run lint             # typecheck + ESLint backend dan mobile
npm test                 # tes backend lalu mobile, tanpa database
```

`npm run setup` dan `npm run db:migrate` tidak perlu diulang. Backend yang sedang jalan juga tidak perlu di-restart. Cukup buka ulang Expo dengan cache bersih: `npm --prefix apps/mobile run start -- -c`, lalu muat ulang aplikasi di Expo Go.

Yang bisa dirasakan di HP:

- Menekan **Keluar** saat aplikasi sedang memperbarui sesi (misal sinyal lambat) tidak lagi bisa membuat kamu masuk lagi diam-diam. Sesi tetap keluar (PMT-23).
- Beranda, Dompet, form transaksi, dan layar anggaran memakai **tanggal dari server**, jadi tetap benar walau jam HP salah. Kalau server sedang tidak bisa dihubungi, layar memakai jam HP, bukan tanggal lama yang tersimpan (PMT-26).
- Dua toast "angka belum tersimpan" (respons 422) tampil sedikit lebih lama, 6 detik, supaya sempat dibaca. Toast lain tetap 3 detik.

Cara cepat mencoba skenario jam HP salah: matikan "Tanggal dan waktu otomatis" di pengaturan HP, mundurkan tanggalnya satu bulan, lalu buka Dompet. Bulan yang tampil tetap bulan berjalan (dari server). Kembalikan pengaturan otomatis setelah selesai.

### Update iterasi 2026-12-28 #5 (pematangan: siap tes di HP, PMT-30 s.d. PMT-34)

Bukan fitur baru. Satu-satunya perubahan kode ada di layar Anggaran mobile (PMT-33). Kontrak tetap **1.7.0**, backend dan `apps/backend/prisma` tidak berubah, tidak ada migrasi, variabel `.env`, skrip root, atau dependensi baru. Cukup:

```powershell
npm run lint
npm test
npm --prefix apps/mobile run start -- -c   # buka ulang Expo dengan cache bersih
```

Yang bisa dirasakan di HP: layar **Anggaran** (dibuka dari Dompet) sekarang ikut tanggal server seperti Beranda, Dompet, dan Ringkasan, walau jam HP salah. Panduan lengkap mencoba di HP ada di [langkah 7](#7-tes-di-hp-sungguhan).

### Update iterasi 2026-12-29 #6 (pematangan: tutup butir 4, PMT-35 s.d. PMT-38)

Tidak ada perubahan kode produk, kontrak (tetap **1.7.0**), migrasi, variabel `.env`, skrip root, atau dependensi. Yang baru hanya dokumen: daftar cek manual [docs/qa/cek-manual-hp.md](qa/cek-manual-hp.md) (dipakai di langkah 7.7) dan satu saran HP Android di langkah 7.1. Kalau sudah pernah jalan, cukup `npm test` lalu ikuti [langkah 7](#7-tes-di-hp-sungguhan).

## 4. Jalankan backend

```powershell
npm run dev:backend
```

Tunggu sampai muncul `KosKita API jalan di http://localhost:3000/v1`. Cek di browser: http://localhost:3000/v1/health.

Backend mendengarkan di `0.0.0.0`, jadi bisa dibuka dari HP di Wi-Fi yang sama.

Mode build (tanpa pantau perubahan): `npm run build` lalu `npm run start:backend`.

CORS hanya berlaku untuk browser. Expo Go di HP tidak butuh pengaturan CORS. Kalau membuka Expo web di port selain `8081` atau dari IP laptop di browser, tambahkan origin itu ke `CORS_ORIGINS` di `apps/backend/.env` (lihat bagian update iterasi 2026-12-27).

## 5. Buka aplikasi di HP dengan Expo Go

1. Pastikan **HP dan laptop tersambung ke Wi-Fi yang sama**.
2. Pastikan `EXPO_PUBLIC_API_URL` di `apps/mobile/.env` berisi IP laptop, **bukan** `localhost` (di HP, `localhost` berarti HP itu sendiri). Lihat IP laptop dengan `npm run doctor` atau `ipconfig` (bagian "Wireless LAN adapter Wi-Fi", baris IPv4 Address). Contoh: `EXPO_PUBLIC_API_URL=http://192.168.1.10:3000`.
3. Cek dari browser HP bahwa http://IP-laptop:3000/v1/health bisa dibuka. Kalau tidak bisa, lihat bagian Masalah umum (firewall).
4. Di terminal kedua:

   ```powershell
   npm run dev:mobile
   ```

5. Pindai QR yang muncul:
   - Android: buka Expo Go lalu pilih "Scan QR code".
   - iPhone: pakai aplikasi Kamera, lalu ketuk tautan Expo Go.
6. Setelah mengubah `.env` mobile, hentikan Expo (Ctrl+C) lalu jalankan `npm --prefix apps/mobile run start -- -c` supaya cache dibersihkan dan nilai baru terbaca.

Opsi lain:
- Emulator Android: `EXPO_PUBLIC_API_URL=http://10.0.2.2:3000`, lalu tekan `a` di terminal Expo.
- Web (cek cepat di laptop): tekan `w`, dan `EXPO_PUBLIC_API_URL=http://localhost:3000` cukup.
- Jaringan kampus/kos yang memblokir koneksi antar perangkat: aktifkan hotspot dari HP, sambungkan laptop ke hotspot itu, jalankan `npm run doctor` untuk IP barunya, ubah `.env` mobile, lalu ulangi langkah 4.

`npm run dev` menjalankan backend dan Expo sekaligus di satu terminal. Outputnya bercampur, jadi dua terminal terpisah biasanya lebih nyaman.

## 6. Smoke test ke PostgreSQL asli (opsional)

Tes harian (`npm test`) memakai database tiruan di memori supaya cepat dan tidak butuh PostgreSQL. Smoke test ini melengkapinya: alur inti dijalankan ke PostgreSQL sungguhan, jadi query Prisma ikut teruji. Sebelum mulai, migrasi diterapkan dan skema dicek cocok dengan `schema.prisma` (cek drift otomatis).

> **Penting: tes ini MENGOSONGKAN semua tabel di database `koskita_test`** di awal setiap berkas tes. Jangan simpan data apa pun di sana. Database `koskita` (yang dipakai aplikasi di HP) **tidak pernah disentuh**: skrip menolak jalan kalau nama databasenya tidak berakhiran `_test` atau sama dengan `DATABASE_URL`, dan penolakan itu terjadi sebelum ada satu query pun.

Pilih salah satu jalur.

### Jalur A: PostgreSQL Windows (yang dipasang di langkah 1), disarankan

1. Buat database tes, cukup sekali. Buka **SQL Shell (psql)**, masuk sebagai `postgres`, lalu:

   ```sql
   CREATE DATABASE koskita_test OWNER koskita;
   ```

   Kalau database ini belum ada, tes berhenti dengan pesan `Database koskita_test belum ada. Buat dulu dengan SQL di docs/cara-menjalankan.md.`, jadi baris di atas memang perlu dijalankan dulu.

2. Tambahkan satu baris ini ke `apps/backend/.env` (sudah ada contohnya di `apps/backend/.env.example`):

   ```
   DATABASE_URL_TEST="postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public"
   ```

   Kalau sandi user `koskita` bukan `koskita`, sesuaikan seperti di `DATABASE_URL`.

3. Jalankan:

   ```powershell
   npm run test:db
   ```

### Jalur B: Docker Desktop (kalau terpasang)

```powershell
npm run db:test:up     # PostgreSQL 17 sekali pakai di port 5434, database koskita_test
npm run test:db
npm run db:test:down   # matikan dan hapus database tes
```

Jalur ini cocok kalau database `koskita`-mu sendiri sudah jalan di Docker (`DATABASE_URL` memakai port `5433`, lihat bagian Docker di bawah).

`db:test:up` memakai project compose terpisah (`koskita-test`) dengan volume sendiri dan port **5434**, jadi container dan volume database `koskita` (port `5433`) tidak tersentuh dan boleh tetap menyala. Setelah siap, skrip mencetak baris yang perlu dipakai:

```
DATABASE_URL_TEST="postgresql://koskita:koskita@localhost:5434/koskita_test?schema=public"
```

Taruh di `apps/backend/.env` (ganti baris Jalur A kalau ada), atau set sementara di terminal yang sama:

```powershell
$env:DATABASE_URL_TEST="postgresql://koskita:koskita@localhost:5434/koskita_test?schema=public"
npm run test:db
```

Nilai dari terminal selalu menang atas `.env`. Kalau Docker tidak ada atau Docker Desktop belum dibuka, `db:test:up` hanya mencetak pesan singkat (buka Docker Desktop, atau pakai Jalur A) lalu berhenti, tanpa error panjang.

### Kalau lolos

Keluarannya kira-kira seperti ini (jumlah tes bisa bertambah):

```
PASS test/db/health-auth.db-spec.ts
PASS test/db/wallet.db-spec.ts
PASS test/db/split-bill.db-spec.ts
PASS test/db/bill-throttle.db-spec.ts
PASS test/db/study.db-spec.ts
PASS test/db/access.db-spec.ts
PASS test/db/qa-nul-text.db-spec.ts

Test Suites: 7 passed, 7 total
Tests:       .. passed, .. total
```

Target waktunya di bawah 2 menit.

### Pesan penolakan (pengaman database)

Kalau `DATABASE_URL_TEST` tidak aman, tes berhenti **sebelum** migrasi atau query apa pun, dengan salah satu pesan ini:

| Pesan | Artinya dan solusinya |
|---|---|
| `Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md` | Baris `DATABASE_URL_TEST` belum ada. Ikuti langkah 2 Jalur A. |
| `DATABASE_URL_TEST bukan URL PostgreSQL yang valid` | Salah ketik. Harus diawali `postgresql://`. |
| `Parameter <nama> tidak diizinkan di DATABASE_URL_TEST` | Ada parameter setelah `?` selain `schema`, `connection_limit`, `connect_timeout`, `pool_timeout`, `sslmode`. Hapus parameternya. |
| `DATABASE_URL_TEST harus memakai schema=public` | Ganti `schema=...` menjadi `schema=public`. |
| `Nama database di DATABASE_URL_TEST harus berakhiran _test (sekarang: <nama>)` | Kamu menunjuk database biasa (misal `koskita`). Pakai `koskita_test`. |
| `DATABASE_URL_TEST menunjuk database yang sama dengan DATABASE_URL. Tes ini mengosongkan tabel, pakai database terpisah` | Isi `DATABASE_URL_TEST` dan `DATABASE_URL` mengarah ke database yang sama. Pakai database tes terpisah. |

Pesan lain yang mungkin muncul:

| Pesan | Solusi |
|---|---|
| `PostgreSQL tidak bisa dihubungi di localhost:5432` (atau `:5434`) | Jalur A: nyalakan service PostgreSQL di `services.msc`. Jalur B: jalankan `npm run db:test:up` dulu. |
| `Database koskita_test belum ada` | Jalankan `CREATE DATABASE` di langkah 1 Jalur A. |
| `User atau sandi PostgreSQL ditolak` | Samakan user/sandi di `DATABASE_URL_TEST` dengan langkah 1. |
| `Skema dan migrasi tidak cocok, lihat docs/04-database.md` | Ada perubahan `schema.prisma` tanpa migrasi. Laporkan ke tim database (Fitri). |
| `Paket prisma lokal tidak ditemukan` | Jalankan `npm run setup` dulu. |

Status: skrip dan langkah ini siap. Kalau di laptop tim belum ada PostgreSQL maupun Docker, hasilnya ditulis "belum teruji" di laporan dan menunggu dijalankan Lead PM lewat Jalur A.

## 7. Tes di HP sungguhan

Bagian ini bisa diikuti dari atas ke bawah dalam sekali duduk (±20 menit untuk persiapan, lalu ±45 menit sesi tes). Isinya merujuk ke langkah 1–5 di atas, jadi tidak perlu membaca catatan update per iterasi. Semuanya gratis dan lokal: tanpa layanan cloud, tanpa API key, tanpa EAS Build, tanpa tunnel.

Tanda di tiap langkah:
- **(dicoba di laptop build)**: sudah dijalankan tim di laptop build dan hasilnya sesuai.
- **(dicoba Lead PM)**: butuh HP sungguhan atau jaringan rumah/kos, jadi belum bisa diklaim teruji oleh tim.

### 7.1 Siapkan HP (dicoba Lead PM)

> **Saran: kalau ada HP Android, pakai itu dulu.** Expo Go untuk SDK 58 bisa dipasang gratis dari halaman resmi https://expo.dev/go, walau Play Store sudah pindah ke SDK lain. Di iPhone, kalau App Store belum (atau sudah tidak) menyediakan Expo Go untuk SDK 58, tidak ada jalan gratis, jadi tes di iPhone ditunda dan dicatat di laporan tes.

1. Pasang **Expo Go** dari Play Store (Android) atau App Store (iPhone). Kalau sudah terpasang, perbarui dulu ke versi terbaru.
2. Cek versi SDK yang didukung: buka Expo Go, masuk ke **Settings** (ikon roda gigi/profil di layar utama Expo Go), lalu cari baris **SDK** / **Supported SDK** di bagian info aplikasi. KosKita memakai **Expo SDK 58** (`expo ~58.0.26`). Angkanya harus 58.
3. Kalau angkanya **bukan 58** (Expo Go di toko sudah pindah ke SDK lain), gejalanya saat memindai QR muncul pesan seperti *"Project is incompatible with this version of Expo Go"* yang menyebut versi SDK proyek dan versi Expo Go. Yang bisa dilakukan, tanpa EAS Build:
   - **Android:** pasang Expo Go untuk SDK 58 secara manual dari halaman resmi https://expo.dev/go (pilih SDK 58, unduh APK, izinkan "pasang dari sumber ini" sekali). Gratis. Jangan unduh APK Expo Go dari situs lain.
   - **iPhone:** App Store tidak bisa memasang versi lama. Pakai HP Android kalau ada, atau cek cepat lewat Expo web di laptop (langkah 5, opsi web). Catat di laporan tes bahwa Expo Go iPhone tidak cocok, supaya tim mobile menjadwalkan naik SDK setelah fase pematangan.
4. iPhone saja: saat pertama membuka proyek, iOS menanyakan izin **Jaringan Lokal** untuk Expo Go. Pilih **Izinkan**. Kalau terlanjur ditolak: **Pengaturan → Privasi & Keamanan → Jaringan Lokal → Expo Go → nyalakan**.

### 7.2 Siapkan laptop (dicoba di laptop build, kecuali PostgreSQL)

Ikuti langkah 1–3 kalau belum pernah:

```powershell
npm run setup        # langkah 2
npm run setup:env    # langkah 3, membuat .env backend dan mobile
npm run db:migrate   # langkah 3, butuh PostgreSQL dari langkah 1
npm run doctor
```

Ulangi `npm run doctor` sampai **tidak ada baris `GAGAL`** dan baris terakhir berbunyi `Semua siap.` Baris `INFO` boleh ada, tapi baca isinya:

- `IP di EXPO_PUBLIC_API_URL (...) tidak cocok dengan IP laptop sekarang`: ganti IP di `apps/mobile/.env` dengan IP yang ditampilkan doctor di baris `Wi-Fi: http://...:3000`. Contoh: `EXPO_PUBLIC_API_URL=http://192.168.1.13:3000`.
- `GAGAL PostgreSQL tidak menjawab di localhost:<port>`: service PostgreSQL mati, atau `DATABASE_URL` menunjuk port yang salah (5432 untuk PostgreSQL Windows, 5433 untuk PostgreSQL Docker). Nyalakan service di `services.msc` atau samakan port-nya.

Jangan bagikan isi `apps/backend/.env` (terutama `JWT_ACCESS_SECRET`) ke siapa pun, termasuk saat melapor hasil tes. Untuk laporan cukup tempel keluaran `npm run doctor`, yang tidak mencetak rahasia.

### 7.3 Satu jaringan (dicoba Lead PM)

- HP dan laptop harus di **Wi-Fi yang sama** (nama Wi-Fi sama persis, bukan Wi-Fi tamu atau band lain yang terpisah).
- Kalau Wi-Fi kos/kampus memblokir koneksi antar perangkat (gejala: semua langkah benar tapi HP tetap tidak bisa membuka alamat laptop), pakai **hotspot dari HP**: nyalakan hotspot, sambungkan laptop ke hotspot itu, jalankan `npm run doctor` untuk melihat IP baru, ubah `EXPO_PUBLIC_API_URL`, lalu buka ulang Expo dengan `-c` (langkah 7.5). Kuota yang terpakai kecil karena data hanya lewat HP ↔ laptop.
- Hindari Wi-Fi publik (kafe, kampus) untuk sesi tes. Firewall di 7.4 sengaja hanya dibuka untuk jaringan **Private**, jadi di Wi-Fi publik HP memang tidak akan bisa tersambung.

### 7.4 Firewall Windows: buka port 3000 dan 8081 untuk jaringan Private saja (dicoba Lead PM)

**Jangan matikan Windows Firewall.** Cukup buka dua port, hanya untuk profil **Private**:

| Port | Untuk |
|---|---|
| `3000` | API backend KosKita |
| `8081` | Metro (Expo), tempat Expo Go mengambil kode aplikasi |

1. Pastikan Wi-Fi kos (atau hotspot HP-mu) diatur **Private**. Hanya lakukan ini untuk jaringan yang kamu percaya (Wi-Fi kos sendiri atau hotspot HP sendiri), bukan Wi-Fi kafe/kampus.
   - Lewat Settings: **Settings → Network & internet → Wi-Fi → (nama Wi-Fi) → Network profile type → Private network**.
   - Atau cek lewat PowerShell biasa: `Get-NetConnectionProfile` lalu lihat kolom `NetworkCategory` harus `Private`.
2. Buka **PowerShell sebagai Administrator** (klik kanan Start → Terminal (Admin)), lalu salin:

   ```powershell
   New-NetFirewallRule -DisplayName "KosKita API 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow -Profile Private
   New-NetFirewallRule -DisplayName "KosKita Metro 8081" -Direction Inbound -Protocol TCP -LocalPort 8081 -Action Allow -Profile Private
   ```

3. Cek aturannya sudah ada dan profilnya `Private`:

   ```powershell
   Get-NetFirewallRule -DisplayName "KosKita*" | Format-Table DisplayName, Enabled, Profile, Direction, Action
   ```

4. Kalau saat pertama menjalankan backend atau Expo muncul dialog Windows Security "Allow Node.js...", centang **Private networks** saja, jangan centang Public.

Menghapus aturannya lagi (PowerShell Administrator), misalnya setelah sesi tes:

```powershell
Remove-NetFirewallRule -DisplayName "KosKita API 3000"
Remove-NetFirewallRule -DisplayName "KosKita Metro 8081"
```

### 7.5 Jalankan backend dan Expo (backend dan Expo dicoba di laptop build; HP dicoba Lead PM)

1. **Terminal 1:**

   ```powershell
   npm run dev:backend
   ```

   Tunggu sampai muncul `KosKita API jalan di http://localhost:3000/v1`.

2. **Terminal 2:**

   ```powershell
   npm run dev:mobile
   ```

   Kalau barusan mengubah `apps/mobile/.env` (IP baru), pakai versi cache bersih: `npm --prefix apps/mobile run start -- -c`. Tunggu sampai QR muncul bersama alamat `exp://<IP-laptop>:8081`. IP di alamat itu harus sama dengan IP di `EXPO_PUBLIC_API_URL`.

3. **Di browser HP**, buka `http://<IP-laptop>:3000/v1/health`.
   - Muncul `{"status":"ok"}`: jaringan, firewall, dan database beres. Lanjut.
   - Muncul `DATABASE_UNAVAILABLE` (503): HP **sudah** tersambung ke laptop, tapi PostgreSQL mati. Nyalakan service PostgreSQL, lalu muat ulang.
   - Halaman berputar lama lalu gagal: jaringan atau firewall. Lihat tabel 7.8.

4. **Pindai QR:**
   - Android: buka Expo Go → **Scan QR code**.
   - iPhone: buka aplikasi **Kamera**, arahkan ke QR, ketuk tautan Expo Go yang muncul.

   Pertama kali, Expo Go mengunduh kode aplikasi (bisa 30–90 detik). Setelah itu layar **Masuk** KosKita muncul.

### 7.6 Buat dua akun uji (dicoba Lead PM)

Beberapa butir cek Patungan butuh dua akun (satu membuat grup, satu bergabung). Buat lewat layar **Daftar** di aplikasi, jangan memakai email atau sandi asli:

| Akun | Email | Sandi |
|---|---|---|
| Akun 1 | `uji1@koskita.local` | bebas, minimal sesuai aturan di layar Daftar, **bukan** sandi yang kamu pakai di tempat lain |
| Akun 2 | `uji2@koskita.local` | sama seperti di atas |

Tidak ada seed atau data contoh. Semua data tersimpan di database `koskita` di laptopmu sendiri. Untuk berganti akun, pakai **Keluar** di layar Profil lalu masuk dengan akun lain (atau pakai HP kedua kalau ada).

### 7.7 Sesi tes

Ikuti daftar cek manual di **`docs/qa/cek-manual-hp.md`** (disusun tim QA). Urutan sesi, peta layar, dan teks persis yang diharapkan di tiap layar ada di `docs/03-desain.md` bagian 24.

Beberapa butir sengaja mengganggu aplikasi: mematikan Wi-Fi di tengah simpan, aplikasi ke latar belakang, mengubah tanggal/jam HP, dan salah sandi berkali-kali (kunci masuk 15 menit per email, PMT-03). Kalau terkunci saat uji, tunggu 15 menit atau hentikan lalu jalankan ulang backend di terminal 1.

### 7.8 Masalah umum saat tes di HP

| Gejala | Penyebab | Solusi |
|---|---|---|
| Expo Go: **"timed out"** / berputar lama setelah memindai QR | HP tidak mendapat balasan dari laptop: beda jaringan, port 8081 terblokir firewall, atau profil Wi-Fi masih Public | Cek 7.3 dan 7.4. Pastikan IP di alamat `exp://` sama dengan IP laptop di `npm run doctor`. |
| Expo Go: **"could not connect"** / "connection refused" | Laptop terjangkau, tapi Expo belum jalan atau port berubah (misal Expo pindah ke 8082 karena 8081 terpakai) | Pastikan terminal 2 masih jalan dan QR baru yang dipindai. Kalau Expo memakai port selain 8081, tutup program yang memakai 8081 lalu jalankan ulang, atau buka aturan firewall untuk port itu juga. |
| iPhone tidak pernah tersambung walau Android bisa | Izin **Jaringan Lokal** untuk Expo Go mati | **Pengaturan → Privasi & Keamanan → Jaringan Lokal → Expo Go → nyalakan**, lalu pindai ulang. |
| "Project is incompatible with this version of Expo Go" | Expo Go di HP bukan untuk SDK 58 | Lihat 7.1 no. 3. |
| Aplikasi terbuka, tapi semua layar menampilkan error jaringan / tidak bisa masuk | `EXPO_PUBLIC_API_URL` salah (masih `localhost`, IP lama), port 3000 terblokir, atau backend mati | Jalankan `npm run doctor`. Buka `http://<IP-laptop>:3000/v1/health` dari browser HP. Setelah memperbaiki `.env` mobile, wajib `npm --prefix apps/mobile run start -- -c`. |
| `/v1/health` di browser HP membalas `DATABASE_UNAVAILABLE` | Jaringan beres, PostgreSQL mati | Nyalakan service PostgreSQL di `services.msc`, lalu `npm run doctor`. |
| Tadinya jalan, lalu tiba-tiba tidak setelah ganti Wi-Fi/hotspot | IP laptop berubah | `npm run doctor` untuk IP baru → ubah `apps/mobile/.env` → `npm --prefix apps/mobile run start -- -c` → pindai QR baru. Cek juga profil jaringan barunya Private (7.4 no. 1). |
| Semua langkah benar, tapi HP tetap tidak bisa membuka alamat laptop | Wi-Fi kos/kampus memblokir koneksi antar perangkat (client isolation) | Pakai hotspot dari HP (7.3). |
| Perubahan kode/`.env` tidak terlihat di HP | Expo Go masih memakai bundel lama | Hentikan Expo, `npm --prefix apps/mobile run start -- -c`, lalu goyangkan HP → **Reload** (atau tutup dan buka ulang proyek di Expo Go). |

Mode tunnel Expo (`--tunnel`) **tidak** dipakai di sesi tes ini: lewat server luar, lebih lambat, dan API backend tetap harus dijangkau lewat jaringan lokal, jadi tidak menyelesaikan masalah koneksi ke port 3000.

### 7.9 Selesai tes

1. Hentikan backend dan Expo: tekan **Ctrl+C** di terminal 1 dan 2.
2. Di HP: nyalakan lagi **Tanggal dan waktu otomatis** (kalau tadi diubah untuk butir cek jam HP), dan nyalakan lagi Wi-Fi/data kalau tadi dimatikan.
3. Opsional: hapus aturan firewall (perintah di 7.4).
4. Opsional: kembalikan profil jaringan ke **Public** kalau tadi kamu ubah khusus untuk sesi tes.
5. Data akun uji tetap tersimpan di database `koskita` di laptop dan boleh dibiarkan untuk sesi berikutnya.

## Skrip di root

| Skrip | Fungsi |
|---|---|
| `npm run setup` | `npm install` di backend dan mobile |
| `npm run setup:env` | Buat `.env` backend dan mobile dari contoh (tidak menimpa) |
| `npm run doctor` | Cek Node, dependensi, `.env`, PostgreSQL, migrasi yang belum diterapkan, IP LAN (termasuk IP mobile yang sudah basi), dan status backend |
| `npm run secret` | Cetak string acak untuk `JWT_ACCESS_SECRET` |
| `npm run db:migrate` | Terapkan migrasi Prisma ke database |
| `npm run db:status` | Lihat status migrasi |
| `npm run dev` | Backend + Expo dalam satu terminal |
| `npm run dev:backend` | Backend mode pantau |
| `npm run dev:mobile` | Expo (QR untuk Expo Go) |
| `npm run start:backend` | Jalankan hasil build backend |
| `npm run build` | Build backend ke `apps/backend/dist` + typecheck mobile |
| `npm test` | Tes backend (unit paralel setengah core CPU, e2e berurutan, tanpa database) lalu tes mobile |
| `npm run test:backend` / `test:mobile` | Tes salah satu aplikasi saja |
| `npm run test:backend:unit -- <pola>` / `test:backend:e2e -- <pola>` | Tes unit / e2e backend saja, disaring nama berkas. Lihat [Menyaring tes](#menyaring-tes) |
| `npm run test:db` | Smoke test alur inti ke PostgreSQL asli (`DATABASE_URL_TEST`, database berakhiran `_test`, **dikosongkan**). Lihat langkah 6 |
| `npm run db:test:up` / `db:test:down` | Nyalakan / matikan PostgreSQL tes sekali pakai di Docker (port 5434, project `koskita-test`). Butuh Docker Desktop yang sedang jalan |
| `npm run lint` | Typecheck + ESLint backend dan mobile |
| `npm run lint:backend` / `lint:mobile` | Typecheck + ESLint salah satu aplikasi saja |
| `npm run audit:backend` / `audit:mobile` | `npm audit` dependensi produksi |

Aplikasi mobile tidak di-build jadi APK di sini. Selama pengembangan cukup Expo Go, dan EAS Build tidak dipakai.

### Menyaring tes

Mau menjalankan sebagian tes saja (misal saat memperbaiki satu bug)? `<pola>` dicocokkan ke nama/jalur berkas tes, tidak peka huruf besar-kecil.

| Mau menyaring | Perintah dari root | Contoh |
|---|---|---|
| Tes unit backend | `npm run test:backend:unit -- <pola>` | `npm run test:backend:unit -- dummy-hash` |
| Tes e2e backend | `npm run test:backend:e2e -- <pola>` | `npm run test:backend:e2e -- safe-text` |
| Tes mobile | `npm run test:mobile -- <pola>` | `npm run test:mobile -- session-match` |

Bentuk panjangnya sama saja: `npm --prefix apps/backend run test:unit -- <pola>` dan `npm --prefix apps/backend run test:e2e -- <pola>`.

> **Hati-hati, ini jebakan:** `npm test -- <pola>` (di root) dan `npm --prefix apps/backend test -- <pola>` **tidak** menyaring semuanya. Skrip itu gabungan beberapa perintah (`... && ...`), dan npm hanya menempelkan `<pola>` ke perintah **terakhir**. Akibatnya di backend hanya bagian e2e yang tersaring, sedangkan unit tetap jalan semua; di root hanya bagian mobile yang tersaring. Jadi kalau terlihat "lolos", belum tentu tes yang kamu maksud yang jalan. Pakai tabel di atas.
>
> Jangan menambahkan `--runInBand` atau flag Jest lain setelah `npm test`, karena bisa terbaca sebagai flag npm, bukan flag Jest. Pengaturan worker sudah ada di skrip `test:unit` (setengah core) dan `test:e2e` (berurutan).

## Masalah umum

| Gejala | Penyebab dan solusi |
|---|---|
| `npm run doctor`: PostgreSQL tidak menjawab | Service PostgreSQL mati. Buka `services.msc`, lalu Start `postgresql-x64-…`. |
| `P1001: Can't reach database server at localhost:5432` | Sama dengan di atas: PostgreSQL belum terpasang atau service-nya mati. |
| `P1000: Authentication failed` saat migrasi | User/sandi di `DATABASE_URL` salah. Samakan dengan langkah 1. |
| `P1003: Database koskita does not exist` | Database belum dibuat. Ulangi `CREATE DATABASE` di langkah 1. |
| Backend berhenti: `JWT_ACCESS_SECRET ...` | Isi dengan hasil `npm run secret`. |
| `EADDRINUSE :3000` | Port terpakai. Tutup proses lain atau ganti `PORT` (dan port di `EXPO_PUBLIC_API_URL`). |
| Expo Go: "Network request failed" / tidak bisa masuk | `EXPO_PUBLIC_API_URL` masih `localhost`, IP berubah, beda Wi-Fi, atau firewall. Jalankan `npm run doctor`. |
| HP tidak bisa membuka `http://IP-laptop:3000/v1/health` | Windows Firewall memblokir Node. Saat muncul dialog izin pertama kali, centang **Private networks**. Atau jalankan PowerShell sebagai Administrator: `New-NetFirewallRule -DisplayName "KosKita API 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow -Profile Private`. Pastikan profil Wi-Fi diatur **Private**. |
| QR tidak tersambung ke Metro (port 8081) | Sama seperti di atas untuk port 8081, atau jalankan `npm --prefix apps/mobile run start -- --tunnel` (gratis, tapi lebih lambat). |
| Error `column "due_date" does not exist` / `P2022` | Migrasi tenggat belum diterapkan. Jalankan `npm run db:migrate`, lalu restart backend. |
| `npm run doctor`: IP di `EXPO_PUBLIC_API_URL` tidak cocok | Laptop pindah Wi-Fi/hotspot. Ganti IP di `apps/mobile/.env` dengan IP yang ditampilkan doctor, lalu `npm --prefix apps/mobile run start -- -c`. |
| Tes backend kena `Exceeded timeout` | Jangan jalankan `npx jest` langsung tanpa pengaturan worker. Pakai `npm run test:backend` (unit setengah core, e2e berurutan). Kalau laptop sangat lambat dan masih timeout, jalankan `npm --prefix apps/backend run test:unit -- --maxWorkers=1` lalu `npm --prefix apps/backend run test:e2e`. |
| `npm run lint` gagal di backend: `Cannot find package '@eslint/js'` / `eslint` tidak dikenal | Dependensi ESLint backend (PMT-14) belum terpasang. Jalankan `npm run setup`, lalu ulangi. |
| Menu bagikan tidak muncul saat ketuk **Ingatkan** | Muncul toast "Menu bagikan tidak bisa dibuka". Coba di HP sungguhan lewat Expo Go, bukan emulator tanpa aplikasi chat. |
| Simpan nama/judul ditolak: "Tidak boleh berisi baris baru atau karakter tersembunyi" | Teks yang ditempel membawa baris baru atau karakter tak terlihat. Ketik ulang di satu baris. Ini perilaku yang disengaja (PRB-02). |
| Bagian Rp0 dari tagihan lama masih "belum bayar" | Migrasi `20261216000000_zero_share_settled` belum diterapkan. Jalankan `npm run db:migrate`. |
| Error `column "kind" does not exist` / `type "TaskKind" does not exist` / `P2022` di Kuliah atau Beranda | Migrasi `20261217000000_task_kind` belum diterapkan. Jalankan `npm run db:migrate`, lalu restart backend. |
| Pilihan **Ujian** atau saringan Semua/Ujian tidak muncul di HP | Expo masih memakai bundel lama. Hentikan Expo lalu `npm --prefix apps/mobile run start -- -c`. |
| Simpan ujian ditolak: "Field kind tidak dikenal" | Backend yang jalan masih versi lama (belum kenal `kind`). Restart backend setelah `git pull` dan `npm run db:migrate`. |
| Tombol **Pakai Rp… lagi** atau kilas bulan lalu tidak muncul | Bulan lalu memang tidak punya anggaran (ajakan lama "Atur anggaran" itu benar), atau Expo masih memakai bundel lama. Hentikan Expo lalu `npm --prefix apps/mobile run start -- -c`. |
| Simpan anggaran muncul toast "Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya." (422 `MONTH_NOT_EDITABLE`) | Bulan server (WIB) memang sudah maju sejak form dibuka, misal form dibuka 31 Desember dan disimpan 1 Januari. Tutup form, tarik untuk muat ulang, lalu atur lagi. Server selalu memakai kalender WIB. |
| Simpan anggaran muncul toast "Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya." | Tanggal/zona waktu HP tidak cocok dengan WIB, atau server tidak bisa dicek saat itu. Nyalakan tanggal otomatis di HP, pastikan backend jalan (`npm run doctor`), lalu coba lagi. |
| Baris **Minggu ini** tidak muncul di Dompet/Beranda | Backend yang jalan masih versi lama (belum mengirim `week`, jadi barisnya disembunyikan tanpa error), Expo masih memakai bundel lama, atau yang dibuka bulan lampau / bulan tanpa anggaran. Restart backend (`npm run dev:backend`), lalu `npm --prefix apps/mobile run start -- -c`. |
| Backend gagal start: `Cannot find module 'helmet'` | Dependensi baru iterasi 2026-12-27 belum terpasang. Jalankan `npm run setup`, lalu `npm run dev:backend`. |
| Backend berhenti: `CORS_ORIGINS tidak boleh berisi *` | Ganti `*` di `apps/backend/.env` dengan daftar origin dipisah koma, atau kosongkan untuk default lokal. |
| Expo web di browser: error CORS / "blocked by CORS policy" | Origin browser belum diizinkan. Kosong hanya mengizinkan `http://localhost:8081` dan `http://127.0.0.1:8081`. Tambahkan origin yang dipakai ke `CORS_ORIGINS`, lalu restart backend. Expo Go di HP tidak terpengaruh. |
| Masuk ditolak "terlalu banyak percobaan" walau sandi benar | Kunci per email aktif setelah 5 kali salah sandi dalam 15 menit (PMT-03). Tunggu 15 menit sejak gagal pertama, atau restart backend saat uji lokal. |
| Buat tagihan ditolak "terlalu banyak percobaan" | Batas 20 tagihan per 10 menit per pengguna (PMT-06). Tunggu sebentar, atau naikkan `BILL_THROTTLE_LIMIT` di `.env` saat uji lokal. |
| Expo Go bilang versi SDK tidak cocok | Perbarui Expo Go dari Play Store / App Store. Kalau masih tidak cocok, ikuti [langkah 7.1](#71-siapkan-hp-dicoba-lead-pm) no. 3 (Android: Expo Go SDK 58 dari https://expo.dev/go). |
| `npm run build` gagal: `EPERM: operation not permitted, rename ... query_engine-windows.dll.node` | File engine Prisma sedang dipakai proses Node lain (backend `dev:backend`, Prisma Studio, atau tes yang masih jalan). Hentikan proses itu (Ctrl+C di terminalnya, atau tutup terminalnya), lalu ulangi `npm run build`. Kodenya tidak salah: `npm run lint` dan `npm test` tetap jalan. |

## Docker (opsional, untuk nanti)

`infra/docker-compose.yml` berisi PostgreSQL dan backend dalam container. Ini **tidak** dibutuhkan untuk jalan lokal di atas. Kalau nanti Docker Desktop terpasang:

```powershell
copy .env.example .env     # isi JWT_ACCESS_SECRET dengan hasil npm run secret
docker compose --env-file .env -f infra/docker-compose.yml up --build
```

PostgreSQL container dibuka di port `5433` (supaya tidak bentrok dengan PostgreSQL yang dipasang langsung) dan API di port `3000`. Migrasi dijalankan otomatis setiap backend start.

PostgreSQL untuk smoke test (`npm run db:test:up`, langkah 6) memakai file compose yang sama tapi project lain (`koskita-test`) di port `5434`, jadi tidak pernah menyentuh database di atas.
