# 03 · Desain: KosKita

> Pemilik dokumen: Citra (Designer) · Versi 13 · 28 Desember 2026 (fase pematangan, iterasi #4 "Sesi tuntas dan Beranda/Dompet ikut tanggal server" PMT-23 s.d. PMT-29: tanpa layar atau teks baru)
> Acuan: [`01-produk.md`](01-produk.md) bagian 12–24 · [`02-arsitektur.md`](02-arsitektur.md) bagian 11–22 · [`contracts/openapi.yaml`](../contracts/openapi.yaml) (`info.version` 1.7.0)

Dokumen ini menjelaskan alur tampilan semua layar MVP (14 fitur Must) plus iterasi PTG-06, PTG-07, PTG-08, paket perbaikan PRB, KLH-04, DPT-07, paket PRB-05 s.d. PRB-07, DPT-08, dan paket pengerasan keamanan PMT-01 s.d. PMT-06 (fase pematangan): arah visual, design token, user flow, daftar layar, isi dan state tiap layar, komponen, aksesibilitas, dan teks antarmuka. Semua angka (jatah harian, bagi rata, saldo, label deadline, bentrok jadwal, status tenggat) **datang dari API**; layar hanya menampilkan. Pengecualian: **saran** judul dan tenggat di form salinan (v3, PTG-07c, arsitektur K31), yang hanya nilai awal isian dan tetap divalidasi server; serta teks netral "Sudah lewat" untuk ujian (v6, arsitektur K68), yang hanya membandingkan `kind` dan `deadline` dan bukan label tenggat. Nama field di wireframe mengacu ke skema kontrak.

**Yang berubah di versi 13** (detail di bagian 23). **Tidak ada layar, rute, token, warna, komponen, atau teks baru.**

| Bagian | Perubahan | Butir |
|---|---|---|
| 23.1 | Konfirmasi: dua toast `422` tampil 6 detik; param bulan D3 di luar ±1 diam-diam memakai bulan berjalan; fokus Judul P5 di setiap percobaan gagal; undangan tanpa nama grup | PMT-27, PMT-28 |
| D1, D2, D4 (23.3) | Label Hari ini/Kemarin, batas dan nilai awal tanggal transaksi, serta bulan awal Ringkasan ikut tanggal server, cadangan jam HP tanpa pesan | PMT-25, PMT-26 |
| B1 (23.2) | GET helper `422` yang gagal tidak mengubah Beranda jadi `ErrorPanel` | PMT-24 |
| 23.6 | Masuk akun lain atau Keluar selagi refresh lama berjalan: layar dan request selalu milik sesi yang tampil | PMT-23 |
| 23.8 | Tabel cek di HP untuk QA dan daftar cek manual butir 4 | PMT |

**Yang berubah di versi 12** (detail di bagian 22). **Tidak ada layar, rute, token, warna, komponen, atau teks baru.** Dua hal saja: (1) alur sesi berakhir mendapat aturan "401 basi tidak menghapus sesi baru" (PMT-17) dan "pesan Sesi berakhir tetap benar walau penyimpanan HP gagal" (PMT-18); (2) empat karakter tak terlihat (U+061C, U+200B, U+2060, U+FEFF) ikut ditolak memakai pesan teks satu baris yang sudah ada (PMT-20, 14.2), dan data lama yang berisinya dirapikan lewat jalur 14.1 yang sudah ada.

**Yang berubah di versi 11** (detail di bagian 20 dan 21). **Tidak ada perubahan desain.** Iterasi ini hanya menguji backend ke PostgreSQL asli. Tidak ada layar, rute, token, warna, komponen, teks, atau state baru. Bagian 20 cuma memetakan alur smoke test ke layar yang memakai datanya, supaya kalau ditemukan beda perilaku repository Prisma, kita tahu layar mana yang ikut kena.

**Yang berubah di versi 10** (ringkas; detail di bagian 19). Fase pematangan: tidak ada layar, rute, token, warna, komponen, atau teks baru.

| Bagian | Perubahan | Butir |
|---|---|---|
| 19.1 | Alur refresh token: hanya `401`/`400` yang mengeluarkan pengguna ke A1; `429`/`5xx`/jaringan putus = sesi tetap, pola error bagian 5 | PMT-01, PMT-02a/b |
| A1 | Login terkunci per email memakai bilah `429` kuning yang sudah ada; isian tetap, tombol aktif, tanpa teks "dikunci" | PMT-03 |
| P5 | `429` buat tagihan: bilah di atas tombol, isian utuh; saran nada `pending` untuk kode ini | PMT-06 |
| 8 Aksesibilitas | Butir 18 (di 19.7) | PMT |
| 9.2 | Baris `TOO_MANY_REQUESTS` menyebut tiga pemakaian barunya | PMT |

**Yang berubah di versi 9** (ringkas; detail di bagian 18). Tidak ada layar, rute, token, warna, atau komponen baru. Satu baris teks baru di dua blok yang sudah ada.

| Bagian | Perubahan | Butir |
|---|---|---|
| 3.11 (di 18.1) | Alur evaluasi minggu: lihat sisa minggu ini di Beranda, buka Dompet untuk rinciannya | DPT-08b/c |
| D1 | Baris "Minggu ini (4–10 Jan)" di antara jatah hari ini dan bilah anggaran; empat state (sisa, pas habis, lewat, Rp0) + disembunyikan saat `week = null` | DPT-08b |
| B1 | Satu baris ringkas "Minggu ini sisa Rp…" / "Lewat jatah minggu ini Rp…" di bawah kalimat jatah harian | DPT-08c |
| 8 Aksesibilitas | Butir 17: label pembaca layar baris minggu, rentang dibaca "4 sampai 10 Januari" | DPT-08 |
| 9.10 | Teks final baris minggu, format rentang, aturan kata "Minggu" | DPT-08 |

**Yang berubah di versi 8** (ringkas; detail di bagian 17). Tidak ada layar, rute baru, token, atau komponen baru. Rute `/anggaran` mendapat param `month` opsional.

| Bagian | Perubahan | Butir |
|---|---|---|
| 3.10 (di 17.1) | Alur malam 1 Januari saat jam HP meleset: bulan di layar ikut server, dua jenis toast `422` | PRB-05, PRB-06 |
| B1, D1 → D3 | Semua tombol pembuka D3 membawa bulan layar asal; judul D3 selalu sama dengan layar sebelumnya | PRB-05 |
| D1 | Bulan berjalan (bulan awal, batas ›, ajakan) dari bulan server, cadangan jam HP; tanpa error tambahan | PRB-06 |
| D3, B1, D1 | State `422` dipecah jadi dua: "bulan berganti" dan "tanggal HP beda" | PRB-06 |
| Tombol simpan anggaran | Tidak pernah macet nonaktif setelah error apa pun | PRB-07 |
| 9.2, 9.9 | Teks final toast `DEVICE_CLOCK_TOAST` dan aturan pemilihannya | PRB-06 |

**Yang berubah di versi 7** (ringkas; detail di bagian 16). Tidak ada layar, rute, atau token baru.

| Bagian | Perubahan | Fitur |
|---|---|---|
| 3.9 (di 16.1) | Alur baru: 1 Januari, lanjutkan anggaran Desember dengan satu ketukan atau lewat D3 | DPT-07a/b/c |
| 4 Daftar layar | B1 dan D1 mendapat ajakan dua tombol; D3 mendapat isian awal dan kilas bulan lalu | DPT-07 |
| B1, D1 | Ajakan anggaran "Pakai Rp… lagi" + "Atur sendiri" bila bulan lalu punya anggaran | DPT-07c |
| D3 | Kilas bulan lalu (dua nada), kolom terisi angka bulan lalu + teks petunjuk, bulan dibekukan saat layar dibuka, penanganan bulan berganti | DPT-07a/b |
| 7 Komponen | `BudgetReusePrompt` dan `LastMonthRecap` baru | DPT-07 |
| 8 Aksesibilitas | Butir 16 | DPT-07 |
| 9 Teks | 9.2 baris `MONTH_NOT_EDITABLE` diperjelas; 9.8 teks netral "Ubah item"; 9.9 teks DPT-07 | DPT-07, catatan Joko |

**Yang berubah di versi 6** (ringkas; detail di bagian 15). Tidak ada layar atau rute baru.

| Bagian | Perubahan | Fitur |
|---|---|---|
| 2.1 Warna | Dua token baru `exam` / `examSoft` ("grafit pensil 2B") khusus lencana Ujian | KLH-04b |
| 3.8 (di 15.1) | Alur baru: catat ujian, lihat di pekan UAS, centang setelah ikut | KLH-04a/b/c |
| 4 Daftar layar | K1 mendapat saringan Semua/Ujian; K3 mendapat pilihan jenis dan param `kind=ujian` | KLH-04 |
| B1, K1 | Lencana "Ujian"; ujian lewat tampil netral "Sudah lewat, centang kalau sudah ikut" (K1), tidak tampil di B1 | KLH-04b |
| K1 | Saringan Semua/Ujian, keadaan kosong saringan, Fab "+ Ujian" | KLH-04c |
| K3 | Pilihan jenis Tugas/Ujian, label "Waktu ujian", teks bantu lewat disembunyikan untuk ujian | KLH-04a |
| 7 Komponen | `KindBadge` baru; `TaskDeadlineBadge` + teks lewat ujian | KLH-04b |
| 8 Aksesibilitas | Butir 15 | KLH-04 |
| 9 Teks | 9.8 teks KLH-04 | KLH-04 |

**Yang berubah di versi 5** (ringkas; detail di bagian 14). Tidak ada layar, rute, token, atau komponen baru.

| Bagian | Perubahan | Butir |
|---|---|---|
| 3.7 | Alur menagih: tombol Ingatkan menunggu perubahan status selesai | PRB-04 |
| 5 Pola state | Baris baru "Layar sibuk sebagian" | PRB-04 |
| A2, A3, P2, P5 | State error "teks satu baris" di kolom nama/judul; A3 dan P5 salinan merapikan isian lama | PRB-02 |
| P6 Detail tagihan | Baris peserta Rp0 (selalu Lunas, tanpa aksi); semua tombol Ingatkan nonaktif selama ada perubahan status | PRB-03, PRB-04 |
| 7 Komponen | Gaya nonaktif `Button` ditulis resmi (sudah ada di kode) | PRB-04 |
| 8 Aksesibilitas | Butir 14: error teks tersembunyi dan tombol nonaktif | PRB-02, PRB-04 |
| 9 Teks | 9.2 pesan error baru; 9.6 teks pengganti di pesan tagih; 9.7 teks PRB | PRB-01, PRB-02 |

**Yang berubah di versi 4** (ringkas; detail di bagian 13):

| Bagian | Perubahan | Fitur |
|---|---|---|
| 3.1, 3.7 | Alur baru: pembayar menagih lewat menu bagikan HP (semua / satu orang) | PTG-08a/b |
| 4 Daftar layar | P6 mendapat PTG-08a/b; tidak ada layar, rute, atau endpoint baru | PTG-08 |
| P6 Detail tagihan | Baris ringkas "N orang belum bayar" + tombol sekunder **Ingatkan yang belum bayar** di atas daftar peserta; tombol kecil **Ingatkan** di baris `belum_bayar` | PTG-08a/b |
| 7 Komponen | Tidak ada komponen baru. `Button` mendapat prop `size="compact"` (lebar mengikuti isi, tinggi tetap 48 dp) | PTG-08b |
| 8 Aksesibilitas | Butir 13: label dan hint tombol Ingatkan | PTG-08 |
| 9 Teks | Teks PTG-08 (9.6), termasuk penyesuaian kalimat penutup pesan ke label tombol yang ada | PTG-08c |

**Yang berubah di versi 3** (ringkas; detail di bagian 12):

| Bagian | Perubahan | Fitur |
|---|---|---|
| 3.6 | Alur baru: buat lagi tagihan dari tagihan lama | PTG-07a/b/c |
| 4 Daftar layar | P5 punya mode salinan lewat param `dariTagihan`; tidak ada layar baru | PTG-07 |
| P5 Buat tagihan | Mode salinan: pita "Disalin dari …", teks bantu saran, catatan peserta keluar, state memuat/gagal salin | PTG-07b/c |
| P6 Detail tagihan | Tombol sekunder **Buat lagi** di bawah daftar peserta (pembuat/pembayar) | PTG-07a |
| 7 Komponen | `CopyRibbon`, `NoteLine`, varian `secondary` + ikon di `Button` | PTG-07 |
| 9 Teks | Teks PTG-07 (9.5) | PTG-07 |

**Yang berubah di versi 2** (ringkas; detail di bagian 11):

| Bagian | Perubahan | Fitur |
|---|---|---|
| 2.1 Warna | Aturan pemakaian ulang token status untuk tenggat, tanpa warna baru | PTG-06b |
| 3.5 | Alur baru: tagihan bertenggat dari dibuat sampai lunas | PTG-06a/b/c |
| B1 Beranda | Bagian baru "Patungan jatuh tempo" (maks 3, disembunyikan jika kosong) | PTG-06c |
| P4 Detail grup | Label tenggat di baris tagihan | PTG-06b |
| P5 Buat tagihan | Kolom opsional "Jatuh tempo" | PTG-06a |
| P6 Detail tagihan | Baris tenggat di kepala + lencana "Telat" per peserta | PTG-06b |
| 7 Komponen | `DueLabel`, `DueShareRow`, `MarginMark`, `DatePicker` mode opsional | PTG-06 |
| 9 Teks | Teks label tenggat dan pesan error `details.dueDate` | PTG-06 |

---

## 1. Arah visual: "Meja belajar anak kos"

Bahan visualnya diambil dari meja belajar di kamar kos: **tembok kamar hijau pucat**, **tinta pulpen biru**, dan **stabilo kuning** yang dipakai menandai hal paling penting di catatan kuliah. Bukan nuansa bank (biru korporat, grafik emas) dan bukan nuansa e-commerce (oranye, banner promo), karena KosKita sengaja anti-konsumtif (prinsip produk no. 2).

Prinsip yang dipegang:

1. **Satu sapuan stabilo per layar.** Stabilo kuning hanya dipakai untuk satu angka terpenting di layar itu (contoh: "Sisa hari ini" di Beranda, "Kamu utang" di grup). Kalau semua di-stabilo, tidak ada yang penting. Inilah elemen paling khas KosKita; sisanya tenang.
2. **Angka rupiah adalah tokoh utama.** Angka besar, rata kiri, angka tabular supaya kolom nominal lurus. Label pendek di bawah angka, bukan di atasnya.
3. **Kalimat, bukan kode.** "Kamu utang ke Raka Rp70.000", bukan tabel `from/to/amount`. Status bagian tagihan pakai kata sehari-hari.
4. **Kosong = ajakan.** Modul tanpa data tidak pernah menampilkan "Rp0" yang membingungkan; selalu kalimat ajakan dan satu tombol (BRD-01).
5. **Tanpa dekorasi palsu.** Tidak ada gradien, ilustrasi maskot, atau banner. Struktur dibangun dari jarak, garis tipis, dan ukuran huruf.

Yang sengaja dihindari: kartu seragam dengan bayangan abu-abu di semua tempat, label huruf kapital semua, angka berurutan dekoratif, dan aksen oranye/terakota.

## 2. Design token

Token ditulis untuk `apps/mobile/src/shared/theme/` (Dimas). Nama token bahasa Inggris, sesuai konvensi kode.

### 2.1 Warna

Semua pasangan teks/latar di bawah sudah diukur dengan rumus kontras WCAG 2.2. Teks normal minimal 4,5:1, garis/ikon penting minimal 3:1.

**Mode terang (bawaan)**

| Token | Hex | Nama | Pakai untuk | Kontras |
|---|---|---|---|---|
| `bg` | `#E9F0EC` | Tembok kos | Latar layar | |
| `surface` | `#FFFFFF` | Kertas | Panel, sheet, input | |
| `ink` | `#1A2B4C` | Tinta biru tua | Teks utama, angka | 12,1 (bg) · 14,1 (surface) |
| `inkMuted` | `#4A5873` | Tinta pudar | Teks pendukung, label | 6,2 (bg) · 7,2 (surface) |
| `line` | `#7D8BA3` | Garis buku | Garis input, pemisah penting | 3,5 (surface) |
| `lineSoft` | `#D3DDD7` | Garis tipis | Pemisah dekoratif (bukan info) | |
| `primary` | `#2346A8` | Pulpen biru | Tombol utama, tautan, tab aktif | 8,4 (surface) · 7,2 (bg) |
| `onPrimary` | `#FFFFFF` | | Teks di atas tombol utama | 8,4 |
| `highlight` | `#F7E26B` | Stabilo | Latar sapuan di belakang angka terpenting | ink di atasnya 10,7 |
| `statusPaid` | `#256A43` | Hijau daun | `lunas`, "Selesai", tugas selesai | 6,5 (surface) · 5,6 (bg) |
| `statusPending` | `#8A5A0B` | Kunyit | `menunggu_konfirmasi`, "Hari ini/Besok" | 5,9 (surface) · 5,1 (bg) |
| `statusUnpaid` | `#B23A2E` | Bata | `belum_bayar`, "Terlambat", error, anggaran terlampaui | 5,9 (surface) · 5,1 (bg) |
| `statusPaidSoft` | `#DCEFE3` | | Latar lencana lunas | |
| `statusPendingSoft` | `#F6EAD2` | | Latar lencana menunggu | |
| `statusUnpaidSoft` | `#F7DEDA` | | Latar lencana belum bayar/error | |
| `exam` (v6) | `#3D4250` | Grafit pensil 2B | Teks dan ikon lencana "Ujian" saja | 7,96 (examSoft) · 10,0 (surface) |
| `examSoft` (v6) | `#E3E5EA` | Kertas LJK | Latar lencana "Ujian" saja | |

**Mode gelap** (ikut setelan sistem lewat `useColorScheme`)

| Token | Hex | Kontras |
|---|---|---|
| `bg` | `#0F1A2E` | |
| `surface` | `#18263F` | |
| `ink` | `#E6ECF5` | 14,6 (bg) |
| `inkMuted` | `#A9B5CA` | 7,3 (surface) |
| `line` | `#6B7E9F` | 3,7 (surface) · 4,2 (bg) |
| `primary` | `#8FB0FF` | 7,1 (surface) |
| `onPrimary` | `#0F1A2E` | 8,1 |
| `highlight` | `#E8D35A` | teks di atasnya tetap `#1A2B4C`: 9,3 |
| `statusPaid` | `#6FCB95` | 7,7 (surface) |
| `statusPending` | `#E9B65A` | 8,1 (surface) |
| `statusUnpaid` | `#FF8A7A` | 6,6 (surface) |
| `exam` (v6) | `#D4D8E0` | 8,42 (examSoft) · 10,6 (surface) |
| `examSoft` (v6) | `#2B3650` | |

Aturan warna:
- Status **tidak pernah hanya warna**: selalu ada teks lencana ("Belum bayar", "Nunggu konfirmasi", "Lunas") dan ikon bentuk berbeda (lingkaran kosong, jam, centang).
- Teks di atas `highlight` selalu `#1A2B4C` di kedua mode.
- Pemasukan tidak diberi hijau dan pengeluaran tidak diberi merah di daftar transaksi; pembedanya tanda `+`/`−` dan kata. Merah disimpan untuk masalah sungguhan (terlambat, terlampaui, error), supaya tidak bikin cemas tiap jajan.
- **Tenggat patungan (v2) tidak menambah warna.** Tiga tingkat memakai token yang sudah ada, sama persis dengan lencana deadline tugas KLH-02, supaya satu arti satu warna di seluruh aplikasi:

  | `dueStatus` | Arti visual | Teks | Latar | Ikon | Tanda margin |
  |---|---|---|---|---|---|
  | `upcoming` | Catatan biasa | `inkMuted` | tanpa latar, garis tepi `line` 1 dp | ▭ kalender | tidak ada |
  | `due_soon` | Stabilo kunyit, "jangan lupa" | `statusPending` | `statusPendingSoft` | ◔ jam pasir | 3 dp `statusPending` |
  | `overdue` | Coretan pulpen merah | `statusUnpaid` | `statusUnpaidSoft` | ! segitiga | 3 dp `statusUnpaid` |
  | `none` | Tidak ada label | | | | |

  Kontras (diukur ulang 26 Nov dengan rumus WCAG): `statusPending` di atas `statusPendingSoft` 4,97:1, `statusUnpaid` di atas `statusUnpaidSoft` 4,64:1, `inkMuted` di atas `surface` 7,16:1; semua ≥ 4,5:1 untuk teks `caption` 13 sp tebal. Garis tepi `line` di lencana netral 3,45:1 (≥ 3:1 untuk batas komponen). Mode gelap: lencana tanpa latar soft, cukup teks + garis tepi warna status di atas `surface` (`statusPending` 8,14:1, `statusUnpaid` 6,61:1).

### 2.2 Tipografi

| Peran | Huruf | Alasan |
|---|---|---|
| Display dan angka besar | **Bricolage Grotesque** (600, 700) | Grotesk dengan karakter sedikit "tulisan tangan rapi", tidak kaku seperti huruf bank. Dipakai hemat: judul layar dan angka utama. |
| Teks isi, label, input | **Atkinson Hyperlegible** (400, 700) | Dirancang untuk keterbacaan tinggi; huruf mirip (I/l/1, O/0) jelas dibedakan. Penting karena kode undangan grup dan nominal rupiah. |

Keduanya gratis (SIL OFL) lewat paket `@expo-google-fonts/bricolage-grotesque` dan `@expo-google-fonts/atkinson-hyperlegible`. Angka nominal memakai `fontVariant: ['tabular-nums']`.

Skala (rasio ~1,25, dasar 16), satuan `sp` supaya ikut ukuran huruf sistem:

| Token | Ukuran / tinggi baris | Huruf | Pakai |
|---|---|---|---|
| `amountXL` | 40 / 44 | Bricolage 700 | Angka stabilo (satu per layar) |
| `title` | 28 / 34 | Bricolage 700 | Judul layar |
| `amountL` | 24 / 30 | Bricolage 600 | Angka ringkasan sekunder |
| `heading` | 20 / 26 | Bricolage 600 | Judul bagian di dalam layar |
| `body` | 16 / 24 | Atkinson 400 | Teks isi, isi daftar |
| `bodyStrong` | 16 / 24 | Atkinson 700 | Nominal di baris daftar, nama |
| `label` | 14 / 20 | Atkinson 400 | Label field, teks pendukung |
| `caption` | 13 / 18 | Atkinson 700 | Lencana status, tanggal kecil |

Huruf kapital semua tidak dipakai. Judul dan tombol memakai huruf kalimat ("Simpan pengeluaran").

### 2.3 Spasi, sudut, bayangan, gerak

| Kelompok | Token |
|---|---|
| Spasi (grid 4) | `xs 4` · `sm 8` · `md 12` · `lg 16` · `xl 24` · `xxl 32` · `xxxl 48` |
| Tepi layar | 20 kiri-kanan (sedikit lebih lega dari 16 supaya angka besar bernapas) |
| Sudut | `r-input 10` · `r-panel 16` · `r-sheet 24` (sisi atas) · `r-pill 999` (lencana, chip) |
| Target sentuh | minimal 48×48 dp, jarak antar target ≥ 8 |
| Bayangan | Hanya untuk tombol mengambang "+ Pengeluaran" dan bottom sheet. Panel lain dibedakan dengan warna `surface` di atas `bg`, tanpa bayangan. |
| Gerak | `fast 150ms` (tekan tombol), `base 220ms` (sheet, centang tugas), easing `out-cubic`. Satu momen khusus: saat transaksi tersimpan, angka stabilo di Beranda menghitung turun ke nilai baru (≤ 400 ms). Semua animasi mati jika `AccessibilityInfo.isReduceMotionEnabled()`. |

Bentuk sapuan stabilo: persegi panjang `highlight` di belakang angka, tinggi 60% dari tinggi huruf, menempel di bagian bawah angka, ujung kiri-kanan sedikit miring (−2°), sudut 4. Dibuat dengan `View` biasa, tanpa gambar.

**Tanda margin (v2).** Elemen khas kedua, diambil dari kebiasaan dosen mencoret pinggir kertas dengan pulpen merah: garis tegak 3 dp di tepi kiri baris yang mendesak, setinggi isi baris, sudut 2, menempel ke tepi layar 20 (baris tidak bergeser). Hanya untuk baris tagihan/bagian berstatus `due_soon` (kunyit) dan `overdue` (bata). Tidak dipakai untuk hal lain, supaya artinya tetap "ada yang harus dibayar". Selalu didampingi lencana teks; garis ini hanya penegas, bukan pembawa info satu-satunya.

## 3. Navigasi dan user flow

### 3.1 Struktur navigasi

- **Tumpukan auth** (belum masuk): Masuk, Daftar.
- **Tab bawah** (sudah masuk), 4 tab sesuai saran Rina: Beranda, Dompet, Patungan, Kuliah. Profil dibuka dari tombol avatar di pojok kanan atas Beranda.
- Form tambah/ubah dibuka sebagai layar penuh bergaya modal (geser dari bawah, tombol "Batal" kiri atas). Detail dibuka sebagai layar dorong biasa (tombol kembali).

```mermaid
flowchart TD
  Start([Buka aplikasi]) --> Gate{Ada sesi di secure store?}
  Gate -- tidak --> Masuk[A1 Masuk]
  Gate -- ya --> Beranda
  Masuk <--> Daftar[A2 Daftar]
  Masuk -- berhasil --> Beranda
  Daftar -- berhasil --> Beranda

  subgraph Tabs[Tab bawah]
    Beranda[B1 Beranda]
    Dompet[D1 Dompet]
    Patungan[P1 Patungan]
    Kuliah[K1 Kuliah]
  end

  Beranda --> Profil[A3 Profil]
  Beranda -- "+ Pengeluaran" --> FormTrx[D2 Form transaksi]
  Beranda -- ajakan anggaran --> Anggaran[D3 Anggaran]
  Beranda -- ajakan grup --> Patungan
  Beranda -- kelas / tugas --> Kuliah
  Beranda -- "baris jatuh tempo (v2)" --> Tagihan

  Dompet --> FormTrx
  Dompet --> Anggaran
  Dompet --> Ringkasan[D4 Ringkasan kategori]

  Patungan --> BuatGrup[P2 Buat grup]
  Patungan --> Gabung[P3 Gabung grup]
  Patungan --> Grup[P4 Detail grup]
  Grup --> FormTagihan[P5 Buat tagihan]
  Grup --> Tagihan[P6 Detail tagihan]
  Tagihan -- "Buat lagi (v3)" --> FormTagihan
  Tagihan -. "Ingatkan (v4)" .-> Bagikan(["Menu bagikan bawaan HP<br/>(di luar aplikasi)"])

  Kuliah --> FormJadwal[K2 Form jadwal]
  Kuliah --> FormTugas[K3 Form tugas]

  Profil -- Keluar --> Masuk
  Tabs -. "401 gagal refresh" .-> Masuk
```

### 3.2 Alur inti (metrik sukses produk)

```mermaid
flowchart LR
  a[Daftar] --> b[Atur anggaran] --> c[Catat pengeluaran] --> d[Buat grup] --> e[Buat tagihan wifi] --> f[Teman tandai sudah transfer] --> g[Penalang konfirmasi] --> h[Tambah jadwal dan tugas] --> i[Beranda menampilkan semuanya]
```

### 3.3 Catat pengeluaran dari Beranda dalam 3 ketukan

1. Ketuk **+ Pengeluaran** (tombol mengambang di Beranda). Form terbuka dengan tipe pengeluaran, tanggal hari ini, kursor langsung di kolom nominal, keyboard angka terbuka.
2. Ketik nominal (mengetik angka tidak dihitung ketukan navigasi), lalu ketuk **satu chip kategori**.
3. Ketuk **Simpan pengeluaran**.

Kategori tidak diberi bawaan supaya data tidak bias ke satu kategori; urutan chip mengikuti `listWalletCategories`.

### 3.4 Alur status bagian tagihan (sisi layar)

```mermaid
sequenceDiagram
  actor Nadia as Nadia (peserta)
  actor Raka as Raka (pembayar)
  participant App as KosKita
  Raka->>App: Buat tagihan "Wifi November" Rp350.000, bagi rata
  App-->>Nadia: Bagian Nadia = Belum bayar
  Nadia->>App: Transfer lewat e-wallet sendiri, lalu ketuk "Aku sudah transfer"
  App-->>Raka: Bagian Nadia = Nunggu konfirmasi
  alt uang masuk
    Raka->>App: Ketuk "Terima"
    App-->>Nadia: Bagian Nadia = Lunas
  else uang belum masuk
    Raka->>App: Ketuk "Belum masuk"
    App-->>Nadia: Bagian Nadia = Belum bayar
  end
```

Tidak ada notifikasi push di MVP (lihat arsitektur bagian 7). Status terbaru terlihat saat layar ditarik untuk muat ulang atau saat layar kembali fokus (TanStack Query `refetchOnFocus`).

### 3.5 Alur tagihan bertenggat (v2, PTG-06)

Contoh dari 01-produk 12.5: Raka membuat "Wifi November" dengan jatuh tempo 25 Nov 2026.

```mermaid
flowchart TD
  P5["P5 Buat tagihan<br/>isi Jatuh tempo 25 Nov (opsional)"] -->|createBill dueDate| P6a["P6 Detail tagihan<br/>kepala: Jatuh tempo 25 Nov"]
  P6a --> Hari{"Hari ini (WIB) vs 25 Nov<br/>dueStatus dari server"}
  Hari -->|"21 Nov · upcoming · daysLeft 4"| Up["Label netral<br/>'Jatuh tempo 25 Nov'"]
  Hari -->|"22–25 Nov · due_soon · 3..0"| Soon["Label kunyit + tanda margin<br/>'3 hari lagi' … 'hari ini'<br/>muncul di Beranda Nadia"]
  Hari -->|"26 Nov dst, masih open · overdue"| Over["Label bata + tanda margin<br/>'Lewat tempo 1 hari'<br/>peserta belum lunas berlabel 'Telat'"]
  Soon --> Transfer["Nadia ketuk 'Aku sudah transfer'<br/>bagian = menunggu_konfirmasi"]
  Over --> Transfer
  Transfer --> Hilang["Baris hilang dari Beranda Nadia<br/>(dueShares hanya belum_bayar)"]
  Hilang --> Lunas["Raka ketuk 'Terima' sampai semua lunas<br/>tagihan settled · dueStatus none · label hilang"]
```

Aturan tampilan yang dipegang di semua layar:
1. Mobile **tidak menghitung** status tenggat. Status dan warna dari `dueStatus`; angka di teks dari `daysLeft` (lihat 9.4).
2. Tagihan tanpa tenggat (`dueDate = null`, termasuk tagihan lama) tampil persis seperti versi 1, tanpa ruang kosong.
3. Tenggat tidak bisa diubah setelah dibuat. Layar P6 tidak punya tombol ubah tenggat; teks bantu di P5 menjelaskannya sebelum simpan.

### 3.6 Alur buat lagi tagihan (v3, PTG-07)

Contoh dari 01-produk 13.5: hari ini Kamis 3 Des 2026, Raka membuka "Wifi November" (sudah `settled`, tenggat 25 Nov) dan ingin membuat tagihan Desember. Target: **2 ketukan** (Buat lagi → Buat tagihan) kalau tidak ada yang diubah, di bawah batas 3 ketukan produk.

```mermaid
flowchart TD
  P6["P6 Detail tagihan<br/>Wifi November"] --> Boleh{"Saya pembuat<br/>atau pembayar?"}
  Boleh -- tidak --> Tanpa["Tombol tidak tampil<br/>(layar tetap fokus ke bayar/konfirmasi)"]
  Boleh -- ya --> Tombol["Ketuk 'Buat lagi'"]
  Tombol --> Muat["P5 mode salinan<br/>/grup/[id]/tagihan-baru?dariTagihan=billId<br/>kerangka form"]
  Muat -->|"getBill + getGroup sukses<br/>groupId cocok"| Isi["Form terisi:<br/>judul 'Wifi Desember' · total · pembayar<br/>peserta · cara bagi · tenggat 25 Des"]
  Muat -->|"403 / 404 / groupId beda"| Gagal["Layar 'Tagihan tidak bisa disalin'<br/>[Kembali]"]
  Muat -->|"jaringan putus"| Jar["ErrorPanel + Coba lagi"]
  Jar --> Muat
  Isi --> Keluar{"Ada peserta lama<br/>sudah keluar grup?"}
  Keluar -- ya --> Catat["NoteLine: 'N peserta lama sudah keluar grup<br/>dan tidak diikutkan'"]
  Keluar -- tidak --> Cek
  Catat --> Cek["Raka cek, ubah angka kalau perlu"]
  Cek -->|"Buat tagihan (createBill)"| Baru["P6 tagihan baru (replace)<br/>toast 'Tagihan dibuat'"]
  Cek -->|Batal| P6
```

Aturan yang dipegang:
1. **Tidak ada yang tersimpan** sebelum tombol "Buat tagihan". Batal = kembali ke P6 lama, tanpa dialog (tidak ada yang hilang selain isian form).
2. Tagihan lama tidak berubah; P6 lama tidak menampilkan jejak "sudah disalin" (tidak ada field-nya di kontrak, dan memang tidak diminta).
3. Setelah simpan, form diganti P6 tagihan baru (perilaku P5 yang sudah ada). Tombol kembali dari sana membawa ke P6 tagihan lama, jadi pengguna masih bisa membandingkan.

### 3.7 Alur menagih yang belum bayar (v4, PTG-08)

Contoh dari 01-produk 14.5: hari ini Selasa 22 Des 2026, Raka (pembayar) membuka "Wifi Desember" di grup Kos Melati, tenggat 25 Des (`due_soon`, `daysLeft` 3). Nadia dan Budi belum bayar, Sari sudah mengaku transfer (`menunggu_konfirmasi`). Target: **2 ketukan** (Ingatkan → pilih aplikasi) untuk semua atau untuk satu orang.

```mermaid
flowchart TD
  P6["P6 Detail tagihan<br/>Wifi Desember"] --> Siap{"Kerangka atau error?"}
  Siap -- ya --> Tanpa0["Tidak ada tombol Ingatkan"]
  Siap -- tidak --> Boleh{"canRemindBill:<br/>saya pembayar · tagihan open ·<br/>ada belum_bayar selain saya"}
  Boleh -- tidak --> Tanpa["Tidak ada tombol Ingatkan<br/>(bukan pembayar, settled,<br/>atau sisanya nunggu konfirmasi/lunas)"]
  Boleh -- ya --> Pilih{"Mau nagih siapa?"}
  Pilih -->|"Ketuk 'Ingatkan yang belum bayar'<br/>(atas daftar)"| Semua["buildRemindAllMessage<br/>2 nama: Nadia, Budi (Sari tidak)"]
  Pilih -->|"Ketuk 'Ingatkan' di baris Nadia"| Satu["buildRemindOneMessage<br/>khusus Nadia"]
  Pilih -.->|"v5: ada perubahan status berjalan<br/>(Terima / Tandai lunas / Belum masuk)"| Sibuk["Semua tombol Ingatkan nonaktif<br/>sampai respons datang (PRB-04)"]
  Sibuk -.->|"berhasil: data baru, daftar ikut berubah<br/>gagal: daftar lama, tombol aktif lagi"| Boleh
  Semua --> Sheet["Share.share({ message })<br/>tombol yang diketuk nonaktif sementara"]
  Satu --> Sheet
  Sheet -->|"pilih WhatsApp / LINE / salin"| Kirim["Raka kirim dari aplikasi tujuan<br/>(teks masih bisa disunting di sana)"]
  Sheet -->|"ditutup tanpa memilih"| Diam["Kembali ke P6, tanpa pesan apa pun"]
  Sheet -->|"gagal dibuka"| Toast["Toast 'Menu bagikan tidak bisa dibuka'"]
  Kirim --> Balik["Kembali ke P6: tidak ada yang berubah<br/>(tanpa API, tanpa toast 'terkirim')"]
  Balik -.->|"nanti Nadia ketuk 'Aku sudah transfer'"| Nunggu["Baris Nadia jadi Nunggu konfirmasi<br/>tombol Ingatkan Nadia hilang"]
  Nunggu -.->|"semua non-pembayar ≠ belum_bayar"| Hilang["Tombol 'Ingatkan yang belum bayar' hilang"]
```

Aturan yang dipegang:
1. **Aplikasi tidak mengirim apa pun.** Tombol hanya membuka menu bagikan HP; pengguna yang memilih tujuan. Karena itu tidak ada toast "Pesan terkirim": di Android, hasil `sharedAction` muncul walau pengguna tidak jadi kirim, jadi klaim "terkirim" bisa bohong.
2. **Tidak ada state baru di layar.** Tidak ada "sudah diingatkan", hitungan, atau jejak waktu (tidak ada datanya di kontrak, dan di luar lingkup 14.5).
3. **Tombol mengikuti data terbaru.** Saat layar kembali fokus dan `refetchOnFocus` membawa status baru, tombol ikut muncul/hilang dari `canRemindBill`/`canRemindShare`. Tidak ada aturan tampil yang dihitung di layar.
4. **(v5, PRB-04) Tidak menagih dari data yang sedang berubah.** Contoh: Raka mengetuk "Tandai lunas" di baris Budi (dibayar tunai), lalu langsung mengetuk "Ingatkan yang belum bayar". Tanpa aturan ini, pesan masih memuat Budi. Karena itu, selama perubahan status bagian mana pun berjalan, **semua** tombol Ingatkan di P6 nonaktif. Setelah respons datang, tombol aktif lagi dengan daftar baru (Budi sudah hilang) atau, kalau gagal, dengan daftar lama.
5. **(v5, PRB-01) Pesan hanya berisi baris resmi.** Judul, nama grup, dan nama orang dinetralkan `safeText` sebelum masuk pesan, jadi isi data tidak bisa menambah baris. Teks janggal tetap terlihat janggal di satu baris (lihat 9.6), tidak menyamar jadi baris "Transfer ke …".

## 4. Daftar layar

| Kode | Layar | Rute expo-router (saran) | Fitur | Endpoint |
|---|---|---|---|---|
| A1 | Masuk | `(auth)/masuk` | AKN-02 | `login` |
| A2 | Daftar | `(auth)/daftar` | AKN-01 | `register` |
| A3 | Profil | `profil` | AKN-02, AKN-03 | `getMyProfile`, `updateMyProfile`, `logout` |
| B1 | Beranda | `(tabs)/index` | BRD-01, PTG-06c, DPT-07c | `getHomeToday`; v7 + `getBudgetStatus` (bulan lalu) dan `setBudget`, hanya saat `budget = null` |
| D1 | Dompet | `(tabs)/dompet` | DPT-02, DPT-03, DPT-07c | `listTransactions`, `getMonthSummary`, `getBudgetStatus` (v7: juga bulan lalu saat bulan berjalan belum punya anggaran), `setBudget` |
| D2 | Form transaksi (tambah/ubah) | `transaksi/baru`, `transaksi/[id]` | DPT-01, DPT-02 | `listWalletCategories`, `createTransaction`, `getTransaction`, `updateTransaction`, `deleteTransaction` |
| D3 | Atur anggaran | `anggaran` | DPT-03, DPT-07a/b | `getBudgetStatus` (bulan ini + bulan lalu), `setBudget` |
| D4 | Ringkasan kategori | `ringkasan/[month]` | DPT-04 | `getMonthSummary` |
| P1 | Patungan (daftar grup) | `(tabs)/patungan` | PTG-01, PTG-04 | `listMyGroups` |
| P2 | Buat grup | `grup/baru` | PTG-01 | `createGroup` |
| P3 | Gabung grup | `grup/gabung` | PTG-01 | `joinGroup` |
| P4 | Detail grup | `grup/[id]` | PTG-01, PTG-04, PTG-06b | `getGroup`, `getGroupBalances`, `listGroupBills`, `leaveGroup` |
| P5 | Buat tagihan (biasa / salinan) | `grup/[id]/tagihan-baru`, salinan: `grup/[id]/tagihan-baru?dariTagihan=<billId>` | PTG-02, PTG-06a, PTG-07b/c | `getGroup`, `createBill`; salinan + `getBill` |
| P6 | Detail tagihan | `tagihan/[id]` | PTG-02, PTG-03, PTG-06b, PTG-07a, PTG-08a/b | `getBill`, `markSharePaid`, `confirmShare`, `rejectShare`, `deleteBill`; v4 + `getGroup` (nama grup untuk pesan, opsional) |
| K1 | Kuliah (Jadwal / Tugas) | `(tabs)/kuliah` | KLH-01, KLH-02, KLH-04b/c | `listSchedules`, `listTasks` (v6: `kind` opsional), `updateTask` (centang) |
| K2 | Form jadwal (tambah/ubah) | `jadwal/baru`, `jadwal/[id]` | KLH-01 | `createSchedule`, `getSchedule`, `updateSchedule`, `deleteSchedule` |
| K3 | Form tugas/ujian (tambah/ubah) | `tugas/baru`, `tugas/baru?kind=ujian` (v6), `tugas/[id]` | KLH-02, KLH-04a | `listSchedules`, `createTask`, `getTask`, `updateTask`, `deleteTask` |

Total 17 layar. Rute di atas saran; nama file final milik Dimas. Iterasi PTG-06 **tidak menambah layar dan rute**; hanya mengubah isi B1, P4, P5, P6. Iterasi PTG-07 juga **tidak menambah layar dan rute**: P5 mendapat mode salinan lewat param query (arsitektur K29), P6 mendapat satu tombol. Iterasi PTG-08 juga **tidak menambah layar dan rute**: P6 mendapat satu baris ringkas + tombol di atas daftar peserta dan tombol kecil per baris; menu bagikan adalah layar sistem HP, bukan layar KosKita. Iterasi DPT-07 juga **tidak menambah layar dan rute**: B1 dan D1 mendapat satu komponen ajakan bersama, D3 mendapat isian awal dan satu baris kilas (bagian 16).

## 5. Pola state bersama

Semua layar data memakai pola yang sama supaya Dimas cukup membuat satu set komponen.

| State | Tampilan | Catatan |
|---|---|---|
| **Memuat pertama** | Kerangka (skeleton) berbentuk persis seperti isi akhir: balok `lineSoft` untuk angka dan baris. Tidak ada spinner layar penuh. | Kerangka berdenyut pelan (opacity 0,5↔1, 1,2 s); diam jika reduce motion. Pembaca layar mendengar "Memuat Beranda". |
| **Muat ulang** | Tarik ke bawah (`RefreshControl`), data lama tetap tampil. | |
| **Muat halaman berikutnya** | Baris "Memuat…" kecil di bawah daftar saat `nextCursor` ada. | Paginasi kursor K12. |
| **Kosong** | Kalimat ajakan 1–2 baris + satu tombol. Tanpa ilustrasi. | Teks per layar ada di bagian 6. |
| **Error jaringan** | Panel `statusUnpaidSoft` di tempat konten: "Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala." + tombol **Coba lagi**. | Data lama dari cache tetap tampil jika ada; panel jadi bilah tipis di atas. |
| **Error validasi (400)** | Pesan di bawah field yang salah (`error.details`), field bergaris `statusUnpaid` dan ikon seru. Fokus pindah ke field salah pertama. | Zod mobile menangkap lebih dulu (K18), jadi 400 jarang muncul. |
| **Error aturan bisnis (403/404/409/422)** | Pesan di atas tombol aksi atau sebagai bilah info di layar, memakai teks dari tabel bagian 9. | |
| **Sesi berakhir** | Kembali ke A1 dengan bilah info "Sesi berakhir, silakan masuk lagi". | K7. |
| **Sedang menyimpan** | Tombol aksi menampilkan teks kerja ("Menyimpan…") dan nonaktif; form tidak dikunci visual. | Mencegah kirim ganda. |
| **Layar sibuk sebagian (v5)** | Tombol yang hasilnya bergantung pada data yang sedang berubah ikut nonaktif (gaya nonaktif `Button`, bagian 7), **tanpa** teks kerja, spinner, atau pesan baru. Tombol yang memicu perubahan tetap satu-satunya yang menampilkan "Menyimpan…". | Dipakai di P6 untuk tombol Ingatkan (PRB-04). Tidak ada state baru di luar `isPending` React Query (arsitektur K55). |
| **Berhasil** | Toast bawah 3 detik dengan kata kerja sama dengan tombol: "Pengeluaran disimpan", "Tagihan dibuat". MVP tanpa tombol urungkan; aksi hapus selalu didahului dialog konfirmasi. | `accessibilityLiveRegion="polite"`. |

## 6. Spesifikasi tiap layar

Notasi wireframe: `[ Tombol ]` tombol, `( chip )` pilihan, `▓▓` sapuan stabilo, `____` input, `⌂ ◫ ⚇ ✎` ikon tab Beranda/Dompet/Patungan/Kuliah.

### A1 · Masuk

```
┌────────────────────────────────┐
│                                │
│  KosKita                       │  ← title, Bricolage
│  Uang bulanan, patungan, dan   │
│  deadline, di satu tempat.     │  ← body, inkMuted
│                                │
│  Email                         │
│  ____________________________  │
│  Kata sandi                    │
│  ________________________ 👁   │  ← tombol tampilkan sandi
│                                │
│  [        Masuk             ]  │  ← primary, lebar penuh
│                                │
│  Belum punya akun? Daftar      │  ← tautan
└────────────────────────────────┘
```

- Isi: email (`keyboardType="email-address"`, `autoComplete="email"`), kata sandi (`secureTextEntry`, `autoComplete="password"`).
- State: **menyimpan** "Masuk…"; **salah** bilah merah di atas tombol "Email atau kata sandi salah" (tidak menyebut field mana); **429** "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."; **sesi berakhir** bilah info kuning muda di atas form.
- Berhasil: token disimpan di `expo-secure-store`, ganti tumpukan ke Beranda.

### A2 · Daftar

```
┌────────────────────────────────┐
│ ‹ Masuk                        │
│  Bikin akun                    │
│                                │
│  Nama panggilan                │
│  ____________________________  │
│  Dipakai teman kos di grup.    │  ← helper
│  Email                         │
│  ____________________________  │
│  Kata sandi                    │
│  ________________________ 👁   │
│  Minimal 8 karakter.           │
│                                │
│  [        Daftar            ]  │
└────────────────────────────────┘
```

- Validasi di field (Zod, sebelum kirim): nama 2–50, email valid, sandi 8–72. **v5 (PRB-02):** nama juga harus satu baris tanpa karakter tersembunyi; pola error di bagian 14.2.
- State: **409 `EMAIL_TAKEN`** pesan di bawah field email "Email sudah dipakai"; **429** sama seperti A1; **400 `details.name`** (v5) pesan dari server di bawah kolom nama.
- Berhasil: langsung masuk ke Beranda (AKN-01). Beranda pengguna baru tampil dengan semua ajakan.

### A3 · Profil

```
┌────────────────────────────────┐
│ ‹ Beranda          Profil      │
│                                │
│  (NR)  Nadia                   │  ← avatar inisial, bukan foto
│        nadia@kampus.ac.id      │
│                                │
│  Nama panggilan                │
│  Nadia_______________________  │
│  Kampus (boleh kosong)         │
│  UGM_________________________  │
│  Email tidak bisa diubah.      │  ← helper di bawah email (read-only)
│                                │
│  [     Simpan profil        ]  │  ← aktif hanya jika ada perubahan
│                                │
│  ──────────────────────────    │
│  Keluar                        │  ← teks statusUnpaid, bukan tombol penuh
└────────────────────────────────┘
```

- Data: `User.name`, `User.email`, `User.campus`.
- State: **memuat** kerangka 3 baris; **error** panel coba lagi; **simpan** toast "Profil disimpan"; kampus dikosongkan dikirim `null`.
- **v5 (PRB-02):** kolom nama memakai aturan satu baris (bagian 14.2). Nama lama dari server yang terlanjur berisi baris baru/karakter tersembunyi **dirapikan saat form diisi** (`safeText`), diberi helper "Nama lamamu berisi baris baru atau karakter tersembunyi. Sudah dirapikan, simpan untuk memperbaikinya.", dan tombol Simpan profil aktif. Alasannya: form ini selalu mengirim `name`, jadi tanpa perapian pengguna tidak bisa mengubah kampus sekalipun, karena tertahan error di kolom yang tidak ia sentuh. Kepala profil (nama besar di samping avatar) tetap menampilkan nama dari server sampai disimpan.
- Keluar: dialog "Keluar dari KosKita di HP ini?" [Batal] [Keluar]. Lalu `logout`, hapus secure store, bersihkan cache query, ke A1.

### B1 · Beranda

```
┌────────────────────────────────┐
│  Selasa, 24 November     (NR)  │  ← date WIB · avatar ke Profil
│                                │
│  Sisa jajan hari ini           │  ← label, inkMuted
│  ▓Rp30.000▓                    │  ← amountXL + stabilo (remainingToday)
│  dari jatah Rp50.000 · sisa    │
│  anggaran Rp480.000, 7 hari    │  ← dailyAllowance, remainingBudget,
│                                │    daysLeftIncludingToday
│  ────────────────────────────  │
│  Patungan jatuh tempo          │  ← heading (v2), hanya jika dueShares ada
│┃ Listrik Oktober     Rp45.000  │  ← ┃ tanda margin bata
│┃ Kos Pak Darto                 │  ← groupName, inkMuted
│┃ [! Lewat tempo 2 hari]      › │  ← DueLabel overdue
│┃ Wifi November       Rp70.000  │  ← ┃ tanda margin kunyit
│┃ Kos Pak Darto                 │
│┃ [◔ Jatuh tempo besok]       › │  ← DueLabel due_soon
│  Galon Desember      Rp8.000   │  ← tanpa tanda margin
│  Grup Galon                    │
│  [▭ Jatuh tempo 5 Des]       › │  ← DueLabel upcoming
│  ────────────────────────────  │
│  Patungan                      │  ← heading
│  Kamu utang      Rp70.000      │  ← totalIOwe
│  Diutangi        Rp33.333      │  ← totalOwedToMe
│                     Lihat grup │
│  ────────────────────────────  │
│  Kelas hari ini                │
│  08:00–09:40  Statistika  R.204│
│  13:00–14:40  Akuntansi   R.101│
│  ────────────────────────────  │
│  Tugas terdekat                │
│  ○ Laporan praktikum   Terlambat│ ← lencana merah
│  ○ Kuis Statistika     Besok   │ ← lencana kunyit
│  ○ Esai Pancasila      28 Nov  │
│                    Semua tugas │
│                                │
│               [ + Pengeluaran ]│  ← tombol mengambang
├────────────────────────────────┤
│  ⌂ Beranda  ◫ Dompet  ⚇ Patungan  ✎ Kuliah │
└────────────────────────────────┘
```

Satu layar gulir, empat bagian (lima jika ada patungan jatuh tempo) dipisah garis tipis, bukan kartu. Data dari satu panggilan `getHomeToday`.

Urutan bagian v2: Jatah → **Patungan jatuh tempo** → Patungan → Kelas → Tugas. Alasannya: uang yang harus keluar dengan tenggat adalah keputusan paling mendesak setelah jatah hari ini, dan letaknya tepat di atas total utang supaya pengguna langsung paham hubungan keduanya. Stabilo tetap satu, di "Sisa jajan hari ini"; bagian tenggat memakai tanda margin, bukan stabilo kedua.

| Bagian | Data | Kosong (ajakan) |
|---|---|---|
| Jatah | `budget.today.remainingToday` (stabilo), `dailyAllowance`, `remainingBudget`, `daysLeftIncludingToday` | `budget = null`: "Belum ada anggaran bulan ini. Atur sekali, nanti kelihatan jatah harianmu." [Atur anggaran] ke D3. **v7:** kalau bulan lalu punya anggaran, diganti `BudgetReusePrompt` "Pakai Rp… lagi" + "Atur sendiri" (16.3) |
| Jatah terlampaui hari ini | `overTodayAmount > 0`: angka stabilo Rp0, baris bawah merah "Lewat Rp12.000 dari jatah hari ini" | |
| Anggaran terlampaui | `overBudgetAmount > 0`: angka Rp0 tanpa stabilo, baris merah "Anggaran terlampaui Rp150.000" | |
| Minggu ini (v9) | `budget.week` lewat `weekLine`: satu baris di bawah kalimat jatah harian, "Minggu ini sisa Rp237.500" / "Lewat jatah minggu ini Rp50.000" / "Jatah minggu ini Rp0" (18.3) | `week = null`: baris disembunyikan, tanpa ruang kosong |
| Patungan jatuh tempo (v2) | `dueShares` (maks 3, urutan dari server, tidak diurut ulang). Baris: `billTitle` (bodyStrong, 1 baris dipotong), `amount` rata kanan tabular, `groupName` (label, inkMuted), `DueLabel` dari `dueStatus` + `daysLeft` + `dueDate`, chevron ›. Ketuk baris = P6 `tagihan/[billId]`. | Array kosong: **seluruh bagian disembunyikan** beserta garis pemisahnya (bukan ajakan, PTG-06c). |
| Patungan | `split.totalIOwe`, `split.totalOwedToMe` (dua angka terpisah, tidak dinettokan) | `hasGroups = false`: "Patungan wifi atau galon? Buat grup kos atau gabung pakai kode." [Buka Patungan]. Kalau ada grup dan keduanya 0: "Semua patungan beres" dengan ikon centang hijau. |
| Kelas hari ini | `classesToday` (jam, `courseName`, `room`) | "Tidak ada kelas hari ini." Jika jadwal sama sekali belum diisi tidak bisa dibedakan dari Beranda, jadi teksnya netral + tautan "Atur jadwal". |
| Tugas terdekat | `upcomingTasks` (maks 3), lencana dari `deadlineLabel`. v6: item `kind = ujian` diberi `KindBadge` "Ujian" sebelum lencana tenggat; ujian yang sudah lewat tidak pernah ada di data ini (server membuangnya), jadi B1 tidak butuh teks "Sudah lewat" (lihat 15.3) | "Belum ada tugas yang menunggu." + tautan "Tambah tugas" |

- **Memuat**: kerangka empat bagian. Kerangka tidak menyiapkan tempat untuk bagian jatuh tempo (belum tahu ada atau tidak); saat data tiba seluruh kerangka diganti sekaligus, jadi tidak ada lompatan tata letak sebagian. **Error**: panel coba lagi menggantikan seluruh isi, tombol + Pengeluaran tetap ada. **Data lama dari cache + muat ulang**: bagian jatuh tempo ikut data lama sampai respons baru tiba.
- **Patungan jatuh tempo, detail perilaku (v2)**:
  - Tidak ada tautan "Lihat semua": maksimal 3 sudah disengaja (Beranda ringkas). Bagian lain tetap ada di P4 tiap grup.
  - Setelah pengguna menekan "Aku sudah transfer" di P6 lalu kembali, `['home','today']` sudah diinvalidasi, baris itu hilang dengan memudar 220 ms (diam jika reduce motion). Kalau itu baris terakhir, bagian hilang seluruhnya.
  - Ketuk baris yang tagihannya sudah dihapus (data Beranda basi): P6 menampilkan state 404 yang sudah ada, dan Beranda dimuat ulang saat kembali.
  - Pembaca layar membaca satu baris sebagai satu elemen: "Wifi November, grup Kos Pak Darto, bagianmu 70 ribu rupiah, jatuh tempo besok. Buka detail tagihan." Judul bagian `accessibilityRole="header"`.
- Mencentang tugas tidak dilakukan di Beranda (target sentuh kecil dan rawan salah ketuk); baris tugas membuka K1 tab Tugas.
- Setelah mutasi transaksi/tagihan/tugas di mana pun, `['home','today']` diinvalidasi (arsitektur bagian 9), lalu angka stabilo beranimasi turun.

### D1 · Dompet

```
┌────────────────────────────────┐
│  Dompet                        │
│  ‹  November 2026  ›           │  ← › nonaktif di bulan berjalan
│                                │
│  Jatah hari ini                │
│  ▓Rp30.000▓  sisa              │  ← hanya bulan berjalan (today ≠ null)
│  Anggaran Rp1.500.000  Ubah    │
│  ████████████░░░░  68% terpakai│  ← bilah totalExpense/amount
│                                │
│  Masuk  +Rp1.500.000           │  ← totalIncome
│  Keluar −Rp1.020.000           │  ← totalExpense
│              Lihat per kategori│  ← ke D4
│  ────────────────────────────  │
│  Hari ini                      │  ← grup tanggal
│  Makan · warteg     −Rp15.000  │
│  Jajan & Hiburan    −Rp5.000   │
│  Senin, 23 Nov                 │
│  Kiriman           +Rp1.500.000│
│  Transport          −Rp12.000  │
│  …                             │
│                 [ + Transaksi ]│
└────────────────────────────────┘
```

- Data: `getBudgetStatus(month)`, `getMonthSummary(month)`, `listTransactions(month)` berhalaman.
- Baris transaksi: label kategori, catatan (dipotong 1 baris), nominal tabular rata kanan dengan `+`/`−`. Ketuk baris membuka D2 mode ubah.
- Bilah anggaran: isi `primary`; jika `overBudgetAmount > 0` bilah penuh `statusUnpaid` + teks "Anggaran terlampaui Rp…".
- Bulan lampau: bagian jatah disembunyikan (`today = null`), anggaran tetap tampil jika ada; tombol Ubah anggaran disembunyikan (`MONTH_NOT_EDITABLE`).
- **v9:** di bulan berjalan, baris "Minggu ini ({rentang})" tampil di antara jatah hari ini dan baris "Anggaran … Ubah" (wireframe dan state di 18.2). Bulan lampau `week = null`, jadi baris ikut hilang bersama bagian jatah.

| State | Tampilan |
|---|---|
| Memuat | Kerangka bagian atas + 5 baris |
| Belum ada anggaran (`404 BUDGET_NOT_FOUND`) | Bagian atas diganti ajakan "Atur anggaran bulan ini supaya jatah harian bisa dihitung." [Atur anggaran]. **v7:** di bulan berjalan, kalau bulan lalu punya anggaran, ajakan diganti `BudgetReusePrompt` (16.3). Bulan lampau: "Tidak ada anggaran di bulan ini." tanpa tombol (tidak berubah). |
| **v8:** "Bulan berjalan" | Bulan dari `HomeSummary.date` (server WIB), cadangan jam HP selama ringkasan belum ada atau gagal. Menentukan bulan awal, batas tombol ›, ajakan vs "Tidak ada anggaran di bulan ini", dan bulan yang dikirim ke D3. Tidak ada `ErrorPanel` untuk ringkasan ini (17.3). |
| Tanpa transaksi | "Belum ada catatan di November. Catat pengeluaran pertamamu." [+ Transaksi] |
| Error | Panel coba lagi |

### D2 · Form transaksi (tambah / ubah)

```
┌────────────────────────────────┐
│ Batal      Catat transaksi     │
│                                │
│  ( Pengeluaran )( Pemasukan )  │  ← segmented, 48dp
│                                │
│  Rp ▓15.000▓_________________  │  ← input besar amountXL, keyboard angka
│                                │
│  Kategori                      │
│  ( Makan ) ( Transport )       │
│  ( Kos & Tagihan ) ( Kuliah )  │
│  ( Jajan & Hiburan )( Lainnya )│
│                                │
│  Tanggal                       │
│  Hari ini, 24 Nov          ▾   │  ← date picker, maks hari ini
│  Catatan (boleh kosong)        │
│  warteg depan kos________ 15/100│
│                                │
│  [   Simpan pengeluaran     ]  │  ← teks ikut tipe
│                                │
│  Hapus transaksi               │  ← hanya mode ubah, statusUnpaid
└────────────────────────────────┘
```

- Nominal: hanya angka, pemisah ribuan titik muncul saat mengetik; nilai yang dikirim integer.
- Ganti tipe mengosongkan kategori (kategori berbeda per tipe, mencegah `CATEGORY_TYPE_MISMATCH`).
- Validasi: nominal kosong/0/lebih 100.000.000 "Nominal harus angka rupiah lebih dari 0" (dan "Maksimal Rp100.000.000"); tanggal masa depan tidak bisa dipilih di picker; 422 `DATE_IN_FUTURE` tetap ditangani "Tanggal tidak boleh setelah hari ini".
- Mode ubah: judul "Ubah transaksi", tombol "Simpan perubahan", `404` = "Transaksi ini sudah tidak ada." lalu kembali.
- Hapus: dialog "Hapus pengeluaran Rp15.000?" [Batal] [Hapus]. Toast "Transaksi dihapus".
- Dibuka dari Beranda: tipe pengeluaran terpilih, fokus otomatis di nominal.

### D3 · Atur anggaran

```
┌────────────────────────────────┐
│ Batal    Anggaran November     │
│                                │
│  Berapa jatah pengeluaranmu    │
│  bulan ini?                    │
│                                │
│  Rp 1.500.000________________  │  ← amountXL
│                                │
│  Sudah keluar Rp1.020.000.     │  ← totalExpense (jika ada)
│  Jatah harian langsung dihitung│
│  ulang setelah disimpan.       │
│                                │
│  [     Simpan anggaran      ]  │
└────────────────────────────────┘
```

- Isi awal dari `getBudgetStatus` bulan berjalan (kosong jika 404). **v7:** kalau bulan berjalan 404 dan bulan lalu ada, kolom terisi angka bulan lalu + teks petunjuk; baris kilas bulan lalu tampil di atas kolom. Wireframe dan state lengkap di 16.2.
- Berhasil: respons `setBudget` sudah memuat `BudgetStatus` terbaru; kembali dengan toast "Anggaran disimpan, jatah hari ini Rp50.000".
- ~~Error `MONTH_NOT_EDITABLE` tidak terjadi karena layar ini hanya untuk bulan berjalan.~~ **v7:** bisa terjadi kalau layar dibuka sebelum tengah malam pergantian bulan dan disimpan sesudahnya (bulan layar dibekukan, arsitektur K75). Ditangani dengan toast bulan berganti lalu kembali (16.2, 9.9).
- **v8:** judul dan bulan D3 = bulan yang dikirim layar asal (param `month`), dibekukan saat dibuka. Toast `422` dipilih dari dua teks (17.4, 9.9).

### D4 · Ringkasan kategori

```
┌────────────────────────────────┐
│ ‹ Dompet   Ringkasan November  │
│                                │
│  Total keluar                  │
│  ▓Rp1.020.000▓                 │
│                                │
│  Makan              Rp540.000  │
│  ██████████████████░░░░  53%   │
│  Kos & Tagihan      Rp300.000  │
│  ███████████░░░░░░░░░░░  29%   │
│  Jajan & Hiburan    Rp110.000  │
│  ████░░░░░░░░░░░░░░░░░░  11%   │
│  Transport           Rp70.000  │
│  ███░░░░░░░░░░░░░░░░░░░   7%   │
└────────────────────────────────┘
```

- Data: `expenseByCategory` (sudah urut dan sudah tanpa nol dari API). Bilah horizontal satu warna `primary`, bukan diagram lingkaran: lebih mudah dibandingkan, label tidak berdesakan, dan aman untuk buta warna.
- Persen ditampilkan apa adanya dari API (bisa berjumlah 99% atau 101%, arsitektur asumsi 3).
- Kosong: "Belum ada pengeluaran bulan ini." Bulan bisa digeser seperti D1.
- Bilah punya `accessibilityLabel` "Makan, Rp540.000, 53 persen dari total".

### P1 · Patungan (daftar grup)

```
┌────────────────────────────────┐
│  Patungan                      │
│                                │
│  Kos Pak Darto        5 orang  │
│  Kamu utang Rp70.000           │  ← myNetBalance < 0, teks statusUnpaid
│  ────────────────────────────  │
│  Kontrakan KKN        3 orang  │
│  Diutangi Rp33.333             │  ← myNetBalance > 0, teks ink
│  ────────────────────────────  │
│  Grup Galon           4 orang  │
│  ✓ Beres                       │  ← isSettledForMe, statusPaid
│                                │
│  [ Buat grup ]  [ Gabung pakai kode ] │
└────────────────────────────────┘
```

- Data: `listMyGroups` (`name`, `memberCount`, `myNetBalance`, `isSettledForMe`).
- Teks saldo: `isSettledForMe` → "Beres"; `myNetBalance < 0` → "Kamu utang Rp…"; `> 0` → "Diutangi Rp…"; `= 0` tetapi `isSettledForMe = false` → "Ada utang-piutang, buka grup" (kasus saldo silang K16b).
- Kosong: "Belum ada grup. Buat grup untuk kamar kosmu, atau minta kode dari teman sekos." dengan dua tombol yang sama.

### P2 · Buat grup

```
┌────────────────────────────────┐
│ Batal        Buat grup         │
│  Nama grup                     │
│  Kos Pak Darto_______ 13/40    │
│  [       Buat grup          ]  │
└────────────────────────────────┘
        ↓ berhasil
┌────────────────────────────────┐
│  Grup dibuat                   │
│  Bagikan kode ini ke teman kos │
│                                │
│     ▓ K 7 Q X 2 M ▓            │  ← amountXL, Atkinson, spasi antarhuruf
│                                │
│  [ Salin kode ]  [ Bagikan ]   │  ← Clipboard / Share bawaan RN
│  [       Buka grup          ]  │
└────────────────────────────────┘
```

- Nama 3–40 karakter. Kode dibacakan pembaca layar per karakter ("K, 7, Q, X, 2, M").
- **v5 (PRB-02):** nama grup harus satu baris tanpa karakter tersembunyi; error di bawah kolom (bagian 14.2), `400 details.name` dari server tampil di tempat yang sama.
- Bagikan memakai `Share.share` bawaan React Native (gratis, tanpa layanan luar) dengan teks "Gabung grup Kos Pak Darto di KosKita pakai kode K7QX2M".

### P3 · Gabung grup

```
┌────────────────────────────────┐
│ Batal       Gabung grup        │
│  Kode grup dari temanmu        │
│  [K][7][Q][X][2][M]            │  ← 6 kotak, autoCapitalize characters
│  [         Gabung           ]  │
└────────────────────────────────┘
```

- Input menerima huruf kecil dan menampilkan huruf besar; karakter O/0/I/1 tetap boleh diketik (backend yang menolak) tetapi diberi petunjuk "Kode tidak memakai huruf O, I atau angka 0, 1".
- Error: `404 GROUP_NOT_FOUND` "Kode grup tidak ditemukan"; `409 GROUP_FULL` "Grup ini sudah penuh (20 orang)". Kode grup yang sudah diikuti: langsung masuk ke grup itu.
- Berhasil: ganti layar ke P4, toast "Kamu bergabung ke Kos Pak Darto".

### P4 · Detail grup

```
┌────────────────────────────────┐
│ ‹ Patungan   Kos Pak Darto  ⋯  │  ← ⋯: lihat kode, anggota, keluar
│                                │
│  Kamu utang                    │
│  ▓Rp70.000▓                    │  ← totalIOwe (stabilo hanya jika > 0)
│  Diutangi Rp33.333             │  ← totalOwedToMe
│                                │
│  Siapa ke siapa                │
│  Kamu utang ke Raka  Rp70.000  │  ← entri yang melibatkan saya dulu
│  Nadia utang ke kamu Rp33.333  │
│  Bima utang ke Raka  Rp70.000  │  ← entri lain, inkMuted
│  ────────────────────────────  │
│  Tagihan   ( Semua )( Belum selesai )( Selesai ) │
│┃ Wifi November       Rp350.000 │  ← ┃ tanda margin (v2) jika due_soon/overdue
│┃ Dibayar Raka · Bagianmu       │
│┃ Rp70.000  [Belum bayar]       │  ← lencana status bagian saya
│┃ [◔ Jatuh tempo besok]         │  ← DueLabel (v2), baris sendiri
│  Galon minggu 4       Rp24.000 │
│  Dibayar kamu  [Selesai]       │  ← settled: dueStatus none, tanpa label
│                                │
│                 [ + Tagihan ]  │
└────────────────────────────────┘
```

- Data: `getGroup` (nama, `inviteCode`, `members`), `getGroupBalances`, `listGroupBills?status=` berhalaman.
- Kalimat saldo dibuat dari `BalanceEntry`: jika `from.userId` = saya → "Kamu utang ke {to.name}"; jika `to.userId` = saya → "{from.name} utang ke kamu"; selain itu "{from.name} utang ke {to.name}". Entri yang melibatkan saya diurutkan di atas.
- `allSettled = true`: bagian saldo diganti "Semua patungan beres" + ikon centang hijau, tanpa stabilo.
- Lencana di baris tagihan: status bagian saya (jika saya peserta), atau "Selesai" jika `status = settled`, atau "Kamu pembayar · 2 dari 5 lunas".
- **Label tenggat (v2)**: `DueLabel` di baris keempat, di bawah lencana status, hanya jika `dueStatus ≠ none`. Tidak digabung ke satu baris dengan lencana status agar tidak ada dua pil berwarna berdempetan (dan tetap muat di skala huruf 200%). Tanda margin hanya untuk `due_soon`/`overdue`. Label tetap tampil walau bagian saya sudah lunas atau saya pembayar, karena tagihannya masih `open` dan grup perlu tahu; teksnya sama. Urutan daftar dan filter tidak berubah (PTG-06b).
- Menu ⋯: **Kode undangan** (sheet berisi kode + Salin/Bagikan), **Anggota** (daftar `members` urut bergabung, nama + kampus), **Keluar grup**.
- Keluar grup: jika `canLeave = false` item tetap tampil, saat diketuk muncul sheet "Selesaikan dulu patunganmu" + penjelasan singkat siapa yang masih terlibat. Jika `true`: dialog konfirmasi "Keluar dari Kos Pak Darto?" lalu `leaveGroup`. `409 BALANCE_NOT_SETTLED` (data berubah di tengah jalan) ditampilkan dengan teks yang sama.
- `403 NOT_GROUP_MEMBER`: layar diganti "Kamu bukan anggota grup ini lagi." + [Kembali ke Patungan].
- Kosong tagihan: "Belum ada tagihan. Catat tagihan pertama, misal wifi bulan ini." [+ Tagihan]. Grup dengan 1 anggota: tombol + Tagihan diganti ajakan "Ajak minimal satu teman dulu, tagihan butuh 2 orang." [Bagikan kode].

### P5 · Buat tagihan

```
┌────────────────────────────────┐
│ Batal        Tagihan baru      │
│  Judul                         │
│  Wifi November_______ 14/60    │
│  Total                         │
│  Rp 350.000__________________  │
│  Yang bayar dulu               │
│  Kamu                      ▾   │  ← pilih dari members
│  Jatuh tempo (boleh kosong)    │  ← v2, PTG-06a
│  Tanpa tenggat             ▾   │  ← DatePicker opsional
│  Tenggat tidak bisa diubah     │
│  setelah tagihan dibuat.       │  ← helper, inkMuted
│  Cara bagi                     │
│  ( Rata )( Manual )            │
│                                │
│  Ikut patungan          5 orang│
│  ☑ Raka            Rp70.000    │  ← pratinjau rata (lihat catatan)
│  ☑ Kamu            Rp70.000    │
│  ☑ Nadia           Rp70.000    │
│  ☑ Bima            Rp70.000    │
│  ☑ Sari            Rp70.000    │
│                                │
│  [      Buat tagihan        ]  │
└────────────────────────────────┘

Mode manual:
│  Raka            Rp 100.000___ │
│  Kamu            Rp  70.000___ │
│  …                             │
│  Terbagi Rp330.000 dari        │
│  Rp350.000 · kurang Rp20.000   │  ← statusUnpaid sampai pas
```

- Urutan peserta mengikuti `members` (urut `joinedAt`).
- Mode rata: centang peserta (bawaan semua, minimal 2). Pratinjau nominal per orang **hanya teks bantu berlabel "kira-kira"**; angka resmi datang dari respons `createBill` (arsitektur K11, mobile tidak menghitung ulang). Tampilkan "± Rp70.000 per orang" bukan per baris, supaya tidak terlihat sebagai angka final saat ada sisa Rp1.
- Mode manual: tiap baris input nominal ≥ 0. Baris ringkasan "Terbagi … dari … · kurang/lebih Rp…" diperbarui saat mengetik; tombol Buat aktif hanya jika pas. Server tetap memvalidasi (`SHARES_SUM_MISMATCH` "Jumlah bagian belum sama dengan total, selisih Rp…").
- Error lain: `MIN_PARTICIPANTS` "Minimal 2 orang ikut patungan"; `PARTICIPANT_NOT_MEMBER` "Ada peserta yang sudah keluar grup. Muat ulang daftar anggota."
- **v5 (PRB-02):** judul harus satu baris tanpa karakter tersembunyi; error di bawah kolom Judul (bagian 14.2), `400 details.title` dari server tampil di tempat yang sama.
- **v5 (PRB-03):** bagi rata yang menghasilkan bagian Rp0 (contoh total Rp5 untuk 20 orang) tetap boleh. Form tidak menambah peringatan; di P6 bagian itu langsung tampil Lunas. Mode manual tetap tidak mengirim peserta bernominal 0 (perilaku lama).
- **Jatuh tempo (v2, PTG-06a)**, letaknya setelah "Yang bayar dulu" dan sebelum "Cara bagi" karena masih bagian "tentang tagihan", sedangkan bagian bawah form adalah "tentang orang":

  ```
  Kosong (bawaan)                 Sudah dipilih
  │ Jatuh tempo (boleh kosong) │  │ Jatuh tempo (boleh kosong) │
  │ Tanpa tenggat          ▾   │  │ Jum, 25 Des 2026    ✕  ▾   │  ← ✕ = kosongkan lagi
                                  │ 29 hari lagi dari hari ini │  ← helper (contoh hari ini Kam 26 Nov), tanggal WIB perangkat
  Error (dari server)
  │ Jatuh tempo (boleh kosong) │
  │ Sel, 24 Nov 2026    ✕  ▾   │  ← garis statusUnpaid
  │ ! Jatuh tempo tidak boleh  │
  │   sebelum hari ini         │  ← details.dueDate
  ```

  - Picker tanggal saja (tanpa jam), batas `minimumDate` hari ini WIB dan `maximumDate` hari ini + 366 hari, jadi tanggal di luar rentang tidak bisa dipilih. Tidak ada ketik manual, jadi format salah dan tanggal mustahil (`2026-02-30`) tidak mungkin dari form.
  - Pintasan chip di bawah kolom saat picker dibuka (opsional, mempercepat kasus umum T8/T9): `( Akhir bulan ini )( Tgl 25 )( Tgl 10 bln depan )`, masing-masing hanya muncul jika masih dalam rentang. Chip `radiogroup`, 48 dp.
  - Dikirim sebagai `dueDate: "YYYY-MM-DD"`; kosong = field tidak dikirim (atau `null`).
  - Teks helper "N hari lagi" hanya pratinjau di form sebelum simpan (bukan status). Setelah tersimpan, semua label memakai `dueStatus`/`daysLeft` dari server.
  - `400 VALIDATION_FAILED` dengan `details.dueDate` (mis. form dibuka sebelum tengah malam lalu disimpan setelahnya): pesan dari server di bawah kolom, fokus pindah ke kolom, isi kolom tidak dihapus.
  - Pembaca layar: kolom berlabel "Jatuh tempo, boleh kosong, saat ini tanpa tenggat"; tombol ✕ berlabel "Hapus jatuh tempo".
- Berhasil: ganti ke P6 tagihan baru, toast "Tagihan dibuat".

#### P5 mode salinan (v3, PTG-07b/c)

Dibuka dari tombol **Buat lagi** di P6 (`?dariTagihan=<billId>`). Form, urutan field, validasi, dan tombol simpan **sama persis** dengan P5 biasa; yang bertambah hanya tiga elemen kecil. Idenya seperti **kertas karbon**: lembar baru yang sudah berisi tulisan lembar lama, dengan tanda di atas bahwa ini tembusan.

```
Contoh: dari "Wifi November" (manual, 5 peserta, tenggat 25 Nov 2026),
Bima sudah keluar grup, hari ini Kam 3 Des 2026.
┌────────────────────────────────┐
│ Batal        Tagihan baru      │
│ ╎ ↻ Disalin dari Wifi November │  ← CopyRibbon: garis putus-putus kiri, caption inkMuted
│                                │
│  Judul                         │
│  Wifi Desember_______ 13/60    │
│  Bulan di judul sudah dimajukan│  ← helper, hanya jika judul berubah
│  Total                         │
│  Rp 350.000__________________  │
│  Yang bayar dulu               │
│  Raka                      ▾   │
│  Jatuh tempo (boleh kosong)    │
│  Jum, 25 Des 2026   ✕  ▾       │
│  Tanggal 25 bulan berikutnya,  │
│  22 hari lagi dari hari ini.   │  ← helper saran; diganti helper biasa jika diubah
│  Tenggat tidak bisa diubah     │
│  setelah tagihan dibuat.       │
│  Cara bagi                     │
│  ( Rata )(●Manual )            │
│                                │
│  Ikut patungan          4 orang│
│  ⓘ 1 peserta lama sudah keluar │
│    grup dan tidak diikutkan.   │  ← NoteLine, tepat di atas daftar peserta
│  Raka            Rp 70.000____ │
│  Kamu            Rp 70.000____ │
│  Nadia           Rp 70.000____ │
│  Sari            Rp 70.000____ │
│  Terbagi Rp280.000 dari        │
│  Rp350.000 · kurang Rp70.000   │  ← validasi yang sudah ada (statusUnpaid)
│                                │
│  [      Buat tagihan        ]  │  ← nonaktif sampai pas (aturan P5 biasa)
└────────────────────────────────┘
```

**Isi awal** (dihitung sekali oleh `prefillFromBill`, arsitektur K33; layar tidak menghitung sendiri):

| Field | Isi awal | Catatan tampilan |
|---|---|---|
| Judul | `nextMonthTitle(bill.title)`; **v5:** `nextMonthTitle(safeText(bill.title))` | Helper "Bulan di judul sudah dimajukan" hanya jika hasil ≠ judul lama. Hilang begitu pengguna mengetik di kolom. **v5 (PRB-02):** judul lama yang berisi baris baru/karakter tersembunyi dirapikan dulu, supaya form salinan tidak langsung tertahan error di kolom yang tidak disentuh pengguna. Jika perapian mengubah judul, helper menjadi "Baris baru dan karakter tersembunyi dari judul lama sudah dibuang." (menggantikan helper bulan; cukup satu helper). Jika hasil rapi kosong, kolom dikosongkan dan aturan panjang P5 biasa yang menahan simpan. `CopyRibbon` juga menampilkan judul lama yang sudah dirapikan. |
| Total | `bill.totalAmount` | Tanpa helper. |
| Yang bayar dulu | `prefill.payerId` | Jika pembayar lama keluar dan diganti saya, helper `inkMuted`: "Yang bayar dulu sebelumnya sudah keluar grup, diganti kamu." |
| Jatuh tempo | `suggestNextDueDate(bill.dueDate, today)` | Ada saran → helper "Tanggal {D} bulan berikutnya, {n} hari lagi dari hari ini." Jika D dipotong ke akhir bulan (31 → 28): "Tanggal terakhir {bulan}, karena {bulan} tidak punya tanggal {D}." (lihat 9.5) Tagihan lama tanpa tenggat → "Tanpa tenggat" (seperti P5 biasa). Setelah diubah/dikosongkan, helper kembali ke helper P5 biasa. |
| Cara bagi | `bill.splitMethod` | Segmen langsung pada pilihan lama. |
| Ikut patungan | `prefill.participantIds` (anggota aktif, urut `joinedAt`) | Rata: anggota aktif yang bukan peserta lama tampil tidak dicentang. Manual: nominal dari `manualAmounts`; anggota aktif lain tampil kosong. |

**Elemen baru:**

1. **`CopyRibbon`**, baris pertama di bawah header: ikon ↻ + "Disalin dari {judul lama}" (`caption`, `inkMuted`), garis tepi kiri putus-putus 2 dp `line` (beda dengan tanda margin yang padat, supaya tidak dibaca sebagai "mendesak"). Tidak bisa diketuk. Judul lama dipotong satu baris dengan elipsis; `accessibilityLabel` memuat judul utuh.
2. **`NoteLine` peserta keluar**, hanya jika `droppedParticipants > 0`, tepat di atas daftar peserta (dekat dengan hal yang dijelaskannya): ikon ⓘ + "{N} peserta lama sudah keluar grup dan tidak diikutkan." `label`, `inkMuted`, tanpa latar. **Bukan warna peringatan**, karena bukan kesalahan pengguna; kalau ada akibat (selisih manual, peserta < 2), validasi P5 yang sudah ada yang memakai `statusUnpaid`.
3. **Teks bantu saran** di Judul, Yang bayar dulu, dan Jatuh tempo (tabel di atas). Tujuannya pengguna tahu bagian mana yang diubah aplikasi, bukan hanya disalin.

**State:**

| State | Tampilan |
|---|---|
| Memuat (`getBill` atau `getGroup` belum selesai) | `CopyRibbon` dengan kerangka judul + kerangka seluruh form (balok tiap field, 4 baris peserta). Tombol "Buat tagihan" tidak dirender. Pembaca layar: "Memuat tagihan yang disalin". Biasanya instan karena `getBill` sudah ada di cache dari P6. |
| Gagal salin: `403 NOT_GROUP_MEMBER`, `404 NOT_FOUND`, atau `Bill.groupId` ≠ grup di rute (K34) | Form **tidak dirender sama sekali** (tidak ada keadaan setengah terisi). Isi layar: judul `heading` "Tagihan tidak bisa disalin", kalimat `body` "Tagihan ini sudah dihapus atau kamu bukan anggota grupnya lagi.", tombol primary [Kembali]. Header tetap "Batal · Tagihan baru". |
| Error jaringan | `ErrorPanel` standar (bagian 5) + Coba lagi, memuat ulang kedua query. |
| Sisa peserta < 2 | Form tampil normal; daftar peserta berisi yang tersisa; aturan P5 "Minimal 2 orang ikut patungan" yang menahan tombol. NoteLine tetap tampil sebagai penjelas. |
| Refetch latar belakang | Isian tidak berubah (K33). Jika saat simpan ada peserta yang ternyata sudah keluar, error `PARTICIPANT_NOT_MEMBER` yang sudah ada. |
| Menyimpan / berhasil / error server | Sama dengan P5 biasa ("Menyimpan…", ganti ke P6 baru + toast "Tagihan dibuat", pesan 9.2). |

- Batal: kembali ke P6 lama, tanpa dialog. Isian salinan tidak disimpan di mana pun.
- Fokus awal: pembaca layar mendarat di `CopyRibbon` dulu (diumumkan "Disalin dari Wifi November. Cek isinya lalu buat tagihan."), bukan langsung ke kolom judul, dan keyboard **tidak** terbuka otomatis, karena kasus umumnya cukup cek lalu simpan.

### P6 · Detail tagihan

```
┌────────────────────────────────┐
│ ‹ Kos Pak Darto   Wifi November│
│                                │
│  Rp350.000 · bagi rata         │
│  Dibayar Raka · dibuat Raka    │
│  2 dari 5 lunas    [Belum selesai] │
│┃ Jatuh tempo Rab, 25 Nov 2026  │  ← v2: baris tenggat, tanda margin
│┃ [! Lewat tempo 1 hari]        │  ← DueLabel (contoh hari ini 26 Nov)
│  ────────────────────────────  │
│  Raka (pembayar)  Rp70.000     │
│  ✓ Lunas                       │
│  Kamu             Rp70.000     │
│  ○ Belum bayar  [Telat]        │  ← v2: lencana Telat (overdue & ≠ lunas)
│  [   Aku sudah transfer     ]  │  ← hanya di baris saya
│  Nadia            Rp70.000     │
│  ◷ Nunggu konfirmasi  [Telat]  │
│  Bima             Rp70.000     │
│  ✓ Lunas                       │  ← lunas: tanpa Telat
│  Sari             Rp70.000     │
│  ○ Belum bayar  [Telat]        │
│                                │
│  [ ↻ Buat lagi              ]  │  ← v3: secondary, hanya pembuat/pembayar
│  Salin ke tagihan baru. Yang   │
│  ini tidak berubah.            │  ← helper label, inkMuted
│                                │
│  Hapus tagihan                 │  ← hanya jika canDelete
└────────────────────────────────┘

Dilihat oleh pembayar (Raka), baris Nadia:
│  Nadia            Rp70.000     │
│  ◷ Nunggu konfirmasi           │
│  [ Terima ]  [ Belum masuk ]   │  ← confirmShare / rejectShare
Baris Sari (belum bayar):
│  Sari             Rp70.000     │
│  ○ Belum bayar    Tandai lunas │  ← confirmShare langsung (tunai)
```

| `ShareStatus` | Teks lencana | Ikon | Warna |
|---|---|---|---|
| `belum_bayar` | Belum bayar | ○ lingkaran kosong | `statusUnpaid` di atas `statusUnpaidSoft` |
| `menunggu_konfirmasi` | Nunggu konfirmasi | ◷ jam | `statusPending` di atas `statusPendingSoft` |
| `lunas` | Lunas | ✓ centang | `statusPaid` di atas `statusPaidSoft` |
| Tagihan `settled` | Selesai | ✓ | `statusPaid` |
| Tagihan `open` | Belum selesai | | `inkMuted` garis tepi |

Aksi per peran (tombol hanya muncul jika boleh; aturan tetap diputuskan backend):

| Saya adalah | Status bagian | Aksi |
|---|---|---|
| Pemilik bagian (bukan pembayar) | `belum_bayar` | **Aku sudah transfer** (`markSharePaid`) |
| Pemilik bagian | `menunggu_konfirmasi` | Teks "Menunggu Raka mengecek" |
| Pembayar | `menunggu_konfirmasi` | **Terima** (`confirmShare`), **Belum masuk** (`rejectShare`) |
| Pembayar | `belum_bayar` | **Tandai lunas** (`confirmShare`, untuk tunai), dengan dialog "Tandai bagian Sari Rp70.000 lunas? Pakai ini kalau dibayar tunai." |
| Lainnya | apa pun | Tanpa aksi |

- Setiap aksi: tombol jadi "Menyimpan…", lalu baris diperbarui dari respons `Bill`. Saat bagian terakhir lunas, lencana tagihan berubah "Selesai" dengan animasi centang 220 ms (satu-satunya animasi di layar ini).
- Error: `409 INVALID_SHARE_TRANSITION` "Status bagian ini sudah berubah. Data dimuat ulang." lalu refetch; `403 NOT_SHARE_OWNER` / `NOT_BILL_PAYER` "Hanya {nama} yang bisa melakukan ini."
- Hapus: hanya tampil jika `canDelete`. Dialog "Hapus tagihan Wifi November? Semua bagian ikut terhapus." `409 BILL_HAS_PAYMENTS` "Tagihan tidak bisa dihapus karena sudah ada yang lunas."
- Memuat: kerangka header + 5 baris. 404: "Tagihan ini sudah dihapus." + [Kembali].
- **Tenggat (v2, PTG-06b)**:

  | Kondisi | Kepala tagihan | Baris peserta |
  |---|---|---|
  | `dueDate = null` | Tidak ada baris tenggat (seperti v1) | Tanpa Telat |
  | `dueStatus = none`, `dueDate` ada (tagihan `settled`) | "Jatuh tempo 25 Nov 2026" teks `inkMuted` tanpa lencana dan tanpa tanda margin, sebagai catatan riwayat | Tanpa Telat |
  | `upcoming` | "Jatuh tempo Rab, 25 Nov 2026" + `DueLabel` netral | Tanpa Telat |
  | `due_soon` | Sama + `DueLabel` kunyit + tanda margin | Tanpa Telat |
  | `overdue` | Sama + `DueLabel` bata + tanda margin | Lencana **Telat** (bata, ikon !) di samping status, untuk tiap bagian `status ≠ lunas` |

  - Lencana Telat memakai `caption`, pil `r-pill`, `statusUnpaid` di atas `statusUnpaidSoft`. Untuk bagian `menunggu_konfirmasi` tetap tampil (sesuai kontrak `Bill.daysLeft`), karena uangnya belum dikonfirmasi masuk.
  - Saat bagian terakhir lunas, respons `Bill` membawa `dueStatus = none`: baris tenggat berubah ke catatan riwayat dan semua lencana Telat hilang bersamaan dengan animasi centang "Selesai" yang sudah ada (tanpa animasi tambahan).
  - Tidak ada tombol ubah tenggat (di luar lingkup). Jika pembuat salah tanggal, aturan hapus tagihan yang lama berlaku.
  - Pembaca layar: baris tenggat dibaca "Jatuh tempo Rabu 25 November 2026, lewat tempo 1 hari"; baris peserta "Sari, 70 ribu rupiah, belum bayar, telat".
- **Buat lagi (v3, PTG-07a)**:

  ```
  Tagihan settled, dilihat Raka (pembuat & pembayar)   Dilihat Nadia (peserta biasa)
  │  Bima             Rp70.000     │                   │  Bima             Rp70.000     │
  │  ✓ Lunas                       │                   │  ✓ Lunas                       │
  │                                │                   │                                │
  │  [ ↻ Buat lagi              ]  │                   │                                │  ← tidak ada tombol
  │  Salin ke tagihan baru. Yang   │                   └────────────────────────────────┘
  │  ini tidak berubah.            │
  │  Hapus tagihan                 │  ← jika canDelete
  ```

  - Tampil jika `canRepeatBill(bill, myId)` (saya `createdBy` **atau** `payer`), untuk `open` maupun `settled`, dan walau sebagian peserta lama sudah keluar (penyaringan terjadi di form).
  - Letak: setelah peserta terakhir, jarak `xl 24` dari daftar, sebelum "Hapus tagihan". Sengaja di bawah, bukan di header: tombol aksi bagian (Aku sudah transfer, Terima) tetap jadi hal pertama yang terlihat, dan tagihan yang paling sering disalin (bulan lalu, sudah `settled`) tidak punya aksi lain, jadi tombol ini tetap mudah ditemukan.
  - Gaya `Button secondary` lebar penuh, tinggi 48 dp, ikon ↻ di kiri label. Bukan primary, supaya tidak bersaing dengan tombol bayar/konfirmasi (catatan Rina 13.6). Helper satu baris di bawahnya menjawab kekhawatiran "nanti tagihan lamaku ikut berubah?".
  - Ketuk: `router.push` ke P5 mode salinan (arsitektur K29). Tidak ada state loading di tombol, karena tidak memanggil API.
  - `accessibilityLabel` "Buat lagi tagihan Wifi November", `accessibilityHint` "Membuka form tagihan baru yang sudah terisi. Tagihan ini tidak berubah."
  - Saat layar P6 masih kerangka atau error, tombol tidak tampil.
- **Ingatkan (v4, PTG-08a/b)**:

  ```
  Dilihat Raka (pembayar), tagihan open, 22 Des 2026
  ┌────────────────────────────────┐
  │ ‹ Kos Melati      Wifi Desember│
  │                                │
  │  Rp133.333                     │
  │  bagi rata · Dibayar Raka ·    │
  │  dibuat Raka                   │
  │  1 dari 4 lunas  [Belum selesai] │
  │┃ Jatuh tempo Jum, 25 Des 2026  │
  │┃ [◔ Jatuh tempo 3 hari lagi]   │
  │  ────────────────────────────  │
  │  2 orang belum bayar           │  ← v4: label, inkMuted (dari remindableShares)
  │  [ ↗ Ingatkan yang belum bayar ] │  ← 08a: secondary, lebar penuh, 48 dp
  │                                │  ← jarak lg 16 ke peserta pertama
  │  Nadia            Rp33.334     │
  │  ○ Belum bayar                 │
  │  [ ↗ Ingatkan ]   Tandai lunas │  ← 08b: secondary compact + aksi lama (text)
  │  Kamu (pembayar)  Rp33.333     │
  │  ✓ Lunas                       │  ← baris pembayar: tidak pernah ada Ingatkan
  │  Budi             Rp33.333     │
  │  ○ Belum bayar                 │
  │  [ ↗ Ingatkan ]   Tandai lunas │
  │  Sari             Rp33.333     │
  │  ◷ Nunggu konfirmasi           │
  │  [ Terima ]  [ Belum masuk ]   │  ← menunggu_konfirmasi: tanpa Ingatkan
  │                                │
  │  [ ↻ Buat lagi              ]  │  ← v3, tidak berubah
  │  Salin ke tagihan baru. Yang   │
  │  ini tidak berubah.            │
  └────────────────────────────────┘

  Menu bagikan bawaan HP (layar sistem, bukan KosKita)
  ┌────────────────────────────────┐
  │  Halo! Pengingat patungan      │
  │  "Wifi Desember" di grup Kos   │
  │  Melati:                       │
  │  - Nadia: Rp33.334             │
  │  - Budi: Rp33.333              │
  │  Jatuh tempo 25 Des 2026 (3 hari lagi). │
  │  Transfer ke Raka ya, lalu ketuk │
  │  "Aku sudah transfer" di KosKita. │
  │  Makasih!                      │
  │  ──────────────────────────    │
  │  (WhatsApp) (LINE) (Salin) …   │
  └────────────────────────────────┘
  ```

  **Kapan tampil** (semuanya dari fungsi domain, layar tidak menghitung sendiri):

  | Elemen | Tampil jika | Kalau tidak |
  |---|---|---|
  | Baris "N orang belum bayar" + tombol 08a | `canRemindBill(bill, myId)` | Baris dan tombol tidak ada, tanpa ruang kosong; daftar peserta langsung setelah garis pemisah (seperti v3) |
  | Tombol 08b di satu baris | `canRemindShare(bill, share, myId)` | Baris tampil seperti v3 |
  | Keduanya | Data P6 sudah termuat (bukan kerangka, bukan error 404/jaringan) | Tidak tampil |

  Contoh siapa melihat apa:

  | Saya | Tagihan | Yang terlihat |
  |---|---|---|
  | Raka (pembayar) | open, Nadia & Budi `belum_bayar` | Tombol 08a + tombol 08b di baris Nadia dan Budi |
  | Raka (pembayar) | open, semua non-pembayar `menunggu_konfirmasi`/`lunas` | Tidak ada tombol Ingatkan; Terima/Belum masuk tetap |
  | Raka (pembayar) | settled | Tidak ada tombol Ingatkan; Buat lagi tetap |
  | Nadia (peserta) | apa pun | Tidak ada tombol Ingatkan (dia melihat "Aku sudah transfer" di barisnya) |
  | Pembuat yang bukan pembayar (tagihan lain, misal dibuat Bima, dibayar Raka) | open | Bima tidak melihat tombol Ingatkan; Buat lagi tetap (pembuat) |

  **Letak dan gaya:**
  - Tombol 08a ada **di atas daftar peserta, di bawah garis pemisah**, didahului label pendek "N orang belum bayar" (`label`, `inkMuted`). Alasannya: tombol ini bertindak atas daftar di bawahnya, jadi letaknya seperti judul kolom; pembayar yang membuka tagihan open biasanya memang mau tahu siapa yang belum bayar lalu menagih. Tombol berada di luar baris peserta, jadi tidak bercampur dengan Terima/Belum masuk.
  - `Button secondary` (garis `line`, teks `primary`), lebar penuh, tinggi 48 dp, ikon ↗ di kiri label. ↗ dipilih karena artinya "keluar ke aplikasi lain", beda dari ↻ Buat lagi. **Bukan primary**: tombol primary di P6 tetap milik aksi bagian (Aku sudah transfer, Terima).
  - Tombol 08b: `Button secondary size="compact"`, label "Ingatkan" + ikon ↗, lebar mengikuti isi, tinggi 48 dp, padding horizontal `md 12`. Ditaruh di baris aksi yang sudah ada (`actions`), **sebelum** "Tandai lunas" (varian text). Jarak antar tombol `sm 8`, jadi dua target sentuh tidak menempel.
  - Tidak ada stabilo, tanda margin, atau warna baru. Aturan satu sapuan stabilo per layar tetap: P6 tidak memakai stabilo.
  - Skala huruf 200%: label 08a membungkus ke dua baris (tombol tumbuh tinggi, tidak terpotong); di baris peserta, "Tandai lunas" turun ke bawah "Ingatkan" lewat `flexWrap` yang sudah ada.

  **State tombol:**

  | State | Tampilan |
  |---|---|
  | Normal | Seperti di atas |
  | Menu bagikan sedang terbuka | Tombol yang diketuk `disabled` sampai `Share.share` selesai (mencegah dua menu bertumpuk karena ketuk ganda). Tanpa teks kerja dan tanpa spinner, karena tidak ada yang dimuat |
  | Nama grup belum termuat / `getGroup` gagal | Tombol tetap aktif seperti biasa, tanpa indikator; pesan dibuat tanpa " di grup …" (arsitektur K41) |
  | Ditutup tanpa memilih (`dismissedAction`) | Tidak ada apa-apa |
  | Gagal dibuka (`Share.share` melempar error) | Toast "Menu bagikan tidak bisa dibuka" (pola toast bagian 5, live region) |
  | ~~Mutasi bagian sedang berjalan di baris itu~~ (v4, diganti v5) | ~~Hanya tombol Ingatkan di baris itu yang `disabled`~~ |
  | **v5 (PRB-04):** perubahan status bagian **mana pun** sedang berjalan (Terima, Tandai lunas, Belum masuk; `change.isPending`) | Tombol 08a **dan semua** tombol 08b `disabled`, gaya nonaktif `Button` (bagian 7). Label "N orang belum bayar" tetap tampil dengan angka lama. Tanpa teks kerja, spinner, atau pesan baru; tombol yang diketuk (misal "Tandai lunas") tetap satu-satunya yang menampilkan "Menyimpan…" |
  | v5: perubahan selesai, berhasil | Data dimuat ulang oleh invalidasi yang sudah ada; tombol aktif lagi dengan daftar baru (orang yang baru dilunasi hilang dari label, tombol, dan pesan). Jika tidak ada lagi yang `belum_bayar`, baris label + 08a hilang (aturan v4) |
  | v5: perubahan selesai, gagal | Tombol aktif lagi dengan daftar lama; pesan error bagian 9.2 seperti biasa (misal `INVALID_SHARE_TRANSITION` lalu refetch) |
  | Setelah kembali dari aplikasi tujuan | Tidak ada toast, tidak ada perubahan; data diperbarui oleh `refetchOnFocus` seperti biasa |

  **Pembaca layar:**
  - 08a: `accessibilityLabel` "Ingatkan yang belum bayar, 2 orang", `accessibilityHint` "Membuka menu bagikan HP berisi pesan tagih. Tidak ada yang terkirim otomatis." Label "2 orang belum bayar" di atasnya `importantForAccessibility="no"` karena sudah tercakup di label tombol.
  - 08b: `accessibilityLabel` "Ingatkan Nadia, bagian 33 ribu 334 rupiah" (nominal dari `rupiahSpeech` yang sudah ada), `accessibilityHint` "Membuka menu bagikan HP berisi pesan untuk Nadia."
  - Urutan fokus: kepala tagihan → baris tenggat → tombol 08a → tiap peserta (info lalu tombolnya) → Buat lagi → Hapus.
  - v5: tombol nonaktif tetap bisa difokus dan dibacakan "nonaktif"/"dimmed" dari `accessibilityState.disabled` (tidak dihapus dari urutan fokus, supaya posisi fokus tidak melompat saat perubahan berjalan).

- **Bagian Rp0 (v5, PRB-03)**:

  ```
  Contoh uji 2 PRB-03 (manual Rp30.000, dibuat lewat API atau data lama;
  form manual aplikasi sendiri tidak mengirim peserta Rp0). Dilihat Raka:
  │  ────────────────────────────  │
  │  1 orang belum bayar           │
  │  [ ↗ Ingatkan yang belum bayar ] │
  │                                │
  │  Kamu (pembayar)  Rp10.000     │
  │  ✓ Lunas                       │
  │  Nadia            Rp20.000     │
  │  ○ Belum bayar                 │
  │  [ ↗ Ingatkan ]   Tandai lunas │
  │  Budi             Rp0          │
  │  ✓ Lunas                       │  ← Rp0: lunas dari server, tanpa aksi apa pun
  ```

  - Baris Rp0 tampil seperti bagian lunas biasa: nominal "Rp0", lencana ✓ Lunas, **tanpa** Ingatkan, Tandai lunas, atau Aku sudah transfer. Tidak ada teks tambahan seperti "Tidak ikut bayar": statusnya sudah dari server dan kata "Lunas" sudah benar artinya (tidak ada utang).
  - Baris tetap ditampilkan (tidak disembunyikan), supaya daftar peserta sama dengan yang dicentang saat membuat tagihan dan "N dari M lunas" tetap cocok dengan jumlah baris.
  - Tagihan yang semua bagian non-pembayarnya Rp0 langsung tampil **Selesai** (tanpa tombol Ingatkan, Buat lagi tetap). Tombol Hapus tetap tampil selama `canDelete` dari server `true` (aturan hapus PRB-03 di backend; layar tidak menghitung sendiri).
  - Data lama yang belum dimigrasi (Rp0 masih `belum_bayar`): baris tetap tampil dengan status dari server, tetapi tombol Ingatkan **tidak** muncul dan nama itu tidak masuk pesan karena `remindableShares` menyaring `amount > 0` (arsitektur K54).

### K1 · Kuliah (Jadwal / Tugas)

Satu tab dengan dua segmen di atas. Segmen terakhir dipakai diingat selama aplikasi terbuka.

```
Segmen Jadwal
┌────────────────────────────────┐
│  Kuliah                        │
│  ( Jadwal )( Tugas )           │
│                                │
│  Sen Sel Rab Kam Jum Sab Min   │  ← chip hari, hari ini terpilih
│       ▔▔▔                      │
│  08:00  Statistika             │
│  09:40  R.204                  │
│  ────────────────────────────  │
│  10:00  Ekonomi Mikro          │
│  11:40  R.105                  │
│  ⚠ Bentrok dengan Statistika   │  ← conflictsWith, statusPending
│  ────────────────────────────  │
│                   [ + Jadwal ] │
└────────────────────────────────┘

Segmen Tugas
┌────────────────────────────────┐
│  Kuliah                        │
│  ( Jadwal )( Tugas )           │
│  ( Belum )( Selesai )          │  ← status filter
│                                │
│  ☐ Laporan praktikum           │
│    Kimia Dasar · 22 Nov 23:59  │
│    [Terlambat]                 │  ← overdue
│  ☐ Kuis Statistika             │
│    Statistika · 25 Nov 08:00   │
│    [Besok]                     │  ← due_soon + tanggal WIB besok
│  ☐ Esai Pancasila              │
│    28 Nov 21:00                │
│                    [ + Tugas ] │
└────────────────────────────────┘
```

- Jadwal: `listSchedules` sekali (seminggu penuh), disaring per hari di layar. Hari memakai `DayOfWeek` 1–7 = Sen–Min. Baris: jam mulai dan selesai bertumpuk di kiri (tabular), nama dan ruang di kanan. Ketuk baris membuka K2 mode ubah.
- Peringatan bentrok: jika `conflictsWith` tidak kosong, "Bentrok dengan {courseName}" (beberapa dipisah koma). Warna kunyit, bukan merah, karena boleh disimpan.
- Tugas: `listTasks?status=belum|selesai` berhalaman. Kotak centang 48 dp di kiri, ketuk sekali = `updateTask { status: 'selesai' }` dengan pembaruan optimistis (baris memudar dan keluar 220 ms; jika gagal, kembali + toast "Gagal menandai tugas, coba lagi"). Di segmen Selesai, ketuk centang = kembalikan ke `belum`.
- Lencana deadline: `overdue` → "Terlambat" merah; `due_soon` → "Hari ini" atau "Besok" (dipilih dari tanggal WIB `deadline` dibanding `HomeSummary.date`/tanggal WIB perangkat); `null` → hanya tanggal-jam.
- Kosong: Jadwal hari itu "Tidak ada kelas di hari Sabtu." Jadwal seminggu kosong "Masukkan jadwal kuliahmu sekali, nanti kelas hari ini muncul di Beranda." [+ Jadwal]. Tugas belum "Tidak ada tugas yang menunggu. Mantap." Tugas selesai "Tugas yang kamu centang muncul di sini."
- **v6 (KLH-04):** saringan Semua/Ujian di bawah Belum/Selesai, lencana "Ujian", teks netral untuk ujian yang sudah lewat, keadaan kosong saringan, dan Fab "+ Ujian". Wireframe dan aturannya di 15.2.

### K2 · Form jadwal

```
┌────────────────────────────────┐
│ Batal        Jadwal baru       │
│  Mata kuliah                   │
│  Statistika__________ 10/60    │
│  Hari                          │
│  (Sen)(Sel)(Rab)(Kam)(Jum)(Sab)(Min) │
│  Mulai          Selesai        │
│  08:00 ▾        09:40 ▾        │  ← time picker 24 jam
│  Ruang (boleh kosong)          │
│  R.204_______________ 5/30     │
│  [      Simpan jadwal       ]  │
│  Hapus jadwal                  │  ← mode ubah
└────────────────────────────────┘
```

- Validasi: nama 2–60; jam selesai harus setelah mulai ("Jam selesai harus setelah jam mulai", juga untuk 422 `TIME_RANGE_INVALID`).
- Setelah simpan: jika respons `conflictsWith` tidak kosong, toast "Jadwal disimpan. Bentrok dengan Statistika." (tetap tersimpan).
- Hapus: dialog "Hapus jadwal Statistika? Tugas yang tertaut tetap ada, hanya tidak lagi punya mata kuliah."

### K3 · Form tugas

```
┌────────────────────────────────┐
│ Batal         Tugas baru       │
│  Judul                         │
│  Kuis Statistika_____ 16/80    │
│  Mata kuliah (boleh kosong)    │
│  Statistika                ▾   │  ← dari listSchedules, unik per nama
│  Deadline                      │
│  Rab, 25 Nov ▾    08:00 ▾      │
│  Catatan (boleh kosong)        │
│  Bab 3–4_____________ 7/300    │
│  [       Simpan tugas       ]  │
│  Hapus tugas                   │  ← mode ubah
└────────────────────────────────┘
```

- Validasi: judul 3–80, catatan ≤ 300. Deadline lampau boleh; muncul teks bantu kunyit "Deadline sudah lewat, tugas akan berlabel Terlambat."
- Picker mata kuliah: opsi "Tanpa mata kuliah" paling atas (kirim `scheduleId: null`). Satu mata kuliah bisa punya beberapa jadwal; tampilkan "Statistika · Sen 08:00" supaya jelas jadwal mana yang ditautkan.
- `422 SCHEDULE_NOT_FOUND`: "Jadwal yang dipilih sudah dihapus. Pilih lagi." dan daftar dimuat ulang.
- Deadline dikirim sebagai UTC (`Z`) dari pilihan tanggal-jam WIB.
- **v6 (KLH-04a):** pilihan jenis Tugas/Ujian di atas form, label dan teks ikut jenis. Wireframe dan aturannya di 15.4.

## 7. Komponen

Komponen dasar di `apps/mobile/src/shared/ui/`. Semua menerima `testID` untuk tes.

| Komponen | Isi / varian | Dipakai di |
|---|---|---|
| `Screen` | Latar `bg`, tepi 20, `SafeAreaView`, `RefreshControl` opsional | Semua |
| `ScreenHeader` | Judul `title`, aksi kiri (Kembali/Batal) dan kanan | Semua |
| `HighlightAmount` | Angka `amountXL` + sapuan stabilo; prop `animateFrom` | B1, D1, D3, D4, P4 |
| `Amount` | Format `Rp1.500.000` dengan tanda opsional `+`/`−`, tabular; varian ukuran `L`/`body` | Banyak |
| `Button` | `primary`, `secondary` (garis `line`), `text`, `danger-text`; state `loading` dengan teks kerja. v5: **gaya nonaktif** (`disabled` atau `loading`) untuk semua varian = seluruh tombol `opacity 0.55`, tanpa warna abu baru, tanpa umpan balik tekan, `accessibilityState={{ disabled: true }}`; tinggi dan lebar tidak berubah (tidak ada lompatan tata letak). Sudah sama dengan `shared/ui/Button.tsx` (`styles.inactive`). v3: prop `icon` opsional di kiri label (dipakai ↻ Buat lagi), `accessibilityHint`. v4: prop `size` `full` (bawaan) / `compact` (lebar mengikuti isi, padding horizontal 12, tinggi tetap 48 dp; dipakai ↗ Ingatkan per baris) | Semua |
| `CopyRibbon` (v3) | Ikon ↻ + "Disalin dari {judul}", `caption` `inkMuted`, garis kiri putus-putus 2 dp `line`; varian `loading` (kerangka judul). Tidak bisa diketuk | P5 salinan |
| `NoteLine` (v3) | Ikon ⓘ + satu kalimat `label` `inkMuted`, tanpa latar; untuk keterangan netral yang bukan error | P5 salinan |
| `Fab` | Tombol mengambang berlabel teks ("+ Pengeluaran"), bukan ikon saja | B1, D1, P4, K1 |
| `TextField` | Label di atas, helper/penghitung karakter, error di bawah | Form |
| `AmountField` | Prefiks "Rp", pemisah ribuan saat ketik, nilai integer | D2, D3, P5 |
| `Segmented` | 2–3 pilihan, `accessibilityRole="tablist"` | D2, P4, K1 |
| `ChipGroup` | Pilihan tunggal (kategori, hari), `radiogroup` | D2, K1, K2 |
| `DayPicker`, `TimePicker`, `DatePicker` | Membungkus picker bawaan Expo; batas min/maks tanggal. v2: prop `optional` (nilai `null` = "Tanpa tenggat", tombol ✕ kosongkan) dan `shortcuts` (chip tanggal cepat) | D2, K2, K3, P5 |
| `StatusBadge` | `belum_bayar`, `menunggu_konfirmasi`, `lunas`, `settled`, `open`, `overdue`, `due_soon`, v2: `late` ("Telat") | P4, P6, B1, K1 |
| `DueLabel` (v2) | Props `dueStatus`, `daysLeft`, `dueDate`. Merender teks 9.4, warna/ikon tabel 2.1, `null` jika `none`. Satu-satunya tempat teks tenggat dibuat. | B1, P4, P6 |
| `MarginMark` (v2) | Garis tegak 3 dp di tepi kiri baris; varian `pending`/`unpaid`; `importantForAccessibility="no"` | B1, P4, P6 |
| `DueShareRow` (v2) | `ListRow` + `DueLabel` + `MarginMark` untuk satu `DueShare`; seluruh baris satu target sentuh ke P6 | B1 |
| `ListRow` | Judul, subjudul, nilai kanan, lencana; area sentuh penuh | Daftar |
| `SectionDivider` | Garis `lineSoft` + judul `heading` | B1, D1, P4 |
| `ProgressBar` | Bilah anggaran / kategori; varian `over` | D1, D4 |
| `InviteCode` | Kode 6 huruf berjarak, salin & bagikan | P2, P4 |
| `CodeInput` | 6 kotak, huruf besar otomatis | P3 |
| `TaskCheckbox` | 48 dp, animasi centang, optimistis | K1 |
| `KindBadge` (v6) | Lencana jenis item Kuliah. Hanya untuk `kind = ujian`: ikon ⬬ (bulatan LJK diarsir) + "Ujian", `caption`, teks `exam`, latar `examSoft`, `r-pill`, tanpa garis tepi. `null` untuk `tugas`. `importantForAccessibility="no"` (jenis dibacakan lewat label baris) | B1, K1 |
| `TaskDeadlineBadge` (v6) | Yang sudah ada di `presentation/study/task-badge.tsx`; ditambah: jika `isPastExam` benar, render teks netral "Sudah lewat, centang kalau sudah ikut" (`label`, `inkMuted`, tanpa latar, tanpa ikon) | K1 |
| `BudgetReusePrompt` (v7) | Di `presentation/wallet/` (arsitektur K82). Kalimat dua baris + `Button` primary "Pakai Rp… lagi" (`loading` → "Menyimpan…") + `Button` secondary "Atur sendiri", jarak 8, keduanya lebar penuh 48 dp. Selama menyimpan, "Atur sendiri" ikut nonaktif. Error di bawah tombol memakai `InfoBar` tone `unpaid`. Lihat 16.3 | B1, D1 |
| `LastMonthRecap` (v7) | Satu kalimat kilas bulan lalu dengan garis kiri putus-putus 2 dp `line` (bahasa visual "dibawa dari sebelumnya", sama dengan `CopyRibbon`). Nada `under`: teks `inkMuted`, angka `ink`. Nada `over`: ikon ! + bagian "(lebih Rp…)" `statusUnpaid` tebal. Tidak bisa diketuk. `null` kalau data bulan lalu tidak ada/gagal. Lihat 16.2 | D3 |
| `EmptyState` | Kalimat + satu tombol | Semua daftar |
| `ErrorPanel` | Pesan + Coba lagi; varian bilah tipis | Semua |
| `Skeleton` | Balok dan baris, menghormati reduce motion | Semua |
| `Toast` | Bawah, 3 detik, live region | Semua mutasi |
| `ConfirmDialog` | Judul, kalimat akibat, tombol batal + aksi | Hapus, keluar |
| `Avatar` | Inisial 2 huruf dari nama, warna latar dari daftar tetap | A3, B1, P4 |

## 8. Aksesibilitas (WCAG 2.2 AA)

1. **Kontras**: semua pasangan token di 2.1 ≥ 4,5:1 untuk teks dan ≥ 3:1 untuk garis input; `lineSoft` hanya untuk pemisah yang tidak membawa informasi.
2. **Bukan hanya warna**: status selalu teks + ikon (2.1). Nominal masuk/keluar memakai tanda `+`/`−`.
3. **Target sentuh** ≥ 48 dp (melebihi 24 px minimum WCAG 2.5.8).
4. **Ukuran huruf sistem**: semua teks pakai `allowFontScaling`; tata letak diuji di skala 200%. Baris nominal boleh membungkus ke bawah, angka stabilo turun ukuran maksimum 2 tingkat (`maxFontSizeMultiplier` 1,6 untuk `amountXL`).
5. **Pembaca layar**: nominal dibacakan "Rp30.000" sebagai "30 ribu rupiah" lewat `accessibilityLabel`; lencana deadline digabung ke label baris ("Kuis Statistika, deadline besok jam 8 pagi, belum selesai"); tombol ikon selalu punya label; header layar `accessibilityRole="header"`.
6. **Urutan fokus** mengikuti urutan visual; setelah submit gagal, fokus ke field error pertama; toast dan perubahan status diumumkan (`accessibilityLiveRegion`/`announceForAccessibility`).
7. **Gerak**: semua animasi dimatikan saat reduce motion; tidak ada yang berkedip.
8. **Form**: label selalu terlihat (bukan placeholder saja); jenis keyboard dan `autoComplete` sesuai field; error menjelaskan cara memperbaiki.
9. **Waktu**: tidak ada batas waktu di layar mana pun; toast tidak membawa aksi penting.
10. **Mode gelap** mengikuti sistem dengan token terpisah yang juga lolos kontras.
11. **Tenggat (v2)**: status tenggat selalu berupa kata + ikon bentuk berbeda (▭ / ◔ / !), tanda margin hanya penegas (`importantForAccessibility="no"`). Label tenggat digabung ke `accessibilityLabel` baris, bukan elemen fokus terpisah. Picker tanggal opsional bisa dikosongkan lewat tombol berlabel, tidak hanya gestur.
12. **Buat lagi (v3)**: tombol punya label berisi judul tagihan dan hint akibatnya. Di form salinan, fokus pembaca layar mulai di `CopyRibbon`, keyboard tidak terbuka otomatis, dan setiap isian yang diubah aplikasi (judul, pembayar, tenggat) punya teks bantu yang terlihat dan ikut dibacakan sebagai bagian label field (WCAG 3.3.2), jadi perubahan tidak terjadi diam-diam. Catatan peserta keluar berupa teks biasa, bukan warna saja.
13. **Ingatkan (v4)**: tombol 08a menyebut jumlah orang di labelnya, tombol 08b menyebut nama dan nominal, jadi tombol "Ingatkan" yang berulang di beberapa baris tetap bisa dibedakan saat dibaca berurutan (WCAG 2.4.6, 2.5.3: label yang terlihat "Ingatkan" ada di awal label aksesibel). Hint menjelaskan bahwa aplikasi lain akan terbuka dan tidak ada yang terkirim otomatis (WCAG 3.2.2, tidak ada perubahan konteks tanpa diberi tahu). Target sentuh 48 dp, jarak ke tombol sebelahnya 8 dp.
14. **Pesan tagih aman (v5)**: (a) Error PRB-02 memakai pola error validasi bagian 5: teks di bawah kolom dengan ikon !, garis `statusUnpaid`, fokus pindah ke kolom, isi kolom **tidak** dihapus otomatis (pengguna yang memutuskan), dan pesan ikut dibacakan lewat `accessibilityHint` field yang sudah ada. Pesannya menyebut apa yang salah dan secara tersirat cara memperbaikinya (buang baris baru), sesuai WCAG 3.3.1 dan 3.3.3. (b) Isian lama yang dirapikan aplikasi (A3, P5 salinan) selalu disertai helper yang terlihat, jadi tidak ada perubahan diam-diam (WCAG 3.3.2, sama dengan prinsip v3). (c) Tombol Ingatkan yang nonaktif sementara tetap di urutan fokus dan diumumkan nonaktif; kontras teks tombol nonaktif dikecualikan WCAG 1.4.3 (komponen tidak aktif), tetapi `opacity 0.55` tetap menjaga label terbaca. Tidak ada pengumuman tambahan saat tombol aktif lagi, karena toast/aksi yang memicunya sudah diumumkan.
15. **Tandai ujian (v6)**: (a) Jenis tidak pernah hanya warna: lencana berisi kata "Ujian" dan ikon bentuk lain (⬬ terisi) dari ikon tenggat (▭ ◔ !). (b) Label baris dibuka dengan jenis ("Ujian, UAS Kalkulus, …"), memakai kata "waktu ujian" alih-alih "deadline", dan ujian lewat dibacakan "sudah lewat, centang kalau sudah ikut" (9.8). (c) Pilihan jenis di K3 dan saringan di K1 berupa `radiogroup` dua opsi, masing-masing minimal 48 dp tinggi dan setengah lebar layar; pilihan terpilih ditandai centang ✓ + garis tebal, bukan warna saja. (d) Saat jenis diganti, label kolom waktu dan judul layar berubah tanpa memindahkan fokus; pembaca layar mengumumkan "Jenis: ujian" lewat `accessibilityState.checked`, cukup tanpa pengumuman tambahan (WCAG 3.2.2: perubahan hanya label, bukan konteks). (e) Ganti saringan mengumumkan saringan yang aktif lewat live region (tanpa angka, karena daftar berhalaman dan jumlah total tidak ada di kontrak): "Menampilkan ujian saja" / "Menampilkan semua".
16. **Lanjut anggaran (v7)**: (a) Tombol "Pakai Rp… lagi" memakai label aksesibel yang diawali teks terlihatnya lalu menyebut bulan tujuan ("Pakai 1,5 juta rupiah lagi untuk anggaran Januari"), dan hint menjelaskan bahwa ketukan **langsung menyimpan** (WCAG 2.5.3, 3.2.2: tidak ada perubahan data tanpa diberi tahu). (b) Kolom yang terisi angka bulan lalu selalu disertai teks petunjuk yang terlihat dan ikut dibacakan sebagai bagian label kolom (WCAG 3.3.2, sama dengan prinsip v3/v5). (c) Kilas "lebih" tidak hanya merah: ada kata "lebih" dan ikon !, jadi nada tetap terbaca oleh pengguna buta warna. Kilas dibacakan sebagai satu kalimat dengan nominal yang dibaca alami. (d) Setelah "Pakai lagi" berhasil, ajakan hilang dan bagian jatah muncul; fokus pembaca layar dipindah ke judul "Sisa jajan hari ini" (B1) atau "Jatah hari ini" (D1) supaya fokus tidak jatuh ke elemen yang sudah hilang, dan toast tetap diumumkan. (e) Target sentuh kedua tombol 48 dp dengan jarak 8 dp (melebihi 44 pt yang diminta produk). Di skala huruf 200%, label tombol boleh dua baris dan tombol ikut meninggi; nominal tidak dipotong.
17. **Jatah minggu ini (v9)**: (a) Baris minggu di D1 adalah **satu elemen fokus** (`accessible`), dibacakan sebagai satu kalimat utuh dengan rentang "4 sampai 10 Januari" (bukan tanda pisah "4–10 Jan", yang dibaca aneh oleh TalkBack/VoiceOver) dan nominal yang dibaca alami (9.10). (b) "Lewat jatah minggu ini" tidak hanya merah: ada kata "Lewat" dan ikon ! di depan, sama dengan kilas "lebih" v7. (c) Baris ini **bukan** header dan tidak menerima fokus otomatis; fokus setelah "Pakai lagi" tetap ke judul jatah hari ini (butir 16d). (d) Angka minggu tidak beranimasi, jadi tidak ada gerak tambahan yang perlu dimatikan. (e) Huruf 200%: baris D1 boleh membungkus jadi tiga baris (rentang, sisa, hari); tidak ada `numberOfLines`. (f) Kontras: `inkMuted` di `surface`/`bg` 7,2/6,2, `statusUnpaid` 5,9/5,1, mode gelap sesuai 2.1; tidak ada pasangan warna baru.

## 9. Teks antarmuka

### 9.1 Kosakata tetap

| Konsep | Kata di layar | Jangan pakai |
|---|---|---|
| `expense` / `income` | Pengeluaran / Pemasukan | Debit / Kredit |
| `remainingToday` | Sisa jajan hari ini | Saldo harian |
| `dailyAllowance` | Jatah hari ini | Limit |
| `totalIOwe` / `totalOwedToMe` | Kamu utang / Diutangi | Hutang (ejaan baku: utang) |
| `payer` | Yang bayar dulu / pembayar | Penalang (terlalu formal di tombol) |
| `markSharePaid` | Aku sudah transfer | Bayar (aplikasi tidak memindahkan uang) |
| `confirmShare` | Terima / Tandai lunas | Approve |
| `rejectShare` | Belum masuk | Tolak |
| Tagihan `settled` | Selesai | Closed |

### 9.2 Kode error ke pesan

| Kode | Pesan |
|---|---|
| `VALIDATION_FAILED` | Pesan per field dari `details` |
| `UNAUTHENTICATED`, `SESSION_EXPIRED` | Sesi berakhir, silakan masuk lagi |
| `INVALID_CREDENTIALS` | Email atau kata sandi salah |
| `EMAIL_TAKEN` | Email sudah dipakai |
| `TOO_MANY_REQUESTS` | Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi. **v10:** pesan yang sama dipakai untuk login terkunci per email (A1, nada `pending`), refresh token yang kena `429` (sesi tetap, pola error bagian 5), dan buat tagihan yang kena batas (P5, isian utuh). Tanpa teks "dikunci" atau durasi (19.4) |
| `NOT_FOUND` | Data ini sudah tidak ada. |
| `DATE_IN_FUTURE` | Tanggal tidak boleh setelah hari ini |
| `CATEGORY_TYPE_MISMATCH` | Kategori tidak cocok dengan jenis transaksi |
| `MONTH_IN_FUTURE` | Bulan depan belum bisa dibuka |
| `MONTH_NOT_EDITABLE` | Anggaran hanya bisa diatur untuk bulan ini. **v7:** dari `setBudget` (D3 atau tombol "Pakai lagi") artinya bulan sudah berganti sejak layar dimuat; tampil sebagai toast "Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya." (9.9, arsitektur K81), bukan pesan di atas tombol. **v8:** toast itu hanya kalau bulan server sudah lewat bulan yang dicoba; selain itu toast tanggal HP (9.9, arsitektur K87) |
| `BUDGET_NOT_FOUND` | (bukan error) tampilkan ajakan atur anggaran |
| `GROUP_NOT_FOUND` | Kode grup tidak ditemukan |
| `GROUP_FULL` | Grup ini sudah penuh (20 orang) |
| `NOT_GROUP_MEMBER` | Kamu bukan anggota grup ini lagi |
| `BALANCE_NOT_SETTLED` | Selesaikan dulu patunganmu |
| `MIN_PARTICIPANTS` | Minimal 2 orang ikut patungan |
| `PARTICIPANT_NOT_MEMBER` | Ada peserta yang sudah keluar grup. Muat ulang daftar anggota. |
| `SHARES_SUM_MISMATCH` | Jumlah bagian belum sama dengan total, selisih Rp… |
| `SHARES_REQUIRED`, `SHARES_NOT_ALLOWED` | Isi nominal tiap peserta / mode rata tidak memakai nominal manual (seharusnya tidak muncul jika form benar) |
| `NOT_BILL_CREATOR` | Hanya pembuat tagihan yang bisa menghapusnya |
| `BILL_HAS_PAYMENTS` | Tagihan tidak bisa dihapus karena sudah ada yang lunas |
| `NOT_SHARE_OWNER` / `NOT_BILL_PAYER` | Hanya {nama} yang bisa melakukan ini |
| `INVALID_SHARE_TRANSITION` | Status bagian ini sudah berubah. Data dimuat ulang. |
| `VALIDATION_FAILED` + `details.dueDate` (v2) | Tampilkan pesan dari `details.dueDate` di bawah kolom Jatuh tempo. Cadangan jika kosong: "Jatuh tempo tidak boleh sebelum hari ini" (tanggal lampau) atau "Jatuh tempo paling lambat 1 tahun dari hari ini" (lewat +366 hari) |
| `VALIDATION_FAILED` + `details.title` / `details.name` (v5, PRB-02) | Tampilkan pesan dari server di bawah kolom Judul / Nama panggilan / Nama grup. Cadangan jika kosong dan juga teks Zod di HP: "Tidak boleh berisi baris baru atau karakter tersembunyi" |
| `TIME_RANGE_INVALID` | Jam selesai harus setelah jam mulai |
| `SCHEDULE_NOT_FOUND` | Jadwal yang dipilih sudah dihapus. Pilih lagi. |
| Jaringan/timeout | Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala. |

### 9.3 Format

- Rupiah: `Rp1.500.000` (tanpa spasi, titik ribuan, tanpa desimal). Tanda: `+Rp…`, `−Rp…` (minus sejati U+2212).
- Tanggal: "Selasa, 24 November" di judul; "24 Nov" di daftar; "Hari ini" dan "Kemarin" untuk dua hari terakhir di daftar transaksi.
- Jam: 24 jam "08:00". Semua tanggal dan jam ditampilkan dalam WIB.
- Bulan: "November 2026".

### 9.4 Teks label tenggat (v2, PTG-06b)

Dibuat hanya oleh `DueLabel` dari `dueStatus` + `daysLeft` + `dueDate`. Mobile tidak membandingkan tanggal sendiri.

| `dueStatus` | `daysLeft` | Teks lencana | Contoh (`dueDate` 2026-11-25) |
|---|---|---|---|
| `none` | `null` | (tidak ada) | Tagihan `settled` |
| `upcoming` | > 3 | Jatuh tempo {d MMM} | 21 Nov → "Jatuh tempo 25 Nov" |
| `due_soon` | 3 atau 2 | Jatuh tempo {n} hari lagi | 22 Nov → "Jatuh tempo 3 hari lagi" |
| `due_soon` | 1 | Jatuh tempo besok | 24 Nov |
| `due_soon` | 0 | Jatuh tempo hari ini | 25 Nov |
| `overdue` | < 0 | Lewat tempo {−daysLeft} hari | 26 Nov → "Lewat tempo 1 hari" |
| (per peserta) | | Telat | `overdue` dan bagian ≠ `lunas` |

- `upcoming` dengan `dueDate` beda tahun dari hari ini: "Jatuh tempo 5 Jan 2027".
- Kepala P6 selalu tanggal lengkap: "Jatuh tempo Rab, 25 Nov 2026".
- Kata tetap: **Jatuh tempo** (bukan "deadline", "batas bayar", atau "due"), **Lewat tempo** (bukan "terlambat bayar"), **Telat** untuk orang. "Terlambat" tetap khusus tugas kuliah, supaya dua modul tidak tertukar saat dibaca cepat.

### 9.5 Teks buat lagi tagihan (v3, PTG-07)

| Tempat | Teks |
|---|---|
| Tombol P6 | Buat lagi |
| Helper tombol P6 | Salin ke tagihan baru. Yang ini tidak berubah. |
| Label pembaca layar tombol | Buat lagi tagihan {judul} |
| `CopyRibbon` | Disalin dari {judul lama} |
| Pengumuman awal form | Disalin dari {judul lama}. Cek isinya lalu buat tagihan. |
| Helper judul (jika bulan dimajukan) | Bulan di judul sudah dimajukan |
| Helper pembayar (jika diganti) | Yang bayar dulu sebelumnya sudah keluar grup, diganti kamu. |
| Helper tenggat (saran) | Tanggal {D} bulan berikutnya, {n} hari lagi dari hari ini. |
| Helper tenggat (dipotong) | Tanggal terakhir {Bulan}, karena {Bulan} tidak punya tanggal {D}. Contoh: "Tanggal terakhir Februari, karena Februari tidak punya tanggal 31." |
| `NoteLine` peserta keluar | {N} peserta lama sudah keluar grup dan tidak diikutkan. |
| Gagal salin, judul | Tagihan tidak bisa disalin |
| Gagal salin, isi | Tagihan ini sudah dihapus atau kamu bukan anggota grupnya lagi. |
| Gagal salin, tombol | Kembali |
| Toast berhasil | Tagihan dibuat (sama dengan P5 biasa) |

- Kata tetap: **Buat lagi** (bukan "Duplikat", "Salin tagihan", atau "Ulangi"). "Duplikat" terdengar seperti kesalahan data; "Buat lagi" menjelaskan niatnya: tagihan bulan depan.
- `{n}` di helper tenggat memakai `today` yang sama dengan picker (arsitektur K32), sama seperti helper "N hari lagi" P5 v2.

### 9.6 Teks pesan tagih (v4, PTG-08)

**Teks di layar P6:**

| Tempat | Teks |
|---|---|
| Label di atas tombol 08a | {N} orang belum bayar |
| Tombol 08a | Ingatkan yang belum bayar |
| Label pembaca layar 08a | Ingatkan yang belum bayar, {N} orang |
| Hint 08a | Membuka menu bagikan HP berisi pesan tagih. Tidak ada yang terkirim otomatis. |
| Tombol 08b | Ingatkan |
| Label pembaca layar 08b | Ingatkan {nama}, bagian {nominal dibacakan} |
| Hint 08b | Membuka menu bagikan HP berisi pesan untuk {nama}. |
| Toast gagal | Menu bagikan tidak bisa dibuka |
| Ditutup tanpa memilih / setelah kirim | (tidak ada teks) |

`{N}` = jumlah `remindableShares`; `{N}` selalu ≥ 1 karena label hanya tampil jika `canRemindBill`. Bahasa Indonesia tidak butuh bentuk jamak, jadi "1 orang belum bayar" tetap benar.

**Teks pesan (isi `Share.share`)** mengikuti 01-produk 14.5 PTG-08c dan arsitektur 12.4 kata per kata, **kecuali kalimat penutup**:

| | Teks |
|---|---|
| Di 01-produk / arsitektur (v4, sudah disamakan per 16 Des) | `Transfer ke <payer.name> ya, lalu tandai "Sudah bayar" di KosKita. Makasih!` |
| **Keputusan desain (dipakai)** | `Transfer ke <payer.name> ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!` |

Alasan: di aplikasi tidak ada tombol atau label "Sudah bayar". Tombol yang dicari Nadia di barisnya bernama **Aku sudah transfer** (kosakata tetap 9.1, kode `bill-detail-screen.tsx`). Pesan yang menyebut label lain membuat penerima mencari tombol yang tidak ada. "Ketuk" juga lebih jelas daripada "tandai" untuk sebuah tombol. Yang lain (pembuka, rincian `- <nama>: <rupiah>`, baris tenggat, tanpa emoji/tautan/rekening) tidak berubah.

Contoh lengkap untuk semua kasus tenggat (`dueDate` 2026-12-25, nominal dan nama dari wireframe P6 v4):

| `dueStatus` / `daysLeft` | Baris tenggat di pesan |
|---|---|
| `none` | (baris tidak ada) |
| `upcoming` / 10 | Jatuh tempo 25 Des 2026. |
| `due_soon` / 3 | Jatuh tempo 25 Des 2026 (3 hari lagi). |
| `due_soon` / 1 | Jatuh tempo 25 Des 2026 (besok). |
| `due_soon` / 0 | Jatuh tempo 25 Des 2026 (hari ini). |
| `overdue` / −2 | Sudah lewat tempo 2 hari (jatuh tempo 25 Des 2026). |

- Tanggal di pesan **selalu dengan tahun** dan tanpa nama hari ("25 Des 2026"), beda dengan kepala P6 ("Jum, 25 Des 2026") dan lencana ("Jatuh tempo 3 hari lagi"). Pesan dibaca di luar aplikasi, kadang berhari-hari kemudian, jadi tanggal mutlak lebih aman daripada nama hari (arsitektur K39).
- Kata "Sudah lewat tempo" di pesan sengaja lebih lengkap dari lencana "Lewat tempo" di aplikasi, karena pesan dibaca tanpa warna dan ikon. Kata dasarnya tetap sama (**tempo**, bukan "terlambat"), sesuai 9.4.
- Pesan dua bentuk (semua / satu orang) memakai sapaan "Halo!" / "Halo {nama}!", nada santai dan sopan sesuai T19; tidak ada kata "segera" atau "wajib".
- **v5 (PRB-01):** setiap `{judul}`, `{nama}`, `{payer.name}`, dan `{grup}` di pesan sudah melewati `safeText`. Kalimat dan susunan baris di atas **tidak berubah**. Teks pengganti saat hasilnya kosong ada di 9.7.

### 9.7 Teks paket "Pesan tagih aman" (v5, PRB)

| Tempat | Teks | Asal |
|---|---|---|
| Error kolom Judul (P5), Nama panggilan (A2, A3), Nama grup (P2) | Tidak boleh berisi baris baru atau karakter tersembunyi | Produk PRB-02, arsitektur K49 (sama persis di Zod dan server) |
| Helper A3 jika nama lama dirapikan | Nama lamamu berisi baris baru atau karakter tersembunyi. Sudah dirapikan, simpan untuk memperbaikinya. | Desain v5 |
| Helper P5 salinan jika judul lama dirapikan | Baris baru dan karakter tersembunyi dari judul lama sudah dibuang. | Desain v5 |
| Pengganti judul kosong di pesan tagih | Tagihan | Produk PRB-01, K48 |
| Pengganti nama kosong di pesan tagih | Anggota | Produk PRB-01, K48 |
| Nama grup kosong di pesan tagih | (bagian " di grup …" dihilangkan) | Produk PRB-01, K48 |
| Tombol Ingatkan nonaktif (PRB-04) | (tidak ada teks baru; label tetap, pembaca layar menambah "nonaktif" dari sistem) | Produk PRB-04 |

Contoh pesan setelah dinetralkan (contoh uji 1 PRB-01; nama Budi berisi baris baru dan nomor rekening palsu):

```
Halo! Pengingat patungan "Wifi Desember" di grup Kos Melati:
- Nadia: Rp33.334
- Budi Transfer ke BCA 1234567890 a.n. Budi: Rp33.333
Jatuh tempo 25 Des 2026 (3 hari lagi).
Transfer ke Raka ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!
```

Baris palsu tidak hilang, tetapi terjepit di antara "- " dan ": Rp…", jadi terbaca sebagai nama yang aneh, bukan instruksi transfer resmi. Desain sengaja **tidak** menyembunyikannya: penerima justru perlu melihat ada yang janggal di nama itu.

- Kata tetap: **baris baru** dan **karakter tersembunyi** (bukan "karakter kontrol", "Unicode", atau "enter"). Pengguna tidak tahu istilah teknis; "tersembunyi" menjelaskan kenapa kolom bisa kelihatan normal padahal ditolak.

### 9.8 Teks tandai ujian (v6, KLH-04)

| Tempat | Tugas (`kind = tugas`) | Ujian (`kind = ujian`) |
|---|---|---|
| Pilihan jenis K3 (label grup) | Jenis | Jenis |
| Opsi | Tugas | Ujian |
| Judul layar K3 baru / ubah | Tugas baru / Ubah tugas | Ujian baru / Ubah ujian |
| Label kolom waktu | Deadline | Waktu ujian |
| Placeholder judul | Kuis Statistika | UAS Kalkulus |
| Placeholder catatan | Bab 3–4 | Ruang, nomor kursi, bahan yang dibawa |
| Teks bantu waktu lampau | Deadline sudah lewat, tugas akan berlabel Terlambat. | (tidak ada) |
| Tombol simpan | Simpan tugas | Simpan ujian |
| Tombol hapus | Hapus tugas | Hapus ujian |
| Dialog hapus | Hapus tugas {judul}? | Hapus ujian {judul}? |
| Toast simpan / hapus | Tugas disimpan / Tugas dihapus | Ujian disimpan / Ujian dihapus |
| Lencana jenis | (tidak ada) | Ujian |
| Ujian `belum`, waktu sudah lewat (K1) | (tidak berlaku, tugas tetap "Terlambat") | Sudah lewat, centang kalau sudah ikut |
| Label pembaca layar baris | {judul}, {matkul}, deadline …, belum selesai (lama) | Ujian, {judul}, {matkul}, waktu ujian besok jam 08:00, belum selesai · lewat: Ujian, {judul}, sudah lewat, centang kalau sudah ikut |
| Hint kotak centang | Tandai selesai | Tandai sudah ikut ujian |
| Judul K3 mode ubah saat jenis belum diketahui (memuat) atau 404 (v7, catatan Joko) | Ubah item | Ubah item |
| Isi state 404 K3 mode ubah saat jenis belum diketahui (v7) | Item ini sudah tidak ada. | Item ini sudah tidak ada. |

Teks netral di dua baris terakhir sudah ada di kode (`NEUTRAL_EDIT_TEXT` di `task-form-text.ts`) dan dipakai supaya judul tidak berkedip "Ubah tugas" → "Ubah ujian" saat data datang (QA-K2). Sekarang resmi masuk desain; tidak ada perubahan kode.

**Saringan K1:**

| Tempat | Teks |
|---|---|
| Label grup saringan | Tampilkan |
| Opsi | Semua · Ujian |
| Pengumuman ganti saringan | Menampilkan semua / Menampilkan ujian saja |
| Kosong, Ujian + Belum | Belum ada ujian yang dicatat. [+ Tambah ujian] |
| Kosong, Ujian + Selesai | Ujian yang sudah kamu centang muncul di sini. |
| Fab saat saringan Ujian | + Ujian |

- Kata tetap: **Ujian** (bukan "UAS", "Exam", atau "Tes"), karena dipakai juga untuk UTS dan kuis besar; "UAS" cukup muncul di judul yang diketik pengguna. **Sudah lewat** (bukan "Terlambat" atau "Lewat tempo"), karena ujian tidak bisa "telat dikumpulkan"; tiga kata waktu tetap terpisah per modul: Terlambat (tugas), Lewat tempo/Telat (patungan), Sudah lewat (ujian).

### 9.9 Teks lanjut anggaran (v7, DPT-07)

`{Bulan}` = nama bulan saja lewat `formatMonthName` tanpa tahun ("Desember"), `{BulanIni}` = bulan berjalan layar itu (arsitektur K75). `{Rp}` lewat `formatRupiah`. Semua angka kilas dari server apa adanya (`amount`, `totalExpense`, `remainingBudget`, `overBudgetAmount`).

| Tempat | Teks | Asal |
|---|---|---|
| Ajakan B1/D1, baris 1 | Anggaran {BulanIni} belum diatur. | Produk DPT-07c |
| Ajakan B1/D1, baris 2 | {Bulan} kamu pakai {Rp amount}. | Produk DPT-07c |
| Tombol utama | Pakai {Rp amount} lagi | Produk DPT-07c |
| Tombol utama saat menyimpan | Menyimpan… | Pola bagian 5 |
| Label pembaca layar tombol utama | Pakai {nominal dibacakan} lagi untuk anggaran {BulanIni} | Desain v7 |
| Hint tombol utama | Langsung menyimpan anggaran {BulanIni}. Jatah harian dihitung ulang. | Desain v7 |
| Tombol kedua | Atur sendiri | Produk DPT-07c |
| Hint tombol kedua | Buka form anggaran. Angka {Bulan} sudah terisi, bisa diubah. | Desain v7 |
| Toast berhasil (B1, D1, D3) | Anggaran disimpan, jatah hari ini {Rp dailyAllowance} (sama dengan D3 lama) | Produk DPT-07c |
| Error simpan lain (B1, D1) | Pesan dari tabel 9.2 di `InfoBar` di bawah tombol | Produk DPT-07c |
| Toast bulan berganti (`422`, B1, D1, D3) | Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya. | Desain v7, final untuk usulan arsitektur K81. **v8:** hanya untuk alasan `'month-changed'` (K87) |
| Toast tanggal HP beda (`422`, B1, D1, D3), `DEVICE_CLOCK_TOAST` | Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya. | Desain v8, final untuk usulan produk PRB-06 dan arsitektur K94. Untuk alasan `'device-clock'` (K87) |
| Petunjuk di bawah kolom D3 | Diisi dari anggaran {Bulan}. Ubah kalau perlu. | Produk DPT-07a |
| Kilas D3, nada `under` | {Bulan}: keluar {Rp totalExpense} dari anggaran {Rp amount} (sisa {Rp remainingBudget}) | Produk DPT-07b |
| Kilas D3, nada `over` | {Bulan}: keluar {Rp totalExpense} dari anggaran {Rp amount} (lebih {Rp overBudgetAmount}) | Produk DPT-07b |
| Label pembaca layar kilas | {Bulan}, keluar {nominal} dari anggaran {nominal}, sisa/lebih {nominal} | Desain v7 |

- Kata tetap: **Pakai … lagi** (bukan "Salin", "Lanjutkan", atau "Ulangi"), karena yang dipakai lagi adalah angkanya, bukan datanya. **Atur sendiri** (bukan "Ubah", karena belum ada yang bisa diubah di bulan ini). **lebih** untuk anggaran yang jebol di kilas, sengaja beda dari "Anggaran terlampaui" yang dipakai untuk bulan berjalan: kilas adalah catatan masa lalu, nadanya informatif, bukan peringatan yang menuntut tindakan.
- Toast bulan berganti sengaja menyebut **"belum disimpan"**. Pengguna yang mengetuk tombol simpan wajar mengira angkanya tersimpan; kalimat ini mencegah salah paham itu.
- **v8, toast tanggal HP:** dibuka dengan **"Anggaran belum disimpan."** supaya akibatnya terbaca lebih dulu, sama pentingnya dengan toast bulan berganti. Kalimat kedua menyebut penyebab tanpa menyalahkan ("beda dengan server", bukan "jam HP-mu salah") dan satu tindakan yang bisa dilakukan. Sengaja **tanpa "coba lagi"**: kalau muat ulang Beranda gagal, layar masih memakai bulan HP dan ketukan ulang akan ditolak lagi, jadi ajakan mencoba lagi bisa bohong. Setelah tanggal HP dibetulkan atau ringkasan server termuat, ajakan di layar sudah tergambar untuk bulan yang benar dengan sendirinya. Kata "server" dipertahankan (produk PRB-06) karena kata itu sudah dipakai di teks 9.2 ("Tidak bisa tersambung ke server KosKita").
- Teks lama "Belum ada anggaran bulan ini. Atur sekali, nanti kelihatan jatah harianmu." (B1) dan "Atur anggaran bulan ini supaya jatah harian bisa dihitung." (D1) **tetap** dipakai saat tidak ada anggaran bulan lalu.

### 9.10 Teks jatah minggu ini (v9, DPT-08)

`{rentang}` = `weekRangeLabel(weekStart, weekEnd)` (arsitektur K104): `4–10 Jan`, `28–31 Des`, atau `31 Mei` bila potongan satu hari. Tanda pisah **en dash U+2013 tanpa spasi**. Singkatan bulan sama dengan daftar transaksi (9.3): Jan, Feb, Mar, Apr, Mei, Jun, Jul, Agu, Sep, Okt, Nov, Des. `{Rp}` lewat `formatRupiah`. `{hari}` = `{n} hari lagi` bila `daysLeftInWeek` ≥ 2, **`tinggal hari ini`** bila 1.

| `weekLine` | Tempat | Teks terlihat | Label pembaca layar |
|---|---|---|---|
| `null` | B1, D1 | (baris tidak dirender) | |
| `remaining` | D1 baris 1 | Minggu ini ({rentang}) | digabung ke baris 2 jadi satu elemen |
| `remaining` | D1 baris 2 | sisa {Rp remaining} dari {Rp allowance} · {hari} | Minggu ini, {d1} sampai {d2} {Bulan}: sisa {nominal} dari {nominal}, {n} hari lagi termasuk hari ini. (n = 1: "tinggal hari ini") |
| `over` | D1 baris 1 | Minggu ini ({rentang}) | digabung |
| `over` | D1 baris 2 | ! Lewat jatah minggu ini {Rp amount} | Minggu ini, {d1} sampai {d2} {Bulan}: lewat jatah minggu ini {nominal}. |
| `empty` | D1 baris 1 | Minggu ini ({rentang}) | digabung |
| `empty` | D1 baris 2 | Jatah minggu ini Rp0 | Minggu ini, {d1} sampai {d2} {Bulan}: jatah minggu ini nol rupiah. |
| `remaining` | B1 | Minggu ini sisa {Rp remaining} | Minggu ini sisa {nominal}. |
| `over` | B1 | ! Lewat jatah minggu ini {Rp amount} | Lewat jatah minggu ini {nominal}. |
| `empty` | B1 | Jatah minggu ini Rp0 | Jatah minggu ini nol rupiah. |

Potongan satu hari di label pembaca layar: "Minggu ini, 31 Mei saja: …". `{Bulan}` nama penuh ("Januari") lewat `formatMonthName`.

- **Kata "Minggu" tidak pernah dipakai sebagai nama hari** di baris ini. Yang menunjuk waktu hanya tanggal (rentang) dan jumlah hari. Jadi "Minggu ini" selalu berarti satu minggu, tidak bisa dibaca "hari Minggu ini".
- **"Minggu ini", bukan "Pekan ini".** "Pekan" terdengar seperti pengumuman kampus ("Pekan UAS", lihat 15.1); anak kos sehari-hari bilang "minggu ini".
- **"Lewat jatah minggu ini"** sejajar dengan B1 lama "Lewat Rp… dari jatah hari ini": kata "Lewat" untuk satu periode pendek yang kebablasan, "Anggaran terlampaui" tetap khusus bulan. Tidak pernah angka negatif.
- **"tinggal hari ini"**, bukan "1 hari lagi". `daysLeftInWeek` menghitung hari ini (rumus produk), jadi di hari terakhir "1 hari lagi" bisa dikira masih ada besok.
- `Jatah minggu ini Rp0` tanpa teks tambahan (produk DPT-08b): label "Anggaran terlampaui Rp…" atau bilah "100% terpakai" (anggaran pas habis sebelum minggu ini) di blok yang sama sudah menjelaskan sebabnya.

## 10. Asumsi dan catatan untuk peran lain

### Asumsi desain

1. Kategori tidak punya bawaan di form transaksi (3 ketukan tetap terpenuhi: tombol, chip, simpan).
2. Pratinjau bagi rata di P5 ditampilkan sebagai "± Rp… per orang", bukan angka final per peserta, karena angka resmi dihitung backend (K11).
3. Kelas hari ini di Beranda tidak bisa membedakan "belum isi jadwal" dan "hari ini kosong", jadi teksnya netral + tautan "Atur jadwal".
4. Teks "Hari ini/Besok" untuk `due_soon` dipilih mobile dari tanggal WIB deadline (sesuai catatan Bagus).
5. Mode gelap ikut sistem, tanpa tombol pengaturan di MVP.
6. Huruf memakai paket `@expo-google-fonts` (gratis, lisensi OFL, dibundel di aplikasi).

### Catatan

- **Dimas (Mobile):** token di bagian 2 jadi `shared/theme`; komponen bagian 7 di `shared/ui`. Pesan error pakai tabel 9.2 berdasarkan `error.code`, bukan `error.message` dari server. Animasi angka stabilo dan centang tugas wajib menghormati reduce motion.
- **Bagus (Arsitek), bukan pemblokir:** (a) Beranda tidak bisa membedakan "jadwal kosong sama sekali" vs "tidak ada kelas hari ini"; field seperti `hasSchedules` di `HomeSummary` akan membuat ajakan lebih tepat. (b) Daftar tagihan P4 menampilkan status bagian saya dari `Bill.shares`; ini sudah cukup, tidak perlu field baru. (c) Tidak ada endpoint pratinjau bagi rata; desain sudah menyesuaikan, jadi tidak perlu ditambah.
- **Gilang (QA):** skenario UI yang perlu dites manual: 3 ketukan catat pengeluaran dari Beranda; Beranda pengguna baru (semua ajakan, tanpa Rp0); P1 kasus `myNetBalance 0` tetapi `isSettledForMe false`; tombol aksi P6 per peran; skala huruf 200%; mode gelap.
- **Hendra (Keamanan):** layar tidak pernah menampilkan token; kode undangan hanya terlihat oleh anggota; tombol aksi P6 disembunyikan per peran tetapi otorisasi tetap di backend.

## 11. Iterasi 2026-11-26: Tenggat bayar patungan (PTG-06)

Ringkasan letak perubahan desain untuk PTG-06a/b/c dari [`01-produk.md`](01-produk.md) bagian 12 dan kontrak 1.2.0:

| Fitur | Layar | Bagian dokumen ini | Field kontrak |
|---|---|---|---|
| PTG-06a Isi tenggat | P5 | P5 "Jatuh tempo", 9.2 | `CreateBillRequest.dueDate`, `400 details.dueDate` |
| PTG-06b Label tenggat | P4, P6 | 2.1 (warna), 2.3 (tanda margin), P4, P6, 9.4 | `Bill.dueDate`, `Bill.dueStatus`, `Bill.daysLeft` |
| PTG-06c Beranda | B1 | B1 "Patungan jatuh tempo" | `HomeSummary.dueShares[]` (`DueShare`) |

### 11.1 Keputusan desain dan alasannya

1. **Tanpa warna baru.** Kunyit = "segera", bata = "lewat", sama seperti tugas kuliah. Pengguna sudah belajar artinya di Kuliah, jadi tidak ada yang perlu dipelajari ulang.
2. **Tanda margin, bukan stabilo kedua.** Aturan "satu sapuan stabilo per layar" dipertahankan. Tanda margin (coretan pulpen di pinggir kertas) memberi rasa mendesak yang masih satu dunia dengan tema meja belajar, tanpa membuat Beranda ramai.
3. **Bagian Beranda disembunyikan jika kosong.** Sesuai PTG-06c; Beranda pengguna yang semua patungannya beres tetap pendek.
4. **Kata "Jatuh tempo / Lewat tempo / Telat"** dipisah dari "Terlambat" milik tugas, supaya Beranda yang memuat keduanya tidak membingungkan.
5. **Picker tanggal tanpa ketik manual** dengan batas min/maks, jadi kesalahan rentang dan format dicegah di form; server tetap jadi penjaga terakhir.

### 11.2 Asumsi

1. Teks label disusun mobile dari `daysLeft` (angka dari server), bukan dihitung dari tanggal perangkat. Satu-satunya hitungan tanggal di perangkat adalah teks bantu "N hari lagi" di P5 sebelum simpan.
2. Label tenggat di P4 tetap tampil untuk semua anggota (termasuk pembayar dan yang sudah lunas) selama tagihan `open`, karena status tenggat milik tagihan, bukan bagian.
3. Lencana Telat juga tampil untuk bagian `menunggu_konfirmasi`, mengikuti deskripsi `Bill.daysLeft` di kontrak (`status ≠ lunas`).
4. Tagihan `settled` yang punya `dueDate` menampilkan tanggal sebagai catatan riwayat di P6 (tanpa lencana); di P4 tidak ditampilkan.
5. Chip pintasan tanggal di P5 sifatnya opsional untuk Dimas; kalau memperlambat pengerjaan, cukup picker saja.

### 11.3 Catatan untuk peran lain

- **Dimas (Mobile):** buat `DueLabel`, `MarginMark`, `DueShareRow` di `shared/ui` dan pakai di B1, P4, P6; tambah prop `optional` di `DatePicker` untuk P5. Jangan menghitung `dueStatus` di HP. Setelah `markSharePaid`/`confirmShare`, invalidasi `['home','today']` supaya baris di Beranda hilang. Regenerasi tipe (`gen:api`) karena `dueShares`, `dueDate`, `dueStatus`, `daysLeft` wajib di respons.
- **Eko (Backend):** pesan `details.dueDate` sebaiknya kalimat siap tampil (contoh di 9.2), karena form menampilkannya apa adanya.
- **Gilang (QA), skenario UI:** Beranda tanpa `dueShares` (bagian tidak muncul, tanpa garis sisa); tepat 3 baris dengan urutan lewat tempo paling atas; label untuk `daysLeft` 4/3/1/0/−1 (pakai contoh 25 Nov); lencana Telat hilang saat tagihan jadi `settled`; P5 tanpa tenggat tetap bisa simpan; tombol ✕ mengosongkan tenggat; skala huruf 200% di baris P4 yang punya lencana status + label tenggat; mode gelap.
- **Bagus (Arsitek), bukan pemblokir:** tidak ada celah kontrak untuk desain ini. `DueShare` sudah memuat semua yang dibutuhkan baris Beranda.
- **Hendra (Keamanan):** layar Beranda hanya menampilkan isi `dueShares` apa adanya; pembatasan ke bagian milik sendiri tetap tanggung jawab backend.

## 12. Iterasi 2026-12-03: Buat lagi tagihan (PTG-07)

Ringkasan letak perubahan desain untuk PTG-07a/b/c dari [`01-produk.md`](01-produk.md) bagian 13 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 11. Kontrak 1.2.0 tidak berubah.

| Fitur | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| PTG-07a Tombol Buat lagi | P6 | 3.6, P6 "Buat lagi", 9.5 | `Bill.createdBy`, `Bill.payer` → `canRepeatBill` |
| PTG-07b Isian awal | P5 salinan | P5 mode salinan (isi awal, `NoteLine`, state) | `getBill` + `getGroup` → `prefillFromBill` |
| PTG-07c Saran judul dan tenggat | P5 salinan | Helper judul dan tenggat, 9.5 | `nextMonthTitle`, `suggestNextDueDate` |

### 12.1 Keputusan desain dan alasannya

1. **Tidak ada layar baru.** Form salinan = P5 yang sama. Pengguna tidak perlu belajar form kedua, dan Dimas tidak perlu merawat dua jalur simpan (sejalan K29).
2. **Tombol sekunder di bawah peserta, bukan di header atau menu ⋯.** Di header akan bersaing dengan aksi bayar; di menu ⋯ akan tersembunyi, padahal ini aksi bulanan. Di bawah daftar, tombol jadi "langkah berikutnya" setelah melihat siapa saja yang ikut.
3. **Kertas karbon sebagai metafora.** `CopyRibbon` dengan garis putus-putus masih satu dunia dengan tema meja belajar (stabilo, tanda margin pulpen), tanpa warna atau token baru. Garis putus-putus sengaja dibedakan dari tanda margin padat, supaya "salinan" tidak terbaca sebagai "mendesak".
4. **Perubahan otomatis selalu diberi tahu.** Judul, pembayar, dan tenggat yang diubah aplikasi punya teks bantu. Pengguna yang cuma cek sekilas lalu simpan tetap tahu kenapa "November" jadi "Desember" dan tanggal 31 jadi 28.
5. **Catatan peserta keluar netral, bukan merah.** Itu fakta, bukan kesalahan. Warna bata tetap khusus untuk akibat yang harus dibetulkan (selisih manual, peserta < 2) lewat validasi yang sudah ada.
6. **Gagal salin = tidak ada form.** Sesuai produk: tidak boleh ada form setengah terisi yang bisa disimpan dengan data campur.
7. **Tanpa token baru.** Semua warna, huruf, spasi memakai bagian 2. Satu sapuan stabilo per layar tetap berlaku: P5 dan P6 tidak memakai stabilo.

### 12.2 Asumsi

1. Keyboard tidak terbuka otomatis di form salinan (beda dengan P5 biasa), karena kasus umumnya cek lalu simpan.
2. Batal di form salinan tanpa dialog konfirmasi, sama dengan P5 biasa; tidak ada data yang tersimpan.
3. Di mode rata, anggota aktif yang bukan peserta lama tetap tampil di daftar dalam keadaan tidak dicentang, supaya penghuni baru kos bisa langsung diikutkan dengan satu ketukan.
4. Helper saran hilang begitu field terkait diubah pengguna; tidak ada tombol "kembalikan saran".
5. P6 tagihan lama tidak diberi tanda "sudah dibuat lagi" (tidak ada datanya di kontrak dan tidak diminta).

### 12.3 Catatan untuk peran lain

- **Dimas (Mobile):** `CopyRibbon` dan `NoteLine` di `shared/ui`; prop `icon` di `Button`. Helper saran ditampilkan dari perbandingan isian awal dengan data tagihan lama (judul berubah, `payerId` ≠ `bill.payer.userId`, `dueDate` hasil saran), dan dimatikan saat field disentuh. Untuk helper "tanggal terakhir", cukup bandingkan hari ke-D tenggat lama dengan hari hasil saran. Fokus awal ke `CopyRibbon` lewat `AccessibilityInfo.setAccessibilityFocus`. Jangan buka keyboard otomatis di mode salinan.
- **Gilang (QA), skenario UI:** tombol hanya untuk pembuat/pembayar (cek dengan akun Nadia); tombol tampil di tagihan `settled`; kerangka saat memuat; layar gagal salin untuk tagihan terhapus dan `dariTagihan` grup lain (tanpa form); NoteLine "1 peserta lama…" pada rata dan manual; helper pembayar saat pembayar lama keluar; helper "Tanggal terakhir Februari…"; tombol simpan tertahan saat sisa peserta < 2; Buat lagi → Buat tagihan = 2 ketukan; pembaca layar mendarat di pita salinan; skala huruf 200% (pita salinan membungkus, tidak terpotong selain judul satu baris).
- **Bagus (Arsitek), bukan pemblokir:** tidak ada celah kontrak. Semua elemen layar bisa diisi dari `Bill` + `GroupDetail.members`.
- **Hendra (Keamanan):** tombol disembunyikan per peran hanya untuk kerapian layar; `createBill` tetap terbuka untuk anggota mana pun sesuai kontrak, dan otorisasi tetap di backend.

## 13. Iterasi 2026-12-08: Pesan tagih siap kirim (PTG-08)

Ringkasan letak perubahan desain untuk PTG-08a/b/c dari [`01-produk.md`](01-produk.md) bagian 14 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 12. Kontrak 1.2.0 tidak berubah.

| Fitur | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| PTG-08a Ingatkan semua | P6 | 3.7, P6 "Ingatkan", 9.6 | `canRemindBill`, `remindableShares`, `buildRemindAllMessage` |
| PTG-08b Ingatkan satu orang | P6 (baris peserta) | 3.7, P6 "Ingatkan", 9.6 | `canRemindShare`, `buildRemindOneMessage` |
| PTG-08c Isi pesan | Menu bagikan HP | 9.6 | `Bill` + `GroupDetail.name` (opsional), formatter disuntik (K38) |

### 13.1 Keputusan desain dan alasannya

1. **Tombol 08a di atas daftar peserta, bukan di bawah atau di header.** Di header akan bersaing dengan judul dan baris tenggat; di bawah (dekat Buat lagi) akan tertimbun saat peserta banyak (sampai 20 orang). Di atas daftar, tombol berbicara tentang daftar di bawahnya, dan baris "N orang belum bayar" sekalian memberi jawaban cepat sebelum menggulir.
2. **Secondary, bukan primary.** Tombol primary di P6 tetap untuk aksi yang mengubah status bagian. Menagih tidak mengubah apa pun, jadi bobot visualnya lebih ringan (catatan Rina 14.6: tidak bersaing dengan Konfirmasi/Tolak).
3. **Ikon ↗, bukan ikon WhatsApp.** Aplikasi tidak tahu tujuan kirim, dan logo merek pihak ketiga tidak dipakai. ↗ jujur: "ini membuka sesuatu di luar KosKita".
4. **Tidak ada toast "terkirim".** Aplikasi tidak bisa tahu pesan benar terkirim. Lebih baik diam daripada klaim yang salah (kejujuran sama seperti prinsip "aplikasi tidak memindahkan uang").
5. **Kalimat penutup pesan memakai label tombol yang sebenarnya** ("Aku sudah transfer"), supaya penerima langsung menemukan tombolnya. Ini satu-satunya beda dari teks produk/arsitektur; lihat 9.6.
6. **Tanpa token, warna, atau komponen baru.** Hanya prop `size="compact"` di `Button`. Tema meja belajar tetap: menagih sopan itu seperti menyelipkan catatan kecil, bukan alarm merah.

### 13.2 Asumsi

1. Label "N orang belum bayar" boleh dihitung di layar dari panjang `remindableShares` (fungsi domain), karena itu jumlah baris, bukan hitungan uang atau tenggat.
2. Tombol Ingatkan di baris yang sedang dimutasi ikut nonaktif; ini kerapian, bukan aturan bisnis. *(Diperluas di v5/PRB-04: semua tombol Ingatkan nonaktif selama perubahan mana pun berjalan; lihat bagian 14.)*
3. Saat menu bagikan terbuka, tombol lain di P6 tidak dikunci (menu sistem sudah menutupi layar).
4. Tidak ada tombol "lihat pratinjau pesan" di dalam aplikasi; pratinjau sudah ada di menu bagikan dan aplikasi tujuan, dan pengguna bisa menyunting di sana.
5. Tanggal contoh 22 Des 2026 dan hari "Jum" untuk 25 Des 2026 sudah dicek ke kalender (8 Des 2026 = Selasa).

### 13.3 Catatan untuk peran lain

- **Dimas (Mobile):** pakai teks 9.6. Kalimat penutup pesan memakai `lalu ketuk "Aku sudah transfer" di KosKita` (bukan "tandai "Sudah bayar""); sesuaikan string di `remind-bill.ts` dan tesnya. Tombol 08a ditaruh setelah `SectionDivider` dan sebelum `bill.shares.map`; tombol 08b masuk ke `styles.actions` sebelum "Tandai lunas". Tambah `size="compact"` di `Button`. Bungkus `Share.share` dengan `try/catch` dan simpan flag lokal `sharing` untuk menonaktifkan tombol yang sedang dipakai. Jangan tambah toast sukses. Jangan invalidasi query.
- **Rina (PM) dan Bagus (Arsitek), bukan pemblokir:** mohon samakan contoh pesan di 01-produk 14.5 dan arsitektur 12.4 ke kalimat penutup di 9.6 pada kesempatan berikutnya. Alasannya ada di 9.6: tombol "Sudah bayar" tidak ada di aplikasi. Tidak ada celah kontrak untuk desain ini.
- **Gilang (QA), skenario UI:** akun Nadia (peserta) dan Bima (pembuat, bukan pembayar) tidak melihat tombol Ingatkan; tagihan settled tanpa tombol; campuran status → hanya baris `belum_bayar` yang punya Ingatkan dan label "2 orang belum bayar" benar; ketuk ganda cepat tidak membuka dua menu; tutup menu tanpa memilih → tidak ada toast; mode pesawat dengan `getGroup` gagal → pesan tanpa " di grup …"; setelah Nadia menandai transfer lalu P6 dibuka ulang → tombol di barisnya hilang; skala huruf 200% (label 08a membungkus, "Tandai lunas" turun ke baris berikut); pembaca layar membacakan nama dan nominal di tiap "Ingatkan"; mode gelap.
- **Hendra (Keamanan):** pesan hanya berisi judul, nama grup, nama peserta, nominal, tanggal, dan nama pembayar (K43). Menyembunyikan tombol per peran hanya kerapian; tidak ada permukaan API baru.

## 14. Iterasi 2026-12-16: Paket perbaikan "Pesan tagih aman" (PRB)

Ringkasan letak perubahan desain untuk PRB-01 s.d. PRB-04 dari [`01-produk.md`](01-produk.md) bagian 15 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 13. Kontrak naik ke 1.3.0 tetapi kompatibel: tidak ada field, endpoint, atau layar baru.

| Butir | Layar | Bagian dokumen ini | Sumber |
|---|---|---|---|
| PRB-01 Pesan menetralkan teks | Menu bagikan (dari P6) | 3.7 aturan 5, 9.6, 9.7 | `safeText` di `remind-bill.ts` (K47, K48) |
| PRB-02 Teks satu baris | A2, A3, P2, P5 (biasa & salinan) | 14.2, A2, A3, P2, P5, 8 butir 14, 9.2, 9.7 | `hasControlChars` di Zod (13.4), `400 details.<field>` |
| PRB-03 Bagian Rp0 | P6, P4, B1 | P6 "Bagian Rp0", P5 catatan v5 | Status dari server (K51), `remindableShares` `amount > 0` (K54) |
| PRB-04 Ingatkan saat perubahan berjalan | P6 | 3.7 aturan 4, 5 "Layar sibuk sebagian", P6 state tombol, 7 `Button` | `change.isPending` (K55) |

### 14.1 Alur yang tersentuh

```mermaid
flowchart LR
  subgraph Form["Form teks (A2, A3, P2, P5)"]
    K["Ketik / tempel teks"] --> Z{"Zod: trim → panjang →<br/>!hasControlChars"}
    Z -- gagal --> E["Error di bawah kolom<br/>fokus ke kolom, isi tidak dihapus"]
    E --> K
    Z -- lolos --> S["Kirim ke API"]
    S -- "400 details.field" --> E
    S -- "201/200" --> OK["Toast seperti biasa"]
  end
  subgraph Lama["Isian dari data lama (A3, P5 salinan)"]
    D["Nama/judul dari server"] --> R{"Berisi karakter terlarang?"}
    R -- ya --> H["Isi kolom = safeText(...)<br/>+ helper 'sudah dirapikan'"]
    R -- tidak --> N["Isi kolom apa adanya"]
  end
  subgraph Tagih["P6 → pesan tagih"]
    T["Ketuk Terima / Tandai lunas / Belum masuk"] --> B["Semua tombol Ingatkan nonaktif"]
    B --> F["Respons datang<br/>(berhasil: data baru · gagal: data lama)"]
    F --> I["Tombol Ingatkan aktif lagi"]
    I --> M["Pesan: semua teks lewat safeText<br/>Rp0 tidak ikut"]
  end
```

### 14.2 Pola error teks satu baris (PRB-02)

```
Normal                               Error (Zod di HP atau 400 dari server)
│  Judul                         │   │  Judul                         │
│  Wifi Desember_______ 14/60    │   │  Wifi Desember Transfer… 46/60 │  ← garis statusUnpaid, isi tidak dihapus
│                                │   │  ! Tidak boleh berisi baris    │
│                                │   │    baru atau karakter          │
│                                │   │    tersembunyi                 │  ← label 14 sp, statusUnpaid, membungkus
│  Total                         │   │  Total                         │
```

- Berlaku sama untuk Nama panggilan (A2, A3), Nama grup (P2), dan Judul (P5 biasa dan salinan). Penghitung karakter tetap tampil di kanan baris kolom.
- **Kapan dicek:** saat tombol simpan diketuk, bersama aturan panjang (pola Zod yang ada), bukan tiap ketikan. Begitu pengguna mengubah isi kolom yang error, pesan error hilang (perilaku form yang sudah ada).
- **Urutan pesan:** dicek setelah `trim`, jadi baris baru di ujung (umum saat menempel dari chat) sudah terbuang dan **tidak** memicu error (arsitektur K50). Kalau setelah trim masih kurang dari batas minimum, yang tampil pesan panjang yang sudah ada, bukan pesan ini.
- **Tempel teks multi-baris:** kolom satu baris bisa menerima baris baru dari tempel tetapi menampilkannya seperti spasi, jadi pengguna tidak melihat masalahnya. Karena itu pesannya menyebut "tersembunyi". Isi kolom **tidak** dirapikan otomatis di form baru: pengguna sedang mengetik sendiri, dan mengubah isian di bawah jarinya membingungkan. Perapian otomatis hanya untuk data lama (14.1 "Isian dari data lama").
- Fokus pindah ke kolom error pertama (aturan bagian 5); keyboard terbuka di kolom itu.

### 14.3 Keputusan desain dan alasannya

1. **Tidak ada layar, token, atau komponen baru.** Semua perubahan memakai pola yang sudah dikenal pengguna: error di bawah kolom, helper `inkMuted`, gaya nonaktif `Button`. Sesuai catatan Rina 15.6.
2. **Semua tombol Ingatkan nonaktif, bukan hanya di baris yang berubah.** Tombol 08a memuat semua orang, jadi perubahan di baris Budi tetap membuat pesan 08a basi. Menonaktifkan semuanya juga lebih mudah dipahami daripada sebagian tombol mati tanpa alasan yang terlihat. Waktunya singkat (satu permintaan ke server lokal).
3. **Nonaktif tanpa teks atau spinner.** Yang sedang bekerja adalah tombol yang diketuk ("Menyimpan…"); indikator kedua akan terlihat seperti dua proses. Gaya nonaktif yang sudah ada (`opacity 0.55`) cukup memberi tanda "tunggu sebentar".
4. **Baris Rp0 tetap tampil sebagai Lunas.** Menyembunyikannya membuat "N dari M lunas" tidak cocok dengan jumlah baris, dan peserta yang tadi dicentang seolah "hilang". Kata "Lunas" benar: orang itu tidak berutang.
5. **Teks janggal di pesan tetap terlihat.** `safeText` hanya menjamin susunan baris, bukan isi. Pesan yang memperlihatkan "Budi Transfer ke BCA …" di baris nama lebih jujur daripada diam-diam memotong nama; penerima bisa curiga sendiri.
6. **Data lama dirapikan saat dipakai ulang, dengan pemberitahuan.** Tanpa ini, aturan baru PRB-02 menjebak dua alur lama: Profil (form selalu mengirim `name`, jadi ganti kampus pun gagal) dan Buat lagi (judul lama langsung error). Perapian memakai `safeText` yang sama dengan pesan tagih, jadi hasilnya bisa ditebak.
7. **Stabilo tetap satu per layar.** P6 tetap tanpa stabilo; tidak ada warna peringatan baru untuk baris Rp0 atau tombol nonaktif.

### 14.4 Asumsi

1. Teks error PRB-02 dipakai apa adanya dari produk/arsitektur. Tidak ditambah kalimat "hapus lalu ketik ulang", karena Zod dan server harus memakai teks yang sama (K49) dan `FieldShell` hanya menampilkan satu baris bantu (error **atau** helper).
2. Helper "sudah dirapikan" di A3 dan P5 salinan adalah teks desain baru di HP saja; tidak menyentuh kontrak dan tidak dikirim ke server.
3. Di A3, perapian membuat isi form berbeda dari data server, jadi tombol Simpan profil aktif. Itu disengaja: menyimpan sekali membersihkan nama di server.
4. Layar lain yang hanya menampilkan judul/nama (P1, P4, kepala P6, B1) **tidak** dirapikan. Baris satu-baris dengan elipsis sudah menahan tata letak, dan teks itu tidak dikirim ke luar aplikasi (produk PRB-01 poin terakhir).
5. Gaya nonaktif mengikuti kode yang ada (`opacity 0.55`); tidak ada token warna "disabled" tersendiri, supaya mode gelap tidak butuh pasangan warna baru.

### 14.5 Catatan untuk peran lain

- **Dimas (Mobile):**
  - PRB-04: di `bill-detail-screen.tsx`, syarat nonaktif tombol 08b sekarang `pending` (hanya baris yang berubah); ganti ke `change.isPending` (semua baris), dan tambahkan `change.isPending` ke `disabled` tombol 08a (sekarang hanya `sharing === 'all'`). Tombol Terima/Belum masuk/Tandai lunas tetap seperti sekarang.
  - PRB-02: `refine` Zod di empat form dengan teks 9.7. **Tambahan dari desain:** isi awal judul di `prefillFromBill` lewat `safeText` sebelum `nextMonthTitle`, dan isi awal nama di `profile-screen.tsx` (`form.reset`) lewat `safeText`; tampilkan helper 9.7 jika hasilnya berbeda dari aslinya. Tanpa ini, P5 salinan dan A3 untuk data lama tidak bisa disimpan.
  - PRB-03: tidak ada perubahan tampilan selain memastikan baris `amount === 0` tidak pernah punya tombol aksi (status `lunas` dari server sudah menjamin; filter `amount > 0` untuk Ingatkan).
- **Eko (Backend):** pesan `details.<field>` persis "Tidak boleh berisi baris baru atau karakter tersembunyi" (form menampilkannya apa adanya).
- **Gilang (QA), skenario UI:** tempel `Kos\nMelati` ke Nama grup → error di bawah kolom, isi tetap, fokus ke kolom; tempel `Kos Melati\n` → lolos (trim); judul dengan emoji keluarga lolos; akun lama dengan nama berbaris baru → buka Profil, helper tampil, ganti kampus saja → tersimpan dan nama bersih; Buat lagi dari tagihan lama berjudul multi-baris → helper "sudah dibuang", bisa langsung disimpan; Tandai lunas lalu cepat ketuk Ingatkan → semua tombol Ingatkan nonaktif, setelah selesai pesan tanpa orang itu; Tandai lunas dengan server mati → tombol aktif lagi; pembaca layar membacakan "nonaktif" di tombol Ingatkan saat menunggu; baris Rp0 tampil Lunas tanpa aksi; tagihan yang semua non-pembayarnya Rp0 langsung Selesai; skala huruf 200% (pesan error tiga baris tidak terpotong); mode gelap.
- **Hendra (Keamanan):** desain sengaja tidak menyembunyikan teks janggal di pesan (14.3 no. 5), jadi penerima tetap bisa melihat upaya sisipan. Perapian data lama di A3/P5 hanya terjadi di form HP; data di server baru bersih setelah pengguna menyimpan.
- **Bagus (Arsitek), bukan pemblokir:** tidak ada celah kontrak. Usulan kecil untuk 02-arsitektur 13.4: sebut bahwa `prefillFromBill` memakai `safeText` untuk judul (desain 14.5), supaya Joko bisa mengeceknya saat review.
- **Rina (PM):** sudah dicek 16 Des: contoh pesan di 01-produk dan 02-arsitektur sudah memakai "Aku sudah transfer", sama dengan 9.6. Catatan non-blok 8 Des no. 4 selesai dari sisi desain.

## 15. Iterasi 2026-12-17: Tandai ujian (KLH-04)

Ringkasan letak perubahan desain untuk KLH-04a/b/c dari [`01-produk.md`](01-produk.md) bagian 16 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 14. Kontrak naik ke 1.4.0, hanya penambahan. Tidak ada layar atau rute baru.

| Fitur | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| KLH-04a Pilih jenis | K3 | 15.4, 9.8 | `TaskInput.kind`, `TaskPatch.kind`, param rute `kind=ujian` (K71) |
| KLH-04b Lencana dan waktu ujian | K1, B1 | 2.1 (`exam`), 15.2, 15.3, 15.5, 7 `KindBadge` | `StudyTask.kind`, `deadlineLabel` dari server, `isPastExam` (K68) |
| KLH-04c Saringan Semua/Ujian | K1 | 15.2, 9.8 | `listTasks?kind=ujian` (K63, K70), query key K69 |

Contoh di bagian ini memakai "sekarang" = **Kamis 17 Des 2026 pukul 10.00 WIB**, sama dengan contoh uji arsitektur 14.6.

### 15.1 Alur pekan UAS

```mermaid
flowchart TD
  K1["K1 Kuliah · segmen Tugas"] -->|"Fab '+ Tugas'"| F1["K3 jenis Tugas (bawaan)"]
  K1 -->|"saringan Ujian aktif: Fab '+ Ujian'<br/>atau kosong: '+ Tambah ujian'"| F2["K3 jenis Ujian sudah terpilih<br/>tugas/baru?kind=ujian"]
  F1 -->|"ketuk opsi Ujian"| F2
  F2 -->|"Simpan ujian (createTask kind=ujian)"| L["Kembali ke K1<br/>toast 'Ujian disimpan'"]
  L --> W{"Waktu ujian vs sekarang<br/>(deadlineLabel dari server)"}
  W -->|"lebih dari 24 jam lagi · null"| A["Lencana Ujian + tanggal-jam<br/>ikut di Beranda kalau termasuk 3 terdekat"]
  W -->|"24 jam ke depan · due_soon"| B["Lencana Ujian + Hari ini / Besok"]
  W -->|"sudah lewat, masih belum"| C["K1: lencana Ujian + teks abu<br/>'Sudah lewat, centang kalau sudah ikut'<br/>Beranda: hilang"]
  A -.->|"waktu berjalan"| B
  B -.->|"waktu berjalan"| C
  C -->|"ketuk kotak centang"| S["Tab Selesai<br/>(tanpa label waktu)"]
  B -->|"ikut ujian, lalu centang"| S
```

Aturan yang dipegang:
1. **Mobile tidak menghitung label tenggat.** Warna dan kata "Hari ini/Besok/Terlambat" tetap dari `deadlineLabel`. Satu-satunya hitungan di HP adalah `isPastExam` untuk teks netral, dan itu bukan lencana.
2. **Ujian tidak pernah merah.** Item `ujian` tidak pernah mendapat warna bata, tanda margin, atau kata "Terlambat", apa pun waktunya. Kalau tugas terlambat diubah jadi ujian, label merah hilang setelah simpan (contoh arsitektur 14.6 no. 9).
3. **Satu daftar, satu urutan.** Ujian dan tugas bercampur menurut waktu. Di saringan Semua tidak ada bagian "Ujian" terpisah.

### 15.2 K1 · Segmen Tugas dengan ujian dan saringan

```
Saringan Semua (bawaan)                Saringan Ujian
┌────────────────────────────────┐     ┌────────────────────────────────┐
│  Kuliah                        │     │  Kuliah                        │
│  ( Jadwal )( Tugas )           │     │  ( Jadwal )( Tugas )           │
│  ( Belum )( Selesai )          │     │  ( Belum )( Selesai )          │
│  Tampilkan                     │     │  Tampilkan                     │  ← label, inkMuted
│  [✓ Semua    ][   Ujian      ] │     │  [   Semua   ][✓ Ujian       ] │  ← radiogroup, 48 dp
│                                │     │                                │
│  ☐ UAS Pancasila  (⬬ Ujian)    │     │  ☐ UAS Pancasila  (⬬ Ujian)    │
│    Pancasila · 16 Des 13:00    │     │    Pancasila · 16 Des 13:00    │
│    Sudah lewat, centang kalau  │     │    Sudah lewat, centang kalau  │  ← isPastExam: label 14,
│    sudah ikut                  │     │    sudah ikut                  │    inkMuted, bukan lencana
│  ☐ Laporan praktikum           │     │  ☐ UAS Kalkulus   (⬬ Ujian)    │
│    Kimia Dasar · 16 Des 23:59  │     │    Kalkulus · 18 Des 08:00     │
│    [! Terlambat]               │     │    [◔ Besok]                   │  ← due_soon dari server
│  ☐ UAS Kalkulus   (⬬ Ujian)    │     │  ☐ UAS Statistika (⬬ Ujian)    │
│    Kalkulus · 18 Des 08:00     │     │    Statistika · 21 Des 08:00   │  ← null: tanggal saja
│    [◔ Besok]                   │     │                                │
│  ☐ UAS Statistika (⬬ Ujian)    │     │                                │
│    Statistika · 21 Des 08:00   │     │                                │
│                    [ + Tugas ] │     │                    [ + Ujian ] │  ← Fab ikut saringan
└────────────────────────────────┘     └────────────────────────────────┘

Kosong, Ujian + Belum                  Kosong, Ujian + Selesai
┌────────────────────────────────┐     ┌────────────────────────────────┐
│  ( Belum )( Selesai )          │     │  ( Belum )( Selesai )          │
│  [   Semua   ][✓ Ujian       ] │     │  [   Semua   ][✓ Ujian       ] │
│                                │     │                                │
│  Belum ada ujian yang dicatat. │     │  Ujian yang sudah kamu centang │
│  [      + Tambah ujian      ]  │     │  muncul di sini.               │
│                                │     │                                │
└────────────────────────────────┘     └────────────────────────────────┘
```

**Isi dan aturan:**
- **Lencana jenis** (`KindBadge`) ada tepat setelah judul, di baris yang sama (flex-wrap). Kalau judulnya panjang atau huruf diperbesar, lencana turun ke baris berikut tanpa memotong judul. Item `tugas` tidak diberi lencana, jadi daftar pengguna lama tampil persis seperti v5.
- **Baris lencana waktu** tetap di baris ketiga seperti sekarang. Untuk ujian yang `isPastExam`, posisi itu diisi teks netral (bukan lencana). Untuk ujian lain, `TaskDeadlineBadge` tampil seperti biasa (termasuk "Segera").
- **Saringan** satu baris di bawah Belum/Selesai, berlaku di kedua tab. Mengganti saringan berarti memakai query `['study','tasks', status, kind ?? 'all']`. Data saringan lain tetap di cache, jadi bolak-balik terasa instan.
- **Fab** berganti jadi "+ Ujian" saat saringan Ujian aktif dan membuka `tugas/baru?kind=ujian`. Alasannya, orang yang sedang melihat daftar ujian hampir pasti mau menambah ujian.
- **Centang ujian** sama persis dengan tugas: satu ketukan, optimistis, baris memudar 220 ms.
- Pilihan saringan diingat selama tab Kuliah hidup (state layar), tidak disimpan ke perangkat. Setelah aplikasi ditutup, saringan kembali ke Semua.

**State:**

| State | Tampilan |
|---|---|
| Memuat pertama / ganti saringan tanpa cache | Kerangka 3 baris di bawah saringan; segmen dan saringan tetap bisa diketuk |
| Muat halaman berikutnya | "Memuat…" kecil di bawah daftar seperti sekarang; kursor dari saringan yang aktif |
| Kosong, Semua | Teks lama ("Tidak ada tugas yang menunggu. Mantap." / "Tugas yang kamu centang muncul di sini.") |
| Kosong, Ujian + Belum | "Belum ada ujian yang dicatat." + tombol primary "+ Tambah ujian" (ke `tugas/baru?kind=ujian`) |
| Kosong, Ujian + Selesai | "Ujian yang sudah kamu centang muncul di sini." tanpa tombol (sejalan dengan kosong Selesai yang lama) |
| Error jaringan | `ErrorPanel` di tempat daftar; segmen dan saringan tetap tampil supaya pengguna bisa pindah tanpa menunggu |
| `400 VALIDATION_FAILED` (`kind` tidak dikenal) | Tidak mungkin terjadi dari UI (hanya `ujian` atau tidak dikirim, K70). Kalau tetap terjadi, tampil sebagai error umum |
| Item diubah jenisnya saat saringan Ujian aktif | Setelah simpan, invalidasi prefix `['study','tasks']` (K69); item hilang dari daftar Ujian tanpa animasi khusus |

### 15.3 B1 · Tugas terdekat dengan ujian

```
│  ────────────────────────────────── │
│  Tugas terdekat                     │
│  ○ Laporan praktikum  [! Terlambat] │  ← tugas terlambat tetap paling atas
│  ○ UAS Kalkulus (⬬ Ujian) [◔ Besok] │  ← KindBadge lalu lencana tenggat
│  ○ UAS Statistika (⬬ Ujian)  21 Des │
│                         Semua tugas │
```

- Isinya dari `upcomingTasks` apa adanya (maksimal 3, urutan dari server). UAS Pancasila yang sudah lewat **tidak ada** karena server membuangnya (K61, K62), jadi Beranda tidak butuh teks "Sudah lewat".
- Judul bagian tetap "Tugas terdekat", supaya pengguna yang tidak memakai ujian tidak melihat perubahan teks. Lencananya sudah cukup membedakan.
- Di layar sempit atau huruf 200%, judul dipotong lebih dulu dengan elipsis (satu baris). Lencana jenis dan lencana waktu tidak dipotong dan boleh turun ke baris kedua.
- Ketuk baris tetap membuka K1 tab Tugas dengan saringan **Semua**. Saringan tidak dibawa dari Beranda.

### 15.4 K3 · Form dengan pilihan jenis

```
Jenis Tugas (bawaan)                   Jenis Ujian
┌────────────────────────────────┐     ┌────────────────────────────────┐
│ Batal         Tugas baru       │     │ Batal         Ujian baru       │  ← judul ikut jenis
│  Jenis                         │     │  Jenis                         │
│  [✓ Tugas     ][   Ujian     ] │     │  [   Tugas    ][✓ Ujian      ] │  ← radiogroup 48 dp (ikon ⬬ tidak di chip, lihat 21.2)
│  Judul                         │     │  Judul                         │
│  Kuis Statistika_____ 16/80    │     │  UAS Kalkulus________ 12/80    │  ← placeholder ikut jenis
│  Mata kuliah (boleh kosong)    │     │  Mata kuliah (boleh kosong)    │
│  Statistika · Sen 08:00    ▾   │     │  Kalkulus · Jum 08:00      ▾   │
│  Deadline                      │     │  Waktu ujian                   │  ← label ikut jenis
│  Rab, 16 Des ▾    23:59 ▾      │     │  Jum, 18 Des ▾    08:00 ▾      │
│  ◔ Deadline sudah lewat, tugas │     │                                │  ← teks bantu lampau
│    akan berlabel Terlambat.    │     │                                │    hanya untuk tugas
│  Catatan (boleh kosong)        │     │  Catatan (boleh kosong)        │
│  Bab 3–4_____________ 7/300    │     │  R.301, kursi 24____ 16/300    │  ← ruang/kursi di catatan
│  [       Simpan tugas       ]  │     │  [       Simpan ujian       ]  │
│  Hapus tugas                   │     │  Hapus ujian                   │  ← mode ubah
└────────────────────────────────┘     └────────────────────────────────┘
```

- **Tanda ✓ di wireframe** artinya chip terpilih (terisi `primary`, teks `onPrimary`), bukan glyph yang ikut tampil. Chip **Ujian** hanya berisi teks, tanpa ikon ⬬ (dikonfirmasi 27 Des 2026, alasan di 21.2). Ikon ⬬ tetap milik `KindBadge` di K1 dan B1.
- **Letaknya paling atas**, sebelum Judul, karena jenis menentukan label dan teks di bawahnya. Pakai `ChipGroup` (radiogroup) dua opsi sama lebar, bukan `Segmented`, karena `Segmented` berperan tablist untuk ganti tampilan, bukan isian form.
- **Nilai awal:** `tugas`. Jadi `ujian` kalau rute membawa `kind=ujian` (nilai lain diabaikan dan dianggap `tugas`, K71). Di mode ubah, nilainya dari `kind` item. `kind` selalu ikut dikirim saat simpan, jadi ujian tidak diam-diam kembali jadi tugas.
- **Ganti jenis tidak menghapus isian apa pun.** Judul, mata kuliah, waktu, dan catatan tetap. Yang berubah hanya label, placeholder, judul layar, teks bantu, dan label tombol. Validasinya sama untuk kedua jenis (judul 3–80, catatan ≤ 300).
- **Waktu lampau:** tugas tetap mendapat teks bantu kunyit. Ujian tidak mendapat teks bantu (sesuai produk 16.6). Mencatat ujian yang sudah lewat itu wajar (misalnya dicatat setelah ikut supaya rapi), dan hasilnya hanya teks netral di K1.
- **Mode ubah** boleh mengganti jenis kapan saja, termasuk untuk item yang sudah selesai. Tidak ada dialog konfirmasi, karena ganti jenis tidak menghapus data dan bisa dibalik.
- **State:** memuat (mode ubah) = kerangka form, termasuk baris jenis. Menyimpan = "Menyimpan…". `400 details.kind` tidak mungkin terjadi dari UI; kalau tetap terjadi, pesan server tampil di bawah baris Jenis. Error lain mengikuti K3 yang ada (`SCHEDULE_NOT_FOUND`, jaringan).

### 15.5 Lencana: kenapa grafit, bukan warna status

```
Lencana di satu baris (mode terang, di atas bg #E9F0EC)

 (⬬ Ujian)      latar examSoft #E3E5EA, teks/ikon exam #3D4250, tanpa garis tepi  → "jenis"
 [◔ Besok]      latar statusPendingSoft, teks statusPending                       → "waktu, segera"
 [! Terlambat]  latar statusUnpaidSoft, teks statusUnpaid                         → "waktu, masalah"
 [▭ 25 Des]     tanpa latar, garis tepi line, teks inkMuted                       → "waktu, biasa" (patungan)
```

- **Grafit pensil 2B dan bulatan LJK.** Di pekan UAS, benda yang paling lekat adalah lembar jawaban komputer dan pensil 2B. Ikon ⬬ (bulatan yang diarsir penuh) diambil dari situ, dan warnanya warna grafit: abu kebiruan gelap yang **tidak berarti mendesak atau bermasalah**. Masih satu dunia dengan tema meja belajar (stabilo, tanda margin pulpen merah, kertas karbon), dan tidak menyaingi stabilo.
- **Beda dari lencana waktu dengan tiga cara sekaligus:** hue (grafit, bukan kunyit/bata), isi ikon (bulatan terisi, bukan jam pasir/segitiga/kalender garis), dan bentuk (pil terisi tanpa garis tepi, bukan lencana netral bergaris tepi). Jadi tetap bisa dibedakan oleh pengguna buta warna dan di layar redup.
- **Kenapa perlu token baru** (pertama kali sejak v1): kalau memakai `primary` biru, lencana terlihat seperti tautan yang bisa diketuk. Kalau memakai `inkMuted` + `line`, hasilnya sama persis dengan lencana tenggat netral di Patungan. Dua token khusus ini dikunci hanya untuk `KindBadge`.
- **Mode gelap** sengaja tetap memakai latar soft (`examSoft` gelap `#2B3650`). Lencana status di mode gelap hanya teks + garis tepi, jadi bentuk "pil terisi = jenis" tetap konsisten di kedua mode.
- Kontras (dihitung 17 Des dengan rumus WCAG 2.2): `exam` di atas `examSoft` 7,96:1 (terang) dan 8,42:1 (gelap). `inkMuted` untuk teks "Sudah lewat" 6,18:1 di atas `bg` dan 7,16:1 di atas `surface`. Semuanya ≥ 4,5:1 untuk `caption` 13 sp tebal dan `label` 14 sp.

### 15.6 Keputusan desain dan alasannya

1. **Tidak ada layar baru, hanya satu pasang token baru.** Semua perubahan masuk ke K1, K3, dan B1. Token `exam`/`examSoft` dibutuhkan karena tidak ada warna netral yang belum punya arti (15.5).
2. **Ujian yang sudah lewat tampil sebagai kalimat abu, bukan lencana.** Lencana menandakan status yang perlu perhatian. Ujian yang sudah diikuti tidak butuh perhatian, cuma perlu dibereskan. Kalimat "centang kalau sudah ikut" sekaligus memberi tahu langkah berikutnya, dan tidak bikin panik seperti "Terlambat".
3. **Saringan dua chip, bukan sakelar "Ujian saja".** Mengikuti produk KLH-04c (Semua/Ujian) dan pola `ChipGroup` yang sudah ada. Dua pilihan yang terlihat lebih jelas daripada satu sakelar yang statusnya harus ditebak.
4. **Fab dan keadaan kosong ikut saringan.** Pengguna tidak perlu memilih jenis lagi di form, tepat saat mereka sedang memikirkan ujian.
5. **Judul bagian Beranda tidak diubah.** Pengguna yang tidak pernah mencatat ujian tidak melihat perubahan apa pun.
6. **Ruang ujian tetap di catatan, tapi placeholder menunjukkannya.** Produk tidak menambah field. Placeholder "Ruang, nomor kursi, bahan yang dibawa" mengarahkan kebiasaan tanpa mengubah kontrak.

### 15.7 Asumsi

1. Keadaan kosong saringan Ujian di tab Selesai memakai kalimatnya sendiri tanpa tombol. Produk hanya menulis satu keadaan kosong, dan "Belum ada ujian yang dicatat" terasa salah kalau pengguna punya ujian yang belum dicentang. Jadi kalimat produk dipakai untuk tab Belum.
2. Teks netral "Sudah lewat" hanya tampil di K1. Detail item (K3 mode ubah) tidak menampilkan label waktu apa pun, sama seperti tugas sekarang.
3. Toast, dialog hapus, judul layar, dan hint kotak centang ikut jenis (9.8). Ini perubahan teks kecil di layar yang sudah ada dan tidak menyentuh kontrak.
4. `kind=tugas` di query tidak dipakai UI (K70); desain tidak menambah opsi "Tugas saja".
5. Tanggal contoh sudah dicek ke kalender: 16 Des 2026 = Rabu, 17 Des = Kamis, 18 Des = Jumat, 21 Des = Senin.

### 15.8 Catatan untuk peran lain

- **Dimas (Mobile):**
  - Tambahkan `exam`/`examSoft` ke `shared/theme` (terang dan gelap, 2.1). Buat `KindBadge` di `shared/ui`; ikon ⬬ cukup `View` bulat 10 dp berwarna `exam`, tanpa gambar.
  - `TaskDeadlineBadge`: kalau `isPastExam(task, now)` benar, tampilkan teks netral 9.8; kalau tidak, pakai logika lama. `taskSpeech`: awali dengan "Ujian, " untuk `kind = ujian`, ganti kata "deadline" jadi "waktu ujian", dan kasus lewat sesuai 9.8.
  - `study-screen.tsx`: baris saringan `ChipGroup` di bawah `Segmented` Belum/Selesai; Fab dan keadaan kosong ikut saringan; `useTasks(status, kind?)` sesuai K69.
  - `task-form-screen.tsx`: `ChipGroup` jenis di atas Judul. Label "Deadline"/"Waktu ujian", placeholder, judul layar, tombol, toast, dan dialog hapus diambil dari 9.8. Teks bantu waktu lampau hanya untuk `tugas`. Baca param `kind` dari rute (K71).
  - B1: `KindBadge` sebelum lencana tenggat di baris Tugas terdekat.
- **Eko (Backend):** tidak ada kebutuhan desain baru. Beranda harus sudah membuang ujian yang lewat (K62), karena B1 tidak punya teks untuk kasus itu.
- **Gilang (QA), skenario UI:**
  - Pengguna lama tanpa ujian: K1 dan B1 tampil persis seperti v5.
  - Tugas terlambat diubah jadi ujian: label merah hilang, teks abu muncul.
  - Ujian lewat 1 menit: teks abu, tidak ada di Beranda. Ujian tepat +24 jam: "Besok".
  - Saringan Ujian di tab Selesai yang kosong: kalimat tanpa tombol. "+ Tambah ujian" membuka form dengan Ujian sudah terpilih.
  - Ubah ujian lalu simpan tanpa menyentuh jenis: tetap ujian. Ganti jenis tidak menghapus isian. Ubah jenis saat saringan Ujian aktif: item hilang dari daftar.
  - Pembaca layar membuka label baris dengan "Ujian".
  - Skala huruf 200%: lencana turun ke baris berikut, tidak terpotong.
  - Mode gelap: lencana tetap berbentuk pil terisi.
- **Bagus (Arsitek), bukan pemblokir:** tidak ada celah kontrak. Semua elemen layar bisa diisi dari `StudyTask.kind`, `deadlineLabel`, dan `deadline`.
- **Hendra (Keamanan):** tidak ada teks bebas baru dan tidak ada data baru yang ditampilkan. Param rute `kind` hanya memilih nilai awal form dan divalidasi ke dua nilai (K71).
- **Rina (PM):** ada satu tambahan kecil di luar teks produk, yaitu kalimat kosong untuk Ujian + Selesai (15.7 no. 1). Mohon dikoreksi kalau maksud produk berbeda.

## 16. Iterasi 2026-12-22: Lanjut anggaran bulan lalu (DPT-07)

Ringkasan letak perubahan desain untuk DPT-07a/b/c dari [`01-produk.md`](01-produk.md) bagian 17 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 15. Kontrak naik ke 1.4.1, **hanya teks**. Tidak ada layar, rute, token, atau endpoint baru.

| Fitur | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| DPT-07a Isian dari bulan lalu | D3 | 16.2, 9.9 | `budgetPrefill(current, previous)` (K79), `BudgetStatus.amount` bulan lalu |
| DPT-07b Kilas bulan lalu | D3 | 16.2, 7 `LastMonthRecap`, 9.9 | `lastMonthRecap(previous)` (K79): `totalExpense`, `amount`, `remainingBudget`, `overBudgetAmount` |
| DPT-07c Tombol "Pakai lagi" | B1, D1 | 16.3, 7 `BudgetReusePrompt`, 9.9 | `reuseOffer(current, previous)` (K79), `setBudget(month, amount)` (K74) |

Contoh di bagian ini memakai "sekarang" = **Jumat 1 Jan 2027 pukul 07.30 WIB**. Anggaran Desember 2026 = Rp1.500.000, keluar Rp1.620.000 (lebih Rp120.000). Januari belum punya anggaran. Sama dengan contoh uji arsitektur 15.7 no. 1. Tanggal sudah dicek ke kalender: 1 Jan 2027 = Jumat, 31 Des 2026 = Kamis.

### 16.1 Alur pagi 1 Januari

```mermaid
flowchart TD
  Buka["Buka KosKita 1 Jan 07.30<br/>B1 Beranda · getHomeToday"] --> Ada{"HomeSummary.budget"}
  Ada -- "ada (sudah diatur)" --> Biasa["Bagian jatah seperti biasa<br/>(tanpa request tambahan)"]
  Ada -- null --> Lalu["usePreviousBudget('2026-12')<br/>bagian jatah: kerangka ajakan"]
  Lalu -->|"200 Desember ada"| Tawar["BudgetReusePrompt<br/>'Anggaran Januari belum diatur.<br/>Desember kamu pakai Rp1.500.000.'<br/>[Pakai Rp1.500.000 lagi] [Atur sendiri]"]
  Lalu -->|"404 / gagal"| Lama["Ajakan lama<br/>[Atur anggaran]"]
  Tawar -->|"ketuk Pakai lagi<br/>setBudget('2027-01', 1.500.000)"| Simpan{"Hasil PUT"}
  Simpan -->|200| OK["Toast 'Anggaran disimpan, jatah hari ini Rp48.387'<br/>invalidasi wallet.all + home<br/>ajakan diganti angka stabilo"]
  Simpan -->|"422 bulan berganti"| Ganti["Toast 'Bulan sudah berganti…'<br/>muat ulang, ajakan digambar untuk bulan baru<br/>(tanpa PUT kedua)"]
  Simpan -->|"error lain"| Gagal["InfoBar di bawah tombol<br/>ajakan tetap, bisa dicoba lagi"]
  Tawar -->|"ketuk Atur sendiri"| D3["D3 Anggaran Januari<br/>kilas Desember (lebih Rp120.000)<br/>kolom terisi 1.500.000 + petunjuk"]
  Lama --> D3b["D3 tanpa isian dan tanpa kilas<br/>(perilaku lama)"]
  D3 -->|"ubah jadi 1.300.000 · Simpan anggaran"| OK2["Kembali + toast yang sama"]
  D3 -->|"422"| Ganti2["Toast bulan berganti + kembali"]
```

Aturan yang dipegang:
1. **Tidak ada yang tersimpan tanpa ketukan.** Angka bulan lalu hanya ditawarkan. Membuka Beranda, Dompet, atau D3 tidak pernah menulis apa pun.
2. **Kegagalan membaca bulan lalu tidak terlihat sebagai error.** Pengguna cukup melihat ajakan atau form lama. Fitur ini bantuan, bukan syarat (produk DPT-07a, arsitektur K78).
3. **Hanya satu bulan ke belakang.** Kalau Desember kosong, tidak ada pencarian ke November. Pengguna melihat perilaku lama.
4. **Mobile tidak menghitung angka.** Jatah harian di toast dari respons `setBudget`; angka kilas dari `BudgetStatus` bulan lalu.

### 16.2 D3 · Atur anggaran dengan kilas dan isian bulan lalu

```
Bulan baru, Desember ada (lebih)       Tengah bulan, Januari sudah diatur
┌────────────────────────────────┐     ┌────────────────────────────────┐
│ Batal    Anggaran Januari      │     │ Batal    Anggaran Januari      │  ← bulan dibekukan saat dibuka
│                                │     │                                │
│  Berapa jatah pengeluaranmu    │     │  Berapa jatah pengeluaranmu    │
│  bulan ini?                    │     │  bulan ini?                    │
│                                │     │                                │
│ ┊ Desember: keluar Rp1.620.000 │     │ ┊ Desember: keluar Rp1.380.000 │  ← LastMonthRecap, label 14
│ ┊ dari anggaran Rp1.500.000    │     │ ┊ dari anggaran Rp1.500.000    │    garis kiri putus-putus
│ ┊ ! (lebih Rp120.000)          │     │ ┊ (sisa Rp120.000)             │  ← over: bata tebal + !
│                                │     │                                │    under: ink, tanpa ikon
│  Anggaran bulan ini            │     │  Anggaran bulan ini            │
│  Rp 1.500.000________________  │     │  Rp 1.700.000________________  │  ← amountXL
│  ↻ Diisi dari anggaran         │     │                                │  ← petunjuk hanya saat
│    Desember. Ubah kalau perlu. │     │                                │    angka dari bulan lalu
│                                │     │  Sudah keluar Rp420.000.       │  ← totalExpense bulan ini
│  Jatah harian langsung dihitung│     │  Jatah harian langsung dihitung│
│  ulang setelah disimpan.       │     │  ulang setelah disimpan.       │
│                                │     │                                │
│  [     Simpan anggaran      ]  │     │  [     Simpan anggaran      ]  │
└────────────────────────────────┘     └────────────────────────────────┘

Desember kosong atau gagal dimuat      Memuat
┌────────────────────────────────┐     ┌────────────────────────────────┐
│ Batal    Anggaran Januari      │     │ Batal    Anggaran Januari      │
│                                │     │                                │
│  Berapa jatah pengeluaranmu    │     │  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒        │  ← kerangka judul
│  bulan ini?                    │     │                                │
│                                │     │  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒                │  ← kerangka kolom
│  Anggaran bulan ini            │     │  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒   │
│  Rp ___________________________│     │                                │
│                                │     │  (tidak ada tempat untuk kilas;│
│  Jatah harian langsung dihitung│     │   form dipasang sekaligus      │
│  ulang setelah disimpan.       │     │   setelah dua query selesai)   │
│  [     Simpan anggaran      ]  │     │                                │
└────────────────────────────────┘     └────────────────────────────────┘
```

**Isi dan aturan:**
- **Urutan:** judul pertanyaan → kilas → kolom → petunjuk → "Sudah keluar" → kalimat jatah → tombol. Kilas di atas kolom (produk DPT-07b) supaya pengguna membaca kondisi bulan lalu dulu, baru memutuskan angka. Ini sejalan dengan saran mengevaluasi bulan lalu sebelum menetapkan target (riset T33).
- **Kilas** (`LastMonthRecap`): satu kalimat `label` 14 sp yang boleh membungkus. Nominal ditulis `ink` tabular supaya angkanya menonjol dari kata-kata `inkMuted`. Bagian dalam kurung membawa nada:
  - `under`: "(sisa Rp…)" `ink` biasa, tanpa ikon, tanpa hijau. Hijau di KosKita berarti "lunas/selesai" (2.1), dan sisa anggaran bulan lalu bukan pencapaian yang perlu dirayakan dengan warna. Termasuk "sisa Rp0" (arsitektur 15.7 no. 8).
  - `over`: ikon ! + "(lebih Rp…)" `statusUnpaid` tebal, senada dengan label "Anggaran terlampaui" (produk DPT-07b). Tanpa latar `statusUnpaidSoft`, karena ini catatan, bukan error yang menghalangi.
  - Garis kiri putus-putus 2 dp `line` = bahasa visual yang sama dengan `CopyRibbon` P5: "ini dibawa dari sebelumnya". Tidak ada warna atau token baru.
- **Petunjuk kolom** memakai `helper` `AmountField` yang sudah ada, diawali ikon ↻ (ikon "Buat lagi" dari v3, artinya tetap "dari yang lama"). Tampil hanya jika `budgetPrefill().fromMonth` tidak `null`, dan **tetap tampil** walau angkanya diubah. Kalimatnya tetap benar ("Ubah kalau perlu") dan tidak berkedip saat mengetik.
- **Kolom** tetap `autoFocus` dengan kursor di akhir angka. Kilas ada di atas kolom, jadi tidak tertutup keyboard.
- **Judul** "Anggaran Januari" dibekukan saat layar dibuka (arsitektur K75). Kalau layar masih terbuka saat tengah malam, judul tidak berubah sendiri; server yang menolak lewat `422`.
- Validasi sama dengan DPT-03 (1–100.000.000), termasuk untuk angka isian.

**State:**

| State | Tampilan |
|---|---|
| Memuat | Kerangka judul + kolom (seperti sekarang). Form baru dipasang setelah query bulan ini **dan** bulan lalu selesai (K80). Kerangka tidak menyiapkan tempat untuk kilas, sama seperti bagian jatuh tempo B1 |
| Bulan ini 404, bulan lalu ada | Kilas + kolom terisi + petunjuk (wireframe kiri atas) |
| Bulan ini ada, bulan lalu ada | Kilas + kolom terisi angka bulan ini, tanpa petunjuk (kanan atas) |
| Bulan ini ada/404, bulan lalu 404 | Tanpa kilas, tanpa petunjuk. Kolom terisi angka bulan ini atau kosong (perilaku lama) |
| Bulan lalu gagal (500/timeout) | Sama dengan baris di atas. **Tidak** ada `ErrorPanel` atau `InfoBar` untuk bulan lalu (K78) |
| Bulan ini gagal | `ErrorPanel` + Coba lagi seperti sekarang (form tidak bisa dipasang tanpa tahu angka bulan ini) |
| Menyimpan | Tombol "Menyimpan…", nonaktif |
| Berhasil | Kembali + toast "Anggaran disimpan, jatah hari ini Rp…" |
| `422 MONTH_NOT_EDITABLE` | Toast "Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya." lalu kembali (K81). Layar asal sudah dimuat ulang untuk bulan baru |
| Error simpan lain | `InfoBar` tone `unpaid` di atas tombol seperti sekarang; isian tidak hilang |

### 16.3 B1 dan D1 · Ajakan dua tombol (`BudgetReusePrompt`)

```
B1 Beranda, 1 Jan 07.30                D1 Dompet, bulan Januari 2027
┌────────────────────────────────┐     ┌────────────────────────────────┐
│  Jumat, 1 Januari        (NR)  │     │  Dompet                        │
│                                │     │  ‹  Januari 2027  ›            │
│  Anggaran Januari belum diatur.│     │                                │
│  Desember kamu pakai           │     │  Anggaran Januari belum diatur.│
│  Rp1.500.000.                  │     │  Desember kamu pakai           │  ← body; nominal bodyStrong
│                                │     │  Rp1.500.000.                  │    tabular
│  [  Pakai Rp1.500.000 lagi  ]  │     │  [  Pakai Rp1.500.000 lagi  ]  │  ← primary, 48 dp
│  [       Atur sendiri       ]  │     │  [       Atur sendiri       ]  │  ← secondary, 48 dp, jarak 8
│  ────────────────────────────  │     │                                │
│  Patungan jatuh tempo          │     │  Masuk  +Rp0 …                 │  ← sisa layar tidak berubah
│  …                             │     │  ────────────────────────────  │
└────────────────────────────────┘     └────────────────────────────────┘

Sedang menyimpan                       Gagal (bukan 422)
┌────────────────────────────────┐     ┌────────────────────────────────┐
│  Anggaran Januari belum diatur.│     │  Anggaran Januari belum diatur.│
│  Desember kamu pakai           │     │  Desember kamu pakai           │
│  Rp1.500.000.                  │     │  Rp1.500.000.                  │
│  [        Menyimpan…        ]  │     │  [  Pakai Rp1.500.000 lagi  ]  │  ← aktif lagi
│  [       Atur sendiri       ]  │     │  [       Atur sendiri       ]  │
│   ↑ keduanya nonaktif (0.55)   │     │  ┌──────────────────────────┐  │
│                                │     │  │ Tidak bisa tersambung ke │  │  ← InfoBar unpaid
│                                │     │  │ server KosKita. Cek …    │  │
│                                │     │  └──────────────────────────┘  │
└────────────────────────────────┘     └────────────────────────────────┘

Berhasil (B1)
┌────────────────────────────────┐
│  Sisa jajan hari ini           │  ← fokus pembaca layar pindah ke sini
│  ▓Rp48.387▓                    │  ← stabilo muncul (tanpa animasi hitung: tidak ada nilai lama)
│  dari jatah Rp48.387 · sisa    │
│  anggaran Rp1.500.000, 31 hari │
│ ┌────────────────────────────┐ │
│ │ Anggaran disimpan, jatah   │ │  ← toast 3 detik
│ │ hari ini Rp48.387          │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

**Isi dan aturan:**
- **Tempatnya persis di tempat ajakan lama** (bagian jatah B1; bagian atas D1 bulan berjalan). Tinggi bagian bertambah satu tombol, urutan bagian lain tidak berubah.
- **Tanpa stabilo di ajakan.** Stabilo tetap milik "Sisa jajan hari ini". Begitu anggaran tersimpan, stabilo itulah yang muncul, jadi momen "jatah kembali" terasa sebagai hasil dari satu ketukan. Kalau nominal di ajakan sudah di-stabilo, momen itu hilang.
- **Dua tombol bertumpuk**, bukan berdampingan: nominal di label bisa sampai "Rp100.000.000" dan harus tetap terbaca utuh di huruf 200%. "Pakai lagi" primary di atas (aksi tercepat, sesuai target satu ketukan); "Atur sendiri" secondary bergaris di bawah.
- **Ketuk dua kali = satu request.** Selama `isPending`, tombol utama `loading` ("Menyimpan…") dan "Atur sendiri" ikut nonaktif, supaya pengguna tidak membuka D3 saat penyimpanan masih berjalan. Memakai gaya nonaktif `Button` yang sudah ada, tanpa spinner tambahan.
- **Bulan di tombol** = bulan data yang sedang tampil: B1 dari `HomeSummary.date`, D1 dari state `month` (K75). Dompet yang sedang menampilkan bulan lampau **tidak pernah** menampilkan komponen ini.
- Komponen hanya tampil jika `reuseOffer()` tidak `null`. Saat status bulan ini tidak diketahui (gagal dimuat), tidak ada tawaran simpan (arsitektur 15.7 no. 9).

**State bagian anggaran (B1 dan D1):**

| State | Tampilan |
|---|---|
| Bulan ini sudah punya anggaran | Persis seperti sekarang. Tidak ada request bulan lalu (K77) |
| Bulan ini `null`, bulan lalu sedang dimuat | Kerangka dua baris teks + satu balok tombol di tempat ajakan (bagian yang sama di kedua hasil). Ajakan lama tidak ditampilkan dulu, supaya pengguna tidak mengetuk "Atur anggaran" lalu tombolnya berubah di bawah jari |
| Bulan lalu ada | `BudgetReusePrompt` |
| Bulan lalu 404 / gagal | Ajakan lama, satu tombol "Atur anggaran" |
| Menyimpan | Tombol utama "Menyimpan…", dua tombol nonaktif |
| Berhasil | Toast; invalidasi `wallet.all` + `home`; ajakan diganti bagian jatah (B1) atau jatah + bilah anggaran (D1); fokus pembaca layar ke judul bagian |
| `422 MONTH_NOT_EDITABLE` | Toast bulan berganti; data dimuat ulang; ajakan digambar untuk bulan baru (bisa menawarkan bulan yang baru saja lewat, atau ajakan lama). Tidak ada `PUT` kedua otomatis |
| Error lain | `InfoBar` unpaid di bawah tombol (teks 9.2); tombol aktif lagi. `InfoBar` hilang saat tombol diketuk lagi |
| Seluruh B1 / D1 gagal | `ErrorPanel` layar seperti sekarang; ajakan tidak tampil |

### 16.4 Kenapa tampilannya begini

- **"Halaman kemarin di buku catatan."** Tema meja belajar dilanjutkan: anggaran bulan lalu diperlakukan seperti halaman sebelumnya di buku catatan keuangan. Garis putus-putus di kiri kilas adalah tanda "disalin dari halaman sebelumnya", sama dengan pita salinan tagihan v3, jadi pengguna yang sudah kenal "Buat lagi" langsung paham. Ikon ↻ di petunjuk juga dipinjam dari "Buat lagi".
- **Satu arti satu warna tetap terjaga.** Tidak ada token baru. Bata hanya untuk "lebih" (senada dengan "Anggaran terlampaui"). Sisa tidak hijau. Stabilo tetap satu per layar.
- **Tombol utama menyebut angkanya.** "Pakai Rp1.500.000 lagi" lebih jujur daripada "Pakai lagi" saja: pengguna tahu persis apa yang akan disimpan sebelum mengetuk, tanpa harus membaca kalimat di atasnya. Ini penting karena tombol ini langsung menyimpan tanpa dialog konfirmasi.
- **Tanpa dialog konfirmasi.** Anggaran bisa diubah lagi kapan saja lewat "Ubah" di D1 bulan berjalan, jadi dialog hanya menambah satu ketukan dan melanggar target satu ketukan produk.

### 16.5 Keputusan desain dan alasannya

1. **Dua komponen presentasi baru, nol token baru.** `BudgetReusePrompt` (dipakai B1 dan D1, satu perilaku) dan `LastMonthRecap` (D3). Semua warna dan bentuk berasal dari token dan pola yang sudah ada.
2. **Kilas tanpa hijau dan tanpa latar.** Catatan bulan lalu tidak boleh terasa seperti rapor yang menghakimi. Hanya "lebih" yang diberi warna, karena itu memang informasi yang perlu diperhatikan saat menentukan angka baru (riset T34: habis libur, anggaran sering perlu disesuaikan).
3. **Petunjuk kolom tidak hilang saat angka diubah.** Lebih sederhana untuk Dimas dan tidak berkedip. Kalimatnya tetap benar setelah diubah.
4. **Kerangka saat menunggu bulan lalu di B1/D1**, bukan ajakan lama yang kemudian berubah. Mencegah salah ketuk karena tombol berganti di bawah jari.
5. **Toast bulan berganti menyebut "belum disimpan".** Ini versi final usulan arsitektur K81 ("Bulan sudah berganti. Cek lagi anggaranmu."). Versi desain menambahkan akibatnya, supaya pengguna tidak mengira angkanya sudah tersimpan.
6. **Teks netral "Ubah item" / "Item ini sudah tidak ada." resmi masuk 9.8** (catatan non-blok Joko). Sudah ada di kode, jadi ini hanya merapikan dokumen.

### 16.6 Asumsi

1. Target sentuh tetap **48 dp** (aturan 2.3), lebih besar dari 44 pt yang disebut produk.
2. Petunjuk kolom tetap tampil walau angka diubah (16.5 no. 3). Produk tidak mengatur kapan petunjuk hilang.
3. Kilas di D3 memakai nama bulan tanpa tahun ("Desember"), sama dengan contoh produk. Bulan lalu selalu tepat satu bulan sebelum judul layar, jadi tahunnya tidak membingungkan, termasuk di Januari.
4. Setelah "Pakai lagi" berhasil, angka stabilo muncul langsung tanpa animasi hitung turun, karena sebelumnya tidak ada angka. Animasi hitung (2.3) tetap dipakai untuk perubahan karena transaksi.
5. Saat menyimpan, "Atur sendiri" ikut nonaktif. Produk hanya mengatur tombol utama; ini mencegah D3 terbuka dengan data yang sebentar lagi berubah.
6. Jatah Rp48.387 di wireframe = 1.500.000 / 31 hari dibulatkan ke bawah, hanya ilustrasi. Angka asli selalu dari server.

### 16.7 Catatan untuk peran lain

- **Dimas (Mobile):**
  - `BudgetReusePrompt` di `presentation/wallet/budget-reuse-prompt.tsx` (K82): props `month` dan `offer` (`reuseOffer`), dipakai di `AllowanceSection` B1 dan bagian atas D1. Teks persis dari 9.9. Tombol utama `loading={isPending}`, "Atur sendiri" `disabled={isPending}`, error lain `InfoBar` tone `unpaid` di bawah tombol, `422` → toast 9.9 tanpa `PUT` kedua.
  - Setelah sukses: pindahkan fokus aksesibilitas ke judul bagian jatah (`AccessibilityInfo.setAccessibilityFocus` pada ref judul) setelah data baru tergambar.
  - Saat `usePreviousBudget` masih `isPending` (dan bulan ini `null`): `Skeleton` dua baris + satu balok tombol, bukan ajakan lama.
  - D3: `LastMonthRecap` di atas `AmountField`; `helper` "↻ Diisi dari anggaran {Bulan}. Ubah kalau perlu." hanya jika `fromMonth` ada. Label aksesibel kolom sudah menyertakan helper (pola `FieldShell`). `422` → toast lalu `router.back()`.
  - `LastMonthRecap`: satu `Txt` dengan `Txt` bersarang untuk nominal (`ink`) dan bagian kurung (`statusUnpaid` tebal + "!" untuk `over`); garis kiri `borderLeftWidth 2`, `borderStyle 'dashed'`, warna `line`, `paddingLeft` 12. `accessibilityLabel` satu kalimat (9.9).
- **Gilang (QA), skenario UI:** skala huruf 200% dengan nominal Rp100.000.000 (label tombol dua baris, tidak terpotong); mode gelap (garis putus-putus kilas tetap terlihat, `line` gelap 3,7:1 di atas `surface`); pembaca layar setelah "Pakai lagi" (fokus ke "Sisa jajan hari ini", toast diumumkan); ketuk "Atur sendiri" saat menyimpan (tidak bisa); B1 saat bulan lalu lambat (kerangka, bukan ajakan lama yang berganti); D1 bulan lampau tanpa anggaran (tetap "Tidak ada anggaran di bulan ini." tanpa tombol).
- **Bagus (Arsitek):** tidak ada celah kontrak. Semua teks bisa diisi dari `BudgetStatus` bulan lalu dan respons `setBudget`. Teks toast K81 sudah final di 9.9.
- **Hendra (Keamanan):** tidak ada teks bebas atau data baru yang ditampilkan. Kilas hanya menampilkan angka milik pengguna sendiri.
- **Rina (PM):** ada dua tambahan kecil di luar teks produk: hint aksesibel kedua tombol dan toast bulan berganti (9.9), serta "Atur sendiri" ikut nonaktif saat menyimpan (16.6 no. 5). Mohon dikoreksi kalau maksud produk berbeda.

## 17. Iterasi 2026-12-24: Paket perbaikan "Bulan anggaran ikut server" (PRB-05 s.d. PRB-07)

Ringkasan letak perubahan desain dari [`01-produk.md`](01-produk.md) bagian 18 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 16. **Kontrak tetap 1.4.1.** Tidak ada layar, komponen, token, atau warna baru. Yang berubah: sumber "bulan ini" di D1 dan D3, satu param rute, satu teks toast, dan cara memilih toast setelah `422`.

| Butir | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| PRB-05 D3 membuka bulan layar asal | B1, D1 → D3 | 17.2 | param `month` (K88), `budgetMonthFromParam` (K86, K89) |
| PRB-06 Bulan server di Dompet + toast `422` jujur | D1, D3, B1 | 17.3, 17.4, 9.9 | `HomeSummary.date` lewat `useServerMonth` (K91), `monthNotEditableReason` (K87), `monthNotEditableToast` (K93) |
| PRB-07 Penjaga ketuk dua kali tidak terkunci | B1, D1, D3 (tombol simpan) | 17.5 | `createSingleFlight` (K95) |

Istilah sama dengan produk 18.5: **bulan server** = 7 karakter pertama `HomeSummary.date`; **bulan HP** = `currentMonth()` dari jam perangkat.

Contoh di bagian ini memakai dua keadaan (tanggal sudah dicek ke kalender: 1 Jan 2027 = Jumat, 31 Des 2026 = Kamis, 15 Jan 2027 = Jumat):
- **Keadaan A (jam HP telat):** server Jumat 1 Jan 2027 00.02 WIB, jam HP Kamis 31 Des 23.59. Desember Rp1.500.000, Januari belum diatur.
- **Keadaan B (jam HP kecepatan):** server Jumat 15 Jan 2027, jam HP 1 Feb 2027. Januari Rp1.700.000, Februari belum diatur.

### 17.1 Alur malam 1 Januari saat jam HP meleset (3.10)

```mermaid
flowchart TD
  Buka["Buka KosKita"] --> B1["B1 Beranda<br/>bulan = HomeSummary.date"]
  B1 -->|"Atur sendiri / Atur anggaran<br/>openBudgetForm(bulan B1)"| D3
  B1 -->|"tab Dompet"| D1{"Ringkasan Beranda<br/>tersedia?"}
  D1 -->|"ya (cache / dimuat)"| DS["D1 bulan server"]
  D1 -->|"belum / gagal"| DH["D1 bulan HP<br/>(tanpa error tambahan)"]
  DH -.->|"ringkasan datang,<br/>pengguna masih di bulan berjalan"| DS
  DS -->|"Atur sendiri / Atur anggaran / Ubah<br/>openBudgetForm(bulan D1)"| D3["D3 'Anggaran {bulan kiriman}'<br/>dibekukan saat dibuka"]
  DH -->|"openBudgetForm(bulan HP)"| D3
  D3 -->|"Simpan anggaran"| Hasil{"PUT budgets/{bulan}"}
  DS -->|"Pakai Rp… lagi"| Hasil
  B1 -->|"Pakai Rp… lagi"| Hasil
  Hasil -->|200| OK["Toast 'Anggaran disimpan, jatah hari ini Rp…'"]
  Hasil -->|"422 MONTH_NOT_EDITABLE"| Muat["Muat ulang Dompet + Beranda<br/>lalu ambil ulang bulan server"]
  Muat --> Alasan{"bulan server ><br/>bulan dicoba?"}
  Alasan -->|ya| T1["Toast 'Bulan sudah berganti,<br/>jadi anggaran belum disimpan. Cek lagi ya.'"]
  Alasan -->|"tidak (sama, lebih kecil,<br/>atau gagal dimuat)"| T2["Toast 'Anggaran belum disimpan.<br/>Tanggal di HP-mu beda dengan server,<br/>cek tanggal dan jam HP ya.'"]
  T1 --> Ulang["Layar tergambar ulang untuk bulan server<br/>tanpa PUT kedua"]
  T2 --> Ulang
```

Aturan yang dipegang:
1. **Satu layar, satu bulan yang terlihat.** Bulan di judul atau kalimat layar asal adalah bulan yang dibuka D3 dan yang dikirim ke `PUT`. Pengguna tidak pernah melihat "Januari" lalu "Desember" di ketukan berikutnya.
2. **Jam HP hanya cadangan, dan cadangan tidak pernah terlihat sebagai error.** Gagal memuat ringkasan Beranda tidak memunculkan `ErrorPanel`, `InfoBar`, atau toast di Dompet.
3. **Mobile tidak menilai boleh-tidaknya bulan.** Server tetap penjaga terakhir lewat `422`. Desain hanya memastikan pesannya jujur.
4. **Toast "Bulan sudah berganti" hanya saat bulan server benar-benar maju** melewati bulan yang dicoba (K87). Inilah inti perbaikan QA-DPT07-01.

### 17.2 PRB-05 · D3 selalu membuka bulan layar asal

```
Keadaan A, sebelum (bug QA-DPT07-03)         Keadaan A, sesudah (v8)
B1                     D3                    B1                     D3
┌──────────────────┐   ┌──────────────────┐  ┌──────────────────┐   ┌──────────────────┐
│ Jumat, 1 Januari │   │Batal  Anggaran   │  │ Jumat, 1 Januari │   │Batal  Anggaran   │
│                  │   │       Desember ✗ │  │                  │   │       Januari ✓  │
│ Anggaran Januari │   │                  │  │ Anggaran Januari │   │┊ Desember: keluar│
│ belum diatur.    │   │ Rp 1.500.000____ │  │ belum diatur.    │   │┊ … dari Rp1,5 jt │
│ [Pakai … lagi]   │   │ (angka Desember; │  │ [Pakai … lagi]   │   │ Rp 1.500.000____ │
│ [Atur sendiri]───┼──→│  simpan → 422)   │  │ [Atur sendiri]───┼──→│ ↻ Diisi dari     │
└──────────────────┘   └──────────────────┘  └──────────────────┘   │   anggaran Des.  │
                                                                    │[Simpan anggaran] │
                                                                    └──────────────────┘
```

**Isi dan aturan:**
- Tombol yang membawa bulan: B1 "Atur sendiri", B1 ajakan lama "Atur anggaran", B1 `EmptyState` "Atur anggaran" di bagian jatah, D1 "Atur sendiri", D1 ajakan lama "Atur anggaran", dan D1 "Ubah" di blok anggaran. Semua lewat satu helper `openBudgetForm(month)` (K90).
- **Tampilan D3 tidak berubah dari v7** (16.2): kilas, isian, petunjuk, dan state memuat sama persis. Yang berubah hanya bulan di judul dan di semua data turunannya.
- D3 dibuka tanpa bulan atau dengan bulan aneh (`abc`, `2027-13`, dua nilai): pakai bulan server dari cache Beranda, lalu bulan HP. **Tidak ada layar error, tidak ada toast.** Jalur ini hanya muncul dari tautan lama, jadi pengguna tidak melihat apa pun yang aneh.
- Judul tetap **dibekukan** saat dibuka (K75, K89). Tidak ada kedip judul walau cache Beranda berubah di belakang.

**State tambahan D3 (melengkapi tabel 16.2):**

| State | Tampilan |
|---|---|
| Dibuka dengan bulan sah | Judul "Anggaran {Bulan kiriman}", data bulan itu |
| Dibuka tanpa bulan / bulan tidak sah | Judul dari bulan server cache Beranda; tanpa cache, bulan HP. Tanpa pesan apa pun |
| `422`, alasan `month-changed` | Toast bulan berganti (9.9) lalu kembali |
| `422`, alasan `device-clock` | Toast tanggal HP (9.9) lalu kembali |

### 17.3 PRB-06 · D1 memakai bulan server

```
Keadaan B, sebelum (bug QA-DPT07-01)         Keadaan B, sesudah (v8)
┌────────────────────────────────┐           ┌────────────────────────────────┐
│  Dompet                        │           │  Dompet                        │
│  ‹  Februari 2027  ›        ✗  │           │  ‹  Januari 2027  ›            │  ← › nonaktif: Januari
│                                │           │                                │    = bulan berjalan server
│  Anggaran Februari belum diatur│           │  Jatah hari ini                │
│  Januari kamu pakai Rp1.700.000│           │  ▓Rp…▓  sisa                   │
│  [ Pakai Rp1.700.000 lagi ]    │  → 422 →  │  Anggaran Rp1.700.000   Ubah   │  ← Ubah → D3 "Anggaran
│  [      Atur sendiri      ]    │  toast    │  ████████░░░░░░  …% terpakai   │    Januari"
│                                │  keliru   │                                │
└────────────────────────────────┘           └────────────────────────────────┘

Ringkasan Beranda gagal dimuat (keadaan B, cadangan jam HP)
┌────────────────────────────────┐
│  Dompet                        │
│  ‹  Februari 2027  ›           │  ← tetap jalan, tanpa ErrorPanel / InfoBar
│  Anggaran Februari belum diatur│
│  Januari kamu pakai Rp1.700.000│
│  [ Pakai Rp1.700.000 lagi ]    │  ← kalau diketuk: 422 → muat ulang gagal
│  [      Atur sendiri      ]    │    → toast tanggal HP (bukan "bulan berganti")
└────────────────────────────────┘
```

**Isi dan aturan:**
- Saat bulan server datang belakangan dan beda dari bulan HP, D1 pindah ke bulan server **hanya jika** pengguna masih di bulan berjalan lama (K92). Pengguna yang sudah menggeser ke bulan lampau tidak dilempar. Kedipan kecil ini diterima (arsitektur 16.10 no. 2), karena hanya terjadi saat jam HP memang meleset.
- Saat bulan berpindah, **tanpa animasi geser khusus**: judul bulan berganti seperti ketukan ‹ ›, dan isi memakai kerangka memuat yang sudah ada. Pembaca layar mendengar judul bulan baru lewat label pemilih bulan yang sudah ada, tanpa toast tambahan.
- Label "Hari ini / Kemarin" di daftar transaksi dan batas tanggal di D2 **tidak** berubah (masih jam HP; produk 18.5, backlog 18.7 no. 3). D4 Ringkasan kategori (`summary-screen`) juga belum (arsitektur 16.9).

### 17.4 PRB-06 · Dua toast `422` yang jujur

```
month-changed (server sudah 1 Jan, ajakan      device-clock (keadaan B, muat ulang
di layar masih Desember)                        gagal, atau bulan server sama)
┌────────────────────────────────┐             ┌────────────────────────────────┐
│ …                              │             │ …                              │
│ ┌────────────────────────────┐ │             │ ┌────────────────────────────┐ │
│ │ Bulan sudah berganti, jadi │ │             │ │ Anggaran belum disimpan.   │ │
│ │ anggaran belum disimpan.   │ │             │ │ Tanggal di HP-mu beda      │ │
│ │ Cek lagi ya.               │ │             │ │ dengan server, cek tanggal │ │
│ └────────────────────────────┘ │             │ │ dan jam HP ya.             │ │
└────────────────────────────────┘             │ └────────────────────────────┘ │
                                                └────────────────────────────────┘
```

**Isi dan aturan:**
- Komponen `Toast` yang sama (bawah, live region polite), tanpa ikon dan tanpa warna status: dua-duanya bukan kesalahan pengguna dan tidak ada data yang hilang. Bata (`statusUnpaid`) tetap khusus untuk uang yang kurang atau terlambat.
- **Toast muncul setelah muat ulang selesai**, bukan sebelum. Jadi saat toast terbaca, ajakan atau blok anggaran di belakangnya sudah tergambar untuk bulan server. Jeda muat ulang (dua `GET` lokal, K93) singkat, jadi tidak perlu indikator baru; tombol tetap bergaya "Menyimpan…" sampai toast tampil supaya tidak ada celah tombol aktif tanpa umpan balik.
- Di D3, urutannya: toast tampil, lalu `router.back()` (perilaku v7). Toast milik penyedia global, jadi tetap terlihat di layar asal.
- Tidak ada `PUT` ulang otomatis ke bulan lain (K81).

**Tabel pemilihan (dari K87, untuk QA):**

| Bulan dicoba | Bulan server setelah muat ulang | Toast |
|---|---|---|
| 2026-12 | 2027-01 | Bulan sudah berganti… |
| 2026-12 | 2027-02 | Bulan sudah berganti… |
| 2027-01 | 2027-01 | Anggaran belum disimpan. Tanggal di HP-mu beda… |
| 2027-02 | 2027-01 | Anggaran belum disimpan. Tanggal di HP-mu beda… |
| 2027-02 | (gagal dimuat) | Anggaran belum disimpan. Tanggal di HP-mu beda… |

### 17.5 PRB-07 · Tombol simpan tidak pernah macet

Tidak ada perubahan tampilan. Janji ke pengguna: **setelah error apa pun, tombol "Pakai Rp… lagi" dan "Simpan anggaran" kembali aktif** (gaya normal, bukan 0,55). Ketukan kedua selama penyimpanan berjalan tetap diabaikan (16.3). Tombol yang macet memaksa pengguna menutup aplikasi; itu yang ditutup K95.

| State tombol | Tampilan |
|---|---|
| Menyimpan | "Menyimpan…", nonaktif (tidak berubah) |
| Selesai: berhasil / `422` / error lain / error tak terduga | Aktif lagi; pesan sesuai jenisnya (toast atau `InfoBar`) |

### 17.6 Aksesibilitas

1. Kedua toast `422` diumumkan lewat live region polite (pola `Toast` bagian 5). Teksnya lengkap tanpa konteks visual: akibat ("belum disimpan") lalu penyebab.
2. **Lama tampil.** `Toast` sekarang selalu 3 detik (`shared/ui/feedback.tsx`). Toast tanggal HP sekitar 88 karakter, butuh kira-kira 6 detik untuk dibaca santai. **Disarankan** (tidak wajib di iterasi ini, karena arsitektur 16 tidak merencanakannya): opsi durasi di `toast.show`, dipakai 6 detik untuk dua toast `422`. Kalau tidak dikerjakan, butir ini masuk backlog kerapian.
3. Perpindahan bulan D1 diumumkan lewat judul pemilih bulan (17.3), bukan toast tambahan, supaya tidak ada dua pengumuman bertumpuk.
4. Huruf 200%: toast tanggal HP membungkus 4–5 baris di lebar 360 dp. Tinggi toast mengikuti isi, tidak dipotong.

### 17.7 Keputusan desain dan alasannya

1. **Teks final `DEVICE_CLOCK_TOAST`: "Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya."** Dibanding usulan produk ("…coba cek tanggal dan jam HP."), "coba" dibuang dan diganti "ya" di akhir supaya nadanya sama dengan toast bulan berganti ("Cek lagi ya.") dan kalimatnya sedikit lebih pendek untuk toast 3 detik. Akibat di depan, penyebab di tengah, tindakan di akhir.
2. **Tidak menyalahkan HP pengguna.** "beda dengan server", bukan "jam HP-mu salah". Jam HP telat beberapa menit itu wajar (produk 18.4 no. 2).
3. **Dua toast tampil identik secara visual.** Bedanya cukup di kalimat. Warna atau ikon untuk salah satunya akan mengesankan tingkat bahaya berbeda, padahal akibatnya sama: belum disimpan, tidak ada yang rusak.
4. **Cadangan jam HP tidak pernah diumumkan.** Peringatan "tanggal HP-mu mungkin beda" sebelum ada penolakan akan sering salah alarm (ringkasan Beranda bisa gagal karena jaringan, bukan jam). Pesan hanya muncul saat server benar-benar menolak.
5. **Nol layar, komponen, dan token baru.** Sesuai produk 18.6 dan arsitektur 16.

### 17.8 Asumsi

1. Toast tetap 3 detik kecuali Dimas mengambil saran 17.6 no. 2.
2. Tombol tetap "Menyimpan…" sampai toast `422` tampil (17.4), mengikuti alur K93 yang menunggu muat ulang selesai sebelum memilih teks.
3. Tidak ada perubahan untuk modul Patungan dan Kuliah.
4. Wireframe "sebelum" hanya ilustrasi bug, bukan tampilan yang perlu dibuat.

### 17.9 Catatan untuk peran lain

- **Dimas (Mobile):** `DEVICE_CLOCK_TOAST = 'Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya.'` persis (titik di akhir). `MONTH_CHANGED_TOAST` tidak berubah. Tombol simpan tetap `loading` sampai `monthNotEditableToast` selesai, baru toast tampil (bisa memakai state lokal karena `isPending` mutasi sudah `false` saat helper berjalan). Saran opsional: durasi toast 6 detik untuk dua toast `422` (17.6 no. 2).
- **Gilang (QA), skenario UI:** keadaan A dan B di bagian ini; matikan backend setelah Dompet terbuka lalu ketuk "Pakai lagi" (toast tanggal HP); pembaca layar saat D1 pindah bulan (judul diumumkan, tanpa toast); huruf 200% pada toast tanggal HP (tidak terpotong); tombol aktif lagi setelah tiap jenis error.
- **Bagus (Arsitek):** tidak ada celah kontrak. Teks K94 sudah final di 9.9.
- **Hendra (Keamanan):** tidak ada teks bebas atau data baru yang ditampilkan.
- **Rina (PM):** teks toast sedikit beda dari usulan produk (17.7 no. 1). Mohon dikoreksi kalau tidak sesuai maksud.

## 18. Iterasi 2026-12-25: Jatah minggu ini (DPT-08)

Ringkasan letak perubahan desain dari [`01-produk.md`](01-produk.md) bagian 19 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 17. **Kontrak 1.5.0** (`BudgetStatus.week`, penambahan saja). Tidak ada layar, rute, komponen, token, atau warna baru. Yang berubah: satu baris teks di blok anggaran D1 dan satu baris di bagian jatah B1.

| Butir | Layar | Bagian dokumen ini | Sumber data |
|---|---|---|---|
| DPT-08b Baris "Minggu ini" di Dompet | D1 | 18.2, 9.10 | `budget.week` lewat `weekLine` + `weekRangeLabel` (K104) |
| DPT-08c Baris "Minggu ini" di Beranda | B1 | 18.3, 9.10 | `HomeSummary.budget.week` lewat `weekLine` |
| (DPT-08a backend) | tidak ada tampilan sendiri | | `findBudgetStatus` (K102) |

Istilah sama dengan produk 19.5: **minggu kalender** = Senin s.d. Minggu WIB, **potongan minggu** = bagian minggu yang jatuh di bulan anggaran. Semua angka dan tanggal dari server apa adanya (K105). Tanggal contoh sudah dicek ke kalender: 1 Jan 2027 = Jumat, 4 Jan 2027 = Senin, 27 Des 2026 = Minggu, 31 Mei 2027 = Senin.

### 18.1 Alur evaluasi minggu (3.11)

```mermaid
flowchart TD
  Buka["Buka KosKita"] --> B1["B1 Beranda<br/>Sisa jajan hari ini (stabilo)<br/>+ baris Minggu ini"]
  B1 --> W{"budget.week"}
  W -->|"null (server lama /<br/>tidak ada anggaran)"| H["Baris tidak tampil<br/>Beranda seperti v8"]
  W -->|"remaining"| R["'Minggu ini sisa Rp237.500'"]
  W -->|"over"| O["'! Lewat jatah minggu ini Rp50.000'<br/>bata"]
  W -->|"empty"| E["'Jatah minggu ini Rp0'"]
  R --> Rem["Ngerem atau lanjut jajan"]
  O --> Rem
  E --> Rem
  B1 -->|"tab Dompet"| D1["D1 Dompet bulan berjalan<br/>Minggu ini (4–10 Jan):<br/>sisa … dari … · 5 hari lagi"]
  D1 -->|"‹ bulan lalu"| DL["D1 bulan lampau<br/>week = null, baris hilang"]
  B1 -->|"+ Pengeluaran"| D2["D2 simpan"]
  D2 -->|"invalidasi home + wallet"| B1
  D1 -->|"Ubah"| D3["D3 Atur anggaran"]
  D3 -->|"PUT, respons memuat week baru"| D1
```

Momen pakai yang dibayangkan (produk T40): **Senin pagi** lihat jatah minggu baru di Beranda; **tengah minggu** sekali lirik "sisa minggu ini" sebelum jajan; **akhir minggu** buka Dompet untuk evaluasi singkat ("tinggal hari ini", sisa berapa). Tidak ada pengingat atau layar evaluasi khusus (di luar lingkup, produk 19.5).

### 18.2 D1 · Baris "Minggu ini" di blok anggaran

Contoh produk 19.5 no. 2 (Rabu 6 Jan 2027, anggaran Rp1.550.000):

```
┌────────────────────────────────┐
│  Dompet                        │
│  ‹  Januari 2027  ›            │
│                                │
│  Jatah hari ini                │  ← skala 1: hari (stabilo, tidak berubah)
│  ▓Rp…▓  sisa                   │
│                                │
│  Minggu ini (4–10 Jan)         │  ← skala 2: minggu (v9) · label 14, inkMuted
│  sisa Rp237.500 dari Rp337.500 │  ← body 16; remaining bodyStrong ink,
│  · 5 hari lagi                 │    allowance dan hari inkMuted
│                                │
│  Anggaran Rp1.550.000   Ubah   │  ← skala 3: bulan (tidak berubah)
│  ███████░░░░░░░░░  …% terpakai │
│  …                             │
└────────────────────────────────┘
```

Varian baris (bagian lain blok tidak berubah):

```
remaining (no. 2)                 pas habis (sisa 0, belum lewat)
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ Minggu ini (4–10 Jan)        │  │ Minggu ini (1–3 Jan)         │
│ sisa Rp237.500 dari Rp337.500│  │ sisa Rp0 dari Rp150.000      │
│ · 5 hari lagi                │  │ · 3 hari lagi                │
└──────────────────────────────┘  └──────────────────────────────┘
over (no. 4, Selasa 29 Des)       empty (jatah 0, minggu ini belum keluar)
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ Minggu ini (28–31 Des)       │  │ Minggu ini (4–10 Jan)        │
│ ! Lewat jatah minggu ini     │  │ Jatah minggu ini Rp0         │
│   Rp50.000          ← bata   │  │                ← inkMuted    │
│ …                            │  │ …                            │
│ Anggaran terlampaui Rp50.000 │  │ 100% terpakai                │
└──────────────────────────────┘  └──────────────────────────────┘
hari terakhir (no. 11, potongan satu hari)
┌──────────────────────────────┐
│ Minggu ini (31 Mei)          │
│ sisa Rp70.000 dari Rp100.000 │
│ · tinggal hari ini           │
└──────────────────────────────┘
```

**Isi dan aturan:**
- Letak: **di antara** jatah hari ini dan baris "Anggaran … Ubah", jarak `lg 16` di atas dan bawah (lebih lega dari `sm 8` antarbaris blok) supaya tiga skala waktu terbaca sebagai tiga anak tangga, bukan satu paragraf.
- Baris 1 `label` 14 `inkMuted`. Baris 2 `body` 16: `remaining` `bodyStrong` `ink` tabular; "sisa", "dari", allowance, dan `{hari}` `inkMuted`. Baris 2 membungkus wajar (bagian ` · {hari}` boleh pindah ke baris berikut, seperti wireframe).
- `over`: baris 2 `bodyStrong` `statusUnpaid` dengan ikon ! di depan (ikon yang sama dengan kilas "lebih" v7). **Tanpa** bagian "dari … · hari"; satu pesan saja.
- `empty`: baris 2 `body` `inkMuted`, tanpa ikon, tanpa warna status (bukan peringatan baru; sebabnya sudah terlihat di baris anggaran).
- **Tanpa stabilo, tanpa bilah kedua, tanpa tanda margin.** Stabilo tetap satu per layar (jatah hari ini); bilah tetap satu (bulan); tanda margin khusus tagihan (2.3).
- Bulan lampau (`today = null` dan `week = null`): bagian jatah dan baris minggu hilang bersama. Bulan berjalan dengan server lama (`week` tidak ada → `null` di mapper, K103): hanya baris minggu yang hilang, jatah hari ini tetap.

| State | Tampilan |
|---|---|
| Memuat | Kerangka bagian atas D1 **tidak berubah** (diganti sekaligus saat data tiba). Tidak ada balok kerangka khusus untuk baris minggu, supaya server lama tidak meninggalkan lubang |
| `week = null` | Baris tidak dirender, jarak `lg` ikut hilang |
| `remaining` / pas habis / `over` / `empty` | Lihat varian di atas dan teks 9.10 |
| Error | Tidak ada error sendiri: `week` datang bersama `getBudgetStatus`. Gagal = `ErrorPanel` blok atas yang sudah ada |
| Belum ada anggaran (`404`) | Ajakan lama / `BudgetReusePrompt` (v7), tanpa baris minggu |
| Setelah tambah/ubah/hapus transaksi atau ubah anggaran | Angka ikut data baru dari invalidasi yang sudah ada. **Tanpa animasi** (momen hitung turun tetap milik stabilo B1) |

### 18.3 B1 · Baris ringkas di bagian jatah

```
┌────────────────────────────────┐
│  Rabu, 6 Januari         (NR)  │
│                                │
│  Sisa jajan hari ini           │
│  ▓Rp…▓                         │  ← stabilo, tidak berubah
│  dari jatah Rp… · sisa         │
│  anggaran Rp…, 26 hari         │  ← kalimat jatah harian lama
│  Minggu ini sisa Rp237.500     │  ← v9 · label 14 inkMuted, nominal 700 ink
│  ────────────────────────────  │
│  Patungan jatuh tempo          │  ← bagian lain tidak berubah
│  …                             │
└────────────────────────────────┘

over (contoh no. 4)                 empty
┌──────────────────────────────┐    ┌──────────────────────────────┐
│ Rp0  (tanpa stabilo)         │    │ Rp0                          │
│ Anggaran terlampaui Rp50.000 │    │ dari jatah Rp0 · sisa …      │
│ dari jatah Rp… · sisa …      │    │ Jatah minggu ini Rp0         │
│ ! Lewat jatah minggu ini     │    │              ← inkMuted      │
│   Rp50.000          ← bata   │    └──────────────────────────────┘
└──────────────────────────────┘
```

**Isi dan aturan:**
- Satu baris, tepat di bawah kalimat jatah harian, jarak `xs 4` (masih bagian yang sama, sebelum garis pemisah). Beranda tetap ringkas: tanpa rentang tanggal, tanpa "dari …", tanpa jumlah hari. Rincian ada di D1.
- `remaining`: `label` 14 `inkMuted`, nominal Atkinson 700 `ink` tabular. `over`: `label` 14 Atkinson 700 `statusUnpaid` + ikon !. `empty`: `label` 14 `inkMuted`.
- Sengaja **lebih kecil** dari baris merah lama ("Lewat Rp… dari jatah hari ini", `bodyStrong`), supaya saat dua-duanya lewat, yang paling keras tetap urusan hari ini. Tetap terbaca karena kata "Lewat" + ikon !, bukan warna saja.
- Kondisi `over-budget` B1 (angka Rp0 tanpa stabilo + "Anggaran terlampaui"): baris minggu tetap tampil sesuai `weekLine` (biasanya `over` atau `empty`).
- `week = null`: baris tidak dirender. Kerangka memuat B1 tidak berubah (aturan "diganti sekaligus" yang sudah ada).
- Ketukan, ajakan "Atur anggaran", dan `BudgetReusePrompt` **tidak berubah** (produk DPT-08c). Baris ini bukan tombol dan tidak punya tujuan baru.

### 18.4 Dari contoh uji ke layar (untuk QA)

| Contoh (produk 19.5 / arsitektur 17.7–17.8) | D1 baris 1 | D1 baris 2 | B1 |
|---|---|---|---|
| no. 1, Jum 1 Jan 2027 | Minggu ini (1–3 Jan) | sisa Rp130.000 dari Rp150.000 · 3 hari lagi | Minggu ini sisa Rp130.000 |
| no. 2, Rab 6 Jan | Minggu ini (4–10 Jan) | sisa Rp237.500 dari Rp337.500 · 5 hari lagi | Minggu ini sisa Rp237.500 |
| no. 3, anggaran jadi Rp1.830.000 | Minggu ini (4–10 Jan) | sisa Rp307.500 dari Rp407.500 · 5 hari lagi | Minggu ini sisa Rp307.500 |
| no. 4, Sel 29 Des 2026 | Minggu ini (28–31 Des) | ! Lewat jatah minggu ini Rp50.000 | ! Lewat jatah minggu ini Rp50.000 |
| no. 5, jatah 0, keluar 30.000 | Minggu ini ({rentang}) | ! Lewat jatah minggu ini Rp30.000 | ! Lewat jatah minggu ini Rp30.000 |
| mobile 17.8 no. 5, jatah 0, belum keluar | Minggu ini ({rentang}) | Jatah minggu ini Rp0 | Jatah minggu ini Rp0 |
| no. 8, Min 27 Des 2026 | Minggu ini (21–27 Des) | sisa … dari … · tinggal hari ini | Minggu ini sisa … |
| no. 11, Sen 31 Mei 2027 | Minggu ini (31 Mei) | sisa Rp70.000 dari Rp100.000 · tinggal hari ini | Minggu ini sisa Rp70.000 |
| no. 9, bulan lampau | (tidak ada) | (tidak ada) | (B1 selalu bulan berjalan) |
| server lama tanpa `week` | (tidak ada) | (tidak ada) | (tidak ada) |

### 18.5 Kenapa tampilannya begini

- **"Tangga tiga skala waktu."** Blok anggaran D1 sekarang dibaca dari atas ke bawah seperti agenda di meja belajar: **hari** (stabilo, paling besar) → **minggu** (angka tebal ukuran isi) → **bulan** (bilah). Makin lebar rentangnya, makin tenang tampilannya. Hierarki ini sudah ada separuh (hari dan bulan); minggu cukup diselipkan di tengah, tanpa komponen baru.
- **Satu arti satu warna tetap terjaga.** Sisa tidak hijau (aturan 2.1: jajan bukan kesalahan). Bata hanya saat benar-benar lewat. `empty` sengaja abu, karena sebabnya (anggaran bulan habis) sudah terlihat di baris anggaran; dua peringatan untuk satu masalah hanya bikin cemas.
- **Rentang tanggal jujur, bukan "Sen–Min".** Minggu terpotong ("1–3 Jan", "28–31 Des", "31 Mei") langsung kelihatan pendek dari angkanya, jadi pengguna tidak heran kenapa jatah minggu pertama Januari kecil. Nama hari tidak dipakai, jadi kata "Minggu" tidak dobel arti.
- **Beranda menunjukkan sisa, bukan jatah.** Pertanyaan di Beranda adalah "masih aman nggak", jadi satu angka sisa cukup. Pertanyaan "kenapa segitu" dijawab di Dompet.

### 18.6 Keputusan desain dan alasannya

1. **Teks final D1 `remaining`: "Minggu ini ({rentang})" + "sisa {Rp} dari {Rp} · {n} hari lagi".** Sesuai usulan produk, dipecah dua baris (label + isi) supaya rentang dan angka tidak berebut satu baris di lebar 360 dp.
2. **"tinggal hari ini" saat `daysLeftInWeek` = 1** (tambahan dari usulan produk). "1 hari lagi" di hari terakhir bisa dikira masih ada besok, karena hitungannya termasuk hari ini.
3. **`over` mengalahkan `empty`**, mengikuti urutan K104 (lewat dulu, baru Rp0).
4. **Beranda juga menampilkan `empty` ("Jatah minggu ini Rp0")**, bukan disembunyikan. Satu aturan untuk dua layar lebih mudah dites dan dipahami; baris yang muncul-hilang di Beranda justru membingungkan.
5. **Tanpa animasi dan tanpa kerangka baru.** Gerak khusus tetap satu (stabilo B1, 2.3). Kerangka tidak menyiapkan baris minggu supaya klien baru dengan server lama tidak punya lubang.
6. **Nol layar, komponen, token, dan warna baru.** Baris cukup dibangun dari `Txt` dan ikon ! yang sudah ada (produk 19.6).

### 18.7 Asumsi

1. Ikon ! untuk `over` sama dengan yang dipakai `LastMonthRecap` nada `over` (v7). Kalau di kode ikon itu berupa teks "!" biasa, itu cukup.
2. Label pembaca layar butuh nama bulan penuh ("Januari") dan tanggal tanpa nol di depan. Ini format tanggal dari `weekStart`/`weekEnd`, bukan hitungan minggu, jadi tidak melanggar K105.
3. Tidak ada perubahan untuk D2, D3, D4, modul Patungan, dan Kuliah. D3 tidak menampilkan jatah minggu; toast berhasil tetap menyebut jatah hari ini.
4. Bagian jatah B1 saat ini bukan tombol di kode; "ketuk kartu tetap membuka Dompet" (produk DPT-08c) dibaca sebagai "perilaku ketuk tidak berubah". Baris minggu tidak menambah target sentuh.

### 18.8 Catatan untuk peran lain

- **Dimas (Mobile):** teks persis di 9.10. Saran: satu fungsi murni kecil `weekLineText(line, screen)` di samping `weekLine` supaya teks B1/D1 dan label pembaca layar dites tanpa render (termasuk "tinggal hari ini" saat `daysLeft` 1). Baris D1 satu elemen `accessible` dengan `accessibilityLabel` lengkap; jangan `accessibilityRole="header"`. Jarak `lg` di atas/bawah baris D1, `xs` di atas baris B1. Jangan tambah balok kerangka. Untuk `kind: 'remaining'` di D1, `weekLine` perlu juga meneruskan `weekStart`/`weekEnd` (atau layar memanggil `weekRangeLabel` langsung dari `budget.week`).
- **Gilang (QA), skenario UI:** tabel 18.4; pergantian Minggu 23.59 → Senin 00.00 WIB (tarik untuk muat ulang, rentang berganti); bulan lampau dan server lama (baris hilang tanpa lubang); B1 dengan dua baris lewat sekaligus (hari + minggu); TalkBack membaca "4 sampai 10 Januari"; huruf 200% (baris D1 membungkus, tidak terpotong); mode gelap.
- **Bagus (Arsitek):** tidak ada celah kontrak. `weekLine` (K104) cukup; teks ditambahkan di presentation atau helper domain baru.
- **Hendra (Keamanan):** tidak ada teks bebas atau input baru; semua yang tampil berupa angka dan tanggal dari server.
- **Rina (PM):** dua tambahan dari usulan produk: "tinggal hari ini" untuk hari terakhir (18.6 no. 2) dan `empty` ikut tampil di Beranda (18.6 no. 4). Mohon dikoreksi kalau tidak sesuai maksud.

## 19. Fase pematangan, Iterasi 2026-12-27: Paket pengerasan keamanan (PMT-01 s.d. PMT-06)

Ringkasan letak perubahan desain dari [`01-produk.md`](01-produk.md) bagian 20 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 18. **Kontrak 1.6.0** (penambahan respons `429` di `refreshTokens` dan `createBill`, plus deskripsi). **Fase pematangan: tidak ada fitur, layar, rute, komponen, token, warna, atau teks baru.** Bagian ini memastikan perilaku keamanan baru tampil dengan pola yang sudah ada, dan menutup satu celah pengalaman pengguna: refresh yang kena `429`/`5xx` **tidak boleh** membuat pengguna ter-logout.

| Butir | Yang dilihat pengguna | Layar | Bagian |
|---|---|---|---|
| PMT-01 deteksi reuse refresh token | Sama dengan sesi habis biasa: A1 + bilah "Sesi berakhir, silakan masuk lagi" | semua → A1 | 19.2 |
| PMT-02a/b throttle refresh | Sesi **tetap**; permintaan yang sedang jalan gagal dengan pesan `429` atau pesan gagal biasa, data lama tetap tampil | semua layar data | 19.3 |
| PMT-03 batas gagal per email | Bilah kuning `429` di A1, isian tetap, tombol tetap aktif | A1 | 19.4 |
| PMT-06 throttle buat tagihan | Bilah `429` di atas tombol P5, **isian form utuh**, tombol bisa dicoba lagi | P5 (biasa dan salinan) | 19.5 |
| PMT-04 CORS, PMT-05 helmet | Tidak ada (HP tidak mengirim `Origin`; header tidak tampil) | | |

### 19.1 Alur: dari permintaan ke layar saat token perlu diperbarui

```mermaid
flowchart TD
  Req["Layar memanggil API<br/>(muat data / simpan)"] --> R401{"Dibalas 401<br/>access token habis?"}
  R401 -->|tidak| Normal["Tampilkan hasil seperti biasa"]
  R401 -->|ya| Ref["Satu refresh untuk semua<br/>permintaan bersamaan (refreshOnce)"]
  Ref --> Hasil{"POST /v1/auth/refresh"}
  Hasil -->|"200"| Ulang["Permintaan asal diulang<br/>pengguna tidak melihat apa pun"]
  Hasil -->|"401 / 400<br/>(termasuk reuse terdeteksi, PMT-01)"| Habis["Hapus sesi → A1<br/>bilah 'Sesi berakhir, silakan masuk lagi'"]
  Hasil -->|"429 (PMT-02a)"| Sibuk["Sesi TETAP<br/>permintaan asal gagal: TOO_MANY_REQUESTS"]
  Hasil -->|"5xx"| Server["Sesi TETAP<br/>permintaan asal gagal: pesan gagal biasa"]
  Hasil -->|"jaringan putus"| Net["Sesi TETAP<br/>pesan jaringan (sudah ada)"]
  Sibuk --> Pola["Pola error bagian 5:<br/>muat → ErrorPanel / bilah tipis + Coba lagi<br/>simpan → bilah di atas tombol, isian utuh"]
  Server --> Pola
  Net --> Pola
  Pola -->|"Coba lagi / tarik muat ulang"| Req
```

Prinsipnya satu: **yang menghapus sesi hanya jawaban "token kamu tidak sah" (401/400)**. Server sibuk, server error, atau jaringan putus adalah gangguan sementara, jadi pengguna tetap di layar yang sama dengan data lamanya.

### 19.2 PMT-01 · Reuse refresh token terdeteksi

```
┌────────────────────────────────┐
│                                │
│  KosKita                       │
│  Uang bulanan, patungan, dan   │
│  deadline, di satu tempat.     │
│                                │
│ ┌────────────────────────────┐ │
│ │ ⓘ Sesi berakhir, silakan   │ │  ← InfoBar yang sudah ada (tidak berubah)
│ │   masuk lagi               │ │
│ └────────────────────────────┘ │
│  Email                         │
│  ____________________________  │
│  …                             │
└────────────────────────────────┘
```

- Tampilan **identik** dengan sesi habis biasa (bagian 5, A1). Sengaja tidak ada teks "aktivitas mencurigakan" atau "akunmu mungkin dibobol": server membalas `401` yang sama persis (produk PMT-01), jadi aplikasi memang tidak tahu bedanya, dan teks khusus akan membocorkan bahwa deteksi terpicu.
- Berlaku di semua HP milik pengguna itu. Masing-masing sampai ke A1 saat refresh berikutnya (bukan seketika; access token yang sudah terbit tetap jalan sampai habis).
- Keluar biasa (A3) **tidak berubah**: tetap ke A1 tanpa bilah.

### 19.3 PMT-02 · Refresh kena 429 atau 5xx

Tidak ada wireframe baru: tampilannya adalah pola error bagian 5 yang sudah dipakai semua layar. Contoh di D1 saat data lama ada di cache:

```
┌────────────────────────────────┐
│ ┌────────────────────────────┐ │
│ │ Terlalu banyak percobaan.  │ │  ← bilah tipis statusUnpaidSoft (bagian 5,
│ │ Tunggu sebentar lalu coba  │ │    "data lama tetap tampil")
│ │ lagi.        [Coba lagi]   │ │
│ └────────────────────────────┘ │
│  Dompet                        │
│  ‹  Desember 2026  ›           │
│  … data lama tetap tampil …    │
└────────────────────────────────┘
```

| Situasi | Tampilan |
|---|---|
| Muat pertama, belum ada cache | `ErrorPanel` di tempat konten dengan pesan sesuai kode + **Coba lagi** |
| Muat ulang / data lama ada | Bilah tipis di atas, data lama tetap tampil (pola bagian 5) |
| Aksi simpan (D2, D3, P5, P6, K2, K3, …) | Bilah pesan di atas tombol aksi seperti error simpan lain; **isian tidak dihapus**; tombol kembali aktif |
| Refresh `429` | Pesan `TOO_MANY_REQUESTS`: "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi." |
| Refresh `5xx` | Pesan cadangan yang sudah ada di `errorMessage`: "Terjadi kesalahan. Coba lagi." (atau `message` dari server bila ada) |
| Refresh jaringan putus | Pesan jaringan yang sudah ada (tidak berubah) |
| Toast berhasil, navigasi, tab | Tidak berubah. **Tidak** pindah ke A1, tidak ada bilah "Sesi berakhir" |

- Tidak ada coba ulang otomatis dan tidak ada hitung mundur. Pengguna yang memutuskan kapan mencoba lagi (WCAG 2.2.1). Batas 30/menit per IP tidak akan tersentuh pemakaian normal, jadi kondisi ini praktis hanya muncul saat ada yang aneh.
- Kenapa pesan `429` yang sama padahal pengguna "tidak mencoba apa-apa": produk 20.5 PMT-02b meminta pesan yang sudah ada, dan kalimat "tunggu sebentar lalu coba lagi" sudah memberi tindakan yang benar. Pesan khusus refresh ditunda (19.8 no. 6).

### 19.4 PMT-03 · A1 saat email terkunci

```
salah biasa (≤ 5 kali)              terkunci (percobaan ke-6, sandi benar pun)
┌──────────────────────────────┐    ┌──────────────────────────────┐
│ Email                        │    │ Email                        │
│ nadia@kampus.ac.id__________ │    │ nadia@kampus.ac.id__________ │  ← isian tetap
│ Kata sandi                   │    │ Kata sandi                   │
│ ••••••••________________ 👁  │    │ ••••••••________________ 👁  │  ← isian tetap
│┌────────────────────────────┐│    │┌────────────────────────────┐│
││ ! Email atau kata sandi    ││    ││ ◔ Terlalu banyak percobaan.││  ← nada pending (kuning),
││   salah                    ││    ││   Tunggu sebentar lalu coba││    sudah ada di kode A1
│└────────────────────────────┘│    ││   lagi.                    ││
│ [        Masuk            ]  │    │└────────────────────────────┘│
└──────────────────────────────┘    │ [        Masuk            ]  │  ← tetap aktif
                                    └──────────────────────────────┘
```

- **Pesan dan nada tidak berubah** dari A1 sekarang: `TOO_MANY_REQUESTS` → bilah nada `pending` (kuning), `INVALID_CREDENTIALS` → bilah nada `unpaid` (merah). Bilah `429` menggantikan bilah "salah", tidak ditumpuk.
- Tidak ada teks "akun dikunci", "15 menit", atau sisa percobaan. Alasannya: (1) produk PMT-03 melarang teks yang memberi tahu penyerang; (2) perilakunya sama untuk email terdaftar maupun tidak, jadi teks yang sama menjaga tidak ada celah cek email; (3) batas per IP yang lama juga memakai pesan ini, jadi dua batas itu tidak bisa dibedakan dari layar, dan memang tidak perlu.
- Isian email dan sandi **tidak dihapus**, tombol **Masuk** tetap aktif setelah respons datang. Mencoba lagi saat masih terkunci hanya memunculkan bilah yang sama (tanpa animasi goyang, tanpa getar).
- Fokus pembaca layar tidak dipindah ke kolom (ini bukan error kolom); bilah diumumkan lewat live region (19.7).
- A2 Daftar tidak ikut dihitung (produk PMT-03); `429` di A2 tetap perilaku lama.

### 19.5 PMT-06 · P5 saat tagihan terlalu banyak

```
┌────────────────────────────────┐
│ Batal        Tagihan baru      │
│  Judul                         │
│  Galon minggu 2_______  15/60  │  ← semua isian tetap
│  Total                         │
│  Rp 21.000___________________  │
│  …                             │
│  Ikut patungan          3 orang│
│  ☑ Raka            Rp7.000     │
│  ☑ Kamu            Rp7.000     │
│  ☑ Nadia           Rp7.000     │
│ ┌────────────────────────────┐ │
│ │ ◔ Terlalu banyak percobaan.│ │  ← InfoBar di atas tombol (tempat error
│ │   Tunggu sebentar lalu coba│ │    simpan P5 yang sudah ada)
│ │   lagi.                    │ │
│ └────────────────────────────┘ │
│  [      Buat tagihan        ]  │  ← aktif lagi, bisa dicoba ulang
└────────────────────────────────┘
```

- Letak dan komponen sama dengan error simpan P5 lain (`InfoBar` di atas tombol). Judul, total, pembayar, tenggat, cara bagi, peserta, dan nominal manual **tidak disentuh**; tidak ada `reset()` di jalur error.
- **Nada:** untuk `TOO_MANY_REQUESTS` pakai nada `pending` (kuning, ikon ◔), sama dengan A1. Kode P5 sekarang memakai `tone="unpaid"` untuk semua error; ubahan kecil yang disarankan: pilih `pending` khusus kode ini. Alasannya, `429` bukan kesalahan isian, dan merah di form yang isiannya benar bikin orang mencari-cari kolom yang salah. Kalau Dimas memilih tidak mengubah nada, itu bukan blok (pesannya tetap benar); cukup dicatat di laporan.
- Mode salinan (PTG-07, `dariTagihan`) sama persis: pita "Disalin dari …" tetap, isian tetap.
- Tidak ada toast, tidak keluar layar, tidak ada navigasi. Endpoint tagihan lain (tandai lunas, konfirmasi, hapus) tidak terpengaruh, jadi P6 tidak berubah.

### 19.6 Dari contoh uji ke layar (untuk QA)

| Contoh (produk 20.5) | Yang harus terlihat di HP |
|---|---|
| PMT-01 no. 1–2: reuse terdeteksi, sesi A dan B dicabut | Kedua HP: saat refresh berikutnya pindah ke A1 dengan bilah "Sesi berakhir, silakan masuk lagi". Tidak ada teks lain |
| PMT-01 no. 3: Keluar biasa | A1 tanpa bilah; HP lain tetap masuk |
| PMT-02b: refresh dibalas 429 | Tetap di layar; bilah/panel "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi." + Coba lagi; tab lain masih bisa dibuka; buka ulang aplikasi tetap masuk |
| PMT-02b: refresh dibalas 503 | Sama, pesan "Terjadi kesalahan. Coba lagi." |
| PMT-02b: refresh dibalas 401 | A1 + bilah "Sesi berakhir", **sekali** saja walau beberapa permintaan gagal bersamaan |
| PMT-03 no. 1: 5 salah lalu sandi benar | Bilah kuning `429`; email dan sandi masih terisi; tombol Masuk aktif |
| PMT-03 no. 6: email tak terdaftar | Persis sama dengan baris di atas (bandingkan tangkapan layar) |
| PMT-06: tagihan ke-21 dalam 10 menit | Bilah `429` di atas tombol P5 (kuning bila saran 19.5 diambil); semua isian utuh; ketuk lagi setelah batas lewat → toast "Tagihan dibuat" |
| Regresi alur inti (daftar → anggaran → tagihan → lunas → Beranda) | Tidak pernah melihat pesan `429` |

### 19.7 Aksesibilitas

18. **Pengerasan keamanan (v10)**: (a) Bilah `429` di A1 dan P5 adalah `InfoBar` yang sudah ada: diumumkan lewat live region, nada tidak hanya warna (ikon ◔ + kata "Terlalu banyak percobaan"). (b) Fokus **tidak** dipindah ke kolom mana pun, karena tidak ada kolom yang salah (beda dengan error validasi, butir 6). (c) Tombol aksi tetap aktif dan tetap di urutan fokus; tidak ada hitung mundur atau tombol yang terkunci waktu (WCAG 2.2.1). (d) Isian tidak dihapus, jadi pengguna tidak perlu mengetik ulang (WCAG 3.3.7 Redundant Entry). (e) Pindah ke A1 karena sesi habis tetap mengumumkan bilah "Sesi berakhir" seperti sekarang; pindah ke A1 **tidak pernah** terjadi karena `429`/`5xx` (WCAG 3.2.5: perubahan konteks hanya bila memang perlu). (f) Kontras: `statusPending` di atas `statusPendingSoft` 4,97:1 dan `statusUnpaid` di atas `statusUnpaidSoft` 4,64:1 (2.1); tidak ada pasangan warna baru.

### 19.8 Keputusan desain dan alasannya

1. **Nol teks baru.** Tiga kondisi baru (login terkunci, refresh sibuk, tagihan terlalu banyak) memakai satu pesan `TOO_MANY_REQUESTS` yang sudah ada di 9.2. Sesuai produk 20.6 dan aturan fase pematangan; teks baru berarti tes dan review baru.
2. **Reuse token = sesi habis biasa.** Membedakan tampilan justru membocorkan informasi keamanan, dan server memang membalas `401` yang sama.
3. **Hanya 401/400 yang mengeluarkan pengguna.** Ini satu-satunya perubahan perilaku layar yang terasa. Alasannya: pengerasan keamanan tidak boleh menghukum pengguna asli dengan mengetik ulang sandi gara-gara server sibuk sebentar.
4. **Nada kuning untuk `429` di P5** (saran kecil, bukan blok). Menyamakan dengan A1: kuning = "tunggu", merah = "ada yang salah". Konsisten dengan arti warna di 2.1.
5. **Tanpa hitung mundur atau tombol terkunci.** Server tidak mengirim sisa waktu untuk batas per email (dan memang tidak boleh), jadi hitung mundur akan bohong atau membocorkan. Untuk refresh dan tagihan, batasnya tidak tersentuh pemakaian normal, jadi hitung mundur cuma menambah beban.
6. **Pesan khusus refresh ditunda.** Kalimat "Terlalu banyak percobaan" saat pengguna cuma membuka Dompet terasa sedikit janggal, tapi jarang terjadi dan tindakannya tetap benar. Kalau QA atau tes di HP menemukannya membingungkan, usulan untuk paket pematangan 3 (kerapian): kalimat netral "Server sedang sibuk. Tunggu sebentar lalu coba lagi." khusus `429` dari refresh. **Tidak** dikerjakan sekarang.

### 19.9 Asumsi

1. Setelah PMT-02b, `429`/`5xx` dari refresh sampai ke layar sebagai error permintaan asal dengan kode `TOO_MANY_REQUESTS` (untuk 429) atau error tanpa kode yang dikenal (untuk 5xx), sehingga `errorMessage` yang sudah ada memilih pesan yang benar. Kalau Dimas memetakannya berbeda, yang penting pesannya sama dengan tabel 19.3.
2. Bilah tipis "data lama tetap tampil" di bagian 5 sudah berlaku untuk semua layar data; tidak ada layar yang meng-unmount data saat refetch gagal (sesuai K33 di P5).
3. Tidak ada perubahan untuk A2, A3, B1, D1–D4, P1–P4, P6, K1–K3 selain pola error umum di 19.3.

### 19.10 Catatan untuk peran lain

- **Dimas (Mobile):** (1) PMT-02b sesuai diagram 19.1: hanya `401`/`400` dari `/auth/refresh` yang memanggil `expireSession`; `429`/`5xx` membuat permintaan asal gagal dengan error biasa. (2) P5: pastikan jalur `onError` tidak me-reset form (sekarang sudah begitu, cukup dites). (3) Saran: `InfoBar` P5 pakai `tone="pending"` bila `hasCode(create.error, 'TOO_MANY_REQUESTS')`, sama dengan A1. (4) Tidak ada teks baru di `error-messages.ts`.
- **Gilang (QA):** tabel 19.6, plus: dua permintaan bersamaan yang sama-sama kena `401` hanya memunculkan **satu** pindah ke A1; huruf 200% (bilah `429` membungkus, tombol tidak tertutup); mode gelap; TalkBack membacakan bilah `429` tanpa memindah fokus.
- **Hendra (Keamanan):** A1 menampilkan teks dan nada yang sama untuk email terdaftar dan tidak terdaftar saat terkunci (19.4). Tidak ada teks yang menyebut "dikunci", durasi, atau sisa percobaan.
- **Bagus (Arsitek):** tidak ada celah kontrak. Skema `TooManyRequests` yang sudah ada cukup; layar tidak butuh header `Retry-After`.
- **Rina (PM):** dua tambahan kecil dari permintaan produk: saran nada kuning untuk `429` di P5 (19.8 no. 4) dan usulan pesan khusus refresh untuk paket kerapian (19.8 no. 6). Dua-duanya bukan fitur baru.

## 20. Fase pematangan, Iterasi 2026-12-27 #2: Smoke test ke PostgreSQL asli (PMT-07 s.d. PMT-10)

Acuan: [`01-produk.md`](01-produk.md) bagian 21 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 19. **Kontrak tetap 1.6.0.** Isi iterasi ini cuma tes backend ke database sungguhan, jadi **desain tidak berubah**: tidak ada layar, rute, token, warna, komponen, teks antarmuka, atau state baru. Produk 21.6 juga menyatakan bagian desain "tidak ada perubahan".

Bagian ini sengaja pendek. Isinya cuma satu peta: alur smoke test PMT-07 dipakai oleh layar mana. Kalau suite `npm run test:db` menemukan beda perilaku antara repository Prisma dan repository memori, Eko dan Gilang bisa langsung tahu layar mana yang ikut kena dan perlu dicek ulang di HP.

### 20.1 Dari alur smoke test ke layar

```mermaid
flowchart LR
  subgraph Smoke["Alur smoke test PMT-07 (database asli)"]
    S1["1. GET /v1/health"]
    S2["2-3. Daftar, masuk, refresh,<br/>reuse, keluar, email unik"]
    S4["4. Dompet: anggaran, transaksi,<br/>ringkasan, jatah minggu"]
    S5["5. Patungan: grup, gabung, tagihan<br/>bertenggat, porsi nol, lunas, 429"]
    S6["6. Kuliah: jadwal, tugas, ujian,<br/>saring, centang"]
    S7["7. Akses silang 403/404"]
  end
  S1 -.->|tidak ada layar| X["(dipakai panduan dan skrip saja)"]
  S2 --> A["A1 Masuk · A2 Daftar · A3 Profil<br/>+ alur sesi berakhir 19.1"]
  S4 --> D["B1 Beranda · D1 Dompet · D2 Transaksi<br/>D3 Anggaran · D4 Ringkasan"]
  S5 --> P["B1 (jatuh tempo) · P1–P6"]
  S6 --> K["B1 (deadline) · K1 · K2 · K3"]
  S7 --> E["Pola error bagian 5<br/>(bilah/panel pesan 9.2)"]
```

| Alur PMT-07 | Layar yang memakai data ini | Kalau repository Prisma berbeda dari memori, yang akan terlihat di HP |
|---|---|---|
| 1. Health | Tidak ada (aplikasi tidak memanggil `/health`) | Tidak ada di layar. Hanya mempengaruhi panduan dan skrip Indah |
| 2. Daftar → masuk → refresh → reuse → keluar | A1, A2, A3, alur 19.1 | Pengguna ter-logout tiba-tiba, atau malah tidak ter-logout setelah reuse (19.2) |
| 3. Email huruf besar/spasi, daftar ganda `409` | A1, A2 | "Email atau kata sandi salah" padahal benar, atau akun ganda. Pesan `409` di A2 tidak muncul |
| 4. Dompet (anggaran, transaksi, ringkasan, jatah minggu) | B1, D1, D2, D3, D4 | Angka jatah harian, baris "Minggu ini" (18), bilah anggaran, atau total kategori beda dari yang diharapkan. Rupiah muncul dengan pecahan atau format aneh |
| 5. Patungan (tenggat, porsi nol, lunas, konfirmasi, `429`) | B1 "Patungan jatuh tempo", P1, P4, P5, P6 | Label tenggat salah, baris peserta Rp0 tidak tampil "Lunas" (14), saldo grup meleset, atau bilah `429` di P5 (19.5) tidak pernah muncul |
| 6. Kuliah (jadwal, tugas, ujian, saring) | B1 deadline, K1, K2, K3 | Lencana "Ujian" hilang, saringan Ujian kosong padahal ada data (15) |
| 7. Akses silang | Semua layar detail (D2, P4, P6, K2, K3) lewat tautan atau ID lama | Data orang lain kebaca. Yang benar: pola error bagian 5 dengan pesan 9.2 |

### 20.2 Keputusan desain

1. **Nol perubahan.** Fase pematangan dan produk 21.6 melarang fitur baru, dan smoke test memang tidak menyentuh mobile. Tidak ada state "database bermasalah" yang perlu dibuat: kalau PostgreSQL mati, API membalas `5xx` dan layar sudah punya pola "Terjadi kesalahan. Coba lagi." (bagian 5 dan 19.3).
2. **Tidak ada layar status server di aplikasi.** `GET /v1/health` cukup dipakai skrip dan panduan. Layar khusus berarti fitur baru.
3. **Bug yang ketemu diperbaiki di backend, bukan di layar.** Kontrak tetap acuan (produk PMT-07). Kalau ada temuan, layar di tabel 20.1 cukup dicek ulang dengan daftar cek manual di paket pematangan 4. Wireframe tidak perlu diubah.

### 20.3 Catatan untuk peran lain

- **Gilang (QA) dan Eko (Backend):** kalau `npm run test:db` merah, pakai tabel 20.1 untuk menulis dampak di laporan ("layar mana yang terlihat salah"). Yang paling sensitif: angka uang (D1, B1, P6) dan baris Rp0 di P6.
- **Dimas (Mobile):** tidak ada pekerjaan dari desain.
- **Rina (PM):** tabel 20.1 bisa jadi bahan daftar cek manual di HP untuk paket pematangan 4 (butir 4 checklist 21.7).

## 21. Fase pematangan, Iterasi 2026-12-27 #2 (lanjutan): Rapikan temuan rendah dan nit (PMT-11 s.d. PMT-16)

Acuan: [`01-produk.md`](01-produk.md) bagian 22 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 20. **Kontrak tetap 1.6.0.** **Tidak ada perubahan desain**: tidak ada layar, rute, komponen, token, warna, teks antarmuka, atau state baru. Bagian ini cuma melakukan dua hal yang diminta produk 22.6: memetakan butir yang terasa di layar (PMT-11, PMT-12, PMT-16) ke tampilan yang sudah ada, dan mengonfirmasi ikon LJK di K3.

| Butir | Yang dilihat pengguna | Layar | Perubahan desain |
|---|---|---|---|
| PMT-11 hanya sandi salah dihitung gagal | Setelah server sempat error, sandi benar langsung masuk. Bilah kuning `429` (19.4) **tidak** muncul gara-gara error server | A1 | Tidak ada |
| PMT-12 layar Masuk sekali saja | A1 + bilah "Sesi berakhir, silakan masuk lagi" muncul **satu kali**, tanpa kedip atau bilah dobel, walau dua atau tiga permintaan kena `401` bersamaan | semua → A1 | Tidak ada (memenuhi baris "sekali saja" di 19.6) |
| PMT-13 pengaman tes db, PMT-14 lint, PMT-15 worker Jest | Tidak ada (hanya tes dan perkakas) | | Tidak ada |
| PMT-16 nit mobile (`WeekRow`, alias `TEXT`, `reuseOffer`) | Tidak berubah. Baris "Minggu ini" di D1 tetap satu baris teks, tidak dobel (18.2) | D1, K3 | Tidak ada |
| PMT-16 ikon LJK di K3 | Chip Ujian berisi teks saja | K3 | Wireframe 15.4 disesuaikan ke kode (21.2) |

### 21.1 Alur sesi berakhir dengan beberapa permintaan bersamaan (PMT-12)

Melengkapi diagram 19.1 di cabang "Hapus sesi". Tidak ada layar baru, ini cuma menjelaskan kenapa A1 tampil sekali.

```mermaid
flowchart TD
  P1["Permintaan 1 (mis. Beranda)"] --> E{"Refresh dibalas 401/400"}
  P2["Permintaan 2 (mis. tugas terdekat)"] --> E
  P3["Permintaan 3 (mis. jatah minggu)"] --> E
  E --> Once["expireSession: satu janji bersama<br/>(pola sama dengan refreshOnce)"]
  Once --> Hapus["Hapus token, kosongkan cache"]
  Hapus --> A1["A1 + bilah 'Sesi berakhir, silakan masuk lagi'<br/>TEPAT SATU KALI"]
  A1 -->|"masuk lagi"| Normal["Sesi baru"]
  Normal -->|"sesi berakhir lagi nanti"| E
```

```
yang benar (PMT-12)                 yang tidak boleh terjadi lagi (QA-PMT-07)
┌──────────────────────────────┐    ┌──────────────────────────────┐
│  KosKita                     │    │  KosKita                     │
│ ┌──────────────────────────┐ │    │ ┌──────────────────────────┐ │
│ │ ⓘ Sesi berakhir, silakan │ │    │ │ ⓘ Sesi berakhir, silakan │ │
│ │   masuk lagi             │ │    │ │   masuk lagi             │ │
│ └──────────────────────────┘ │    │ └──────────────────────────┘ │
│  Email                       │    │   ↑ A1 didorong dua kali:    │
│  ________________________    │    │     layar berkedip, Kembali  │
│  …                           │    │     membuka A1 lagi, bilah   │
└──────────────────────────────┘    │     dibacakan dua kali       │
                                    └──────────────────────────────┘
```

- **Satu A1, satu bilah, satu pengumuman** pembaca layar. Tombol Kembali Android di A1 tidak membuka A1 kedua.
- Isian A1 kosong seperti sesi berakhir biasa (19.2). Tidak ada teks baru.
- `429`/`5xx`/jaringan putus tetap **tidak** membawa ke A1 (19.3, PMT-02b tidak berubah).

### 21.2 Konfirmasi ikon LJK di K3 (PMT-16)

Hasil cek kode 27 Des 2026:

| Tempat | Spesifikasi lama | Yang terpasang | Status |
|---|---|---|---|
| `KindBadge` di K1 dan B1 (`shared/ui/feedback.tsx`) | Ikon ⬬ + "Ujian", teks/ikon `exam`, latar `examSoft`, pil | `View` bulat warna `exam` + teks "Ujian" di latar `examSoft`, disembunyikan dari pembaca layar | **Sesuai.** Bulatan `View` memang yang diminta 15.8 (bukan glyph, supaya bentuknya sama di semua font HP) |
| Chip jenis di K3 (`task-form-screen.tsx`, `ChipGroup`) | Wireframe 15.4 menggambar "✓ ⬬ Ujian" | Teks "Ujian" saja, tanpa ikon | **Diterima apa adanya.** Wireframe 15.4 sudah kusesuaikan ke kode |

Kenapa chip K3 **tidak** perlu ikon (jadi tidak masuk 3a dan tidak ada kerja untuk Dimas):

1. **Kontrasnya gagal.** Chip terpilih terisi `primary`. Ikon grafit di atasnya: terang `#3D4250` di `#2346A8` cuma sekitar **1,2:1**, gelap `#D4D8E0` di `#8FB0FF` sekitar **1,5:1**. Dua-duanya jauh di bawah 3:1 untuk elemen non-teks (WCAG 1.4.11). Kalau ikon diwarnai `onPrimary`, ia kehilangan arti "grafit" dan cuma jadi hiasan.
2. **Chip sudah jelas tanpa ikon.** Kata "Ujian" ada di label, judul layar ikut jadi "Ujian baru", dan label waktu jadi "Waktu ujian". Ikon tidak menambah informasi.
3. **Ikon LJK punya satu tugas:** membedakan ujian dari tugas saat **memindai daftar** (K1, B1). Di form, pengguna sedang memilih, bukan memindai.
4. **Fase pematangan.** Menambah ikon berarti mengubah `ChipGroup` bersama (dipakai juga di P5 dan D2), dan itu perubahan tampilan yang tidak perlu.

### 21.3 Dari contoh uji ke layar (untuk QA)

| Contoh (produk 22.5) | Yang harus terlihat di HP |
|---|---|
| PMT-11 no. 1: 5 kali error server lalu sandi benar | Masuk ke B1. Tidak ada bilah kuning "Terlalu banyak percobaan" |
| PMT-11 no. 2: 4 salah, 1 error, 1 salah, lalu coba lagi | Bilah kuning `429` (19.4), isian tetap, tombol Masuk aktif |
| PMT-12: dua atau tiga `401` bersamaan | A1 tampil sekali, bilah "Sesi berakhir" sekali, Kembali tidak membuka A1 kedua, TalkBack membacakan bilah sekali |
| PMT-12: masuk lagi, lalu sesi berakhir lagi | A1 + bilah muncul lagi (tidak "macet" diam) |
| PMT-16 `WeekRow` | D1 baris "Minggu ini" sama persis dengan tangkapan layar sebelum iterasi |
| PMT-16 K3 | Chip "Ujian" teks saja. Lencana ⬬ Ujian di K1 dan B1 tetap ada |

### 21.4 Keputusan desain dan alasannya

1. **Tidak ada perubahan desain.** Semua butir memperbaiki perilaku supaya cocok dengan yang sudah digambar (19.4 dan 19.6), atau merapikan kode tanpa mengubah tampilan. Sesuai aturan fase pematangan dan produk 22.6.
2. **Wireframe yang mengikuti kode, bukan sebaliknya,** untuk chip K3. Alasannya kontras (21.2 no. 1). Ini satu-satunya baris dokumen desain yang berubah di luar bagian 21.
3. **Usulan pesan khusus refresh (19.8 no. 6) tetap ditunda.** Itu teks baru, jadi kalau mau dikerjakan, tempatnya paket 3a/3c bersama teks layar lain.

### 21.5 Asumsi

1. Layar A1 dibuka dengan `router.replace` (bukan `push`), jadi setelah PMT-12 tumpukan navigasinya hanya berisi satu A1. Kalau Dimas memakai cara lain, yang penting hasilnya sama dengan tabel 21.3.
2. Tidak ada perubahan untuk A2, A3, B1, D2–D4, P1–P6, K1, K2 di iterasi ini.

### 21.6 Catatan untuk peran lain

- **Dimas (Mobile):** tidak ada pekerjaan dari desain. Chip K3 **jangan** diberi ikon (21.2). PMT-16 tidak boleh mengubah tampilan baris "Minggu ini".
- **Gilang (QA):** tabel 21.3. Untuk PMT-12, tambahkan cek manual: tekan Kembali di A1 setelah sesi berakhir, harus keluar aplikasi atau tetap di A1, bukan membuka A1 kedua.
- **Rina (PM):** catatan nit "ikon LJK di K3" ditutup di sisi desain sebagai **sesuai/diterima**, jadi tidak perlu dibawa ke 3a.
- **Joko (Tech Lead):** satu-satunya ubahan di luar bagian 21 adalah baris wireframe dan satu poin di 15.4.

## 22. Fase pematangan, Iterasi 2026-12-27 #3: Sesi dan teks aman (PMT-17 s.d. PMT-22)

Acuan: [`01-produk.md`](01-produk.md) bagian 23 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 21. **Kontrak 1.7.0** (hanya `info.version` dan empat `pattern` sesuai K154). **Tidak ada perubahan desain**: tidak ada layar, rute, komponen, token, warna, teks antarmuka, atau state baru. Produk 23.6 meminta desain mengonfirmasi dua hal, dan bagian ini menjawabnya:

1. **Pesan validasi karakter terlarang yang sudah ada dipakai untuk empat karakter baru.** Ya: "Tidak boleh berisi baris baru atau karakter tersembunyi" (9.2, 9.7, `SINGLE_LINE_MESSAGE` di `presentation/shared/single-line.ts`), dengan pola tampilan 14.2. Tidak ada teks baru.
2. **Alur PMT-17 tidak menambah layar.** Ya: yang berubah hanya *kapan* A1 muncul. Saat 401 basi datang, pengguna tetap di layar yang sedang dibuka.

> Catatan penulisan: semua karakter tak terlihat di bagian ini ditulis dengan notasi kode `U+200B` (huruf ASCII biasa), sama dengan produk 23. Contoh seperti `Wifi[U+200B]Desember` berarti kata "Wifi", lalu satu karakter U+200B, lalu "Desember". Tidak ada karakter mentah di berkas ini; untuk tes, salin bentuk escape dari arsitektur 21.6 A.

| Butir | Yang dilihat pengguna | Layar | Perubahan desain |
|---|---|---|---|
| PMT-17 401 basi | Setelah masuk lagi, pengguna **tetap di layar tujuan**. Tidak ada A1 kedua, tidak ada bilah "Sesi berakhir" susulan | semua layar data, A1 | Tidak ada (aturan alur 22.1) |
| PMT-18 penghapusan gagal | Tetap A1 + bilah "Sesi berakhir, silakan masuk lagi", bukan "Terjadi kesalahan. Coba lagi." | semua → A1 | Tidak ada |
| PMT-19 `dummyHash` | Tidak ada di layar. Backend tidak mati, jadi pengguna tidak tiba-tiba melihat pesan jaringan di semua layar | | Tidak ada |
| PMT-20 karakter terlarang tambahan | Nama/judul yang berisi U+061C, U+200B, U+2060, atau U+FEFF ditolak dengan error kolom 14.2. Data lama dirapikan seperti 14.1 | A2, A3, P2, P5 (biasa dan salinan), pesan tagih | Tidak ada (pola 14.1 dan 14.2 berlaku lebih luas) |
| PMT-21, PMT-22 | Tidak ada (skrip, dependensi, tes) | | Tidak ada |

### 22.1 Alur sesi berakhir dengan 401 basi (PMT-17, PMT-18)

Melengkapi diagram 19.1 dan 21.1 di cabang "Hapus sesi". Kuncinya satu pertanyaan tambahan: **apakah token yang dikirim request ini masih token yang tersimpan sekarang?**

```mermaid
flowchart TD
  Req["Request dikirim dengan token T<br/>(atau tanpa token)"] --> R{"Dibalas 401?"}
  R -->|tidak| Ok["Tampilkan hasil seperti biasa"]
  R -->|"401 TOKEN_EXPIRED"| Ref["Refresh (19.1, refreshOnce)"]
  Ref -->|"200"| Ulang["Request diulang"]
  Ulang -->|"401 lagi"| Cek
  Ref -->|"401/400 expired<br/>untuk refresh token R"| CekR{"Refresh token tersimpan<br/>masih R?"}
  R -->|"401 lain<br/>(UNAUTHENTICATED)"| Cek{"Access token tersimpan<br/>masih T?"}
  Cek -->|ya| Hapus["expireSession (satu janji bersama, 21.1)<br/>hapus token, kosongkan cache"]
  CekR -->|ya| Hapus
  Cek -->|"tidak / kosong<br/>(sudah masuk lagi atau sudah keluar)"| Basi["Sesi TIDAK disentuh<br/>tidak ada callback, tidak ke A1<br/>request basi ini saja yang gagal diam-diam"]
  CekR -->|tidak / kosong| Basi
  Hapus --> Gagal{"clear() atau listener<br/>melempar error? (PMT-18)"}
  Gagal -->|tidak| A1["A1 + bilah 'Sesi berakhir, silakan masuk lagi'<br/>TEPAT SATU KALI"]
  Gagal -->|"ya: error ditelan"| A1
```

Urutan waktu yang dulu salah dan sekarang benar (contoh uji produk 23.5 PMT-17 no. 1):

```
waktu ─────────────────────────────────────────────────────────────────▶

 sinyal kos lambat
 [D1 muat ringkasan, token akses-1] ············· (balasan tertahan) ·········▶ 401 untuk akses-1
 [B1 muat beranda,  token akses-1] ─▶ 401 ─▶ A1 "Sesi berakhir"
                                             │
                                             └─▶ pengguna masuk lagi ─▶ akses-2 ─▶ B1 Beranda

 DULU (QA-PMT12-02)                          SEKARANG (PMT-17)
 ┌──────────────────────────────┐            ┌──────────────────────────────┐
 │  KosKita                     │            │  Halo, Nadia                 │
 │ ┌──────────────────────────┐ │            │  Jatah hari ini Rp42.000     │
 │ │ ⓘ Sesi berakhir, silakan │ │            │  Minggu ini sisa Rp210.000   │
 │ │   masuk lagi             │ │            │  …                           │
 │ └──────────────────────────┘ │            │                              │
 │  ↑ ditendang LAGI padahal    │            │  ↑ tetap di B1. Balasan basi │
 │    baru saja masuk           │            │    untuk akses-1 diabaikan   │
 └──────────────────────────────┘            └──────────────────────────────┘
```

- **Balasan basi tidak menampilkan apa pun.** Request lama itu milik layar yang sudah ditinggalkan (cache dikosongkan saat sesi lama dihapus). Layar baru memuat datanya sendiri dengan `akses-2`. Kalau kebetulan layar yang sama masih terbuka, query-nya gagal dengan error biasa lalu dimuat ulang. Tidak perlu bilah atau toast "permintaan lama dibatalkan", karena pengguna tidak meminta apa-apa.
- **Keluar manual lalu 401 basi datang** (kasus tepi Gilang): tidak ada sesi tersimpan, jadi tidak ada callback dan tidak ada bilah "Sesi berakhir". Pengguna tetap di A1 tanpa bilah, sama dengan A3 Keluar biasa (19.2).
- **401 basi dan 401 baru datang bersamaan:** hanya 401 dari sesi yang masih tersimpan yang menghapus sesi. A1 dan bilah tetap tampil **sekali** (21.1).
- **PMT-18:** kalau penyimpanan HP menolak penghapusan token, pengguna tetap melihat A1 dengan bilah "Sesi berakhir" yang benar, bukan pesan gagal umum. Tidak ada teks baru untuk "penyimpanan bermasalah". Bila token ternyata masih tertinggal, request berikutnya dibalas 401 lagi dan jalur yang sama berjalan ulang (flag penghapusan dikosongkan), jadi pengguna tidak terjebak.
- Yang **tidak** berubah: `429`/`5xx`/jaringan putus tetap tidak membawa ke A1 (19.3). Token lama yang dicabut tetap ditolak server; yang dicegah hanya penghapusan sesi baru di HP (catatan Hendra di produk 23.6).

### 22.2 Karakter terlarang tambahan di form dan data lama (PMT-20)

Pola tampilan **sama persis** dengan 14.1 dan 14.2. Yang bertambah hanya isi daftar karakter di `hasControlChars`/`safeText` (mobile) dan `text.ts` (backend), jadi efeknya muncul otomatis di semua tempat yang sudah memakai daftar itu.

```
Form baru (A2, A3, P2, P5): tempel "Wifi[U+200B]Desember" ke Judul, ketuk Buat tagihan
┌────────────────────────────────┐
│  Judul                         │
│  WifiDesember_________  13/60  │  ← tampak normal (U+200B tak terlihat),
│  ! Tidak boleh berisi baris    │    penghitung tetap menghitungnya
│    baru atau karakter          │  ← pesan yang SUDAH ADA (14.2), statusUnpaid
│    tersembunyi                 │    fokus ke kolom, isi tidak dihapus
│  Total                         │
└────────────────────────────────┘

Data lama (A3 Profil, P5 salinan): nama/judul di server masih berisi karakter itu
┌────────────────────────────────┐
│  Batal        Tagihan baru     │
│ ┌────────────────────────────┐ │
│ │ Disalin dari Wifi Desember │ │  ← pita CopyRibbon (judul tampilan saja)
│ └────────────────────────────┘ │
│  Judul                         │
│  Wifi Desember Januari  22/60  │  ← safeText: U+200B jadi spasi, lalu dirapikan (K47)
│  Baris baru dan karakter       │  ← helper 9.7 yang SUDAH ADA, inkMuted
│  tersembunyi dari judul lama   │
│  sudah dibuang.                │
└────────────────────────────────┘
```

| Tempat | Perilaku setelah PMT-20 | Teks |
|---|---|---|
| A2 Nama panggilan, A3 Nama panggilan, P2 Nama grup, P5 Judul (biasa dan salinan) | Zod menolak sebelum kirim; `400 details.<field>` dari server tampil di tempat yang sama | "Tidak boleh berisi baris baru atau karakter tersembunyi" |
| A3 dibuka dengan nama lama berisi salah satu karakter itu | Isi kolom lewat `safeText`, helper tampil, tombol Simpan profil aktif (14.4 no. 3) | Helper A3 9.7 |
| P5 salinan dari tagihan lama berjudul berisi karakter itu | Judul awal lewat `safeText` lalu `nextMonthTitle`, helper tampil | Helper P5 9.7 |
| Pesan tagih (P6 → menu bagikan) | Nama dan judul lewat `safeText` seperti PRB-01. Contoh: judul lama `Wifi[U+200B]Desember` keluar sebagai `Wifi Desember` | Tidak berubah |
| P1, P4, kepala P6, B1 (hanya menampilkan) | Tidak dirapikan (14.4 no. 4). Karakter tak terlihat memang tidak terlihat, jadi tata letak aman | Tidak berubah |
| Nama dengan ZWJ (U+200D, mis. emoji keluarga = U+1F468 U+200D U+1F469 U+200D U+1F467) atau ZWNJ (U+200C, kata Persia/aksara India) | **Diterima** dan tampil utuh. Emoji keluarga tetap satu gambar, tidak pecah jadi tiga | Tidak ada error |

Kenapa pesan yang sama cukup:

1. Kata **"karakter tersembunyi"** di 9.7 sudah tepat menjelaskan keempat karakter ini. Justru inilah kasus paling murni: kolom kelihatan normal padahal ditolak (14.2 poin "Tempel teks multi-baris").
2. Pengguna asli hampir tidak pernah mengetik karakter ini. Biasanya ikut tertempel dari web, PDF, atau chat. Cara memperbaikinya sama: hapus lalu ketik ulang bagian itu. Pesan khusus "karakter lebar nol" malah memakai istilah teknis yang dilarang 9.7.
3. Satu pesan untuk semua karakter terlarang menjaga Zod dan server memakai teks yang sama (K49). Tes cukup menambah contoh ke daftar 13.7, tanpa string baru.

### 22.3 Dari contoh uji ke layar (untuk QA)

| Contoh (produk 23.5) | Yang harus terlihat di HP |
|---|---|
| PMT-17 no. 1: `akses-1` ditolak → A1 → masuk lagi → 401 lambat untuk `akses-1` | Tetap di B1 (atau layar tujuan). Tidak ada A1 kedua, tidak ada bilah "Sesi berakhir" susulan, TalkBack tidak membacakan apa pun |
| PMT-17 no. 2: refresh `r1` gagal `expired` setelah masuk lagi dengan `r2` | Sama dengan baris di atas |
| PMT-17 no. 3: 401 dari sesi yang masih sama | A1 + bilah "Sesi berakhir" sekali (perilaku 21.1) |
| Kasus tepi: Keluar manual, lalu 401 basi | Tetap di A1 **tanpa** bilah |
| PMT-18: penyimpanan gagal saat hapus token | A1 + bilah "Sesi berakhir, silakan masuk lagi". **Bukan** "Terjadi kesalahan. Coba lagi." |
| PMT-20: tempel nama grup `Kos[U+2060]Melati` di P2 | Error kolom 14.2, isi tetap, fokus ke kolom |
| PMT-20: nama `[U+FEFF]Nadia` (BOM di awal) di A2 | Ditolak dengan error kolom 14.2, **atau** U+FEFF terbuang `trim` dan nama tersimpan bersih sebagai "Nadia". Dua-duanya aman; lihat asumsi 22.5 no. 1 |
| PMT-20: nama `Na[U+FEFF]dia` (U+FEFF di tengah) di A2 | Pasti ditolak dengan error kolom 14.2 |
| PMT-20: nama grup dengan emoji keluarga (ZWJ) | Lolos, toast seperti biasa, emoji tampil utuh di P1 dan P4 |
| PMT-20: akun lama bernama berisi U+200B, buka A3 | Helper "Nama lamamu … Sudah dirapikan", ganti kampus saja → tersimpan, nama di server bersih |
| PMT-20: Buat lagi dari tagihan lama `Wifi[U+200B]Desember` | Judul awal "Wifi Desember Januari", helper "sudah dibuang", bisa langsung disimpan |

### 22.4 Keputusan desain dan alasannya

1. **Nol layar dan nol teks baru.** Sesuai aturan fase pematangan dan produk 23.10 ("tidak ada layar, field, endpoint, atau teks baru").
2. **401 basi gagal diam-diam, tanpa pemberitahuan.** Request itu milik sesi yang sudah ditinggalkan pengguna. Memberi tahu soal sesuatu yang tidak bisa dan tidak perlu ditindaklanjuti cuma menambah kebingungan (dan bisa terbaca seperti "aplikasi error" saat Lead PM tes di HP).
3. **PMT-18 memilih pesan yang benar, bukan pesan yang jujur soal penyimpanan.** Bagi pengguna, yang terjadi memang "sesi berakhir". Gangguan penyimpanan HP adalah urusan internal yang tidak punya tindakan di sisi pengguna.
4. **Empat karakter baru masuk pola lama, termasuk perapian data lama.** Tanpa perapian, akun lama yang namanya berisi U+200B tidak bisa menyimpan Profil sama sekali (alasan 14.3 no. 6 berlaku lagi). Karena jalurnya berbasis daftar karakter yang sama, ini terjadi otomatis tanpa kode layar baru.
5. **ZWJ dan ZWNJ dilindungi secara eksplisit di daftar cek QA.** Emoji keluarga atau pasangan di nama grup kos umum dipakai. Kalau ikut terlarang, kesannya aplikasi menolak nama yang wajar.

### 22.5 Asumsi

1. `String.prototype.trim` di JavaScript membuang U+FEFF (termasuk whitespace menurut spesifikasi ECMAScript), jadi U+FEFF **di awal atau akhir** nama mungkin sudah terbuang oleh `trim` sebelum dicek, dan nama itu **lolos dalam keadaan bersih**, bukan ditolak. Dari sisi pengguna ini aman: karakternya hilang, nama tampil normal, dan tidak ada pemalsuan. Yang pasti ditolak adalah U+FEFF **di tengah** teks. Bagaimana `trim` di backend (class-validator/transform) dan pattern kontrak memperlakukannya diputuskan Bagus dan Eko. Desain menerima dua-duanya (ditolak dengan error 14.2, atau dibuang diam-diam), asalkan **mobile dan backend sama**.
2. Penghitung karakter (`13/60`) tetap menghitung karakter tak terlihat, seperti sekarang. Tidak diubah: penghitung jujur terhadap isi kolom, dan pesan error sudah menjelaskan masalahnya.
3. Tidak ada perubahan untuk B1, D1–D4, P1, P3, P4, P6, K1–K3 selain efek tidak langsung PMT-17 (tidak lagi ditendang ke A1 setelah masuk lagi).

### 22.6 Catatan untuk peran lain

- **Dimas (Mobile):** tidak ada pekerjaan tampilan. Jangan menambah toast, bilah, atau log yang terlihat untuk 401 basi (22.4 no. 2). `SINGLE_LINE_MESSAGE` tidak diubah.
- **Gilang (QA):** tabel 22.3. Tambahkan cek manual di HP untuk paket pematangan 4: masuk, aktifkan mode pesawat sebentar saat Dompet memuat, biarkan sesi berakhir, masuk lagi, matikan mode pesawat → tetap di layar tujuan.
- **Bagus (Arsitek) dan Eko (Backend):** mohon konfirmasi perlakuan U+FEFF di ujung teks (22.5 no. 1) supaya contoh uji "BOM di awal nama ditolak" (produk 23.6, catatan untuk Gilang) sesuai dengan yang benar-benar terjadi. Bukan blok desain.
- **Hendra (Keamanan):** perapian data lama tetap hanya di form HP (14.5), dan pesan tagih sudah menetralkan keempat karakter baru lewat `safeText`.
- **Rina (PM):** peta 22.1 dan skenario mode pesawat di atas bisa dipakai di daftar cek manual butir 4. Usulan pesan khusus refresh (19.8 no. 6) tetap ditunda.

## 23. Fase pematangan, Iterasi 2026-12-28 #4: Sesi tuntas dan Beranda/Dompet ikut tanggal server (PMT-23 s.d. PMT-29)

Acuan: [`01-produk.md`](01-produk.md) bagian 24 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 22 (K165 s.d. K178). **Kontrak tetap 1.7.0.** **Tidak ada layar, rute, komponen, token, warna, atau teks antarmuka baru.** Yang berubah hanya *sumber tanggal* beberapa label, *lama tampil* dua toast yang sudah ada, dan *kapan* fokus pindah di P5.

> Catatan nama layar: produk 24 menyebut Ringkasan sebagai "D2 Ringkasan". Di dokumen desain, layar itu **D4 Ringkasan kategori** (`ringkasan/[month]`, bagian 4). D2 di desain adalah Form transaksi. Bagian ini memakai ID desain.
>
> Catatan penulisan: karakter tak terlihat ditulis sebagai notasi `U+200B` (huruf ASCII biasa), sama dengan bagian 22. Tidak ada karakter mentah di berkas ini.

### 23.1 Konfirmasi desain yang diminta (produk 24.6, arsitektur 22.7 langkah A)

| # | Yang diminta | Keputusan desain | Alasan |
|---|---|---|---|
| 1 | Durasi dua toast `422` (`MONTH_CHANGED_TOAST`, `DEVICE_CLOCK_TOAST`) | **Dikonfirmasi 6 detik** (`TOAST_LONG_MS = 6000`, K174). Toast lain tetap 3 detik. | Toast jam HP ±88 karakter, toast bulan berganti ±64 karakter. Dengan laju baca santai sekitar 200 kata/menit plus waktu melirik ke bawah layar, 3 detik tidak cukup (17.6 no. 2). 6 detik masih di bawah batas yang terasa "toast nyangkut". Keduanya membawa kabar **angka belum tersimpan**, jadi lebih penting dibaca utuh daripada toast "berhasil". |
| 2 | Param bulan D3 di luar bulan berjalan ±1 | **Dikonfirmasi diam-diam memakai bulan berjalan, tanpa toast** (K173). Judul D3 langsung menunjukkan bulan yang benar ("Anggaran Desember"). | Param seperti itu hanya datang dari tautan lama atau tautan yang diketik tangan, bukan dari tombol di aplikasi. Pengguna tidak meminta bulan itu secara sadar, jadi toast "bulan tidak tersedia" cuma membingungkan. Judul layar sudah jadi penanda yang jujur. Perilakunya sama dengan param tidak sah sekarang (v8). |
| 3 | Fokus Judul P5 | **Dikonfirmasi: fokus pindah ke Judul di setiap percobaan Simpan yang gagal karena judul**, termasuk percobaan kedua dengan error yang sama (K177). | Aturan bagian 5 dan 8 no. 6 ("setelah submit gagal, fokus ke field error pertama") berlaku per percobaan, bukan per perubahan teks error. Bagi pengguna TalkBack, kalau fokus tidak pindah, ketukan kedua terasa tidak terjadi apa-apa. |
| 4 | Cabang undangan tanpa nama grup (K176) | **Dikonfirmasi:** "Gabung grup di KosKita pakai kode K7QX2M". Ini bukan teks baru: kalimat lama dengan satu nama kosong dibuang, jadi tidak ada spasi ganda. | Nama yang tinggal kosong setelah `safeText` hanya mungkin dari data sangat lama (grup bernama karakter tersembunyi saja). Lebih baik kalimat utuh tanpa nama daripada "Gabung grup  di KosKita". |

### 23.2 Yang dilihat pengguna per butir

| Butir | Yang dilihat pengguna | Layar | Perubahan desain |
|---|---|---|---|
| PMT-23 refresh lama berhasil | HP yang dipinjam teman: setelah teman masuk sebagai akun B, layar **selalu** menampilkan dan memakai akun B. Tekan Keluar saat sinyal lemot: tetap keluar, tidak "hidup lagi" | semua layar data, A1, A3 | Tidak ada. Request lama gagal diam-diam (aturan 22.4 no. 2) |
| PMT-24 GET helper 422 gagal | Beranda **tetap menampilkan data terakhir** (tidak berubah jadi `ErrorPanel`). Toast tetap "Bulan sudah berganti…" kalau muat ulang sudah dapat bulan baru | B1, D1, D3 | Tidak ada |
| PMT-25 tanggal server aneh | Tidak terlihat. Kalau server mengirim tanggal tidak sah, layar memakai jam HP tanpa pesan apa pun | B1, D1, D3, D4 | Tidak ada |
| PMT-26 hari ini dari server | Label **Hari ini/Kemarin** di D1, batas picker dan nilai awal tanggal di D2, dan bulan awal D4 sama dengan tanggal Beranda walau jam HP meleset | D1, D2, D4 | Tidak ada teks baru (23.3) |
| PMT-27 param bulan ±1, toast 6 detik | D3 dari tautan aneh membuka bulan berjalan; dua toast `422` tampil 6 detik | D3, B1, D1 | Durasi toast (23.4) |
| PMT-28 nit layar lama | Pesan undangan dengan nama grup lama yang bersih; fokus Judul di P5 tiap gagal | P2, P4, P5 | Tidak ada teks baru |
| PMT-29 tes dan dokumen | Tidak ada | | Tidak ada |

### 23.3 Satu sumber "hari ini" untuk Dompet (PMT-26)

```mermaid
flowchart TD
  H["useServerMonth() = HomeSummary.date<br/>(cache yang sama dengan Beranda)"] --> V{"isValidIsoDate?<br/>(K169)"}
  V -->|ya| S["hari ini = tanggal server"]
  V -->|"belum datang / gagal / tidak sah"| J["hari ini = jam HP<br/>tanpa ErrorPanel, tanpa toast"]
  S --> L["D1: label Hari ini / Kemarin"]
  J --> L
  S --> F["D2: batas picker + nilai awal tanggal (transaksi baru)"]
  J --> F
  S --> M["D4: bulan awal (resolveCurrentMonth + summaryStartMonth)"]
  J --> M
```

Contoh jam HP salah (produk 24.5 PMT-26 no. 1 dan 2): jam HP `27 Des`, server `28 Des`.

```
D1 Dompet                              D2 Catat transaksi (baru)
DULU (jam HP)       SEKARANG (server)  DULU (jam HP 30 Des)     SEKARANG (server 28 Des)
┌──────────────────┐┌──────────────────┐┌──────────────────────┐┌──────────────────────┐
│ Senin, 28 Des    ││ Hari ini         ││ Tanggal              ││ Tanggal              │
│ Makan  −Rp15.000 ││ Makan  −Rp15.000 ││ Hari ini, 30 Des  ▾  ││ Hari ini, 28 Des  ▾  │
│ Hari ini   ← 27  ││ Kemarin          ││  ↑ 29 dan 30 Des     ││  ↑ 29 dan 30 Des     │
│ Galon  −Rp6.000  ││ Galon  −Rp6.000  ││    bisa dipilih,     ││    tidak bisa dipilih│
│ ↑ beda dengan    ││ ↑ sama dengan    ││    server menolak    ││    (maks = 28 Des)   │
│   Beranda        ││   Beranda        ││    DATE_IN_FUTURE    ││                      │
└──────────────────┘└──────────────────┘└──────────────────────┘└──────────────────────┘
```

| Layar | Aturan tampilan | Teks |
|---|---|---|
| D1 grup tanggal | Tanggal transaksi = hari ini (server) → "Hari ini"; = hari ini −1 → "Kemarin"; selain itu format 9 ("Senin, 23 Nov"). Transaksi bertanggal **setelah** hari ini server (dicatat dulu saat jam HP maju) tampil dengan format tanggal biasa, tanpa label khusus | Tidak berubah (9, baris "Hari ini" dan "Kemarin") |
| D2 picker (baru dan ubah) | Tanggal paling akhir = hari ini (server). Batas bawah dan aturan DPT-01 lain tidak berubah | "Hari ini, 28 Des" di kolom tanggal memakai hari ini yang sama |
| D2 nilai awal (baru saja) | Kalau tanggal server datang setelah form dibuka dan pengguna **belum menyentuh** kolom tanggal, kolom ikut menyesuaikan diam-diam (K171). Sudah disentuh, atau mode ubah: tidak pernah diubah | Tidak ada pemberitahuan. Perubahan hanya terjadi dalam detik pertama dan nilainya justru jadi benar |
| D4 | Bulan awal = bulan server (param `month` sah dan tidak melewati bulan server tetap dipakai). Tombol › nonaktif di bulan server. Ikut pindah bulan hanya kalau masih di bulan berjalan (K92, sama dengan D1) | Judul "Ringkasan Desember" |

- **Tidak ada indikator "memakai jam HP".** Jam HP hanya cadangan dan cadangan tidak pernah terlihat sebagai error (17.3 no. 2). Menampilkan "tanggal belum pasti" ke pengguna cuma menimbulkan curiga pada aplikasi, padahal server tetap memvalidasi.
- **Lompatan label saat tanggal server datang.** Kalau D1 dibuka dengan cache Beranda kosong dan jam HP meleset, label bisa berganti sekali (misalnya dari "Kemarin" ke "Hari ini") setelah ringkasan datang. Ini diterima: hanya sekali, tanpa geser tata letak (tinggi baris label sama), dan biasanya cache Beranda sudah terisi karena B1 tab pertama.

### 23.4 Toast `422` 6 detik (PMT-27)

```
D3 → Simpan → 422 → kembali ke D1
┌────────────────────────────────┐
│  Dompet                        │
│  ‹  Januari 2027  ›            │  ← layar asal sudah bulan server
│  …                             │
│ ┌────────────────────────────┐ │
│ │ Bulan sudah berganti, jadi │ │  ← Toast yang sama (komponen Toast),
│ │ anggaran belum disimpan.   │ │    hanya tampil 6 detik, bukan 3
│ │ Cek lagi ya.               │ │
│ └────────────────────────────┘ │
│                 [ + Transaksi ]│  ← tetap bisa diketuk
└────────────────────────────────┘
```

- Komponen, posisi, warna, dan teks toast **tidak berubah** (bagian 7 `Toast`, 9.9). Hanya lamanya.
- Pembaca layar tetap membacakan sekali lewat `accessibilityLiveRegion="polite"`; durasi lebih panjang tidak membuat dibacakan dua kali.
- Toast lain (berhasil simpan, hapus, salin kode, dan seterusnya) tetap 3 detik. Alasannya: toast berhasil hanya menegaskan hal yang sudah terlihat; toast `422` membawa kabar yang tidak terlihat di layar (angka belum tersimpan).
- Kalau dua toast muncul berurutan, pola yang ada tetap berlaku (toast baru menggantikan yang lama). Tidak ada antrean baru.

### 23.5 Param bulan D3 di luar ±1 (PMT-27)

```mermaid
flowchart LR
  P["/anggaran?month=X"] --> C["bulan berjalan = bulan server<br/>(cadangan jam HP)"]
  C --> Q{"X bulan sah dan<br/>berjalan−1 ≤ X ≤ berjalan+1?"}
  Q -->|ya| D3a["D3 untuk bulan X<br/>(server yang memutuskan, 422 → toast 23.4)"]
  Q -->|"tidak / tidak sah"| D3b["D3 untuk bulan berjalan<br/>tanpa toast, judul 'Anggaran Desember'"]
```

| Bulan server | Param | D3 yang terbuka |
|---|---|---|
| Desember 2026 | `2026-11`, `2026-12`, `2027-01` | Bulan sesuai param |
| Desember 2026 | `2026-10`, `2027-02`, `2030-01`, `2026-13`, `abc` | Desember 2026 |
| Januari 2027 (lewat tahun) | `2026-12` | Desember 2026 |

### 23.6 PMT-23 dari sisi layar

Melengkapi diagram 22.1 dengan cabang "refresh berhasil tapi sesi sudah berganti" (arsitektur 22.3).

```
HP dipinjam teman kos, sinyal lemot
waktu ─────────────────────────────────────────────────────────────────▶
 Nadia (akun A) di D1, token habis ─▶ refresh rA1 dikirim ······· (lambat) ·······▶ server: OK, {akses-A2, rA2}
 Nadia tekan Keluar (A3) ─▶ A1 ─▶ Bima masuk (akun B) ─▶ B1 "Halo, Bima"
                                                                     │
 DULU (QA-PMT17-01)                         SEKARANG (PMT-23)        ▼
 ┌──────────────────────────────┐           ┌──────────────────────────────┐
 │  Halo, Bima                  │           │  Halo, Bima                  │
 │  Jatah hari ini Rp35.000     │           │  Jatah hari ini Rp35.000     │
 │  ↑ nama Bima, tapi request   │           │  ↑ nama Bima, request juga   │
 │    berikutnya jalan sebagai  │           │    sebagai Bima. Token Nadia │
 │    Nadia (bisa lihat dan     │           │    hasil refresh lama        │
 │    ubah dompet Nadia)        │           │    dibuang, tanpa pesan      │
 └──────────────────────────────┘           └──────────────────────────────┘
```

| Situasi | Yang terlihat |
|---|---|
| Masuk sebagai akun lain selagi refresh lama berjalan | Tetap di layar akun baru. Tidak ada A1 kedua, bilah, atau toast. Data yang tampil dan data yang diubah milik akun baru |
| Keluar selagi refresh lama berjalan | Tetap di A1 tanpa bilah (sama dengan Keluar biasa, 19.2). Membuka ulang aplikasi tetap di A1 |
| Keluar lalu masuk lagi ke **akun yang sama** selagi refresh lama berjalan | Tetap masuk dengan sesi baru. Tidak terlihat bedanya, dan tidak ditendang ke A1 |
| Refresh biasa dari sesi yang sama | Tidak berubah: pengguna tidak melihat apa pun, request jalan lagi sekali |

Kalau ternyata `SESSION_EXPIRED` dari request lama sempat tampil sebagai bilah atau pesan di layar akun baru, itu **temuan** (arsitektur 22.10 no. 3). Desain yang benar: tidak tampil apa pun.

### 23.7 Pesan undangan dan fokus Judul (PMT-28)

```
P2/P4 → Bagikan (nama grup lama di server: Kos[U+200B]Melati)
Teks yang dikirim ke menu bagikan:
  DULU:      "Gabung grup KosMelati di KosKita pakai kode K7QX2M"   ← tampak menempel
  SEKARANG:  "Gabung grup Kos Melati di KosKita pakai kode K7QX2M"  ← safeText (K47)
  Nama habis setelah dirapikan:
             "Gabung grup di KosKita pakai kode K7QX2M"
```

```
P5 · ketuk Buat tagihan dua kali dengan Judul kosong
┌────────────────────────────────┐
│  Judul                         │
│  ▌___________________   0/60   │  ← fokus + keyboard di sini SETIAP kali
│  ! Judul wajib diisi           │    gagal, bukan hanya yang pertama
│  Total                         │
│  Rp 120.000                    │
│  [      Buat tagihan        ]  │
└────────────────────────────────┘
```

- Kartu kode undangan (`InviteCode`) di layar tetap menampilkan nama grup apa adanya (14.4 no. 4). Yang dirapikan hanya **teks yang keluar** dari aplikasi lewat menu bagikan, sama dengan pesan tagih (PRB-01).
- Fokus Judul juga berlaku saat error judul datang dari server (`400 details.title`), seperti sekarang.

### 23.8 Dari contoh uji ke layar (untuk QA)

| Contoh | Yang harus terlihat di HP |
|---|---|
| PMT-23 no. 1: masuk sebagai B selagi refresh A berjalan | B1 dengan nama B. Buat transaksi uji, cek muncul di Dompet B, **bukan** A |
| PMT-23 no. 2: Keluar selagi refresh berjalan | A1 tanpa bilah. Tutup lalu buka aplikasi: tetap A1 |
| PMT-24: simpan anggaran tepat lewat tengah malam pergantian bulan, sinyal putus | B1 tetap berisi data terakhir (tanpa `ErrorPanel`), toast "Bulan sudah berganti…" 6 detik |
| PMT-26 no. 1: jam HP mundur sehari | Transaksi hari ini berlabel "Hari ini", kemarin "Kemarin" |
| PMT-26 no. 2: jam HP maju dua hari | D2 tidak bisa memilih tanggal setelah hari ini server |
| PMT-26 no. 3: jam HP 1 Jan, server 31 Des | Buka D4 dari D1: "Ringkasan Desember", › nonaktif |
| PMT-26 no. 4: mode pesawat sebelum buka Dompet | Semua label dan batas ikut jam HP, tanpa pesan error tambahan |
| PMT-27: toast `422` | Hitung kira-kira 6 detik; toast berhasil lain tetap sebentar |
| PMT-27: `/anggaran?month=2030-01` | D3 "Anggaran {bulan berjalan}", tanpa toast |
| PMT-28: bagikan undangan grup lama `Kos[U+200B]Melati` | Teks di aplikasi tujuan "Gabung grup Kos Melati …" |
| PMT-28: Simpan P5 dua kali dengan Judul kosong (TalkBack aktif) | Kedua kalinya fokus tetap mendarat di Judul dan errornya dibacakan |

### 23.9 Aksesibilitas

1. **Toast 6 detik dan WCAG 2.2.1 (batas waktu).** Toast tidak meminta tindakan dan isinya juga tercermin di layar (angka anggaran tidak berubah, layar sudah bulan baru), jadi bukan batas waktu yang mengunci tugas. Memperpanjang ke 6 detik justru mendekatkan ke kebutuhan pembaca lambat dan pengguna kaca pembesar.
2. **Label "Hari ini/Kemarin" tetap teks, bukan warna**, dan dibacakan sama dengan grup tanggal lain (`accessibilityRole="header"`). Pergantian label setelah tanggal server datang (23.3) tidak diumumkan, karena bukan aksi pengguna.
3. **Fokus P5** memenuhi butir 6 bagian 8 di setiap percobaan, bukan hanya yang pertama.
4. **Tidak ada pengumuman untuk sesi lama yang dibuang** (PMT-23), sesuai 22.4 no. 2: tidak ada yang bisa atau perlu dilakukan pengguna.

### 23.10 Keputusan desain dan alasannya

1. **Nol layar, nol teks baru, nol token baru.** Sesuai fase pematangan dan produk 24.10.
2. **Jam HP salah tidak pernah diberi tahu di Dompet.** Satu-satunya tempat jam HP disebut tetap toast `DEVICE_CLOCK_TOAST`, yaitu saat jam HP benar-benar membuat simpanan gagal. Di tempat lain, layar diam-diam memakai tanggal server.
3. **6 detik hanya untuk toast yang membawa kabar buruk yang tidak terlihat.** Kalau semua toast dipanjangkan, toast berhasil jadi menutupi tombol bawah terlalu lama dan terasa lambat.
4. **Param bulan aneh tidak dibalas toast.** Judul D3 sudah menunjukkan bulan yang benar, dan pengguna tidak meminta bulan itu secara sadar.
5. **Transaksi bertanggal masa depan (dari jam HP maju di masa lalu) tidak diberi label khusus.** Server sudah menolak tanggal masa depan sejak DPT-01, jadi kasus ini hampir mustahil. Format tanggal biasa sudah cukup jujur.

### 23.11 Asumsi

1. Komponen `Toast` sekarang menggantikan toast lama saat toast baru datang (tanpa antrean). Kalau ternyata antre, durasi 6 detik tetap berlaku per toast.
2. Tinggi baris label tanggal di D1 sama untuk "Hari ini", "Kemarin", dan tanggal biasa, jadi pergantian label tidak menggeser daftar.
3. Batas picker D2 dibaca ulang saat tanggal server datang. Kalau picker sedang terbuka saat itu, batas baru berlaku pada pembukaan berikutnya; server tetap menolak `DATE_IN_FUTURE` sebagai pengaman.

### 23.12 Catatan untuk peran lain

- **Dimas (Mobile):** tidak ada string baru. `MONTH_CHANGED_TOAST` dan `DEVICE_CLOCK_TOAST` tidak diubah, hanya dikirim dengan `{ durationMs: TOAST_LONG_MS }`. Jangan menambah indikator "memakai jam HP" atau toast untuk param bulan di luar ±1. Teks undangan dengan nama tetap persis sama dengan spek P2 (bagian 6).
- **Gilang (QA):** tabel 23.8. Kasus tepi tambahan: buka D2 dengan cache Beranda kosong dan jam HP maju, jangan sentuh kolom tanggal, tunggu sebentar → nilai tanggal turun ke hari ini server; ulangi dengan kolom tanggal sudah dipilih → pilihan tidak berubah.
- **Hendra (Keamanan):** perubahan tanggal di mobile hanya tampilan dan kenyamanan; server tetap memvalidasi `DATE_IN_FUTURE` dan `MONTH_NOT_EDITABLE`.
- **Rina (PM):** untuk paket pematangan 4 (daftar cek manual di HP), pakai tabel 23.8 bersama 22.3, skenario mode pesawat 22.6, dan peta 20. Skenario "HP dipinjam teman" (23.6) dan "jam HP salah" (23.3) paling mudah dicoba Lead PM: cukup dua akun dan ubah tanggal di pengaturan HP.

## 24. Fase pematangan, Iterasi 2026-12-28 #5: Siap tes di HP (PMT-32, dukungan PMT-31 dan PMT-33)

Acuan: [`01-produk.md`](01-produk.md) bagian 25 dan [`02-arsitektur.md`](02-arsitektur.md) bagian 23 (K179 s.d. K183). **Kontrak tetap 1.7.0.** **Tidak ada layar, rute, komponen, token, warna, atau teks antarmuka baru.** Bagian ini adalah *peta baca* untuk tes di HP: layar mana dicek di butir mana, penanda apa yang dilihat, dan teks persis yang harus muncul. Semua teks di bawah **dicocokkan ke kode mobile pada 28 Desember 2026** (kolom "Sumber"), bukan disalin dari bagian desain lama.

> Catatan nama layar tetap sama dengan 23: D2 = Form transaksi, D3 = Atur anggaran, D4 = Ringkasan kategori.
>
> Catatan nomor kelompok: "K-1" s.d. "K-12" di bawah = 12 kelompok butir wajib PMT-31 (produk 25.5), urut sama. ID butir `HP-xx` final ditentukan Gilang di `docs/qa/cek-manual-hp.md`; kolom "Usulan HP" hanya saran urutan.

### 24.1 Alur satu sesi tes di HP (±45 menit, satu HP, dua akun)

Urutan disusun supaya Lead PM tidak bolak-balik: data dibuat dulu di akun 1, akun 2 hanya dipakai untuk Patungan dan cek sesi, lalu skenario yang "mengganggu" (jaringan, jam HP, kunci masuk) di akhir karena bisa meninggalkan HP dalam keadaan aneh.

```mermaid
flowchart TD
  S0["Laptop siap (cara-menjalankan bagian 7)<br/>browser HP buka /v1/health → ok"] --> S1["Pindai QR di Expo Go → A1 Masuk"]
  S1 --> K1["K-1 Akun: daftar uji1 → B1 → A3 ubah nama → Keluar → Masuk lagi"]
  K1 --> K2["K-2 Beranda: ajakan anggaran"]
  K2 --> K3["K-3 Dompet: anggaran, transaksi, Minggu ini, D4, bulan lalu"]
  K3 --> K5["K-5 Kuliah: jadwal, tugas, ujian"]
  K5 --> K6["K-6 Teks aman: tempel nama berkarakter tersembunyi"]
  K6 --> K4a["K-4 Patungan (akun 1): buat grup, Salin kode"]
  K4a --> K9a["K-9 Sesi: Keluar → daftar uji2 → cek avatar & A3 = akun 2"]
  K9a --> K4b["K-4 (akun 2): gabung pakai kode, tandai sudah transfer"]
  K4b --> K4c["K-4 (akun 1 lagi): konfirmasi lunas, Buat lagi, Ingatkan"]
  K4c --> K8["K-8 Latar belakang & kunci layar"]
  K8 --> K7["K-7 Gangguan jaringan"]
  K7 --> K10["K-10 Jam HP salah (kembalikan ke otomatis!)"]
  K10 --> K12["K-12 Ukuran huruf & mode gelap"]
  K12 --> K11["K-11 Batas percobaan masuk (paling akhir: butuh restart backend)"]
  K11 --> E["Selesai: jam HP otomatis, backend & Expo dihentikan"]
```

Kenapa K-11 paling akhir: setelah 5 sandi salah, email itu terkunci 15 menit (atau sampai backend direstart). Kalau dicoba di tengah, butir sesudahnya terhambat.

### 24.2 Peta layar → rute → kelompok cek

Rute dicek langsung dari folder `apps/mobile/app/` (23 berkas rute, 17 layar, sama dengan bagian 4). "Penanda" = hal yang paling cepat dilihat untuk memastikan layar yang benar terbuka.

| Kode | Layar | Rute (berkas di `apps/mobile/app/`) | Penanda di layar | Kelompok cek | Usulan HP |
|---|---|---|---|---|---|
| A1 | Masuk | `(auth)/masuk.tsx` | Judul "KosKita", sub "Uang bulanan, patungan, dan deadline, di satu tempat." | K-1, K-9, K-11 | HP-01, HP-02, HP-20, HP-24 |
| A2 | Daftar | `(auth)/daftar.tsx` | Kolom Kata sandi dengan bantuan "Minimal 8 karakter." | K-1, K-6, K-9 | HP-01, HP-13, HP-20 |
| A3 | Profil | `profil.tsx` (avatar inisial di kanan atas B1) | Nama panggilan dan email akun yang sedang masuk; tombol "Keluar" | K-1, K-6, K-9 | HP-02, HP-13, HP-20 |
| B1 | Beranda | `(tabs)/index.tsx` | Judul tanggal panjang dari **server**, misal "Senin, 28 Desember"; avatar inisial | K-2, K-3, K-10 | HP-03, HP-22 |
| D1 | Dompet | `(tabs)/dompet.tsx` | Pemilih bulan "‹ Desember 2026 ›", "Jatah hari ini", baris "Minggu ini (…)" | K-3, K-7, K-10 | HP-04 s.d. HP-08, HP-17, HP-22 |
| D2 | Form transaksi | `transaksi/baru.tsx`, `transaksi/[id].tsx` | Judul "Catat transaksi" / "Ubah transaksi"; kolom tanggal "Hari ini, 28 Des" | K-3, K-7, K-8, K-10 | HP-05, HP-16, HP-18, HP-22 |
| D3 | Atur anggaran | `anggaran.tsx` | Judul "Anggaran {nama bulan}" (tanpa tahun) | K-3, K-10 | HP-04, HP-22 |
| D4 | Ringkasan kategori | `ringkasan/[month].tsx` | Judul "Ringkasan {nama bulan}", tombol kiri "‹ Dompet" | K-3, K-10 | HP-07, HP-22 |
| P1 | Patungan | `(tabs)/patungan.tsx` | Tombol "Gabung pakai kode" | K-4 | HP-09 |
| P2 | Buat grup | `grup/baru.tsx` | Setelah dibuat: "Bagikan kode ini ke teman kos" + kode berjarak | K-4, K-6 | HP-09, HP-13 |
| P3 | Gabung grup | `grup/gabung.tsx` | Judul "Gabung grup", tombol "Gabung" | K-4 | HP-10 |
| P4 | Detail grup | `grup/[id]/index.tsx` | Bagian "Tagihan", tombol "+ Tagihan", "Keluar grup" | K-4 | HP-10, HP-11 |
| P5 | Buat tagihan | `grup/[id]/tagihan-baru.tsx` (salinan: `?dariTagihan=`) | Judul "Tagihan baru", tombol kiri "Batal" | K-4, K-6 | HP-11, HP-13 |
| P6 | Detail tagihan | `tagihan/[id].tsx` | Tombol "Ingatkan yang belum bayar", "Buat lagi" | K-4 | HP-11, HP-12 |
| K1 | Kuliah | `(tabs)/kuliah.tsx` | Saringan "Semua / Ujian", tombol "+ Ujian" | K-5 | HP-14, HP-15 |
| K2 | Form jadwal | `jadwal/baru.tsx`, `jadwal/[id].tsx` | Toast "Jadwal disimpan" | K-5, K-8 | HP-14, HP-18 |
| K3 | Form tugas/ujian | `tugas/baru.tsx` (`?kind=ujian`), `tugas/[id].tsx` | Judul "Tugas baru" / "Ujian baru"; label waktu "Deadline" / "Waktu ujian" | K-5 | HP-15 |
| (sistem) | Menu bagikan HP | dibuka dari P2/P4 "Bagikan" dan P6 "Ingatkan" | Lembar bagikan Android/iOS | K-4 | HP-12 |
| (sistem) | Pengaturan tanggal & jam HP | di luar aplikasi | "Tanggal & waktu otomatis" | K-10 | HP-22 |
| (sistem) | Ukuran huruf & tema HP | di luar aplikasi | Ukuran font, mode gelap | K-12 | HP-23 |

Kelompok yang menyentuh semua layar data (bukan satu layar): K-7 gangguan jaringan (pola bagian 5), K-8 latar belakang, K-12 tampilan.

### 24.3 Penanda "akun siapa" dan "tanggal siapa"

Dua pertanyaan yang paling sering muncul saat tes manual, dan cara menjawabnya **tanpa** alat developer:

```
B1 Beranda                                  A3 Profil (ketuk avatar)
┌────────────────────────────────┐          ┌────────────────────────────────┐
│  Senin, 28 Desember      (U2)  │ ←──┐     │  ‹ Kembali        Profil       │
│   ↑ tanggal dari SERVER        │    │     │  Nama panggilan                │
│     (bukan jam HP)       ↑     │    │     │  Uji Dua______________         │
│              inisial akun      │    └──── │  uji2@koskita.local            │
│  Jatah hari ini                │          │                                │
│  ▓▓ Rp35.000 ▓▓                │          │  [ Simpan ]                    │
│  Minggu ini sisa Rp210.000     │          │  Keluar                        │
└────────────────────────────────┘          └────────────────────────────────┘
```

| Pertanyaan | Lihat di mana | Kenapa bisa dipercaya |
|---|---|---|
| "Ini akun siapa?" | Avatar inisial di kanan atas B1, lalu nama dan email di A3 | Diambil dari `GET` profil akun yang sedang masuk, bukan dari isian terakhir di A1 |
| "Hari ini menurut server tanggal berapa?" | Judul B1 ("Senin, 28 Desember") | `formatLongDate(home.data.date)`, tanggal WIB dari `GET /v1/home/today` (`home-screen.tsx:47`). Saat B1 gagal memuat, judulnya "Beranda" |
| "Layar Dompet ikut server atau jam HP?" | Bandingkan label "Hari ini" di D1 dan kolom tanggal D2 dengan judul B1 | Sama dengan judul B1 = ikut server (PMT-26). Beda = temuan, kecuali backend sedang mati (24.6 no. 2) |

> Koreksi ilustrasi lama: wireframe di 22 dan 23.6 menulis "Halo, Nadia" / "Halo, Bima" di B1. **Itu hanya ilustrasi yang keliru.** Spek B1 (bagian 6) dan aplikasi tidak punya sapaan nama: judulnya tanggal, akun dikenali dari avatar inisial. Daftar cek wajib memakai penanda tabel di atas, bukan "Halo, {nama}". Kode tidak perlu diubah.

### 24.4 Teks persis untuk "hasil yang diharapkan"

Ditulis apa adanya, termasuk titik di akhir kalimat. `{…}` = bagian yang berganti sesuai data. Nada: **merah** = `InfoBar tone="unpaid"` / panel error, **kuning** = `tone="pending"`, **toast** = kotak gelap di bawah layar.

#### 24.4.1 Akun dan sesi (K-1, K-9, K-11)

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T1 | Email kosong saat Masuk/Daftar | A1, A2 | Email wajib diisi | di bawah kolom | `presentation/auth/forms.ts:16` |
| T2 | Email tanpa `@` atau domain | A1, A2 | Format email belum benar | di bawah kolom | `forms.ts:17` |
| T3 | Sandi kosong di A1 | A1 | Kata sandi wajib diisi | di bawah kolom | `forms.ts:21` |
| T4 | Sandi kurang dari 8 di A2 | A2 | Kata sandi minimal 8 karakter | di bawah kolom | `forms.ts:30` |
| T5 | Nama 1 huruf | A2, A3 | Nama minimal 2 karakter | di bawah kolom | `forms.ts:9` |
| T6 | Email sudah terdaftar | A2 | Email sudah dipakai | di bawah kolom Email, kursor pindah ke kolom itu (bukan bilah, lihat 25.2) | `register-screen.tsx:31` |
| T7 | Sandi salah | A1 | Email atau kata sandi salah | bilah merah di atas tombol | `error-messages.ts:9` |
| T8 | Percobaan ke-6 setelah 5 kali salah (sandi benar pun ditolak) | A1 | Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi. | bilah **kuning** (bukan merah) | `error-messages.ts:11`, nada `login-screen.tsx:32` |
| T9 | Sesi habis dan tidak bisa diperpanjang | A1 | Sesi berakhir, silakan masuk lagi | bilah info di atas form | `login-screen.tsx:44` |
| T10 | Simpan profil berhasil | A3 | Profil disimpan | toast | `profile-screen.tsx:49` |
| T11 | Ketuk Keluar | A3 | Keluar dari KosKita di HP ini? (tombol "Keluar") | dialog | `profile-screen.tsx:61` |
| T12 | Tombol kirim sedang jalan | A1 | Masuk… | teks tombol, nonaktif | `login-screen.tsx:85` |

#### 24.4.2 Beranda dan Dompet (K-2, K-3, K-10)

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T13 | Belum ada anggaran bulan ini, bulan lalu juga tidak ada | B1 | Belum ada anggaran bulan ini. Atur sekali, nanti kelihatan jatah harianmu. [Atur anggaran] | ajakan | `home-screen.tsx:88` |
| T14 | Sama, di Dompet | D1 | Atur anggaran bulan ini supaya jatah harian bisa dihitung. [Atur anggaran] | ajakan | `wallet-screen.tsx:94` |
| T15 | Bulan lalu punya anggaran, bulan ini belum | B1, D1 | [Pakai {Rp…} lagi] dan [Atur sendiri] | dua tombol | `budget-reuse-prompt.tsx:116,124` |
| T16 | Form anggaran diisi dari bulan lalu | D3 | ↻ Diisi dari anggaran {Bulan}. Ubah kalau perlu. | bantuan kolom | `budget-screen.tsx:113` |
| T17 | Simpan anggaran berhasil | D3, B1, D1 | Anggaran disimpan, jatah hari ini {Rp…} | toast 3 detik | `wallet/budget-save.ts:56` |
| T18 | Simpan transaksi baru | D2 | Pengeluaran disimpan / Pemasukan disimpan | toast | `transaction-form-screen.tsx:102` |
| T19 | Simpan ubahan / hapus | D2 | Transaksi disimpan / Transaksi dihapus | toast | `transaction-form-screen.tsx:102,119` |
| T20 | Grup tanggal di daftar | D1 | Hari ini / Kemarin / {Hari}, {tgl} {Bln} (misal "Sabtu, 26 Des") | judul grup | `wallet-screen.tsx:70` |
| T21 | Kolom tanggal D2 | D2 | Hari ini, {tgl} {Bln} / Kemarin, {tgl} {Bln} | isi kolom | `transaction-form-screen.tsx:206-208` |
| T22 | Baris minggu (sisa) | D1 | Minggu ini ({tgl}–{tgl} {Bln}) lalu sisa {Rp…} dari {Rp…} · {n} hari lagi (atau "tinggal hari ini") | dua baris | `week-line-text.ts:14,21` |
| T23 | Baris minggu (lewat) | D1, B1 | ! Lewat jatah minggu ini {Rp…} | baris | `week-line-text.ts:23,59` |
| T24 | Baris minggu di Beranda | B1 | Minggu ini sisa {Rp…} | satu baris | `week-line-text.ts:57` |
| T25 | Bulan tanpa transaksi | D1 | Belum ada catatan di {Bulan}. Catat pengeluaran pertamamu. | kosong | `wallet-screen.tsx:133` |
| T26 | Bulan lampau tanpa anggaran | D1 | Tidak ada anggaran di bulan ini. | kosong, tanpa tombol | `wallet-screen.tsx:97` |
| T27 | Ringkasan kosong | D4 | Belum ada pengeluaran bulan ini. | kosong | `summary-screen.tsx:42` |
| T28 | Simpan anggaran ditolak karena bulan sudah ganti | D3 → kembali | Bulan sudah berganti, jadi anggaran belum disimpan. Cek lagi ya. | toast **6 detik** | `budget-save.ts:19` |
| T29 | Simpan anggaran ditolak karena jam HP beda dengan server | D3 → kembali | Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, cek tanggal dan jam HP ya. | toast **6 detik** | `budget-save.ts:22` |
| T30 | Tanggal masa depan lolos ke server | D2 | Tanggal tidak boleh setelah hari ini | di bawah kolom tanggal | `error-messages.ts:13` |
| T31 | Tombol › di bulan berjalan | D1, D4 | (pembaca layar) Bulan berikutnya belum bisa dibuka | tombol nonaktif | `month-switcher.tsx:33` |

#### 24.4.3 Patungan (K-4)

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T32 | Belum punya grup | P1 | Belum ada grup. Buat grup untuk kamar kosmu, atau minta kode dari teman sekos. | kosong + 2 tombol | `groups-screen.tsx:67` |
| T33 | Grup baru dibuat | P2 | Bagikan kode ini ke teman kos | judul kartu kode | `create-group-screen.tsx:78` |
| T34 | Ketuk Salin | P2, P4 | Kode disalin | toast | `shared/ui/misc.tsx:124` |
| T35 | Teks yang keluar ke menu bagikan | P2, P4 | Gabung grup {nama grup} di KosKita pakai kode {KODE} | teks aplikasi tujuan | `domain/split-bill/invite-message.ts:9` |
| T36 | Kode salah | P3 | Kode grup tidak ditemukan | bilah merah | `error-messages.ts:17` |
| T37 | Berhasil gabung | P3 → P4 | Kamu bergabung ke {nama grup} | toast | `join-group-screen.tsx:28` |
| T38 | Grup baru, anggota masih 1 | P4 | Ajak minimal satu teman dulu, tagihan butuh 2 orang. [Bagikan kode] | kosong | `group-detail-screen.tsx:154` |
| T39 | Grup sudah 2 orang, belum ada tagihan | P4 | Belum ada tagihan. Catat tagihan pertama, misal wifi bulan ini. [+ Tagihan] | kosong | `group-detail-screen.tsx:166` |
| T40 | Judul tagihan terlalu pendek | P5 | Judul minimal 3 karakter | di bawah kolom, fokus pindah ke Judul | `create-bill-screen.tsx:50` |
| T41 | Tagihan dibuat | P5 → P6 | Tagihan dibuat | toast | `create-bill-screen.tsx:238` |
| T42 | Akun 2 tandai bagiannya | P6 | Ditandai sudah transfer | toast | `bill-detail-screen.tsx:161` |
| T43 | Akun 1 (pembayar) konfirmasi | P6 | Bagian ditandai lunas / Semua bagian lunas, tagihan selesai | toast | `bill-detail-screen.tsx:160,162` |
| T44 | Pesan tagih semua | P6 → menu bagikan | Halo! Pengingat patungan "{judul}"{ di grup …}: (lalu daftar nama dan nominal) | teks aplikasi tujuan | `domain/split-bill/remind-bill.ts:71` |
| T45 | Pesan tagih satu orang | P6 → menu bagikan | Halo {nama}! Pengingat patungan "{judul}"{…}: bagianmu {Rp…}. | teks aplikasi tujuan | `remind-bill.ts:81` |
| T46 | Menu bagikan gagal dibuka | P6 | Menu bagikan tidak bisa dibuka | toast | `bill-detail-screen.tsx:185` |
| T47 | Keluar grup dengan utang/piutang | P4 | Selesaikan dulu patunganmu | bilah merah | `error-messages.ts:20` |

#### 24.4.4 Kuliah (K-5)

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T48 | Belum ada jadwal | K1 Jadwal | Masukkan jadwal kuliahmu sekali, nanti kelas hari ini muncul di Beranda. | kosong | `study-screen.tsx:111` |
| T49 | Simpan jadwal | K2 | Jadwal disimpan (bila bentrok: "Jadwal disimpan. {keterangan bentrok}.") | toast | `schedule-form-screen.tsx:83` |
| T50 | Jam selesai sebelum jam mulai | K2 | Jam selesai harus setelah jam mulai | bilah merah | `error-messages.ts:28` |
| T51 | Simpan tugas / ujian | K3 | Tugas disimpan / Ujian disimpan | toast | `study/task-form-text.ts:25,36` |
| T52 | Tidak ada tugas belum | K1 Tugas | Tidak ada tugas yang menunggu. Mantap. | kosong | `study-screen.tsx:241` |
| T53 | Saringan Ujian, kosong | K1 | Belum ada ujian yang dicatat. [+ Tambah ujian] | kosong | `study-screen.tsx:235` |
| T54 | Lencana deadline | K1, B1 | Terlambat / Hari ini / Besok ("Segera" hanya cadangan, praktis tidak muncul; ujian lewat: teks abu "Sudah lewat, centang kalau sudah ikut", bukan lencana) | lencana | `study/task-badge.tsx:7,22-25` |
| T55 | Centang gagal (misal Wi-Fi mati) | K1 | Gagal menandai tugas, coba lagi / Gagal menandai ujian, coba lagi | toast | `study-screen.tsx:187` |

#### 24.4.5 Teks aman, jaringan, umum (K-6, K-7, K-8)

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T56 | Nama/judul berisi baris baru atau karakter tersembunyi | A2, A3, P2, P5 | Tidak boleh berisi baris baru atau karakter tersembunyi | di bawah kolom | `presentation/shared/single-line.ts:4` |
| T57 | Nama lama di server berisi karakter tersembunyi | A3 | Nama lamamu berisi baris baru atau karakter tersembunyi. Sudah dirapikan, simpan untuk memperbaikinya. | bantuan kolom | `profile-screen.tsx:23` |
| T58 | Salinan tagihan dengan judul lama kotor | P5 salinan | Baris baru dan karakter tersembunyi dari judul lama sudah dibuang. | bantuan kolom | `create-bill-screen.tsx:55` |
| T59 | Server tidak terjangkau (Wi-Fi mati, backend mati, IP salah) | semua layar data | Tidak bisa tersambung ke server KosKita. Cek koneksi atau pastikan server lokal menyala. [Coba lagi] | panel merah; **bilah tipis** di atas data lama bila cache ada | `error-messages.ts:30`, `shared/ui/feedback.tsx:55` |
| T60 | Error tak dikenal | semua | Terjadi kesalahan. Coba lagi. | bilah/panel | `error-messages.ts:41` |
| T61 | Data sudah dihapus di HP lain | D2, K2, K3, P6 | Transaksi ini sudah tidak ada. / Jadwal ini sudah tidak ada. / Tugas ini sudah tidak ada. / Ujian ini sudah tidak ada. / Tagihan ini sudah dihapus. [Kembali] | kosong | berkas layar masing-masing |
| T62 | Sedang menyimpan | semua form | Menyimpan… (tombol nonaktif) | teks tombol | bagian 5 |

### 24.5 Wireframe momen cek yang paling sering salah baca

#### 24.5.1 K-7 gangguan jaringan: dua kasus, hasil berbeda

`POST /v1/wallet/transactions` tidak memakai kunci idempoten (kontrak 1.7.0). Jadi "matikan Wi-Fi saat menyimpan" punya dua hasil yang **sama-sama benar menurut desain sekarang**, tergantung kapan Wi-Fi putus. Daftar cek harus memisahkannya supaya Lead PM tidak mencatat hasil b sebagai bug baru.

```
a. Wi-Fi dimatikan SEBELUM ketuk Simpan        b. Wi-Fi putus SETELAH request sampai server
┌────────────────────────────────┐             ┌────────────────────────────────┐
│  Batal      Catat transaksi    │             │  Batal      Catat transaksi    │
│  Rp 15.000                     │ ← isian     │  Rp 15.000                     │
│  (Makan)  Transport  …         │   utuh      │  …                             │
│  Hari ini, 28 Des        ▾     │             │ ┌────────────────────────────┐ │
│ ┌────────────────────────────┐ │             │ │ Tidak bisa tersambung ke   │ │
│ │ Tidak bisa tersambung ke   │ │ ← T59,      │ │ server KosKita. …          │ │
│ │ server KosKita. Cek koneksi│ │   bilah     │ └────────────────────────────┘ │
│ │ atau pastikan server lokal │ │   merah     │  [   Simpan pengeluaran    ]   │
│ │ menyala.                   │ │             └────────────────────────────────┘
│ └────────────────────────────┘ │              Server SUDAH menyimpan, balasan hilang.
│  [   Simpan pengeluaran    ]   │              Simpan ulang → D1 bisa berisi 2 baris
└────────────────────────────────┘              Rp15.000. Hapus satu lewat D2.
 Wi-Fi nyala → Simpan → toast
 "Pengeluaran disimpan", D1 berisi 1 baris.
```

| Kasus | Cara mencoba | Hasil yang diharapkan | Status di daftar cek |
|---|---|---|---|
| a | Mode pesawat / Wi-Fi mati dulu, baru ketuk Simpan | Bilah T59, isian tidak hilang, tidak pindah layar. Wi-Fi nyala, Simpan lagi → T18, **satu** baris di D1 | Wajib, lolos/gagal |
| b | Hampir mustahil dibuat sengaja di jaringan lokal (balasan datang dalam milidetik) | Kalau kebetulan terjadi: bisa ada dua baris sama | **Bukan gagal.** Catat di kolom catatan sebagai "kiriman ganda karena balasan hilang"; masuk backlog pasca-pematangan bila Lead PM menganggap penting |
| c | Backend dihentikan (Ctrl+C) saat di D1, lalu tarik ke bawah | Data lama tetap tampil + bilah tipis T59 + "Coba lagi". Backend nyala, tarik lagi → bilah hilang, **tetap masuk** (tidak dilempar ke A1) | Wajib |
| d | Backend mati, buka tab yang belum pernah dibuka | Panel merah T59 di tempat konten + [Coba lagi] | Wajib |

#### 24.5.2 K-11 kunci masuk vs sandi salah: beda warna

```
Percobaan 1–5 (sandi salah)             Percobaan 6 (sandi BENAR pun)
┌────────────────────────────────┐      ┌────────────────────────────────┐
│  KosKita                       │      │  KosKita                       │
│  Email                         │      │  Email                         │
│  uji1@koskita.local            │      │  uji1@koskita.local            │
│  Kata sandi                    │      │  Kata sandi                    │
│  ••••••••                      │      │  ••••••••                      │
│ ┌────────────────────────────┐ │      │ ┌────────────────────────────┐ │
│ │ ! Email atau kata sandi    │ │ merah│ │ ◔ Terlalu banyak percobaan.│ │ kuning
│ │   salah                    │ │      │ │   Tunggu sebentar lalu coba│ │ (pending)
│ └────────────────────────────┘ │      │ │   lagi.                    │ │
│  [         Masuk          ]    │      │ └────────────────────────────┘ │
└────────────────────────────────┘      └────────────────────────────────┘
```

- Pesan **tidak** menyebut durasi atau kata "dikunci" (19.4). Cara membuka kunci untuk tes: restart backend (arsitektur 23.10 no. 3), atau tunggu 15 menit.
- Akun lain (uji2) tetap bisa masuk selama uji1 terkunci. Itu benar: batasnya per email.

#### 24.5.3 K-10 jam HP salah: yang **tidak** boleh terlihat

```
Jam HP dimajukan ke 2 Jan 2027, server 28 Des 2026, backend NYALA
B1  "Senin, 28 Desember"        ← server
D1  "‹ Desember 2026 ›", › nonaktif, transaksi hari ini berlabel "Hari ini"
D2  "Hari ini, 28 Des"; 29 Des dst. tidak bisa dipilih
D3  "Anggaran Desember"           ← PMT-33: sama dengan D1
D4  "Ringkasan Desember"
TIDAK ADA: pesan "jam HP salah", bilah kuning, panel error

Backend DIMATIKAN (jam HP tetap 2 Jan)
D1 / D3 / D4 boleh pindah ke Januari (jam HP) TANPA layar error penuh.
Data lama + bilah T59 boleh tampil. Simpan anggaran → T59 (bukan T29).
```

Satu-satunya tempat jam HP disebut: toast T29, dan hanya kalau penyimpanan anggaran benar-benar ditolak server karena tanggal HP (23.10 no. 2). Jangan lupa mengembalikan tanggal HP ke otomatis setelah K-10.

### 24.6 Terlihat aneh, tapi memang desainnya (bukan gagal)

Daftar ini supaya Lead PM tidak menghabiskan waktu melaporkan perilaku yang disengaja. Gilang bisa menaruhnya sebagai catatan di awal daftar cek.

| # | Yang terlihat | Kenapa begitu | Rujukan |
|---|---|---|---|
| 1 | Tidak ada tanda "memakai jam HP" di Dompet | Jam HP hanya cadangan; cadangan tidak ditampilkan sebagai error | 23.10 no. 2 |
| 2 | Label "Kemarin" berganti jadi "Hari ini" sekali, sesaat setelah Dompet dibuka (jam HP salah, cache Beranda kosong) | Tanggal server baru datang setelah layar tampil. Hanya sekali, tanpa geser tata letak | 23.3 |
| 3 | D3 dari tautan bulan aneh langsung membuka bulan berjalan tanpa pesan | Judul D3 sudah jujur; pengguna tidak meminta bulan itu | 23.5 |
| 4 | Judul D3 dan D4 tanpa tahun ("Anggaran Januari") | Desain awal; tahun terlihat di pemilih bulan D1 | bagian 6 D3, D4 |
| 5 | Toast T28/T29 lebih lama (6 detik) dari toast lain (3 detik) | Membawa kabar angka belum tersimpan | 23.4 |
| 6 | Tekan Keluar saat Wi-Fi mati tetap keluar | Keluar di HP tidak menunggu server | 19.2, `domain/auth/auth.ts:35` |
| 7 | Pesan "Terlalu banyak percobaan…" bisa muncul di Dompet, bukan hanya di A1 | `429` dari perpanjangan sesi memakai pesan yang sama | bagian 19 (keputusan no. 6) |
| 8 | Kartu kode di P4 menampilkan nama grup apa adanya, tapi teks di menu bagikan sudah dirapikan | Yang dirapikan hanya teks yang keluar dari aplikasi | 23.7 |
| 9 | Setelah HP dikunci lama lalu dibuka, layar sama tapi angka diperbarui sebentar kemudian | Muat ulang saat aplikasi aktif lagi; isi form yang belum disimpan tetap | bagian 5, K-8 |
| 10 | Kasus 24.5.1 b (transaksi dobel karena balasan hilang) | Kontrak belum punya kunci idempoten | 24.5.1 |

### 24.7 K-8 dan K-12: apa yang dinilai

| Kelompok | Langkah singkat | Lolos bila | Gagal bila |
|---|---|---|---|
| K-8 latar belakang | Isi D2 setengah (nominal + catatan), tombol Home ±1 menit, buka lagi | Masih di D2, nominal dan catatan utuh | Kembali ke B1/A1, isian kosong |
| K-8 kunci layar | Sama, tapi kunci layar ±1 menit | Sama dengan atas | Sama dengan atas |
| K-8 HP menutup aplikasi | Buka banyak aplikasi berat lalu kembali | **Boleh** kembali ke B1 (sistem mematikan aplikasi), tapi **tetap masuk** | Dilempar ke A1 dengan T9 padahal sesi belum habis (umur sesi ikut `REFRESH_TOKEN_TTL_DAYS` di `.env` backend) |
| K-12 huruf besar | Pengaturan HP → ukuran huruf paling besar, buka B1, D1, D2, P6 | Teks membungkus ke baris baru, tidak terpotong "…" di tombol, semua tombol masih bisa diketuk. Angka besar stabilo dibatasi 1,6× (`shared/ui/text.tsx:20`), jadi memang tidak ikut membesar penuh | Teks tombol hilang/terpotong, tombol tertutup tombol lain, harus menggeser ke samping |
| K-12 mode gelap | Ganti tema HP ke gelap lalu terang | Aplikasi ikut tema (`app.json` `userInterfaceStyle: automatic`), teks tetap terbaca, stabilo dan lencana status tetap kelihatan | Teks hitam di latar gelap, lencana tak terlihat |

### 24.8 Aksesibilitas saat tes di HP (opsional, bila sempat)

1. **TalkBack/VoiceOver satu putaran di A1 → B1 → D2.** Yang dinilai: setiap tombol dibacakan dengan nama (bukan "tombol" saja), angka rupiah dibacakan "35 ribu rupiah", error di bawah kolom dibacakan setelah Simpan gagal (bagian 8 no. 6, 23.9 no. 3).
2. **Toast dibacakan sekali**, tidak berulang walau 6 detik.
3. **Target sentuh:** ketuk tombol › bulan dan "Ingatkan" per baris dengan jempol, tanpa salah kena tombol sebelahnya (ukuran target sentuh minimum di bagian 8).
4. Butir ini tidak wajib untuk "siap tes di HP"; temuan dicatat sebagai bahan iterasi berikutnya bila Lead PM mengarahkan.

### 24.9 Selisih desain dan aplikasi yang ditemukan (dicatat, tidak diubah)

| # | Selisih | Mana yang benar | Tindakan |
|---|---|---|---|
| 1 | Ilustrasi 22 dan 23.6 memakai "Halo, {nama}" di B1 | Aplikasi dan spek B1 (judul tanggal + avatar inisial) | Dikoreksi di 24.3. Kode tidak diubah |
| 2 | Tidak ada selisih teks lain di 62 teks 24.4 | | Semua cocok dengan bagian 9 dan iterasi 11–23. **Pembaruan 29 Des (25.1):** teks tetap cocok, tapi bentuk T6 dan rujukan baris T16, T54 dibetulkan |

### 24.10 Keputusan desain dan alasannya

1. **Nol layar, nol teks, nol token baru.** Sesuai produk 25.4 dan 25.10.
2. **Teks diambil dari kode, bukan dari dokumen desain.** Daftar cek dipakai terhadap aplikasi yang sungguh berjalan; kalau desain dan kode beda, yang dicek adalah yang tampil, dan selisihnya dicatat (24.9).
3. **Urutan sesi dibuat dari yang "bersih" ke yang "mengganggu"** (24.1), supaya gangguan jaringan, jam HP, dan kunci masuk tidak merusak butir lain. Kunci masuk paling akhir karena butuh restart backend.
4. **Penanda akun dan tanggal tanpa alat developer** (24.3): avatar + A3 untuk akun, judul B1 untuk tanggal server. Lead PM tidak perlu membuka log atau database.
5. **K-7 dipecah jadi empat kasus** (24.5.1). Kasus b dijelaskan jujur sebagai batas kontrak, bukan disembunyikan, dan tidak dihitung gagal supaya hasil tes tidak bias.
6. **Daftar "bukan gagal"** (24.6) ditulis karena tes manual oleh non-developer paling sering tersandung pada perilaku yang disengaja.

### 24.11 Asumsi

1. Batas masuk per email memakai nilai bawaan 5 kali gagal dalam 15 menit (`maxFailures: 5`, `windowMs: 900_000` di tes backend). Kalau `.env` lokal mengubahnya, angka di K-11 ikut `.env`.
2. Judul B1 memakai tanggal server karena B1 hanya tampil saat `GET /v1/home/today` berhasil (`home-screen.tsx:47`); saat gagal judulnya "Beranda", jadi tidak pernah menampilkan tanggal HP.
3. Expo Go mendukung SDK 58 per 28 Desember 2026 (arsitektur 23.10 no. 2). Kalau tidak, aplikasi tidak terbuka sama sekali dan seluruh daftar cek tertunda; itu urusan panduan PMT-30, bukan desain.
4. Mode gelap memang didukung (`app.json:9`, `shared/theme/use-theme.ts:8`), jadi bagian mode gelap di K-12 wajib, bukan opsional.

### 24.12 Catatan untuk peran lain

- **Gilang (QA):** pakai 24.1 sebagai urutan, 24.2 untuk kolom layar, 24.4 sebagai "hasil yang diharapkan" (salin teks persis, termasuk titik), dan 24.6 sebagai catatan di awal berkas. Pecah K-7 sesuai 24.5.1 (a, c, d wajib; b hanya catatan). Untuk sesi akun (K-9), cek akun lewat avatar dan A3, **bukan** "Halo, {nama}". ID `HP-xx` bebas diubah.
- **Indah (DevOps):** di panduan PMT-30, langkah "buka `http://IP-laptop:3000/v1/health` di browser HP" sebaiknya disebut sebelum memindai QR. Kalau langkah itu gagal, seluruh layar aplikasi akan menampilkan T59, jadi lebih mudah dibedakan dari masalah Metro.
- **Dimas (Mobile):** PMT-33 tidak mengubah tampilan. Judul D3 tetap "Anggaran {nama bulan}". Tidak ada teks baru.
- **Rina (PM) dan Bagus (Arsitek):** kasus 24.5.1 b (tanpa kunci idempoten di `createTransaction`, juga `createBill`) layak masuk backlog pasca-pematangan **hanya kalau** Lead PM benar-benar mengalaminya di HP. Tidak dikerjakan di fase ini karena butuh perubahan kontrak.
- **Hendra (Keamanan):** akun uji di 24.3 memakai domain `koskita.local`, bukan email asli.

## 25. Fase pematangan, Iterasi 2026-12-29 #6: Tutup butir 4 (PMT-37, dukungan PMT-35)

> Ditulis Citra, Selasa 29 Desember 2026. Sesuai produk 26.4 no. 5: **nol layar, nol teks aplikasi, nol token, nol komponen baru**, kontrak tetap 1.7.0, kode tidak disentuh. Bagian ini hanya (1) membetulkan rujukan di 24.4 (PMT-37) dan (2) memperjelas 24.4 untuk orang awam, supaya Gilang bisa menyalinnya ke `docs/qa/cek-manual-hp.md` (PMT-35) tanpa menebak.

### 25.1 Hasil cocok ulang 24.4 ke kode (29 Des)

Semua 62 teks di 24.4 dicocokkan ulang ke `apps/mobile/src` dengan pencarian teks persis. **Teksnya cocok semua.** Yang bergeser hanya rujukan baris dan satu kolom "Bentuk":

| # | Sebelumnya | Sekarang | Sebab | Dicek di |
|---|---|---|---|---|
| T16 | `budget-screen.tsx:115` | `budget-screen.tsx:113` | Baris bergeser setelah PMT-33 (nit Joko #5, **PMT-37**) | `presentation/wallet/budget-screen.tsx:113` |
| T6 | Bentuk "bilah merah", sumber `error-messages.ts:10` | **Di bawah kolom Email**, kursor pindah ke kolom itu. Sumber `register-screen.tsx:31` | A2 sengaja tidak memasang bilah untuk `EMAIL_TAKEN` (`register-screen.tsx:38-39`). Kalau Lead PM mencari bilah merah, butir ini akan salah dicatat gagal | `presentation/auth/register-screen.tsx:31,39` |
| T54 | `task-badge.tsx:23`, tiga lencana | `task-badge.tsx:7,22-25`, ditambah keterangan "Segera" dan ujian lewat | "Terlambat" ada di baris 22. "Segera" ada di kode, tapi label `due_soon` dari server hanya untuk deadline ≤ 24 jam, jadi tanggalnya selalu hari ini atau besok (`domain/study/study.ts:118-122`). Ujian yang sudah lewat tampil sebagai teks abu, bukan lencana | `presentation/study/task-badge.tsx` |

Teks T1–T5, T7–T15, T17–T53, dan T55–T62 dicek dan rujukannya masih tepat. Teks aplikasi tidak diubah.

### 25.2 Tambahan "hasil yang diharapkan" yang belum ada di 24.4

Ini bukan teks baru. Teksnya sudah ada di aplikasi, tapi belum ditulis di 24.4, padahal bisa muncul saat Lead PM mengikuti langkah K-1 dan K-2.

| # | Kapan muncul | Layar | Teks persis | Bentuk | Sumber kode |
|---|---|---|---|---|---|
| T12b | Tombol Daftar sedang jalan | A2 | Mendaftar… | teks tombol, nonaktif | `register-screen.tsx:101` |
| T17b | Simpan anggaran berhasil, tapi server tidak mengirim jatah hari ini | D3, B1, D1 | Anggaran disimpan | toast | `wallet/budget-save.ts:57` |
| T54b | Ujian yang waktunya sudah lewat, belum dicentang | K1 | Sudah lewat, centang kalau sudah ikut | teks abu kecil, bukan lencana | `study/task-badge.tsx:7` |

Untuk daftar cek: T17 dan T17b **sama-sama lolos**. Di bulan berjalan yang normal, yang muncul T17.

### 25.3 Kamus "Bentuk" untuk orang awam

Kolom "Bentuk" di 24.4 memakai istilah tim. Gilang bisa menyalin wireframe ini ke bagian awal daftar cek, supaya Lead PM tahu "bilah kuning" itu yang mana.

```
┌──────────────────────────────────┐
│ ╭──────────────────────────────╮ │
│ │ Sesi berakhir, silakan masuk │ │ ← BILAH KUNING MUDA: kotak berlatar kuning
│ │ lagi                         │ │   lembut, sudut bulat, tanpa ikon (T9)
│ ╰──────────────────────────────╯ │
│ Email                            │
│ ┌──────────────────────────────┐ │ ← garis kotak isian ikut MERAH saat error
│ │ uji1@koskita                 │ │
│ └──────────────────────────────┘ │
│ ! Format email belum benar       │ ← DI BAWAH KOLOM: teks merah kecil diawali
│                                  │   "! " (T1–T6, T30, T40, T56). Teks bantuan
│                                  │   kolom itu hilang sementara, diganti error
│ Kata sandi                       │
│ ┌──────────────────────────────┐ │
│ │ ••••••••                     │ │
│ └──────────────────────────────┘ │
│ Minimal 8 karakter.              │ ← BANTUAN KOLOM: teks abu, bukan error
│                                  │   (contoh di A2; T16, T57, T58)
│ ╭──────────────────────────────╮ │
│ │ Email atau kata sandi salah  │ │ ← BILAH MERAH MUDA: bentuk sama, latar
│ ╰──────────────────────────────╯ │   merah lembut, di atas tombol (T7, T36…)
│ ╭──────────────────────────────╮ │
│ │ Terlalu banyak percobaan. …  │ │ ← BILAH KUNING MUDA lagi (T8).
│ ╰──────────────────────────────╯ │   Kuning = tunggu, bukan salah isi
│ ┌──────────────────────────────┐ │
│ │           Masuk…             │ │ ← TEKS TOMBOL: tombol pudar, tidak bisa
│ └──────────────────────────────┘ │   diketuk sementara (T12, T12b, T62)
│                                  │
│   ┌──────────────────────────┐   │
│   │ Profil disimpan          │   │ ← TOAST: kotak gelap di bawah layar, hilang
│   └──────────────────────────┘   │   sendiri ±3 detik (T28/T29: 6 detik)
└──────────────────────────────────┘
```

Wireframe ini menumpuk semua bentuk dalam satu layar hanya untuk contoh. Di aplikasi, A1 menampilkan paling banyak satu bilah error sekaligus. Tanda `!` di depan error kolom ditambahkan oleh komponen (`shared/ui/fields.tsx:30`), bukan bagian dari teks persis 24.4, jadi **"! Email wajib diisi" tetap lolos untuk T1**.

| Istilah di 24.4 | Kalau dilihat di HP | Cara mencatat di daftar cek |
|---|---|---|
| di bawah kolom | Teks merah kecil diawali "! " di bawah kotak isian, garis kotaknya ikut merah | Lolos kalau teksnya sama dan ada di bawah kotak yang benar |
| bantuan kolom | Teks abu di bawah kotak isian | Bukan error. Lolos kalau teksnya muncul |
| bilah merah / kuning / info | Kotak selebar layar berlatar warna lembut (merah muda atau kuning muda), sudut bulat, tanpa ikon. "Bilah info" T9 memakai warna kuning muda | Warna ikut dinilai. T8 **harus kuning**, T7 **harus merah** |
| toast | Kotak gelap kecil di bawah, hilang sendiri | Kalau terlewat, ulangi langkahnya. Toast yang tidak sempat terbaca **bukan gagal** |
| kosong | Teks abu di area isi saat belum ada data, kadang dengan satu atau dua tombol bergaris di bawahnya. Tanpa gambar | Lolos kalau teksnya sama dan tombolnya (bila ada) bisa diketuk |
| panel merah | Area isi diganti kotak berlatar merah lembut berisi T59 + tombol "Coba lagi". Kalau data lama masih ada, yang muncul bilah tipis di atas data lama | Muncul saat server tidak terjangkau. Normal di K-7 |
| lencana | Label kecil berwarna di samping judul tugas/tagihan | Lolos kalau labelnya sama |
| dialog | Kotak konfirmasi di tengah layar dengan dua tombol | Lolos kalau judul dan nama tombolnya sama |
| teks aplikasi tujuan | Teks yang muncul di WhatsApp/aplikasi lain setelah memilih tujuan di menu bagikan | Cukup cek awal kalimatnya. **Jangan kirim** ke kontak asli. Kirim ke diri sendiri atau batalkan |
| (pembaca layar) | Hanya terdengar kalau TalkBack/VoiceOver menyala | Opsional (24.8) |

### 25.4 Aturan salin untuk `cek-manual-hp.md`

1. Salin teks persis dari kolom "Teks persis", termasuk titik dan tanda `…` (satu karakter elipsis, bukan tiga titik). Di layar keduanya terlihat sama, jadi **Lead PM tidak perlu membedakannya**. Aturan ini hanya untuk Gilang saat menyalin.
2. `{…}` diganti contoh nyata dari akun uji kalau memungkinkan, misal "Kamu bergabung ke Kamar 3B". Tulis juga bentuk aslinya dalam kurung supaya jelas bagian mana yang berganti.
3. Kolom "Sumber kode" **tidak disalin** ke daftar cek. Kolom itu untuk Joko saat mengecek acak (PMT-35 kriteria 2), bukan untuk Lead PM.
4. Kalau satu langkah bisa menghasilkan dua teks yang sama-sama benar (T17/T17b, T18 pengeluaran/pemasukan, T43 lunas/selesai), tulis keduanya dan tandai "salah satu".

### 25.5 Keputusan desain dan alasannya

1. **T6 dibetulkan di dokumen, bukan di kode.** Pesan di bawah kolom Email lebih tepat daripada bilah, karena kesalahannya memang ada di kolom itu dan kursor langsung diarahkan ke sana. Ini sesuai pola error bagian 5, spek A2 di bagian 6 ("409 `EMAIL_TAKEN` pesan di bawah field email"), dan WCAG 3.3.1 (error ditunjukkan di kolom yang salah). Jadi yang keliru hanya tabel 24.4, dan kodenya sudah benar sejak awal.
2. **Kamus bentuk pakai wireframe satu layar.** Lead PM mengecek sendiri tanpa tim. Satu gambar dengan semua bentuk pesan lebih cepat dipahami daripada definisi satu per satu, dan istilah tim jadi bisa dipetakan ke apa yang terlihat di layar.
3. **Tidak ada token, warna, atau komponen yang berubah.** Arah visual "Meja belajar anak kos" (bagian 1) dan token (bagian 2) tetap.

### 25.6 Asumsi

1. Rujukan baris diambil dari isi `apps/mobile/src` pada 29 Desember 2026, sesudah commit review arsitektur #6. Kode tidak berubah di iterasi ini (produk 26.4 no. 5), jadi rujukan ini tetap berlaku untuk review akhir.
2. "Teks persis" dinilai dari yang tampil di layar. Kalau sistem HP memotong toast panjang (T29) jadi dua baris, itu bukan gagal.

### 25.7 Catatan untuk peran lain

- **Gilang (QA):** pakai 24.4 yang sudah dibetulkan, ditambah 25.2. Kamus 25.3 (wireframe + tabel) boleh disalin utuh ke bagian awal `cek-manual-hp.md`. Untuk K-1, cek T6 **di bawah kolom Email**, bukan bilah.
- **Joko (Tech Lead):** untuk cek acak PMT-35 kriteria 2, rujukan baris di 24.4 dan 25.2 sudah dicocokkan ulang 29 Des. Perubahan di dokumen ini hanya 24.4 (T6, T16, T54), 24.9 no. 2, dan bagian 25 baru.
- **Hendra (Keamanan):** 25.3 baris "teks aplikasi tujuan" menyuruh Lead PM tidak mengirim pesan undangan atau tagih ke kontak asli. Kode grup uji tidak bocor ke orang luar.
- **Dimas, Eko, Fitri, Bagus:** tidak ada yang perlu diubah dari sisi desain.

## 26. Fase pematangan, status 2026-12-29 #7: desain beku untuk tes di HP

> Ditulis Citra, Selasa 29 Desember 2026. Bagian ini **status penutup**, bukan iterasi. Mengikuti produk 27.4 no. 2 dan 5 serta arsitektur 25: **nol layar, nol teks aplikasi, nol token, nol komponen baru**, kontrak tetap 1.7.0, kode tidak disentuh. Bagian 1–25 **tidak diubah**.

### 26.1 Status desain untuk semua layar MVP

Semua layar MVP sudah punya spek lengkap (isi, state memuat, kosong, error) di bagian 6. Tambahan iterasi ada di bagian 11–25. Peta layar untuk tes di HP ada di 24.1–24.3, teks yang diharapkan di 24.4 dan 25.2, dan kamus bentuk pesan di 25.3.

| Area | Layar (kode dari bagian 4) | Status |
|---|---|---|
| Akun | A1 Masuk, A2 Daftar, A3 Profil | Beku |
| Beranda | B1 Beranda | Beku |
| Dompet | D1 Dompet, D2 Form transaksi, D3 Atur anggaran, D4 Ringkasan kategori | Beku |
| Patungan | P1 Daftar grup, P2 Buat grup, P3 Gabung grup, P4 Detail grup, P5 Buat tagihan, P6 Detail tagihan | Beku |
| Kuliah | K1 Jadwal/Tugas, K2 Form jadwal, K3 Form tugas/ujian | Beku |

Totalnya tetap **17 layar**, sama dengan bagian 4. Tidak ada layar atau rute baru sejak itu.

Arah visual "Meja belajar anak kos" (bagian 1), token (bagian 2), komponen (bagian 7), dan aturan aksesibilitas WCAG 2.2 AA (bagian 8) tetap. **Desain dibekukan** sampai ada hasil tes HP atau arahan Lead PM.

### 26.2 Catatan baca untuk tiga temuan dokumen yang masih terbuka

Produk 27.6 memasukkan QA-PMT35-01, 02, dan 03 sebagai usulan yang **menunggu arahan Lead PM**. Karena itu bagian 24 sengaja **tidak aku ubah**. Supaya tidak ada yang salah baca sebelum usulannya disetujui, ini perilaku yang benar. Ketiganya sudah benar di `docs/qa/cek-manual-hp.md`, jadi **pegang daftar cek** kalau berbeda dengan 24.

| Temuan | Tertulis di bagian 24 | Yang benar (sudah ada di aplikasi dan daftar cek) |
|---|---|---|
| QA-PMT35-01 | 24.1: akun 2 menandai sudah transfer sebelum ada tagihan | Akun 2 membuat tagihan, akun 1 menandai "Aku sudah transfer", akun 2 Terima |
| QA-PMT35-02 | 24.4 T47 berbentuk "bilah merah" | **Panel bawah** saat Keluar grup dengan utang/piutang |
| QA-PMT35-03 | 24.4 T50 berbentuk "bilah merah" | Teks error **di bawah kolom Selesai** (pola "di bawah kolom" di 25.3) |

```
Kalau 24 dan daftar cek berbeda:

  docs/03-desain.md 24.x ──(belum dibetulkan, nunggu Lead PM)──┐
                                                               ▼
  docs/qa/cek-manual-hp.md ───────────────(PEGANGAN)──▶  Lead PM tes di HP
```

Kalau Lead PM menyetujui usulan 27.6, cukup satu langkah dokumen untuk mengganti ketiga baris itu di 24.1 dan 24.4, tanpa mengubah kode.

### 26.3 Cek kesiapan dari sisi desain (29 Des)

| # | Cek | Hasil |
|---|---|---|
| 1 | Semua layar MVP punya state memuat, kosong, dan error | Ya (bagian 5 dan 6) |
| 2 | Teks yang dicek Lead PM cocok dengan kode | Ya, dicocokkan ulang 29 Des (25.1). Kode tidak berubah sejak itu (arsitektur 25, review Joko) |
| 3 | Istilah bentuk pesan bisa dipahami orang awam | Ya, kamus 25.3 |
| 4 | Ada yang berubah di token, komponen, atau teks aplikasi | Tidak |
| 5 | Temuan dokumen terbuka | 3 (26.2), rendah, tidak memblokir |

Dari sisi desain: **KosKita siap untuk tes di HP.**

### 26.4 Keputusan dan alasannya

1. **Tidak mengubah bagian 24 sekarang.** Rina menempatkan QA-PMT35-01..03 sebagai usulan yang menunggu arahan Lead PM (produk 27.4 no. 3). Mengikuti keputusan itu menjaga dokumen yang lolos review #6 tetap sama.
2. **Tetap menulis catatan baca 26.2.** Isinya tidak mengubah keputusan apa pun, hanya menunjukkan pegangan yang benar (daftar cek), supaya Lead PM atau peran lain tidak menilai aplikasi pakai baris 24 yang keliru.
3. **Saran waktu tes ikut produk 27.4 no. 4:** iPhone sebaiknya dites sebelum awal Januari 2027, Android tanpa batas waktu. Tidak ada beda tampilan antara keduanya yang perlu dicek tambahan selain yang sudah ada di daftar cek.

### 26.5 Asumsi

1. Kode `apps/mobile/src` sama dengan yang lolos review #6. Dasarnya review Joko atas arsitektur #7 (`git diff` di `apps/`, `contracts/`, `infra/` kosong). Aku tidak mengecek ulang lewat git karena perintah shell diblokir di sesi ini.
2. Isi `docs/qa/cek-manual-hp.md` untuk K-4, T47, dan T50 sesuai yang dilaporkan Gilang di `docs/qa/2026-12-29-review-pmt35.md`.

### 26.6 Catatan untuk peran lain

- **Gilang, Hendra, Dimas, Eko, Fitri, Bagus, Indah:** tidak ada yang perlu diubah dari sisi desain.
- **Joko:** perubahan dokumen ini hanya bagian 26 baru. Bagian 1–25 tidak berubah.
