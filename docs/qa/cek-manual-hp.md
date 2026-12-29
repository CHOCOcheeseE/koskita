# Daftar cek manual KosKita di HP (PMT-35)

Disusun Gilang (QA), Selasa 29 Desember 2026. Dipakai bersama panduan `docs/cara-menjalankan.md` bagian **7. Tes di HP sungguhan**. Kode yang dicek: kode yang lolos review akhir #5, kontrak API 1.7.0. Iterasi ini tidak mengubah kode.

Sumber isi: produk 25.5 (PMT-31) dan 26.5 (PMT-35), desain 24.1 sampai 24.8 dan 25.2 sampai 25.4. Semua teks di kolom "Hasil yang diharapkan" sudah aku cocokkan ke kode `apps/mobile/src` pada 29 Desember 2026. Tes bantu `apps/mobile/test/qa-pmt35-cek-manual-hp.test.ts` mengecek bahwa teks tanda kutip «…» di berkas ini memang ada di kode, jadi daftar ini ikut ketahuan kalau teks aplikasi berubah.

---

## A. Sudah dicek tim tanpa HP vs hanya bisa dicoba Lead PM

Jujur saja: tim **tidak punya HP sungguhan** di mesin build. Yang sudah dicek tim adalah logika dan teksnya, lewat tes otomatis (mobile 28 suite / 470 tes, backend unit dan e2e) dan pencocokan teks ke kode. Tampilan di HP, sentuhan, jaringan sungguhan, latar belakang, jam HP, dan ukuran huruf **belum pernah dicoba tim**. Expo web **tidak** aku jalankan di iterasi ini.

| Kelompok | Sudah dicek tim tanpa HP (lewat apa) | Hanya bisa dicoba Lead PM |
|---|---|---|
| K-1 Akun | Validasi form, pesan error, kunci per email (tes unit + e2e auth) | Keyboard, isi otomatis email, alur layar sungguhan |
| K-2 Beranda | Ajakan anggaran, baris minggu (tes mobile + e2e home) | Tampilan kartu dan tombol di HP |
| K-3 Dompet | Hari ini/Kemarin ikut tanggal server, anggaran, Minggu ini, ringkasan (tes mobile PMT-26/PMT-33 + e2e wallet) | Pemilih tanggal bawaan HP, gulir daftar |
| K-4 Patungan | Grup, gabung, tagihan, status bagian, pesan tagih (tes mobile + e2e split-bill) | Menu bagikan HP, salin ke papan klip, dua akun bergantian |
| K-5 Kuliah | Jadwal, tugas, ujian, lencana (tes mobile + e2e study) | Pemilih jam bawaan HP |
| K-6 Teks aman | Tolak karakter tersembunyi, emoji gabungan boleh (tes mobile + backend) | Menempel teks dari aplikasi lain di HP |
| K-7 Gangguan jaringan | Pesan error jaringan, data lama tetap tampil (tes mobile) | Wi-Fi mati sungguhan, backend dimatikan saat HP dipakai |
| K-8 Latar belakang | Tidak bisa dites otomatis | Seluruhnya |
| K-9 Sesi | Keluar tanpa menunggu server, cache akun lama dibuang (tes mobile PMT-17/PMT-23) | Ganti akun di HP sungguhan |
| K-10 Jam HP salah | Tanggal server dipakai, jam HP hanya cadangan (tes mobile PMT-26/PMT-33) | Mengubah tanggal HP sungguhan |
| K-11 Batas percobaan | 5 gagal lalu ditolak, per email (tes unit + e2e) | Warna bilah di HP, restart backend |
| K-12 Tampilan | Tidak bisa dites otomatis | Seluruhnya |

---

## B. Cara memakai berkas ini

1. **Persiapan dulu.** Ikuti `docs/cara-menjalankan.md` 7.1 sampai 7.6 sampai layar **Masuk** KosKita muncul di HP. Sebelum memindai QR, buka `http://<IP-laptop>:3000/v1/health` di browser HP. Harus muncul `{"status":"ok"}`.
2. **Satu HP, dua akun, ±45 menit.** Akun 1 `uji1@koskita.local`, akun 2 `uji2@koskita.local`. Sandi bebas, minimal 8 karakter, **bukan** sandi yang kamu pakai di tempat lain.
3. **Ikuti urutan nomor `HP-xx` dari atas ke bawah.** Urutannya sengaja dari yang "bersih" ke yang "mengganggu" (desain 24.1): akun → Beranda → Dompet → Kuliah → Teks aman → Patungan (bergantian akun) → latar belakang → jaringan → jam HP → tampilan → batas percobaan.
4. **K-11 (batas percobaan) selalu paling akhir.** Setelah 5 kali sandi salah, email itu terkunci 15 menit atau sampai backend direstart. Kalau dicoba di tengah, butir sesudahnya terhambat.
5. **Cara mengisi kolom hasil.** Ganti `[ ]` jadi `[x]` di salah satu kotak. Kalau gagal, tulis singkat di kolom catatan, lalu lanjut ke butir berikutnya. Cara melapor ada di bagian F.
6. Teks di dalam «…» adalah **teks persis** yang muncul di layar. `{…}` artinya bagian yang berganti sesuai data, misalnya nama grup atau nominal. Titik di akhir kalimat ikut dicek, tapi tanda `!` merah di depan error kolom ditambahkan aplikasi, jadi «Email wajib diisi» yang tampil sebagai "! Email wajib diisi" tetap **lolos**.
7. **Jangan kirim** pesan undangan atau pesan tagih ke kontak asli. Kirim ke diri sendiri (misal "Pesan ke diri sendiri" di WhatsApp) atau batalkan di menu bagikan.

### B.1 Cara mengenali bentuk pesan (dari desain 25.3)

```
┌──────────────────────────────────┐
│ ╭──────────────────────────────╮ │
│ │ Sesi berakhir, silakan masuk │ │ ← BILAH KUNING MUDA: kotak berlatar kuning
│ │ lagi                         │ │   lembut, sudut bulat, tanpa ikon
│ ╰──────────────────────────────╯ │
│ Email                            │
│ ┌──────────────────────────────┐ │ ← garis kotak isian ikut MERAH saat error
│ │ uji1@koskita                 │ │
│ └──────────────────────────────┘ │
│ ! Format email belum benar       │ ← DI BAWAH KOLOM: teks merah kecil diawali "! "
│ Kata sandi                       │
│ ┌──────────────────────────────┐ │
│ │ ••••••••                     │ │
│ └──────────────────────────────┘ │
│ Minimal 8 karakter.              │ ← BANTUAN KOLOM: teks abu, bukan error
│ ╭──────────────────────────────╮ │
│ │ Email atau kata sandi salah  │ │ ← BILAH MERAH MUDA: latar merah lembut
│ ╰──────────────────────────────╯ │
│ ┌──────────────────────────────┐ │
│ │           Masuk…             │ │ ← TEKS TOMBOL: tombol pudar sementara
│ └──────────────────────────────┘ │
│   ┌──────────────────────────┐   │
│   │ Profil disimpan          │   │ ← TOAST: kotak gelap di bawah, hilang sendiri
│   └──────────────────────────┘   │   ±3 detik (dua toast anggaran: 6 detik)
└──────────────────────────────────┘
```

Gambar di atas menumpuk semua bentuk dalam satu layar hanya sebagai contoh. Di aplikasi, paling banyak satu bilah error tampil sekaligus.

| Istilah | Yang terlihat di HP | Cara menilai |
|---|---|---|
| di bawah kolom | Teks merah kecil diawali "! " di bawah kotak isian | Lolos kalau teksnya sama dan ada di bawah kotak yang benar |
| bantuan kolom | Teks abu di bawah kotak isian | Bukan error. Lolos kalau teksnya muncul |
| bilah merah / kuning | Kotak selebar layar berlatar merah muda atau kuning muda | Warna ikut dinilai |
| toast | Kotak gelap kecil di bawah layar, hilang sendiri | Kalau terlewat, ulangi langkahnya. Toast yang tidak sempat terbaca **bukan gagal** |
| kosong | Teks abu di area isi, kadang dengan satu atau dua tombol | Lolos kalau teksnya sama dan tombolnya bisa diketuk |
| panel merah | Area isi diganti kotak merah lembut dengan tombol "Coba lagi". Kalau data lama ada, yang muncul bilah tipis di atas data lama | Normal saat server tidak terjangkau (K-7) |
| panel bawah | Lembar yang naik dari bawah layar, berjudul tebal | Lolos kalau judulnya sama |
| dialog | Kotak konfirmasi di tengah layar dengan dua tombol | Lolos kalau judul dan nama tombolnya sama |
| menu bagikan | Lembar bagikan bawaan Android/iOS, lalu teks di aplikasi tujuan | Cukup cek awal kalimatnya |

### B.2 Akun siapa dan tanggal siapa

- **Akun siapa:** lihat **avatar inisial** di kanan atas Beranda, lalu ketuk avatar → layar **Profil** menampilkan nama dan email akun yang sedang masuk. Beranda **tidak** punya sapaan "Halo, {nama}".
- **Tanggal menurut server:** judul Beranda, misal "Selasa, 29 Desember". Kalau Beranda gagal memuat, judulnya "Beranda".

### B.3 Terlihat aneh, tapi bukan gagal (desain 24.6)

| # | Yang terlihat | Kenapa begitu |
|---|---|---|
| 1 | Dompet tidak pernah menulis "memakai jam HP" | Jam HP hanya cadangan saat server tidak terjangkau. Cadangan tidak ditampilkan sebagai error |
| 2 | Label "Kemarin" berganti jadi "Hari ini" **sekali**, sesaat setelah Dompet dibuka (hanya saat jam HP salah) | Tanggal server baru datang setelah layar tampil |
| 3 | Atur anggaran yang dibuka dari tautan bulan aneh langsung menampilkan bulan berjalan tanpa pesan | Judulnya sudah menyebut bulan yang benar |
| 4 | Judul "Anggaran {Bulan}" dan "Ringkasan {Bulan}" tanpa tahun | Desain awal. Tahun terlihat di pemilih bulan Dompet |
| 5 | Dua toast anggaran (bulan berganti, tanggal HP beda) tampil 6 detik, toast lain 3 detik | Membawa kabar angka belum tersimpan |
| 6 | Ketuk Keluar saat Wi-Fi mati tetap keluar | Keluar di HP tidak menunggu server |
| 7 | Pesan «Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.» bisa muncul di Dompet, bukan hanya di layar Masuk | Batas perpanjangan sesi memakai pesan yang sama |
| 8 | Kartu kode grup menampilkan nama grup apa adanya, tapi teks di menu bagikan sudah dirapikan | Yang dirapikan hanya teks yang keluar dari aplikasi |
| 9 | Setelah HP dikunci lama lalu dibuka, layar sama tapi angka diperbarui sebentar kemudian | Aplikasi memuat ulang saat aktif lagi. Isian form yang belum disimpan tetap ada |
| 10 | Transaksi dobel karena balasan server hilang (K-7 kasus b) | Kontrak 1.7.0 belum punya kunci anti-dobel. Catat saja, bukan gagal |
| 11 | Toast panjang terbungkus jadi dua baris | Tergantung lebar layar HP |
| 12 | Tombol "Pakai {Rp…} lagi" tidak muncul di sesi pertama | Butuh anggaran di bulan sebelumnya. Akun uji baru belum punya (lihat HP-07) |
| 13 | Tugas dengan deadline besok malam tidak punya lencana "Besok", hanya tanggal | Lencana Hari ini/Besok hanya muncul kalau deadline tinggal 24 jam atau kurang |

---

## C. Butir wajib

Kode layar: A1 Masuk, A2 Daftar, A3 Profil, B1 Beranda, D1 Dompet, D2 Form transaksi, D3 Atur anggaran, D4 Ringkasan kategori, P1 Patungan, P2 Buat grup, P3 Gabung grup, P4 Detail grup, P5 Buat tagihan, P6 Detail tagihan, K1 Kuliah, K2 Form jadwal, K3 Form tugas/ujian.

### K-1 · Akun (AKN-01, AKN-02, AKN-03) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-01 | AKN-01, AKN-02 | A1 → A2 | Di layar Masuk ketuk **Masuk** dengan kolom kosong. Lalu ketuk **Daftar** (di bawah "Belum punya akun?"). Di layar Daftar isi Nama `U`, Email `uji1@koskita`, sandi `123`, ketuk tombol **Daftar** | Layar Masuk: «Email wajib diisi» dan «Kata sandi wajib diisi» di bawah kolomnya. Layar Daftar: «Nama minimal 2 karakter», «Format email belum benar», «Kata sandi minimal 8 karakter», masing-masing di bawah kolomnya | `[ ] lolos  [ ] gagal` | |
| HP-02 | AKN-01 | A2 → B1 | Isi Nama `Uji Satu`, Email `uji1@koskita.local`, sandi minimal 8 karakter. Ketuk **Daftar** | Tombol sebentar menjadi «Mendaftar…» lalu pindah ke Beranda. Avatar kanan atas berinisial akun 1 | `[ ] lolos  [ ] gagal` | |
| HP-03 | AKN-03 | A3 | Ketuk avatar. Ganti nama panggilan jadi `Uji Satu Kos`, ketuk **Simpan profil**. Kembali, lalu buka Profil lagi | Toast «Profil disimpan». Nama baru tetap ada saat Profil dibuka lagi | `[ ] lolos  [ ] gagal` | |
| HP-04 | AKN-02 | A3 → A1 | Di Profil ketuk **Keluar** | Dialog «Keluar dari KosKita di HP ini?» dengan tombol «Keluar». Setelah dikonfirmasi, layar Masuk muncul | `[ ] lolos  [ ] gagal` | |
| HP-05 | AKN-02 | A1 | Masuk dengan `uji1@koskita.local` dan sandi **salah** satu kali | «Email atau kata sandi salah» di bilah **merah** di atas tombol Masuk | `[ ] lolos  [ ] gagal` | |
| HP-06 | AKN-02 | A1 → B1 | Masuk lagi dengan sandi **benar** | Tombol sebentar «Masuk…», lalu Beranda dengan avatar akun 1 | `[ ] lolos  [ ] gagal` | |

### K-2 · Beranda (BRD-01) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-07 | BRD-01, DPT-07 | B1 | Lihat Beranda akun baru (belum ada anggaran) | Judul tanggal hari ini (misal "Selasa, 29 Desember"). Ajakan «Belum ada anggaran bulan ini. Atur sekali, nanti kelihatan jatah harianmu.» dengan tombol **Atur anggaran**. Tombol "Pakai {Rp…} lagi" **tidak** muncul (butir B.3 no. 12) | `[ ] lolos  [ ] gagal` | |

### K-3 · Dompet (DPT-01 s.d. DPT-04, DPT-07, DPT-08) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-08 | DPT-03 | D1 | Buka tab **Dompet** | Pemilih bulan "‹ {Bulan} {Tahun} ›" bulan ini, tombol › pudar. Ajakan «Atur anggaran bulan ini supaya jatah harian bisa dihitung.» dan «Belum ada catatan di {Bulan}. Catat pengeluaran pertamamu.» (misal "Belum ada catatan di Desember. …") | `[ ] lolos  [ ] gagal` | |
| HP-09 | DPT-03 | D3 → D1 | Ketuk **Atur anggaran**. Judul «Anggaran {Bulan}» (tanpa tahun). Isi `1500000`, ketuk **Simpan anggaran** | Kembali ke Dompet. Toast «Anggaran disimpan, jatah hari ini {Rp…}» (salah satu: «Anggaran disimpan»). Blok "Jatah hari ini" muncul dengan nominal | `[ ] lolos  [ ] gagal` | |
| HP-10 | DPT-08 | D1, B1 | Lihat blok anggaran di Dompet, lalu buka Beranda | Dompet: baris «Minggu ini ({tgl}–{tgl} {Bln})» lalu "sisa {Rp…} dari {Rp…} · {n} hari lagi" (atau "tinggal hari ini"). Beranda: satu baris «Minggu ini sisa {Rp…}» | `[ ] lolos  [ ] gagal` | |
| HP-11 | DPT-01 | D2 → D1 | Di Dompet ketuk **+ Transaksi**. Judul «Catat transaksi». Isi `15000`, pilih kategori Makan, catatan `nasi`. Kolom tanggal berisi «Hari ini, {tgl} {Bln}». Ketuk **Simpan pengeluaran** | Toast «Pengeluaran disimpan». Di Dompet muncul grup «Hari ini» berisi satu baris Rp15.000 | `[ ] lolos  [ ] gagal` | |
| HP-12 | DPT-01, PMT-26 | D2 → D1 | **+ Transaksi**, pilih **Pemasukan**, isi `500000`. Ketuk kolom tanggal, pilih **kemarin**. Ketuk **Simpan pemasukan** | Kolom tanggal berisi «Kemarin, {tgl} {Bln}». Toast «Pemasukan disimpan». Daftar punya grup «Kemarin» | `[ ] lolos  [ ] gagal` | |
| HP-13 | DPT-01 | D2 | Di pemilih tanggal coba pilih **besok** | Tanggal setelah hari ini tidak bisa dipilih (abu/tidak bereaksi). Kalau entah bagaimana lolos: «Tanggal tidak boleh setelah hari ini» di bawah kolom tanggal | `[ ] lolos  [ ] gagal` | |
| HP-14 | DPT-02 | D2 → D1 | Ketuk baris Rp15.000. Judul «Ubah transaksi». Ganti nominal jadi `20000`, ketuk **Simpan perubahan** | Toast «Transaksi disimpan», baris berubah jadi Rp20.000 | `[ ] lolos  [ ] gagal` | |
| HP-15 | DPT-02 | D2 → D1 | **+ Transaksi**, isi `5000`, simpan. Buka baris itu, ketuk **Hapus transaksi**, konfirmasi | Toast «Transaksi dihapus», baris Rp5.000 hilang | `[ ] lolos  [ ] gagal` | |
| HP-16 | DPT-04 | D4 | Di Dompet ketuk **Lihat per kategori** | Judul «Ringkasan {Bulan}», tombol kiri «‹ Dompet». Ada "Total keluar" dan bilah kategori Makan | `[ ] lolos  [ ] gagal` | |
| HP-17 | DPT-01, DPT-03 | D1 | Ketuk **‹** untuk bulan lalu | Pemilih pindah ke bulan lalu, tombol › aktif lagi. «Tidak ada anggaran di bulan ini.» tanpa tombol, dan «Belum ada catatan di {Bulan lalu}. Catat pengeluaran pertamamu.» Ketuk › untuk kembali | `[ ] lolos  [ ] gagal` | |

### K-5 · Kuliah (KLH-01, KLH-02, KLH-04) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-18 | KLH-01 | K1 | Buka tab **Kuliah**, segmen Jadwal | Kosong: «Masukkan jadwal kuliahmu sekali, nanti kelas hari ini muncul di Beranda.» | `[ ] lolos  [ ] gagal` | |
| HP-19 | KLH-01 | K2 | Ketuk **+ Jadwal** (hari yang terpilih = hari ini). Mata kuliah `Kalkulus`, **Mulai** 10:00, **Selesai** 09:00. Ketuk **Simpan jadwal** | «Jam selesai harus setelah jam mulai» di bawah kolom **Selesai** | `[ ] lolos  [ ] gagal` | Desain 24.4 T50 menulis "bilah merah". Yang benar di bawah kolom, lihat laporan QA |
| HP-20 | KLH-01 | K2 → K1 → B1 | Ganti Selesai jadi 11:40, ketuk **Simpan jadwal**. Lalu buka Beranda | Toast «Jadwal disimpan» (kalau bentrok: "Jadwal disimpan. {keterangan bentrok}."). Kelas muncul di Jadwal, dan di Beranda bila harinya hari ini | `[ ] lolos  [ ] gagal` | |
| HP-21 | KLH-02 | K3 → K1 | Segmen **Tugas**. Saat kosong terlihat «Tidak ada tugas yang menunggu. Mantap.» Ketuk **+ Tugas**, judul `Laporan praktikum`, tanggal **besok** dengan jam **lebih awal** dari jam sekarang (misal sekarang 14.00, pilih 10.00), ketuk **Simpan tugas** | Judul form «Tugas baru». Toast «Tugas disimpan». Tugas muncul dengan lencana «Besok» (B.3 no. 13) | `[ ] lolos  [ ] gagal` | |
| HP-22 | KLH-04 | K1 → K3 → K1 | Ketuk saringan **Ujian** saat belum ada ujian. Lalu ketuk **+ Ujian**, isi `UAS Kalkulus`, waktu ujian minggu depan, simpan | Kosong: «Belum ada ujian yang dicatat.» dengan tombol **+ Tambah ujian**. Judul form «Ujian baru», label waktu "Waktu ujian". Toast «Ujian disimpan» | `[ ] lolos  [ ] gagal` | |
| HP-23 | KLH-02 | K1 | Centang tugas `Laporan praktikum` | Tugas pindah dari daftar "belum". Tidak ada toast error | `[ ] lolos  [ ] gagal` | |

### K-6 · Teks aman (PMT-20, PRB-01) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-24 | PMT-20, PRB-01 | A3 | Di aplikasi Catatan/Keep HP, tulis dua baris: `Uji` lalu Enter, lalu `Satu`. Salin **kedua baris sekaligus**. Di Profil, hapus nama lalu tempel. Ketuk **Simpan profil** | «Tidak boleh berisi baris baru atau karakter tersembunyi» di bawah kolom nama, dan nama **tidak** tersimpan. Kalau keyboard HP sudah mengubah baris baru jadi spasi sebelum masuk ke kolom ("Uji Satu" satu baris), itu perilaku HP: centang lolos dan tulis "HP mengubah baris baru jadi spasi" di catatan | `[ ] lolos  [ ] gagal` | |
| HP-25 | PRB-01 | A3 | Ganti nama jadi `Uji 👨‍👩‍👧` (emoji keluarga dari keyboard emoji), simpan. Lalu kembalikan nama ke `Uji Satu Kos` | Emoji gabungan **boleh**: toast «Profil disimpan» tanpa error | `[ ] lolos  [ ] gagal` | |

### K-4 · Patungan bagian 1 (PTG-01, PTG-02) · akun 1

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-26 | PTG-01 | P1 | Buka tab **Patungan** | «Belum ada grup. Buat grup untuk kamar kosmu, atau minta kode dari teman sekos.» dengan tombol buat grup dan **Gabung pakai kode** | `[ ] lolos  [ ] gagal` | |
| HP-27 | PTG-01 | P2 | Ketuk **Buat grup**, isi Nama grup `Kamar 3B`, ketuk **Buat grup** | Kartu «Bagikan kode ini ke teman kos» dengan kode berjarak. **Catat kodenya di kertas** untuk HP-31 | `[ ] lolos  [ ] gagal` | |
| HP-28 | PTG-01 | P2 / P4 | Ketuk **Salin** pada kode. Lalu ketuk **Bagikan**, pilih tujuan aman (pesan ke diri sendiri) atau lihat pratinjau saja | Toast «Kode disalin». Teks bagikan: «Gabung grup {nama grup} di KosKita pakai kode {KODE}», misal "Gabung grup Kamar 3B di KosKita pakai kode …" | `[ ] lolos  [ ] gagal` | |
| HP-29 | PTG-02 | P4 | Buka grup `Kamar 3B` | Kosong: «Ajak minimal satu teman dulu, tagihan butuh 2 orang.» dengan tombol **Bagikan kode**. Tombol **+ Tagihan** belum ada | `[ ] lolos  [ ] gagal` | |

### K-9 · Sesi (PMT-17, PMT-23) · ganti ke akun 2

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-30 | PMT-17, PMT-23 | A3 → A1 → A2 → B1 → A3 | **Matikan Wi-Fi HP.** Profil → **Keluar** → konfirmasi. **Nyalakan Wi-Fi lagi.** Daftar akun 2: Nama `Uji Dua`, Email `uji2@koskita.local`. Setelah masuk, ketuk avatar | Keluar tetap berhasil walau Wi-Fi mati (B.3 no. 6). Avatar berinisial akun 2. Profil menampilkan `Uji Dua` dan `uji2@koskita.local`. Dompet, Kuliah, dan Patungan **kosong**: tidak ada transaksi, tugas, atau grup milik akun 1 | `[ ] lolos  [ ] gagal` | |

### K-4 · Patungan bagian 2 (PTG-02, PTG-03) · akun 2

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-31 | PTG-02 | P3 | Patungan → **Gabung pakai kode**. Ketik kode asal `ZZZZZZ`, ketuk **Gabung** | «Kode grup tidak ditemukan» di bilah merah | `[ ] lolos  [ ] gagal` | |
| HP-32 | PTG-02 | P3 → P4 | Ketik kode dari HP-27, ketuk **Gabung** | Toast «Kamu bergabung ke {nama grup}», misal "Kamu bergabung ke Kamar 3B". Detail grup terbuka | `[ ] lolos  [ ] gagal` | |
| HP-33 | PTG-03 | P4 | Lihat grup sekarang (2 anggota, belum ada tagihan) | «Belum ada tagihan. Catat tagihan pertama, misal wifi bulan ini.» dan tombol **+ Tagihan** | `[ ] lolos  [ ] gagal` | |
| HP-34 | PTG-03, PTG-06 | P5 | Ketuk **+ Tagihan**. Judul «Tagihan baru», tombol kiri «Batal». Isi judul `Wi`, ketuk **Buat tagihan** | «Judul minimal 3 karakter» di bawah kolom Judul | `[ ] lolos  [ ] gagal` | |
| HP-35 | PTG-03, PTG-06 | P5 → P6 | Judul `Wifi Desember`, Total `100000`, **Jatuh tempo** 3 hari lagi, dua anggota ikut. Ketuk **Buat tagihan** | Toast «Tagihan dibuat». Detail tagihan menampilkan baris tenggat dan dua bagian Rp50.000. Pembayar: akun 2 | `[ ] lolos  [ ] gagal` | |

### K-4 · Patungan bagian 3 (PTG-03, PTG-04, PTG-07, PTG-08) · akun 1 lagi

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-36 | PTG-08 | P6 → menu bagikan | Masih akun 2 (pembayar). Di detail tagihan ketuk **Ingatkan yang belum bayar**. Pilih tujuan aman atau batalkan | Teks di aplikasi tujuan diawali «Halo! Pengingat patungan "{judul}"», misal `Halo! Pengingat patungan "Wifi Desember" di grup …:`, lalu nama dan nominal. Kalau menu bagikan gagal: toast «Menu bagikan tidak bisa dibuka» (catat di kolom catatan) | `[ ] lolos  [ ] gagal` | |
| HP-37 | PTG-08 | P6 → menu bagikan | Ketuk **Ingatkan** di baris bagian akun 1 | Teks diawali «Halo {nama}! Pengingat patungan "{judul}"», diakhiri "bagianmu Rp50.000." | `[ ] lolos  [ ] gagal` | |
| HP-38 | PTG-03 | A3 → A1 → P6 | Keluar, masuk sebagai **akun 1**. Patungan → `Kamar 3B` → `Wifi Desember`. Ketuk **Aku sudah transfer** | Toast «Ditandai sudah transfer». Status bagian akun 1 berubah | `[ ] lolos  [ ] gagal` | |
| HP-39 | PTG-04 | P4 | Kembali ke detail grup, ketuk **⋯** di kanan atas, lalu **Keluar grup** | Panel bawah berjudul «Selesaikan dulu patunganmu» dengan teks "Kamu belum bisa keluar karena masih ada utang-piutang dengan {nama}. Lunasi atau konfirmasi tagihannya dulu." Akun 1 **tetap** di grup | `[ ] lolos  [ ] gagal` | Desain 24.4 T47 menulis "bilah merah". Yang benar panel bawah, lihat laporan QA |
| HP-40 | PTG-03, PTG-04 | A3 → A1 → P6 → P4 | Keluar, masuk **akun 2**. Buka `Wifi Desember`, ketuk **Terima** di bagian akun 1. Lalu buka detail grup | Toast «Semua bagian lunas, tagihan selesai» (salah satu: «Bagian ditandai lunas» kalau masih ada bagian lain). Lencana tagihan "Selesai". Di detail grup muncul «✓ Semua patungan beres» | `[ ] lolos  [ ] gagal` | |
| HP-41 | PTG-07 | P6 → P5 salinan → P6 | Di `Wifi Desember` ketuk **Buat lagi**. Periksa isian, ubah judul jadi `Wifi Januari`, ketuk **Buat tagihan** | Form «Tagihan baru» terisi dari tagihan lama (total dan anggota). Toast «Tagihan dibuat». Tagihan baru muncul di grup | `[ ] lolos  [ ] gagal` | |

Catatan urutan: desain 24.1 menulis "akun 1 lagi: konfirmasi lunas". Karena di HP-35 akun 2 yang membuat tagihan, akun 2 yang menjadi pembayar dan menekan **Terima**. Hasilnya sama. Yang dicek tetap dua sisi: penagih dan yang ditagih.

### K-8 · Latar belakang dan kunci layar (T58) · akun mana saja

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-42 | T58 | D2 | Dompet → **+ Transaksi**, isi nominal `12000` dan catatan `es teh`, **jangan simpan**. Tekan tombol Home, tunggu ±1 menit, buka KosKita lagi | **Lolos:** masih di Catat transaksi, nominal dan catatan utuh. **Gagal:** kembali ke Beranda/Masuk atau isian kosong | `[ ] lolos  [ ] gagal` | |
| HP-43 | T58 | D2 | Masih di form yang sama, **kunci layar** ±1 menit, lalu buka kunci | Sama dengan HP-42. Ketuk **Batal** sesudahnya | `[ ] lolos  [ ] gagal` | |
| HP-44 | T58 | B1 | Buka beberapa aplikasi berat (kamera, game, video) beberapa menit, lalu kembali ke KosKita | **Boleh** mulai ulang di Beranda (HP mematikan aplikasi), tapi **tetap masuk**. **Gagal** kalau dilempar ke layar Masuk dengan «Sesi berakhir, silakan masuk lagi» | `[ ] lolos  [ ] gagal` | |

### K-7 · Gangguan jaringan (T58, PMT-17, PMT-23)

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-45 | T58 (kasus a) | D2 → D1 | **+ Transaksi**, isi `15000`, kategori Transport. **Matikan Wi-Fi dulu**, lalu ketuk **Simpan pengeluaran**. Nyalakan Wi-Fi, tunggu tersambung, ketuk **Simpan pengeluaran** sekali lagi | Saat Wi-Fi mati: bilah merah «Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala.», isian **tidak hilang**, tetap di form. Setelah Wi-Fi nyala: toast «Pengeluaran disimpan», dan di Dompet hanya **satu** baris Rp15.000 Transport | `[ ] lolos  [ ] gagal` | |
| HP-46 | PMT-17, PMT-23 (kasus c) | D1 | Buka Dompet. Di laptop, tekan **Ctrl+C** di terminal backend. Tarik daftar Dompet ke bawah. Lalu jalankan lagi `npm run dev:backend`, tunggu "KosKita API jalan", tarik ke bawah lagi | Backend mati: data lama tetap tampil, ada bilah tipis berisi teks jaringan di atas dan **Coba lagi**. Backend nyala: bilah hilang, data muncul, dan **tetap masuk** (tidak dilempar ke layar Masuk) | `[ ] lolos  [ ] gagal` | |
| HP-47 | T58 (kasus d) | (tab yang belum dibuka) | Tutup Expo Go dari daftar aplikasi terbaru, lalu buka lagi proyek KosKita di Expo Go (tetap masuk). Matikan backend (Ctrl+C), lalu buka tab yang **belum** dibuka sejak aplikasi dibuka ulang (misal Kuliah). Nyalakan backend lagi, ketuk **Coba lagi** | Backend mati: panel merah di tempat konten dengan «Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala.» dan tombol **Coba lagi**. Setelah backend nyala dan Coba lagi: isi tab tampil | `[ ] lolos  [ ] gagal` | |

**Kasus b, bukan gagal:** kalau Wi-Fi kebetulan putus **setelah** data sampai ke server tapi sebelum balasan datang, simpan ulang bisa membuat **dua baris yang sama**. Di jaringan lokal kejadian ini hampir mustahil dibuat sengaja. Kalau terjadi, tulis "kiriman ganda karena balasan hilang" di catatan HP-45 tapi tetap centang **lolos**, lalu hapus satu baris lewat form ubah. Ini batas kontrak 1.7.0 (B.3 no. 10).

### K-10 · Jam HP salah (PMT-26, PMT-33)

Backend harus **menyala** di awal kelompok ini. Lewati kelompok ini kalau kamu tidak mau mengubah pengaturan tanggal HP. Tulis "dilewati" di catatan.

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-48 | PMT-26, PMT-33 | B1, D1, D2, D3, D4 | Pengaturan HP → Tanggal & waktu → matikan **otomatis**, **majukan tanggal 4 hari**. Buka KosKita, lalu lihat Beranda, Dompet, + Transaksi (lalu Batal), Anggaran (ketuk **Ubah** di blok anggaran, lalu Batal), dan Lihat per kategori | Beranda tetap menampilkan **tanggal server** (hari ini yang asli). Dompet tetap bulan yang asli, transaksi hari ini tetap «Hari ini». Kolom tanggal D2 «Hari ini, {tgl asli} {Bln}» dan tanggal sesudahnya tidak bisa dipilih. D3 «Anggaran {Bulan asli}», D4 «Ringkasan {Bulan asli}». **Tidak boleh** ada pesan jam HP salah, bilah kuning, atau panel error. Label Kemarin→Hari ini sekali boleh (B.3 no. 2) | `[ ] lolos  [ ] gagal` | Kalau tanggal maju melewati pergantian bulan, efeknya paling jelas |
| HP-49 | PMT-26 | B1, D1, D2 | **Mundurkan** tanggal HP 4 hari dari tanggal asli. Ulangi pengecekan Beranda, Dompet, dan + Transaksi | Sama: Beranda, Dompet, dan kolom tanggal tetap mengikuti tanggal **server** | `[ ] lolos  [ ] gagal` | |
| HP-50 | PMT-26, PMT-33 | D1, D3 | Tanggal HP tetap salah. **Matikan backend** (Ctrl+C). Buka Dompet, lalu buka Anggaran dan ketuk **Simpan anggaran** | Dompet/Anggaran **boleh** memakai bulan dari jam HP, **tanpa** layar error penuh. Data lama dengan bilah tipis jaringan boleh tampil. Simpan anggaran: pesan jaringan «Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala.», **bukan** pesan tanggal HP | `[ ] lolos  [ ] gagal` | |
| HP-51 | PMT-27 | D3 → D1 | Nyalakan backend lagi. Tanggal HP masih salah ke **bulan lain** (kalau HP-48 tidak melewati pergantian bulan, majukan sampai bulan depan). Buka Anggaran lewat Dompet, ketuk **Simpan anggaran** | Salah satu (sama-sama lolos): toast normal «Anggaran disimpan, jatah hari ini {Rp…}» karena D3 sudah mengikuti bulan server, **atau** toast 6 detik «Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya.» / «Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya.» Angka anggaran tidak berubah diam-diam | `[ ] lolos  [ ] gagal` | |

**Kembalikan tanggal dan waktu otomatis sekarang.** Pengaturan HP → Tanggal & waktu → nyalakan **otomatis**. Pastikan jam HP sudah benar sebelum lanjut.

### K-12 · Tampilan: ukuran huruf dan mode gelap

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-52 | desain 24.7 | B1, D1, D2, P6 | Pengaturan HP → ukuran huruf/tampilan **paling besar**. Buka Beranda, Dompet, + Transaksi, dan detail tagihan | **Lolos:** teks membungkus ke baris baru, teks tombol tidak terpotong "…", semua tombol masih bisa diketuk. Angka besar berlatar stabilo memang tidak ikut membesar penuh. **Gagal:** teks tombol hilang/terpotong, tombol tertutup tombol lain, harus menggeser ke samping | `[ ] lolos  [ ] gagal` | Kembalikan ukuran huruf sesudahnya |
| HP-53 | desain 24.7 | B1, D1, P6, K1 | Ganti tema HP ke **gelap**, buka beberapa layar. Lalu ganti ke **terang** | **Lolos:** aplikasi ikut tema, teks terbaca, stabilo dan lencana status tetap kelihatan. **Gagal:** teks hitam di latar gelap, lencana tidak terlihat | `[ ] lolos  [ ] gagal` | |

### K-11 · Batas percobaan masuk (PMT-03) · paling akhir

| ID | Asal | Layar | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|---|
| HP-54 | PMT-03 | A1 | Keluar. Masuk dengan `uji1@koskita.local` dan sandi **salah**, 5 kali berturut-turut | Lima kali «Email atau kata sandi salah» di bilah **merah** | `[ ] lolos  [ ] gagal` | |
| HP-55 | PMT-03 | A1 | Percobaan ke-6 dengan sandi **benar** | Ditolak: «Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.» di bilah **kuning** (bukan merah). Pesan tidak menyebut durasi atau kata "dikunci" | `[ ] lolos  [ ] gagal` | |
| HP-56 | PMT-03 | A1 → B1 | Masuk dengan **akun 2** (`uji2@koskita.local`, sandi benar) | Berhasil masuk. Batasnya per email, jadi akun lain tidak ikut terkunci | `[ ] lolos  [ ] gagal` | |
| HP-57 | PMT-03 | A1 → B1 | Keluar. Di laptop, hentikan backend (Ctrl+C) lalu `npm run dev:backend` lagi. Masuk dengan akun 1, sandi benar | Berhasil masuk ke Beranda akun 1 (restart backend membuka kunci) | `[ ] lolos  [ ] gagal` | |

Selesai. Lanjut ke `docs/cara-menjalankan.md` 7.9 (hentikan backend dan Expo, nyalakan lagi tanggal otomatis dan Wi-Fi, hapus aturan firewall bila mau).

---

## D. Bila sempat (opsional)

| ID | Asal | Langkah di HP | Hasil yang diharapkan | Hasil | Catatan |
|---|---|---|---|---|---|
| HP-O1 | DPT-07 | **Hanya bisa di bulan berikutnya.** Kalau kamu tes lagi setelah pergantian bulan dengan akun 1 (yang sudah punya anggaran bulan lalu dari HP-09), buka Beranda dan Dompet | Dua tombol «Pakai {Rp…} lagi» dan «Atur sendiri». Ketuk **Atur sendiri** → D3 dengan bantuan kolom «↻ Diisi dari anggaran {Bulan}. Ubah kalau perlu.» | `[ ] lolos  [ ] gagal` | |
| HP-O2 | aksesibilitas, desain 24.8 | Nyalakan TalkBack (Android) / VoiceOver (iPhone). Satu putaran Masuk → Beranda → + Transaksi | Tiap tombol dibacakan dengan nama (bukan "tombol" saja), rupiah dibacakan "… ribu rupiah", error kolom dibacakan setelah Simpan gagal. Tombol › bulan berjalan dibacakan «Bulan berikutnya belum bisa dibuka» | `[ ] lolos  [ ] gagal` | |
| HP-O3 | aksesibilitas, desain 24.8 | Dengan pembaca layar, simpan anggaran | Toast dibacakan **sekali**, tidak berulang | `[ ] lolos  [ ] gagal` | |
| HP-O4 | aksesibilitas, desain 24.8 | Ketuk tombol ‹ › bulan dan "Ingatkan" per baris dengan jempol | Tidak salah kena tombol sebelahnya | `[ ] lolos  [ ] gagal` | |
| HP-O5 | dua HP, desain 24.4 T61 | Kalau ada **HP kedua**: masuk akun 1 di kedua HP. Buka satu transaksi di HP A, hapus transaksi itu di HP B, lalu simpan di HP A | «Transaksi ini sudah tidak ada.» dengan tombol **Kembali** (atau setelah tarik/muat ulang) | `[ ] lolos  [ ] gagal` | |
| HP-O6 | dua HP | Kalau ada HP kedua: akun 1 di HP A, akun 2 di HP B, ulangi HP-38 dan HP-40 tanpa keluar-masuk | Status bagian di HP lain ikut berubah setelah tarik ke bawah | `[ ] lolos  [ ] gagal` | |

---

## E. Ringkasan hasil

| Kelompok | Butir | Lolos | Gagal | Dilewati |
|---|---|---|---|---|
| K-1 Akun | HP-01 s.d. HP-06 | | | |
| K-2 Beranda | HP-07 | | | |
| K-3 Dompet | HP-08 s.d. HP-17 | | | |
| K-4 Patungan | HP-26 s.d. HP-29, HP-31 s.d. HP-41 | | | |
| K-5 Kuliah | HP-18 s.d. HP-23 | | | |
| K-6 Teks aman | HP-24, HP-25 | | | |
| K-7 Jaringan | HP-45 s.d. HP-47 | | | |
| K-8 Latar belakang | HP-42 s.d. HP-44 | | | |
| K-9 Sesi | HP-30 | | | |
| K-10 Jam HP | HP-48 s.d. HP-51 | | | |
| K-11 Batas percobaan | HP-54 s.d. HP-57 | | | |
| K-12 Tampilan | HP-52, HP-53 | | | |

HP: merek/model `________`, Android/iOS versi `________`, Expo Go versi `________`, tanggal tes `________`.

---

## F. Cara melapor kalau ada yang gagal

Satu laporan per butir yang gagal. Salin templat ini ke catatan atau pesan ke tim:

```
Butir      : HP-__
HP         : merek dan model, Android/iOS versi __
Expo Go    : versi __ (Expo Go → Settings)
Langkah    : apa yang kamu lakukan, urut
Diharapkan : (salin dari kolom "Hasil yang diharapkan")
Terjadi    : apa yang muncul di layar, kata per kata kalau bisa
Foto layar : lampirkan (tekan tombol daya + volume bawah)
Bisa diulang? ya / tidak / kadang
Doctor     : tempel keluaran `npm run doctor` dari laptop
```

**Jangan pernah** menempel isi `apps/backend/.env`, `apps/mobile/.env`, nilai `JWT_ACCESS_SECRET`, `DATABASE_URL`, atau sandi akun uji ke laporan. Keluaran `npm run doctor` sudah aman karena tidak mencetak rahasia (panduan 7.2). Kalau foto layar menampilkan notifikasi pribadi, potong dulu.
