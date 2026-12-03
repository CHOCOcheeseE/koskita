# 01 · Produk: KosKita

> Pemilik dokumen: Rina (Product Manager) · Versi 3 · 3 Desember 2026 (Versi 1: 24 November 2026; Versi 2: 26 November 2026, bagian 12; perubahan Versi 3 ada di bagian 13, Iterasi)

KosKita adalah super app kecil untuk **mahasiswa anak kos**. Satu aplikasi untuk tiga urusan yang setiap hari bikin pusing: **uang bulanan**, **patungan tagihan kos**, dan **deadline kuliah**.

---

## 1. Ringkasan riset tren

Riset singkat dilakukan 24 November 2026 lewat pencarian web. Temuan utamanya:

| # | Temuan | Sumber |
|---|---|---|
| T1 | Generasi muda yang besar bersama smartphone mendorong tren super app; super app di Indonesia diperkirakan tumbuh kuat sampai 2031. | [digitalinasia.com, 2026](https://digitalinasia.com/2026/04/09/how-super-apps-work-in-asia/), [Lucintel](https://lucintel.com/super-app-market-in-indonesia.aspx) |
| T2 | Super app besar mulai **memangkas layanan** agar tetap kompetitif; bank malah memecah layanan ke aplikasi yang lebih spesifik per segmen. | [The Jakarta Post, 2023](https://www.thejakartapost.com/business/2023/10/04/indonesian-superapps-trim-services-to-stay-competitive.html), [Babel Insight, 2026](https://www.babelinsight.id/persaingan-super-apps-perbankan-2026-intip-aplikasi-paling-aman-dan-banyak-dipakai-masyarakat) |
| T3 | Keluhan pengguna: fitur tambahan yang tidak relevan (contoh Shopee Video/Games) bikin halaman ramai dan aplikasi berat; iklan dan notifikasi promo mengganggu. | [Mojok](https://mojok.co/terminal/surat-terbuka-untuk-shopee-please-hilangkan-menu-shopee-video-dan-shopee-games-yang-unfaedah-buat-pembeli/), [Liputan6](https://www.liputan6.com/tekno/read/2109630/intrusive-ads-xl-dan-telkomsel-bikin-jengkel-pelanggan) |
| T4 | Pengguna paylater didominasi Gen Z, mayoritas untuk konsumsi. Studi UGM 2025 (128 mahasiswa): pengguna paylater cenderung literasi keuangannya lebih rendah. Pejabat OJK menyebut 60% Gen Z belanja melebihi pemasukan. | [Investor Trust](https://investortrust.id/financial/57511/pengguna-pay-later-didominasi-gen-z-ojk-soroti-pentingnya-mengelola-keuangan), [ETD UGM](https://etd.repository.ugm.ac.id/penelitian/detail/250257), [Katadata](https://katadata.co.id/amp/digital/fintech/6ad0662315820/gemar-pinjol-dan-paylater-anak-muda-terancam-terjebak-lingkaran-utang) |
| T5 | Niat menabung Gen Z tinggi (77%, Populix) tapi tidak stabil; hanya 23% Gen Z punya dana darurat 3 bulan (IMGR 2026). Muncul tren "loud budgeting". | [Bisnis.com, 2026](https://finansial.bisnis.com/read/20260107/55/1942486/stigma-boros-mulai-patah-anak-muda-kini-lebih-serius-soal-keuangan), [IDN Times](https://www.idntimes.com/business/finance/imgr-2026-soroti-pesatnya-teknologi-keuangan-dan-pentingnya-tujuan-00-3m8tp-y2p2x9), [GNFI, 2026](https://www.goodnewsfromindonesia.id/2026/03/02/dari-fomo-ke-loud-budgeting-bukti-gen-z-indonesia-makin-melek-finansial) |
| T6 | Anak kos patungan listrik/wifi pakai Splitwise atau fitur split bill e-wallet; masalahnya pembagian terasa tidak adil dan teman kos pakai e-wallet berbeda. | [kumparan](https://kumparan.com/kumparantech/5-aplikasi-split-bill-buat-patungan-bayar-yang-lebih-adil-20vU25jk1Ok), [Eraspace](https://eraspace.com/artikel/post/5-rekomendasi-aplikasi-split-bill-bisa-permudah-pembayaran-bersama) |
| T7 | Prevalensi stres mahasiswa Indonesia 36,7–71,6% di berbagai studi; manajemen waktu rendah berkaitan dengan stres; pola "dari deadline ke deadline". | [Repositori Unhas](https://repository.unhas.ac.id/52891/2/R011211087-1-2.pdf), [GNFI, 2026](https://www.goodnewsfromindonesia.id/2026/07/08/dari-deadline-ke-deadline-cerita-mahasiswa-yang-sering-menunda-tugas) |

Catatan kejujuran data: sebagian angka berasal dari studi satu kampus atau kutipan media, bukan survei nasional. Cukup untuk arah produk, bukan untuk klaim pemasaran.

## 2. Masalah dan konsep

**Masalah yang belum dilayani baik:** mahasiswa anak kos memakai 3–4 aplikasi terpisah (catatan keuangan, Splitwise, grup WhatsApp, kalender) untuk satu rutinitas yang sama: *"uang bulanan cukup nggak sampai akhir bulan, patungan wifi sudah lunas belum, tugas apa yang deadline minggu ini."* Super app besar justru menambah fitur belanja dan hiburan yang memancing konsumsi (T3, T4).

**Konsep:** KosKita, super app yang **sengaja kecil**: tiga modul yang saling nyambung di satu Beranda, tanpa iklan, tanpa paylater, tanpa transaksi uang sungguhan.

### Kenapa konsep ini dipilih

1. **Masalah nyata dan sering** (harian), didukung T4–T7.
2. **Celah pasar:** tren menuju aplikasi yang lebih fokus per segmen (T2) dan keluhan aplikasi bengkak (T3).
3. **Realistis untuk tim ini:** semua fitur cukup CRUD + hitungan di backend NestJS + PostgreSQL lokal. Tidak butuh payment gateway, peta berbayar, SMS OTP, atau layanan cloud.
4. **Efek jaringan kecil tapi kuat:** satu kamar kos mengajak teman sekos lewat kode grup.

### Konsep lain yang dipertimbangkan

| Konsep | Alasan tidak dipilih |
|---|---|
| Marketplace barang bekas kampus | Butuh moderasi, chat real-time, dan pembayaran; terlalu besar untuk MVP. |
| Cari kos + review | Butuh data awal kos yang banyak dan peta; tanpa data, aplikasi kosong. |
| Aplikasi kesehatan mental mahasiswa | Butuh tenaga profesional dan tanggung jawab klinis; berisiko. |

## 3. Persona

- **Nadia, 20, mahasiswi semester 3, ngekos di Jogja.** Dapat kiriman Rp1,5 juta/bulan, sering habis sebelum tanggal 25. Berbagi wifi dan galon dengan 4 teman sekos. Mau tahu "hari ini masih boleh jajan berapa".
- **Raka, 21, ketua kamar/penghuni lama.** Yang selalu nalangin bayar wifi Rp350 ribu lalu nagih satu-satu di grup WhatsApp. Mau daftar siapa sudah bayar tanpa nagih berulang.

## 4. Prinsip produk

1. **Fokus, bukan palugada.** Fitur baru masuk hanya kalau melayani salah satu dari tiga modul.
2. **Tanpa iklan, tanpa paylater, tanpa promo.** Notifikasi hanya untuk hal yang diminta pengguna.
3. **Tidak memindahkan uang.** KosKita mencatat; transfer tetap lewat bank/e-wallet masing-masing (menghindari T6 soal beda e-wallet dan menghindari regulasi pembayaran).
4. **Rupiah utuh.** Semua nominal disimpan sebagai bilangan bulat rupiah (tanpa desimal).
5. **Cepat dipakai:** catat pengeluaran maksimal 3 ketukan dari Beranda.

## 5. Modul

| Kode | Modul | Isi singkat |
|---|---|---|
| AKN | Akun | Daftar, masuk, profil singkat. |
| BRD | Beranda | Ringkasan hari ini dari ketiga modul. |
| DPT | Dompet | Catat pemasukan/pengeluaran, kategori, anggaran bulanan, jatah harian. |
| PTG | Patungan | Grup kos, tagihan bersama, status lunas, saldo siapa ke siapa. |
| KLH | Kuliah | Jadwal kuliah mingguan dan daftar tugas dengan deadline. |

## 6. Prioritas (MoSCoW)

**Must = MVP.** Should = kalau waktu tersisa setelah MVP lolos QA. Could/Won't = bukan tahap ini.

| ID | Fitur | Modul | Prioritas |
|---|---|---|---|
| AKN-01 | Daftar akun dengan email + kata sandi | AKN | Must |
| AKN-02 | Masuk dan keluar | AKN | Must |
| AKN-03 | Lihat dan ubah profil (nama, kampus) | AKN | Must |
| BRD-01 | Beranda ringkasan hari ini | BRD | Must |
| DPT-01 | Catat transaksi (pemasukan/pengeluaran) | DPT | Must |
| DPT-02 | Daftar transaksi per bulan + ubah/hapus | DPT | Must |
| DPT-03 | Anggaran bulanan dan jatah harian | DPT | Must |
| DPT-04 | Ringkasan pengeluaran per kategori | DPT | Must |
| PTG-01 | Buat grup kos dan gabung lewat kode | PTG | Must |
| PTG-02 | Buat tagihan bersama (bagi rata atau nominal manual) | PTG | Must |
| PTG-03 | Tandai bagian sudah dibayar / konfirmasi | PTG | Must |
| PTG-04 | Saldo grup: siapa berutang ke siapa | PTG | Must |
| KLH-01 | Jadwal kuliah mingguan | KLH | Must |
| KLH-02 | Daftar tugas dengan deadline dan status | KLH | Must |
| DPT-05 | Tagihan rutin bulanan (kos, wifi) otomatis dibuat | DPT/PTG | Should |
| KLH-03 | Pengingat lokal di perangkat sebelum deadline | KLH | Should |
| PTG-05 | Riwayat tagihan grup per bulan | PTG | Should |
| PTG-06 | Tenggat bayar patungan (lihat bagian 12) | PTG/BRD | Iterasi 2026-11-26 |
| PTG-07 | Buat lagi tagihan dari tagihan lama (lihat bagian 13) | PTG | Iterasi 2026-12-03 |
| DPT-06 | Target tabungan sederhana | DPT | Could |
| — | Ekspor CSV transaksi | DPT | Could |
| — | Transfer uang di dalam aplikasi, paylater, iklan | — | Won't |
| — | Chat grup, marketplace, cari kos | — | Won't |
| — | Login Google/OTP SMS (butuh layanan pihak ketiga) | — | Won't |

## 7. User story dan kriteria terima (MVP)

Format kriteria: *Diberikan / Ketika / Maka*. Semua nominal rupiah bilangan bulat positif kecuali disebut lain.

### AKN-01 · Daftar akun

**Sebagai** mahasiswa baru pengguna, **saya ingin** membuat akun dengan email dan kata sandi **agar** data saya tersimpan dan bisa dipakai di grup kos.

- Diberikan email belum terdaftar, nama 2–50 karakter, dan kata sandi minimal 8 karakter, ketika saya menekan Daftar, maka akun dibuat dan saya langsung masuk ke Beranda.
- Diberikan email sudah terdaftar, ketika saya mendaftar, maka muncul pesan "Email sudah dipakai" dan tidak ada akun baru.
- Diberikan format email salah atau kata sandi kurang dari 8 karakter, ketika saya menekan Daftar, maka muncul pesan di kolom yang salah dan permintaan tidak dikirim.
- Kata sandi tidak pernah disimpan atau dikembalikan dalam bentuk asli.

### AKN-02 · Masuk dan keluar

**Sebagai** pengguna, **saya ingin** masuk dan keluar **agar** akun saya aman di HP bersama.

- Diberikan email dan kata sandi benar, ketika saya masuk, maka saya diarahkan ke Beranda dan tetap masuk saat aplikasi dibuka ulang.
- Diberikan kata sandi salah, ketika saya masuk, maka muncul pesan umum "Email atau kata sandi salah" (tidak menyebut mana yang salah).
- Ketika saya menekan Keluar, maka sesi di perangkat dihapus dan saya kembali ke layar Masuk.
- Diberikan sesi kedaluwarsa, ketika aplikasi memanggil API, maka saya diarahkan ke layar Masuk dengan pesan "Sesi berakhir, silakan masuk lagi".

### AKN-03 · Profil

**Sebagai** pengguna, **saya ingin** mengatur nama dan kampus **agar** teman sekos mengenali saya di grup.

- Ketika saya membuka Profil, maka tampil nama, email, dan kampus (opsional).
- Diberikan nama baru 2–50 karakter, ketika saya simpan, maka nama baru tampil di Profil dan di daftar anggota grup.
- Email tidak bisa diubah di MVP.

### BRD-01 · Beranda ringkasan hari ini

**Sebagai** anak kos, **saya ingin** sekali lihat tahu kondisi hari ini **agar** tidak perlu buka tiga menu.

- Ketika saya membuka Beranda, maka tampil: (a) jatah harian hari ini dan sisa anggaran bulan ini (DPT-03), (b) total yang saya utang dan yang orang utang ke saya di semua grup (PTG-04), (c) kelas hari ini (KLH-01), (d) maksimal 3 tugas belum selesai dengan deadline terdekat (KLH-02).
- Diberikan modul belum punya data, maka bagian itu menampilkan ajakan singkat (contoh "Atur anggaran bulan ini") dengan tombol ke layar terkait, bukan angka nol yang membingungkan.
- Beranda punya tombol cepat "+ Pengeluaran" yang membuka form DPT-01 dengan tipe pengeluaran terpilih.
- Tidak ada banner promo atau iklan.

### DPT-01 · Catat transaksi

**Sebagai** anak kos, **saya ingin** mencatat pemasukan dan pengeluaran dengan cepat **agar** tahu uang lari ke mana.

- Form berisi: tipe (pemasukan/pengeluaran), nominal, kategori, tanggal (default hari ini), catatan opsional maksimal 100 karakter.
- Kategori bawaan pengeluaran: Makan, Transport, Kos & Tagihan, Kuliah, Jajan & Hiburan, Lainnya. Pemasukan: Kiriman, Kerja Sampingan, Beasiswa, Lainnya.
- Diberikan nominal 1–100.000.000, ketika saya simpan, maka transaksi muncul paling atas di daftar bulan itu dan Beranda ikut diperbarui.
- Diberikan nominal kosong, nol, negatif, atau berdesimal, maka tombol simpan ditolak dengan pesan "Nominal harus angka rupiah lebih dari 0".
- Tanggal di masa depan lebih dari hari ini ditolak.

### DPT-02 · Daftar transaksi

**Sebagai** pengguna, **saya ingin** melihat, mengubah, dan menghapus transaksi **agar** catatan saya benar.

- Ketika saya membuka Dompet, maka tampil transaksi bulan berjalan, terbaru di atas, dikelompokkan per tanggal, dengan total pemasukan dan pengeluaran bulan itu.
- Saya bisa pindah ke bulan sebelumnya/berikutnya (tidak lewat bulan ini).
- Ketika saya mengubah transaksi, aturan validasi sama dengan DPT-01.
- Ketika saya menghapus, muncul konfirmasi; setelah dihapus, total bulan diperbarui.
- Saya hanya bisa melihat dan mengubah transaksi milik saya sendiri.

### DPT-03 · Anggaran bulanan dan jatah harian

**Sebagai** anak kos dengan kiriman bulanan, **saya ingin** menetapkan anggaran bulan ini dan tahu jatah per hari **agar** uang cukup sampai akhir bulan.

- Saya menetapkan satu angka anggaran pengeluaran per bulan (1–100.000.000).
- **Rumus jatah harian** (dihitung backend, zona waktu Asia/Jakarta):
  `jatah_harian = floor((anggaran − total_pengeluaran_bulan_ini_sebelum_hari_ini) / sisa_hari_termasuk_hari_ini)`
  `sisa_hari_ini = jatah_harian − pengeluaran_hari_ini`
- Contoh: anggaran Rp1.500.000, tanggal 21 November (sisa 10 hari termasuk hari ini), sudah keluar Rp1.000.000 sebelum hari ini, maka jatah harian = Rp50.000. Kalau hari ini sudah jajan Rp20.000, sisa hari ini Rp30.000.
- Diberikan pengeluaran sudah melebihi anggaran, maka jatah harian ditampilkan Rp0 dan muncul label "Anggaran terlampaui Rp…" (bukan angka negatif).
- Diberikan belum ada anggaran bulan ini, maka Beranda dan Dompet menampilkan ajakan mengatur anggaran.
- Anggaran bisa diubah kapan saja di bulan berjalan; hitungan langsung menyesuaikan.

### DPT-04 · Ringkasan per kategori

**Sebagai** pengguna, **saya ingin** melihat pengeluaran per kategori **agar** tahu pos paling boros.

- Ketika saya membuka Ringkasan bulan tertentu, maka tampil daftar kategori pengeluaran, nominal, dan persentase dari total, diurutkan dari terbesar.
- Persentase dibulatkan ke bilangan bulat; kategori dengan nominal 0 tidak ditampilkan.
- Diberikan bulan tanpa pengeluaran, maka tampil "Belum ada pengeluaran bulan ini".

### PTG-01 · Grup kos

**Sebagai** penghuni kos, **saya ingin** membuat grup dan mengajak teman sekos **agar** tagihan bersama tercatat di satu tempat.

- Ketika saya membuat grup dengan nama 3–40 karakter, maka grup dibuat, saya jadi anggota pertama, dan sistem membuat **kode undangan 6 karakter** (huruf besar dan angka, tanpa O/0/I/1) yang unik.
- Diberikan kode yang benar, ketika teman memasukkannya, maka ia jadi anggota dan grup muncul di daftar grupnya.
- Diberikan kode salah, maka muncul "Kode grup tidak ditemukan". Memasukkan kode grup yang sudah diikuti tidak membuat anggota ganda.
- Satu grup maksimal 20 anggota.
- Anggota bisa keluar dari grup hanya jika saldonya di grup itu Rp0; kalau tidak, muncul pesan "Selesaikan dulu patunganmu".
- Hanya anggota yang bisa melihat isi grup.

### PTG-02 · Tagihan bersama

**Sebagai** orang yang nalangin bayar wifi, **saya ingin** mencatat tagihan dan membaginya **agar** semua tahu bagiannya masing-masing.

- Form: judul (3–60 karakter, contoh "Wifi November"), total nominal, siapa yang membayar dulu (default saya), anggota yang ikut (default semua), cara bagi: **rata** atau **manual**.
- **Bagi rata:** `bagian = floor(total / jumlah_peserta)`; sisa pembagian (total mod jumlah_peserta) ditambahkan masing-masing Rp1 ke peserta pertama berdasarkan urutan bergabung, sehingga jumlah bagian selalu sama persis dengan total. Contoh: Rp100.000 dibagi 3 menjadi Rp33.334, Rp33.333, Rp33.333.
- **Manual:** tiap peserta diisi nominal ≥ 0; tagihan ditolak jika jumlah bagian ≠ total, dengan pesan menyebut selisihnya.
- Bagian milik orang yang membayar dulu otomatis berstatus lunas.
- Peserta minimal 2 orang.
- Pembuat tagihan bisa menghapus tagihan selama belum ada bagian (selain miliknya) yang ditandai lunas.

### PTG-03 · Tandai lunas

**Sebagai** anggota, **saya ingin** menandai bagian saya sudah ditransfer **agar** tidak ditagih lagi; **sebagai** penalang, **saya ingin** mengonfirmasi **agar** catatan tidak bisa diakali.

- Status bagian: `belum_bayar` → `menunggu_konfirmasi` (ditandai peserta) → `lunas` (dikonfirmasi pembayar). Pembayar juga bisa langsung menandai `lunas` (misal dibayar tunai).
- Pembayar bisa menolak konfirmasi, status kembali ke `belum_bayar`.
- Hanya peserta yang bersangkutan yang bisa menandai bagiannya; hanya pembayar tagihan yang bisa mengonfirmasi atau menolak.
- Detail tagihan menampilkan daftar peserta, nominal, dan status masing-masing dengan warna/label yang jelas.
- Tagihan berstatus "Selesai" otomatis saat semua bagian lunas.

### PTG-04 · Saldo grup

**Sebagai** anggota, **saya ingin** tahu total saya berutang ke siapa dan siapa berutang ke saya **agar** tidak perlu hitung manual.

- Saldo dihitung dari bagian yang belum `lunas` (status `belum_bayar` dan `menunggu_konfirmasi`).
- Layar grup menampilkan per pasangan: "Kamu utang ke Raka Rp70.000" atau "Nadia utang ke kamu Rp33.333". Utang dua arah antara dua orang yang sama di grup yang sama saling dikurangi dulu (netto).
- Beranda menampilkan total utang saya dan total piutang saya dari semua grup.
- Diberikan semua lunas, maka tampil "Semua patungan beres".

### KLH-01 · Jadwal kuliah mingguan

**Sebagai** mahasiswa, **saya ingin** menyimpan jadwal kuliah **agar** tahu kelas hari ini tanpa buka portal kampus.

- Form: nama mata kuliah (2–60 karakter), hari (Senin–Minggu), jam mulai, jam selesai, ruang (opsional, maks 30 karakter).
- Jam selesai harus setelah jam mulai; kalau tidak, ditolak.
- Jadwal yang bentrok jamnya di hari yang sama boleh disimpan tapi diberi peringatan "Bentrok dengan …".
- Tampilan per hari dalam seminggu, urut jam mulai; hari ini terpilih otomatis.
- Bisa ubah dan hapus.

### KLH-02 · Tugas dan deadline

**Sebagai** mahasiswa yang sering kejar deadline, **saya ingin** mencatat tugas beserta tenggatnya **agar** tidak ada yang terlewat.

- Form: judul (3–80 karakter), mata kuliah (pilih dari jadwal KLH-01 atau kosong), deadline (tanggal + jam), catatan opsional maks 300 karakter.
- Status: `belum` atau `selesai`; satu ketukan untuk mencentang.
- Daftar default menampilkan tugas `belum`, urut deadline terdekat. Tugas lewat deadline diberi label merah "Terlambat". Tugas dengan deadline ≤ 24 jam diberi label "Hari ini/Besok".
- Ada tab "Selesai" untuk melihat tugas yang sudah dicentang.
- Bisa ubah dan hapus.
- Deadline di masa lalu boleh disimpan (untuk mencatat tugas yang telat) dan langsung berlabel "Terlambat".

## 8. Aturan bisnis lintas modul

- Zona waktu acuan: **Asia/Jakarta (WIB)** untuk batas hari dan bulan. (Asumsi MVP: pengguna di WIB.)
- Semua data milik pengguna hanya bisa diakses pemiliknya; data grup hanya oleh anggota grup.
- Nominal disimpan sebagai integer rupiah; tampilan memakai format `Rp1.500.000`.
- Bahasa antarmuka: Bahasa Indonesia santai.
- Semua daftar yang bisa panjang (transaksi, tugas, tagihan) mendukung paginasi di API.

## 9. Metrik sukses MVP (diuji di lingkungan lokal)

- Alur inti bisa diselesaikan dari HP/emulator tanpa error: daftar → atur anggaran → catat pengeluaran → buat grup → tagihan → tandai lunas → tambah jadwal dan tugas → Beranda menampilkan semuanya.
- Catat pengeluaran dari Beranda ≤ 3 ketukan sampai tersimpan.
- Hitungan jatah harian, bagi rata, dan saldo grup lolos uji otomatis dengan contoh di dokumen ini.

## 10. Rencana urutan pengerjaan (untuk tim)

| Urutan | Fokus | Fitur | Selesai jika |
|---|---|---|---|
| 1 | Fondasi | AKN-01, AKN-02, AKN-03 | Bisa daftar, masuk, keluar, ubah profil lewat aplikasi. |
| 2 | Dompet | DPT-01 s.d. DPT-04 | Contoh angka DPT-03 dan DPT-04 terbukti lewat tes backend. |
| 3 | Patungan | PTG-01 s.d. PTG-04 | Contoh bagi rata Rp100.000/3 dan aturan konfirmasi lolos tes. |
| 4 | Kuliah | KLH-01, KLH-02 | Validasi jam dan label deadline lolos tes. |
| 5 | Beranda | BRD-01 | Beranda menampilkan data keempat modul dan keadaan kosong. |
| 6 | Should | DPT-05, KLH-03, PTG-05 | Hanya jika 1–5 lolos QA dan review. |

Catatan untuk peran lain:
- **Bagus (Arsitek):** rumus DPT-03, PTG-02, dan PTG-04 sebaiknya dihitung di backend dan dikirim lewat kontrak, supaya mobile tidak menghitung ulang.
- **Citra (Desain):** Beranda jadi pusat; navigasi bawah 4 tab disarankan: Beranda, Dompet, Patungan, Kuliah (Profil dari pojok Beranda).
- **Fitri (Database):** semua kolom nominal integer; status bagian tagihan sebagai enum (`belum_bayar`, `menunggu_konfirmasi`, `lunas`).
- **Hendra (Keamanan):** perhatikan akses grup (hanya anggota) dan otorisasi konfirmasi pembayaran (hanya pembayar).

## 11. Asumsi

1. Pengguna utama mahasiswa di zona WIB.
2. Autentikasi cukup email + kata sandi dengan token, tanpa verifikasi email (tidak ada layanan email gratis yang lokal).
3. Tidak ada mode offline penuh di MVP; aplikasi butuh koneksi ke backend lokal.
4. Nama "KosKita" adalah nama kerja dan bisa diganti tanpa mengubah fitur.

---

## 12. Iterasi 2026-11-26: Tenggat bayar patungan (PTG-06)

> Ditulis Rina, Kamis 26 November 2026. Iterasi kecil pertama setelah MVP lolos review akhir dan build lokal.

### 12.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-11-24-review.md` | BUG-01 s.d. BUG-05 sudah beres semua (dikonfirmasi review akhir). Sisa catatan kecil: spasi di `TIME_RE`, peringatan Jest "worker process has failed to exit gracefully", batas sandi 72 byte di form mobile menunggu kontrak. Celah verifikasi: repository Prisma belum diuji ke PostgreSQL asli. |
| `docs/security/audit-20261124.md` | Keputusan LOLOS. S1 dan S2 sudah beres. Sisa S3–S9 tingkat rendah/info (deteksi reuse refresh token, throttle `/auth/refresh`, batas login per email, CORS default, `helmet`, `MaxLength` sandi login, HTTP polos di jaringan lokal). |
| Review akhir Joko (24 Nov), catatan tidak memblokir | (1) Kontrak `joinGroup` belum mencantumkan `429`. (2) Helper tes `registerDirect` dan handle Jest bocor. (3) S3–S8. (4) Mobile belum punya skrip `test`, `npm audit` belum jalan, langkah buat `JWT_ACCESS_SECRET` di `docs/cara-menjalankan.md`. (5) Uji PostgreSQL asli dan uji di HP. |

Kesimpulan: **tidak ada bug fungsional yang tersisa** di sisi pengguna. Yang tersisa adalah pengerasan keamanan tingkat rendah dan kerapian tes/dokumen. Penting, tapi tidak mengubah apa pun yang dirasakan Nadia dan Raka.

### 12.2 Riset tren singkat (26 November 2026)

| # | Temuan | Sumber |
|---|---|---|
| T8 | Iuran WiFi bersama di kos punya **tanggal jatuh tempo** (contoh: sebelum tanggal 25) dan **denda 5%** kalau telat; tanggal itu sering jatuh saat uang mahasiswa paling tipis. | [Mojok, 2026](https://mojok.co/liputan/harian/sesal-pasang-wifi-di-kos-yang-penghuninya-nggak-tahu-diri/) |
| T9 | Penyedia internet rumahan memakai tanggal jatuh tempo tetap tiap bulan (contoh tanggal 7). | [Prosedur Billing 2026, bnetfit](https://bnetfit.id/public/pdf/Prosedur_Billing_Payment_2026_new.pdf) |
| T10 | Pengingat bayar tagihan termasuk fitur yang paling sering dicari di aplikasi keuangan mahasiswa, di samping pencatatan, kategori, dan anggaran bulanan. | [Popbela, 2026](https://www.popbela.com/career/working-life/aplikasi-manajemen-keuangan-terbaik-2026-00-rxg23-3vjlpg), [Jurnal UIN Malang](https://urj.uin-malang.ac.id/index.php/mij/article/download/13955/5099) |
| T11 | Anak muda makin mengerem pengeluaran (Populix: 44% mengurangi belanja non-pokok saat rupiah melemah); belanja terbesar tetap kebutuhan pokok. | [Databoks, Juni 2026](https://databoks.katadata.co.id/datapublish/2026/06/26/kurangi-pengeluaran-jadi-cara-anak-muda-ri-hadapi-pelemahan-rupiah) |
| T12 | Pemilik kos mengeluh mahasiswa sering telat bayar kos dan tagihan. | [Mojok](https://mojok.co/liputan/curhat-pemilik-kos-di-jogja-mahasiswa-bergaya-elite-tapi-bayar-kos-sulit/) |

Catatan kejujuran data: T8 dan T12 adalah liputan (kisah nyata, bukan survei). T10 berasal dari artikel dan satu jurnal kampus. Cukup untuk arah iterasi, bukan untuk klaim angka.

### 12.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. Paket pengerasan sisa (S3–S8, `429` di kontrak, rapikan tes) | Tidak terasa langsung; aman untuk MVP lokal | Kecil–sedang, semuanya backend | Kecil (tambah respons `429`) | Ditunda ke backlog (12.7) |
| B. **PTG-06 Tenggat bayar patungan** | Langsung menjawab T8: Raka bisa mencatat "Wifi November, jatuh tempo 25"; Nadia melihatnya di Beranda sebelum kena denda | Kecil: satu kolom opsional + label + satu daftar di Beranda | Hanya penambahan field opsional | **Dipilih** |
| C. DPT-05 Tagihan rutin otomatis | Besar (tidak perlu input ulang tiap bulan) | Besar: butuh penjadwal/job, aturan bulan pendek, idempoten | Endpoint baru + perilaku latar belakang | Belum; PTG-06 jadi fondasinya |
| D. KLH-03 Pengingat lokal deadline tugas | Sedang | Sedang, hanya mobile (`expo-notifications`), butuh uji di HP sungguhan yang belum pernah dilakukan | Tidak ada | Belum; tunggu uji di HP stabil |

### 12.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: PTG-06 Tenggat bayar patungan.**

1. **Masalah nyata dan berbiaya.** Telat bayar WiFi kena denda (T8). Sekarang KosKita tahu *siapa belum bayar*, tapi tidak tahu *sampai kapan*. Tanpa tenggat, Raka tetap harus nagih di grup WhatsApp.
2. **Nyambung dengan modul yang ada.** Masuk ke Patungan (PTG-02/03) dan Beranda (BRD-01); tidak membuat modul baru, sesuai prinsip "Fokus, bukan palugada".
3. **Kecil dan aman untuk kontrak.** Cukup satu field opsional `dueDate` di tagihan dan satu daftar opsional di Beranda. Klien lama tetap jalan: request tanpa `dueDate` tetap valid, respons hanya bertambah field.
4. **Fondasi untuk berikutnya.** Tagihan rutin (DPT-05) dan pengingat lokal nanti tinggal memakai `dueDate` yang sama.
5. **Kenapa bukan paket pengerasan dulu:** audit Hendra dan review Joko sama-sama menyatakan sisa temuan tidak memblokir untuk pemakaian lokal. Paket itu tetap dicatat di backlog dengan urutan yang jelas.

### 12.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| PTG-06a | Isi tenggat (opsional) saat membuat tagihan | PTG | kontrak, database, backend, mobile |
| PTG-06b | Label tenggat di daftar dan detail tagihan | PTG | backend (hitung status), mobile |
| PTG-06c | Beranda: "Patungan jatuh tempo" milik saya, maksimal 3 | BRD | backend, mobile |

Di luar lingkup iterasi ini: mengubah tenggat setelah tagihan dibuat (belum ada endpoint ubah tagihan), notifikasi/pengingat push, denda otomatis, tagihan berulang.

#### PTG-06a · Isi tenggat saat membuat tagihan

**Sebagai** penalang tagihan (Raka), **saya ingin** mencantumkan tanggal jatuh tempo saat membuat tagihan **agar** teman sekos tahu batas bayarnya tanpa saya tagih berulang.

- Form tagihan (PTG-02) mendapat kolom **Jatuh tempo** (tanggal saja, tanpa jam), **opsional**, default kosong.
- Diberikan tanggal antara hari ini (WIB) sampai 366 hari ke depan, ketika tagihan disimpan, maka tenggat tersimpan dan tampil di detail tagihan dengan format "Jatuh tempo 25 Nov 2026".
- Diberikan tanggal sebelum hari ini (WIB), maka ditolak dengan pesan "Jatuh tempo tidak boleh sebelum hari ini" (`400 VALIDATION_FAILED`, `details.dueDate`).
- Diberikan tanggal lebih dari 366 hari ke depan atau format bukan `YYYY-MM-DD` / tanggal mustahil (contoh `2026-02-30`), maka ditolak dengan pesan di kolom itu.
- Diberikan kolom dikosongkan, maka tagihan dibuat seperti sebelumnya dan `dueDate` bernilai `null`.
- Tagihan lama (sebelum iterasi) otomatis `dueDate = null` dan tetap tampil normal.
- Tenggat tidak bisa diubah setelah tagihan dibuat (iterasi ini). Kalau salah, pembuat menghapus dan membuat ulang sesuai aturan hapus PTG-02.

#### PTG-06b · Label tenggat di daftar dan detail tagihan

**Sebagai** anggota grup (Nadia), **saya ingin** melihat seberapa dekat tenggat tagihan **agar** bisa bayar sebelum kena denda.

- Status tenggat **dihitung backend** (WIB) dan dikirim bersama tagihan, supaya mobile tidak menghitung ulang:
  - `none`: tagihan tanpa `dueDate`, **atau** tagihan sudah `settled`. Tidak ada label.
  - `upcoming`: hari ini < `dueDate` − 3 hari. Label netral "Jatuh tempo 25 Nov".
  - `due_soon`: `dueDate` − 3 hari ≤ hari ini ≤ `dueDate`. Label kuning "Jatuh tempo 3 hari lagi" / "… besok" / "… hari ini".
  - `overdue`: hari ini > `dueDate` dan tagihan masih `open`. Label merah "Lewat tempo N hari".
- Contoh: `dueDate` 25 November 2026. Tanggal 21 Nov → `upcoming`; 22 Nov → `due_soon` (3 hari lagi); 25 Nov → `due_soon` (hari ini); 26 Nov dan masih ada bagian belum lunas → `overdue` (1 hari); semua bagian lunas pada tanggal berapa pun → `none`.
- Di detail tagihan, bagian peserta yang belum `lunas` saat `overdue` ditampilkan dengan label "Telat" di samping nama; bagian `lunas` tidak.
- Daftar tagihan grup tetap urut seperti sekarang (terbaru di atas); iterasi ini **tidak** mengubah urutan atau paginasi.

#### PTG-06c · Beranda: patungan jatuh tempo milik saya

**Sebagai** anak kos, **saya ingin** Beranda menunjukkan bagian patungan saya yang tenggatnya paling dekat **agar** tidak lupa transfer.

- Beranda (BRD-01) mendapat bagian **"Patungan jatuh tempo"**: maksimal **3** bagian milik saya yang statusnya `belum_bayar` (bukan `menunggu_konfirmasi`, karena saya sudah transfer), di tagihan `open` yang punya `dueDate`, urut `dueDate` paling dekat (yang lewat tempo paling atas).
- Tiap baris: judul tagihan, nama grup, nominal bagian saya, label tenggat seperti PTG-06b. Mengetuk baris membuka detail tagihan.
- Bagian milik saya sebagai pembayar tidak pernah muncul (statusnya otomatis `lunas`).
- Diberikan tidak ada bagian yang memenuhi syarat, maka bagian ini **disembunyikan** (bukan ajakan), supaya Beranda tetap ringkas.
- Total utang/piutang di Beranda (PTG-04) tidak berubah.

### 12.6 Catatan untuk peran lain (kontrak tetap kompatibel)

- **Bagus (Arsitek, kontrak):** semua perubahan bersifat **penambahan**. Usulan bentuk (keputusan akhir di Bagus):
  - `CreateBillRequest.dueDate`: opsional, `type: string, format: date`.
  - `Bill.dueDate`: `type: [string, 'null'], format: date`, dan `Bill.dueStatus`: enum `none | upcoming | due_soon | overdue` (+ jumlah hari bila perlu, misal `daysLeft` integer yang negatif saat lewat tempo).
  - `HomeSummary.dueShares`: array maksimal 3 berisi `billId`, `groupId`, `groupName`, `billTitle`, `amount`, `dueDate`, `dueStatus`. Pertimbangkan tidak menambahkannya ke `required` di `HomeSummary` agar klien/tes lama tetap valid, atau tambahkan sekaligus dengan regenerasi tipe mobile (`gen:api`).
  - Sekalian merapikan catatan Joko: tambahkan `429` di `joinGroup` (tidak mengubah perilaku, hanya dokumentasi).
- **Fitri (Database):** satu kolom `due_date` tipe `date` nullable di tabel tagihan + migrasi; indeks yang membantu query Beranda (bagian `belum_bayar` milik user di tagihan `open` urut `due_date`).
- **Eko (Backend):** validasi tanggal kalender nyata dan rentang hari ini..+366 hari (WIB, pakai helper `common/time/wib.ts` yang sudah ada), hitung `dueStatus` di domain (tanpa import framework), query Beranda. Tes wajib memakai contoh tanggal di PTG-06b.
- **Dimas (Mobile):** date picker opsional di form tagihan, label tenggat di daftar/detail, bagian Beranda baru. Jangan hitung status di HP; pakai `dueStatus` dari server.
- **Citra (Desain):** tiga gaya label (netral, kuning, merah) konsisten dengan label "Terlambat/Hari ini/Besok" di tugas KLH-02, dan satu kartu Beranda.
- **Gilang (QA):** kasus tepi: tepat hari ini, tepat +366 hari, `2026-02-30`, pergantian hari di tengah malam WIB, tagihan yang menjadi `settled` setelah lewat tempo, tagihan lama tanpa `dueDate`.
- **Hendra (Keamanan):** `dueShares` di Beranda hanya boleh berisi bagian milik pengguna sendiri dari grup yang masih ia ikuti.

### 12.7 Backlog setelah iterasi ini (urut prioritas)

1. Paket pengerasan: S3 deteksi reuse refresh token, S4 throttle `/auth/refresh` (+`429` di kontrak), S6 CORS default lokal, S8 `MaxLength` sandi login, S5 batas gagal per email, S7 `helmet`.
2. Kerapian tim: helper tes `registerDirect`, handle Jest bocor, spasi `TIME_RE`, skrip `test` mobile, `npm audit --omit=dev`, langkah buat `JWT_ACCESS_SECRET` di `docs/cara-menjalankan.md`, batas sandi 72 byte di form mobile.
3. DPT-05 Tagihan rutin bulanan (memakai `dueDate` dari PTG-06).
4. KLH-03 Pengingat lokal, setelah aplikasi teruji di HP sungguhan.

### 12.8 Selesai jika

- Tagihan bisa dibuat dengan dan tanpa tenggat dari aplikasi; tagihan lama tetap tampil.
- Contoh tanggal di PTG-06b lolos tes backend (domain + e2e).
- Beranda menampilkan maksimal 3 bagian jatuh tempo milik sendiri, dan menyembunyikan bagian itu bila kosong.
- Tes lama (backend 160 tes, mobile typecheck/lint) tetap hijau; kontrak hanya bertambah, tidak ada field yang dihapus atau diganti tipe.

---

## 13. Iterasi 2026-12-03: Buat lagi tagihan bulan depan (PTG-07)

> Ditulis Rina, Kamis 3 Desember 2026. Iterasi kecil kedua, setelah PTG-06 lolos review akhir Joko (26 November) dan build lokal.

### 13.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-11-26-review.md` | LOLOS. Satu bug rendah **QA-01**: bagian Rp0 ikut tampil di "Patungan jatuh tempo", **hanya lewat API langsung** (form mobile membuang bagian Rp0). Catatan non-blok: query Prisma `dueSharesForUser` belum dijalankan ke PostgreSQL asli; urutan validasi `dueDate` setelah DTO. |
| `docs/security/audit-20261126.md` | LOLOS. Fitur PTG-06 tidak menambah celah. Masih terbuka (rendah/info): D1 rantai Prisma CLI, D2 Expo tooling, S3–S7, S9, N1 (spam tagihan oleh anggota grup). |
| Review akhir Joko 26 Nov, catatan non-blok | (1) QA-01. (2) Smoke test Prisma ke PostgreSQL asli. (3) Format `home-screen.tsx:25`. (4) Mobile pakai dua sumber "hari ini". (5) Tipe `DueShare.dueStatus` dipersempit, `slice` berlebih. (6) Urutan validasi. (7) S3–S7 dan D1 tetap di backlog. |

Kesimpulan: **tidak ada bug yang bisa dirasakan pengguna lewat aplikasi.** QA-01 hanya muncul kalau seseorang memanggil API sendiri. Sisanya kerapian kode/tes dan pengerasan keamanan rendah. Semuanya tetap dicatat di backlog (13.7).

### 13.2 Riset tren singkat (3 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T13 | Mayoritas pelanggan internet rumah (80,8%) membayar Rp100–300 ribu **per bulan**. Untuk anak kos, ini tagihan patungan yang datang lagi tiap bulan dengan angka hampir sama. | [Katadata, survei APJII Juni 2026](https://katadata.co.id/digital/teknologi/6a350b4ba26a5/survei-apjii-mayoritas-warga-ri-bayar-internet-rp-100-ribu-dan-wifi-rp-300-ribu) |
| T14 | Patungan WiFi kos memicu konflik: penghuni yang tidak ikut iuran tetap memakai, dan yang bayar merasa rugi. Daftar peserta yang jelas tiap bulan penting. | [Mojok, April 2026](https://mojok.co/liputan/harian/sesal-pasang-wifi-di-kos-yang-penghuninya-nggak-tahu-diri/), [Mojok, Juli 2026](https://mojok.co/liputan/urban/derita-anak-kos-wifi-tamu-berisik-ngungsi/) |
| T15 | Penyedia internet memakai jatuh tempo tetap tiap bulan dan denda kalau telat (memperkuat T8/T9). | [Prosedur Billing 2026, bnetfit](https://bnetfit.id/public/pdf/Prosedur_Billing_Payment_2026_new.pdf) |
| T16 | Splitwise dipakai anak kos untuk patungan listrik bersama; keluhan umum split bill: yang nalangin malas menagih, teman lupa bayar, pembagian terasa tidak adil. | [kumparan](https://kumparan.com/kumparantech/5-aplikasi-split-bill-buat-patungan-bayar-yang-lebih-adil-20vU25jk1Ok), [IDN Times](https://www.idntimes.com/business/finance/split-bill-gopay-csc-02-9rvs6-52qvmg) |
| T17 | Fitur yang paling dicari di aplikasi keuangan mahasiswa tetap: pencatatan, kategori, pengingat tagihan, dan notifikasi anggaran terlampaui. | [Jurnal UIN Malang](https://urj.uin-malang.ac.id/index.php/mij/article/download/13955/5099), [Kontan, Juni 2026](https://keuangan.kontan.co.id/news/akses-finansial-digital-meluas-uatas-dan-afpi-dorong-gen-z-melek-keuangan?page=all) |

Catatan kejujuran data: T14 dan T16 liputan/artikel, bukan survei. T13 survei nasional APJII (dikutip media). Cukup untuk arah iterasi.

### 13.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. Paket perbaikan sisa (QA-01, urutan validasi, format, tipe sempit, S3–S7, D1) | Hampir tidak terasa; QA-01 tidak bisa dipicu dari aplikasi | Kecil–sedang, banyak berkas backend | Kecil (aturan bagian Rp0 di kontrak) | Ditunda, urutan pertama di backlog (13.7) |
| B. **PTG-07 Buat lagi tagihan dari tagihan lama** | Langsung terasa tiap bulan: Raka bikin "Wifi Desember" dari "Wifi November" dalam 2–3 ketukan, peserta dan cara bagi sudah terisi (T13, T14) | Kecil, **mobile saja** | **Nol**: memakai `GET` tagihan dan `POST` buat tagihan yang sudah ada | **Dipilih** |
| C. DPT-05 Tagihan rutin otomatis | Besar | Besar: penjadwal di backend, bulan pendek, idempoten, endpoint baru | Endpoint + perilaku latar belakang | Belum. PTG-07 menguji dulu apakah orang memang mengulang tagihan |
| D. KLH-03 / pengingat lokal tenggat | Sedang (T17) | Sedang, `expo-notifications`, butuh uji di HP sungguhan | Nol | Belum; uji di HP sungguhan belum pernah dilakukan |

### 13.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: PTG-07 "Buat lagi" tagihan dari tagihan lama.**

1. **Masalah bulanan yang nyata.** WiFi, listrik, dan galon datang tiap bulan dengan angka dan peserta yang hampir sama (T13). Sekarang Raka harus mengisi ulang judul, total, pembayar, peserta, cara bagi, dan tenggat setiap bulan. Makin repot, makin besar kemungkinan ia balik ke grup WhatsApp.
2. **Nyambung dengan modul yang ada.** Hanya menambah satu tombol di detail tagihan (PTG-02) dan isian awal di form yang sudah ada. Tidak ada modul atau layar baru.
3. **Paling kecil dan paling aman.** Kontrak API **tidak berubah sama sekali**: data tagihan lama sudah lengkap di `GET /v1/bills/{billId}` (judul, total, `splitMethod`, `payer`, `shares`, `dueDate`), dan tagihan baru tetap dibuat lewat `POST /v1/groups/{groupId}/bills` dengan validasi server yang sama. Backend, database, dan kontrak tidak perlu disentuh.
4. **Jembatan ke DPT-05.** Tagihan rutin otomatis butuh penjadwal di backend. PTG-07 memberi 80% manfaatnya tanpa itu, dan pengguna tetap memegang kendali (tidak ada tagihan yang muncul sendiri tanpa diperiksa, sesuai prinsip "notifikasi hanya untuk hal yang diminta").
5. **Kenapa bukan paket perbaikan dulu:** QA, Hendra, dan Joko sama-sama menyatakan sisa temuan tidak memblokir untuk pemakaian lokal, dan QA-01 tidak bisa dipicu dari aplikasi. Paket itu jadi urutan pertama backlog.

### 13.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| PTG-07a | Tombol "Buat lagi" di detail tagihan | PTG | desain, mobile |
| PTG-07b | Form tagihan baru terisi dari tagihan lama (judul, total, pembayar, peserta, cara bagi) | PTG | mobile |
| PTG-07c | Saran judul dan tenggat untuk bulan berikutnya | PTG | mobile |

Di luar lingkup iterasi ini: tagihan yang dibuat otomatis tiap bulan, menyalin ke grup lain, menyalin banyak tagihan sekaligus, mengubah tagihan yang sudah ada, perubahan apa pun di backend/kontrak/database.

#### PTG-07a · Tombol "Buat lagi" di detail tagihan

**Sebagai** penalang tagihan bulanan (Raka), **saya ingin** membuat tagihan baru dari tagihan bulan lalu **agar** tidak perlu mengisi ulang semuanya.

- Detail tagihan menampilkan tombol **"Buat lagi"** untuk pengguna yang merupakan **pembuat** (`createdBy`) **atau pembayar** (`payer`) tagihan itu. Anggota lain tidak melihat tombol ini (supaya layar mereka tetap fokus ke tombol bayar/konfirmasi).
- Tombol tampil untuk tagihan berstatus `open` maupun `settled` (yang paling sering disalin justru tagihan bulan lalu yang sudah selesai).
- Mengetuk tombol membuka form tagihan baru di **grup yang sama**, dengan isian awal dari tagihan lama (PTG-07b). **Tidak ada yang tersimpan** sebelum pengguna menekan Simpan di form.
- Tagihan lama tidak berubah sama sekali.

#### PTG-07b · Isian awal form dari tagihan lama

**Sebagai** penalang, **saya ingin** form sudah berisi data bulan lalu **agar** cukup cek, ubah angka kalau perlu, lalu simpan.

- Yang disalin: **total**, **cara bagi** (`equal`/`manual`), **pembayar**, **peserta**, dan untuk bagi manual **nominal tiap peserta**. Judul dan tenggat mengikuti PTG-07c.
- Yang **tidak** disalin: status bagian (semua bagian tagihan baru mulai dari awal sesuai PTG-02/03), tanggal dibuat, dan id.
- **Anggota yang sudah keluar grup** tidak ikut disalin. Kalau ada yang terbuang, form menampilkan catatan "N peserta lama sudah keluar grup dan tidak diikutkan".
  - Bagi rata: peserta sisa langsung dipakai.
  - Bagi manual: nominal peserta sisa tetap terisi; karena jumlahnya kini ≠ total, validasi form yang sudah ada menampilkan selisihnya dan pengguna membetulkan sendiri.
- Kalau pembayar lama sudah keluar grup, pembayar diisi pengguna yang sedang membuat (default PTG-02).
- Kalau peserta yang tersisa kurang dari 2, form tetap terbuka dengan peserta tersisa dan aturan "Peserta minimal 2 orang" (PTG-02) yang menahan simpan.
- Bagian manual bernilai Rp0 tidak disalin (sama dengan perilaku form sekarang yang membuang bagian Rp0).
- Semua aturan validasi PTG-02 dan PTG-06a tetap berlaku dan tetap dicek server.
- Setelah tersimpan, aplikasi membuka detail tagihan baru, dan daftar tagihan grup serta Beranda ikut diperbarui (sama seperti membuat tagihan biasa).
- Diberikan tagihan lama gagal dimuat (misal pengguna sudah keluar grup, server `403`/`404`), maka muncul pesan "Tagihan tidak bisa disalin" dan form tidak dibuka dalam keadaan setengah terisi.

#### PTG-07c · Saran judul dan tenggat bulan berikutnya

**Sebagai** penalang, **saya ingin** judul dan tenggat otomatis maju satu bulan **agar** tidak lupa mengganti "November" jadi "Desember".

- **Judul:** kalau judul lama memuat nama bulan Indonesia lengkap (Januari … Desember, tidak peka huruf besar/kecil, sebagai kata utuh), **nama bulan pertama** diganti bulan sesudahnya dengan gaya huruf yang sama. Kalau bulannya Desember dan langsung diikuti tahun 4 digit, tahun ikut naik. Selain itu judul disalin apa adanya. Hasil tetap dipotong maksimal 60 karakter.
  - "Wifi November" → "Wifi Desember"
  - "Kos Desember 2026" → "Kos Januari 2027"
  - "listrik maret" → "listrik april"
  - "Galon" → "Galon"
  - "Novembering" → tidak berubah (bukan kata utuh)
- **Tenggat:** kalau tagihan lama tidak punya `dueDate`, kolom tenggat kosong. Kalau punya, sarannya adalah **tanggal yang sama (hari ke-D)** di bulan **paling awal** yang (1) sesudah bulan tenggat lama dan (2) tidak sebelum hari ini (WIB). Kalau bulan itu tidak punya tanggal D, pakai tanggal terakhir bulan itu.
  - Tenggat lama 25 Nov 2026, hari ini 3 Des 2026 → **25 Des 2026**
  - Tenggat lama 2 Nov 2026, hari ini 3 Des 2026 → 2 Des sudah lewat → **2 Jan 2027**
  - Tenggat lama 25 Agu 2026, hari ini 3 Des 2026 → **25 Des 2026**
  - Tenggat lama 31 Jan 2027, hari ini 5 Feb 2027 → **28 Feb 2027**
  - Tenggat lama 31 Jan 2028, hari ini 1 Feb 2028 → **29 Feb 2028** (kabisat)
  - Hasil selalu di antara hari ini dan +366 hari, jadi selalu lolos PTG-06a. Pengguna tetap bisa mengubah atau mengosongkan tenggat.
- Judul dan tenggat hanya saran: pengguna bisa mengubah sebelum menyimpan.

### 13.6 Catatan untuk peran lain (kontrak tidak berubah)

- **Bagus (Arsitek, kontrak):** **tidak ada perubahan kontrak.** Mohon konfirmasi di `docs/02-arsitektur.md` bahwa PTG-07 cukup memakai `getBill` + `createBill` yang ada. Kalau mau, catat cara navigasinya (misal param `dariTagihan=<billId>` di rute form tagihan baru).
- **Citra (Desain):** satu tombol sekunder "Buat lagi" di detail tagihan (di bawah daftar peserta, tidak bersaing dengan tombol bayar/konfirmasi), dan satu baris catatan "N peserta lama sudah keluar grup" di form.
- **Fitri (Database), Eko (Backend):** tidak ada pekerjaan wajib. Tidak boleh ada perubahan perilaku API.
- **Dimas (Mobile):** rute form yang ada (`app/grup/[id]/tagihan-baru.tsx`) menerima param id tagihan sumber; aturan PTG-07c (geser nama bulan, hitung saran tenggat) sebagai fungsi murni di `domain/` dengan tes untuk semua contoh di atas. Pakai sumber "hari ini" yang sama dengan rentang picker tenggat (sekalian menjawab catatan Joko no. 4 untuk form ini). Sekalian rapikan format `home-screen.tsx:25` (catatan Joko no. 3) karena berkasnya mobile dan perubahannya satu baris.
- **Gilang (QA):** kasus tepi: peserta lama keluar grup (rata dan manual), pembayar lama keluar, sisa peserta < 2, tagihan `settled` disalin, tenggat 31 → bulan pendek, Desember → Januari + tahun, judul tanpa nama bulan, tagihan sumber `403/404`, anggota bukan pembuat/pembayar tidak melihat tombol.
- **Hendra (Keamanan):** tidak ada permukaan API baru. Cukup pastikan form salinan tidak mengirim field di luar `CreateBillRequest` (server menolak lewat `forbidNonWhitelisted`).
- **Indah (DevOps):** tidak ada perubahan skrip. Kalau sempat, jalankan sekali smoke test Beranda ke PostgreSQL asli (catatan Joko no. 2).

### 13.7 Backlog setelah iterasi ini (urut prioritas)

1. **Paket perbaikan kecil:** QA-01 (bagian non-pembayar Rp0 langsung `lunas` saat dibuat atau difilter `amount > 0`, plus aturannya di kontrak), urutan validasi `dueDate`, tipe `DueShare.dueStatus` dipersempit, `slice` berlebih, smoke test Prisma ke PostgreSQL asli.
2. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama.
3. DPT-05 Tagihan rutin otomatis (setelah PTG-07 dipakai dan terlihat polanya).
4. KLH-03 Pengingat lokal deadline dan tenggat, setelah aplikasi teruji di HP sungguhan.

### 13.8 Selesai jika

- Pembuat/pembayar bisa membuat tagihan baru dari tagihan lama dalam ≤ 3 ketukan (Buat lagi → cek → Simpan) bila tidak ada yang perlu diubah.
- Semua contoh judul dan tenggat di PTG-07c lolos tes mobile.
- Peserta yang sudah keluar grup tidak pernah ikut terkirim ke server.
- `contracts/openapi.yaml`, `apps/backend`, dan skema Prisma **tidak berubah**; tes backend (196) dan tes/typecheck/lint mobile tetap hijau.
