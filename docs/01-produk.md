# 01 · Produk: KosKita

> Pemilik dokumen: Rina (Product Manager) · Versi 12 · 27 Desember 2026 (Versi 1: 24 November 2026; Versi 2: 26 November 2026, bagian 12; Versi 3: 3 Desember 2026, bagian 13; Versi 4: 8 Desember 2026, bagian 14; Versi 5: 16 Desember 2026, bagian 15; Versi 6: 17 Desember 2026, bagian 16; Versi 7: 22 Desember 2026, bagian 17; Versi 8: 24 Desember 2026, bagian 18; Versi 9: 25 Desember 2026, bagian 19; Versi 10: bagian 20, Fase pematangan; Versi 11: bagian 21; Versi 12: bagian 22, Pematangan 3 bagian 1; perubahan Versi 13 ada di bagian 23, Pematangan 3 bagian 2: sesi dan teks aman)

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
| PTG-08 | Pesan tagih siap kirim ke yang belum bayar (lihat bagian 14) | PTG | Iterasi 2026-12-08 |
| PRB-01 s.d. PRB-04 | Paket perbaikan "Pesan tagih aman" (lihat bagian 15) | PTG/AKN | Iterasi 2026-12-16 |
| KLH-04 | Tandai ujian di daftar tugas (lihat bagian 16) | KLH/BRD | Iterasi 2026-12-17 |
| DPT-07 | Lanjut anggaran bulan lalu (lihat bagian 17) | DPT/BRD | Iterasi 2026-12-22 |
| PRB-05 s.d. PRB-07 | Paket perbaikan "Bulan anggaran ikut server" (lihat bagian 18) | DPT/BRD | Iterasi 2026-12-24 |
| DPT-08 | Jatah minggu ini (lihat bagian 19) | DPT/BRD | Iterasi 2026-12-25 |
| PMT-01 s.d. PMT-06 | Pematangan 1: paket pengerasan keamanan, **bukan fitur baru** (lihat bagian 20) | AKN/PTG | Pematangan 2026-12-27 |
| PMT-07 s.d. PMT-10 | Pematangan 2: smoke test Prisma ke PostgreSQL asli, **bukan fitur baru** (lihat bagian 21) | semua | Pematangan 2026-12-27 #2 |
| PMT-11 s.d. PMT-16 | Pematangan 3, bagian 1: rapikan temuan rendah dan nit, **bukan fitur baru** (lihat bagian 22) | AKN/DPT + tes | Pematangan 2026-12-27 #2 (lanjutan) |
| PMT-17 s.d. PMT-22 | Pematangan 3, bagian 2: sesi dan teks aman, **bukan fitur baru** (lihat bagian 23) | AKN/PTG + tes | Pematangan 2026-12-27 #3 |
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

---

## 14. Iterasi 2026-12-08: Pesan tagih siap kirim (PTG-08)

> Ditulis Rina, Selasa 8 Desember 2026. Iterasi kecil ketiga, setelah PTG-07 lolos review akhir ulang Joko (3 Desember) dan build lokal.

### 14.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-12-03-review.md` | LOLOS. QA-02 (emoji terbelah) dan QA-04 (isian form salinan hilang saat refetch gagal) **sudah diperbaiki** dan dikonfirmasi di review akhir ulang. Sisa: **QA-03** (server menghitung panjang judul per code point, mobile per unit UTF-16), hanya bisa terjadi lewat API langsung. |
| `docs/security/audit-20261203.md` | LOLOS. D3 (`cross-spawn`) sudah beres lewat `audit fix`. Masih terbuka, semua rendah/info: D1 (rantai Prisma CLI), D2 (`minimatch` lewat Expo, tidak bisa tanpa `--force`), S3–S7, S9, N1, N2. |
| Review akhir ulang Joko 3 Des, catatan non-blok | (1) Tes QA-02 pertama sebaiknya pakai 54 x supaya benar-benar menguji emoji terbelah setelah geser bulan. (2) QA-03 butuh keputusan Bagus di kontrak. (3) Tagihan sumber dihapus saat form salinan terbuka: perilaku sudah sesuai K33. (4) S3–S7 tetap terbuka. |
| Backlog 13.7 | QA-01 (bagian Rp0 di "Patungan jatuh tempo", hanya lewat API), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, smoke test Prisma ke PostgreSQL asli, paket pengerasan S3–S7/N1/D1, DPT-05, KLH-03. |

Kesimpulan: **tidak ada bug yang bisa dipicu dari aplikasi.** Semua sisa (QA-01, QA-03, S3–S7) hanya muncul lewat API langsung atau berupa pengerasan tingkat rendah untuk pemakaian lokal.

### 14.2 Riset tren singkat (8 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T18 | Saran keuangan anak kos 2026: patungan WiFi, galon, dan bahan masak dengan teman sekos; patungan yang **rapi dan tercatat** menjaga hubungan baik dengan teman kos. | [IDX Channel, Juli 2026](https://www.idxchannel.com/milenomic/5-tips-mengatur-keuangan-anak-kos-agar-tidak-kehabisan-uang-di-akhir-bulan) |
| T19 | Cara menagih teman yang disarankan: **tanya dengan sopan, jangan menekan, sebut batas waktu bayar yang jelas**; banyak yang telat karena memang lupa walau sudah diingatkan. | [Viva (mengutip Cermati), 2017](https://www.viva.co.id/arsip/988887-teman-anda-punya-utang-begini-cara-jitu-menagihnya?page=all) |
| T20 | Keluhan pengguna split bill: pesan WhatsApp dari aplikasi tidak memuat **rincian bagian tiap orang**, sehingga hitungan harus dikirim terpisah. Pengguna minta aplikasi menyusun rinciannya dulu sebelum dibagikan. | [Forum bunq](https://together.bunq.com/d/2984-splitting-a-bill-and-share-via-whatsapp) |
| T21 | Aplikasi patungan sejenis menjadikan **pengingat untuk tagihan yang belum dibayar** sebagai fitur utama (melacak pembayaran + kirim pengingat). | [Bill Splitter+, App Store](https://apps.apple.com/ca/app/bill-splitter/id6757307378), [PayPal Money Hub](https://www.paypal.com/uk/money-hub/article/split-payments) |
| T22 | Cekcok patungan memanas kalau pembagian terasa tidak adil; catatan pihak ketiga/aplikasi membantu meredam (memperkuat T6/T16). | [kumparan](https://kumparan.com/kumparantech/5-aplikasi-split-bill-buat-patungan-bayar-yang-lebih-adil-20vU25jk1Ok) |

Catatan kejujuran data: pencarian kali ini **tipis**. Tidak ada survei baru khusus Desember 2026. T18 artikel tips, T19 artikel lama (2017), T20 satu utas forum, T21 halaman produk. Arahnya konsisten dengan persona Raka (bagian 3) dan T16, jadi cukup untuk memilih iterasi kecil, bukan untuk klaim angka.

### 14.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. Paket perbaikan sisa (QA-01, QA-03, urutan validasi, tipe `DueShare`, nit tes Joko, S3–S7) | Tidak terasa dari aplikasi; semuanya hanya lewat API langsung atau pengerasan rendah | Sedang: backend + kontrak + mobile | Kecil, tapi QA-03 butuh keputusan aturan panjang judul | Ditunda, **dikunci jadi iterasi berikutnya** (14.7) |
| B. **PTG-08 Pesan tagih siap kirim** | Langsung menjawab keluhan inti persona Raka ("nagih satu-satu di grup WhatsApp") dan T19–T21. Melengkapi PTG-06 (tenggat) dan PTG-07 (buat lagi): tagihan dibuat cepat, punya tenggat, lalu ditagih dalam 2 ketukan | Kecil, **mobile saja**, memakai `Share` bawaan React Native yang sudah dipakai untuk kode undangan grup | **Nol**: semua data sudah ada di `GET /v1/bills/{billId}` (`shares`, `status`, `payer`, `dueDate`, `dueStatus`, `daysLeft`) dan `GET /v1/groups/{groupId}` (nama grup) | **Dipilih** |
| C. Pengingat otomatis/push ke peserta | Besar | Besar: butuh notifikasi push (layanan pihak ketiga) atau penjadwal backend | Endpoint baru | Won't untuk sekarang (bertentangan dengan aturan gratis dan lokal) |
| D. KLH-03 Pengingat lokal deadline | Sedang | Sedang, `expo-notifications`, butuh uji di HP sungguhan | Nol | Belum; uji di HP sungguhan belum pernah dilakukan |
| E. DPT-06 Target tabungan | Sedang (T5) | Sedang: tabel, endpoint, layar baru | Endpoint baru | Belum; terlalu besar untuk iterasi kecil |

### 14.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: PTG-08 "Pesan tagih siap kirim".**

1. **Menjawab masalah yang paling sering disebut sejak awal.** Raka (bagian 3) nalangin lalu nagih satu-satu. KosKita sudah tahu *siapa belum bayar*, *berapa*, dan *sampai kapan*, tapi Raka masih mengetik ulang semuanya di WhatsApp. T20 menunjukkan itu persis keluhan pengguna split bill: rincian per orang tidak ikut terkirim.
2. **Tidak memindahkan uang dan tidak mengirim apa pun sendiri.** Aplikasi hanya menyusun teks lalu membuka menu bagikan bawaan HP. Pengguna memilih sendiri mau kirim ke grup WhatsApp, chat pribadi, atau batal. Sesuai prinsip 2 dan 3 dan cocok dengan saran T19 (sopan + tenggat jelas).
3. **Paling kecil dan paling aman.** Tidak ada perubahan kontrak, backend, maupun database. Pola `Share.share` sudah dipakai di `apps/mobile/src/shared/ui/misc.tsx` untuk kode undangan grup, jadi tidak ada dependensi baru.
4. **Nyambung dengan modul yang ada.** Hanya menambah tombol di detail tagihan Patungan (PTG-03). Tidak ada layar atau modul baru.
5. **Kenapa bukan paket perbaikan dulu:** QA, Hendra, dan Joko menyatakan sisa temuan tidak memblokir dan tidak bisa dipicu dari aplikasi; QA-03 juga butuh keputusan aturan kontrak dari Bagus. **Tapi paket ini sudah tertunda tiga iterasi**, jadi aku kunci sebagai iterasi berikutnya (14.7), bukan sekadar backlog.

### 14.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| PTG-08a | Tombol "Ingatkan yang belum bayar" di detail tagihan (satu pesan untuk semua yang belum bayar) | PTG | desain, mobile |
| PTG-08b | Tombol "Ingatkan" per peserta yang belum bayar (pesan untuk satu orang) | PTG | desain, mobile |
| PTG-08c | Aturan isi pesan tagih (fungsi murni di `domain/`) | PTG | mobile |

Di luar lingkup iterasi ini: mengirim pesan otomatis, notifikasi push, menyimpan nomor HP, mencatat "terakhir diingatkan" (butuh backend), nomor rekening/e-wallet di pesan, tautan pembayaran, perubahan apa pun di backend/kontrak/database.

#### PTG-08a · Ingatkan semua yang belum bayar

**Sebagai** penalang tagihan (Raka), **saya ingin** mengirim satu pesan rapi berisi siapa saja yang belum bayar dan berapa **agar** tidak perlu mengetik ulang dan menagih satu-satu.

- Detail tagihan menampilkan tombol sekunder **"Ingatkan yang belum bayar"** hanya jika **semua** syarat ini terpenuhi:
  - pengguna adalah **pembayar** (`payer`) tagihan itu (yang uangnya ditalangi);
  - tagihan berstatus `open`;
  - ada minimal satu bagian milik peserta **selain pembayar** yang statusnya `belum_bayar`.
- Bagian `menunggu_konfirmasi` **tidak** ikut ditagih (orangnya sudah mengaku transfer; pembayar cukup mengonfirmasi atau menolak lewat PTG-03). Bagian `lunas` juga tidak.
- Mengetuk tombol membuka **menu bagikan bawaan HP** (`Share.share`) berisi teks dari PTG-08c. Tidak ada yang terkirim atau tersimpan oleh aplikasi.
- Kalau pengguna menutup menu bagikan tanpa memilih apa pun, tidak muncul pesan apa pun di layar.
- Kalau menu bagikan gagal dibuka, muncul pesan singkat "Menu bagikan tidak bisa dibuka".
- Status tagihan dan bagian tidak berubah karena tombol ini.

#### PTG-08b · Ingatkan satu orang

**Sebagai** penalang, **saya ingin** mengingatkan satu teman lewat chat pribadi **agar** tidak membuatnya malu di grup.

- Di daftar peserta detail tagihan, setiap bagian `belum_bayar` milik peserta selain pembayar mendapat tombol kecil **"Ingatkan"**, dengan syarat tampil yang sama dengan PTG-08a (pengguna = pembayar, tagihan `open`).
- Mengetuk membuka menu bagikan berisi pesan satu orang (PTG-08c).
- Tombol tidak tampil untuk bagian `menunggu_konfirmasi` (yang tampil tetap tombol Konfirmasi/Tolak PTG-03) dan `lunas`.

#### PTG-08c · Isi pesan tagih

Disusun oleh fungsi murni di mobile `domain/`, dari data `Bill` dan nama grup. **Tidak menghitung ulang status tenggat**: pakai `dueStatus` dan `daysLeft` dari server (sama seperti PTG-06b).

**Pesan semua (08a):**

```
Halo! Pengingat patungan "Wifi Desember" di grup Kos Melati:
- Nadia: Rp33.334
- Budi: Rp33.333
Jatuh tempo 25 Des 2026 (3 hari lagi).
Transfer ke Raka ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!
```

**Pesan satu orang (08b):**

```
Halo Nadia! Pengingat patungan "Wifi Desember" di grup Kos Melati: bagianmu Rp33.334.
Jatuh tempo 25 Des 2026 (3 hari lagi).
Transfer ke Raka ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!
```

> Catatan 16 Desember 2026: kalimat penutup disamakan dengan desain 9.6 dan kode (label tombol yang sebenarnya, "Aku sudah transfer"), sesuai catatan QA 8 Desember.

Aturan:
- Daftar nama mengikuti urutan `shares` dari server (urut `joinedAt`), hanya bagian `belum_bayar` selain pembayar. Nama memakai `user.name` apa adanya.
- Nominal format `Rp33.334` (titik ribuan, tanpa desimal), sama dengan format tampilan di aplikasi.
- Baris tenggat menurut `dueStatus`:
  - `none` → baris tenggat **tidak ada**.
  - `upcoming` → `Jatuh tempo 25 Des 2026.`
  - `due_soon` → `Jatuh tempo 25 Des 2026 (N hari lagi).` untuk `daysLeft` 2–3, `(besok).` untuk 1, `(hari ini).` untuk 0.
  - `overdue` → `Sudah lewat tempo N hari (jatuh tempo 25 Des 2026).` dengan N = nilai mutlak `daysLeft`.
- Nama di kalimat "Transfer ke …" memakai `payer.name`, supaya pesan tetap jelas kalau diteruskan.
- Kalau nama grup belum termuat, bagian " di grup …" dihilangkan (pesan tetap bisa dikirim).
- Judul tagihan disalin apa adanya di dalam tanda kutip (tidak dipotong).
- Tidak ada emoji tambahan, tautan, nomor rekening, email, id internal, atau data lain di luar tagihan ini.
- Contoh uji wajib:
  1. Dua peserta `belum_bayar`, satu `menunggu_konfirmasi`, satu `lunas` → pesan semua hanya berisi dua nama.
  2. `dueStatus` `none` → tanpa baris tenggat.
  3. `due_soon` dengan `daysLeft` 0, 1, 3 → "(hari ini)", "(besok)", "(3 hari lagi)".
  4. `overdue` dengan `daysLeft` −2 → "Sudah lewat tempo 2 hari (jatuh tempo …)".
  5. Nominal Rp1.500.000 dan Rp5 diformat benar.
  6. Nama grup tidak ada → tanpa " di grup …".
  7. Penentu tombol: pengguna bukan pembayar → tidak tampil; tagihan `settled` → tidak tampil; semua bagian non-pembayar `menunggu_konfirmasi`/`lunas` → tidak tampil.

### 14.6 Catatan untuk peran lain (kontrak tidak berubah)

- **Bagus (Arsitek, kontrak):** **tidak ada perubahan kontrak.** Mohon konfirmasi di `docs/02-arsitektur.md` bahwa PTG-08 cukup memakai `getBill` + `getGroup` yang ada dan `Share` bawaan React Native (tanpa dependensi baru). Kalau sempat, tulis **keputusan** untuk QA-03 (definisi "60 karakter" judul) supaya paket perbaikan iterasi berikutnya tinggal dikerjakan; perubahan kontraknya boleh menunggu iterasi itu.
- **Citra (Desain):** tombol sekunder "Ingatkan yang belum bayar" di detail tagihan (dekat daftar peserta, tidak bersaing dengan tombol Konfirmasi/Tolak), dan tombol kecil "Ingatkan" di baris peserta `belum_bayar`. Ukuran sentuh tetap ≥ 44 pt.
- **Fitri (Database), Eko (Backend):** tidak ada pekerjaan wajib. Tidak boleh ada perubahan perilaku API.
- **Dimas (Mobile):** fungsi murni pembuat pesan (semua dan satu orang) serta penentu tombol di `domain/split-bill/`, dengan tes untuk semua contoh PTG-08c. Layar hanya memanggil fungsi itu lalu `Share.share`. Format rupiah dan tanggal pakai helper yang sudah ada. Kalau sempat: ubah tes QA-02 pertama di `test/repeat-bill.test.ts` ke 54 x sesuai catatan Joko.
- **Gilang (QA):** kasus tepi: pengguna bukan pembayar, tagihan `settled`, campuran status, nama grup belum termuat, judul berisi tanda kutip/emoji, `overdue` besar (misal −40 hari), menu bagikan ditutup tanpa memilih.
- **Hendra (Keamanan):** tidak ada permukaan API baru. Pesan hanya berisi data yang sudah bisa dilihat semua anggota grup, dan pembayar sendiri yang memilih ke mana dikirim. Cukup pastikan tidak ada token, email, atau id internal di teks pesan, dan tidak ada `console.log` baru.
- **Indah (DevOps):** tidak ada perubahan skrip.

### 14.7 Backlog setelah iterasi ini (urut prioritas)

1. **Iterasi berikutnya (dikunci): paket perbaikan kecil.** QA-01 (bagian non-pembayar Rp0), QA-03 (samakan definisi 60 karakter judul, perlu keputusan Bagus), urutan validasi `dueDate`, tipe `DueShare.dueStatus` dipersempit, `slice` berlebih, smoke test Prisma ke PostgreSQL asli.
2. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama.
3. DPT-05 Tagihan rutin otomatis (setelah PTG-07 dipakai dan terlihat polanya).
4. KLH-03 Pengingat lokal deadline dan tenggat, setelah aplikasi teruji di HP sungguhan.
5. DPT-06 Target tabungan.

### 14.8 Selesai jika

- Pembayar bisa mengirim pesan tagih ke semua yang belum bayar dalam 2 ketukan (Ingatkan → pilih aplikasi), dan ke satu orang juga dalam 2 ketukan.
- Tombol tidak pernah tampil untuk bukan pembayar, tagihan `settled`, atau tagihan tanpa bagian `belum_bayar` selain pembayar.
- Semua contoh uji di PTG-08c lolos tes mobile.
- `contracts/openapi.yaml`, `apps/backend`, dan skema Prisma **tidak berubah**; tes backend (196) dan tes/typecheck/lint mobile (94 tes) tetap hijau.

---

## 15. Iterasi 2026-12-16: Paket perbaikan "Pesan tagih aman" (PRB)

> Ditulis Rina, Rabu 16 Desember 2026. Iterasi kecil keempat, setelah PTG-08 lolos review akhir Joko (8 Desember) dan build lokal. Iterasi ini memang sudah dikunci di 14.7.

### 15.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-12-08-review.md` | LOLOS. **QA-05 (sedang):** bagian Rp0 milik non-pembayar berstatus `belum_bayar`, jadi ikut "ditagih Rp0" di pesan PTG-08 (akar masalahnya QA-01 di backend). **QA-06 (rendah):** judul tagihan multi-baris diterima API dan menyisipkan baris palsu ke pesan tagih. Non-blok: tombol 08a tetap aktif saat mutasi "Tandai lunas" berjalan; contoh pesan di dokumen produk belum memakai label "Aku sudah transfer". |
| `docs/security/audit-20261208.md` | LOLOS. **R1 (sedang, baru):** teks bebas dari server (judul tagihan, nama pengguna, nama grup) disalin mentah ke pesan tagih. Anggota grup bisa menyisipkan baris palsu seperti `Transfer ke BCA 1234567890 a.n. Budi`, termasuk lewat U+2028 dan karakter bidi. Perbaikan yang diminta: `safeText` di mobile (wajib) + validator di backend (pengerasan). Sisa lama: S3–S7, S9, N1, D1, D2 (rendah/info). |
| Review akhir Joko 8 Des, catatan non-blok | Backlog **wajib** di paket berikutnya: (1) R1/QA-06: `safeText()` di mobile + aturan karakter di kontrak (Bagus) + validator `NoControlChars` di DTO (Eko). (2) QA-05/QA-01: bagian Rp0. (3) Tombol 08a nonaktif saat `change.isPending`. (4) Samakan contoh pesan di 01-produk 14.5 dan 02-arsitektur 12.4 dengan desain 9.6. |
| Backlog 14.7 | Butir 1 "paket perbaikan kecil" dikunci untuk iterasi ini: QA-01, QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice` berlebih, smoke test Prisma. |

Kesimpulan: kali ini **ada temuan yang menyentuh uang sungguhan**. R1 memang tidak bisa dipicu dari form aplikasi, tapi PTG-08 dipakai untuk menyuruh orang transfer. Kalau satu anggota iseng (atau berniat jahat) menyisipkan nomor rekening ke judul atau namanya, pesan yang dikirim Raka ke grup bisa mengarahkan teman sekos ke rekening yang salah.

### 15.2 Riset tren singkat (16 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T23 | WhatsApp dan Facebook adalah kanal yang **paling banyak dipakai untuk scam** di Indonesia (laporan November 2026). Pesan tagih PTG-08 justru dikirim lewat kanal ini. | [Bisnis.com, 22 Nov 2026](https://teknologi.bisnis.com/read/20261122/84/2023434/whatsapp-dan-facebook-jadi-kanal-yang-paling-banyak-digunakan-untuk-scam-di-indonesia), [Bisnis.com, Nov 2025](https://teknologi.bisnis.com/read/20251104/84/1926033/whatsapp-jadi-kanal-terfavorit-penjahat-untuk-lakukan-penipuan-di-indonesia) |
| T24 | Modus yang ramai di 2026: **meniru pesan resmi** (SMS bank palsu lewat fake BTS, nomor palsu, impersonasi). Saran umum: jangan percaya nomor rekening atau tautan yang datang di dalam pesan; cek lewat kanal resmi. | [Bisnis.com, Des 2025](https://finansial.bisnis.com/read/20251213/55/1937076/ojk-ingatkan-bahaya-penipuan-fake-bts), [Katadata (OJK, 5 modus terbaru)](https://katadata.co.id/finansial/keuangan/6b10b826d2f41/ojk-ungkap-5-modus-penipuan-terbaru-dari-lowongan-kerja-hingga-paylater) |
| T25 | Rekening penampung (money mule) dan pemblokiran rekening penipuan masif: per akhir Juni 2026 lebih dari 515 ribu rekening diblokir. "Transfer ke rekening yang disebut di pesan" adalah titik serang utama. | [detik Finance, 2026](https://finance.detik.com/moneter/d-8552960/ojk-bongkar-modus-tipu-tipu-nasabah-hingga-bobol-rekening), [detik Finance (money mule)](https://finance.detik.com/berita-ekonomi-bisnis/d-8563225/hati-hati-money-mule-rekening-anda-bisa-dipakai-penipu-tanpa-disadari) |
| T26 | Penipuan seputar kos sudah terjadi: pelaku mengaku pemilik kos lalu minta DP ke rekening tertentu; pencari kos palsu mengirim bukti transfer palsu. | [Suara Surabaya, 24 Nov 2026](https://www.suarasurabaya.net/?p=661521), [JatimTimes](https://jatimtimes.com/baca/291965/20230701/091100/privacy) |
| T27 | Saran keuangan anak kos 2026 tetap: patungan WiFi/galon/bahan masak, dan patungan yang **rapi dan tercatat** menjaga hubungan dengan teman kos (memperkuat T18). | [IDX Channel, Juli 2026](https://www.idxchannel.com/milenomic/5-tips-mengatur-keuangan-anak-kos-agar-tidak-kehabisan-uang-di-akhir-bulan), [RRI, 2026](https://rri.co.id/bukittinggi/ekonomi/keuangan/2559643/cara-cerdas-mengatur-keuangan-anak-kuliah-berkost-hemat) |

Catatan kejujuran data: tidak ada survei khusus soal penipuan lewat grup patungan kos. T23–T25 adalah data penipuan digital umum (media mengutip survei dan OJK), T26 liputan kasus. Cukup untuk menilai bahwa R1 layak diprioritaskan, bukan untuk klaim angka tentang KosKita.

### 15.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. **Paket perbaikan "Pesan tagih aman"** (R1/QA-06, QA-05/QA-01, tombol 08a saat mutasi, samakan dokumen) | Menutup satu-satunya temuan **sedang** yang masih terbuka (R1) di fitur yang menyuruh orang transfer (T23–T25), dan menghapus pesan "ditagih Rp0" yang memalukan | Kecil–sedang: 1 fungsi murni + 1 filter + 1 `disabled` di mobile, 1 validator + 1 aturan status di backend, 1 migrasi data kecil | **Kompatibel**: bentuk request/response tidak berubah. Hanya aturan validasi teks diperketat (form aplikasi memang tidak pernah mengirim teks multi-baris) | **Dipilih** |
| B. Paket perbaikan penuh 14.7 (A + QA-03, urutan validasi `dueDate`, tipe `DueShare`, `slice`, smoke Prisma) | A + kerapian yang tidak terasa pengguna | Sedang–besar, banyak berkas | QA-03 butuh keputusan definisi "60 karakter" | Tidak sekaligus. Sisanya jadi iterasi berikutnya (15.7) supaya iterasi ini tetap kecil |
| C. Paket pengerasan S3–S7, N1, D1 | Tidak terasa untuk pemakaian lokal | Sedang, backend | Kecil (`429`) | Backlog |
| D. Fitur baru (DPT-06 target tabungan, KLH-03 pengingat lokal) | Sedang | Sedang | Endpoint baru / butuh uji HP | Belum. Menambah fitur di atas pesan tagih yang belum aman bukan urutan yang benar |

### 15.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket perbaikan: "Pesan tagih aman" (PRB-01 s.d. PRB-04).**

1. **Risikonya nyata dan langsung soal uang.** PTG-08 menghasilkan pesan "Transfer ke Raka ya" yang dikirim lewat WhatsApp, kanal scam nomor satu (T23). Baris palsu berisi nomor rekening adalah persis pola yang diperingatkan OJK (T24, T25). Hendra menilainya **sedang**, dan Joko menandainya **wajib** di paket berikutnya.
2. **Sudah tertunda empat iterasi.** Paket perbaikan sudah dikunci di 14.7. Menunda lagi berarti backlog terus bertambah tiap kali fitur baru ditumpuk di atasnya.
3. **Kecil dan terfokus pada satu alur.** Semua butir menyentuh alur yang sama: *data tagihan → pesan tagih → dikirim ke teman*. Butir kerapian yang tidak menyentuh alur ini (QA-03, urutan validasi `dueDate`, tipe `DueShare`, `slice`, smoke Prisma) **sengaja** dipindah ke iterasi berikutnya.
4. **Kontrak tetap kompatibel.** Tidak ada field yang ditambah, dihapus, atau diganti tipe. Yang berubah hanya aturan validasi teks (lebih ketat) dan status awal bagian Rp0. Aplikasi mobile tidak pernah mengirim teks multi-baris dan sudah membuang bagian Rp0 di form, jadi perilaku dari aplikasi tidak berubah.
5. **Dua lapis pengaman.** Mobile menetralkan teks saat menyusun pesan (melindungi juga data lama yang sudah terlanjur ada di database), backend menolak teks berbahaya untuk data baru.

### 15.5 Daftar fitur iterasi

| ID | Perbaikan | Asal temuan | Modul | Pemilik utama |
|---|---|---|---|---|
| PRB-01 | Pesan tagih menetralkan teks berbahaya (`safeText`) | R1, QA-06 | PTG | mobile |
| PRB-02 | API menolak teks multi-baris/karakter tersembunyi di judul tagihan, nama grup, nama pengguna | R1, QA-06 | PTG, AKN | kontrak, backend, mobile (form) |
| PRB-03 | Bagian Rp0 tidak pernah ditagih | QA-05, QA-01 | PTG, BRD | backend, database, mobile |
| PRB-04 | Tombol "Ingatkan" nonaktif saat perubahan status bagian sedang berjalan | Catatan QA 8 Des no. 1 | PTG | mobile |

Di luar lingkup iterasi ini: QA-03 (definisi panjang judul), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice` berlebih, smoke test Prisma, S3–S7, N1, D1, D2, R2 (homoglyph/emoji mirip label). Tidak ada layar baru, field baru, atau endpoint baru.

#### PRB-01 · Pesan tagih menetralkan teks berbahaya

**Sebagai** penalang (Raka), **saya ingin** pesan tagih yang kukirim hanya berisi rincian tagihan yang benar **agar** teman sekos tidak tertipu baris palsu yang disisipkan anggota lain.

- Fungsi murni `safeText(s)` di mobile `domain/split-bill/` dipakai untuk **semua** teks bebas yang masuk pesan PTG-08: `title`, nama tiap peserta, `payer.name`, dan nama grup.
- Yang diganti **satu spasi**: `\r`, `\n`, tab, U+2028, U+2029, karakter kontrol C0 (U+0000–U+001F) dan C1 (U+007F–U+009F), serta karakter arah teks (U+200E, U+200F, U+202A–U+202E, U+2066–U+2069). Setelah itu spasi berturut-turut dirapikan jadi satu dan spasi di awal/akhir dibuang.
- Emoji dan huruf non-Latin **tetap utuh** (tidak boleh terbelah, sama seperti QA-02).
- Kalau setelah dinetralkan teksnya kosong: judul jadi `Tagihan`, nama orang jadi `Anggota`, dan nama grup dianggap tidak ada (bagian " di grup …" dihilangkan, sesuai aturan PTG-08c).
- Struktur pesan PTG-08c **tidak berubah**: pesan semua = 1 baris pembuka + N baris peserta + (0/1) baris tenggat + 1 baris penutup; pesan satu orang = 1 + (0/1) + 1. Data tidak bisa menambah baris.
- Contoh uji wajib:
  1. Nama peserta `Budi\nTransfer ke BCA 1234567890 a.n. Budi` → satu baris `- Budi Transfer ke BCA 1234567890 a.n. Budi: Rp33.333` (tetap satu baris; kelihatan janggal, tidak menyamar jadi baris resmi).
  2. Judul berisi U+2028 → tidak ada pemisah baris di pesan.
  3. Nama grup berisi U+202E (pembalik arah) → karakter itu hilang.
  4. Judul yang isinya hanya baris baru → `Tagihan`.
  5. Judul dengan emoji dan `"` → tetap utuh.
  6. Tes `itBug` R1a–R1d di `security-remind-bill.test.ts` dan QA-06 di `qa-remind-bill.test.ts` diubah jadi `it` dan lolos.
- Layar detail tagihan dan daftar lain **tidak** wajib memakai `safeText` (teks hanya tampil di HP, tidak dikirim ke luar). Boleh ditambahkan kalau murah, tapi bukan syarat selesai.

#### PRB-02 · API menolak teks multi-baris dan karakter tersembunyi

**Sebagai** anggota grup, **saya ingin** aplikasi menolak judul atau nama yang berisi baris baru dan karakter tersembunyi **agar** data baru di KosKita selalu bersih.

- Berlaku untuk: `title` saat membuat tagihan, `name` saat membuat grup, `name` saat daftar akun dan saat ubah profil.
- Karakter yang ditolak sama dengan daftar PRB-01 (baris baru, tab, U+2028/2029, C0, C1, karakter arah teks). Emoji dan huruf non-Latin tetap boleh.
- Diberikan teks berisi karakter itu, maka respons `400 VALIDATION_FAILED` dengan `details.<field>` berisi "Tidak boleh berisi baris baru atau karakter tersembunyi". Tidak ada data yang tersimpan.
- Aturan panjang yang ada (judul 3–60, nama grup 3–40, nama 2–50) tidak berubah. Pengecekan karakter jalan setelah `Trim`, seperti validasi lain.
- Data lama yang sudah terlanjur berisi karakter itu **tidak** diubah dan tetap tampil. Pengamannya ada di PRB-01.
- Mobile: kalau pengguna menempel teks berisi baris baru ke kolom judul/nama, kolom menampilkan pesan yang sama dan simpan ditolak (aturan Zod yang sama), supaya tidak perlu menunggu `400` dari server.

#### PRB-03 · Bagian Rp0 tidak pernah ditagih

**Sebagai** penalang, **saya ingin** peserta dengan bagian Rp0 tidak dianggap berutang **agar** tidak ada pesan "bagianmu Rp0" dan tagihan bisa selesai.

- Aturan baru di PTG-02/PTG-03: bagian bernominal **Rp0** milik peserta selain pembayar **otomatis berstatus `lunas`** saat tagihan dibuat, sama seperti bagian milik pembayar.
- Akibatnya, tagihan yang semua bagian non-pembayarnya Rp0 langsung `settled` saat dibuat (aturan "Selesai otomatis saat semua bagian lunas" yang sudah ada).
- **Aturan hapus tagihan** (PTG-02) disesuaikan: bagian yang `lunas` otomatis (milik pembayar dan bagian Rp0) **tidak** dihitung sebagai "sudah ada yang lunas". Pembuat tetap bisa menghapus selama belum ada bagian bernominal > 0 milik peserta lain yang `lunas`.
- Beranda "Patungan jatuh tempo" (PTG-06c) dan saldo grup (PTG-04) tidak pernah menampilkan bagian Rp0.
- Mobile tetap menyaring `amount > 0` di penentu tombol dan daftar "Ingatkan" (PTG-08), sebagai pengaman untuk data lama.
- **Data lama:** satu migrasi data kecil mengubah bagian Rp0 non-pembayar yang masih `belum_bayar`/`menunggu_konfirmasi` menjadi `lunas`, lalu menandai `settled` tagihan yang semua bagiannya kini `lunas`. Migrasi aman dijalankan dua kali (idempoten).
- Contoh uji wajib:
  1. Tagihan manual Rp20.000: Raka (pembayar) Rp20.000, Budi Rp0 → Budi `lunas`, tagihan `settled`, tombol "Ingatkan" tidak tampil.
  2. Tagihan manual Rp30.000: Raka Rp10.000, Nadia Rp20.000, Budi Rp0 → Budi `lunas`, Nadia `belum_bayar`, tagihan `open`; pesan semua hanya berisi Nadia.
  3. Tagihan contoh 2 masih bisa dihapus pembuatnya (belum ada bagian > 0 milik orang lain yang lunas).
  4. Bagian Rp0 tidak muncul di `dueShares` Beranda.
  5. Tes `BUG QA-05` di backend (`it.failing`) dan mobile (`itBug`) jadi `it` dan lolos.

#### PRB-04 · Tombol "Ingatkan" saat perubahan status berjalan

**Sebagai** penalang, **saya ingin** tidak mengirim pesan yang masih memuat orang yang baru saja kutandai lunas **agar** tidak salah tagih.

- Selama ada perubahan status bagian yang sedang berjalan di layar detail tagihan (tandai lunas, konfirmasi, tolak), tombol "Ingatkan yang belum bayar" dan semua tombol "Ingatkan" per baris **nonaktif**.
- Setelah perubahan selesai dan data tagihan dimuat ulang, tombol aktif lagi dengan daftar yang sudah baru. Kalau perubahan gagal, tombol juga aktif lagi.
- Tampilan nonaktif mengikuti gaya tombol nonaktif yang sudah ada (desain 9.6); tidak ada teks baru.

### 15.6 Catatan untuk peran lain (kontrak tetap kompatibel)

- **Bagus (Arsitek, kontrak):** tulis aturan karakter PRB-02 di kontrak tanpa mengubah bentuk skema: `description` (dan `pattern` bila linter serta `openapi-typescript` aman) di skema judul tagihan, nama grup, nama saat daftar, dan nama saat ubah profil. Tulis aturan PRB-03 (bagian Rp0 non-pembayar = `lunas`, aturan hapus) di deskripsi tagihan/bagian. Naikkan versi minor kontrak. Samakan contoh pesan di `docs/02-arsitektur.md` 12.4 dengan "Aku sudah transfer".
- **Fitri (Database):** tidak ada perubahan skema. Satu migrasi data idempoten untuk PRB-03 (bagian Rp0 lama → `lunas`, tagihan yang semuanya lunas → `settled`). Catat di `docs/04-database.md`.
- **Eko (Backend):** validator `NoControlChars` di DTO terkait, status awal bagian Rp0 di `split-bill.use-cases.ts`, sesuaikan `canDeleteBill`, pastikan query `dueShares` mengabaikan bagian Rp0. Ganti `it.failing` QA-05/QA-06 jadi `it`. Aturan di `domain/`, tanpa import framework.
- **Dimas (Mobile):** `safeText` (fungsi murni dengan tes) dipakai di `remind-bill.ts`; filter `amount > 0`; `disabled` saat mutasi (PRB-04); aturan Zod PRB-02 di form judul/nama. Aktifkan tes `itBug` R1a–R1d, QA-05, QA-06.
- **Citra (Desain):** tidak ada layar baru. Cukup konfirmasi teks pesan error PRB-02 dan gaya nonaktif PRB-04 di `docs/03-desain.md`.
- **Gilang (QA):** kasus tepi: nama/judul berisi `\r\n`, tab, U+2028, U+202E, U+200F, U+0085 (C1); teks yang kosong setelah dinetralkan; emoji gabungan (keluarga/bendera) di judul; tagihan lama yang sudah berisi baris baru; tagihan semua Rp0; migrasi dijalankan dua kali; tombol Ingatkan saat mutasi berjalan dan saat mutasi gagal.
- **Hendra (Keamanan):** verifikasi ulang bahwa R1 dan QA-06 tertutup di dua lapis (mobile untuk data lama, backend untuk data baru). R2 tetap info.
- **Indah (DevOps):** pastikan migrasi data ikut jalan lewat perintah migrasi lokal yang sudah ada; tidak ada skrip baru.

### 15.7 Backlog setelah iterasi ini (urut prioritas)

1. **Iterasi berikutnya: sisa paket kerapian.** QA-03 (samakan definisi 60 karakter judul; butuh keputusan Bagus), urutan validasi `dueDate`, tipe `DueShare.dueStatus` dipersempit, `slice` berlebih, smoke test Prisma ke PostgreSQL asli.
2. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama.
3. DPT-05 Tagihan rutin otomatis.
4. KLH-03 Pengingat lokal deadline dan tenggat, setelah aplikasi teruji di HP sungguhan.
5. DPT-06 Target tabungan.

### 15.8 Selesai jika

- Semua contoh uji PRB-01 dan PRB-03 lolos; tes `itBug`/`it.failing` untuk R1a–R1d, QA-05, dan QA-06 sudah aktif sebagai tes biasa dan hijau.
- API menolak teks multi-baris/karakter tersembunyi di empat kolom PRB-02 dengan `400 VALIDATION_FAILED`, dan tetap menerima emoji serta huruf non-Latin.
- Tagihan dengan bagian Rp0 tidak pernah memunculkan tombol "Ingatkan" atau baris "Rp0", dan bisa `settled`.
- Kontrak tidak menambah, menghapus, atau mengganti tipe field mana pun; skema Prisma tidak berubah (hanya migrasi data).
- Tes lama tetap hijau: backend (199 tes per review akhir 8 Des) dan mobile (typecheck, lint, 140 tes).

---

## 16. Iterasi 2026-12-17: Tandai ujian di daftar tugas (KLH-04)

> Ditulis Rina, Kamis 17 Desember 2026. Iterasi kecil kelima, setelah paket "Pesan tagih aman" (PRB-01 s.d. PRB-04) lolos review akhir ulang Joko (17 Desember) dan build lokal.

### 16.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Laporan QA Gilang 17 Des (review PRB-01..04) | LOLOS. **QA-07 (sedang)**, yaitu spasi ganda yang dianggap karakter tersembunyi, **sudah diperbaiki** dan dikonfirmasi di review akhir ulang. Sisa yang rendah: pesan undangan grup (`shared/ui/misc.tsx:103`) belum lewat `safeText` untuk nama grup **lama**; fokus kolom Judul di P5 tidak pindah lagi kalau error yang sama muncul dua kali; celah daftar karakter (U+061C, U+200B, U+2060, U+FEFF); migrasi Rp0 dan `amount > 0` belum dites ke PostgreSQL asli. |
| `docs/security/audit-20261217.md` | LOLOS. **R1 beres** di dua lapis. Temuan baru: R3 (info, sudah dikerjakan Dimas di review ulang) dan R4 (info: `campus`, catatan tugas, dan catatan transaksi belum memakai `NoControlChars`, tapi tidak ada korban lain). Temuan lama yang masih terbuka, semuanya rendah/info: S3–S7, S9, N1, D1, D2, R2. |
| Review akhir ulang Joko 17 Des, catatan non-blok | (1) Undangan grup tanpa `safeText`. (2) Fokus ulang di P5. (3) Celah daftar karakter, keputusan Bagus/Hendra. (4) S3–S6 dan D1 masih terbuka. |
| Backlog 15.7 | Sisa paket kerapian (QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice`, smoke Prisma), paket pengerasan, DPT-05, KLH-03, DPT-06. |

Kesimpulan: **tidak ada bug tingkat sedang ke atas yang masih terbuka.** Semua sisa temuan rendah/info. Untuk data baru, tidak ada yang bisa dipicu dari form aplikasi, dan sebagian besar cuma kerapian. Di sisi lain, **empat iterasi berturut-turut (PTG-06, PTG-07, PTG-08, PRB) semuanya di modul Patungan**, padahal modul Kuliah belum disentuh sejak MVP.

### 16.2 Riset tren singkat (17 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T28 | **Sekarang musim UAS semester gasal.** Contohnya, jadwal EAS Gasal 2026/2027 ITS untuk mata kuliah wajib (Bahasa Indonesia, Pancasila, Kewarganegaraan) jatuh pada 14–18 Desember 2026. Kampus lain menyusul sampai Januari. | [ITS, EAS Gasal 26/27 B. Indonesia](https://www.its.ac.id/pembelajaran/wp-content/uploads/sites/170/2026/12/2.-B.Indonesia_EAS-Gasal-26-27.pdf), [ITS, EAS Gasal 26/27 Pancasila](https://www.its.ac.id/pembelajaran/wp-content/uploads/sites/170/2026/12/5.-Pancasila_EAS-Gasal-26-27.pdf) |
| T29 | Kendala akademik mahasiswa yang paling sering disebut adalah **deadline tugas yang menumpuk di waktu bersamaan**. Menjelang deadline banyak yang burnout, dan anak kos sering mengerjakan dari kamar karena tidak ada ruang kerja 24 jam. | [AkuPintar](https://akupintar.id/info-pintar/-/blogs/9-hal-yang-bikin-mahasiswa-sering-begadang-calon-maba-wajib-tahu), [Mojok](https://mojok.co/liputan/sekolahan/kampus-tanpa-working-space-24-jam-susahkan-mahasiswa/) |
| T30 | Penelitian aplikasi tugas mahasiswa 2026 menilai aplikasi yang ada belum punya **pengelompokan tugas** dan pengingat yang sesuai kebutuhan mahasiswa, padahal jadwal akademik yang padat membuat risiko tenggat terlewat tinggi. Artikel kampus juga menulis panduan "mengatur deadline **dan jadwal ujian**" dalam satu aplikasi. | [Jurnal RJTI UPP, 2026](https://journal.upp.ac.id/index.php/rjti/article/download/4553/2478/16027), [Ma'soem University](https://masoemuniversity.ac.id/?p=195402) |
| T31 | Saran keuangan anak kos akhir 2026 masih seputar mencatat pengeluaran, membagi uang per minggu, dan menyisihkan tabungan di awal bulan. Semua itu sudah dilayani DPT-01..04, jadi tidak ada kebutuhan baru yang mendesak di Dompet. | [Popbela](https://www.popbela.com/career/inspiration/cara-mengatur-keuangan-bulanan-anak-kos-n3v01-00-3hqh1-x76y8b), [Bisnis.com, 12 Nov 2026](https://finansial.bisnis.com/read/20261112/55/2020896/gaji-habis-sebelum-akhir-bulan-lakukan-8-cara-ini-biar-tabungan-tetap-aman), [IDX Channel](https://www.idxchannel.com/milenomic/5-tips-mengatur-keuangan-anak-kos-agar-tidak-kehabisan-uang-di-akhir-bulan) |

Catatan kejujuran data: T28 diambil dari jadwal satu kampus (teks PDF-nya berantakan, jadi tanggal dicek dari judul dan isi berkas). T29 berupa artikel/liputan, T30 satu jurnal dan satu artikel kampus. Tidak ada survei nasional baru. Cukup untuk memilih iterasi kecil, tapi tidak untuk klaim angka.

### 16.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. Sisa paket kerapian (undangan grup `safeText`, fokus P5, QA-03, urutan validasi `dueDate`, tipe `DueShare`, `slice`, smoke Prisma) | Hampir tidak terasa, karena semuanya hanya menyangkut data lama atau pemanggilan API langsung | Sedang, tersebar di banyak berkas | Kecil, tapi QA-03 butuh keputusan aturan | Backlog urutan 1 (16.7) |
| B. **KLH-04 Tandai ujian di daftar tugas** | Langsung terasa **minggu ini** (T28): Nadia mencatat UAS di tempat yang sama dengan tugas, bisa membedakannya sekilas, dan bisa menyaring "Ujian saja" selama pekan UAS (T29, T30) | Kecil: satu field enum opsional, satu saringan opsional, dan label di mobile | **Hanya penambahan**: field opsional di request, field baru di respons, parameter query opsional | **Dipilih** |
| C. KLH-03 Pengingat lokal deadline/tenggat | Sedang–besar (T30) | Sedang: `expo-notifications`, izin notifikasi, dan uji di HP sungguhan yang **belum pernah** dilakukan | Nol | Belum, tetap menunggu uji di HP sungguhan |
| D. DPT-06 Target tabungan | Sedang (T31) | Sedang: tabel, endpoint, dan layar baru | Endpoint baru | Belum, terlalu besar untuk iterasi kecil |
| E. Paket pengerasan S3–S7, N1, D1 | Tidak terasa untuk pemakaian lokal | Sedang, di backend | Kecil (`429`) | Backlog |

### 16.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: KLH-04 "Tandai ujian" di daftar tugas.**

1. **Waktunya pas.** Pekan UAS sedang berjalan dan berlanjut sampai Januari (T28). Sekarang mahasiswa yang mencatat UAS di KosKita terpaksa memasukkannya sebagai "tugas". Akibatnya ujian tercampur dengan tugas biasa, dan setelah jam ujian lewat malah berlabel merah **"Terlambat"**, padahal ujiannya sudah diikuti. Label itu salah dan bikin panik.
2. **Menyeimbangkan produk.** Empat iterasi terakhir semuanya di Patungan. Padahal modul Kuliah adalah satu dari tiga alasan orang memakai KosKita (bagian 2), dan deadline yang menumpuk sudah tercatat sebagai sumber stres sejak riset awal (T7, T29).
3. **Nyambung, tanpa modul baru.** Ujian sama seperti tugas: sesuatu di modul Kuliah yang punya waktu. Cukup menambah **jenis** di KLH-02, tanpa layar atau modul baru. Ini sesuai prinsip "Fokus, bukan palugada".
4. **Kecil dan aman untuk kontrak.** Semua perubahannya berupa penambahan: `kind` opsional di request (bawaan `tugas`), `kind` baru di respons, dan parameter `kind` opsional di `listTasks`. Klien lama tetap jalan, dan data lama otomatis jadi `tugas`. Tidak ada teks bebas baru, jadi tidak membuka celah seperti R1.
5. **Kenapa bukan paket kerapian dulu:** QA, Hendra, dan Joko menyatakan semua sisa temuan non-blok, dan tidak ada yang tingkat sedang/tinggi. Butir yang paling dekat ke keamanan (undangan grup tanpa `safeText`) hanya berlaku untuk nama grup lama. Untuk data baru, celah itu sudah ditutup PRB-02. Butir ini kujadikan **urutan pertama backlog** (16.7).

### 16.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| KLH-04a | Pilih jenis **Tugas / Ujian** saat menambah dan mengubah item | KLH | kontrak, database, backend, mobile |
| KLH-04b | Lencana "Ujian" dan perilaku waktu yang benar untuk ujian (bukan "Terlambat") di daftar tugas dan Beranda | KLH, BRD | backend (label), mobile |
| KLH-04c | Saringan "Semua / Ujian" di daftar tugas | KLH | kontrak, backend, mobile |

Di luar lingkup iterasi ini: notifikasi/pengingat ujian (KLH-03), jenis selain dua ini (kuis, praktikum, presentasi), ruang/kursi ujian sebagai field terpisah (cukup ditulis di catatan), impor jadwal ujian dari portal kampus, hitung mundur atau mode "pekan UAS", dan perubahan apa pun di Patungan atau Dompet.

#### KLH-04a · Pilih jenis Tugas / Ujian

**Sebagai** mahasiswa di pekan UAS (Nadia), **saya ingin** mencatat ujian di tempat yang sama dengan tugas, tapi ditandai sebagai ujian, **agar** jadwal UAS dan deadline tugas terlihat dalam satu daftar tanpa tertukar.

- Form tugas (KLH-02) mendapat pilihan **Jenis**: `Tugas` (bawaan) atau `Ujian`, berupa dua tombol pilihan di bagian atas form.
- Saat jenis `Ujian` dipilih, label kolom "Deadline" berganti jadi **"Waktu ujian"**, dan contoh isian di kolom judul jadi "UAS Kalkulus". Aturan validasi **tidak berubah**: judul 3–80 karakter, waktu berupa tanggal + jam, catatan maksimal 300 karakter, mata kuliah opsional dari jadwal KLH-01. Ruang ujian cukup ditulis di catatan.
- Diberikan request tanpa `kind`, maka item disimpan sebagai `tugas` (klien lama tetap jalan).
- Diberikan `kind` selain `tugas`/`ujian`, maka respons `400 VALIDATION_FAILED` dengan `details.kind`.
- Jenis bisa diubah kapan saja lewat ubah item (KLH-02), termasuk untuk item yang sudah selesai.
- Semua item lama otomatis berjenis `tugas` dan tampil seperti sebelumnya.
- Mencentang selesai tetap satu ketukan untuk kedua jenis. Ujian dicentang setelah diikuti.

#### KLH-04b · Lencana dan perilaku waktu untuk ujian

**Sebagai** mahasiswa, **saya ingin** ujian terlihat beda dari tugas dan tidak disebut "Terlambat" **agar** tidak panik setelah ujian selesai diikuti.

- Setiap item `ujian` di daftar tugas, detail, dan Beranda menampilkan lencana **"Ujian"** di samping judul. Lencana ini netral dan warnanya beda dari lencana tenggat. Item `tugas` tidak mendapat lencana jenis, jadi tampilannya tidak berubah.
- `deadlineLabel` tetap **dihitung backend** sebagai satu-satunya sumber label:
  - Item `tugas`: aturan lama tidak berubah (`overdue` / `due_soon` / `null`).
  - Item `ujian` yang `belum`: `due_soon` kalau sekarang ≤ waktu ujian ≤ sekarang + 24 jam (tampil "Hari ini"/"Besok", sama seperti tugas), dan `null` kalau masih lebih dari 24 jam lagi. **`overdue` tidak pernah dipakai untuk ujian.**
  - Ujian `belum` yang waktunya sudah lewat: `deadlineLabel = null`. Mobile menampilkan teks netral abu-abu **"Sudah lewat, centang kalau sudah ikut"** (bukan merah). Mobile cukup membandingkan `kind = ujian` dan `deadline < sekarang` untuk teks ini. Ini bukan label tenggat baru, jadi tidak perlu enum baru.
  - Item `selesai` (kedua jenis): `null`, sama seperti sekarang.
- Urutan daftar **tidak berubah**: tab `belum` urut waktu menaik, tab `selesai` urut `completedAt` menurun. Ujian dan tugas bercampur menurut waktunya.
- Beranda (BRD-01): bagian "maksimal 3 tugas belum selesai dengan deadline terdekat" tetap memakai aturan lama. Bedanya, sekarang isinya bisa tugas **dan** ujian, dengan lencana "Ujian" di item ujian. Ujian yang waktunya **sudah lewat** tidak ikut tampil di Beranda karena tinggal dicentang saja. Tugas yang terlambat tetap ikut tampil seperti sekarang.
- Contoh uji wajib (WIB, "sekarang" = Kamis 17 Des 2026 pukul 10.00):
  1. Ujian 18 Des 08.00, `belum` → `deadlineLabel = due_soon` (tampil "Besok"), ada lencana "Ujian".
  2. Ujian 21 Des 08.00 → `null` (tampil tanggal saja).
  3. Ujian 16 Des 13.00, `belum` → `null`, mobile menampilkan "Sudah lewat, centang kalau sudah ikut", dan item ini **tidak** masuk `upcomingTasks` Beranda.
  4. Tugas 16 Des 23.59, `belum` → `overdue` ("Terlambat") dan tetap masuk Beranda (perilaku lama).
  5. Ujian tepat 17 Des 10.00 → `due_soon` ("Hari ini").
  6. Request buat item tanpa `kind` → respons `kind = tugas`.
  7. Item lama dari sebelum migrasi → `kind = tugas`.

#### KLH-04c · Saringan "Semua / Ujian"

**Sebagai** mahasiswa di pekan UAS, **saya ingin** melihat ujian saja **agar** urutan UAS cepat terlihat tanpa tertutup tugas lain.

- Layar daftar tugas mendapat saringan dengan dua pilihan: **Semua** (bawaan) dan **Ujian**. Saringan berlaku di tab "Belum" maupun "Selesai".
- API `listTasks` menerima parameter query **opsional** `kind` (`tugas` atau `ujian`). Tanpa parameter ini, perilakunya sama persis dengan sekarang (semua jenis tampil). Nilai lain → `400 VALIDATION_FAILED`. Paginasi dan urutan tidak berubah.
- Diberikan saringan Ujian dan tidak ada item, maka tampil "Belum ada ujian yang dicatat" dengan tombol "+ Tambah ujian" yang membuka form dengan jenis `Ujian` sudah terpilih.
- Pilihan saringan cukup diingat selama layar terbuka, tidak perlu disimpan ke server atau perangkat.

### 16.6 Catatan untuk peran lain (kontrak tetap kompatibel)

- **Bagus (Arsitek, kontrak):** semua perubahan berupa **penambahan**. Usulan bentuknya (keputusan akhir tetap di Bagus):
  - Skema baru `TaskKind`: `type: string, enum: [tugas, ujian]`.
  - `TaskInput.kind` dan `TaskPatch.kind`: opsional, `$ref TaskKind`, dengan bawaan `tugas` di `TaskInput`.
  - `StudyTask.kind`: `$ref TaskKind`. Boleh dimasukkan ke `required` di respons karena backend selalu mengirimnya. Tipe di kedua app perlu diregenerasi (`gen:api`).
  - Parameter query `kind` opsional di `listTasks`.
  - Perbarui deskripsi `DeadlineLabel` (ujian tidak pernah `overdue`) dan `HomeSummary.upcomingTasks` (ujian yang sudah lewat tidak ikut).
  - Naikkan versi minor kontrak (1.3.0 → 1.4.0).
- **Fitri (Database):** satu kolom enum `kind` (`tugas`, `ujian`) **NOT NULL DEFAULT `tugas`** di tabel tugas, plus migrasinya. Data lama otomatis jadi `tugas`. Pertimbangkan indeks untuk daftar `belum` per user per jenis yang diurutkan menurut waktu. Catat di `docs/04-database.md`.
- **Eko (Backend):** DTO `kind` dengan `IsIn`/`IsEnum`; aturan `deadlineLabel` per jenis sebagai fungsi murni di `domain/` (tanpa import framework); saringan `kind` di `listTasks`; Beranda membuang ujian yang sudah lewat. Tes wajib memakai tujuh contoh di KLH-04b, ditambah kasus `kind` tidak valid di body dan query.
- **Dimas (Mobile):** pilihan jenis di form (label kolom ikut berganti), lencana "Ujian", teks netral untuk ujian yang sudah lewat, saringan Semua/Ujian, dan keadaan kosong saringan. Teks petunjuk form "Deadline sudah lewat, tugas akan berlabel Terlambat" (`task-form-screen.tsx`) disesuaikan dengan jenis: untuk ujian, teks ini disembunyikan. Label tenggat tetap diambil dari `deadlineLabel` server.
- **Citra (Desain):** lencana "Ujian" yang jelas beda dari lencana tenggat ("Terlambat"/"Hari ini"/"Besok"), dua tombol pilihan jenis di form, saringan Semua/Ujian di daftar, dan satu keadaan kosong. Ukuran sentuh minimal 44 pt.
- **Gilang (QA):** kasus tepi yang perlu dicek: ujian tepat di batas 24 jam, ujian yang lewat 1 menit, tugas terlambat yang diubah jadi ujian (label merah hilang) dan sebaliknya, item `selesai` dengan saringan Ujian, paginasi dengan saringan, `kind` tidak valid di body/query, klien yang tidak mengirim `kind`, serta Beranda saat ada ujian yang sudah lewat dan tugas terlambat sekaligus.
- **Hendra (Keamanan):** tidak ada teks bebas baru dan tidak ada endpoint baru. Cukup pastikan parameter `kind` divalidasi dengan whitelist (tidak diteruskan mentah ke query) dan item tetap hanya bisa dilihat pemiliknya.
- **Indah (DevOps):** tidak ada skrip baru. Pastikan migrasi ikut jalan lewat perintah migrasi lokal yang sudah ada.

### 16.7 Backlog setelah iterasi ini (urut prioritas)

1. **Sisa paket kerapian:** pesan undangan grup lewat `safeText` (untuk nama grup lama), fokus ulang kolom Judul di P5, QA-03 (definisi 60 karakter judul; keputusan Bagus), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice` berlebih, dan smoke test Prisma ke PostgreSQL asli (termasuk migrasi Rp0 dan kolom `kind`).
2. **Keputusan kontrak (Bagus/Hendra):** tambahkan U+061C, U+200B, U+2060, U+FEFF ke daftar karakter terlarang, atau catat bahwa karakter itu sengaja diizinkan.
3. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama.
4. KLH-03 Pengingat lokal untuk deadline, tenggat, **dan ujian**, setelah aplikasi teruji di HP sungguhan.
5. DPT-05 Tagihan rutin otomatis.
6. DPT-06 Target tabungan.

### 16.8 Selesai jika

- Item bisa dibuat dan diubah sebagai Tugas atau Ujian dari aplikasi, dan item lama tampil sebagai tugas tanpa perubahan.
- Ujian tidak pernah berlabel "Terlambat", dan ujian yang sudah lewat tidak muncul di Beranda. Tugas terlambat tetap berperilaku seperti sebelumnya.
- Saringan Semua/Ujian bekerja di tab Belum dan Selesai, termasuk keadaan kosongnya.
- Tujuh contoh uji KLH-04b lolos tes backend (domain + e2e).
- Kontrak hanya bertambah (tidak ada field yang dihapus atau diganti tipe). Tes lama tetap hijau: backend 260 tes, serta mobile typecheck, lint, dan 184 tes (angka dari review akhir ulang 17 Des).

---

## 17. Iterasi 2026-12-22: Lanjut anggaran bulan lalu (DPT-07)

> Ditulis Rina, Selasa 22 Desember 2026. Iterasi kecil keenam, setelah KLH-04 "Tandai ujian" lolos review akhir ulang Joko (22 Desember) dan build lokal.

### 17.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-12-22-review.md` | LOLOS. **QA-K1 (sedang)**: saringan Ujian tidak kembali ke Semua saat K1 dibuka lagi dari Beranda. **QA-K2 (rendah)**: judul "Ubah tugas" berkedip untuk ujian saat memuat/404. **QA-K3 (rendah)**: Beranda bisa menampilkan "Sudah lewat" dari cache. Catatan: `listUpcoming` belum diuji ke PostgreSQL asli. |
| Review akhir ulang Joko 22 Des | **QA-K1, QA-K2, dan QA-K3 sudah beres**, masing-masing ada tesnya (mobile 218 tes, backend 294 tes, semua hijau). Catatan non-blok: dua baris kosong di `study-screen.tsx:27-28`, alias `TEXT` di `task-form-screen.tsx:25`, teks netral "Ubah item"/"Item ini sudah tidak ada." belum masuk desain 9.8, baris kosong `study.dto.ts:8`, ikon LJK di pilihan jenis K3, dan smoke test Prisma ke PostgreSQL asli. |
| `docs/security/audit-20261222.md` | LOLOS. Tidak ada temuan baru dari KLH-04. Masih terbuka, semuanya rendah/info: S3–S7, S9, N1, D1, D2 (sekarang 12 high di rantai tooling Expo `plist`, tidak ikut ke bundle aplikasi), R2–R4. |
| Backlog 16.7 | Sisa paket kerapian, keputusan daftar karakter, paket pengerasan, KLH-03, DPT-05, DPT-06. |
| Kode Dompet (dicek langsung) | Anggaran disimpan **per bulan**. `GET /v1/wallet/budgets/{month}` membalas `404 BUDGET_NOT_FOUND` untuk bulan tanpa anggaran, dan `PUT` hanya untuk bulan berjalan. Layar D3 (`budget-screen.tsx`) mengisi kolom dari anggaran **bulan ini saja**, jadi di bulan baru kolomnya kosong. `GET` untuk bulan lalu **sudah didukung** backend (dengan `today = null`). |

Kesimpulan: **tidak ada bug yang masih terbuka di tingkat sedang ke atas.** Ketiga temuan QA iterasi lalu sudah beres. Sisanya nit kode, satu teks desain yang tidak pernah tampil, dan pengerasan rendah/info. Di sisi lain, **modul Dompet belum pernah disentuh sejak MVP** (iterasi sebelumnya: Patungan empat kali, Kuliah sekali), dan ada masalah nyata yang akan dirasakan **semua pengguna sekaligus dalam 10 hari**: tanggal 1 Januari 2027 anggaran Desember tidak terbawa, Beranda kembali menampilkan "Atur anggaran", dan jatah harian hilang sampai pengguna mengetik ulang angkanya.

### 17.2 Riset tren singkat (22 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T32 | Saran awal bulan untuk anak kos konsisten: **tetapkan pembagian uang begitu kiriman masuk**, catat kebutuhan tetap (kos, makan, transport, pulsa) dulu, lalu bagi per minggu. Artinya momen mengatur anggaran ada di hari-hari pertama bulan, dan langkah itu harus cepat. | [Popbela](https://www.popbela.com/career/inspiration/cara-mengatur-keuangan-bulanan-anak-kos-n3v01-00-3hqh1-x76y8b), [Hipwee](https://www.hipwee.com/tips/cara-mengatur-uang-bulanan-mahasiswa/), [IDN Times](https://www.idntimes.com/life/inspiration/salsa-nurul/tips-mengelola-keuangan-mahasiswa-perantauan-belajar-budgeting-c1c2) |
| T33 | Panduan resolusi keuangan 2027 menekankan **evaluasi kondisi bulan/tahun lalu sebelum menetapkan target**, lalu anggaran bulanan yang realistis. Survei Populix yang dikutip Kontan: 77% Gen Z dan milenial berniat menabung, tapi realisasinya tidak stabil. | [Pegadaian, Resolusi Keuangan 2027](https://pegadaian.co.id/artikel/edukasi/resolusi-keuangan-2027), [Kontan, Keuangan 2027](https://momsmoney.kontan.co.id/news/keuangan-tahun-2027-ingin-lebih-aman-coba-ubah-kebiasaan-ini-dari-sekarang), [Metro TV](https://www.metrotvnews.com/read/NxGCX5Rn-ini-tips-mengelola-keuangan-jelang-2027) |
| T34 | Akhir tahun = **libur beruntun** (libur semester, Natal, tahun baru). Kontan mengingatkan rangkaian libur yang berdekatan mudah mendorong pengeluaran tak terencana, sehingga awal Januari sering dimulai dengan anggaran yang perlu disesuaikan. | [Kontan](https://insight.kontan.co.id/news/biar-enggak-boncos-meski-liburan-beruntun), [Bisnis.com](https://finansial.bisnis.com/read/20250714/55/1893007/tips-keuangan-anti-boncos-untuk-anak-kos) |
| T35 | Aplikasi pencatat keuangan mengurangi input manual lewat **transaksi/isian berulang**. Itu menunjukkan bahwa mengetik ulang angka yang sama tiap bulan dianggap gesekan yang layak dihilangkan. Keluhan spesifik "anggaran harus diisi ulang" tidak ketemu di pencarian singkat ini. | [Jurnal Teknik Informatika Petra](https://publication.petra.ac.id/index.php/teknik-informatika/article/download/11439/10049), [accurate.id](https://accurate.id/ekonomi-keuangan/aplikasi-pengatur-keuangan/) |

Catatan kejujuran data: semua temuan berupa artikel tips atau satu jurnal kampus, bukan survei baru. T35 hanya bukti tidak langsung. Argumen utama iterasi ini justru datang dari kode sendiri (17.1): reset tiap 1 Januari itu **pasti** terjadi ke semua pengguna yang sudah memakai anggaran. Riset di atas hanya menguatkan bahwa awal bulan adalah momen penting dan evaluasi bulan lalu itu berguna.

### 17.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. Sisa paket kerapian (nit Joko, teks netral 9.8, `safeText` undangan grup lama, fokus P5, QA-03, urutan validasi `dueDate`, tipe `DueShare`, `slice`, smoke Prisma) | Hampir tidak terasa. Teks netral 9.8 bahkan tidak pernah tampil dari UI | Sedang, tersebar di banyak berkas dan peran | Kecil, tapi QA-03 butuh keputusan aturan | Backlog urutan 1 (17.7) |
| B. **DPT-07 Lanjut anggaran bulan lalu** | Langsung terasa **1 Januari** oleh semua pengguna anggaran: satu ketukan dan jatah harian kembali, plus kilas bulan lalu untuk menyesuaikan angka (T32–T34) | **Kecil, hanya mobile + desain**: memakai endpoint yang sudah ada | **Nol**: tidak ada perubahan kontrak, backend, atau database | **Dipilih** |
| C. Anggaran otomatis terbawa di backend (bulan baru tanpa anggaran langsung memakai angka bulan lalu) | Sama besarnya, tanpa ketukan | Sedang: aturan baru di backend, perubahan arti `404 BUDGET_NOT_FOUND` dan `HomeSummary.budget = null` | Perilaku kontrak berubah diam-diam; klien lama bisa salah paham | Tidak. Pengguna sebaiknya **sadar** sedang memakai angka lama, apalagi setelah libur (T34) |
| D. KLH-03 Pengingat lokal | Sedang–besar | Sedang, butuh uji di HP sungguhan yang belum pernah dilakukan | Nol | Belum, tetap menunggu uji di HP |
| E. DPT-06 Target tabungan | Sedang (T33) | Sedang: tabel, endpoint, layar baru | Endpoint baru | Belum, terlalu besar untuk iterasi kecil |
| F. Paket pengerasan S3–S7, N1, D1 | Tidak terasa untuk pemakaian lokal | Sedang, di backend | Kecil (`429`) | Backlog |

### 17.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: DPT-07 "Lanjut anggaran bulan lalu".**

1. **Waktunya pas dan dampaknya pasti.** Sepuluh hari lagi bulan berganti. Semua pengguna yang memakai anggaran Desember akan melihat jatah harian hilang dari Beranda pada 1 Januari. Ini bukan dugaan, tapi perilaku kode sekarang (17.1). Jatah harian adalah jawaban untuk pertanyaan Nadia "hari ini masih boleh jajan berapa" (bagian 3), jadi hilangnya fitur ini di hari pertama bulan terasa sekali.
2. **Menyeimbangkan produk.** Dompet adalah satu dari tiga alasan orang memakai KosKita, tapi belum pernah mendapat iterasi sejak MVP.
3. **Nyambung, tanpa modul atau layar baru.** Fitur ini cuma memperbaiki alur DPT-03 yang sudah ada (form D3 dan ajakan di Beranda/Dompet). Sesuai prinsip "Fokus, bukan palugada" dan "Cepat dipakai" (bagian 4).
4. **Paling aman untuk tim.** Tidak ada perubahan kontrak, backend, atau database. Mobile cukup memanggil `GET /v1/wallet/budgets/{bulan-lalu}` yang sudah ada dan `PUT` bulan berjalan yang sudah ada. Tidak ada teks bebas baru, jadi tidak membuka celah seperti R1.
5. **Sengaja satu ketukan, bukan otomatis (opsi C).** Setelah libur beruntun (T34), angka bulan lalu belum tentu cocok. Pengguna diberi angka bulan lalu dan kilas pemakaiannya (T33), lalu memutuskan sendiri: pakai lagi atau ubah.
6. **Kenapa bukan paket kerapian dulu:** QA, Hendra, dan Joko menyatakan semua sisa temuan non-blok. Tiga temuan QA iterasi lalu sudah beres. Sisa nit tetap di urutan pertama backlog (17.7).

### 17.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| DPT-07a | Form anggaran (D3) terisi otomatis dari anggaran bulan lalu | DPT | desain, mobile |
| DPT-07b | Kilas bulan lalu di form anggaran: terpakai berapa dari berapa | DPT | desain, mobile |
| DPT-07c | Tombol satu ketukan "Pakai Rp… lagi" di ajakan anggaran Beranda dan Dompet | BRD, DPT | desain, mobile |

Di luar lingkup iterasi ini: anggaran yang terbawa otomatis tanpa ketukan (opsi C), mengatur anggaran untuk bulan depan sebelum bulannya mulai, anggaran per kategori atau per minggu, notifikasi "bulan baru, atur anggaranmu", rekap tahunan, target tabungan (DPT-06), dan perubahan apa pun di Patungan atau Kuliah.

Istilah: **bulan lalu** = satu bulan kalender WIB sebelum bulan berjalan (Januari 2027 → Desember 2026). Kalau bulan lalu tidak punya anggaran, fitur ini **tidak** mencari ke bulan-bulan sebelumnya. Perilakunya sama seperti sekarang (form kosong, ajakan biasa).

#### DPT-07a · Form anggaran terisi dari bulan lalu

**Sebagai** anak kos yang kirimannya kurang lebih sama tiap bulan (Nadia), **saya ingin** form anggaran bulan baru sudah terisi angka bulan lalu **agar** tidak perlu mengetik ulang.

- Diberikan bulan berjalan **belum** punya anggaran dan bulan lalu **punya**, ketika saya membuka D3, maka kolom "Anggaran bulan ini" sudah terisi nominal bulan lalu, dan di bawahnya tampil teks petunjuk **"Diisi dari anggaran Desember. Ubah kalau perlu."** (nama bulan mengikuti bulan lalu).
- Diberikan bulan berjalan **sudah** punya anggaran, maka D3 tetap terisi anggaran bulan ini seperti sekarang, dan teks petunjuk tidak tampil.
- Diberikan keduanya tidak punya anggaran, maka kolom kosong seperti sekarang.
- Angka isian bisa diubah bebas. Validasi tetap sama dengan DPT-03 (1–100.000.000). Tidak ada yang tersimpan sebelum saya menekan "Simpan anggaran".
- Diberikan permintaan anggaran bulan lalu **gagal karena jaringan/server** (bukan 404), maka form tetap bisa dipakai dengan kolom kosong, tanpa layar error. Fitur ini hanya bantuan, jadi tidak boleh menghalangi pengguna mengatur anggaran.

#### DPT-07b · Kilas bulan lalu di form anggaran

**Sebagai** mahasiswa yang baru lewat libur akhir tahun, **saya ingin** melihat bulan lalu saya boros atau hemat **agar** bisa memutuskan angka bulan ini dengan realistis.

- Diberikan bulan lalu punya anggaran, maka D3 menampilkan satu baris kilas (di bawah judul, di atas kolom), berdasarkan `BudgetStatus` bulan lalu dari server:
  - `overBudgetAmount > 0`: **"Desember: keluar Rp1.620.000 dari anggaran Rp1.500.000 (lebih Rp120.000)"**, dengan nada peringatan yang sama seperti label "Anggaran terlampaui".
  - selain itu: **"Desember: keluar Rp1.380.000 dari anggaran Rp1.500.000 (sisa Rp120.000)"**, dengan nada netral/positif.
- Angka diambil apa adanya dari `totalExpense`, `amount`, `remainingBudget`, dan `overBudgetAmount` server. Mobile tidak menghitung sendiri.
- Kilas tampil **baik** saat bulan berjalan sudah atau belum punya anggaran (berguna juga saat mengubah anggaran di tengah bulan).
- Diberikan bulan lalu tidak punya anggaran atau permintaannya gagal, maka baris kilas disembunyikan.
- Contoh uji wajib (WIB):
  1. Sekarang 1 Jan 2027 00.05, Desember: anggaran 1.500.000, keluar 1.620.000, Januari belum ada → kolom terisi 1.500.000, petunjuk "Diisi dari anggaran Desember", kilas "(lebih Rp120.000)".
  2. Sekarang 1 Jan 2027 00.05, Desember: anggaran 1.500.000, keluar 1.380.000 → kilas "(sisa Rp120.000)".
  3. Sekarang 31 Des 2026 23.59 → "bulan lalu" adalah **November**, bukan Desember (batas bulan WIB, bukan jam UTC perangkat).
  4. Sekarang 1 Jan 2027, Desember tidak ada anggaran, November ada → kolom kosong, tidak ada petunjuk dan kilas (tidak mencari ke November).
  5. Sekarang 10 Jan 2027, Januari sudah 1.700.000 → kolom terisi 1.700.000, tanpa petunjuk, kilas Desember tetap tampil.
  6. `GET` bulan lalu membalas 500/timeout → form normal dengan kolom kosong, tanpa kilas dan tanpa layar error.
  7. Perpindahan tahun: bulan lalu dari `2027-01` adalah `2026-12`; dari `2027-03` adalah `2027-02`.

#### DPT-07c · Tombol "Pakai lagi" di ajakan anggaran

**Sebagai** pengguna yang membuka KosKita di pagi 1 Januari, **saya ingin** mengaktifkan lagi anggaran dengan satu ketukan dari Beranda **agar** jatah harian langsung muncul.

- Ajakan anggaran yang sudah ada (Beranda B1 bagian anggaran dan Dompet saat `budget = null`) berubah **hanya jika bulan lalu punya anggaran**:
  - Teks: **"Anggaran Januari belum diatur. Desember kamu pakai Rp1.500.000."**
  - Tombol utama: **"Pakai Rp1.500.000 lagi"**. Satu ketukan langsung menyimpan anggaran bulan berjalan dengan nominal itu (`PUT` yang sudah ada), lalu menampilkan toast yang sama seperti D3 (*"Anggaran disimpan, jatah hari ini Rp…"*). Beranda dan Dompet langsung diperbarui.
  - Tombol kedua: **"Atur sendiri"**, membuka D3 (yang sudah terisi sesuai DPT-07a).
- Diberikan bulan lalu tidak punya anggaran (atau permintaannya gagal), maka ajakan tampil persis seperti sekarang ("Atur anggaran").
- Tombol utama menampilkan status memuat dan tidak bisa diketuk dua kali selama permintaan berjalan.
- **Pergantian bulan saat layar terbuka:** nominal dan nama bulan di tombol berasal dari bulan saat data dimuat. Diberikan bulan sudah berganti saat tombol diketuk (contoh: layar dibuka 31 Des 23.59, diketuk 1 Jan 00.01), maka aplikasi **tidak** boleh diam-diam menyimpan angka itu ke bulan yang tidak dimaksud. Aplikasi memuat ulang ringkasan dan menampilkan ajakan untuk bulan yang baru. Cara teknisnya diserahkan ke Dimas (misalnya mengirim bulan yang tampil di layar, lalu memperlakukan `422 MONTH_NOT_EDITABLE` sebagai "muat ulang").
- Diberikan `PUT` gagal, maka tampil pesan error yang sama seperti di D3, dan ajakan tetap ada untuk dicoba lagi.
- Tidak ada perubahan di Beranda selain bagian anggaran. Saat bulan berjalan sudah punya anggaran, Beranda tampil persis seperti sekarang.

### 17.6 Catatan untuk peran lain (kontrak tidak berubah)

- **Bagus (Arsitek, kontrak):** **tidak ada perubahan kontrak.** Semua yang dibutuhkan sudah ada: `GET /v1/wallet/budgets/{month}` untuk bulan lalu (balas `BudgetStatus` dengan `today = null`, atau `404 BUDGET_NOT_FOUND`) dan `PUT` bulan berjalan. Kalau mau, deskripsi `404` boleh ditambah kalimat "Mobile juga memakainya untuk membaca anggaran bulan lalu (DPT-07)". Ini hanya teks dan tidak menaikkan versi.
- **Fitri (Database):** tidak ada perubahan skema atau migrasi.
- **Eko (Backend):** tidak ada perubahan kode. Opsional: satu tes e2e yang memastikan `GET` anggaran untuk bulan lalu membalas 200 dengan `today = null`, termasuk perpindahan tahun (Desember dibaca saat jam tiruan menunjukkan Januari). Kalau tes ini sudah ada, cukup sebutkan di laporan.
- **Citra (Desain):** teks petunjuk di bawah kolom D3, baris kilas bulan lalu (dua nada: lebih/sisa), dan ajakan dengan dua tombol di Beranda dan Dompet. Ukuran sentuh minimal 44 pt. Sekalian, tambahkan teks netral K3 "Ubah item" / "Item ini sudah tidak ada." ke desain 9.8 (catatan non-blok Joko). Itu cuma teks dan tidak menambah kerja Dimas.
- **Dimas (Mobile):** helper murni `previousMonth(month)` di `domain/` (perpindahan tahun, tanpa import framework). Query anggaran bulan lalu dengan query key sendiri (`wallet.budget(bulanLalu)`), dan 404 dibaca sebagai `null` lewat repository yang sudah ada. Isian awal D3, baris kilas, dan ajakan dua tombol di Beranda dan Dompet. Penanganan pergantian bulan saat tombol diketuk, dan kegagalan `GET` bulan lalu yang tidak boleh memblokir form. Pakai jam WIB yang sama dengan `currentMonth()`. Jangan menghitung angka kilas sendiri. Tes wajib memakai tujuh contoh DPT-07b ditambah kasus tombol "Pakai lagi" (sukses, gagal, dan bulan berganti).
- **Gilang (QA):** kasus tepi: tengah malam pergantian bulan dan tahun WIB, jam HP yang bukan WIB, bulan lalu tanpa anggaran, `GET` bulan lalu gagal, ketuk dua kali tombol "Pakai lagi", mengubah angka isian sebelum simpan, dan Beranda/Dompet setelah "Pakai lagi" (jatah harian langsung muncul tanpa tarik untuk muat ulang).
- **Hendra (Keamanan):** tidak ada endpoint, field, atau teks bebas baru. Cukup pastikan anggaran bulan lalu tetap hanya terbaca oleh pemiliknya (isolasi `userId` di `GET` yang sudah ada).
- **Indah (DevOps):** tidak ada skrip atau migrasi baru.

### 17.7 Backlog setelah iterasi ini (urut prioritas)

1. **Sisa paket kerapian:** nit Joko (baris kosong `study-screen.tsx:27-28` dan `study.dto.ts:8`, alias `TEXT` di `task-form-screen.tsx:25`, ikon LJK di K3), pesan undangan grup lewat `safeText` untuk nama grup lama, fokus ulang kolom Judul di P5, QA-03 (definisi 60 karakter judul; keputusan Bagus), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice` berlebih, dan smoke test Prisma ke PostgreSQL asli (`listUpcoming`, migrasi Rp0, kolom `kind`).
2. **Keputusan kontrak (Bagus/Hendra):** daftar karakter terlarang (U+061C, U+200B, U+2060, U+FEFF).
3. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama, D2 ikuti patch SDK Expo stabil berikutnya (jangan `npm audit fix --force`).
4. KLH-03 Pengingat lokal untuk deadline, tenggat, dan ujian, setelah aplikasi teruji di HP sungguhan.
5. DPT-06 Target tabungan (bisa memakai kilas bulan lalu dari DPT-07b sebagai titik awal).
6. DPT-05 Tagihan rutin otomatis.

### 17.8 Selesai jika

- Pada bulan tanpa anggaran, D3 terisi angka bulan lalu beserta petunjuknya. Ajakan di Beranda dan Dompet punya tombol "Pakai Rp… lagi" yang menyimpan dalam satu ketukan, dan jatah harian langsung muncul.
- Kilas bulan lalu tampil dengan nada yang benar (lebih/sisa), dan tersembunyi kalau bulan lalu tanpa anggaran.
- Tujuh contoh uji DPT-07b dan kasus tombol "Pakai lagi" (sukses, gagal, bulan berganti) lolos tes mobile.
- Kegagalan membaca anggaran bulan lalu tidak pernah memblokir pengguna mengatur anggaran.
- **Kontrak, skema database, dan kode backend tidak berubah.** Tes lama tetap hijau: backend 294 tes, serta mobile typecheck, lint, dan 218 tes (angka dari review akhir ulang 22 Des).

---

## 18. Iterasi 2026-12-24: Paket perbaikan "Bulan anggaran ikut server" (PRB-05 s.d. PRB-07)

> Ditulis Rina, Kamis 24 Desember 2026. Iterasi kecil ketujuh, setelah DPT-07 "Lanjut anggaran bulan lalu" lolos review akhir ulang Joko (22 Desember) dan build lokal.

### 18.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Laporan QA Gilang DPT-07 (22 Des, langkah "Cari bug") | LOLOS dengan 4 bug rendah + 1 nit, semuanya di mobile. **QA-DPT07-02** dan **QA-DPT07-04** sudah beres di revisi Dimas (dibuktikan di review akhir ulang). **Masih terbuka:** **QA-DPT07-01** (jam HP lebih cepat: Dompet menawarkan "Pakai lagi" untuk bulan yang salah, 422, toast "Bulan sudah berganti" yang menyesatkan, lalu ajakan yang sama muncul lagi terus) dan **QA-DPT07-03** ("Atur sendiri" dari Beranda membuka D3 untuk bulan versi jam HP, bukan bulan versi Beranda). **Nit:** `createSingleFlight` terkunci selamanya kalau task melempar secara sinkron. |
| Review akhir Joko 22 Des + review akhir ulang ke-1 | LOLOS setelah revisi. Catatan non-blok: Dimas mengubah `qa-budget-reuse.test.ts` milik Gilang (perlu dicek Gilang), masa berlaku fokus 8 detik bisa diterima, urutan impor `budget-reuse.test.ts`, parameter `current` di `reuseOffer` yang selalu `null`, **Gilang belum menulis catatan DPT-07 di `docs/qa/`**, D1/D2 tidak berubah. |
| `docs/security/audit-20261222-dpt07.md` | LOLOS. N1 info (`pendingFocus`, sudah dibereskan dengan masa berlaku + bersih saat logout). D1, D2, R2–R4 lama, semuanya rendah/info. |
| `docs/qa/2026-12-22-review.md` (KLH-04) | Semua temuan sudah beres. Smoke test Prisma ke PostgreSQL asli masih di backlog. |
| Backlog 17.7 | Sisa paket kerapian, keputusan daftar karakter, paket pengerasan, KLH-03, DPT-06, DPT-05. |
| Kode mobile (dicek langsung) | `WalletScreen` mengambil bulan berjalan dari `container.wallet.currentMonth()` (jam HP). `BudgetScreen` (D3) membekukan `currentMonth()` saat dibuka dan **tidak menerima bulan dari layar asal**. Tombol "Atur sendiri" dan "Ubah" sama-sama hanya `router.push('/anggaran')`. Beranda sudah memakai bulan dari server (`HomeSummary.date`). Toast 422 cuma satu jenis (`MONTH_CHANGED_TOAST`). |

Kesimpulan: dua bug DPT-07 **masih terbuka**, dan dua-duanya muncul di momen yang sama dengan janji utama DPT-07, yaitu **pergantian bulan**. QA-DPT07-03 bahkan bisa terjadi tanpa pengguna mengutak-atik jam: cukup jam HP telat beberapa menit dari server saat lewat tengah malam 1 Januari. Pada saat itu pengguna paling mungkin membuka KosKita untuk mengatur anggaran baru.

### 18.2 Riset tren singkat (24 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T36 | Tips keuangan anak kos yang beredar tetap konsisten: **langkah pertama adalah menyusun anggaran bulanan**, amankan bayar kos dulu, lalu bagi uang per minggu supaya tidak habis di awal bulan. Momen paling penting tetap hari-hari pertama bulan. | [IDX Channel](https://www.idxchannel.com/milenomic/5-tips-mengatur-keuangan-anak-kos-agar-tidak-kehabisan-uang-di-akhir-bulan), [Popbela](https://www.popbela.com/career/inspiration/cara-mengatur-keuangan-bulanan-anak-kos-n3v01-00-3hqh1-x76y8b), [Katadata](https://katadata.co.id/amp/berita/lifestyle/63725026c2e97/13-cara-mengatur-keuangan-anak-kos-agar-tetap-bertahan-di-tanggal-tua/) |
| T37 | Kalender akademik 2026/2027 (contoh UGM): **heregistrasi semester genap 2–31 Januari 2027**, kuliah mulai 8 Februari. Artinya Januari adalah bulan dengan pengeluaran besar (biaya pendidikan) sekaligus bulan saat banyak mahasiswa masih libur atau pulang kampung. Anggaran Januari benar-benar perlu diatur dan tidak boleh tersandung. | [Kalender Akademik UGM 2026/2027](https://akademik.ugm.ac.id/wp-content/uploads/sites/35/2026/03/266-2026_KEPTOR_KALENDER_AKADEMIK.pdf) |
| T38 | Saran untuk masa libur: pisahkan dana kebutuhan awal semester sejak awal libur. Mahasiswa yang tidak memisahkannya sering kehabisan saldo menjelang semester baru. | [Ma'soem University](https://masoemuniversity.ac.id/?p=196228) |
| T39 | Pencarian keluhan spesifik "aplikasi keuangan salah bulan karena jam HP" **tidak menemukan hasil**. Yang ketemu cuma artikel umum soal aplikasi pencatat keuangan. | [accurate.id](https://accurate.id/ekonomi-keuangan/aplikasi-pengatur-keuangan/), [Jurnal UIN Malang](https://urj.uin-malang.ac.id/index.php/mij/article/download/13955/5099) |

Catatan kejujuran data: T36 dan T38 berupa artikel tips, dan T37 dari satu kampus (kampus lain bisa berbeda tanggal). T39 justru menunjukkan bahwa bukti eksternal untuk bug ini tidak ada. Alasan utama iterasi ini datang dari temuan QA sendiri (18.1). Riset hanya menguatkan bahwa **awal Januari 2027 adalah momen anggaran yang penting**, jadi alur DPT-07 harus mulus tepat di saat itu.

### 18.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. **Paket perbaikan "Bulan anggaran ikut server"** (QA-DPT07-01, QA-DPT07-03, nit `createSingleFlight`) | Alur DPT-07 tidak tersandung di malam 1 Januari: "Atur sendiri" membuka bulan yang benar, dan Dompet tidak lagi terjebak di ajakan bulan yang salah dengan pesan menyesatkan | **Kecil, hanya mobile + teks desain** | **Nol**: memakai `GET /v1/home/today` dan `PUT` anggaran yang sudah ada | **Dipilih** |
| B. Jatah mingguan di Dompet (T36: "bagi per minggu") | Sedang. Jatah harian DPT-03 sudah menjawab sebagian | Sedang: rumus baru di backend dan field kontrak baru | Penambahan field | Belum. Dicatat sebagai calon iterasi Dompet berikutnya (18.7) |
| C. DPT-06 Target tabungan (T38: dana awal semester) | Sedang | Sedang–besar: tabel, endpoint, dan layar baru | Endpoint baru | Belum, terlalu besar untuk iterasi kecil |
| D. KLH-03 Pengingat lokal | Sedang–besar | Sedang, butuh uji di HP sungguhan yang belum pernah dilakukan | Nol | Belum, tetap menunggu uji di HP |
| E. Sisa paket kerapian (nit Joko, `safeText` undangan grup lama, QA-03, smoke Prisma, dll.) | Hampir tidak terasa | Sedang, tersebar di banyak peran | Kecil | Backlog urutan 2 |
| F. Paket pengerasan S3–S7, N1, D1 | Tidak terasa untuk pemakaian lokal | Sedang, di backend | Kecil (`429`) | Backlog |

### 18.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket perbaikan: PRB-05 s.d. PRB-07 "Bulan anggaran ikut server".**

1. **Menutup utang iterasi lalu sebelum dipakai beneran.** DPT-07 dibuat khusus untuk 1 Januari 2027, dan itu 8 hari lagi. Dua bug yang masih terbuka ada di jalur fitur itu sendiri. Membiarkannya berarti fitur baru pertama kali dipakai semua pengguna dalam keadaan yang sudah diketahui bisa salah.
2. **Bisa terjadi tanpa utak-atik jam.** QA-DPT07-03 cukup butuh jam HP telat beberapa menit saat tengah malam, dan itu jam yang wajar untuk anak kos mengatur anggaran bulan baru. Akibatnya pengguna melihat "Anggaran Januari" di Beranda, lalu "Anggaran Desember" di layar berikutnya. Ini membingungkan, dan kalau disimpan hasilnya 422.
3. **Satu sumber kebenaran untuk "bulan ini".** Beranda sudah memakai tanggal server. Paket ini membuat Dompet dan D3 ikut aturan yang sama, jadi akar kedua bug ditutup sekaligus, bukan ditambal satu per satu.
4. **Paling aman untuk tim.** Tidak ada perubahan kontrak, backend, atau database. Tidak ada teks bebas baru dari pengguna. Server tetap jadi penjaga terakhir (`422 MONTH_NOT_EDITABLE`).
5. **Kenapa bukan fitur baru:** opsi B dan C butuh perubahan kontrak dan backend. Dengan libur Natal–tahun baru, iterasi kecil yang nol risiko kontrak lebih masuk akal. Jatah mingguan (B) jadi calon kuat iterasi Dompet berikutnya.

### 18.5 Daftar fitur iterasi

| ID | Perbaikan | Asal | Modul | Pemilik utama |
|---|---|---|---|---|
| PRB-05 | D3 membuka bulan yang dikirim layar asal ("Atur sendiri", "Ubah", ajakan lama "Atur anggaran") | QA-DPT07-03 | DPT/BRD | mobile |
| PRB-06 | Dompet memakai bulan dari server, dan pesan 422 jujur membedakan "bulan berganti" dari "jam HP tidak cocok" | QA-DPT07-01 | DPT | desain (teks), mobile |
| PRB-07 | Penjaga ketuk dua kali tidak pernah terkunci | Nit QA | DPT/BRD | mobile |

Di luar lingkup iterasi ini: mengubah label "Hari ini/Kemarin" di daftar transaksi atau batas tanggal di form transaksi (DPT-01) supaya ikut tanggal server, mengubah layar Patungan atau Kuliah, menambah endpoint "jam server", jatah mingguan, target tabungan, dan perubahan perilaku backend.

Istilah: **bulan server** = bulan dari `HomeSummary.date` (`GET /v1/home/today`, WIB). **Bulan HP** = `currentMonth()` dari jam perangkat (yang dipakai sekarang).

#### PRB-05 · D3 membuka bulan yang dimaksud layar asal

**Sebagai** anak kos yang mengatur anggaran tepat lewat tengah malam 1 Januari, **saya ingin** layar Atur anggaran menampilkan bulan yang sama dengan yang baru saja saya lihat **agar** saya tidak bingung dan tidak gagal menyimpan.

- Setiap tombol yang membuka D3 mengirim bulan yang sedang tampil di layar asal:
  - Beranda: "Atur sendiri" dan ajakan lama "Atur anggaran" → bulan dari `HomeSummary.date`.
  - Dompet: "Atur sendiri", ajakan lama "Atur anggaran", dan tombol "Ubah" di blok anggaran → bulan berjalan Dompet (PRB-06).
- D3 **membekukan** bulan kiriman itu saat dibuka (aturan K75 tetap berlaku) untuk judul, query anggaran, isian awal DPT-07a, kilas DPT-07b, dan `PUT`.
- Diberikan D3 dibuka **tanpa** bulan, atau bulannya tidak berformat `YYYY-MM` yang sah (contoh `abc`, `2027-13`), maka D3 memakai bulan server dari cache Beranda bila ada, dan kalau tidak ada, memakai bulan HP (perilaku sekarang). Tidak ada layar error.
- Mobile **tidak** menilai sendiri apakah bulan kiriman boleh diubah. Kalau bulan itu ternyata bukan bulan berjalan, server menolak dengan `422`, lalu berlaku aturan pesan di PRB-06.
- Contoh uji wajib (WIB):
  1. Server 1 Jan 2027 00.02, jam HP 31 Des 23.59. Januari belum punya anggaran, Desember 1.500.000. Beranda → "Atur sendiri" → D3 berjudul **"Anggaran Januari"**, terisi 1.500.000, petunjuk "Diisi dari anggaran Desember", kilas **Desember**. Simpan → 200, toast jatah hari ini.
  2. Sama seperti no. 1, tapi lewat ajakan lama (Desember tidak punya anggaran) → D3 "Anggaran Januari", kolom kosong, tanpa kilas.
  3. Dompet bulan berjalan Januari, sudah ada anggaran → "Ubah" → D3 "Anggaran Januari", terisi angka Januari, tanpa petunjuk.
  4. D3 dibuka dengan bulan `2026-12` pukul 31 Des 23.59, disimpan 1 Jan 00.01 → 422 → toast "Bulan sudah berganti…" (PRB-06), tidak ada `PUT` kedua.
  5. D3 dibuka tanpa bulan atau dengan bulan `abc` → judul memakai bulan server dari cache Beranda; tanpa cache → bulan HP.

#### PRB-06 · Dompet memakai bulan server dan pesan 422 yang jujur

**Sebagai** pengguna yang jam HP-nya meleset (sengaja atau tidak), **saya ingin** Dompet menunjukkan bulan yang sama dengan Beranda, dan kalau penyimpanan ditolak, diberi tahu alasan yang benar **agar** tidak terjebak mengetuk tombol yang sama berulang-ulang.

- **Bulan berjalan Dompet** = bulan server bila ringkasan Beranda sudah tersedia (dari cache atau dimuat oleh Dompet sendiri; caranya diserahkan ke Dimas). Selama belum tersedia atau gagal dimuat, pakai bulan HP seperti sekarang. Gagal memuat ringkasan Beranda **tidak boleh** memblokir Dompet atau menampilkan layar error tambahan.
- Bulan berjalan ini dipakai untuk: bulan awal Dompet, batas tombol bulan berikutnya di pemilih bulan ("tidak lewat bulan ini", DPT-02), `isCurrent` (ajakan vs "Tidak ada anggaran di bulan ini"), ajakan "Pakai lagi", dan bulan yang dikirim ke D3 (PRB-05).
- Kalau bulan server berubah saat Dompet sedang menampilkan bulan berjalan (contoh: setelah muat ulang lewat tengah malam), Dompet ikut pindah ke bulan baru. Ini perilaku yang sudah ada, hanya sumber bulannya yang berganti.
- **Pesan 422 `MONTH_NOT_EDITABLE`** (D3, ajakan Beranda, ajakan Dompet). Setelah 422 aplikasi tetap memuat ulang Dompet dan Beranda (perilaku sekarang), lalu memilih satu dari dua pesan:
  - Bulan server hasil muat ulang **berbeda** dari bulan yang dicoba disimpan → toast lama: *"Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya."*
  - Bulan server hasil muat ulang **sama** dengan bulan yang dicoba, **atau** muat ulang gagal → toast baru (teks final di Citra): *"Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, coba cek tanggal dan jam HP."*
- Tetap tidak ada `PUT` ulang otomatis ke bulan lain (K81).
- Contoh uji wajib (WIB):
  1. Server 15 Jan 2027, jam HP 1 Feb 2027, Januari sudah 1.700.000, Februari belum. Buka Dompet → menampilkan **Januari** dengan blok anggaran 1.700.000. Tidak ada ajakan "Anggaran Februari belum diatur". Tombol bulan berikutnya tidak bisa ke Februari.
  2. Sama seperti no. 1, tapi `GET /v1/home/today` gagal → Dompet tetap tampil memakai bulan HP (Februari) tanpa layar error. Ketuk "Pakai lagi" → 422 → muat ulang gagal → **toast jam HP** (bukan "Bulan sudah berganti").
  3. Server 1 Jan 00.01, ajakan di layar masih untuk Desember (dimuat 31 Des 23.59) → ketuk "Pakai lagi" → 422 → muat ulang mendapat bulan server Januari → toast "Bulan sudah berganti", lalu ajakan tergambar untuk Januari.
  4. Jam HP benar → Dompet tampil persis seperti sekarang (regresi nol).

#### PRB-07 · Penjaga ketuk dua kali tidak pernah terkunci

**Sebagai** pengguna, **saya ingin** tombol simpan anggaran tetap bisa diketuk lagi setelah ada kesalahan apa pun **agar** saya tidak perlu menutup aplikasi.

- Diberikan tugas di dalam penjaga ketuk dua kali melempar error **secara sinkron**, maka penjaga kembali bebas, dan ketukan berikutnya menjalankan tugas lagi.
- Perilaku lain penjaga tidak berubah: ketukan kedua selama tugas berjalan tetap diabaikan, dan penjaga Beranda dan Dompet tetap tidak saling mengunci.
- Contoh uji wajib: tugas pertama melempar sinkron → `run` berikutnya mengembalikan `true` dan menjalankan tugas.

### 18.6 Catatan untuk peran lain (kontrak tidak berubah)

- **Bagus (Arsitek, kontrak):** **tidak ada perubahan kontrak.** `HomeSummary.date` dan `PUT /v1/wallet/budgets/{month}` sudah cukup. Mohon catat keputusan "bulan berjalan di mobile = bulan dari `HomeSummary.date`, fallback jam HP" di arsitektur (melanjutkan K74/K75 dan risiko 15.10 no. 1), termasuk bentuk param rute bulan ke D3.
- **Fitri (Database):** tidak ada perubahan skema atau migrasi.
- **Eko (Backend):** tidak ada perubahan kode. Tes e2e bulan depan → 422 sudah ada di `qa-budget-rollover.e2e-spec.ts`. Cukup sebutkan di laporan.
- **Citra (Desain):** teks final toast 422 "jam HP" (PRB-06) di daftar teks 9.9, berdampingan dengan toast "Bulan sudah berganti". Tidak ada layar atau komponen baru.
- **Dimas (Mobile):** param rute bulan ke D3 (validasi format saja, fallback seperti PRB-05), sumber bulan berjalan Dompet dari bulan server dengan fallback jam HP, pemilihan toast 422 sesudah muat ulang, dan `createSingleFlight` yang aman dari lemparan sinkron (misalnya `Promise.resolve().then(task)`). Pastikan logika pemilihan bulan dan pesan berupa fungsi murni (di `domain/` atau helper presentasi seperti `budget-save.ts`) supaya bisa dites tanpa me-render layar. Tes wajib: semua contoh di PRB-05, PRB-06, dan PRB-07. Tes DPT-07 yang lama harus tetap hijau.
- **Gilang (QA):** (1) Tulis catatan QA di `docs/qa/` untuk iterasi ini, **dan susulkan ringkasan temuan DPT-07** (catatan non-blok Joko), lalu tambahkan keduanya ke `docs/qa/README.md`. (2) Cek ulang `qa-budget-reuse.test.ts` yang sempat diubah Dimas. (3) Kasus tepi: jam HP lebih cepat dan lebih lambat beberapa menit dan beberapa minggu, ringkasan Beranda gagal dimuat, D3 dari tautan tanpa bulan atau dengan bulan aneh, 422 berturut-turut (pesan tidak boleh "Bulan sudah berganti" kalau bulan server tidak berganti), dan regresi saat jam HP benar.
- **Hendra (Keamanan):** tidak ada endpoint, field, atau teks bebas baru. Param rute bulan hanya dipakai setelah lolos format `YYYY-MM`, dan server tetap menolak bulan yang bukan bulan berjalan. Cukup pastikan param ini tidak bisa dipakai membaca anggaran orang lain (isolasi `userId` tetap dari token).
- **Indah (DevOps):** tidak ada skrip atau migrasi baru.

### 18.7 Backlog setelah iterasi ini (urut prioritas)

1. **Jatah mingguan di Dompet** (T36): "sisa jatah minggu ini" di samping jatah harian, dihitung backend. Calon iterasi Dompet berikutnya, perlu penambahan field kontrak.
2. **Sisa paket kerapian:** nit Joko (baris kosong `study-screen.tsx:27-28` dan `study.dto.ts:8`, alias `TEXT` di `task-form-screen.tsx:25`, ikon LJK di K3, urutan impor `budget-reuse.test.ts`, parameter `current` di `reuseOffer`), pesan undangan grup lewat `safeText` untuk nama grup lama, fokus ulang kolom Judul di P5, QA-03 (definisi 60 karakter judul; keputusan Bagus), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice` berlebih, dan smoke test Prisma ke PostgreSQL asli (`listUpcoming`, migrasi Rp0, kolom `kind`).
3. **Label "Hari ini/Kemarin" dan batas tanggal transaksi ikut tanggal server** (lanjutan PRB-06, sengaja di luar lingkup iterasi ini).
4. **Keputusan kontrak (Bagus/Hendra):** daftar karakter terlarang (U+061C, U+200B, U+2060, U+FEFF).
5. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama, D2 ikuti patch SDK Expo stabil berikutnya (jangan `npm audit fix --force`).
6. KLH-03 Pengingat lokal untuk deadline, tenggat, dan ujian, setelah aplikasi teruji di HP sungguhan.
7. DPT-06 Target tabungan (T38: dana awal semester).
8. DPT-05 Tagihan rutin otomatis.

### 18.8 Selesai jika

- "Atur sendiri", "Atur anggaran", dan "Ubah" membuka D3 untuk bulan yang sama dengan layar asal. Contoh PRB-05 no. 1 menampilkan "Anggaran Januari" dengan isian dan kilas Desember.
- Dompet menampilkan bulan server saat ringkasan Beranda tersedia, dan tetap jalan memakai jam HP saat ringkasan gagal dimuat.
- 422 memunculkan toast "Bulan sudah berganti" hanya kalau bulan server memang berganti. Kalau tidak, muncul toast "cek tanggal dan jam HP".
- `createSingleFlight` tidak terkunci setelah lemparan sinkron.
- Semua contoh uji PRB-05, PRB-06, dan PRB-07 lolos tes mobile. Catatan QA DPT-07 dan iterasi ini ada di `docs/qa/`.
- **Kontrak, skema database, dan kode backend tidak berubah.** Tes lama tetap hijau: backend unit 308 dan e2e 198 tes, serta mobile typecheck, lint, dan 266 tes (angka dari review akhir ulang 22 Des).

---

## 19. Iterasi 2026-12-25: Jatah minggu ini (DPT-08)

> Ditulis Rina, Jumat 25 Desember 2026. Iterasi kecil kedelapan, setelah paket PRB-05 s.d. PRB-07 lolos QA, audit keamanan, review akhir Joko, dan build lokal (24 Desember).

### 19.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| `docs/qa/2026-12-24-review.md` | LOLOS. Tidak ada bug kritis/tinggi. Sisa: **QA-PRB-01** (rendah: GET helper 422 yang gagal membuat Beranda jadi ErrorPanel dan toast salah pilih; butuh jaringan putus tepat di antara dua GET lokal), **QA-PRB-02** (nit: `serverMonthOf` menerima `2027-01-99`; server selalu mengirim tanggal sah), info I-1 (deep link bulan jauh) dan I-2 (D2 Ringkasan masih jam HP). |
| `docs/security/audit-20261224.md` | LOLOS. H1 info (deep link bulan jauh, server tetap menolak 422), N1 info, D1/D2 rendah (tooling), S3–S7/S9/R2–R4 lama. Tidak ada yang wajib untuk iterasi berikutnya. |
| Review akhir Joko 24 Des, catatan non-blok | (1) QA-PRB-01, perlu persetujuan Bagus karena menyentuh K93. (2) QA-PRB-02. (3) `home-screen.tsx` memakai `data.date.slice(0, 7)`, sebaiknya lewat `serverMonthOf`. (4) H1/I-1. (5) I-2. (6) Toast 6 detik belum ada. (7) D1/D2. |
| Backlog 18.7 | Urutan 1: **jatah mingguan di Dompet** (T36), calon iterasi Dompet berikutnya. |
| Kontrak 1.4.1 (dicek langsung) | `BudgetStatus` punya `today` (`DailyAllowance`, nullable, hanya bulan berjalan). Pola yang sama bisa dipakai untuk minggu tanpa memecah klien lama. |

Kesimpulan: **tidak ada bug yang dirasakan pengguna dalam pemakaian normal.** Semua sisa temuan rendah/nit/info dan butuh kondisi langka (jaringan putus di jeda milidetik, tanggal server rusak, deep link buatan). Dua iterasi terakhir (PRB-01..04 dan PRB-05..07) sudah berupa paket perbaikan, jadi giliran nilai baru untuk pengguna, selama tetap kecil dan nyambung dengan modul yang ada.

### 19.2 Riset tren singkat (25 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T40 | Tips anak kos yang paling sering muncul: setelah bayar kebutuhan tetap, **pecah sisa anggaran per minggu** (contoh Rp1,2 juta → Rp300 ribu/minggu), lalu **evaluasi tiap akhir minggu**. Sebagian menyarankan tarik tunai seminggu sekali. | [Popbela](https://www.popbela.com/career/inspiration/cara-mengatur-keuangan-bulanan-anak-kos-n3v01-00-3hqh1-x76y8b), [Viva](https://www.viva.co.id/arsip/807176-cara-hemat-atur-keuangan-untuk-anak-kos), [Momsmoney](https://momsmoney.kontan.co.id/news/tips-menghemat-pengeluaran-anak-kos-biar-uang-aman-sampai-akhir-bulan-1), [IDX Channel](https://www.idxchannel.com/milenomic/5-tips-mengatur-keuangan-anak-kos-agar-tidak-kehabisan-uang-di-akhir-bulan) |
| T41 | "Uang saku cepat habis sebelum akhir bulan" masih disebut tantangan utama mahasiswa (Desember 2026), dengan penyebab pembelian kecil berulang dan impulsif. | [RCTI+/iNews, Des 2026](https://www.rctiplus.com/news/detail/inews/5531219/uang-saku-cepat-habis--ovo-ajak-mahasiswa-belajar-atur-keuangan-sejak-kuliah), [Bisnis.com, Des 2026](https://finansial.bisnis.com/read/20261203/55/2026622/belum-punya-gaji-mahasiswa-tetap-perlu-mengatur-keuangan-sejak-dini) |
| T42 | Liputan mahasiswa Jogja dengan uang bulanan sekitar Rp1 juta: ada yang sampai melewatkan makan demi bertahan sampai akhir bulan. Makan adalah pos terbesar (26%, survei UPN "Veteran" Jogja + BI, 2024). | [Mojok, Feb 2026](https://mojok.co/liputan/harian/mahasiswa-jogja-mau-menabung-tapi-harus-irit/), [Katadata](https://katadata.co.id/indepth/opini/6b18bba55984f/siapa-yang-sanggup-kuliah-dengan-perut-kosong) |

Catatan kejujuran data: T40 berupa artikel tips gaya hidup (contoh nominal berbeda-beda), T41 liputan berita, T42 liputan + satu survei regional 2024. Tidak ketemu survei 2026 yang mengukur kapan uang mahasiswa habis. Cukup untuk arah iterasi, bukan untuk klaim angka.

### 19.3 Pilihan yang dipertimbangkan

| Opsi | Nilai buat pengguna | Ukuran kerja | Risiko kontrak | Keputusan |
|---|---|---|---|---|
| A. **DPT-08 Jatah minggu ini** | Langsung menjawab T40: Nadia melihat "sisa minggu ini" di Beranda/Dompet. Jatah harian sering terasa terlalu ketat (sehari jajan lebih langsung "terlampaui"); jatah minggu memberi ruang tanpa kehilangan kendali | **Kecil**: satu objek hitungan backend, tampil di dua blok yang sudah ada | **Penambahan saja**: satu field opsional nullable di `BudgetStatus` | **Dipilih** |
| B. Paket kerapian sisa (QA-PRB-01, QA-PRB-02, `slice`, H1) | Hampir tidak terasa; kondisi langka | Kecil, mobile, tapi QA-PRB-01 butuh keputusan Bagus soal K93 | Nol | Backlog urutan 2 (19.7) |
| C. DPT-06 Target tabungan | Sedang | Sedang–besar: tabel, endpoint, layar baru | Endpoint baru | Belum |
| D. KLH-03 Pengingat lokal | Sedang–besar | Sedang, butuh uji di HP sungguhan | Nol | Belum, tetap menunggu uji HP |
| E. Paket pengerasan S3–S7, D1 | Tidak terasa untuk pemakaian lokal | Sedang, backend | Kecil | Backlog |

### 19.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu fitur: DPT-08 Jatah minggu ini.**

1. **Cara anak kos mengatur uang memang per minggu** (T40), sedangkan KosKita baru punya per bulan dan per hari. Minggu adalah satuan yang dipakai di tips, saat tarik tunai, dan saat evaluasi.
2. **Menambal kelemahan jatah harian.** Jatah harian bagus untuk "hari ini boleh jajan berapa", tapi satu hari bayar galon atau fotokopi langsung bikin label "terlampaui" muncul, padahal minggunya masih aman. Jatah minggu menjawab "minggu ini masih aman nggak".
3. **Nyambung dengan modul yang ada.** Masuk ke Dompet (DPT-03) dan Beranda (BRD-01), tanpa layar, tabel, atau modul baru. Sesuai prinsip "Fokus, bukan palugada".
4. **Kecil dan aman untuk kontrak.** Hitungan memakai data yang sudah ada (anggaran + transaksi pengeluaran). Kontrak cuma bertambah satu field opsional; klien lama tetap jalan. Tidak ada input teks baru dari pengguna, jadi permukaan keamanan tidak bertambah.
5. **Tepat waktu.** 1 Januari 2027 (7 hari lagi) adalah awal bulan anggaran baru sekaligus bulan heregistrasi (T37). Minggu pertama Januari 2027 hanya 3 hari (Jumat 1 s.d. Minggu 3), jadi aturan "minggu dipotong batas bulan" langsung teruji di dunia nyata.
6. **Kenapa bukan paket kerapian dulu:** semua sisa temuan rendah/nit/info, sudah dinyatakan tidak memblokir oleh Gilang, Hendra, dan Joko, dan dua iterasi terakhir sudah berupa perbaikan. Paket itu naik ke backlog urutan 2 dengan isi yang jelas.

### 19.5 Daftar fitur iterasi

| ID | Fitur | Modul | Pemilik utama |
|---|---|---|---|
| DPT-08a | Hitungan jatah minggu ini di backend (`BudgetStatus.week`) | DPT | kontrak, backend |
| DPT-08b | Baris "Minggu ini" di blok anggaran Dompet | DPT | desain, mobile |
| DPT-08c | Baris "Minggu ini" di kartu anggaran Beranda | BRD | desain, mobile |

Di luar lingkup iterasi ini: anggaran mingguan yang diatur terpisah (jatah minggu selalu turunan anggaran bulanan), pilihan minggu mulai hari Minggu, riwayat/grafik per minggu, pengingat akhir minggu, mengubah rumus jatah harian DPT-03, dan semua item paket kerapian di 19.7.

Istilah: **minggu kalender** = Senin s.d. Minggu, WIB. **Potongan minggu** = bagian minggu kalender yang jatuh di bulan anggaran (minggu yang melintasi pergantian bulan dipotong di tanggal 1 dan di akhir bulan).

#### DPT-08a · Hitungan jatah minggu ini (backend)

**Sebagai** anak kos yang membagi uang per minggu, **saya ingin** tahu jatah minggu ini dan sisanya **agar** bisa mengerem lebih awal sebelum uang habis di akhir bulan.

- Dihitung backend (WIB) hanya untuk **bulan berjalan** yang punya anggaran; selain itu `week = null` (sama seperti `today`).
- **Rumus** (semua bilangan bulat rupiah):
  - `weekStart = max(Senin minggu ini, tanggal 1 bulan ini)`
  - `weekEnd = min(Minggu minggu ini, tanggal terakhir bulan ini)`
  - `weekDays = weekEnd − weekStart + 1` (1–7)
  - `daysLeftFromWeekStart = tanggal terakhir bulan − weekStart + 1`
  - `spentBeforeWeek` = total pengeluaran bulan ini bertanggal `< weekStart`
  - `weekAllowance = max(0, floor((amount − spentBeforeWeek) × weekDays / daysLeftFromWeekStart))`
  - `spentThisWeek` = total pengeluaran bertanggal `weekStart` s.d. hari ini (termasuk hari ini)
  - `remainingThisWeek = max(0, weekAllowance − spentThisWeek)`
  - `overWeekAmount = max(0, spentThisWeek − weekAllowance)`
  - `daysLeftInWeek = weekEnd − hari ini + 1` (1–7)
- Artinya jatah minggu **dibekukan di awal potongan minggu**: pengeluaran di hari-hari minggu ini tidak mengecilkan jatah minggu ini (beda dengan jatah harian yang dihitung ulang tiap hari). Yang mengubahnya hanya perubahan anggaran atau perubahan transaksi bertanggal sebelum `weekStart`, dan hitungan langsung menyesuaikan (sama seperti DPT-03).
- Pemasukan tidak memengaruhi jatah (sama seperti DPT-03).
- Jatah harian DPT-03 **tidak berubah** sama sekali.
- **Contoh uji wajib** (WIB):
  1. Anggaran Januari 2027 Rp1.550.000. Hari ini Jumat 1 Jan, belum ada pengeluaran sebelumnya, hari ini keluar Rp20.000. Potongan minggu 1–3 Jan (`weekDays` 3, `daysLeftFromWeekStart` 31) → `weekAllowance` 150.000, `spentThisWeek` 20.000, `remainingThisWeek` 130.000, `daysLeftInWeek` 3.
  2. Lanjutan no. 1. Hari ini Rabu 6 Jan, pengeluaran 1–3 Jan total 200.000, pengeluaran 4–6 Jan total 100.000. Potongan 4–10 Jan (7 hari, `daysLeftFromWeekStart` 28) → `weekAllowance` floor(1.350.000 × 7 / 28) = 337.500, `remainingThisWeek` 237.500, `daysLeftInWeek` 5.
  3. Sama dengan no. 2, lalu anggaran diubah jadi Rp1.830.000 → `weekAllowance` 407.500, `remainingThisWeek` 307.500.
  4. Anggaran Desember 2026 Rp1.500.000. Hari ini Selasa 29 Des, pengeluaran 1–27 Des total 1.300.000, pengeluaran 28–29 Des total 250.000. Potongan 28–31 Des (4 hari, `daysLeftFromWeekStart` 4) → `weekAllowance` 200.000, `remainingThisWeek` 0, `overWeekAmount` 50.000, `daysLeftInWeek` 3.
  5. Anggaran Rp1.500.000, pengeluaran sebelum `weekStart` sudah 1.600.000, minggu ini keluar 30.000 → `weekAllowance` 0, `remainingThisWeek` 0, `overWeekAmount` 30.000 (tidak pernah negatif).
  6. Pembulatan: anggaran Januari 2027 Rp1.000.000, 1 Jan → floor(1.000.000 × 3 / 31) = 96.774.
  7. Minggu penuh: anggaran Februari 2027 Rp1.000.000, Senin 1 Feb → potongan 1–7 Feb, `weekAllowance` 250.000.
  8. Hari Minggu: Minggu 27 Des 2026 → potongan 21–27 Des, `daysLeftInWeek` 1.
  9. Bulan lampau atau bulan tanpa anggaran → `week = null` (bulan tanpa anggaran tetap `budget = null` seperti sekarang).
  10. Transaksi bertanggal di luar bulan berjalan tidak ikut dihitung; transaksi pengguna lain tidak ikut dihitung.

#### DPT-08b · Baris "Minggu ini" di Dompet

**Sebagai** pengguna, **saya ingin** melihat sisa jatah minggu ini di blok anggaran Dompet **agar** bisa evaluasi tanpa menghitung manual.

- Blok anggaran Dompet bulan berjalan menampilkan baris baru di bawah jatah harian, contoh: **"Minggu ini (4–10 Jan): sisa Rp237.500 dari Rp337.500 · 5 hari lagi"**.
- Diberikan `overWeekAmount > 0`, maka tampil label "Lewat jatah minggu ini Rp…" (warna sama dengan label terlampaui yang sudah ada), bukan angka negatif.
- Diberikan `weekAllowance = 0` karena anggaran bulan sudah terlampaui, maka baris tetap tampil "Jatah minggu ini Rp0" tanpa teks tambahan; label "Anggaran terlampaui Rp…" yang sudah ada sudah menjelaskan.
- Diberikan `week = null` (bulan lampau, atau server lama yang belum mengirim field ini), maka baris **disembunyikan**, tanpa error.
- Semua angka dari server apa adanya; mobile tidak menghitung ulang.
- Rentang tanggal memakai `weekStart`–`weekEnd` dari server, jadi minggu terpotong tampil jujur (contoh "1–3 Jan", "28–31 Des").

#### DPT-08c · Baris "Minggu ini" di Beranda

**Sebagai** anak kos, **saya ingin** Beranda menunjukkan sisa jatah minggu ini **agar** sekali lihat tahu hari ini dan minggu ini masih aman atau tidak.

- Kartu anggaran Beranda (BRD-01 bagian a) mendapat satu baris ringkas di bawah jatah harian: **"Minggu ini sisa Rp237.500"**, atau "Lewat jatah minggu ini Rp…" bila `overWeekAmount > 0`.
- Ketuk kartu tetap membuka Dompet seperti sekarang (tidak ada tujuan baru).
- `week = null` → baris disembunyikan. Beranda tetap ringkas: tidak ada kartu atau bagian baru.
- Ajakan DPT-07 ("Pakai Rp… lagi") dan ajakan "Atur anggaran" tidak berubah.

### 19.6 Catatan untuk peran lain (kontrak tetap kompatibel)

- **Bagus (Arsitek, kontrak):** **penambahan saja**, naik ke 1.5.0. Usulan (keputusan akhir di Bagus): skema baru `WeeklyAllowance` dengan `weekStart`, `weekEnd` (`format: date`), `daysLeftInWeek` (1–7), `spentBeforeWeek`, `weekAllowance`, `spentThisWeek`, `remainingThisWeek`, `overWeekAmount` (semua `Rupiah`), dan rumus 19.5 di `description`-nya. Tambahkan `BudgetStatus.week: WeeklyAllowance | null` **tanpa** memasukkannya ke `required`, supaya klien dan tes lama tetap valid. Mohon catat "minggu = Senin–Minggu WIB, dipotong batas bulan" sebagai keputusan arsitektur.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Mohon cek indeks transaksi yang ada (user + tanggal) cukup untuk dua jumlah tambahan (`< weekStart` dan `weekStart..hari ini`), cukup ditulis di laporan.
- **Eko (Backend):** fungsi murni di `domain/` untuk rumus minggu (tanpa import framework), pakai helper `common/time/wib.ts`. Isi `week` di semua tempat `BudgetStatus` dikirim (`GET /v1/wallet/budgets/{month}`, `PUT` anggaran, `GET /v1/home/today`). Tes wajib: semua contoh 19.5 DPT-08a, plus regresi `today` dan tes lama tetap hijau. Hindari overflow: `(amount − spentBeforeWeek) × 7` maksimal 700.000.000, masih aman di integer 32-bit.
- **Citra (Desain):** teks final baris "Minggu ini" di Dompet dan Beranda, label "Lewat jatah minggu ini", dan format rentang tanggal minggu terpotong. Hati-hati kata **"Minggu"** yang bisa berarti hari Minggu atau satu minggu; usulanku "Minggu ini (4–10 Jan)" dan "5 hari lagi", tanpa menyebut nama hari. Tidak ada layar atau komponen baru.
- **Dimas (Mobile):** `gen:api` ulang, tampilkan baris dari `budget.week` di Dompet dan Beranda, sembunyikan saat `null`/tidak ada. Pemilihan teks (sisa vs lewat) sebagai fungsi murni di `domain/` supaya bisa dites tanpa render. Jangan hitung minggu di HP.
- **Gilang (QA):** kasus tepi: minggu yang melintasi pergantian bulan (28 Des–3 Jan), Minggu malam 23.59 vs Senin 00.00 WIB, ubah/hapus transaksi bertanggal sebelum `weekStart` (jatah minggu berubah) vs bertanggal minggu ini (jatah tetap, sisa berubah), anggaran diubah tengah minggu, anggaran terlampaui, Februari 28 hari, dan klien lama tanpa field `week`.
- **Hendra (Keamanan):** tidak ada endpoint, input, atau teks bebas baru. Cukup pastikan dua jumlah tambahan tetap difilter `userId` dari token.
- **Indah (DevOps):** tidak ada skrip atau migrasi baru.

### 19.7 Backlog setelah iterasi ini (urut prioritas)

1. **Paket kerapian Beranda/Dompet (mobile):** QA-PRB-01 (cadangan `getQueryData` atau `home.getToday()` tanpa menulis error ke cache; perlu persetujuan Bagus soal K93), QA-PRB-02 (regex `YYYY-MM-DD` di `serverMonthOf`), `home-screen.tsx` pakai `serverMonthOf` alih-alih `slice(0, 7)`, H1/I-1 (batasi param bulan D3 ke bulan server ±1), toast 6 detik untuk 422 (butuh opsi durasi di `useToast`).
2. **Sisa paket kerapian lama:** nit Joko (baris kosong `study-screen.tsx:27-28` dan `study.dto.ts:8`, alias `TEXT` di `task-form-screen.tsx:25`, ikon LJK di K3, urutan impor `budget-reuse.test.ts`, parameter `current` di `reuseOffer`), `safeText` untuk nama grup lama di pesan undangan, fokus ulang kolom Judul di P5, QA-03 (definisi 60 karakter judul), urutan validasi `dueDate`, tipe `DueShare.dueStatus`, dan smoke test Prisma ke PostgreSQL asli.
3. **Label "Hari ini/Kemarin", batas tanggal transaksi, dan D2 Ringkasan ikut tanggal server** (lanjutan PRB-06, I-2).
4. **Keputusan kontrak (Bagus/Hendra):** daftar karakter terlarang (U+061C, U+200B, U+2060, U+FEFF).
5. **Paket pengerasan:** S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S6 CORS default lokal, S5 batas gagal per email, S7 `helmet`, N1 throttle buat tagihan, D1 naikkan Prisma bersama-sama, D2 ikuti patch SDK Expo stabil berikutnya (jangan `npm audit fix --force`).
6. KLH-03 Pengingat lokal untuk deadline, tenggat, ujian, dan (baru) evaluasi akhir minggu, setelah aplikasi teruji di HP sungguhan.
7. DPT-06 Target tabungan (T38: dana awal semester).
8. DPT-05 Tagihan rutin otomatis.

### 19.8 Selesai jika

- `BudgetStatus.week` terisi untuk bulan berjalan yang punya anggaran, dan `null` untuk bulan lampau, di `GET`/`PUT` anggaran dan `GET /v1/home/today`.
- Semua contoh uji DPT-08a no. 1–10 lolos tes backend (unit untuk rumus, e2e untuk respons API).
- Dompet dan Beranda menampilkan baris "Minggu ini" sesuai DPT-08b/08c, termasuk label lewat jatah, dan menyembunyikannya saat `week` tidak ada.
- Kontrak hanya bertambah (1.5.0), `week` tidak masuk `required`, tidak ada migrasi database.
- Tes lama tetap hijau: backend unit + e2e (308 + 198 tes per QA 24 Des), mobile typecheck, lint, dan 313 tes.

---

## 20. Fase pematangan, Iterasi 2026-12-27: Paket pengerasan keamanan (PMT-01 s.d. PMT-06)

> Ditulis Rina, Minggu 27 Desember 2026. Iterasi pertama **fase pematangan** (keputusan Lead PM, 27 Des 2026): KosKita dimatangkan dulu sebelum pindah ke super app lain. **Selama fase ini tidak ada fitur baru.** Kontrak API harus tetap kompatibel.

### 20.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Backlog 19.7 | Urutan lama: kerapian Beranda/Dompet, nit lama, tanggal server, karakter terlarang, paket pengerasan, lalu fitur. Urutan ini **diganti** oleh urutan Lead PM (20.3). |
| `docs/qa/2026-12-25-review.md` | LOLOS, tanpa bug. Info: I-1 (5 query agregat tanpa transaksi baca), I-2 (backend belum punya skrip `lint`), I-3 (skenario 18.8 belum diuji di HP). |
| `docs/security/audit-20261225.md` dan `audit-20261222.md` | LOLOS. Masih terbuka: **S3** (refresh token curian yang dipakai lagi tidak memicu pencabutan), **S4** (`/auth/refresh` tanpa throttle), **S5** (batas login hanya per IP), **S6** (`CORS_ORIGINS` kosong memantulkan origin apa pun), **S7** (tanpa `helmet`), **N1** (anggota grup bisa spam tagihan), S9, D1, D2, R2–R4, W1, W2. |
| Review akhir Joko 25 Des, catatan non-blok | (1) W1/I-1 query tanpa transaksi baca, perlu keputusan Bagus. (2) W2 `maxWorkers: 1` untuk e2e. (3) `WeekRow` merakit ulang kalimat `weekDetailText`, cek `week` dobel. (4) Skrip `lint` backend. (5) Skenario 18.8 belum diuji di HP. |
| Kode (dicek langsung, 27 Des) | `apps/backend/src/main.ts`: `enableCors({ origin: origins.length > 0 ? origins : true })`, belum ada `helmet`. `auth.controller.ts`: `register` dan `login` pakai `ThrottlerGuard`, `refresh` **tidak**. `prisma-auth.repositories.ts`: token yang `usedAt` terisi cukup ditolak (`return null`), tanpa pencabutan sesi lain. `split-bill.controller.ts`: throttle hanya untuk gabung grup. **Mobile** `apps/mobile/src/data/api/client.ts` `doRefresh`: `if (!res.ok) return false`, artinya respons apa pun selain 2xx dari `/auth/refresh` (termasuk 429 dan 5xx) langsung menghapus sesi. |
| `infra/docker-compose.yml` | Sudah ada layanan `db` (PostgreSQL 17) dan `backend`. Bahan untuk butir pematangan 2. |

Kesimpulan: semua butir paket keamanan **masih terbuka di kode**, dan ada satu jebakan yang belum pernah dicatat: kalau S4 dipasang tanpa menyentuh mobile, refresh yang kena 429 akan membuat pengguna ter-logout. Ini harus ikut dalam paket.

### 20.2 Riset singkat (27 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T43 | Pola umum rotasi refresh token: token lama tidak berlaku setelah dipakai, dan kalau token yang **sudah diputar** muncul lagi, itu dianggap tanda pencurian lalu sesi terkait dicabut. Pengguna asli cukup masuk ulang. Kasus tepi utamanya permintaan bersamaan dari klien yang sama. | [Auth0, Refresh Token Rotation](https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation), [Auth0 blog](https://auth0.com/blog/refresh-token-security-detecting-hijacking-and-misuse-with-auth0/) |
| T44 | OWASP Top 10 2025 (A07) menyarankan membatasi atau memperlambat login gagal, tapi hati-hati jangan sampai jadi celah DoS. Contoh praktik: sekitar 5 gagal per akun dalam 10–15 menit, dipasangkan dengan batas per IP, karena batas per IP saja kalah oleh banyak alamat. | [OWASP A07:2025](https://owasp.org/Top10/2025/A07%5F2025-Authentication%5FFailures/), [OWASP Credential Stuffing Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html), [Arcjet](https://arcjet.com/learn/secure-login-pages) |
| T45 | Sepanjang 2026, keluhan "akun dibobol" di aplikasi keuangan Indonesia terus muncul (GoPay sampai menyiapkan ganti saldo, kasus "DANA QR", APK palsu). Pengguna makin peka soal keamanan akun, walau KosKita tidak memindahkan uang. | [Bisnis.com, Jan 2026](https://finansial.bisnis.com/read/20260107/563/1943119/akun-kena-bobol-gopay-siapkan-fitur-ganti-saldo), [Bisnis.com, Sep 2026](https://finansial.bisnis.com/read/20260923/563/2006594/dana-buka-suara-soal-marak-pembobolan-kartu-kredit-via-dana-qr), [Bisnis.com, Apr 2026](https://teknologi.bisnis.com/read/20260402/84/1964011/hindari-8-kebiasaan-ini-permudah-peretas-membobol-mobile-banking) |

Catatan kejujuran data: T43 dari dokumentasi vendor (bukan OWASP langsung). Angka "5 gagal" di T44 adalah contoh praktik umum, bukan angka wajib OWASP. T45 berupa liputan berita. Cukup untuk menentukan perilaku, bukan untuk klaim.

### 20.3 Urutan pematangan dari Lead PM dan pilihan iterasi ini

| Paket | Isi | Keputusan |
|---|---|---|
| **1. Pengerasan keamanan** | S3, S4, S5, S6, S7, N1 | **Dipilih, dikerjakan utuh di iterasi ini** |
| 2. Smoke test Prisma ke PostgreSQL asli | Lewat `infra/docker-compose.yml` bila Docker ada; kalau tidak, skrip + langkah di `docs/cara-menjalankan.md`, dicatat "belum teruji" | Iterasi pematangan berikutnya |
| 3. Sisa kerapian dan bug QA/review | Paket Beranda/Dompet ikut tanggal server, nit Joko, keputusan karakter terlarang | Sesudah paket 2 |
| 4. Kesiapan tes di HP sungguhan | Panduan Expo Go + daftar cek manual untuk Lead PM | Terakhir |

### 20.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: pengerasan keamanan S3, S4, S5, S6, S7, dan N1, sekaligus.**

1. **Urutan pertama dari Lead PM.** Lead PM menaruh paket ini di prioritas 1, dan semua butirnya sudah tertunda sejak 24 November (lima audit berturut-turut).
2. **Tidak dipecah, karena kecil dan sejenis.** Keenamnya ada di backend, polanya mirip (throttle, guard, konfigurasi `main.ts`), dan tidak ada yang butuh migrasi database. Kalau dipecah, QA, audit, dan review harus diulang untuk hal yang sama. Satu paket = satu putaran uji.
3. **Menutup jebakan logout di mobile.** S4 menambah kemungkinan 429 di `/auth/refresh`. Mobile sekarang menganggap semua refresh gagal = sesi habis. Jadi paket ini **wajib** menyertakan perbaikan kecil di `doRefresh` (PMT-02b). Tanpa ini, pengerasan justru merusak pengalaman pengguna.
4. **Bukan fitur baru.** Tidak ada layar, field data, atau endpoint baru. Yang berubah hanya perilaku keamanan dan respons `429` yang sudah ada skemanya (`TooManyRequests`).
5. **Tetap kompatibel.** Kontrak hanya bertambah respons `429` di dua operasi (`refreshTokens`, `createBill`). Klien lama tetap jalan.
6. **Kenapa D1 (naikkan Prisma) tidak ikut:** tidak ada di daftar paket 1 dari Lead PM, risikonya beda (bisa merusak build), dan cocok dikerjakan bareng smoke test PostgreSQL di paket 2 supaya langsung teruji ke database asli.

### 20.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-01 | Deteksi pemakaian ulang refresh token | S3 | backend |
| PMT-02a | Throttle `POST /v1/auth/refresh` | S4 | kontrak, backend |
| PMT-02b | Mobile tidak menghapus sesi saat refresh kena 429/5xx | jebakan S4 | mobile |
| PMT-03 | Batas login gagal per email | S5 | backend |
| PMT-04 | CORS default ke daftar asal lokal | S6 | backend, devops (`.env.example`) |
| PMT-05 | Header keamanan `helmet` | S7 | backend |
| PMT-06 | Throttle buat tagihan per pengguna | N1 | kontrak, backend, mobile (pesan) |

Di luar lingkup iterasi ini: D1, D2, S9 (HTTPS), R2–R4, W1/I-1, W2, skrip `lint` backend, semua butir paket 2–4, verifikasi email, 2FA, notifikasi "ada login baru", layar daftar perangkat. Tidak ada layar, field, endpoint, atau migrasi baru.

#### PMT-01 · Deteksi pemakaian ulang refresh token (S3)

**Sebagai** pengguna yang refresh token-nya dicuri, **saya ingin** sesi saya dicabut begitu token lama dipakai lagi **agar** pencuri tidak bisa terus masuk ke akun saya.

- Diberikan refresh token yang **sudah pernah ditukar** (`usedAt` terisi), ketika token itu dikirim lagi ke `POST /v1/auth/refresh`, maka server **mencabut semua refresh token aktif milik pengguna itu** (semua perangkat) dan membalas `401 UNAUTHENTICATED`, sama persis dengan respons token tidak sah sekarang (tidak membocorkan bahwa deteksi terpicu).
- Setelah itu, refresh token terbaru yang dipegang pencuri **maupun** pengguna asli sama-sama ditolak `401`. Pengguna asli diarahkan ke layar Masuk dengan pesan yang sudah ada "Sesi berakhir, silakan masuk lagi".
- Token yang sudah **dicabut lewat Keluar** (`revokedAt`) atau **kedaluwarsa** yang dikirim lagi: tetap `401`, **tanpa** mencabut sesi lain (itu bukan tanda pencurian).
- Token acak yang tidak ada di database: tetap `401`, tanpa efek samping.
- Tidak ada jeda toleransi (grace window). Alasannya: mobile sudah menjalankan satu refresh untuk semua permintaan bersamaan (`refreshOnce`). Risiko yang diterima: kalau aplikasi mati tepat setelah server memutar token tapi sebelum token baru tersimpan, pengguna harus masuk ulang. Jarang dan aman.
- Access token yang sudah terbit tetap berlaku sampai masa berlakunya habis (pendek). Tidak ada daftar hitam access token di iterasi ini.
- **Tanpa migrasi database:** pencabutan per pengguna memakai kolom yang sudah ada (`revokedAt`). Tidak perlu kolom "family".
- Contoh uji wajib:
  1. Masuk → dapat R1. Refresh dengan R1 → dapat R2. Refresh lagi dengan R1 → `401`. Refresh dengan R2 → `401`.
  2. Pengguna punya dua sesi (HP A: RA, HP B: RB). Reuse terdeteksi di sesi A → RB juga ditolak `401`.
  3. Keluar dengan R1, lalu refresh dengan R1 → `401`. Sesi lain milik pengguna yang sama **tetap** bisa refresh.
  4. Reuse pada pengguna X tidak mencabut sesi pengguna Y.

#### PMT-02a · Throttle `/v1/auth/refresh` (S4)

- `POST /v1/auth/refresh` dibatasi **30 permintaan per menit per IP** (bisa diatur lewat env, default 30/60 detik).
- Melewati batas → `429 TOO_MANY_REQUESTS` dengan skema `TooManyRequests` yang sudah ada di kontrak.
- Batas ini **terpisah** dari batas login/register (bucket sendiri), jadi refresh normal tidak menghabiskan jatah login dan sebaliknya.
- Contoh uji: 30 refresh dalam satu menit dari satu IP tidak ada yang `429`; permintaan ke-31 `429`; login dari IP yang sama tetap jalan.

#### PMT-02b · Mobile tidak menghapus sesi saat refresh kena 429/5xx

**Sebagai** pengguna, **saya ingin** tetap masuk kalau server sedang sibuk sebentar **agar** tidak perlu mengetik kata sandi lagi hanya karena gangguan sesaat.

- Di `doRefresh` (`apps/mobile/src/data/api/client.ts`): **hanya** respons `401` (dan `400`, token rusak) dari `/auth/refresh` yang dianggap sesi habis → hapus sesi + layar Masuk, seperti sekarang.
- Respons `429` atau `5xx` dari `/auth/refresh`: sesi **tidak dihapus**, permintaan asal gagal dengan error biasa. Untuk `429` pesan yang dipakai: "Terlalu banyak percobaan. Coba lagi sebentar." (pesan `429` yang sudah ada). Untuk `5xx`: pesan error server yang sudah ada. Pengguna bisa tarik untuk muat ulang nanti.
- Jaringan putus saat refresh: perilaku tetap seperti sekarang (error jaringan, sesi tidak dihapus).
- Pemisahan status ke "sesi habis / sementara" dibuat sebagai fungsi murni supaya bisa dites tanpa jaringan.
- Contoh uji: refresh dibalas 429 → token di penyimpanan tetap ada, `onSessionExpired` tidak terpanggil; refresh dibalas 401 → token dihapus dan `onSessionExpired` terpanggil sekali; refresh dibalas 503 → sesi tetap.

#### PMT-03 · Batas login gagal per email (S5)

**Sebagai** pengguna, **saya ingin** akun saya tidak bisa ditebak kata sandinya berulang-ulang dari banyak alamat **agar** akun tetap aman walau penyerang ganti-ganti IP.

- Hitungan per **email yang dinormalkan** (trim + huruf kecil, sama dengan normalisasi login sekarang), **bukan** per IP. Batas per IP yang sudah ada **tetap jalan**; ini lapis tambahan.
- **5 kali gagal** (`401 INVALID_CREDENTIALS`) untuk email yang sama dalam **15 menit** → percobaan login berikutnya untuk email itu dibalas `429 TOO_MANY_REQUESTS` sampai 15 menit sejak gagal pertama di jendela itu lewat. Angka bisa diatur lewat env (default 5 / 15 menit).
- Saat terkunci, **kata sandi benar pun dibalas `429`** (kalau tidak, penyerang tahu tebakannya benar).
- Login **berhasil** sebelum mencapai batas me-reset hitungan email itu.
- Perilaku **sama** untuk email yang terdaftar dan yang tidak terdaftar (tidak membuka celah cek email).
- Pesan di mobile: pakai pesan `429` yang sudah ada. Tidak ada teks baru yang menyebut "akun dikunci" (supaya tidak memberi tahu penyerang).
- Penyimpanan hitungan boleh di memori proses (backend lokal satu proses). Konsekuensi yang diterima: hitungan hilang kalau backend restart. Dicatat di laporan backend.
- Register tidak ikut dihitung.
- Contoh uji wajib:
  1. 5 kali sandi salah untuk `nadia@kampus.ac.id` → percobaan ke-6 (sandi benar) `429`.
  2. Jam tiruan maju 15 menit → login benar berhasil `200`.
  3. 4 kali salah lalu 1 kali benar → hitungan reset; 4 kali salah lagi masih `401`, bukan `429`.
  4. `Nadia@Kampus.ac.id ` (huruf besar + spasi) dihitung sama dengan `nadia@kampus.ac.id`.
  5. Email A terkunci tidak memengaruhi login email B dari IP yang sama (selama batas per IP belum habis).
  6. Email yang tidak terdaftar: 5 gagal → `429` juga.

#### PMT-04 · CORS default ke daftar asal lokal (S6)

- Kalau `CORS_ORIGINS` kosong atau tidak diisi, backend **tidak lagi memantulkan origin apa pun**. Default diganti ke daftar asal lokal untuk Expo web: `http://localhost:8081` dan `http://127.0.0.1:8081`.
- Kalau `CORS_ORIGINS` diisi, hanya daftar itu yang dipakai (perilaku sekarang).
- Nilai `*` di `CORS_ORIGINS` tidak boleh membuka semua origin (abaikan atau tolak saat start dengan pesan jelas; keputusan Eko, tulis di laporan).
- Aplikasi di HP (Expo Go / build native) tidak mengirim header `Origin`, jadi **tidak terpengaruh**. Permintaan tanpa `Origin` (HP, `curl`, tes Supertest) tetap dilayani.
- `apps/backend/.env.example` dan `docs/cara-menjalankan.md` menjelaskan default ini dan cara menambah origin.
- Contoh uji: preflight dari `http://localhost:8081` → header `Access-Control-Allow-Origin` berisi origin itu; dari `http://evil.example` → tanpa header izin; tanpa `Origin` → `200` biasa.

#### PMT-05 · Header keamanan `helmet` (S7)

- Backend memakai `helmet` (gratis, lisensi MIT) dengan pengaturan bawaan, dipasang sekali di `main.ts` / `app.setup.ts` supaya tes e2e ikut memakainya.
- `x-powered-by` tetap mati.
- Semua respons JSON dan kode status **tidak berubah**; hanya header yang bertambah.
- Contoh uji: `GET /v1/health` punya header `x-content-type-options: nosniff` dan tidak punya `x-powered-by`; seluruh tes e2e lama tetap hijau.

#### PMT-06 · Throttle buat tagihan per pengguna (N1)

**Sebagai** anggota grup, **saya ingin** grup kos tidak bisa dibanjiri tagihan palsu oleh satu orang **agar** daftar tagihan tetap bisa dipercaya.

- `POST /v1/groups/{groupId}/bills` dibatasi **20 tagihan per 10 menit per pengguna** (dihitung dari `userId` di token, bukan IP; bisa diatur lewat env).
- Alasan angka: Raka yang paling rajin pun membuat beberapa tagihan per bulan (wifi, galon, listrik, ditambah "Buat lagi" PTG-07). 20 per 10 menit tidak akan pernah tersentuh pemakaian normal, tapi menghentikan spam otomatis.
- Melewati batas → `429 TOO_MANY_REQUESTS`.
- Mobile: form tagihan menampilkan pesan `429` yang sudah ada sebagai toast/error form, **isian form tidak hilang**, tombol simpan bisa dicoba lagi.
- Batas ini tidak memengaruhi endpoint tagihan lain (tandai lunas, konfirmasi, hapus, daftar).
- Contoh uji: pengguna A membuat 20 tagihan dalam 10 menit → ke-21 `429`; pengguna B di grup yang sama tetap bisa membuat tagihan; setelah jam tiruan maju 10 menit, A bisa lagi.

### 20.6 Catatan untuk peran lain (kontrak tetap kompatibel)

- **Bagus (Arsitek, kontrak):** **penambahan saja**, usul naik ke **1.5.1** (atau 1.6.0, keputusan Bagus). Tambahkan respons `'429': $ref TooManyRequests` di `refreshTokens` dan `createBill`. Perbarui `description` `refreshTokens`: "Kalau refresh token yang sudah dipakai dikirim lagi, semua sesi pengguna dicabut." dan `login`: batas gagal per email. Mohon catat sebagai keputusan arsitektur: (a) deteksi reuse = cabut semua refresh token pengguna, (b) hitungan per email di memori proses, (c) daftar CORS default. Kalau Bagus memilih penyimpanan hitungan di database, itu butuh migrasi dan harus ditulis alasannya.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Cek apakah indeks `refresh_tokens(user_id)` sudah ada untuk `updateMany` pencabutan per pengguna; cukup tulis di laporan.
- **Eko (Backend):** logika reuse di `domain/` (use case `refresh`): repository mengembalikan alasan penolakan (dipakai / dicabut / kedaluwarsa / tidak ada) supaya use case yang memutuskan pencabutan, plus method port baru `revokeAllForUser`. Throttle memakai `@nestjs/throttler` yang sudah ada (bucket bernama baru untuk refresh, login-per-email, buat tagihan); tracker per email dan per `userId` lewat guard kustom di `presentation/`. Semua angka lewat env dengan default di 20.5, dan env tes diatur supaya tes lama tidak kena batas. Tambah dependensi `helmet` saja. Tes wajib: semua contoh uji 20.5.
- **Dimas (Mobile):** PMT-02b di `client.ts` (fungsi murni pemilah status + tes), dan pastikan form tagihan menampilkan pesan `429` tanpa mengosongkan isian (PMT-06). `gen:api` ulang setelah kontrak naik. Tidak ada layar baru.
- **Citra (Desain):** tidak ada layar baru. Cukup konfirmasi di dokumen desain bahwa pesan `429` yang sudah ada dipakai untuk login terkunci, refresh sibuk, dan tagihan terlalu banyak, serta isian form tagihan tetap utuh.
- **Gilang (QA):** semua contoh uji 20.5, plus regresi: alur inti lengkap (daftar → anggaran → tagihan → lunas → Beranda) tidak pernah kena `429` dalam pemakaian normal; dua permintaan bersamaan yang sama-sama kedaluwarsa tetap memicu **satu** refresh saja dan **tidak** memicu deteksi reuse.
- **Hendra (Keamanan):** verifikasi S3, S4, S5, S6, S7, N1 tertutup, cek tidak ada celah cek email lewat beda respons `429`/`401`, dan nilai ulang risiko DoS dari batas per email (penyerang bisa mengunci email korban 15 menit; diterima untuk pemakaian lokal, catat di audit).
- **Indah (DevOps):** `.env.example` backend menambah variabel batas baru dan `CORS_ORIGINS` dengan penjelasan default. `docs/cara-menjalankan.md`: satu paragraf "kalau buka lewat Expo web di port lain, tambahkan ke `CORS_ORIGINS`".

### 20.7 Checklist fase pematangan (status 27 Desember 2026)

| # | Butir | Status |
|---|---|---|
| 1a | S3 deteksi reuse refresh token | Dikerjakan di iterasi ini (PMT-01) |
| 1b | S4 throttle `/auth/refresh` (+ mobile tidak logout saat 429) | Dikerjakan di iterasi ini (PMT-02a/b) |
| 1c | S5 batas gagal per email | Dikerjakan di iterasi ini (PMT-03) |
| 1d | S6 CORS default lokal | Dikerjakan di iterasi ini (PMT-04) |
| 1e | S7 `helmet` | Dikerjakan di iterasi ini (PMT-05) |
| 1f | N1 throttle buat tagihan | Dikerjakan di iterasi ini (PMT-06) |
| 2 | Smoke test Prisma ke PostgreSQL asli (docker compose di `infra/`, atau skrip + langkah di `docs/cara-menjalankan.md` dan dicatat belum teruji) + D1 naikkan Prisma | Belum, iterasi pematangan berikutnya |
| 3a | Paket Beranda/Dompet ikut tanggal server (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan) | Belum |
| 3b | Nit Joko (lihat backlog 19.7 no. 2 + catatan 25 Des: `WeekRow`, W1 butuh keputusan Bagus, W2 `maxWorkers`, skrip `lint` backend) | Belum |
| 3c | Keputusan karakter terlarang (U+061C, U+200B, U+2060, U+FEFF) | Belum, butuh keputusan Bagus/Hendra |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM (termasuk skenario 18.8) | Belum |

Status "selesai" baru diisi setelah butirnya lolos QA, audit, review akhir, dan build lokal. **KosKita belum siap untuk tes di HP**: butir 2–4 belum dikerjakan.

### 20.8 Backlog setelah iterasi ini (urut prioritas)

1. **Pematangan 2:** smoke test Prisma ke PostgreSQL asli + D1 (naikkan `prisma` dan `@prisma/client` bersamaan, langsung diuji ke database asli).
2. **Pematangan 3:** paket kerapian 3a, 3b, 3c (boleh dipecah jadi dua iterasi kalau 3c belum diputuskan).
3. **Pematangan 4:** panduan Expo Go dan daftar cek manual di HP.
4. Sisa rendah/info yang tidak masuk daftar Lead PM: D2 (ikut patch SDK Expo stabil, jangan `npm audit fix --force`), S9 (HTTPS di luar jaringan rumah/kos), R2–R4.
5. **Dibekukan selama fase pematangan** (hanya dibuka lagi atas arahan Lead PM): KLH-03 pengingat lokal, DPT-06 target tabungan, DPT-05 tagihan rutin otomatis.

### 20.9 Selesai jika

- Semua contoh uji PMT-01 s.d. PMT-06 lolos tes backend (unit + e2e) dan tes mobile PMT-02b.
- Kontrak hanya bertambah respons `429` di `refreshTokens` dan `createBill` (+ deskripsi), tanpa field atau endpoint baru, tanpa migrasi database.
- Alur inti dari aplikasi tidak pernah kena `429` dalam pemakaian normal, dan refresh yang kena `429`/`5xx` tidak membuat pengguna ter-logout.
- Audit Hendra menyatakan S3, S4, S5, S6, S7, dan N1 tertutup.
- Tes lama tetap hijau: backend unit + e2e (351 tes per review 25 Des), mobile typecheck, lint, dan 344 tes.

## 21. Fase pematangan, Iterasi 2026-12-27 #2: Smoke test ke PostgreSQL asli (PMT-07 s.d. PMT-10)

> Ditulis Rina, Minggu 27 Desember 2026. Iterasi kedua **fase pematangan**. **Tidak ada fitur baru**, tidak ada layar, field, atau endpoint baru, dan kontrak API tidak berubah.

### 21.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 20 (iterasi #1) | Paket 1 pengerasan keamanan PMT-01 s.d. PMT-06. Backlog 20.8 menaruh smoke test PostgreSQL + D1 di urutan pertama. |
| Review akhir Joko 27 Des (paket keamanan) | **LOLOS.** Backend 39 suite / 428 tes, mobile 20 suite / 358 tes, build hijau. Catatan non-blok: (1) QA-PMT-06 error 500 saat login ikut dihitung gagal, (2) QA-PMT-07 `onSessionExpired` bisa terpanggil 2x, (3) nit port `LoginAttemptStore.get/set` + alias `LoginLimit`, (4) H27-1 diterima. Semuanya untuk paket 3. |
| `docs/qa/2026-12-27-review.md` | Lolos di review ulang ke-1. Dua temuan rendah terbuka: QA-PMT-06 (backend) dan QA-PMT-07 (mobile), masing-masing sudah punya tes `it.failing`. |
| `docs/security/audit-20261227.md` | Lolos. S3, S4, S5, S6, S7, N1 **tertutup**. Terbuka: H27-1 (diterima), H27-2/3/4 (info), D1 (rantai Prisma CLI, 4 high, tidak terjangkau dari API), D2. |
| Kode (dicek langsung) | `apps/backend/test/support/app.ts`: **semua tes e2e menimpa setiap repository dengan versi memori** (`MemoryUserRepository`, dst.) dan `PrismaService` diganti objek kosong. Artinya empat file `prisma-*.repositories.ts` (auth, wallet, split-bill, study) dan `prisma-health.checker.ts` **tidak pernah dijalankan oleh tes mana pun** ke database sungguhan. Ada 4 migrasi (`init`, `bill_due_date`, `zero_share_settled`, `task_kind`). Prisma terpasang `^6.16.2`. |
| `infra/docker-compose.yml` | Ada layanan `db` (PostgreSQL 17, port host `5433`, healthcheck `pg_isready`) dan `backend`. |
| `docs/cara-menjalankan.md` | Jalur utama Lead PM memang **PostgreSQL asli di Windows** (port 5432, user `koskita` dengan izin `CREATEDB`). Docker ditandai "opsional". |
| Laptop | Saya tidak bisa memeriksa apakah Docker atau `psql` terpasang (perintahnya butuh izin yang tidak tersedia di mode otomatis). Jadi butir ini **dirancang untuk dua jalur** dan statusnya ditentukan Indah/Gilang saat menjalankan. |

Kesimpulan: 428 tes hijau semuanya lewat repository memori. Query Prisma yang sungguhan (pencabutan refresh token per pengguna, agregat Dompet dan jatah minggu ini, tagihan dengan porsi nol, jenis tugas ujian) belum pernah dibuktikan jalan di PostgreSQL. Ini celah terbesar sebelum tes di HP, karena di HP aplikasi **selalu** bicara dengan PostgreSQL asli.

### 21.2 Riset singkat (27 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T46 | Panduan resmi Prisma untuk uji integrasi memakai PostgreSQL di Docker Compose (port host 5433) dan `DATABASE_URL` tes yang terpisah, lalu menjalankan migrasi sebelum tes. Jalur ini cocok dengan `infra/docker-compose.yml` kita yang juga memakai 5433. | [Prisma, Integration testing (v6)](https://www.prisma.io/docs/orm/v6/prisma-client/testing/integration-testing) |
| T47 | Jebakan umum: container sudah jalan sebelum PostgreSQL siap menerima koneksi. Solusinya tunggu healthcheck dulu, baru migrasi dan tes. | [DEV Community, Prisma + Docker Compose di NestJS](https://dev.to/robson_idongesitsamuel_b/a-complete-guide-to-using-prisma-7-with-docker-and-docker-compose-in-nestjs-80i) |
| T48 | Prisma 7 sudah rilis (7.0 menjadikan klien tanpa Rust sebagai bawaan, lalu ada 7.3 di Januari 2026), dan tag `latest` di npm sekarang menunjuk ke Prisma 8 (RC menurut changelog). Dari 6.x ke 7 ada perubahan yang memutus kompatibilitas, dan ada panduan upgrade khusus. | [Prisma, Upgrade to v7](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7), [Prisma changelog](https://www.prisma.io/changelog), [Prisma blog 7.0.0](https://www.prisma.io/blog/announcing-prisma-orm-7-0-0) |

Catatan kejujuran data: T47 dari artikel komunitas. Status final Prisma 8 tidak bisa saya pastikan. Yang jelas, perintah apa pun yang memakai `prisma@latest` bisa menarik versi major baru, jadi skrip kita **wajib** memakai Prisma lokal dari `apps/backend` (versi terkunci di lockfile).

### 21.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. Smoke test saja, di Prisma 6 yang sekarang | Baseline jujur: kalau gagal, pasti karena query/migrasi kita, bukan karena upgrade. Kecil, satu putaran uji. | D1 (4 high di CLI) belum tertutup. | **Dipilih** |
| B. Smoke test + D1 naik ke Prisma 7 sekaligus | Menutup D1. | Upgrade major (generator, konfigurasi, adapter) mengubah banyak file backend. Kalau smoke test merah, tidak jelas penyebabnya upgrade atau bug lama. Melanggar "satu paket kecil". | Ditunda |
| C. Lompati ke paket 3 (kerapian) | Bug kecil cepat beres. | Melanggar urutan Lead PM, dan celah terbesar (DB asli) tetap terbuka. | Tidak |

### 21.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10), tanpa upgrade Prisma.**

1. **Urutan Lead PM.** Paket 1 sudah lolos review akhir, jadi sekarang giliran butir 2.
2. **Celah nyata, bukan formalitas.** Tidak ada satu pun tes yang menjalankan repository Prisma. Smoke test ini adalah bukti pertama bahwa alur yang dipakai di HP jalan di database sungguhan.
3. **D1 dikeluarkan dari paket ini** (mengubah rencana di backlog 20.8). Alasannya T48: dari 6.16 ke 7/8 itu lompatan major. Smoke test yang lolos di Prisma 6 menjadi **jaring pengaman** untuk upgrade nanti: upgrade cukup dianggap aman kalau smoke test yang sama tetap hijau. D1 tingkatnya rendah dan tidak terjangkau dari API (audit Hendra), jadi aman untuk ditunda.
4. **Dua jalur, satu skrip.** Jalur utama Lead PM adalah PostgreSQL asli di Windows. Docker hanya opsional. Skrip smoke test cukup menerima satu `DATABASE_URL` tes, jadi jalan di keduanya.
5. **Data Lead PM harus aman.** Smoke test mengosongkan tabel. Karena itu tes ini wajib memakai database terpisah dengan nama berakhiran `_test`, dan menolak jalan ke database lain.
6. **Jujur soal status.** Kalau tidak ada PostgreSQL maupun Docker di mesin yang menjalankan langkah ini, butir 2 dicatat **"skrip siap, belum teruji"**, bukan "selesai".

### 21.5 Daftar butir iterasi

| ID | Butir | Pemilik utama |
|---|---|---|
| PMT-07 | Suite smoke test alur inti lewat repository Prisma asli | backend (Eko), QA (Gilang) |
| PMT-08 | Pengaman database tes (`_test` saja) dan perintah satu langkah | devops (Indah), backend |
| PMT-09 | Cek migrasi cocok dengan skema (tanpa drift) di database asli | database (Fitri) |
| PMT-10 | Panduan dua jalur (PostgreSQL Windows / Docker) + catatan status jujur | devops (Indah) |

Di luar lingkup: D1 (upgrade Prisma), QA-PMT-06, QA-PMT-07, nit Joko, karakter terlarang, W1/I-1, W2, skrip `lint` backend (semua masuk paket 3), panduan Expo Go (paket 4), CI/GitHub Actions (tidak dipakai, semua lokal). Tidak ada migrasi, layar, field, atau endpoint baru.

#### PMT-07 · Smoke test alur inti ke PostgreSQL asli

**Sebagai** Lead PM, **saya ingin** bukti bahwa alur KosKita jalan di PostgreSQL sungguhan **agar** saat tes di HP saya tidak ketemu error database yang tidak pernah muncul di tes.

- Ada suite tes terpisah (misalnya proyek Jest `db`, file `*.db-spec.ts`) yang menyalakan `AppModule` **tanpa** menimpa repository dan `PrismaService`, lalu memanggil API lewat Supertest. Jam tetap boleh ditimpa (`CLOCK`) supaya hasil tanggal pasti.
- Suite ini **tidak** ikut `npm test` / `npm run test:backend` biasa, jadi tes harian tetap jalan tanpa PostgreSQL. Dijalankan lewat perintah sendiri (PMT-08).
- Sebelum suite jalan: `prisma migrate deploy` ke database tes. Setiap file tes mulai dari tabel kosong (truncate semua tabel aplikasi, **bukan** `_prisma_migrations`).
- Alur minimal yang wajib lewat (memakai endpoint yang sudah ada, satu pengguna utama + satu teman):
  1. `GET /v1/health` → database dilaporkan sehat (cek `prisma-health.checker.ts`).
  2. Daftar → masuk → refresh (R1 → R2) → refresh lagi dengan R1 → `401`, lalu R2 juga `401` (deteksi reuse PMT-01 lewat `updateMany` asli). Keluar dengan token aktif lalu refresh → `401`.
  3. Email dengan huruf besar/spasi masuk ke akun yang sama (normalisasi + unik di DB). Daftar dua kali dengan email yang sama → `409`.
  4. Dompet: buat anggaran bulan ini, tambah pemasukan dan pengeluaran, ambil ringkasan bulan dan jatah minggu ini (DPT-08). Angkanya harus sama dengan hasil versi memori untuk data yang sama. Ubah dan hapus transaksi.
  5. Patungan: buat grup, teman gabung lewat kode, buat tagihan **dengan tenggat** dan porsi nol untuk pembayar (`zero_share_settled`), tandai lunas, konfirmasi, daftar tagihan. Buat tagihan ke-21 dalam 10 menit → `429` (PMT-06 tetap jalan dengan DB asli).
  6. Kuliah: buat jadwal, buat tugas biasa dan tugas **ujian** (`task_kind`), saring "Ujian", tandai selesai.
  7. Akses silang: pengguna lain tidak bisa membaca atau mengubah transaksi, grup, atau tugas milik pengguna utama (`404`/`403` sesuai kontrak).
- Uang dicek sebagai bilangan bulat rupiah sampai DB (tidak ada pecahan atau pembulatan aneh dari tipe kolom).
- Kalau ada perbedaan perilaku antara repository Prisma dan repository memori, itu **bug**. Perbaiki di repository Prisma (Eko), tulis di laporan, dan tambahkan tesnya. Kontrak tetap acuan.
- Target waktu: seluruh suite kurang dari 2 menit di laptop.

#### PMT-08 · Pengaman database tes dan perintah satu langkah

- Variabel baru `DATABASE_URL_TEST` (di `apps/backend/.env.example`, contoh `postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public`).
- Suite PMT-07 **menolak jalan** dengan pesan jelas kalau:
  - `DATABASE_URL_TEST` kosong ("Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md"), atau
  - nama database tidak berakhiran `_test`, atau
  - `DATABASE_URL_TEST` sama persis dengan `DATABASE_URL`.
  Dalam tiga kasus ini tidak ada satu pun query yang dikirim.
- Perintah dari root: `npm run test:db`. Isinya: cek pengaman → `migrate deploy` ke database tes memakai Prisma **lokal** (bukan `npx prisma@latest`) → jalankan suite. Kode keluar bukan nol kalau ada yang gagal.
- Database `koskita_test` boleh dibuat otomatis kalau belum ada (user `koskita` sudah punya `CREATEDB`), atau cukup dengan satu baris SQL di panduan. Keputusan Indah, tulis di laporan.
- Jalur Docker (opsional): `npm run db:test:up` menyalakan layanan `db` di `infra/docker-compose.yml` saja (bukan `backend`), **menunggu healthcheck sehat** (T47), lalu `test:db` diarahkan ke port `5433`. `npm run db:test:down` mematikannya. Kalau Docker tidak terpasang, perintah ini berhenti dengan pesan ramah, bukan stack trace.
- Tidak ada layanan berbayar dan tidak ada CI cloud.

#### PMT-09 · Migrasi cocok dengan skema (tanpa drift)

- Di database tes yang masih kosong, `prisma migrate deploy` menerapkan keempat migrasi tanpa error.
- `prisma migrate diff` dari folder migrasi ke `schema.prisma` hasilnya **kosong**. Kalau tidak kosong, berarti ada perubahan skema yang tidak punya migrasi. Ini bug yang harus dilaporkan dan diperbaiki dengan migrasi baru (Fitri), dan alasannya ditulis.
- `prisma migrate status` ke database tes: "Database schema is up to date!".
- Hasil ketiga cek ini (potongan keluaran) ditulis di `docs/04-database.md`.

#### PMT-10 · Panduan dua jalur dan status jujur

- `docs/cara-menjalankan.md` punya bagian **"Smoke test ke PostgreSQL asli"**:
  - Jalur A (PostgreSQL Windows yang sudah dipasang di langkah 1): satu baris SQL membuat `koskita_test` (kalau tidak otomatis), isi `DATABASE_URL_TEST`, lalu `npm run test:db`.
  - Jalur B (Docker Desktop): `npm run db:test:up` → `npm run test:db` → `npm run db:test:down`.
  - Contoh keluaran kalau lolos dan tiga pesan pengaman PMT-08.
  - Kalimat jelas bahwa tes ini **mengosongkan** database `koskita_test` dan tidak pernah menyentuh `koskita`.
- Siapa pun yang menjalankan (Indah saat build, Gilang saat QA, Joko saat review) menulis di laporan: jalur yang dipakai, versi PostgreSQL, dan hasilnya. Kalau tidak ada PostgreSQL maupun Docker di mesin itu, tulis **"belum teruji: skrip dan langkah siap, menunggu dijalankan Lead PM"**, dan Lead PM menjalankannya dengan Jalur A.

### 21.6 Catatan untuk peran lain (kontrak tidak berubah)

- **Bagus (Arsitek):** kontrak **tidak berubah** (tetap 1.6.0). Mohon catat di arsitektur: (a) lapisan tes ketiga "smoke test DB asli" di samping unit dan e2e memori, (b) aturan `DATABASE_URL_TEST` wajib berakhiran `_test`, (c) Prisma dipanggil dari biner lokal yang terkunci, bukan `@latest` (T48), (d) D1 ditunda sampai ada baseline ini.
- **Fitri (Database):** PMT-09. Tidak ada perubahan skema kecuali drift yang ditemukan. Bantu Eko dengan urutan truncate yang aman terhadap foreign key (atau `TRUNCATE ... CASCADE` untuk semua tabel aplikasi).
- **Eko (Backend):** PMT-07 dan bagian backend PMT-08 (proyek Jest `db`, helper app tanpa override, pengaman URL sebagai fungsi murni + unit tesnya). Perbaiki repository Prisma kalau smoke test menemukan beda perilaku. Jangan ubah perilaku API.
- **Dimas (Mobile):** tidak ada pekerjaan. Cukup tulis "tidak ada perubahan" di laporan.
- **Citra (Desain):** tidak ada layar atau teks baru. Cukup tulis "tidak ada perubahan" di laporan.
- **Gilang (QA):** jalankan `npm run test:db` (jalur mana pun yang tersedia), cek tiga pesan pengaman benar-benar mencegah query, dan pastikan `npm run test:backend` biasa tetap hijau **tanpa** PostgreSQL. Tambahkan kasus kalau ada alur 21.5 yang terlewat.
- **Hendra (Keamanan):** pastikan tidak ada jalur skrip yang bisa mengosongkan database `koskita` (cek perbandingan nama, URL dengan parameter tambahan, huruf besar/kecil), dan tidak ada sandi asli ter-commit di `.env.example` atau compose.
- **Indah (DevOps):** PMT-08 bagian root script (`test:db`, `db:test:up`, `db:test:down`), `.env.example`, dan PMT-10. Laporkan jalur dan hasil sebenarnya.

### 21.7 Checklist fase pematangan (status 27 Desember 2026, setelah iterasi #2 direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** Lolos QA (review ulang ke-1), audit Hendra 27 Des, review akhir Joko, dan build lokal. |
| 2 | Smoke test Prisma ke PostgreSQL asli | **Dikerjakan di iterasi ini** (PMT-07 s.d. PMT-10). Selesai kalau `npm run test:db` lolos di salah satu jalur. Kalau tidak ada PostgreSQL/Docker di mesin tim: "skrip siap, belum teruji". |
| 2b | D1 naikkan Prisma | **Ditunda** (lihat 21.4 no. 3). Dikerjakan sesudah butir 2 lolos, memakai smoke test sebagai jaring pengaman. |
| 3a | Paket Beranda/Dompet ikut tanggal server (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan) | Belum |
| 3b | Nit Joko dan temuan rendah: QA-PMT-06, QA-PMT-07, port `LoginAttemptStore.get/set` + alias `LoginLimit`, `WeekRow`, W1 (keputusan Bagus), W2 `maxWorkers`, skrip `lint` backend | Belum |
| 3c | Keputusan karakter terlarang (U+061C, U+200B, U+2060, U+FEFF) | Belum, butuh keputusan Bagus/Hendra |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM (termasuk skenario 18.8) | Belum |

**KosKita belum siap untuk tes di HP**: butir 3 dan 4 belum dikerjakan, dan butir 2 baru dikerjakan di iterasi ini.

### 21.8 Backlog setelah iterasi ini (urut prioritas)

1. **Pematangan 3:** 3b dulu (QA-PMT-06 dan QA-PMT-07 sudah punya tes `it.failing`, jadi paling cepat), lalu 3a, lalu 3c setelah diputuskan Bagus/Hendra. Boleh dua iterasi.
2. **Pematangan 4:** panduan Expo Go dan daftar cek manual di HP.
3. **D1** upgrade Prisma (6 → 7, jangan langsung ke 8 RC), hanya kalau smoke test PMT-07 tetap hijau sesudahnya.
4. Sisa rendah/info: D2, S9, R2–R4, H27-2/3/4.
5. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 21.9 Selesai jika

- `npm run test:db` ada dan, di mesin yang punya PostgreSQL (Windows atau Docker), lolos semua alur 21.5 PMT-07 dalam waktu kurang dari 2 menit. Kalau tidak ada mesin seperti itu, status ditulis jujur "belum teruji" di laporan Indah dan di checklist berikutnya.
- Tiga kondisi pengaman PMT-08 menolak jalan tanpa mengirim query (dibuktikan unit tes).
- `migrate deploy` bersih, `migrate diff` kosong, `migrate status` up to date (PMT-09), dicatat di `docs/04-database.md`.
- `docs/cara-menjalankan.md` punya panduan Jalur A dan Jalur B.
- Kontrak tetap 1.6.0, tanpa migrasi baru (kecuali perbaikan drift yang beralasan), tanpa perubahan mobile.
- Tes lama tetap hijau tanpa PostgreSQL: backend 428 tes, mobile 358 tes, typecheck keduanya.

## 22. Fase pematangan, Iterasi 2026-12-27 #2 (lanjutan): Rapikan temuan rendah dan nit (PMT-11 s.d. PMT-16)

> Ditulis Rina, Minggu 27 Desember 2026. Ini iterasi ketiga **fase pematangan** dan bagian pertama paket 3 dari Lead PM. **Tidak ada fitur baru**: tidak ada layar, field, endpoint, atau migrasi baru, dan kontrak API tetap **1.6.0**.

### 22.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 21 (iterasi #2) | Smoke test PostgreSQL (PMT-07 s.d. PMT-10). Backlog 21.8 menaruh **3b dulu**, lalu 3a, lalu 3c. |
| Review akhir Joko 27 Des (smoke test) | **LOLOS.** Backend 41 suite / 478 tes, mobile 20 suite / 358 tes, typecheck dan lint mobile hijau. Kontrak, mobile, kode produk, dan skema tidak berubah. Catatan non-blok: (1) QA-PMT-08/H27-6 `redact` belum menyamarkan sandi ter-encode, (2) H27-5 `resetDatabase` belum cek `current_database()`, (3) port Docker tes 5434 (**sudah dikerjakan Indah**, lihat `docs/cara-menjalankan.md`), (4) bagian Indah (**sudah ada** di commit build), (5) kemungkinan flaky urutan `joinedAt` di `split-bill.db-spec.ts`, (6) `npm test` backend penuh 398 detik (W2), (7) H27-7 diterima. |
| `docs/qa/2026-12-27-review.md` + laporan QA smoke test | Tiga bug rendah terbuka, masing-masing sudah punya tes `it.failing`: **QA-PMT-06** (backend, error 500 saat login ikut dihitung gagal), **QA-PMT-07** (mobile, `onSessionExpired` bisa terpanggil 2x), **QA-PMT-08** (tes db, sandi ter-encode lolos `redact`). |
| `docs/security/audit-20261227-pmt07.md` | Lolos. H27-5 dan H27-6 rendah, H27-7 dan H27-8 info, D1 dan D2 lama. Status butir 2: **belum teruji ke PostgreSQL asli**. |
| `docs/cara-menjalankan.md` | Panduan Jalur A (PostgreSQL Windows) dan Jalur B (Docker, port 5434) sudah ada, berstatus "skrip siap, belum teruji". |
| Kode (dicek langsung, 27 Des) | `apps/mobile/src/data/api/client.ts:160` `expireSession` masih cek-lalu-hapus dua langkah. `apps/backend/src/auth/domain/login-attempts.ts:3` masih ada alias `LoginLimit`. `ports.ts:55` port `LoginAttemptStore` masih punya `get`/`set` di samping `reserveAttempt`. `wallet-screen.tsx:217` `WeekRow` memanggil `weekDetailText(line)` dua kali (baris 235 dan 239). `apps/backend/package.json` **belum punya skrip `lint`** dan tanpa ESLint. Mobile pakai ESLint 9 (`eslint-config-expo`). `task-form-screen.tsx:25` masih ada alias `const TEXT = TASK_FORM_TEXT`. `reuseOffer(current, previous)` di `wallet.ts:180` selalu dipanggil dengan `current = null` di layar. |

Kesimpulan: tidak ada bug kritis atau tinggi. Yang tersisa adalah tiga bug rendah yang tesnya sudah tertulis, dua lapis pengaman tes db, dan beberapa nit. Semuanya kecil, jelas, dan tidak menyentuh kontrak.

### 22.2 Riset singkat (27 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T49 | Cara lint TypeScript sekarang memakai *flat config* (`eslint.config.mjs`) dengan `typescript-eslint` v8. Skripnya cukup `eslint .`, karena flag `--ext` sudah usang dan `.eslintignore` tidak dibaca lagi (pakai `ignores`). Ada artikel yang menyebut ESLint 10 sebagai versi terbaru. | [typescript-eslint, Getting Started](https://typescript-eslint.io/getting-started/), [OpenReplay, Lint TypeScript with ESLint](https://blog.openreplay.com/lint-typescript-eslint/) |
| T50 | Satu sumber melaporkan beberapa rilis `typescript-eslint` sempat membawa skrip `postinstall` berbahaya di Windows, dan menyebut rilis 8.10.2 / 9.1.2 / 10.1.8 sebagai perbaikannya. | [OpenReplay](https://blog.openreplay.com/lint-typescript-eslint/) |
| T51 | Tes e2e Supertest dan tes yang menyentuh database sebaiknya jalan berurutan (`--runInBand` / `maxWorkers: 1`) atau dengan worker yang dibatasi. Tes unit boleh tetap paralel. Paralel berlebihan di laptop sering bikin tes lambat dan *flaky* karena rebutan sumber daya. | [Jest Troubleshooting](https://jestjs.io/docs/troubleshooting), [Peter Bengtsson, ideal maxWorkers](https://peterbe.com/plog/ideal-number-of-workers-in-jest-maxWorkers), [fooqux, Fix flaky Jest tests with maxWorkers](https://fooqux.com/article/3806) |

Catatan kejujuran data: T50 **belum terverifikasi** (baru dari satu artikel, bukan advisori resmi). Tetap kujadikan aturan kerja: Eko memasang versi yang terkunci di lockfile, mengecek `npm audit` setelah memasang, dan tidak memakai versi yang disebut di T50. T51 sebagian besar berasal dari blog, jadi angkanya diputuskan dengan mengukur waktu di laptop kita sendiri (PMT-15).

### 22.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **3b saja**: tiga bug rendah QA-PMT-06/07/08, H27-5, nit Joko, W2, skrip `lint` backend | Semua tesnya sudah ada (`it.failing`), jadi paling cepat dan paling jelas "selesai"-nya. Tidak menyentuh kontrak. Mobile cuma kena sedikit. | 3a dan 3c belum. | **Dipilih** |
| B. 3a + 3b sekaligus | Paket 3 jadi lebih cepat tuntas. | 3a mengubah perilaku Beranda/Dompet di mobile (tanggal server, label Hari ini/Kemarin, batas param bulan) dan butuh keputusan Bagus soal K93. Kalau digabung, satu putaran QA jadi besar dan susah dicari penyebabnya kalau ada yang merah. | Ditunda ke iterasi berikutnya |
| C. 3c (karakter terlarang) dulu | Menutup keputusan yang sudah lama menggantung. | Butuh keputusan Bagus/Hendra dan kemungkinan menyentuh validasi kontrak. Lebih cocok digabung dengan 3a, karena sama-sama menyentuh teks yang tampil di layar. | Ditunda, digabung dengan 3a |

### 22.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: 3b, rapikan temuan rendah dan nit (PMT-11 s.d. PMT-16).**

1. **Urutan backlog 21.8 dan urutan Lead PM.** Butir 1 sudah selesai dan butir 2 sudah sampai batas yang diminta Lead PM (skrip dan langkah siap, dicatat belum teruji). Sekarang giliran butir 3, dan 3b yang paling siap dikerjakan.
2. **Bug yang tesnya sudah ada harus ditutup dulu.** Tes `it.failing` itu utang. Kalau dibiarkan, setiap putaran QA berikutnya harus menjelaskan ulang kenapa ada tes yang "sengaja gagal".
3. **Mengurangi gesekan sebelum tes di HP.** QA-PMT-06 bisa membuat Nadia terkunci 15 menit hanya karena backend sempat error 5 kali, padahal sandinya benar. QA-PMT-07 bisa memunculkan layar Masuk dua kali. Dua-duanya akan terasa aneh saat Lead PM tes di HP.
4. **Skrip `lint` backend dan W2 adalah kesehatan tim.** Lint menangkap kode mati dan impor salah yang sejauh ini cuma ditemukan Joko dengan mata. Dengan W2, `npm test` backend yang sekarang 398 detik bisa lebih cepat dan tidak timeout lagi.
5. **Bukan fitur baru, kontrak tetap.** Semua butir hanya memperbaiki perilaku yang sudah salah menurut kontrak (QA-PMT-06), memperbaiki pengaman tes, atau merapikan kode tanpa mengubah perilaku.
6. **W1 tidak dikerjakan di sini.** W1 (5 query agregat tanpa transaksi baca) butuh keputusan Bagus dan menyentuh query produk. Usulanku: **diterima dan dicatat** (satu pengguna, data jarang berubah di tengah satu permintaan, selisih paling lama satu kali tarik-muat-ulang). Kalau Bagus tidak setuju, W1 masuk iterasi 3a karena sama-sama soal angka Beranda/Dompet.

### 22.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-11 | Hanya `401 INVALID_CREDENTIALS` yang dihitung sebagai login gagal | QA-PMT-06 | backend |
| PMT-12 | Layar Masuk hanya muncul sekali walau ada dua 401 bersamaan | QA-PMT-07 | mobile |
| PMT-13 | Dua lapis pengaman tes db: `redact` sandi ter-encode + cek `current_database()` | QA-PMT-08 / H27-6, H27-5 | backend (tes) |
| PMT-14 | Skrip `lint` backend (ESLint flat config) | nit Joko / I-2 | backend, devops (root script) |
| PMT-15 | W2: atur worker Jest backend supaya `npm test` lebih cepat dan stabil | W2, catatan Joko no. 6 | backend |
| PMT-16 | Nit kode tanpa ubah perilaku | nit Joko | backend, mobile |

Di luar lingkup iterasi ini: semua butir 3a (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan), 3c karakter terlarang, W1 (menunggu keputusan Bagus, lihat 22.4 no. 6), D1 upgrade Prisma, D2, S9, R2–R4, H27-7, H27-8, `safeText` nama grup lama di pesan undangan, fokus ulang kolom Judul di P5, QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus` (semua yang menyentuh perilaku layar masuk 3a), dan butir 4 (panduan Expo Go).

#### PMT-11 · Hanya kata sandi salah yang dihitung gagal (QA-PMT-06)

**Sebagai** pengguna, **saya ingin** tidak terkunci gara-gara server sempat error **agar** saya tetap bisa masuk dengan sandi yang benar setelah server pulih.

- Hitungan gagal per email (PMT-03) **hanya** bertambah kalau hasil login adalah `401 INVALID_CREDENTIALS`. Ini sesuai kontrak dan bagian 20.5.
- Kalau login berakhir dengan error lain (500, database putus, error tak terduga), jatah percobaan yang sudah dipesan (`reserveAttempt`) **dikembalikan**, jadi hitungannya sama seperti sebelum percobaan itu.
- Batas atomik dari PMT-03 tetap berlaku: dua percobaan bersamaan tetap tidak boleh sama-sama lolos melewati batas.
- Respons ke klien tidak berubah (500 tetap 500 dengan skema error yang ada).
- Contoh uji wajib:
  1. 5 kali login yang berakhir 500 (repository dibuat melempar error) lalu login dengan sandi benar → `200`, bukan `429`. Tes `it.failing` QA-PMT-06 di `qa-pmt-login-attempts.spec.ts` diubah jadi `it` dan lolos.
  2. 4 kali sandi salah, 1 kali error 500, lalu 1 kali sandi salah → percobaan berikutnya `429` (hitungannya 5 gagal sungguhan; error 500 tidak menambah dan tidak mengurangi).
  3. Semua contoh uji PMT-03 (20.5) tetap lolos.

#### PMT-12 · Layar Masuk hanya muncul sekali (QA-PMT-07)

**Sebagai** pengguna yang sesinya berakhir, **saya ingin** dibawa ke layar Masuk sekali saja **agar** tidak melihat layar berkedip atau pesan dobel.

- `expireSession` di `apps/mobile/src/data/api/client.ts` dibuat **satu kali jalan untuk semua permintaan yang bersamaan**, dengan pola yang sama seperti `refreshOnce` (satu promise bersama). Permintaan kedua yang datang selagi penghapusan berlangsung menunggu promise yang sama dan **tidak** memanggil `onSessionExpired` lagi.
- Setelah penghapusan selesai dan pengguna masuk lagi, sesi berikutnya yang berakhir tetap memanggil `onSessionExpired` (flag tidak "macet" selamanya).
- Perilaku PMT-02b tetap: 429/5xx/jaringan tidak menghapus sesi.
- Contoh uji wajib: tes `it.failing` QA-PMT-07 di `apps/mobile/test/qa-refresh-pmt.test.ts` diubah jadi `it` dan lolos (dua 401 `UNAUTHENTICATED` paralel → `onSessionExpired` dipanggil tepat 1 kali). Tes tambahan: sesi berakhir → masuk lagi → sesi berakhir lagi → callback total 2 kali.
- Tidak ada perubahan layar atau teks.

#### PMT-13 · Dua lapis pengaman tes db (QA-PMT-08/H27-6, H27-5)

**Sebagai** Lead PM yang akan menjalankan `npm run test:db` di laptop sendiri, **saya ingin** sandi database tidak pernah tercetak dan database `koskita` tidak mungkin terhapus **agar** aman dijalankan tanpa takut.

- `redact` di `apps/backend/test/db/support/global-setup.ts` juga menyamarkan sandi **bentuk mentah ter-encode** (`new URL(url).password`, contoh `S%40ndi%23Rahasia`), selain bentuk hasil decode dan URL utuh. Tes `it.failing` QA-PMT-08 di `qa-db-guard.spec.ts` diubah jadi `it` dan lolos.
- `resetDatabase` di `apps/backend/test/db/support/db-app.ts` menjalankan `SELECT current_database()` **sebelum** `TRUNCATE`. Kalau namanya tidak berakhiran `_test`, atau tidak sama dengan nama database dari URL tes yang sudah lolos pengaman, `resetDatabase` melempar error dengan pesan jelas tanpa sandi, dan **tidak ada TRUNCATE** yang jalan.
- Contoh uji (unit, tanpa PostgreSQL, Prisma di-mock): `current_database()` = `koskita` → error, query TRUNCATE tidak dipanggil; = `koskita_test` dan cocok → TRUNCATE dipanggil; = `lain_test` padahal URL tes `koskita_test` → error.
- Tidak mengubah `npm test` biasa. Suite `test:db` tetap 31 tes yang sama.

#### PMT-14 · Skrip `lint` backend

- `apps/backend` mendapat ESLint memakai **flat config** (`eslint.config.mjs`) dengan `typescript-eslint` (T49). Supaya satu repo seragam, pakai **ESLint 9** yang sama dengan mobile (`^9.39`), bukan 10. Pilihan versi akhir ada di Eko, dan alasannya ditulis di laporan.
- Skrip: `npm --prefix apps/backend run lint` → `eslint .`. Folder `dist/`, `node_modules/`, `coverage/`, dan klien Prisma hasil generate masuk `ignores`.
- Aturan: set **recommended** saja (tanpa aturan gaya yang memaksa format ulang seluruh repo). Tujuannya menangkap kode mati, impor tak terpakai, dan `any` yang tak disengaja, bukan diskusi gaya.
- Kalau lint menemukan masalah di kode lama: perbaiki yang aman dan tanpa ubah perilaku (impor tak terpakai, variabel mati). Kalau perbaikannya mengubah perilaku, **jangan diperbaiki**. Matikan aturan itu di baris tersebut dengan alasan singkat, lalu catat di laporan.
- Aturan keamanan dependensi (T50): pasang versi yang terkunci di lockfile, jalankan `npm --prefix apps/backend audit` setelahnya, dan catat hasilnya. Tidak boleh ada skrip `postinstall` baru dari paket lint.
- Indah: kalau ada skrip root yang menjalankan lint seluruh repo, tambahkan backend ke sana. Kalau belum ada, cukup tulis perintahnya di tabel perintah `docs/cara-menjalankan.md`.
- Selesai kalau `npm --prefix apps/backend run lint` keluar dengan kode 0.

#### PMT-15 · Worker Jest backend (W2)

- Proyek **e2e** (Supertest) jalan dengan `maxWorkers: 1` atau berurutan. Proyek **unit** tetap paralel dengan worker dibatasi (misalnya `50%`). Angka akhirnya ditentukan Eko dengan **mengukur**: catat waktu `npm --prefix apps/backend test` sebelum dan sesudah (acuan sekarang 398 detik di catatan Joko, 268 detik di catatan Gilang).
- Kalau Jest tidak mendukung pengaturan worker berbeda per proyek dalam satu perintah, boleh dipecah: `test` menjalankan `test:unit` lalu `test:e2e` berurutan. Hasil akhirnya tetap satu perintah `npm test` dengan kode keluar bukan nol kalau ada yang gagal.
- Syarat: jumlah tes **tidak berkurang** (41 suite / 478 tes, ditambah tes baru iterasi ini), dan tidak ada timeout di tiga kali jalan berturut-turut.
- Kemungkinan *flaky* urutan `joinedAt` di `split-bill.db-spec.ts` (catatan Joko no. 5) **tidak** diubah dulu. Itu suite db, bukan `npm test`.

#### PMT-16 · Nit kode tanpa ubah perilaku

Semua butir di bawah murni kerapian. Perilaku, teks layar, dan tes yang ada **tidak boleh berubah**.

- **Backend:** hapus alias `LoginLimit` di `login-attempts.ts` (pakai `LoginAttemptLimit` langsung). Rapikan port `LoginAttemptStore`: kalau `get`/`set` tidak lagi dipakai use case selain `reserveAttempt`/`delete` (dan pengembalian jatah PMT-11), keluarkan dari port domain. Kalau masih dipakai, tulis di laporan alasan tetap dipertahankan. Baris kosong ganda `study.dto.ts:8` (kalau masih ada).
- **Mobile:** `WeekRow` di `wallet-screen.tsx` memanggil `weekDetailText(line)` cukup sekali (simpan di variabel), dan pastikan teks minggu tidak tampil dobel. Hapus alias `const TEXT = TASK_FORM_TEXT` di `task-form-screen.tsx`. Hapus baris kosong ganda di `study-screen` (kalau masih ada). Urutan impor `budget-reuse.test.ts`. Parameter `current` di `reuseOffer`: kalau semua pemanggil di layar selalu mengirim `null`, sederhanakan tanda tangannya dan sesuaikan tes. Kalau ada pemanggil yang memakainya, biarkan dan tulis di laporan.
- Ikon LJK di K3 (desain): Citra cukup konfirmasi di dokumen desain apakah ikon yang terpasang sudah sesuai. Kalau belum sesuai, itu masuk 3a.

### 22.6 Catatan untuk peran lain (kontrak tetap 1.6.0)

- **Bagus (Arsitek):** kontrak **tidak berubah**. Mohon catat di arsitektur: (a) aturan PMT-11 "hanya `INVALID_CREDENTIALS` yang menghabiskan jatah, error lain mengembalikan jatah", sebagai pelengkap keputusan PMT-03, (b) keputusan W1 (usulan Rina: diterima dan dicatat, lihat 22.4 no. 6), (c) bentuk port `LoginAttemptStore` setelah dirapikan, (d) lint backend memakai flat config dan ESLint 9 yang sama dengan mobile. Kalau Bagus punya keputusan untuk 3c (karakter terlarang), tulis sekarang supaya iterasi 3a bisa langsung jalan.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Cukup bantu Eko memastikan cek `current_database()` di PMT-13 membandingkan nama yang benar (nama database hasil decode, huruf kecil/besar sesuai perilaku PostgreSQL). Tulis "tidak ada perubahan skema" di laporan.
- **Eko (Backend):** PMT-11, PMT-13, PMT-14, PMT-15, dan bagian backend PMT-16. Logika pengembalian jatah ada di `domain/` (use case login), bukan di controller. Ubah kedua `it.failing` backend (QA-PMT-06, QA-PMT-08) jadi `it`. Laporkan waktu `npm test` sebelum dan sesudah PMT-15, serta hasil `lint` dan `audit`.
- **Dimas (Mobile):** PMT-12 dan bagian mobile PMT-16. Ubah `it.failing` QA-PMT-07 jadi `it`. Typecheck, lint, dan tes mobile tetap hijau. Tidak ada layar atau teks baru, dan tidak perlu `gen:api`.
- **Citra (Desain):** tidak ada layar atau teks baru. Cukup konfirmasi ikon LJK di K3 (PMT-16) dan tulis "tidak ada perubahan desain" di laporan.
- **Gilang (QA):** pastikan **tidak ada lagi `it.failing`** untuk QA-PMT-06/07/08. Tambahkan kasus tepi: PMT-11 dengan error 500 bersamaan dengan sandi salah, PMT-12 dengan tiga 401 paralel, PMT-13 dengan nama database huruf besar (`KOSKITA_TEST`). Jalankan `npm test` backend tiga kali dan catat waktunya (PMT-15). Cek `git diff` kontrak dan skema kosong.
- **Hendra (Keamanan):** verifikasi QA-PMT-06 tertutup tanpa membuka jalan pintas melewati batas per email (misalnya penyerang sengaja memancing error 500 supaya jatahnya dikembalikan terus). Verifikasi H27-5 dan H27-6 tertutup. Cek paket lint baru lewat `npm audit` dan pastikan tidak ada skrip `postinstall` (T50).
- **Indah (DevOps):** PMT-14 bagian root (skrip lint gabungan kalau ada, atau baris di tabel perintah `docs/cara-menjalankan.md`). Kalau `npm test` dipecah di PMT-15, pastikan skrip root `test:backend` tetap jalan. Coba sekali lagi apakah ada PostgreSQL atau Docker di mesin build. Kalau ada, jalankan `npm run test:db` dan laporkan. Kalau tidak ada, status butir 2 tetap "belum teruji".

### 22.7 Urutan pengerjaan dalam iterasi

| Urutan | Pekerjaan | Kenapa urutan ini |
|---|---|---|
| 1 | PMT-15 (ukur waktu `npm test` dulu, lalu atur worker) | Semua langkah berikutnya menjalankan `npm test`. Kalau sudah lebih cepat dan stabil, sisa iterasi juga lebih cepat. |
| 2 | PMT-14 (lint backend) | Dipasang sebelum mengubah kode supaya perubahan PMT-11/13/16 langsung ikut dicek lint. |
| 3 | PMT-11, PMT-13 (backend) dan PMT-12 (mobile), boleh paralel | Masing-masing sudah punya tes merah (`it.failing`). Pola TDD: ubah ke `it`, pastikan merah, perbaiki, pastikan hijau. |
| 4 | PMT-16 (nit) | Terakhir, karena murni kerapian dan dijaga oleh semua tes di atas. |

### 22.8 Checklist fase pematangan (status 27 Desember 2026, setelah iterasi ini direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** Lolos QA, audit, review akhir Joko, dan build lokal. |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta Lead PM: skrip dan langkah siap, belum teruji ke PostgreSQL asli.** Lolos QA, audit, dan review akhir Joko. `npm run test:db`, Jalur A/B di `docs/cara-menjalankan.md` (port Docker tes 5434). Di mesin tim tidak ada PostgreSQL atau Docker yang hidup, jadi **menunggu dijalankan Lead PM lewat Jalur A** (langkah cek ada di review akhir Joko: catat `_prisma_migrations` dan jumlah `users` di `koskita` sebelum dan sesudah). |
| 2b | D1 naikkan Prisma | Ditunda. Dikerjakan setelah `test:db` benar-benar hijau di PostgreSQL asli. |
| 3b | Temuan rendah dan nit: QA-PMT-06, QA-PMT-07, QA-PMT-08/H27-6, H27-5, port `LoginAttemptStore` + alias `LoginLimit`, `WeekRow`, W2, skrip `lint` backend, nit kode | **Dikerjakan di iterasi ini** (PMT-11 s.d. PMT-16) |
| 3b-W1 | W1 query agregat tanpa transaksi baca | Menunggu keputusan Bagus. Usulan Rina: diterima dan dicatat. Kalau ditolak, masuk 3a. |
| 3a | Paket Beranda/Dompet ikut tanggal server (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan) + nit layar lama (`safeText` nama grup lama, fokus Judul P5, QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus`) | Belum. Iterasi berikutnya. |
| 3c | Keputusan karakter terlarang (U+061C, U+200B, U+2060, U+FEFF) | Belum. Butuh keputusan Bagus/Hendra, dikerjakan bersama 3a. |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM (termasuk skenario 18.8 dan peta alur dari desain bagian 20) | Belum |

**KosKita belum siap untuk tes di HP**: butir 3 baru mulai dan butir 4 belum dikerjakan.

### 22.9 Backlog setelah iterasi ini (urut prioritas)

1. **Pematangan 3, bagian 2:** 3a + 3c (+ W1 kalau Bagus menolak usulan "diterima").
2. **Pematangan 4:** panduan Expo Go dan daftar cek manual di HP (pakai peta alur di `docs/03-desain.md` bagian 20). Setelah butir 4 lolos, dan kalau 1–3 juga sudah selesai, tulis "KosKita siap untuk tes di HP" dan berhenti sampai ada arahan Lead PM.
3. **D1** upgrade Prisma 6 → 7, hanya setelah `test:db` hijau di PostgreSQL asli.
4. Sisa rendah/info: D2, S9, R2–R4, H27-2/3/4, H27-7, H27-8, kemungkinan flaky `joinedAt` di suite db.
5. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 22.10 Selesai jika

- Tidak ada lagi `it.failing` untuk QA-PMT-06, QA-PMT-07, dan QA-PMT-08. Ketiganya jadi `it` dan hijau.
- Semua contoh uji PMT-11, PMT-12, dan PMT-13 lolos, dan contoh uji PMT-03 (20.5) tetap lolos.
- `npm --prefix apps/backend run lint` keluar dengan kode 0, dan `npm audit` backend tidak bertambah temuan dibanding audit 27 Des (4 high D1).
- `npm --prefix apps/backend test` lolos tiga kali berturut-turut tanpa timeout, jumlah tes tidak berkurang, dan waktunya dicatat sebelum dan sesudah.
- Kontrak tetap 1.6.0, tanpa migrasi, tanpa layar atau teks baru. `git diff` di `contracts/` dan `apps/backend/prisma/` kosong.
- Tes lama tetap hijau: backend (478 + tes baru), mobile 358 + tes baru, typecheck dan lint keduanya.

---

## 23. Fase pematangan, Iterasi 2026-12-27 #3: Sesi dan teks aman (PMT-17 s.d. PMT-22)

> Ditulis Rina, Minggu 27 Desember 2026. Iterasi keempat **fase pematangan**, bagian kedua paket 3 dari Lead PM. **Tidak ada fitur baru**: tidak ada layar, field, endpoint, atau migrasi baru. Satu-satunya perubahan kontrak adalah pengetatan pola teks yang sudah diputuskan Bagus (K154), jadi kontrak naik ke **1.7.0** tanpa mengubah bentuk request atau respons.

### 23.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 22 (iterasi #2 lanjutan) | Paket 3b PMT-11 s.d. PMT-16. Backlog 22.9 menaruh 3a + 3c di urutan pertama, lalu butir 4. |
| Review akhir Joko 27 Des (paket 3b) | **LOLOS.** Backend 42 suite / 517 tes, `npm test` turun dari 398 jadi 195 detik, lint backend dan mobile hijau, mobile 21 suite / 368 tes. Catatan non-blok: (1) **H27-9** `dummyHash` bisa jadi *unhandled rejection* (saran: 3a), (2) **QA-PMT12-02** 401 basi menghapus sesi baru, **"diselesaikan sebelum butir 4"**, (3) **QA-PMT12-01** error penyimpanan menggantikan `UNAUTHENTICATED` (boleh digabung dengan no. 2), (4) H27-10/H27-11 diterima, (5) **D3** `cross-spawn` critical lewat jest, `audit fix` tanpa `--force`, (6) nit penomoran kasus di `login-release.spec.ts`. |
| Laporan QA Gilang paket 3b | Empat bug terbuka, semuanya sudah ada sebelum 3b: **QA-PMT12-02** (sedang, mobile, `it.failing` di `apps/mobile/test/qa-expire-session-pmt12.test.ts`), **QA-PMT12-01** (rendah, mobile, `it.failing` di berkas yang sama), **QA-PMT11-01** (= H27-9, rendah, backend), **QA-PMT15-01** (rendah, filter `npm test -- <pola>` hanya menempel ke `test:e2e`, dan `-- --runInBand` di skrip root jadi flag npm). Catatan untuk Bagus: ekspektasi contoh uji 20.7 B no. 6 perlu diralat. |
| `docs/security/audit-20261227-pmt11.md` | Lolos. H27-9 rendah, H27-10/H27-11 info (diterima), D3 rendah baru, D1/D2 lama. |
| `docs/02-arsitektur.md` bagian 20 | **K153: W1 diterima dan dicatat** (tidak masuk 3a). **K154: keputusan 3c sudah ada**: tambah U+061C, U+200B, U+2060, U+FEFF ke kelas karakter terlarang, ZWJ/ZWNJ tetap boleh, kontrak 1.7.0, menunggu konfirmasi Hendra. |
| Kode (dicek langsung, 27 Des) | `apps/mobile/src/data/api/client.ts`: `send` membaca token di dalam fungsi dan tidak mengembalikan token yang dipakai; jalur 401 (baris 74-78), jalur ulang setelah refresh (83-86), dan `doExpireSession` (175-179) menghapus sesi apa pun yang tersimpan saat itu. Pola teks di `contracts/openapi.yaml` ada di **empat** field: nama saat daftar (2-50), nama profil (2-50), nama grup (3-40), judul tagihan (3-60). |

Kesimpulan: tidak ada bug kritis atau tinggi. Ada satu bug sedang (QA-PMT12-02) yang **pasti akan terasa saat tes di HP** dengan sinyal lambat, dan satu keputusan (3c) yang sekarang sudah tidak menunggu siapa pun.

### 23.2 Riset singkat (27 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T52 | Pola umum untuk 401 yang datang terlambat: request yang dikirim dengan token lama **tidak membuktikan** token baru tidak sah. Perbaikannya membandingkan token yang dipakai request dengan token yang tersimpan sekarang; kalau beda, jangan refresh ulang dan jangan keluarkan pengguna. | [DEV, JWT refresh race condition](https://dev.to/devil_21cf096c1059553286d/the-jwt-refresh-race-condition-nobody-talks-about-and-how-i-fixed-it-pid), [Five 401s, One Refresh](https://javascript.plainenglish.io/five-401s-one-refresh-from-a-boolean-flag-to-single-flight-auth-recovery-730fc8003094), [race conditions when tokens refresh](https://jeong-min-cho.github.io/posts/race-conditions-when-tokens-refresh) |
| T53 | Karakter tak terlihat (U+200B, U+FEFF, dan sejenisnya) bisa membuat dua nama tampak sama padahal beda, dan sudah pernah dipakai untuk pembajakan akun (Spotify, 2013). Tapi ZWJ (U+200D) tidak boleh dilarang sembarangan karena dibutuhkan emoji dan beberapa aksara. | [Unicode identifier threat model](https://paultendo.github.io/posts/unicode-identifier-threat-model), [diskusi OpenStreetMap, Feb 2024](https://lists.openstreetmap.org/pipermail/rails-dev/2024-February/029813.html), [Unicode L2/22-007](https://www.unicode.org/L2/L2022/22007-avoiding-spoof.pdf) |
| T54 | Sejak Node 15, *unhandled promise rejection* bawaannya **menghentikan proses** (`--unhandled-rejections=throw`). Cara aman: pasang `.catch()` di setiap promise yang mungkin tidak di-`await`. | [IBM Developer, Node.js 15](https://developer.ibm.com/blogs/nodejs-15-release-blog/), [nodejs/node #35232](https://www.github.com/nodejs/node/issues/35232) |

Catatan kejujuran data: T52 berasal dari blog teknis, bukan standar, tapi isinya sama dengan usulan Gilang dan Joko. T53 sejalan dengan K154 yang sudah diputuskan Bagus (ZWJ/ZWNJ tetap diizinkan). T54 dari rilis resmi Node.

### 23.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **Sesi dan teks aman**: QA-PMT12-02, QA-PMT12-01, H27-9, 3c (K154), QA-PMT15-01, D3 + nit tes | Menutup satu-satunya bug sedang yang pasti terasa di HP. 3c sudah diputuskan, jadi tinggal dikerjakan. Semua butir kecil, terpisah jelas, dan dua bug mobile sudah punya tes `it.failing`. Layar Beranda/Dompet tidak disentuh, jadi QA mudah mencari penyebab kalau ada yang merah. | 3a belum. | **Dipilih** |
| B. 3a + 3c sesuai backlog 22.9 | Mengikuti urutan lama. | 3a banyak mengubah layar (tanggal server, label Hari ini/Kemarin, batas param bulan, toast 6 detik, nit layar lama), ditambah kontrak 1.7.0. QA-PMT12-02 tertunda lagi padahal Joko minta beres sebelum butir 4. | Tidak dipilih |
| C. 3a + 3c + semua bug sesi sekaligus | Paket 3 tuntas dalam satu putaran. | Terlalu besar untuk satu putaran QA: tiga area (klien API, validasi teks, layar Beranda/Dompet) berubah bersamaan. | Tidak dipilih |

### 23.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: "Sesi dan teks aman" (PMT-17 s.d. PMT-22).** 3a dikerjakan di iterasi berikutnya.

1. **Bug sedang dulu, sesuai catatan Joko.** QA-PMT12-02 membuat pengguna yang baru masuk langsung ditendang lagi ke layar Masuk kalau ada request lama yang lambat. Di HP dengan sinyal kos yang naik-turun, ini hampir pasti kejadian, dan akan terlihat seperti aplikasi rusak saat Lead PM tes.
2. **Urutan 22.9 kuubah dengan sadar.** Dulu 3c digabung dengan 3a karena keputusannya masih menunggu Bagus. Sekarang K154 sudah ada dan isinya murni pola validasi (kontrak, `text.ts` backend, `text.ts` mobile), bukan tata letak layar. Jadi 3c lebih cocok bareng urusan sesi/keamanan, dan 3a bisa jadi iterasi yang murni layar.
3. **H27-9 kecil tapi bisa mematikan backend.** Satu `.catch()` mencegah proses Node mati (T54). Tidak masuk akal ditunda ke iterasi layar.
4. **QA-PMT15-01 dan D3 adalah kesehatan tim.** Filter tes yang tidak bekerja seperti dugaan bikin orang salah mengira tesnya lolos. D3 cukup `audit fix` tanpa `--force`.
5. **Kompatibilitas kontrak.** Bentuk request dan respons tidak berubah, tidak ada endpoint atau field baru. Yang berubah hanya: nama/judul yang berisi U+061C, U+200B, U+2060, atau U+FEFF sekarang ditolak `400 VALIDATION_FAILED`, sama seperti karakter terlarang lain sejak PRB-01. Karena mobile dan backend diubah bersamaan, tidak ada klien lama yang tertinggal. Data lama tidak dimigrasi; tetap aman tampil lewat `safeText`.

### 23.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-17 | 401 dari request bertoken lama tidak menghapus sesi baru | QA-PMT12-02 | mobile |
| PMT-18 | Request tetap ditolak `UNAUTHENTICATED` walau penghapusan token atau listener gagal | QA-PMT12-01 | mobile |
| PMT-19 | `dummyHash` tidak bisa jadi *unhandled rejection* | H27-9 / QA-PMT11-01 | backend |
| PMT-20 | Karakter terlarang tambahan (K154), kontrak 1.7.0 | 3c | arsitek (kontrak), backend, mobile |
| PMT-21 | Filter tes backend dan skrip root yang jujur | QA-PMT15-01 | devops, backend |
| PMT-22 | D3 `audit fix` tanpa `--force` + nit tes + ralat contoh uji 20.7 B no. 6 | D3, nit Joko no. 6, catatan Gilang | backend, arsitek |

Di luar lingkup iterasi ini: semua butir 3a (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan) dan nit layar lama (`safeText` nama grup lama di pesan undangan, fokus ulang Judul P5, QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus`), H27-10 dan H27-11 (diterima), D1 upgrade Prisma, D2, S9, R2–R4, flaky `joinedAt` suite db, dan butir 4 (panduan Expo Go).

#### PMT-17 · 401 basi tidak menghapus sesi baru (QA-PMT12-02)

**Sebagai** pengguna yang baru saja masuk lagi, **saya ingin** tetap masuk walaupun ada balasan lama dari sesi sebelumnya yang telat datang **agar** tidak ditendang ke layar Masuk dua kali.

- Setiap request yang memakai token mengingat **access token yang benar-benar dikirim** (atau "tanpa token" kalau tidak ada sesi saat itu).
- Di jalur 401 selain `TOKEN_EXPIRED`, dan di jalur 401 setelah request diulang pasca-refresh, sesi **hanya dihapus** kalau access token yang tersimpan sekarang **masih sama** dengan token yang dikirim request itu. Kalau beda (sudah ada sesi baru) atau kosong, sesi tidak disentuh, `onSessionExpired` tidak dipanggil, dan request itu tetap ditolak dengan error API aslinya (`UNAUTHENTICATED`).
- Jalur refresh yang gagal (`expired`) memakai aturan yang sama dengan **refresh token** yang dikirim: kalau sudah ada sesi baru dengan refresh token berbeda, sesi baru tidak dihapus.
- Pola satu penghapusan bersama dari PMT-12 tetap: banyak 401 bersamaan dari sesi yang sama → `onSessionExpired` tepat 1 kali.
- Perilaku PMT-02b tetap: 429/5xx/jaringan tidak menghapus sesi. Jalur `TOKEN_EXPIRED` basi yang sudah aman (tes Gilang no. 5) tetap hijau.
- Contoh uji wajib:
  1. Tes `it.failing` QA-PMT12-02 di `apps/mobile/test/qa-expire-session-pmt12.test.ts` diubah jadi `it` dan lolos: sesi `akses-1` ditolak → layar Masuk → masuk lagi (`akses-2`) → balasan 401 lambat untuk `akses-1` → sesi `akses-2` tetap ada, callback total 1 kali.
  2. Refresh gagal `expired` untuk refresh token `r1`, padahal pengguna sudah masuk lagi dengan `r2` → sesi `r2` tetap ada.
  3. 401 dari sesi yang masih sama tetap menghapus sesi dan memanggil callback 1 kali (perilaku PMT-12 tidak hilang).
  4. Semua tes PMT-12 (dua, tiga, dan sepuluh 401 paralel) tetap lolos.
- Tidak ada perubahan layar atau teks.

#### PMT-18 · Error API tetap jujur walau penghapusan gagal (QA-PMT12-01)

**Sebagai** pengguna, **saya ingin** tetap melihat pesan "Sesi berakhir" yang benar **agar** tidak bingung dengan pesan error umum saat penyimpanan HP sedang bermasalah.

- Kalau `tokens.clear()` atau `onSessionExpired` melempar error saat sesi dihapus, error itu **ditelan** di dalam penghapusan sesi (tanpa mencetak token), dan request tetap ditolak dengan error API aslinya (`UNAUTHENTICATED` atau `SESSION_EXPIRED`).
- Flag penghapusan tetap dikosongkan (sudah terbukti di tes Gilang no. 1 dan 3), jadi 401 berikutnya masih bisa menghapus sesi.
- Contoh uji wajib: tes `it.failing` QA-PMT12-01 diubah jadi `it` dan lolos: `clear()` gagal sekali, dua request dibalas 401 `UNAUTHENTICATED` → keduanya ditolak dengan `AppError` kode `UNAUTHENTICATED`.

#### PMT-19 · `dummyHash` aman dari unhandled rejection (H27-9 / QA-PMT11-01)

**Sebagai** Lead PM yang menjalankan backend di laptop, **saya ingin** backend tidak mati mendadak karena satu promise yang gagal **agar** tes di HP tidak terputus.

- Promise `dummyHash` di `apps/backend/src/auth/domain/auth.use-cases.ts` tidak boleh pernah jadi *unhandled rejection*, baik untuk email terdaftar maupun tidak (T54). Cara (pasang penangkap saat promise dibuat, atau buat sekali di awal) diputuskan Bagus/Eko; logikanya tetap di `domain/`.
- Aturan K155 tetap: promise yang gagal tidak disimpan, login berikutnya ke email tak terdaftar membuat ulang.
- Respons login tidak berubah: email tak terdaftar dan sandi salah tetap satu pesan, waktu respons tetap memakai bcrypt tiruan.
- Contoh uji wajib: hasher tiruan yang menolak `hash`, lalu login dengan email **terdaftar** dan sandi benar → `200`, dan **tidak ada** event `unhandledRejection` (tes memasang pendengar `process.on('unhandledRejection')` sementara dan memastikan tidak terpanggil). Contoh uji 20.7 B no. 8 tetap lolos.

#### PMT-20 · Karakter terlarang tambahan, kontrak 1.7.0 (3c, K154)

**Sebagai** anggota grup (Nadia), **saya ingin** nama teman dan judul tagihan tidak bisa dipalsukan dengan karakter tak terlihat **agar** pesan tagih yang kuterima memang dari tagihan yang benar.

- Kelas karakter terlarang ditambah **U+061C, U+200B, U+2060, U+FEFF** persis seperti K154, di empat tempat yang sama: keempat `pattern` di `contracts/openapi.yaml` (nama saat daftar, nama profil, nama grup, judul tagihan), `apps/backend/src/common/domain/text.ts`, dan `apps/mobile/src/domain/shared/text.ts`. Kontrak naik ke **1.7.0**.
- **U+200C (ZWNJ) dan U+200D (ZWJ) tetap diizinkan** (T53).
- Diberikan nama/judul berisi salah satu dari empat karakter itu, ketika dikirim lewat API, maka ditolak `400 VALIDATION_FAILED` di field itu. Di mobile, form menolak sebelum mengirim dengan **pesan yang sama** dengan karakter terlarang lain (tidak ada teks baru).
- Diberikan nama grup `Kos 👨‍👩‍👧 Melati` (emoji keluarga dengan ZWJ), maka tetap diterima dan tampil utuh.
- Data lama yang sudah berisi karakter itu **tidak dimigrasi**. Saat tampil di pesan tagih atau tempat lain yang memakai `safeText`, karakternya diganti satu spasi lalu dirapikan (K47). Contoh: judul lama `Wifi[U+200B]Desember` tampil `Wifi Desember`.
- Contoh uji wajib: daftar contoh 13.7 ditambah empat karakter baru di **kedua** app (backend dan mobile memakai daftar yang sama), tes kontrak memastikan keempat `pattern` sama persis dengan pola K154, dan tes e2e satu field per endpoint (daftar, profil, grup, tagihan) dengan U+200B → `400`.
- Mobile menjalankan `gen:api` ulang setelah kontrak 1.7.0 (versi di tipe hasil generate ikut naik, bentuk tipe tidak berubah).

#### PMT-21 · Filter tes yang jujur (QA-PMT15-01)

- Skrip root `test:backend` tidak lagi meneruskan `-- --runInBand` yang ternyata jadi flag npm. Kode keluar tetap bukan nol kalau unit atau e2e gagal.
- `docs/cara-menjalankan.md` menjelaskan cara menyaring tes: `npm --prefix apps/backend run test:unit -- <pola>` dan `npm --prefix apps/backend run test:e2e -- <pola>`, plus catatan bahwa `npm test -- <pola>` hanya menyaring bagian e2e.
- Tidak mengubah jumlah tes atau waktu `npm test` secara berarti (acuan 195 detik).

#### PMT-22 · Kebersihan dependensi dan nit tes

- **D3:** Eko menjalankan `npm --prefix apps/backend audit fix` **tanpa `--force`**. Kalau perbaikannya hanya mengubah lockfile dan semua tes tetap hijau, simpan. Kalau butuh naik versi besar (misalnya Jest major) atau ada tes merah, **batalkan** dan catat sebagai sisa D3 di laporan. D1 (Prisma) tetap tidak disentuh.
- **Nit Joko no. 6:** nomor kasus di `login-release.spec.ts` dibuat berurutan, dan kasus 6 tidak menyalakan-mematikan `failNext` bolak-balik. Jumlah tes tidak berubah.
- **Ralat Bagus:** ekspektasi contoh uji 20.7 B no. 6 di arsitektur diralat jadi "hitungan akhir ≤ 5 dan tidak ada percobaan yang lolos melewati batas" (catatan Gilang).

### 23.6 Catatan untuk peran lain

- **Bagus (Arsitek):** kontrak naik ke **1.7.0** hanya untuk K154 (empat `pattern`). Mohon catat: (a) aturan PMT-17 "hapus sesi hanya kalau token tersimpan sama dengan token yang dikirim", termasuk jalur refresh `expired`, dan di lapis mana token itu disimpan (cukup di `data/api/client.ts`, domain tidak berubah), (b) cara PMT-19 yang dipilih, (c) ralat 20.7 B no. 6 (PMT-22). Tidak ada endpoint, field, atau status baru.
- **Citra (Desain):** tidak ada layar atau teks baru. Cukup konfirmasi bahwa pesan validasi karakter terlarang yang sudah ada dipakai untuk empat karakter baru, dan alur PMT-17 tidak menambah layar.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Data lama tidak dibersihkan (K154). Tulis "tidak ada perubahan skema" di laporan.
- **Eko (Backend):** PMT-19, bagian backend PMT-20 (`text.ts`, tes e2e, tes kontrak), PMT-22 (D3, nit tes). `npm test`, `lint`, `typecheck` hijau. Laporkan hasil `audit` sebelum dan sesudah.
- **Dimas (Mobile):** PMT-17, PMT-18, bagian mobile PMT-20 (`text.ts`, `gen:api`). Ubah kedua `it.failing` (QA-PMT12-01, QA-PMT12-02) jadi `it`. Typecheck, lint, dan tes mobile tetap hijau.
- **Gilang (QA):** pastikan **tidak ada lagi `it.failing`** di repo untuk QA-PMT12-01/02. Kasus tepi: 401 basi datang **setelah** pengguna keluar manual (tanpa sesi) → tidak ada callback; 401 basi dan 401 baru datang bersamaan → callback tepat 1 kali dan sesi baru terhapus hanya oleh 401 baru; nama dengan ZWNJ (contoh kata Persia/aksara India) tetap diterima; U+FEFF di awal nama (bentuk BOM) ditolak. Cek `git diff` skema kosong dan kontrak hanya berubah di `version` dan empat `pattern`.
- **Hendra (Keamanan):** konfirmasi K154 (dulu ditunda ke audit 3a, sekarang diaudit di sini). Verifikasi PMT-17 tidak membuat token lama yang dicabut tetap bisa dipakai (yang dicegah hanya penghapusan sesi baru, bukan penolakan request lama). Verifikasi H27-9 tertutup dan hasil `audit` D3.
- **Indah (DevOps):** PMT-21 (skrip root dan `docs/cara-menjalankan.md`). Coba sekali lagi apakah ada PostgreSQL atau Docker di mesin build; kalau ada, jalankan `npm run test:db` dan laporkan. Kalau tidak ada, status butir 2 tetap "belum teruji".

### 23.7 Urutan pengerjaan dalam iterasi

| Urutan | Pekerjaan | Kenapa urutan ini |
|---|---|---|
| 1 | PMT-20 kontrak (Bagus) | Kontrak hukum tertinggi; backend dan mobile mengikuti 1.7.0. |
| 2 | PMT-17 + PMT-18 (mobile) dan PMT-19 (backend), boleh paralel | Dua bug mobile sudah punya tes merah. Pola TDD: ubah ke `it`, pastikan merah, perbaiki, pastikan hijau. |
| 3 | PMT-20 kode (backend dan mobile) | Satu daftar karakter, tes contoh yang sama di dua app. |
| 4 | PMT-21, PMT-22 | Terakhir, karena murni kerapian dan dijaga semua tes di atas. D3 paling akhir supaya kalau lockfile berubah, efeknya langsung terlihat di tes lengkap. |

### 23.8 Checklist fase pematangan (status 27 Desember 2026, setelah iterasi ini direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** Lolos QA, audit, review akhir Joko, dan build lokal. |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta Lead PM: skrip dan langkah siap, belum teruji ke PostgreSQL asli.** Menunggu Lead PM menjalankan Jalur A atau B di `docs/cara-menjalankan.md`. |
| 2b | D1 naikkan Prisma | Ditunda sampai `test:db` hijau di PostgreSQL asli. |
| 3b | Temuan rendah dan nit (PMT-11 s.d. PMT-16) | **Selesai.** Lolos QA, audit, review akhir Joko (195 detik, 42 suite / 517 tes backend, 368 tes mobile), dan build lokal. |
| 3b-W1 | W1 query agregat tanpa transaksi baca | **Selesai (diputuskan).** K153: diterima dan dicatat. |
| 3c | Karakter terlarang (U+061C, U+200B, U+2060, U+FEFF) | Keputusan sudah ada (K154). **Dikerjakan di iterasi ini** (PMT-20). |
| 3d | Sisa bug QA/review paket 3b: QA-PMT12-02, QA-PMT12-01, H27-9, QA-PMT15-01, D3, nit tes | **Dikerjakan di iterasi ini** (PMT-17, 18, 19, 21, 22). |
| 3a | Paket Beranda/Dompet ikut tanggal server (QA-PRB-01, QA-PRB-02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan) + nit layar lama | Belum. Iterasi berikutnya. |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM | Belum |

**KosKita belum siap untuk tes di HP**: 3a dan butir 4 belum dikerjakan.

### 23.9 Backlog setelah iterasi ini (urut prioritas)

1. **Pematangan 3, bagian 3:** 3a (Beranda/Dompet ikut tanggal server) + nit layar lama. Kontrak tidak perlu berubah lagi.
2. **Pematangan 4:** panduan Expo Go dan daftar cek manual di HP (pakai peta alur `docs/03-desain.md` bagian 20, skenario 18.8, dan skenario sinyal lambat dari PMT-17). Setelah butir 4 lolos, dan kalau 1–3 juga sudah selesai, tulis "KosKita siap untuk tes di HP" dan berhenti sampai ada arahan Lead PM.
3. **D1** upgrade Prisma 6 → 7, hanya setelah `test:db` hijau di PostgreSQL asli (sisa D3 ikut di sini kalau `audit fix` dibatalkan).
4. Sisa rendah/info: D2, S9, R2–R4, H27-2/3/4, H27-7, H27-8, H27-10, H27-11, flaky `joinedAt` di suite db.
5. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 23.10 Selesai jika

- Tidak ada lagi `it.failing` di repo untuk QA-PMT12-01 dan QA-PMT12-02. Keduanya jadi `it` dan hijau.
- Semua contoh uji PMT-17 s.d. PMT-20 lolos, dan semua tes PMT-12 dan PMT-11 tetap lolos.
- Kontrak **1.7.0**, dengan perubahan hanya di `info.version` dan empat `pattern` sesuai K154. Tidak ada migrasi; `git diff` di `apps/backend/prisma/` kosong.
- `npm --prefix apps/backend test`, `lint`, dan `typecheck` lolos; jumlah tes backend tidak turun dari 517. Tes, typecheck, dan lint mobile hijau; jumlah tes tidak turun dari 368.
- `npm audit` backend tidak bertambah temuan dibanding audit 27 Des (4 high D1 + D3); D3 hilang atau dicatat alasannya.
- Tidak ada layar, field, endpoint, atau teks baru.

---

## 24. Fase pematangan, Iterasi 2026-12-28 #4: Sesi tuntas dan Beranda/Dompet ikut tanggal server (PMT-23 s.d. PMT-29)

> Ditulis Rina, Senin 28 Desember 2026. Iterasi kelima **fase pematangan**, bagian terakhir paket 3 dari Lead PM. **Tidak ada fitur baru**: tidak ada layar, field, endpoint, status, atau migrasi baru. **Kontrak tetap 1.7.0** (tidak berubah sama sekali). Hampir semua pekerjaan ada di mobile.

### 24.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 23 (iterasi #3) | Paket "Sesi dan teks aman" PMT-17 s.d. PMT-22. Backlog 23.9 menaruh **3a** di urutan pertama, lalu butir 4. |
| Review akhir Joko 28 Des (iterasi #3) | **LOLOS.** Backend 44 suite / 534 tes, mobile 23 suite / 392 tes (2 `it.failing` QA-PMT17-01), typecheck dan lint bersih. Catatan non-blok: (1) **QA-PMT17-01** sedang, **"jadikan butir pertama iterasi berikutnya, sebelum tes di HP"**, (2) H28-2 info, (3) H28-1 info, (4) contoh `Wifi…Desember` di produk 23.5 berisi U+200B mentah, (5) pesan "worker process has failed to exit gracefully" di `test:mobile`, (6) PMT-21 dan `test:db` milik Indah. |
| Laporan QA Gilang iterasi #3 | Lolos. Satu bug sedang **QA-PMT17-01**: `attemptRefresh` di `apps/mobile/src/data/api/client.ts` menyimpan token hasil refresh tanpa cek sesi. Akibatnya (a) masuk sebagai akun B selagi refresh akun A lambat → HP menampilkan B tapi request jalan sebagai A; (b) tekan Keluar selagi refresh lambat → sesi A hidup lagi. Tes: `apps/mobile/test/qa-pmt17-refresh-ok.test.ts` (2 `it.failing` + 1 kontrol). |
| `docs/security/audit-20261228-pmt17.md` | Lolos. H27-9 dan D3 tutup. H28-1 dan H28-2 info (diterima). D1/D2 lama. |
| Laporan Eko iterasi #3 | Sisa D3 butuh naik versi besar (Prisma 8, Nest CLI 12), hanya alat dev. U+FEFF di ujung teks dibuang `trim()` dulu (K50), konsisten dengan mobile. |
| `docs/cara-menjalankan.md` | PMT-21 sudah masuk (cara menyaring tes, larangan flag setelah `npm test`). Butir 2 tetap "siap, belum teruji ke PostgreSQL asli". |
| Kode (dicek langsung, 28 Des) | `it.failing` yang masih ada di repo: **QA-PRB-01a, QA-PRB-01b, QA-PRB-02** (`apps/mobile/test/qa-budget-month.test.ts`) dan **2× QA-PMT17-01**. Pemakai jam HP di Beranda/Dompet: `wallet-screen.tsx` (`today` untuk label Hari ini/Kemarin), `transaction-form-screen.tsx` (`today` untuk batas tanggal), `summary-screen.tsx` (`currentMonth()` untuk D2 Ringkasan), `budget-screen.tsx` (cadangan jam HP), `home-screen.tsx` (`data.date.slice(0, 7)`). Dompet sudah punya sumber tanggal server lewat `useServerMonth()` (K91). |

Kesimpulan: tidak ada bug kritis atau tinggi. Ada satu bug sedang (QA-PMT17-01) yang menyangkut **akun tertukar** di HP bersama, dan sisa paket 3a yang semuanya di layar Beranda/Dompet.

### 24.2 Riset singkat (28 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T55 | Pada rotasi refresh token, balasan refresh yang lambat bisa menimpa kredensial yang lebih baru ("yang terakhir menulis yang menang", ditentukan oleh jaringan, bukan oleh mana yang terbaru). Pola yang disarankan: **baca ulang** sesi sebelum menulis, dan simpan token baru **hanya kalau masih milik sesi yang aktif**; saat keluar atau ganti akun, buang hasil request yang masih di jalan. Token hasil rotasi yang yatim sebaiknya dicabut. | [WorkOS, OAuth refresh token race](https://workos.com/blog/oauth-refresh-token-race-condition), [DEV, two-layer fix](https://dev.to/wartzarbee/the-oauth-refresh-token-race-that-logs-your-users-out-and-the-two-layer-fix-3obf), [Auth0 Community, revocation on logout](https://community.auth0.com/t/refresh-token-revocation-on-logout-spa-pentest-finding/197313), [Okta, token lama dipakai setelah ganti akun](https://support.okta.com/help/s/question/0D5KZ00000xnTaC0AU/previous-login-token-is-being-used-after-logging-in-with-different-account) |
| T56 | Jam HP bisa meleset jauh (sampai bertahun-tahun di sebagian perangkat). Untuk apa pun yang penting (waktu transaksi), pakai jam server selama online; jam HP hanya cadangan. | [Amplitude, Don't trust client data](https://amplitude.com/blog/dont-trust-client-data), [UKG/Kronos, mobile clock tampering](https://hlp02.gss.mykronos.com/help/HCM/administration/Mobile_app/how_the_system_prevents_mobile_device_clock_tampering_368671.html), [Android TrustedTime API](https://android-developers.googleblog.com/2025/02/trustedtime-api-introducing-reliable-approach-to-time-keeping-for-apps.html) |

Catatan kejujuran data: T55 dari dokumentasi vendor dan tulisan developer, bukan standar, tapi isinya sama dengan usulan Gilang. Pencabutan token yatim (`rA2`) **tidak** dimasukkan sebagai syarat wajib karena butuh request tambahan ke server saat sinyal sedang buruk; dicatat sebagai opsi untuk Bagus. T56 tidak membahas label "Hari ini" secara langsung; penerapannya ke label adalah kesimpulanku, sejalan dengan PRB-05/06 yang sudah memakai tanggal server untuk bulan anggaran.

### 24.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **QA-PMT17-01 + seluruh 3a yang terasa di HP + nit layar lama yang terlihat di HP** | Menutup bug sedang yang diminta Joko sebelum tes HP, sekaligus menuntaskan butir 3. Iterasi berikutnya tinggal butir 4. Semua di mobile, jadi backend/kontrak/skema diam dan QA hanya fokus satu app. Lima `it.failing` sudah ada sebagai patokan TDD. | Iterasi mobile lebih besar dari biasanya. | **Dipilih** |
| B. QA-PMT17-01 saja | Sangat kecil dan aman. | Butir 3 tetap belum selesai; butuh satu putaran penuh lagi untuk 3a sebelum butir 4. | Tidak dipilih |
| C. 3a saja (sesuai backlog 23.9) | Ikut urutan lama. | Bertentangan dengan saran Joko; bug akun tertukar tetap ada saat tes HP. | Tidak dipilih |
| D. A + nit yang hanya bisa dipicu lewat API langsung (QA-03, urutan validasi `dueDate`) | Benar-benar nol sisa. | QA-03 butuh keputusan aturan panjang judul di kontrak (kontrak berubah lagi), urutan validasi menyentuh backend. Keduanya tidak bisa dipicu dari aplikasi. | Tidak dipilih (diterima, masuk backlog pasca-pematangan) |

### 24.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: "Sesi tuntas dan Beranda/Dompet ikut tanggal server" (PMT-23 s.d. PMT-29).** Setelah paket ini lolos, butir 3 checklist dianggap selesai.

1. **QA-PMT17-01 duluan, sesuai Joko.** Akun B yang diam-diam jalan sebagai akun A adalah jenis bug yang paling merusak kepercayaan saat Lead PM tes di HP (misalnya HP dipinjam teman kos). Perbaikannya kecil (cek sesi sebelum `save`) dan tesnya sudah ada.
2. **3a digabung karena sekarang satu area saja.** Dulu 3a dipisah supaya QA tidak menelusuri tiga area sekaligus. Sekarang semua butir 3a dan QA-PMT17-01 ada di mobile, backend dan kontrak tidak berubah. Ukurannya masih wajar untuk satu putaran QA.
3. **Tanggal server untuk semua "hari ini" di Beranda/Dompet** (T56). Kalau jam HP Lead PM salah (sering terjadi setelah baterai habis atau ganti SIM), label Hari ini/Kemarin, batas tanggal transaksi, dan Ringkasan bulan akan beda dengan Beranda. Sumbernya sudah ada (`HomeSummary.date` lewat `useServerMonth`), jadi tidak butuh endpoint baru.
4. **Nit dari API langsung diterima, bukan dikerjakan.** QA-03 dan urutan validasi `dueDate` hanya bisa dipicu lewat API langsung dan butuh kontrak/backend berubah. Fase pematangan bertujuan siap tes di HP, jadi keduanya masuk backlog pasca-pematangan dengan status "diterima". Nit layar lama yang **terlihat di HP** (nama grup lama di pesan undangan, fokus ulang Judul P5) dan nit tipe (`DueShare.dueStatus`, murni mobile) tetap dikerjakan. `slice` berlebih yang dicatat 26 Nov ternyata ada di backend, jadi ikut diterima ke backlog pasca-pematangan supaya `apps/backend/` tetap tidak berubah.
5. **H28-1 dan H28-2 tetap "diterima".** Info saja, tidak terasa di HP, dan H28-2 butuh Bagus mencabut K162. Backend tidak disentuh di iterasi ini.
6. **Kompatibilitas kontrak.** Kontrak tetap **1.7.0** tanpa perubahan. Tidak ada request atau respons yang berubah bentuk.

### 24.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-23 | Refresh token lama yang berhasil tidak menimpa sesi yang sudah berganti | QA-PMT17-01 | arsitek (aturan), mobile |
| PMT-24 | GET segar helper 422 yang gagal tidak membuat Beranda error dan tidak salah pilih toast | QA-PRB-01 (K93) | arsitek (K93), mobile |
| PMT-25 | `serverMonthOf` hanya menerima tanggal kalender sah, dan Beranda memakainya | QA-PRB-02, `slice(0, 7)` | mobile |
| PMT-26 | Label Hari ini/Kemarin, batas tanggal transaksi, dan D2 Ringkasan ikut tanggal server | 3a lanjutan PRB-06, I-2 | mobile |
| PMT-27 | Param bulan D3 dibatasi ke bulan server ±1, dan toast 422 tampil 6 detik | H1/I-1, desain 17.6 no. 2 | mobile, desain |
| PMT-28 | Nit layar lama yang terlihat di HP (`safeText` nama grup di undangan, fokus Judul P5) + tipe `DueShare.dueStatus` jadi `Exclude<DueStatus, 'none'>`. `slice` berlebih (backend) tidak termasuk | nit Joko 26 Nov dan 3 Des | mobile |
| PMT-29 | Kebersihan tes mobile ("worker failed to exit") + ralat dokumen | catatan Gilang/Joko no. 4 dan 5 | mobile, PM |

Di luar lingkup iterasi ini: QA-03 dan urutan validasi `dueDate` (diterima, hanya lewat API), `slice` berlebih di backend (diterima, tanpa efek perilaku), H28-1/H28-2 (diterima), H27-10/H27-11 (diterima), D1 upgrade Prisma dan sisa D3, D2, S9, R2–R4, flaky `joinedAt` suite db, tanggal server di layar Patungan dan Kuliah (bukan bagian 3a; tenggat Patungan sudah memakai `dueStatus` dari server), dan butir 4 (panduan Expo Go).

#### PMT-23 · Refresh token lama yang berhasil tidak menimpa sesi baru (QA-PMT17-01)

**Sebagai** penghuni kos yang meminjamkan HP ke teman (atau menekan Keluar saat sinyal lemot), **saya ingin** sesi yang tampil di layar selalu sesi yang benar-benar dipakai **agar** temanku tidak bisa melihat atau mengubah tagihan dan dompetku.

- Sebelum menyimpan token hasil refresh, klien membaca ulang sesi tersimpan dan **hanya menyimpan** kalau refresh token yang tersimpan sekarang **sama** dengan refresh token yang dikirim di request refresh itu (aturan yang sama dengan K157/`isSameSession`, T55).
- Kalau beda (sudah masuk sebagai akun lain) atau kosong (sudah keluar), token baru **dibuang**, sesi yang ada **tidak disentuh**, `onSessionExpired` **tidak** dipanggil, dan request asal ditolak dengan error API aslinya (`UNAUTHENTICATED` atau `SESSION_EXPIRED`, dipilih Bagus), **tanpa** dikirim ulang memakai token yang dibuang.
- Kalau penyimpanan gagal dibaca saat cek ini, token baru juga dibuang (gagal aman), sesi tidak dihapus.
- Perilaku lama tetap: refresh dari sesi yang sama tetap menyimpan token baru dan request diulang sekali (tes kontrol), satu refresh bersama untuk banyak 401 bersamaan (`refreshOnce`), 429/5xx/jaringan tidak menghapus sesi (PMT-02b), semua tes PMT-12 dan PMT-17 tetap hijau.
- Opsional (keputusan Bagus): mencabut token yatim lewat `POST /v1/auth/logout` tanpa menunggu hasilnya. Kalau dipilih, kegagalannya tidak boleh mengubah hasil apa pun di atas.
- Contoh uji wajib:
  1. Kedua `it.failing` di `apps/mobile/test/qa-pmt17-refresh-ok.test.ts` diubah jadi `it` dan lolos: masuk sebagai B selagi refresh A berjalan → tersimpan `{akses-B1, rB1}`; keluar selagi refresh berjalan → tersimpan `null`.
  2. Tes kontrol di berkas yang sama tetap lolos (`{akses-A2, rA2}`).
  3. Kasus tepi: dua request 401 `TOKEN_EXPIRED` bersamaan dari sesi A, lalu masuk sebagai B sebelum refresh selesai → refresh hanya dikirim 1 kali, sesi B tetap, tidak ada request yang dikirim dengan `akses-A2`.
- Tidak ada perubahan layar atau teks.

#### PMT-24 · Beranda tidak jadi error karena GET helper 422 gagal (QA-PRB-01)

**Sebagai** pengguna yang menyimpan anggaran saat bulan baru saja berganti, **saya ingin** Beranda tetap tampil dan toast yang muncul tetap benar **agar** aku tidak mengira aplikasinya rusak hanya karena sinyal putus sesaat.

- Bagus memutuskan cara sesuai K93 (usulan QA: cadangan `getQueryData` atau memanggil `home.getToday()` langsung tanpa menulis error ke cache Beranda).
- Diberikan simpan anggaran dibalas `422` dan GET segar helper gagal (jaringan), maka query Beranda **tidak** berstatus error (tidak ada ErrorPanel) dan data Beranda terakhir tetap tampil.
- Diberikan muat ulang (invalidasi) sudah mendapat tanggal Januari, lalu GET kedua gagal, maka toast yang tampil tetap **"Bulan sudah berganti"** (`MONTH_CHANGED_TOAST`), bukan toast jam HP.
- Contoh uji wajib: `it.failing` QA-PRB-01a dan QA-PRB-01b di `apps/mobile/test/qa-budget-month.test.ts` jadi `it` dan lolos. Tes "bukti QA-PRB-01" disesuaikan atau dihapus oleh Gilang kalau sudah tidak relevan.
- Tidak ada teks toast baru.

#### PMT-25 · Tanggal server yang sah saja, dan satu jalur bulan di Beranda (QA-PRB-02, `slice(0, 7)`)

- `serverMonthOf` hanya menerima `YYYY-MM-DD` dengan tanggal kalender nyata (contoh: `2027-01-99` dan `2027-02-30` → `null`; `2028-02-29` → `2028-02`). Selain itu, perilaku lama tetap (jam HP sebagai cadangan, tanpa layar error).
- `home-screen.tsx` membentuk bulan untuk `openBudgetForm` lewat `serverMonthOf`/`resolveCurrentMonth`, bukan `data.date.slice(0, 7)`.
- Contoh uji wajib: `it.failing` QA-PRB-02 jadi `it` dan lolos, plus contoh 29 Februari tahun kabisat dan bukan kabisat.

#### PMT-26 · Hari ini, Kemarin, batas tanggal, dan Ringkasan ikut tanggal server (3a, I-2)

**Sebagai** pengguna yang jam HP-nya meleset (misalnya setelah baterai habis), **saya ingin** Dompet memakai tanggal yang sama dengan Beranda **agar** transaksi tidak tercatat "Kemarin" padahal hari ini, dan aku tidak bisa memilih tanggal yang belum terjadi.

- Ada satu sumber "hari ini" untuk Dompet: tanggal dari `HomeSummary.date` (lewat hook yang sudah ada, `useServerMonth`) kalau sah, jam HP kalau belum ada atau gagal (pola K85/K91, tanpa ErrorPanel). Fungsi pemilihnya fungsi murni di `domain/wallet/`.
- `wallet-screen.tsx`: label **Hari ini/Kemarin** di daftar transaksi memakai sumber itu.
- `transaction-form-screen.tsx`: batas tanggal paling akhir yang bisa dipilih memakai sumber itu. Batas bawah dan aturan lain DPT-01 tidak berubah.
- `summary-screen.tsx` (D2 Ringkasan): bulan berjalan memakai `resolveCurrentMonth` seperti Dompet (K91), termasuk perilaku "ikut pindah bulan hanya kalau masih di bulan berjalan" (K92).
- `budget-screen.tsx` tetap memakai urutan cadangan yang sudah ada.
- Contoh uji wajib (jam HP dibuat salah di tes):
  1. Jam HP `2026-12-27`, tanggal server `2026-12-28`, transaksi bertanggal `2026-12-28` → label **"Hari ini"**; transaksi `2026-12-27` → **"Kemarin"**.
  2. Jam HP `2026-12-30`, tanggal server `2026-12-28` → form transaksi tidak bisa memilih `2026-12-29` atau `2026-12-30`.
  3. Jam HP `2027-01-01`, tanggal server `2026-12-31` → Ringkasan membuka **Desember 2026**.
  4. Tanggal server belum datang atau GET gagal → semua kembali ke jam HP, tanpa layar error.
- Tidak ada teks atau layar baru.

#### PMT-27 · Param bulan D3 dibatasi, toast 422 lebih lama (H1/I-1, desain 17.6 no. 2)

- Deep link atau param `month` ke D3 (`/anggaran?month=...`) di luar **bulan server −1 s.d. +1** tidak membuka form untuk bulan itu, tapi memakai bulan berjalan (bulan server, cadangan jam HP), sama dengan perilaku untuk param yang tidak sah sekarang. Aturannya fungsi murni di `domain/wallet/`.
- `useToast` menerima opsi durasi. Dua toast `422` (`MONTH_CHANGED_TOAST` dan `DEVICE_CLOCK_TOAST`) tampil **6 detik**; toast lain tetap durasi lama. Citra mengonfirmasi angka 6 detik di desain.
- Contoh uji wajib: bulan server `2026-12`: param `2026-11`, `2026-12`, `2027-01` diterima; `2026-10`, `2027-02`, `2030-01` → `2026-12`. Tes durasi toast memakai timer palsu.

#### PMT-28 · Nit layar lama yang terlihat di HP

- Pesan undangan grup memakai `safeText` untuk nama grup, jadi nama grup lama yang berisi karakter terlarang tampil rapi (diganti spasi, K47).
- Form tagihan: fokus kembali ke field **Judul** setelah validasi judul gagal (P5), sesuai desain.
- Tipe `DueShare.dueStatus` di `apps/mobile/src/domain/home/home.ts:16` (sekarang `DueStatus`, empat nilai termasuk `none`) dipersempit jadi **`Exclude<DueStatus, 'none'>`**, sesuai kontrak (`contracts/openapi.yaml:1457`: di `DueShare` tidak pernah `none`). Kalau ada kode mobile yang masih menangani `none` khusus untuk `DueShare`, cabang itu boleh dihapus. Tidak ada perubahan perilaku.
- `slice` berlebih yang dicatat Joko 26 Nov **tidak** masuk iterasi ini: letaknya di backend (`apps/backend/src/split-bill/domain/split-bill.use-cases.ts:292` `rows.slice(0, MAX_DUE_SHARES)`, serupa di `apps/backend/src/home/domain/home.use-cases.ts:45-46`), tidak terasa di HP, dan iterasi ini menjaga `apps/backend/` tidak berubah. Masuk backlog pasca-pematangan (24.9 no. 3).
- Contoh uji wajib: nama grup lama `Kos[U+200B]Melati` di pesan undangan tampil `Kos Melati`; typecheck mobile **menolak `DueShare` dengan `dueStatus: 'none'`** (misalnya lewat `// @ts-expect-error` di berkas tes yang ikut `tsc`).

#### PMT-29 · Kebersihan tes mobile dan ralat dokumen

- Pesan "A worker process has failed to exit gracefully" di `npm run test:mobile` dicari penyebabnya (kemungkinan timer `sleep` di tes yang tidak dibersihkan) dan dihilangkan tanpa mengurangi jumlah tes. Kalau penyebabnya di luar kendali tes (misalnya dari pustaka), cukup dicatat di laporan.
- **Sudah dikerjakan Rina di langkah ini:** contoh `Wifi…Desember` di bagian 23.5 (PMT-20) ditulis ulang jadi `Wifi[U+200B]Desember`, jadi `docs/01-produk.md` bersih dari karakter tak terlihat mentah (catatan Joko no. 4).

### 24.6 Catatan untuk peran lain (kontrak tetap 1.7.0)

- **Bagus (Arsitek):** kontrak **tidak berubah**. Mohon catat: (a) aturan PMT-23 "simpan hasil refresh hanya kalau refresh token tersimpan sama dengan yang dikirim", error yang dipakai saat token dibuang, dan apakah token yatim dicabut (opsional); (b) keputusan K93 untuk PMT-24; (c) letak fungsi murni "hari ini dari server" (PMT-26) dan batas bulan ±1 (PMT-27) di `domain/wallet/`; (d) QA-03, urutan validasi `dueDate`, dan `slice` berlebih di backend (`split-bill.use-cases.ts:292`, `home.use-cases.ts:45-46`) dicatat **diterima sampai pasca-pematangan**.
- **Citra (Desain):** tidak ada layar atau teks baru. Konfirmasi durasi 6 detik untuk dua toast 422, perilaku param bulan di luar ±1 (diam-diam memakai bulan berjalan, tanpa toast), dan fokus Judul P5.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Tulis "tidak ada perubahan skema" di laporan.
- **Eko (Backend):** **tidak ada perubahan kode backend**, termasuk `slice` berlebih 26 Nov (sengaja ditunda ke pasca-pematangan). Cukup jalankan `npm --prefix apps/backend test`, `lint`, `typecheck` sebagai pembanding (acuan 44 suite / 534 tes) dan tulis hasilnya.
- **Dimas (Mobile):** PMT-23 s.d. PMT-28, dan bagian tes PMT-29. Pola TDD: ubah kelima `it.failing` (2× QA-PMT17-01, QA-PRB-01a, QA-PRB-01b, QA-PRB-02) jadi `it`, pastikan merah, perbaiki, pastikan hijau. Typecheck, lint, dan tes mobile hijau.
- **Gilang (QA):** pastikan **tidak ada lagi `it.failing` di seluruh repo**. Kasus tepi: refresh lama berhasil setelah keluar lalu masuk lagi sebagai **akun yang sama** (refresh token beda) → token lama tetap dibuang; jam HP maju/mundur melewati pergantian tahun (31 Des/1 Jan) untuk label, batas form, dan Ringkasan; param bulan `2026-13` dan `abc` tetap aman. Cek `git diff` kontrak dan `apps/backend/` kosong.
- **Hendra (Keamanan):** verifikasi PMT-23 tidak pernah menyimpan token akun lain dan tidak membuat request terkirim dengan token yang dibuang; tidak ada token di log. Pastikan perubahan tanggal di mobile hanya tampilan (server tetap memvalidasi tanggal transaksi dan bulan anggaran).
- **Indah (DevOps):** tidak ada skrip baru yang wajib. Coba sekali lagi apakah ada PostgreSQL atau Docker di mesin build; kalau ada, jalankan `npm run test:db` dan laporkan. Kalau tidak, status butir 2 tetap "belum teruji".

### 24.7 Urutan pengerjaan dalam iterasi

| Urutan | Pekerjaan | Kenapa urutan ini |
|---|---|---|
| 1 | Keputusan Bagus (PMT-23 aturan, K93, letak fungsi murni) | Dimas butuh aturan sebelum mengubah `client.ts` dan alur 422. |
| 2 | PMT-23 (mobile) | Bug sedang, paling penting, tes sudah ada. |
| 3 | PMT-25 lalu PMT-26 | PMT-26 memakai `serverMonthOf` yang sudah diperketat. |
| 4 | PMT-24, PMT-27 | Sama-sama di alur anggaran 422; dikerjakan setelah sumber tanggal rapi. |
| 5 | PMT-28, PMT-29 (mobile saja) | Terakhir, murni kerapian, dijaga semua tes di atas. Tidak ada langkah backend di iterasi ini. |

### 24.8 Checklist fase pematangan (status 28 Desember 2026, setelah iterasi ini direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta Lead PM: skrip dan langkah siap, belum teruji ke PostgreSQL asli** (mesin tim tidak punya PostgreSQL/Docker). Menunggu Lead PM menjalankan Jalur A atau B di `docs/cara-menjalankan.md`. |
| 2b | D1 naikkan Prisma (+ sisa D3) | Ditunda sampai `test:db` hijau di PostgreSQL asli. |
| 3b | Temuan rendah dan nit (PMT-11 s.d. PMT-16) | **Selesai.** |
| 3c | Karakter terlarang K154 (PMT-20) | **Selesai.** Lolos QA, audit, review Joko 28 Des. |
| 3d | Sisa bug paket 3b (PMT-17, 18, 19, 21, 22) | **Selesai.** Lolos QA, audit, review Joko 28 Des. |
| 3e | QA-PMT17-01 refresh lama yang berhasil (PMT-23) | **Dikerjakan di iterasi ini.** |
| 3a | Beranda/Dompet ikut tanggal server + nit layar lama yang terlihat di HP + tipe `DueShare.dueStatus` (PMT-24 s.d. PMT-29, semuanya mobile) | **Dikerjakan di iterasi ini.** |
| 3-x | QA-03, urutan validasi `dueDate`, `slice` berlebih di backend (`split-bill.use-cases.ts:292`, `home.use-cases.ts:45-46`), H28-1, H28-2 | **Diterima** (hanya lewat API, tanpa efek perilaku, atau info), backlog pasca-pematangan. |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM | Belum. Iterasi berikutnya. |

**KosKita belum siap untuk tes di HP**: butir 3 (3e dan 3a) sedang dikerjakan, butir 4 belum.

### 24.9 Backlog setelah iterasi ini (urut prioritas)

1. **Pematangan 4:** panduan menjalankan lewat Expo Go dan daftar cek manual di HP untuk Lead PM (pakai peta alur `docs/03-desain.md` bagian 20, skenario 18.8, skenario sinyal lambat PMT-17/PMT-23, dan jam HP salah PMT-26). Setelah lolos, tulis "KosKita siap untuk tes di HP" dan berhenti sampai ada arahan Lead PM.
2. **D1** upgrade Prisma (+ sisa D3), hanya setelah `test:db` hijau di PostgreSQL asli.
3. **Pasca-pematangan (diterima):** QA-03, urutan validasi `dueDate`, `slice` berlebih di backend (`apps/backend/src/split-bill/domain/split-bill.use-cases.ts:292`, `apps/backend/src/home/domain/home.use-cases.ts:45-46`), H28-1, H28-2, D2, S9, R2–R4, H27-2/3/4, H27-7, H27-8, H27-10, H27-11, flaky `joinedAt` di suite db, tanggal server di layar Patungan dan Kuliah.
4. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 24.10 Selesai jika

- **Tidak ada satu pun `it.failing` di repo.** Kelima tes (2× QA-PMT17-01, QA-PRB-01a, QA-PRB-01b, QA-PRB-02) jadi `it` dan hijau.
- Semua contoh uji PMT-23 s.d. PMT-28 lolos, dan semua tes PMT-12, PMT-17, PMT-18 tetap lolos.
- `git diff` di `contracts/`, `apps/backend/`, dan `apps/backend/prisma/` kosong (`slice` berlebih di backend sengaja tidak disentuh). Kontrak tetap 1.7.0.
- `DueShare.dueStatus` di mobile bertipe `Exclude<DueStatus, 'none'>`, dan typecheck menolak `DueShare` dengan `dueStatus: 'none'`.
- `npm run test:mobile`, typecheck, dan lint mobile hijau; jumlah tes mobile tidak turun dari 392. Backend tetap 44 suite / 534 tes hijau.
- Pesan "worker failed to exit" hilang, atau penyebabnya dicatat.
- Tidak ada layar, field, endpoint, atau teks baru. `docs/01-produk.md` bersih dari karakter tak terlihat mentah.

---

## 25. Fase pematangan, Iterasi 2026-12-28 #5: Siap tes di HP (PMT-30 s.d. PMT-34)

> Ditulis Rina, Senin 28 Desember 2026. Iterasi keenam **fase pematangan**, butir 4 dari Lead PM. **Tidak ada fitur baru**: tidak ada layar, field, endpoint, teks aplikasi, status, atau migrasi baru. **Kontrak tetap 1.7.0.** Hasil utama iterasi ini berupa **dokumen** (panduan dan daftar cek), ditambah satu kerapian kecil di mobile.

### 25.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 24 (iterasi #4) | Paket PMT-23 s.d. PMT-29. Backlog 24.9 menaruh **butir 4** (panduan Expo Go + daftar cek manual) di urutan pertama. |
| Review akhir Joko iterasi #4 (ulang ke-1, 28 Des) | **LOLOS.** QA-PMT26-01 dan QA-PMT27-01 **beres** di revisi v2 Dimas (`usableServerDate` di `domain/wallet/wallet.ts`, `createToastTimer` + tes timer palsu). Mobile 26 suite / 452 tes, backend e2e 21 suite / 253 tes, typecheck dan lint hijau, `git diff` kontrak dan backend kosong, tidak ada `it.failing`. Catatan non-blok: **N-a** D3 `budget-screen.tsx:39` masih membaca tanggal lewat `qc.getQueryData`, bukan `useServerMonth` + `usableServerDate`; **N-b** `slice` berlebih backend tetap pasca-pematangan (K178). Joko belum menulis "siap tes di HP" karena butir 2 dan 4. |
| `docs/qa/2026-12-28-review.md` (Gilang) | Lolos. QA-PMT26-01 (sedang) dan QA-PMT27-01 (rendah), keduanya sudah ditutup di revisi v2. |
| `docs/security/audit-20261228-pmt23.md` (Hendra) | Lolos. H28-3 info (token yatim saat `superseded`, diterima, opsional pasca-pematangan). D1/D2 lama. S3–S7 dan N1 tetap tutup. Smoke test PostgreSQL asli tetap **belum teruji**. |
| `docs/cara-menjalankan.md` | Sudah ada **langkah 5** "Buka aplikasi di HP dengan Expo Go" (Wi-Fi sama, `EXPO_PUBLIC_API_URL` = IP laptop, cek `/v1/health` dari browser HP, pindai QR, opsi hotspot) dan langkah 6 smoke test (Jalur A PostgreSQL Windows, Jalur B Docker `infra/docker-compose.yml`). Yang **belum ada**: urutan lengkap dari nol sampai bisa dicoba di HP dalam satu tempat, cara membuka firewall Windows yang aman, cek versi Expo Go terhadap SDK 58, dan daftar cek manual untuk Lead PM. |
| Kode dan skrip (dicek 28 Des) | Expo `~58.0.26`, React Native 0.88.1. `npm run doctor` sudah memperingatkan `EXPO_PUBLIC_API_URL` berisi `localhost`/`127.0.0.1` dan IP yang tidak cocok dengan IP laptop, serta mengecek `/v1/health` di `127.0.0.1`. Rute aplikasi: Masuk, Daftar, Profil, tab Beranda/Dompet/Patungan/Kuliah, Transaksi baru/detail, Anggaran (D3), Ringkasan, Grup baru/gabung/detail, Tagihan baru/detail, Jadwal baru/detail, Tugas baru/detail. |

Kesimpulan: butir 1 dan 3 sudah selesai (3 tinggal satu nit kecil N-a), butir 2 selesai sebatas yang diminta Lead PM (skrip dan langkah siap, belum teruji karena mesin tim tidak punya PostgreSQL/Docker). Yang tersisa: **butir 4**.

Catatan: di langkah ini aku tidak bisa mengecek sendiri apakah Docker/PostgreSQL ada di mesin build (perintahnya diblokir izin sesi). Status butir 2 tetap seperti laporan terakhir Indah dan Hendra: belum teruji.

### 25.2 Riset singkat (28 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T57 | Expo Go tersambung ke laptop lewat jaringan lokal. Kalau gagal, penyebab paling umum adalah firewall/proxy yang memblokir koneksi masuk, HP dan laptop beda jaringan, dan di iPhone izin **Jaringan Lokal** untuk Expo Go mati. Pesan error membedakan masalahnya: "timed out" = HP tidak dapat balasan dari laptop (firewall/jaringan); "could not connect" = laptop terjangkau tapi server Expo tidak menerima. Di Windows, solusi yang sering dipakai adalah aturan masuk untuk port Metro (8081) dan port API. Mode tunnel ada, tapi lebih lambat dan tidak membantu koneksi ke API lokal. | [Expo docs, development server connection](https://docs.expo.dev/troubleshooting/development-server-connection/), [Expo Forums, LAN di Windows 10](https://forums.expo.io/t/expo-lan-while-development-not-working-on-windows10-how-to-resolve-the-following/54743), [Medium, Expo Go vs Wi-Fi](https://medium.com/wereform/when-expo-go-refuses-to-load-my-unexpected-war-with-wi-fi-afb5c7ce8737), [blog, Expo Go gagal tersambung di Windows](https://friendlydevbug.blogspot.com/2023/12/why-expo-go-app-fails-to-connect-with.html) |
| T58 | Daftar cek manual aplikasi HP yang baik selalu memuat skenario **gangguan**: jaringan putus lalu tersambung lagi **di tengah request**, aplikasi ke latar belakang lalu dibuka lagi, layar dikunci, ganti Wi-Fi ke data seluler. Yang dicek bukan cuma gangguannya, tapi **pemulihannya**: data tidak hilang, tidak ada kiriman ganda, pesan error jelas. | [TechTarget, checklist mobile app testing](https://www.techtarget.com/it-infrastructure/tip/Checklist-for-mobile-app-testing-15-gaps-to-look-for), [DZone, interrupt testing](https://dzone.com/articles/interrupt-testing-bulletproof-app-real-world), [Ministry of Testing, iOS lifecycle](https://www.ministryoftesting.com/insights/10-ways-to-test-ios-apps-across-different-states-and-lifecycle-stages), [Perforce, interruption testing](https://www.perforce.com/blog/perfecto/interruption-testing) |

Catatan kejujuran data: saran firewall Windows berasal dari forum dan blog lama (2021–2023), bukan dokumen resmi Expo terbaru, jadi Indah perlu mencobanya di mesin sendiri sebelum ditulis sebagai langkah pasti. Sumber T58 kebanyakan blog vendor QA, bukan standar; isinya saling sejalan dan cocok dengan bug yang memang pernah kita temukan (PMT-17, PMT-23, QA-PMT26-01 semuanya soal sinyal lambat, latar belakang, dan jam).

### 25.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **Butir 4 lengkap (panduan + daftar cek) + nit N-a** | Menutup checklist pematangan. N-a kecil, satu berkas mobile, dan memang "nit Joko" yang disebut butir 3. Sesudah lolos, KosKita bisa dinyatakan siap tes di HP. | Mobile tetap ikut berubah sedikit, jadi QA tetap menjalankan tes mobile. | **Dipilih** |
| B. Butir 4 saja, N-a ke pasca-pematangan | Murni dokumen, paling aman. | D3 tetap satu-satunya layar Dompet yang bisa memakai tanggal server basi saat refetch gagal (pola QA-PMT26-01), dan itu bisa terlihat saat Lead PM mencoba skenario jam HP salah. | Tidak dipilih |
| C. Butir 4 + seed data uji (dua akun, grup, tagihan) | Lead PM lebih cepat mencoba Patungan. | Skrip baru di backend/infra, menyentuh database, dan cenderung jadi "fitur". Dua akun bisa dibuat sendiri lewat layar Daftar dalam 2 menit. | Tidak dipilih |
| D. Butir 4 + H28-3 (cabut token yatim) | Sesi yatim di DB hilang. | Info saja, tidak terasa di HP, menambah request saat sinyal buruk. | Tidak dipilih (tetap diterima, pasca-pematangan) |

### 25.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: "Siap tes di HP" (PMT-30 s.d. PMT-34).**

1. **Butir 4 sekarang, karena hanya itu yang tersisa.** Butir 1 dan 3 sudah lolos review Joko. Butir 2 sudah selesai sebatas yang diminta Lead PM (kalau tidak ada Docker: skrip dan langkah ditulis, dicatat belum teruji).
2. **Satu tempat untuk tes di HP.** Langkah 5 yang ada sudah benar, tapi tersebar di antara catatan update per iterasi. Lead PM butuh satu bagian yang bisa diikuti dari atas ke bawah tanpa membaca riwayat iterasi.
3. **Daftar cek ditulis dari sisi pengguna, bukan dari sisi kode.** Tiap butir berisi langkah di HP, hasil yang diharapkan (teks persis dari aplikasi), dan kolom hasil. Skenario gangguan (T58) dimasukkan karena justru di situlah bug kita selama ini muncul.
4. **N-a ikut, karena kecil dan terlihat.** Lead PM akan mencoba skenario jam HP salah (PMT-26). D3 sebaiknya memakai sumber tanggal yang sama dengan D1/D2/D4 supaya hasilnya konsisten.
5. **Firewall dibuka seperlunya.** Panduan hanya boleh menyuruh membuka port 3000 dan 8081 untuk profil jaringan **Private**, bukan mematikan firewall dan bukan untuk profil Public (Wi-Fi kampus/kafe).
6. **Tidak ada layanan berbayar atau cloud.** Mode tunnel Expo tidak dijadikan jalan utama (lewat server luar, dan API lokal tetap butuh LAN). Cadangan saat Wi-Fi kos memblokir antar perangkat: hotspot dari HP, seperti yang sudah tertulis.
7. **Kompatibilitas kontrak.** Kontrak tetap **1.7.0** tanpa perubahan. Backend dan skema tidak berubah.

### 25.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-30 | Bagian "Tes di HP sungguhan" di `docs/cara-menjalankan.md`: dari nol sampai bisa masuk di Expo Go, plus penanganan masalah koneksi | butir 4 | devops |
| PMT-31 | Daftar cek manual di HP untuk Lead PM: `docs/qa/cek-manual-hp.md` | butir 4 | QA (isi), desain (teks yang diharapkan) |
| PMT-32 | Peta "layar → butir cek" dan daftar teks yang diharapkan untuk daftar cek | butir 4 | desain |
| PMT-33 | D3 Anggaran memakai sumber tanggal server yang sama dengan D1/D2/D4 (`useServerMonth` + `usableServerDate`) | nit Joko N-a | mobile |
| PMT-34 | Status checklist pematangan dan pernyataan siap tes di HP | butir 1–4 | PM, tech lead |

Di luar lingkup: seed data uji, H28-3, D1 upgrade Prisma (+ sisa D3), D2, N-b `slice` backend, QA-03, urutan validasi `dueDate`, H28-1, H28-2, dan semua butir di backlog pasca-pematangan 24.9 no. 3. Fitur beku tetap beku (KLH-03, DPT-06, DPT-05).

#### PMT-30 · Panduan "Tes di HP sungguhan" (Indah)

**Sebagai** Lead PM yang mau mencoba KosKita di HP sendiri, **saya ingin** satu panduan yang bisa diikuti dari atas ke bawah **agar** dalam sekali duduk aplikasi sudah jalan di HP tanpa harus bertanya ke tim.

- Bagian baru (misalnya **"7. Tes di HP sungguhan"**) di `docs/cara-menjalankan.md`, ditautkan dari "Ringkasan cepat" di atas. Isi bagian lama tidak dihapus; boleh merujuk ke langkah 1–5.
- Urutan minimal:
  1. **Siapkan HP:** pasang **Expo Go** dari Play Store/App Store, dan pastikan Expo Go mendukung **SDK 58** (cara mengeceknya ditulis; kalau Expo Go di toko sudah pindah ke SDK lain, tulis gejalanya dan langkah yang bisa dilakukan, tanpa EAS Build).
  2. **Siapkan laptop:** `npm run setup`, `npm run setup:env`, `npm run db:migrate` (rujuk langkah 1–3), lalu `npm run doctor` sampai tidak ada baris gagal.
  3. **Satu jaringan:** HP dan laptop di Wi-Fi yang sama, atau hotspot dari HP.
  4. **Firewall Windows:** perintah yang bisa disalin untuk membuka port **3000** (API) dan **8081** (Metro) **hanya untuk profil Private**, cara memastikan jaringan Wi-Fi kos diset Private, dan cara menghapus aturannya lagi. Dilarang menyarankan mematikan firewall.
  5. **Jalankan:** `npm run dev:backend` di terminal 1, `npm run dev:mobile` di terminal 2, buka `http://IP-laptop:3000/v1/health` di browser HP, lalu pindai QR.
  6. **Buat dua akun uji** lewat layar Daftar (misalnya `uji1@koskita.local` dan `uji2@koskita.local`, sandi bebas), karena beberapa butir cek Patungan butuh dua akun. Tidak ada seed atau data asli.
  7. **Selesai tes:** hentikan backend dan Expo, kembalikan tanggal/jam HP ke otomatis, dan (opsional) hapus aturan firewall.
- **Tabel masalah umum**, minimal: "timed out" saat membuka QR (firewall/jaringan beda), "could not connect" (Expo belum jalan atau port berubah), iPhone tidak bisa tersambung (izin Jaringan Lokal untuk Expo Go), aplikasi terbuka tapi semua layar error jaringan (`EXPO_PUBLIC_API_URL` salah atau port 3000 terblokir; jalankan `npm run doctor`), IP laptop berubah setelah ganti Wi-Fi (ubah `.env` mobile lalu `start -- -c`), Wi-Fi kampus/kos memblokir antar perangkat (pakai hotspot).
- Semua perintah memakai pola repo (`npm run ...`, `npm --prefix apps/<app> run ...`), gratis, tanpa layanan cloud, tanpa API key, tanpa EAS Build.
- Kriteria terima: Indah menjalankan sendiri langkah yang bisa dijalankan di mesin build (setup, doctor, backend, Expo sampai QR muncul) dan menuliskan hasilnya di laporan. Langkah yang butuh HP sungguhan ditandai **"dicoba Lead PM"**, bukan diklaim sudah teruji.

#### PMT-31 · Daftar cek manual di HP (Gilang, dibantu Citra)

**Sebagai** Lead PM, **saya ingin** daftar cek yang bisa dicentang satu per satu di HP **agar** aku tahu persis apa yang harus dicoba, hasil apa yang benar, dan bisa melaporkan yang salah dengan jelas.

- Berkas baru `docs/qa/cek-manual-hp.md`, ditautkan dari bagian PMT-30.
- Format tiap butir: **ID** (`HP-01`, `HP-02`, ...), **langkah di HP**, **hasil yang diharapkan** (teks persis dari aplikasi bila ada), kolom **hasil** (`[ ] lolos  [ ] gagal`) dan **catatan**. Di akhir ada cara melapor kalau gagal: ID butir, merek/OS HP, langkah, foto layar.
- Bisa diselesaikan dalam **±45 menit** dengan satu HP (dua akun dipakai bergantian). Butir yang butuh dua HP ditandai opsional.
- Butir **wajib** (minimal, boleh ditambah Gilang):
  1. **Akun (AKN-01/02/03):** daftar, keluar, masuk lagi, ubah profil; sandi salah menampilkan pesan yang benar.
  2. **Beranda (BRD-01):** ringkasan hari ini tampil, ajakan anggaran saat belum ada anggaran.
  3. **Dompet (DPT-01 s.d. DPT-04, DPT-07, DPT-08):** catat pemasukan dan pengeluaran, label "Hari ini/Kemarin", atur anggaran, jatah harian dan "Minggu ini", ringkasan per kategori, buka bulan lalu.
  4. **Patungan (PTG-01 s.d. PTG-04, PTG-06 s.d. PTG-08):** akun 1 buat grup dan bagikan kode, akun 2 gabung, buat tagihan dengan tenggat, tandai lunas, saldo grup, "Buat lagi", pesan tagih lewat menu bagikan.
  5. **Kuliah (KLH-01, KLH-02, KLH-04):** jadwal mingguan, tugas dengan deadline, tandai ujian.
  6. **Teks aman (PMT-20, PRB-01):** tempel nama dengan karakter tersembunyi → ditolak dengan pesan "Tidak boleh berisi baris baru atau karakter tersembunyi"; emoji gabungan tetap boleh.
  7. **Gangguan jaringan (T58, PMT-17/PMT-23):** matikan Wi-Fi HP saat menyimpan transaksi → pesan error jelas, isi form tidak hilang, tidak ada transaksi ganda setelah Wi-Fi nyala dan disimpan ulang; matikan backend sebentar lalu nyalakan → aplikasi pulih dengan tarik-untuk-muat-ulang tanpa keluar akun.
  8. **Latar belakang dan kunci layar (T58):** taruh aplikasi di latar belakang ±1 menit di tengah mengisi form, kunci lalu buka layar → kembali ke layar yang sama.
  9. **Sesi (PMT-17, PMT-23):** tekan Keluar saat sinyal lambat (misal Wi-Fi dimatikan sesaat lalu dinyalakan) → tetap keluar; masuk sebagai akun 2 → yang tampil data akun 2, bukan akun 1.
  10. **Jam HP salah (PMT-26, PMT-33):** matikan tanggal otomatis, majukan dan mundurkan tanggal HP → Dompet, form transaksi, Ringkasan, dan Anggaran tetap memakai tanggal server; saat backend dimatikan, layar memakai jam HP tanpa layar error. Kembalikan ke otomatis.
  11. **Batas percobaan (PMT-03):** sandi salah 5 kali → percobaan ke-6 ditolak walau sandi benar (cara reset: restart backend).
  12. **Tampilan:** ukuran huruf HP diperbesar dan mode gelap/terang sistem (kalau didukung desain) → teks tidak terpotong dan tombol tetap bisa diketuk.
- Kriteria terima: tiap butir menunjuk ke ID fitur/PMT asalnya, hasil yang diharapkan cocok dengan perilaku sekarang (Gilang mengecek terhadap kode dan tes, Citra terhadap teks desain), dan tidak ada butir yang meminta perubahan kode.

#### PMT-32 · Peta layar dan teks yang diharapkan (Citra)

- Bagian baru di `docs/03-desain.md`: tabel **layar → rute → butir cek HP** (pakai daftar rute di 25.1) dan daftar **teks persis** yang dipakai sebagai "hasil yang diharapkan" di PMT-31 (pesan error, toast 422, label Hari ini/Kemarin, pesan sesi berakhir, pesan terlalu banyak percobaan).
- Tidak ada teks atau layar baru. Kalau Citra menemukan teks di aplikasi yang beda dengan desain, **dicatat di laporan**, tidak diubah di iterasi ini.

#### PMT-33 · D3 Anggaran memakai sumber tanggal server yang sama (nit Joko N-a)

**Sebagai** pengguna yang jam HP-nya salah dan server sedang tidak terjangkau, **saya ingin** layar Anggaran memilih bulan dengan aturan yang sama dengan layar Dompet lain **agar** bulan yang tampil di Dompet dan di form Anggaran tidak berbeda.

- `budget-screen.tsx` mengambil tanggal server lewat `useServerMonth()` + `usableServerDate(...)`, bukan `qc.getQueryData(queryKeys.home)`. Bulan tetap **dikunci saat form dibuka** (PRB-05), dan urutan pemilihannya tetap: param `month` yang sah (±1 dari bulan server, PMT-27) → bulan server yang masih sah → jam HP.
- Tidak ada perubahan teks, layar, atau request.
- Contoh uji wajib:
  1. Data Beranda `2026-12-28` lalu refetch gagal, jam HP `2027-01-02`, tanpa param → D3 membuka **Januari 2027** (jam HP), sama dengan D1.
  2. Data Beranda `2026-12-28` dan sah, jam HP `2027-01-02`, tanpa param → D3 membuka **Desember 2026**.
  3. Param `2026-11` dengan bulan server `2026-12` → **November 2026**; param `2026-10` → **Desember 2026** (PMT-27 tetap).
  4. Bulan yang sudah terkunci tidak berubah walau data Beranda berganti saat form terbuka.

#### PMT-34 · Status checklist dan pernyataan siap tes di HP

- Setelah PMT-30 s.d. PMT-33 lolos QA, audit, dan review akhir Joko, checklist 25.7 diperbarui: butir 3 dan 4 **selesai**, butir 2 tetap **"selesai sebatas yang diminta, belum teruji ke PostgreSQL asli"** (kecuali Indah berhasil menjalankan `npm run test:db`).
- Joko di review akhir menulis **"KosKita siap untuk tes di HP"** bila semua di atas terpenuhi. Sesudah itu **tidak ada iterasi baru tanpa arahan Lead PM.**

### 25.6 Catatan untuk peran lain (kontrak tetap 1.7.0)

- **Bagus (Arsitek):** kontrak **tidak berubah**. Cukup catat di `docs/02-arsitektur.md` bahwa D3 sekarang memakai jalur `useServerMonth` + `usableServerDate` (PMT-33), dan N-b/H28-3 tetap diterima sampai pasca-pematangan.
- **Citra (Desain):** PMT-32. Bantu Gilang memastikan "hasil yang diharapkan" di daftar cek memakai teks persis.
- **Fitri (Database):** **tidak ada perubahan skema atau migrasi.** Tulis "tidak ada perubahan skema" di laporan.
- **Dimas (Mobile):** PMT-33 saja, pola TDD (tes dulu, pastikan merah, perbaiki). Typecheck, lint, dan tes mobile hijau; jumlah tes tidak turun dari 452.
- **Eko (Backend):** **tidak ada perubahan kode backend.** Jalankan `npm --prefix apps/backend test`, `lint`, `typecheck` sebagai pembanding (acuan unit 23 suite / 281 tes, e2e 21 suite / 253 tes) dan tulis hasilnya.
- **Gilang (QA):** PMT-31, plus cek PMT-33 (termasuk lewat tahun 31 Des/1 Jan). Coba sendiri butir daftar cek yang bisa dicoba tanpa HP (misalnya lewat Expo web atau tes), dan tandai jujur mana yang hanya bisa dicoba Lead PM di HP.
- **Hendra (Keamanan):** periksa panduan PMT-30: firewall hanya port 3000 dan 8081, profil Private, tidak menyuruh mematikan firewall, tidak menyarankan tunnel/layanan luar sebagai jalan utama, tidak menyuruh membagikan `.env` atau `JWT_ACCESS_SECRET`, akun uji tidak memakai email/sandi asli. Pastikan PMT-33 hanya tampilan (server tetap menolak bulan yang tidak bisa diubah dengan 422).
- **Indah (DevOps):** PMT-30. Coba sekali lagi apakah ada Docker atau PostgreSQL di mesin build; kalau ada, jalankan `npm run test:db` (Jalur A atau B) dan laporkan. Kalau tidak, butir 2 tetap "belum teruji".
- **Joko (Tech Lead):** PMT-34 di review akhir.

### 25.7 Checklist fase pematangan (status 28 Desember 2026, setelah iterasi ini direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta Lead PM: skrip (`npm run test:db`, `db:test:up/down`, `infra/docker-compose.yml`) dan langkah di `docs/cara-menjalankan.md` langkah 6 siap, belum teruji ke PostgreSQL asli** (mesin tim tidak punya PostgreSQL/Docker). Menunggu Lead PM menjalankan Jalur A atau B. |
| 2b | D1 naikkan Prisma (+ sisa D3) | Ditunda sampai `test:db` hijau di PostgreSQL asli. |
| 3a | Beranda/Dompet ikut tanggal server (PMT-24 s.d. PMT-27), termasuk QA-PMT26-01 | **Selesai.** Lolos review akhir Joko ulang ke-1, 28 Des. |
| 3b | Temuan rendah dan nit (PMT-11 s.d. PMT-16) | **Selesai.** |
| 3c | Karakter terlarang K154 (PMT-20) | **Selesai.** |
| 3d | Sisa bug paket 3b (PMT-17, 18, 19, 21, 22) | **Selesai.** |
| 3e | QA-PMT17-01 refresh lama yang berhasil (PMT-23) | **Selesai.** |
| 3f | Nit layar lama, tipe `DueShare`, kebersihan tes (PMT-28, PMT-29), QA-PMT27-01 | **Selesai.** |
| 3g | Nit Joko N-a: D3 memakai sumber tanggal server yang sama (PMT-33) | **Dikerjakan di iterasi ini.** |
| 3-x | QA-03, urutan validasi `dueDate`, N-b `slice` berlebih backend, H28-1, H28-2, H28-3 | **Diterima** (hanya lewat API, tanpa efek perilaku, atau info), backlog pasca-pematangan. |
| 4 | Panduan Expo Go + daftar cek manual di HP untuk Lead PM (PMT-30 s.d. PMT-32) | **Dikerjakan di iterasi ini.** |

**KosKita belum siap untuk tes di HP**: butir 4 dan nit 3g sedang dikerjakan. Kalau iterasi ini lolos review akhir, KosKita dinyatakan siap untuk tes di HP (PMT-34), dengan catatan butir 2 belum teruji ke PostgreSQL asli.

### 25.8 Urutan pengerjaan dalam iterasi

| Urutan | Pekerjaan | Kenapa urutan ini |
|---|---|---|
| 1 | PMT-33 (Dimas) | Satu-satunya perubahan kode; daftar cek butir 10 bergantung padanya. |
| 2 | PMT-32 (Citra) | Teks yang diharapkan dibutuhkan Gilang. |
| 3 | PMT-30 (Indah) | Daftar cek merujuk ke panduan ini. |
| 4 | PMT-31 (Gilang) | Disusun setelah panduan dan teks pasti. |
| 5 | Audit Hendra, lalu PMT-34 (Joko) | Gerbang terakhir sebelum pernyataan siap tes di HP. |

### 25.9 Backlog setelah iterasi ini (urut prioritas)

1. **Lead PM tes di HP** memakai `docs/qa/cek-manual-hp.md`. Hasil yang gagal jadi bahan iterasi berikutnya, **hanya kalau Lead PM mengarahkan**.
2. **Butir 2 teruji:** Lead PM menjalankan `npm run test:db` (Jalur A atau B). Kalau hijau, baru **D1** upgrade Prisma (+ sisa D3).
3. **Pasca-pematangan (diterima):** QA-03, urutan validasi `dueDate`, N-b `slice` berlebih backend (`apps/backend/src/split-bill/domain/split-bill.use-cases.ts:292`, `apps/backend/src/home/domain/home.use-cases.ts:45-46`), H28-1, H28-2, H28-3, D2, S9, R2–R4, H27-2/3/4, H27-7, H27-8, H27-10, H27-11, flaky `joinedAt` di suite db, tanggal server di layar Patungan dan Kuliah, seed data uji.
4. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 25.10 Selesai jika

- `docs/cara-menjalankan.md` punya bagian "Tes di HP sungguhan" yang memenuhi semua poin PMT-30, dan langkah yang tidak bisa dicoba di mesin build ditandai "dicoba Lead PM".
- `docs/qa/cek-manual-hp.md` ada, memuat 12 kelompok butir wajib PMT-31 dengan ID, langkah, hasil yang diharapkan, dan kolom hasil, serta cara melapor.
- `docs/03-desain.md` punya peta layar → rute → butir cek dan daftar teks yang diharapkan (PMT-32).
- Contoh uji PMT-33 lolos. `npm run test:mobile`, typecheck, dan lint mobile hijau; jumlah tes mobile tidak turun dari 452. Backend tetap hijau (unit 23 suite / 281 tes, e2e 21 suite / 253 tes). Tidak ada `it.failing`.
- `git diff` di `contracts/`, `apps/backend/`, dan `apps/backend/prisma/` kosong. Kontrak tetap 1.7.0.
- Tidak ada layar, field, endpoint, atau teks aplikasi baru.
- Review akhir Joko menulis "KosKita siap untuk tes di HP" (PMT-34), atau menulis alasan kenapa belum.

---

## 26. Fase pematangan, Iterasi 2026-12-29 #6: Tutup butir 4 (PMT-35 s.d. PMT-38)

> Ditulis Rina, Selasa 29 Desember 2026. Iterasi ketujuh **fase pematangan**. **Tidak ada fitur baru** dan **tidak ada perubahan kode**: tidak ada layar, field, endpoint, teks aplikasi, status, atau migrasi baru. **Kontrak tetap 1.7.0.** Iterasi ini hanya melengkapi dokumen yang tertinggal dari iterasi #5 supaya pernyataan "siap tes di HP" bisa ditulis.

### 26.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 25 (iterasi #5) | Paket PMT-30 s.d. PMT-34. PMT-34 mensyaratkan PMT-30 s.d. PMT-33 lolos sebelum pernyataan siap tes di HP. |
| Review akhir Joko iterasi #5 (v2, 29 Des) | **LOLOS** untuk PMT-32 (Citra) dan PMT-33 (Dimas). Mobile 28 suite / 470 tes, backend unit 23 / 281, e2e 21 / 253, kontrak dan backend tidak berubah, tidak ada `it.failing`. **PMT-34 belum bisa ditulis** karena (1) PMT-30 belum ada saat review (langkah Indah memang jalan sesudah review), dan (2) **PMT-31 `docs/qa/cek-manual-hp.md` belum dibuat**. Nit non-blok: regex teks sumber di cek statis no. 6/7 tes PMT-33; rujukan baris T16 di desain 24.4 bergeser `budget-screen.tsx:115` → `:113`; query bersih-bersih `docs/04-database.md` 25.4 langkah 1 ikut menghapus grup tanpa anggota milik akun non-uji. |
| `docs/qa/2026-12-28-review-pmt33.md` (Gilang) | Lolos. 8 tes QA PMT-33 hijau. Info: D3 tanpa cache dan tanpa param terkunci ke bulan HP (keputusan K180, dijaga 422). Nit regex sama dengan Joko. |
| `docs/security/audit-20261228-pmt33.md` (Hendra) | Lolos. D1/D2 lama, H28-1/2/3 info. S3–S7 dan N1 tetap tutup. Smoke test PostgreSQL asli tetap **belum teruji**. Audit ini belum memeriksa panduan PMT-30 (poin Hendra di 25.6), karena panduannya baru ditulis sesudah audit. |
| `docs/cara-menjalankan.md` (dicek 29 Des) | Bagian **"7. Tes di HP sungguhan"** (7.1–7.9) **sudah ada** dari langkah Indah (commit build iterasi #5): Expo Go SDK 58, `npm run doctor`, satu jaringan/hotspot, firewall port 3000 dan 8081 profil Private dengan perintah tambah/cek/hapus, larangan mematikan firewall dan memakai tunnel, dua akun `uji1/uji2@koskita.local`, tabel masalah umum, dan langkah selesai tes. Tiap langkah ditandai "dicoba di laptop build" atau "dicoba Lead PM". 7.7 merujuk ke `docs/qa/cek-manual-hp.md`, yang **belum ada**: tautannya masih buntu. |
| `docs/03-desain.md` bagian 24 | Bahan lengkap untuk PMT-31: urutan sesi 24.1 (K-1 s.d. K-12), peta layar 24.2, penanda akun/tanggal 24.3, 62 teks persis 24.4, wireframe dan pecahan K-7 (a, c, d wajib; b catatan) 24.5, daftar "bukan gagal" 24.6, penilaian K-8/K-12 24.7, aksesibilitas opsional 24.8. |
| `docs/qa/` | Belum ada `cek-manual-hp.md`. |

Kesimpulan: butir 1 dan 3 selesai. Butir 2 selesai sebatas yang diminta (belum teruji ke PostgreSQL asli). Butir 4 tinggal **satu berkas (PMT-31)** dan **satu pemeriksaan (audit panduan PMT-30)**.

Catatan: di langkah ini perintah `git` lewat shell diblokir izin sesi, jadi isi commit terakhir aku simpulkan dari berkas di repo dan laporan agen di folder Kantor, bukan dari `git show`.

### 26.2 Riset singkat (29 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T59 | Satu build Expo Go hanya mendukung satu SDK. Versi Expo Go di toko mengikuti SDK terbaru, tapi per Mei 2026 Expo Go untuk SDK 55 tertahan di App Store, dan pengumuman beta SDK 58 menyebut versi toko baru menyusul setelah rilis stabil. Di **Android**, build Expo Go untuk SDK tertentu bisa dipasang gratis dari expo.dev/go. Di **iPhone fisik**, SDK yang bukan versi toko butuh `eas go`, yang **memerlukan Apple Developer Program berbayar**, jadi tidak boleh dipakai di proyek ini. | [Expo changelog, Expo Go and the App Store May 2026](https://expo.dev/changelog/expo-go-and-app-store-may-2026), [Expo docs, Expo Go version mismatch](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/), [Expo changelog, SDK 58 beta](https://expo.dev/changelog/sdk-58-beta.md) |
| T60 | Daftar cek uji terima yang bisa dipakai non-developer memuat per butir: langkah, hasil yang diharapkan, hasil sebenarnya, dan lampiran. Laporan bug yang berguna memuat langkah mengulang, tingkat keparahan, hasil yang diharapkan vs yang terjadi, dan foto layar. Daftar cek mobile juga selalu memuat perilaku offline. | [Marker.io, UAT templates](https://marker.io/blog/user-acceptance-testing-template), [BrowserStack, UAT checklist 2026](https://www.browserstack.com/guide/user-acceptance-testing-checklist), [Shake, 87-item mobile checklist](https://shakebugs.com/blog/ultimate-87-item-mobile-app-test-checklist/), [Process Street, mobile QA checklist](https://www.process.st/templates/mobile-app-quality-assurance-checklist/) |

Catatan kejujuran data: halaman Expo tidak menyebut versi SDK yang sedang ada di toko per 29 Desember 2026, jadi aku **tidak bisa memastikan** Expo Go di App Store sudah SDK 58. Panduan 7.1 sudah menangani gejalanya. Yang perlu ditambah cuma saran untuk memakai HP Android lebih dulu (PMT-36). Sumber T60 kebanyakan blog vendor alat uji, tapi isinya saling sejalan dan cocok dengan format PMT-31 yang sudah diputuskan.

### 26.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **PMT-31 + audit panduan PMT-30 + nit dokumen + pernyataan** | Menutup butir 4 seluruhnya. Tidak ada perubahan kode, jadi risiko regresi nol. Tautan buntu di 7.7 tertutup. | Iterasi tanpa hasil kode; tim kode hanya menjalankan tes pembanding. | **Dipilih** |
| B. PMT-31 saja, langsung pernyataan | Paling cepat. | Panduan PMT-30 belum pernah diaudit Hendra (firewall, rahasia, akun uji). Pernyataan siap tes jadi berdiri di atas dokumen yang belum dicek. | Tidak dipilih |
| C. A + perbaiki nit regex tes PMT-33 | Tes lebih tahan perubahan format. | Menyentuh kode tes mobile tanpa bug nyata. Joko dan Gilang sama-sama bilang masih bisa diterima. | Tidak dipilih (pasca-pematangan) |
| D. A + kunci idempoten transaksi (24.5.1 b) | Menutup kasus transaksi dobel. | Butuh perubahan kontrak, dan itu tergolong fitur. Desain 24.12 sendiri menyarankan menunggu sampai Lead PM benar-benar mengalaminya. | Tidak dipilih |

### 26.4 Keputusan dan alasan

**Iterasi ini mengerjakan satu paket: "Tutup butir 4" (PMT-35 s.d. PMT-38).**

1. **PMT-31 jadi prioritas pertama, karena hanya itu yang memblokir.** Semua bahannya sudah ada di desain 24, jadi pekerjaannya tinggal menyusun, bukan merancang ulang. Isi wajibnya tetap sama dengan PMT-31 di 25.5 dan tidak dikurangi.
2. **Panduan PMT-30 harus diaudit sebelum dipakai Lead PM.** Panduan itu menyuruh membuka port firewall. Ini satu-satunya langkah di seluruh fase yang mengubah pengaturan keamanan laptop Lead PM, jadi poin cek Hendra di 25.6 wajib dijalankan.
3. **HP Android disarankan lebih dulu (T59).** Kalau Expo Go di App Store belum SDK 58, iPhone tidak punya jalan gratis. Satu kalimat di 7.1 menghemat waktu Lead PM. Ini perubahan dokumen, bukan fitur.
4. **Nit dokumen ikut karena gratis.** Rujukan baris T16 dan syarat query bersih-bersih di dokumen database dibetulkan di dokumen pemiliknya. Kode tidak disentuh.
5. **Tidak ada perubahan kode di mana pun.** Mobile, backend, `prisma/`, dan `contracts/` harus menghasilkan `git diff` kosong. Ini sengaja: pernyataan "siap tes di HP" harus berlaku untuk kode yang sudah lolos review #5.
6. **Sesudah iterasi ini lolos, tidak ada iterasi baru tanpa arahan Lead PM.** Bahan iterasi berikutnya datang dari hasil tes HP Lead PM.

### 26.5 Daftar butir iterasi

| ID | Butir | Asal | Pemilik utama |
|---|---|---|---|
| PMT-35 | Daftar cek manual di HP `docs/qa/cek-manual-hp.md` (isi PMT-31 tanpa pengurangan) | butir 4, sisa PMT-31 | QA (Gilang) |
| PMT-36 | Audit panduan "7. Tes di HP sungguhan", plus satu saran HP Android di 7.1 | butir 4, sisa audit PMT-30, T59 | keamanan (Hendra), devops (Indah) |
| PMT-37 | Nit dokumen: rujukan baris T16 di desain 24.4, syarat query bersih-bersih di database 25.4 | nit Joko iterasi #5 | desain (Citra), database (Fitri) |
| PMT-38 | Status checklist pematangan dan pernyataan "KosKita siap untuk tes di HP" | butir 1–4 | tech lead (Joko), PM |

Di luar lingkup: semua perubahan kode (termasuk nit regex tes PMT-33), seed data uji, kunci idempoten (24.5.1 b), H28-1/2/3, D1 upgrade Prisma (+ sisa D3), D2, N-b `slice` backend, QA-03, urutan validasi `dueDate`, dan seluruh backlog pasca-pematangan 25.9 no. 3. Fitur beku tetap beku (KLH-03, DPT-06, DPT-05).

#### PMT-35 · Daftar cek manual di HP (Gilang)

**Sebagai** Lead PM yang mau mencoba KosKita di HP sendiri, **saya ingin** satu daftar cek yang bisa dicentang satu per satu **agar** aku tahu apa yang harus dicoba, hasil apa yang benar, dan bisa melapor yang salah dengan jelas tanpa bertanya ke tim.

- Berkas baru `docs/qa/cek-manual-hp.md`. Tautan dari `docs/cara-menjalankan.md` 7.7 sudah ada, jadi nama berkas **harus persis** ini.
- Bagian awal: cara memakai berkas (urutan sesi ±45 menit dari desain 24.1, satu HP, dua akun uji dari panduan 7.6), daftar **"terlihat aneh, tapi bukan gagal"** dari desain 24.6, dan pengingat bahwa K-11 dikerjakan paling akhir.
- Format tiap butir sama dengan PMT-31: **ID** `HP-xx`, **kelompok** (K-1 s.d. K-12), **ID fitur/PMT asal**, **layar** (kode desain 24.2), **langkah di HP**, **hasil yang diharapkan** (teks persis dari desain 24.4, termasuk titik), kolom **hasil** `[ ] lolos  [ ] gagal` dan **catatan**.
- Isi wajib: **12 kelompok** PMT-31 (25.5) dengan urutan desain 24.1. K-7 dipecah sesuai 24.5.1: kasus a, c, d wajib; kasus b hanya catatan "bukan gagal". K-8 dan K-12 memakai kriteria lolos/gagal desain 24.7. K-10 diakhiri pengingat "kembalikan tanggal dan waktu otomatis". Akun di K-9 dicek lewat avatar dan A3, **bukan** "Halo, {nama}".
- Bagian opsional: aksesibilitas desain 24.8 dan butir yang butuh dua HP, ditandai **opsional**.
- Bagian akhir: **cara melapor kalau gagal**, berisi ID butir, merek dan versi OS HP, versi Expo Go, langkah yang dilakukan, yang diharapkan vs yang terjadi, foto layar, dan keluaran `npm run doctor`. Ada larangan eksplisit menempel isi `.env` atau `JWT_ACCESS_SECRET` (selaras panduan 7.2).
- Di kepala berkas ada tabel ringkas **"sudah dicek tim tanpa HP"** vs **"hanya bisa dicoba Lead PM"**. Gilang menandai dengan jujur butir mana yang sudah ia coba sendiri lewat tes otomatis atau Expo web, dan mana yang belum.

Kriteria terima:
1. Semua 12 kelompok ada. Tiap butir punya ID, asal, langkah, hasil yang diharapkan, dan kolom hasil.
2. Teks "hasil yang diharapkan" diambil dari desain 24.4. Joko mengecek acak minimal 5 butir ke kode.
3. Tidak ada butir yang meminta perubahan kode, dan tidak ada langkah yang butuh alat developer (log, database, devtools). Pengecualian: restart backend di K-11, karena sudah tertulis di panduan 7.7.
4. Tidak ada tes `it.failing` baru. Tes mobile tetap 28 suite / 470 tes, kecuali Gilang menambah tes bantu yang lulus.

#### PMT-36 · Audit panduan tes di HP + saran HP Android (Hendra, Indah)

**Sebagai** Lead PM, **saya ingin** panduan yang menyuruh membuka port di laptopku sudah diperiksa tim keamanan **agar** aku tidak membuka celah di laptop atau membocorkan rahasia saat melapor.

- **Hendra** memeriksa `docs/cara-menjalankan.md` bagian 7 terhadap poin 25.6: firewall hanya port 3000 dan 8081, profil **Private** saja, ada perintah menghapus aturan, tidak menyuruh mematikan firewall, tunnel atau layanan luar tidak dijadikan jalan utama, tidak menyuruh membagikan `.env`/`JWT_ACCESS_SECRET`, akun uji memakai `koskita.local`, dan unduhan Expo Go hanya dari expo.dev/go. Hasilnya ditulis di `docs/security/` dengan keputusan lolos atau tidak.
- **Indah** menambah **satu saran** di 7.1, kurang lebih: "Kalau ada HP Android, pakai itu dulu. Expo Go untuk SDK 58 bisa dipasang gratis dari expo.dev/go. Di iPhone, kalau App Store belum menyediakan SDK 58, tidak ada jalan gratis." Isi lain di bagian 7 tidak diubah, kecuali Hendra menemukan masalah.
- Kriteria terima: audit Hendra lolos tanpa temuan kritis atau tinggi di bagian 7. Saran Android ada di 7.1. Tidak ada perintah baru yang butuh layanan berbayar, cloud, API key, atau EAS.

#### PMT-37 · Nit dokumen dari review #5 (Citra, Fitri)

- **Citra:** di `docs/03-desain.md` 24.4, rujukan T16 diubah `budget-screen.tsx:115` → `:113`. Teks T16 tidak berubah.
- **Fitri:** di `docs/04-database.md` 25.4 langkah 1, query bersih-bersih grup diberi syarat supaya hanya menghapus grup yang **pernah punya anggota akun uji**, bukan semua grup tanpa anggota. Ini hanya di dokumen. Tidak ada perubahan skema, migrasi, atau berkas di `prisma/`.
- Kriteria terima: dua perubahan itu ada. `git diff` di `apps/` kosong.

#### PMT-38 · Status checklist dan pernyataan siap tes di HP (Joko, Rina)

- Setelah PMT-35 s.d. PMT-37 lolos QA, audit, dan build lokal, review akhir Joko memperbarui status butir 4 menjadi **selesai** dan menulis **"KosKita siap untuk tes di HP"**, dengan catatan butir 2 belum teruji ke PostgreSQL asli (kecuali `npm run test:db` berhasil dijalankan).
- Kalau ada yang belum lolos, Joko menulis alasannya dan butir mana yang harus diulang. Iterasi baru tetap tidak dibuat tanpa arahan Lead PM.
- Tes pembanding dijalankan sendiri oleh Joko: mobile 28 suite / 470 tes, backend unit 23 / 281, e2e 21 / 253, typecheck dan lint hijau, tidak ada `it.failing`.

### 26.6 Catatan untuk peran lain (kontrak tetap 1.7.0)

- **Bagus (Arsitek):** kontrak **tidak berubah**. Cukup catat di `docs/02-arsitektur.md` bahwa iterasi #6 murni dokumen. Status N-b, H28-3, dan nit regex tes PMT-33 tetap diterima sampai pasca-pematangan.
- **Citra (Desain):** PMT-37. Bantu Gilang kalau ada teks di 24.4 yang perlu diperjelas untuk orang awam. Teks aplikasi tidak boleh diubah.
- **Fitri (Database):** PMT-37 di dokumen saja. Tulis "tidak ada perubahan skema" di laporan.
- **Dimas (Mobile):** **tidak ada perubahan kode mobile.** Jalankan `npm run test:mobile`, typecheck, dan lint sebagai pembanding (acuan 28 suite / 470 tes), lalu tulis hasilnya.
- **Eko (Backend):** **tidak ada perubahan kode backend.** Jalankan unit, e2e, lint, dan typecheck sebagai pembanding (acuan unit 23 / 281, e2e 21 / 253).
- **Gilang (QA):** PMT-35. Ini pekerjaan utama iterasi ini.
- **Hendra (Keamanan):** PMT-36, audit panduan bagian 7, plus cek bahwa `cek-manual-hp.md` tidak menyuruh menempel rahasia saat melapor.
- **Indah (DevOps):** PMT-36, satu saran Android di 7.1. Coba sekali lagi apakah Docker atau PostgreSQL ada di mesin build. Kalau ada, jalankan `npm run test:db` dan laporkan. Kalau tidak, butir 2 tetap "belum teruji".
- **Joko (Tech Lead):** PMT-38 di review akhir.

### 26.7 Urutan pengerjaan dalam iterasi

| Urutan | Pekerjaan | Kenapa urutan ini |
|---|---|---|
| 1 | PMT-37 (Citra, Fitri) | Dokumen yang dirujuk daftar cek sudah benar sebelum disalin. |
| 2 | Tes pembanding (Dimas, Eko) | Memastikan kode masih sama hijaunya dengan review #5. |
| 3 | PMT-35 (Gilang) | Butir utama, disusun dari desain 24 yang sudah rapi. |
| 4 | PMT-36 (Hendra, lalu Indah) | Audit membaca panduan dan daftar cek sekaligus. Saran Android ditambah di langkah build. |
| 5 | PMT-38 (Joko) | Gerbang terakhir sebelum pernyataan siap tes di HP. |

### 26.8 Checklist fase pematangan (status 29 Desember 2026, setelah iterasi ini direncanakan)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3, S4, S5, S6, S7, N1 (PMT-01 s.d. PMT-06) | **Selesai.** |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta Lead PM.** Skrip (`npm run test:db`, `db:test:up/down`, `infra/docker-compose.yml`) dan langkah di `docs/cara-menjalankan.md` langkah 6 sudah siap, tapi **belum teruji** ke PostgreSQL asli karena mesin tim tidak punya PostgreSQL/Docker. Menunggu Lead PM menjalankan Jalur A atau B. |
| 2b | D1 naikkan Prisma (+ sisa D3) | Ditunda sampai `test:db` hijau di PostgreSQL asli. |
| 3a–3f | Beranda/Dompet ikut tanggal server, temuan rendah dan nit, karakter terlarang, sisa bug, refresh lama, nit layar lama | **Selesai.** |
| 3g | Nit Joko N-a: D3 memakai sumber tanggal server yang sama (PMT-33) | **Selesai.** Lolos review akhir Joko #5 (v2), 29 Des. |
| 3h | Nit dokumen review #5 (PMT-37) | **Dikerjakan di iterasi ini.** |
| 3-x | QA-03, urutan validasi `dueDate`, N-b, H28-1/2/3, nit regex tes PMT-33 | **Diterima**, masuk backlog pasca-pematangan. |
| 4a | Peta layar dan teks yang diharapkan (PMT-32) | **Selesai.** Lolos review #5. |
| 4b | Panduan "7. Tes di HP sungguhan" (PMT-30) | **Ditulis**, tinggal audit dan satu saran Android (PMT-36). |
| 4c | Daftar cek manual `docs/qa/cek-manual-hp.md` (PMT-31) | **Belum ada, dikerjakan di iterasi ini (PMT-35).** |

**KosKita belum siap untuk tes di HP.** Yang tersisa hanya butir 4b dan 4c, keduanya berupa dokumen. Kalau iterasi ini lolos review akhir, Joko menulis "KosKita siap untuk tes di HP" (PMT-38), dengan catatan butir 2 belum teruji ke PostgreSQL asli.

### 26.9 Backlog setelah iterasi ini (urut prioritas)

1. **Lead PM tes di HP** memakai `docs/qa/cek-manual-hp.md`, sebaiknya di HP Android. Hasil yang gagal jadi bahan iterasi berikutnya, **hanya kalau Lead PM mengarahkan**.
2. **Butir 2 teruji:** Lead PM menjalankan `npm run test:db` (Jalur A atau B). Kalau hijau, baru **D1** upgrade Prisma (+ sisa D3).
3. **Pasca-pematangan (diterima):** sama dengan 25.9 no. 3, ditambah nit regex tes PMT-33, kunci idempoten `createTransaction`/`createBill` (24.5.1 b, hanya kalau dialami di HP), dan naik SDK Expo kalau Expo Go iPhone tidak cocok dengan SDK 58.
4. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 26.10 Selesai jika

- `docs/qa/cek-manual-hp.md` ada dan memenuhi semua kriteria PMT-35. Tautan di `docs/cara-menjalankan.md` 7.7 tidak buntu lagi.
- Audit Hendra atas panduan bagian 7 lolos. Saran HP Android ada di 7.1 (PMT-36).
- Nit PMT-37 dibetulkan di `docs/03-desain.md` dan `docs/04-database.md`.
- `git diff` di `apps/`, `contracts/`, dan `apps/backend/prisma/` **kosong**. Kontrak tetap 1.7.0. Tes pembanding hijau: mobile 28 suite / 470 tes, backend unit 23 / 281, e2e 21 / 253. Tidak ada `it.failing`.
- Tidak ada layar, field, endpoint, atau teks aplikasi baru.
- Review akhir Joko menulis "KosKita siap untuk tes di HP" (PMT-38), atau menulis alasan kenapa belum.

## 27. Fase pematangan, status 2026-12-29 #7: butir 1–4 selesai, tidak ada iterasi baru

> Ditulis Rina, Selasa 29 Desember 2026. Bagian ini **status penutup**, bukan iterasi. **Tidak ada butir PMT baru**, tidak ada fitur, tidak ada perubahan kode, dan **kontrak tetap 1.7.0**. Sesuai arahan Lead PM: kalau butir 1–4 sudah selesai, iterasi baru tidak dibuat tanpa arahan Lead PM.

### 27.1 Bahan yang dibaca

| Sumber | Isi yang relevan |
|---|---|
| Bagian 26 (iterasi #6) | Paket PMT-35 s.d. PMT-38 "Tutup butir 4". |
| Review akhir Joko iterasi #6 (29 Des) | **LOLOS.** Mobile 29 suite / 476 tes (28/470 + 1 suite tes bantu QA PMT-35), backend unit 23 / 281, e2e 21 / 253, typecheck dan lint hijau, tidak ada `it.failing`, kode produk dan kontrak tidak berubah. Cek acak 6 teks daftar cek ke kode cocok. **PMT-38 ditulis: "KosKita siap untuk tes di HP"**, dengan catatan butir 2 belum teruji ke PostgreSQL asli. Nit non-blok: EPERM `prisma generate` saat build (lingkungan, bukan kode), tafsiran "masih punya anggota akun uji" di query bersih-bersih (asumsi Fitri, diterima), dan saran Android dipindah ke pembuka 7.1. |
| `docs/qa/2026-12-29-review-pmt35.md` (Gilang) | Lolos. Tidak ada bug kode. Tiga temuan rendah **hanya di dokumen desain**: QA-PMT35-01 (urutan K-4 di desain 24.1), QA-PMT35-02 (T47 berbentuk panel bawah, bukan bilah merah), QA-PMT35-03 (T50 muncul di bawah kolom Selesai, bukan bilah merah). Daftar cek sudah memakai perilaku yang benar. |
| `docs/security/audit-20261229-pmt36.md` (Hendra) | Lolos, 10 poin cek panduan bagian 7 terpenuhi. Temuan rendah: **F1** tambah `-RemoteAddress LocalSubnet` di dua aturan firewall, **F2** info, saran firewall di 7.8 belum mengulang `-Profile Private`, **D4** `node-forge` di CLI Expo (tidak ikut bundel). D1/D2 lama. |
| `docs/cara-menjalankan.md` (dicek 29 Des) | Saran "pakai HP Android dulu" **sudah ada** sebagai kotak pembuka 7.1 (baris 597), jadi nit Joko soal posisi saran beres. Perintah firewall 7.4 (baris 645–646) dan tabel 7.8/masalah umum (baris 787) **belum** memakai `-RemoteAddress LocalSubnet`. |
| `docs/03-desain.md` 24.4 (dicek 29 Des) | T47 dan T50 masih tertulis "bilah merah" (baris 3378, 3386). QA-PMT35-01 s.d. 03 belum diterapkan. |

Catatan: perintah `git` lewat shell kembali diblokir izin sesi, jadi status commit aku simpulkan dari berkas di repo dan laporan agen di folder Kantor.

### 27.2 Riset singkat (29 Desember 2026)

| # | Temuan | Sumber |
|---|---|---|
| T61 | Catatan beta SDK 59 menyebut Expo Go versi App Store dan Play Store **tetap SDK 58 sampai awal Januari**, lalu naik ke SDK 59. Pengumuman SDK 58 (15 Okt 2026) menyebut build toko untuk SDK 58 menyusul dalam beberapa minggu. Artinya, saat ini Expo Go dari toko kemungkinan besar cocok dengan KosKita (SDK 58), tapi **setelah awal Januari iPhone tidak punya jalan gratis lagi**. Android tetap bisa memasang Expo Go SDK 58 dari expo.dev/go. | [Expo SDK 59 beta](https://expo.dev/changelog/sdk-59-beta), [Expo SDK 58](https://expo.dev/changelog/sdk-58), [Expo Go and the App Store, May 2026](https://expo.dev/changelog/expo-go-and-app-store-may-2026) |
| T62 | `New-NetFirewallRule ... -RemoteAddress LocalSubnet` membatasi aturan masuk ke perangkat di subnet yang sama, dan bisa digabung dengan `-Profile Private`. Ini cocok dengan saran F1 Hendra untuk Wi-Fi kos yang dipakai bersama. | [Microsoft Learn, New-NetFirewallRule](https://learn.microsoft.com/fr-fr/powershell/module/netsecurity/new-netfirewallrule), [TLDRBins, Windows Firewall](https://tldrbins.github.io/firewall_windows) |

Catatan kejujuran data: tanggal pasti Expo Go SDK 58 masuk toko tidak tercantum jelas di halaman resmi, dan "awal Januari" adalah rencana Expo, bukan janji. Aku **belum bisa memastikan** versi di App Store hari ini. Panduan 7.1 tetap jadi pegangan.

### 27.3 Pilihan yang dipertimbangkan

| Pilihan | Untung | Rugi | Keputusan |
|---|---|---|---|
| A. **Tidak membuat iterasi baru, tulis status penutup, sisa catatan dokumen menunggu arahan Lead PM** | Sesuai arahan Lead PM persis. Kode yang dinyatakan siap tes adalah kode yang lolos review #6, tanpa risiko regresi. | Lima catatan dokumen rendah (F1, F2, QA-PMT35-01/02/03) masih terbuka. | **Dipilih** |
| B. Iterasi #7 kecil "rapikan dokumen" (F1, F2, QA-PMT35-01..03) | Panduan firewall lebih ketat sebelum Lead PM tes. | Melanggar "jangan buat iterasi baru tanpa arahan Lead PM". Semua temuan itu rendah dan tidak memblokir. | Tidak dipilih |
| C. Mulai bahan pasca-pematangan (D4 `audit fix`, nit regex PMT-33, naik SDK 59) | Mendahului masalah Expo Go Januari. | Mengubah kode dan dependensi tanpa arahan, serta membatalkan dasar pernyataan siap tes. | Tidak dipilih |

### 27.4 Keputusan dan alasan

1. **Fase pematangan butir 1–4 dinyatakan selesai. KosKita siap untuk tes di HP**, dengan catatan butir 2 belum teruji ke PostgreSQL asli. Ini mengikuti PMT-38 di review akhir Joko #6.
2. **Tidak ada iterasi baru dan tidak ada butir PMT baru.** Bahan iterasi berikutnya datang dari hasil tes HP Lead PM atau arahan langsung Lead PM.
3. **Lima catatan dokumen rendah dicatat sebagai usulan, tidak dikerjakan** (27.6). Usulan terpenting F1. Sampai F1 diterapkan, Lead PM bisa menambah `-RemoteAddress LocalSubnet` sendiri di dua perintah 7.4. Langkah tes tetap aman tanpa itu, karena aturan hanya berlaku di profil Private dan dihapus sesudah sesi.
4. **Saran waktu tes (T61):** kalau Lead PM mau tes di **iPhone**, sebaiknya dilakukan **sebelum awal Januari 2027**, selagi Expo Go di App Store masih SDK 58. Untuk HP Android tidak ada batas waktu.
5. **Untuk langkah tim berikutnya di alur ini:** semua peran **tidak mengubah apa pun** di area masing-masing. Cukup jalankan tes pembanding (acuan: mobile 29 suite / 476 tes, backend unit 23 / 281, e2e 21 / 253, lint dan typecheck hijau, tanpa `it.failing`) dan tulis hasilnya. `git diff` di `apps/`, `contracts/`, dan `apps/backend/prisma/` harus kosong.

### 27.5 Checklist fase pematangan (status akhir 29 Desember 2026)

| # | Butir | Status |
|---|---|---|
| 1a–1f | S3 deteksi reuse refresh token, S4 throttle `/auth/refresh`, S5 batas gagal per email, S6 CORS default lokal, S7 helmet, N1 throttle buat tagihan (PMT-01 s.d. PMT-06, disempurnakan PMT-11, 17, 19, 23) | **Selesai** |
| 2 | Smoke test Prisma ke PostgreSQL asli (PMT-07 s.d. PMT-10) | **Selesai sebatas yang diminta, belum teruji.** Skrip `npm run test:db`, `db:test:up/down`, `infra/docker-compose.yml`, dan langkah 6 di `docs/cara-menjalankan.md` siap. Mesin tim tidak punya Docker/PostgreSQL. Menunggu Lead PM menjalankan Jalur A atau B. |
| 2b | D1 naik Prisma (+ sisa D3) | Ditunda sampai `test:db` hijau |
| 3a–3h | Beranda/Dompet ikut tanggal server, temuan rendah dan nit QA/review, keputusan karakter terlarang (kontrak 1.7.0), sesi tuntas, nit layar lama, nit Joko N-a, nit dokumen review #5 | **Selesai** |
| 3-x | QA-03, urutan validasi `dueDate`, N-b, H28-1/2/3, nit regex tes PMT-33, D2, D4 | **Diterima**, masuk backlog pasca-pematangan |
| 4a | Peta layar dan teks yang diharapkan (PMT-32) | **Selesai** |
| 4b | Panduan "7. Tes di HP sungguhan" (PMT-30, audit PMT-36) | **Selesai.** Lolos audit Hendra, saran Android di pembuka 7.1 |
| 4c | Daftar cek manual `docs/qa/cek-manual-hp.md` (PMT-35) | **Selesai.** 57 butir wajib + 6 opsional, teks dijaga tes bantu QA |
| 4-x | F1, F2, QA-PMT35-01/02/03 | **Terbuka, rendah, tidak memblokir.** Usulan di 27.6, menunggu arahan Lead PM |

**KosKita siap untuk tes di HP**, dengan catatan butir 2 belum teruji ke PostgreSQL asli.

### 27.6 Usulan kecil yang menunggu arahan Lead PM (semuanya dokumen, tanpa kode)

| Usulan | Pemilik | Isi | Kenapa perlu |
|---|---|---|---|
| F1 | Indah | Tambah `-RemoteAddress LocalSubnet` di dua `New-NetFirewallRule` 7.4 dan di baris masalah umum (`cara-menjalankan.md:787`) | Di Wi-Fi kos yang dipakai bersama, aturan jadi hanya untuk perangkat satu subnet |
| F2 | Indah | Saran firewall di 7.8 merujuk perintah 7.4 (dengan `-Profile Private`) | Supaya aturan tidak dibuka untuk semua profil |
| QA-PMT35-01 | Citra | Desain 24.1 K-4: akun 2 membuat tagihan, akun 1 menandai "Aku sudah transfer", akun 2 Terima | Urutan lama tidak bisa dijalankan apa adanya |
| QA-PMT35-02 | Citra | Desain 24.4 T47: bentuk "panel bawah", bukan "bilah merah" | Menyamakan dengan aplikasi dan daftar cek |
| QA-PMT35-03 | Citra | Desain 24.4 T50: bentuk "di bawah kolom Selesai", bukan "bilah merah" | Sama |

Rekomendasi Rina: kalau Lead PM setuju, kelima usulan ini bisa dikerjakan dalam satu langkah dokumen, tanpa iterasi kode, **sebelum** sesi tes HP.

### 27.7 Backlog setelah status ini (urut prioritas)

1. **Lead PM tes di HP** memakai `docs/qa/cek-manual-hp.md`, sebaiknya di Android. Kalau memakai iPhone, sebelum awal Januari 2027 (T61). Butir yang gagal jadi bahan iterasi berikutnya, **hanya kalau Lead PM mengarahkan**.
2. **Butir 2 teruji:** Lead PM menjalankan `npm run test:db` (Jalur A atau B). Kalau hijau, baru D1 upgrade Prisma (+ sisa D3).
3. **Usulan dokumen 27.6**, kalau Lead PM setuju.
4. **Pasca-pematangan (diterima):** sama dengan 26.9 no. 3, ditambah D4 (`npm --prefix apps/mobile audit fix` tanpa `--force`) dan rencana naik ke SDK 59 setelah Expo Go toko pindah ke SDK 59.
5. **Dibekukan selama fase pematangan:** KLH-03, DPT-06, DPT-05.

### 27.8 Selesai jika

- Bagian ini ada di `docs/01-produk.md` dengan checklist 27.5 dan pernyataan "KosKita siap untuk tes di HP".
- Tidak ada butir PMT, fitur, layar, field, endpoint, atau teks aplikasi baru. Kontrak tetap 1.7.0.
- `git diff` di `apps/`, `contracts/`, dan `apps/backend/prisma/` kosong. Tes pembanding tetap hijau (mobile 29 / 476, backend unit 23 / 281, e2e 21 / 253).
