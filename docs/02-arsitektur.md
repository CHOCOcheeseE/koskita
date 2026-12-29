# 02 · Arsitektur: KosKita

> Pemilik dokumen: Bagus (Architect) · Versi 2.4 · 28 Desember 2026 · Kontrak `info.version` 1.7.0
> Versi 1.2: iterasi PTG-06 Tenggat bayar patungan, lihat [bagian 10](#10-iterasi-2026-11-26-ptg-06-tenggat-bayar-patungan).
> Versi 1.3: iterasi PTG-07 Buat lagi tagihan, mobile saja, lihat [bagian 11](#11-iterasi-2026-12-03-ptg-07-buat-lagi-tagihan).
> Versi 1.4: iterasi PTG-08 Pesan tagih siap kirim, mobile saja, plus keputusan QA-03 (definisi panjang judul), lihat [bagian 12](#12-iterasi-2026-12-08-ptg-08-pesan-tagih-siap-kirim).
> Versi 1.5: paket perbaikan PRB "Pesan tagih aman" (PRB-01 s.d. PRB-04), kontrak 1.3.0, lihat [bagian 13](#13-iterasi-2026-12-16-prb-pesan-tagih-aman).
> Versi 1.6: iterasi KLH-04 "Tandai ujian" di daftar tugas, kontrak 1.4.0, lihat [bagian 14](#14-iterasi-2026-12-17-klh-04-tandai-ujian).
> Versi 1.7: iterasi DPT-07 "Lanjut anggaran bulan lalu", mobile saja, kontrak 1.4.1 (teks), lihat [bagian 15](#15-iterasi-2026-12-22-dpt-07-lanjut-anggaran-bulan-lalu).
> Versi 1.8: paket perbaikan PRB-05 s.d. PRB-07 "Bulan anggaran ikut server", mobile saja, kontrak tetap 1.4.1, lihat [bagian 16](#16-iterasi-2026-12-24-prb-bulan-anggaran-ikut-server).
> Versi 1.9: iterasi DPT-08 "Jatah minggu ini", backend + mobile, kontrak 1.5.0 (penambahan saja), lihat [bagian 17](#17-iterasi-2026-12-25-dpt-08-jatah-minggu-ini).
> Versi 2.0: fase pematangan, paket pengerasan keamanan PMT-01 s.d. PMT-06, backend + sedikit mobile, kontrak 1.6.0 (perilaku, tanpa skema baru), lihat [bagian 18](#18-pematangan-2026-12-27-paket-pengerasan-keamanan).
> Versi 2.1: fase pematangan, smoke test PostgreSQL ([bagian 19](#19-pematangan-2026-12-27-2-smoke-test-ke-postgresql-asli)) dan paket 3b "Rapikan temuan rendah dan nit" PMT-11 s.d. PMT-16, kontrak tetap 1.6.0, plus keputusan W1 dan karakter terlarang (3c), lihat [bagian 20](#20-pematangan-2026-12-27-2-lanjutan-rapikan-temuan-rendah-dan-nit).
> Versi 2.2: fase pematangan, paket "Sesi dan teks aman" PMT-17 s.d. PMT-22, kontrak 1.7.0 (pola K154), lihat [bagian 21](#21-pematangan-2026-12-27-3-sesi-dan-teks-aman).
> Versi 2.3: fase pematangan, paket "Sesi tuntas dan Beranda/Dompet ikut tanggal server" PMT-23 s.d. PMT-29, mobile saja, kontrak tetap 1.7.0, lihat [bagian 22](#22-pematangan-2026-12-28-4-sesi-tuntas-dan-berandadompet-ikut-tanggal-server).
> Versi 2.4: fase pematangan, paket "Siap tes di HP" PMT-30 s.d. PMT-34, dokumen + satu kerapian mobile (PMT-33), kontrak tetap 1.7.0, lihat [bagian 23](#23-pematangan-2026-12-28-5-siap-tes-di-hp).
> Acuan produk: [`docs/01-produk.md`](01-produk.md) · Kontrak API: [`contracts/openapi.yaml`](../contracts/openapi.yaml)

Dokumen ini menetapkan struktur monorepo, pembagian modul, lapisan clean architecture, dan keputusan teknis. **Kontrak API di `contracts/openapi.yaml` adalah hukum**: mobile dan backend mengikutinya persis. Kalau ada celah, tulis di laporan, jangan diakali di kode.

---

## 1. Peta modul

Satu modul = satu area fitur. Nama modul (bahasa Inggris, kebab-case) sama di mobile, backend, dan tag kontrak.

| Modul | Kode produk | Fitur | Endpoint utama (operationId) |
|---|---|---|---|
| `health` | (DevOps) | Cek backend hidup | `getHealth` |
| `auth` | AKN | AKN-01, AKN-02 | `register`, `login`, `refreshTokens`, `logout` |
| `profile` | AKN | AKN-03 | `getMyProfile`, `updateMyProfile` |
| `home` | BRD | BRD-01, PTG-06c, KLH-04b (ujian lewat tidak tampil), DPT-08c (baris "Minggu ini" dari `budget.week`) | `getHomeToday` |
| `wallet` | DPT | DPT-01 s.d. DPT-04, DPT-07 (mobile saja), DPT-08 (`BudgetStatus.week`) | `listWalletCategories`, `listTransactions`, `createTransaction`, `getTransaction`, `updateTransaction`, `deleteTransaction`, `getMonthSummary`, `getBudgetStatus`, `setBudget` |
| `split-bill` | PTG | PTG-01 s.d. PTG-04, PTG-06a/b, PTG-07 dan PTG-08 (mobile saja, endpoint yang sama) | `listMyGroups`, `createGroup`, `joinGroup`, `getGroup`, `leaveGroup`, `getGroupBalances`, `listGroupBills`, `createBill`, `getBill`, `deleteBill`, `markSharePaid`, `confirmShare`, `rejectShare` |
| `study` | KLH | KLH-01, KLH-02, KLH-04 (jenis tugas/ujian, saringan `kind`) | `listSchedules`, `createSchedule`, `getSchedule`, `updateSchedule`, `deleteSchedule`, `listTasks`, `createTask`, `getTask`, `updateTask`, `deleteTask` |

`home` tidak punya tabel sendiri. Use case-nya memanggil interface dari `wallet`, `split-bill`, dan `study`.

## 2. Struktur monorepo

```
super-app/
├── apps/
│   ├── mobile/                      # Expo + expo-router (Dimas)
│   │   ├── app/                     # rute expo-router, file tipis: hanya re-export screen
│   │   │   ├── _layout.tsx          # provider QueryClient + auth gate
│   │   │   ├── (auth)/masuk.tsx, daftar.tsx
│   │   │   ├── (tabs)/_layout.tsx   # 4 tab: Beranda, Dompet, Patungan, Kuliah
│   │   │   ├── (tabs)/index.tsx, dompet.tsx, patungan.tsx, kuliah.tsx
│   │   │   └── ...                  # layar detail/form (transaksi, grup, tagihan, tugas, profil)
│   │   └── src/
│   │       ├── presentation/<module>/   # screens, komponen, hooks TanStack Query
│   │       ├── domain/<module>/         # entity, use case, interface repository (TS murni)
│   │       ├── data/<module>/           # implementasi repository (HTTP), mapper DTO ke entity
│   │       ├── data/api/schema.d.ts     # dibuat openapi-typescript dari kontrak, jangan diedit tangan
│   │       ├── data/api/client.ts       # fetch + bearer + refresh otomatis + parsing ErrorResponse
│   │       └── shared/                  # format Rupiah, tanggal WIB, tema, komponen UI umum
│   └── backend/                     # NestJS (Eko), prisma/ milik Fitri
│       ├── prisma/schema.prisma, migrations/, seed.ts
│       ├── src/
│       │   ├── main.ts              # globalPrefix 'v1', ValidationPipe, filter error
│       │   ├── app.module.ts
│       │   ├── common/              # PrismaService, JwtAuthGuard, @CurrentUser, AppError + filter,
│       │   │                        # Clock (waktu sekarang), helper WIB, cursor pagination
│       │   ├── contract/schema.d.ts # dibuat openapi-typescript, untuk mengetik mapper respons
│       │   └── <module>/
│       │       ├── presentation/    # controller, DTO class-validator, mapper ke respons kontrak
│       │       ├── domain/          # entity, rumus murni, use case, interface repository
│       │       ├── data/            # repository Prisma
│       │       └── <module>.module.ts
│       └── test/                    # e2e Jest + Supertest per modul
├── contracts/openapi.yaml           # Bagus
├── docs/
├── infra/                           # Indah (docker-compose PostgreSQL lokal, dsb.)
└── package.json                     # skrip root (Indah)
```

Nama file rute mobile memakai bahasa Indonesia karena tampil sebagai URL/judul layar; nama folder modul tetap bahasa Inggris.

## 3. Lapisan (clean architecture)

```mermaid
flowchart LR
  subgraph Mobile["apps/mobile"]
    MP["presentation<br/>screens, hooks TanStack Query"] --> MD["domain<br/>entity, use case,<br/>interface repository"]
    MDATA["data<br/>repository HTTP, mapper,<br/>client dari schema.d.ts"] -. implements .-> MD
  end

  subgraph Contract["contracts/openapi.yaml"]
    C[("OpenAPI 3.1<br/>/v1/...")]
  end

  subgraph Backend["apps/backend"]
    BP["presentation<br/>controller, DTO,<br/>mapper respons"] --> BD["domain<br/>rumus murni, use case,<br/>interface repository"]
    BDATA["data<br/>repository Prisma"] -. implements .-> BD
  end

  MDATA -- "HTTP JSON + Bearer JWT" --> BP
  C -. "openapi-typescript" .-> MDATA
  C -. "openapi-typescript" .-> BP
  BDATA --> DB[("PostgreSQL lokal")]
```

Aturan ketergantungan (arah panah = boleh import):

| Lapisan | Boleh import | Dilarang import |
|---|---|---|
| `domain` | sesama `domain` | `@nestjs/*`, `@prisma/client`, `react`, `react-native`, `expo-*`, `fetch`, `Date.now()` langsung (pakai `Clock`) |
| `data` | `domain`, Prisma / HTTP client, `schema.d.ts` | `presentation` |
| `presentation` | `domain` (use case), DI | Prisma atau `fetch` langsung |

Interface repository didefinisikan di `domain`. Implementasinya di `data`. Penghubungnya: provider NestJS (`{ provide: TRANSACTION_REPOSITORY, useClass: PrismaTransactionRepository }`) di backend, dan satu file `src/data/container.ts` di mobile.

### Rumus murni di domain backend

Rumus yang disebut produk dihitung **hanya di backend**, sebagai fungsi murni yang gampang dites. Mobile cuma menampilkan angka dari kontrak.

| File | Fungsi | Dipakai oleh |
|---|---|---|
| `wallet/domain/daily-allowance.ts` | `calculateDailyAllowance(input: { budget: number; spentBeforeToday: number; spentToday: number; daysLeftIncludingToday: number }): DailyAllowanceResult` | `getBudgetStatus`, `setBudget`, `getHomeToday` |
| `wallet/domain/weekly-allowance.ts` (tambahan 1.9) | `weekSliceOf(today: string): WeekSlice` dan `calculateWeeklyAllowance(input): WeeklyAllowanceResult` (bagian 17.4) | `getBudgetStatus`, `setBudget`, `getHomeToday` |
| `wallet/domain/category-summary.ts` | `summarizeByCategory(rows: { category: Category; amount: number }[]): CategoryTotal[]` (buang 0, urut terbesar, persen `Math.round`) | `getMonthSummary` |
| `split-bill/domain/split-equal.ts` | `splitEqually(total: number, participantIdsByJoinOrder: string[]): { userId: string; amount: number }[]` | `createBill` |
| `split-bill/domain/net-balances.ts` | `computeNetBalances(debts: { from: string; to: string; amount: number }[]): { from: string; to: string; amount: number }[]` (netto hanya per pasangan, satu grup) dan `summarizeForUser(entries, userId): { totalIOwe: number; totalOwedToMe: number; isSettledForUser: boolean }` | `getGroupBalances`, `leaveGroup`, `listMyGroups`, `getHomeToday` |
| `split-bill/domain/bill-deletion.ts` | `canDeleteBill(bill: { createdBy: string; payerId: string; shares: { userId: string; status: ShareStatus }[] }, actorId: string): boolean` (abaikan bagian milik `payerId`) | `deleteBill`, `Bill.canDelete` |
| `split-bill/domain/share-transition.ts` | `nextShareStatus(current: ShareStatus, action: 'mark-paid' \| 'confirm' \| 'reject', actor: 'owner' \| 'payer'): ShareStatus` (lempar `INVALID_SHARE_TRANSITION`) | `markSharePaid`, `confirmShare`, `rejectShare` |
| `split-bill/domain/invite-code.ts` | `createInviteCode(random: () => number): string` (alfabet `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`) | `createGroup` |
| `split-bill/domain/rules.ts` (tambahan 1.2) | `computeDueStatus(input: { dueDate: string \| null; billStatus: BillStatus; today: string }): { dueStatus: DueStatus; daysLeft: number \| null }` | semua respons `Bill`, `HomeSummary.dueShares` |
| `split-bill/domain/rules.ts` (tambahan 1.2) | `checkDueDate(dueDate: string, today: string): 'INVALID_DATE' \| 'BEFORE_TODAY' \| 'TOO_FAR' \| null` (rentang hari ini s.d. +366 hari) | `createBill` |
| `study/domain/schedule-conflict.ts` | `findConflicts(target, others): ScheduleConflict[]` (irisan `start < other.end && other.start < end`) | semua respons `ClassSchedule` |
| `study/domain/deadline-label.ts` | `deadlineLabel(deadline: Date, status: TaskStatus, now: Date): 'overdue' \| 'due_soon' \| null` | semua respons `StudyTask` |
| `common/time/wib.ts` | `todayWib(now)`, `monthWib(now)`, `daysLeftInMonthWib(now)`, `wibDayOfWeek(now)`, `wibDayRangeUtc(date)`; tambahan 1.9: `addDays(date, n)`, `isoWeekdayOfDate(date)` | semua modul |

## 4. Keputusan teknis

| # | Keputusan | Alasan singkat |
|---|---|---|
| K1 | Monorepo tanpa workspace manager; tiap app punya `package.json` sendiri, dipanggil `npm --prefix apps/<app>` | Paling sederhana, sesuai aturan perintah proyek, tidak ada konflik dependency Expo vs NestJS. |
| K2 | Kontrak OpenAPI 3.1 ditulis tangan (contract-first), tipe dibuat dengan `openapi-typescript` ke `apps/mobile/src/data/api/schema.d.ts` dan `apps/backend/src/contract/schema.d.ts` | Satu sumber kebenaran; kalau kontrak berubah, `tsc` di kedua app langsung merah. |
| K3 | Semua path diawali `/v1` (NestJS `setGlobalPrefix('v1')`) | Versi API eksplisit, aman untuk perubahan besar nanti. |
| K4 | Auth: access token JWT 15 menit + refresh token buram 30 hari, dirotasi tiap dipakai, disimpan hash-nya di DB | Sesuai AKN-02 "tetap masuk saat dibuka ulang" dan bisa dicabut saat Keluar; tanpa layanan pihak ketiga. |
| K5 | Hash kata sandi dengan `bcrypt` (cost 10); `password` maks 72 karakter | Batas input bcrypt; library gratis dan umum di NestJS. |
| K6 | Mobile menyimpan token di `expo-secure-store` | Gratis, terenkripsi di perangkat, bawaan Expo. |
| K7 | Mobile: saat dapat `401 TOKEN_EXPIRED`, `client.ts` memanggil `refreshTokens` sekali lalu mengulang request; gagal = hapus sesi, ke layar Masuk dengan pesan "Sesi berakhir, silakan masuk lagi" | Memenuhi kriteria AKN-02 sesi kedaluwarsa. |
| K8 | Uang = integer rupiah (`Int` di Prisma, maks 100.000.000 per nilai); total agregat pakai `BigInt`/`number` aman (< 2^53) | Prinsip produk "Rupiah utuh"; tidak ada floating point. |
| K9 | Waktu: simpan `timestamptz` UTC. Kolom tanggal transaksi = `date` (tanpa jam). Batas hari/bulan selalu dihitung di Asia/Jakarta lewat `common/time/wib.ts` | Aturan lintas modul produk; WIB tanpa DST jadi cukup offset +07:00 tetap. |
| K10 | `Clock` di-inject ke use case (bukan `new Date()` langsung) | Tes rumus jatah harian dan label deadline bisa memakai tanggal tetap, mis. 21 November. |
| K11 | Rumus (jatah harian, bagi rata, saldo netto, label deadline, bentrok jadwal) dihitung backend dan dikirim lewat kontrak | Saran PM; satu implementasi, satu set tes, mobile tidak menghitung ulang. |
| K12 | Paginasi kursor `?cursor=&limit=` (limit 1–100, bawaan 20) untuk transaksi, tagihan, tugas; kursor = base64 dari `(kolom urut, id)` | Stabil saat data bertambah. Grup dan jadwal tanpa paginasi karena kecil (grup ≤ 20 anggota, jadwal mingguan). |
| K13 | Error seragam `{ error: { code, message, details? } }`; 400 = validasi field, 422 = aturan bisnis, 404 untuk data pribadi milik orang lain. Pengecualian: grup/tagihan yang ada tapi saya bukan anggotanya → 403 `NOT_GROUP_MEMBER` | Mobile cukup satu parser error; 404 mencegah bocornya data pribadi. Grup boleh 403 karena ID grup memang dibagikan antar anggota dan pesannya membantu ("kamu bukan anggota grup ini"). |
| K14 | Data grup: cek keanggotaan di use case (`assertMember(groupId, userId)`), bukan di controller | Aturan "hanya anggota" dan "hanya pembayar" berada di domain dan ikut teruji. |
| K15 | Operasi tagihan yang mengubah status bagian dan status tagihan dijalankan dalam satu transaksi Prisma | Status `settled` tidak boleh tertinggal saat bagian terakhir lunas. |
| K16 | Kategori transaksi = enum tetap di kontrak, label Indonesia dari `listWalletCategories` | Kategori bawaan tidak bisa diubah pengguna di MVP; enum mencegah salah ketik. |
| K16a | Dua skema uang: `PositiveRupiah` (1–100.000.000) untuk nilai yang diinput pengguna, `RupiahTotal` (integer ≥ 1, tanpa batas atas) untuk hasil jumlah (`CategoryTotal.amount`, `BalanceEntry.amount`); total yang boleh 0 memakai `Rupiah` (≥ 0) | Batas 100 juta adalah aturan input, bukan batas agregat: dua transaksi Makan Rp60 juta = Rp120 juta tetap sah. |
| K16b | Saldo grup dinettokan **hanya per pasangan dalam satu grup**. Boleh keluar grup hanya jika tidak ada `BalanceEntry` dengan `from`/`to` = saya. `totalIOwe`/`totalOwedToMe` = jumlah entri `from`/`to` = saya; di Beranda dijumlah lintas grup tanpa saling dikurangi | Netto gabungan 0 bisa menyembunyikan utang nyata (A utang B Rp10.000, C utang A Rp10.000): kalau A keluar, utang ke B dan piutang dari C hilang dari catatan. |
| K17 | Status bagian tagihan (`belum_bayar`, `menunggu_konfirmasi`, `lunas`) dan status tugas (`belum`, `selesai`) memakai kata dari dokumen produk; enum lain bahasa Inggris | Mengikuti catatan PM untuk Fitri; satu istilah dari DB sampai layar. |
| K18 | Validasi ganda: Zod di form mobile (pesan langsung di field), class-validator di backend (sumber kebenaran) | AKN-01 minta form salah tidak dikirim; backend tetap tidak percaya klien. |
| K19 | Batasi percobaan `login` dan `register` dengan `@nestjs/throttler` in-memory, balas `429 TOO_MANY_REQUESTS` | Gratis, lokal, mencegah tebak kata sandi. Angka batas diserahkan ke Hendra. |
| K20 | Mobile baca URL backend dari `EXPO_PUBLIC_API_URL` (mis. `http://10.0.2.2:3000` untuk emulator Android, IP LAN untuk HP) | Jalan lokal tanpa cloud; diisi Indah di cara menjalankan. |

## 5. Aturan kontrak yang wajib diikuti

- Ringkasan aturan global ada di bagian `info.description` kontrak. Yang paling sering terlupa:
  - Nominal input `PositiveRupiah` = 1 sampai 100.000.000; desimal atau 0 → `400 VALIDATION_FAILED`. Hasil jumlah memakai `RupiahTotal` (tanpa batas atas) atau `Rupiah` (boleh 0).
  - `date` dan `YYYY-MM` = kalender WIB. `date-time` = UTC dengan akhiran `Z`.
  - Field opsional yang bisa dikosongkan bertipe `string | null`. `null` = hapus nilainya.
  - `PATCH` hanya mengubah field yang dikirim; hasil gabungannya divalidasi seperti `POST`.
- Kode error yang dipakai (selain `VALIDATION_FAILED`, `UNAUTHENTICATED`, `TOKEN_EXPIRED`, `NOT_FOUND`):

| Kode | Status | Dari |
|---|---|---|
| `EMAIL_TAKEN` | 409 | `register` |
| `INVALID_CREDENTIALS` | 401 | `login` |
| `SESSION_EXPIRED` | 401 | `refreshTokens` |
| `TOO_MANY_REQUESTS` | 429 | `login`, `register`, `joinGroup` (sejak kontrak 1.2.0 tercatat; perilakunya sudah ada) |
| `DATE_IN_FUTURE`, `CATEGORY_TYPE_MISMATCH` | 422 | transaksi |
| `MONTH_IN_FUTURE` | 422 | `listTransactions`, `getMonthSummary` |
| `MONTH_NOT_EDITABLE` | 422 | `setBudget` |
| `BUDGET_NOT_FOUND` | 404 | `getBudgetStatus` |
| `GROUP_NOT_FOUND` | 404 | `joinGroup` |
| `GROUP_FULL` | 409 | `joinGroup` |
| `NOT_GROUP_MEMBER` | 403 | `getGroup`, `leaveGroup`, `getGroupBalances`, `listGroupBills`, `createBill`, `getBill`, `deleteBill`, `markSharePaid`, `confirmShare`, `rejectShare`. Tidak dipakai di `listMyGroups`, `createGroup`, `joinGroup` |
| `BALANCE_NOT_SETTLED` | 409 | `leaveGroup` (masih ada `BalanceEntry` dengan `from`/`to` = saya) |
| `MIN_PARTICIPANTS`, `PARTICIPANT_NOT_MEMBER`, `SHARES_SUM_MISMATCH`, `SHARES_REQUIRED`, `SHARES_NOT_ALLOWED` | 422 | `createBill` |
| `NOT_BILL_CREATOR` | 403 | `deleteBill` |
| `BILL_HAS_PAYMENTS` | 409 | `deleteBill` (ada bagian milik peserta **selain pembayar** yang `lunas`; bagian pembayar tidak dihitung) |
| `NOT_SHARE_OWNER` | 403 | `markSharePaid` |
| `NOT_BILL_PAYER` | 403 | `confirmShare`, `rejectShare` |
| `INVALID_SHARE_TRANSITION` | 409 | `markSharePaid`, `confirmShare`, `rejectShare` |
| `TIME_RANGE_INVALID` | 422 | jadwal |
| `SCHEDULE_NOT_FOUND` | 422 | tugas |

- Transisi status bagian tagihan:

```mermaid
stateDiagram-v2
  [*] --> belum_bayar: tagihan dibuat
  [*] --> lunas: bagian milik pembayar
  belum_bayar --> menunggu_konfirmasi: markSharePaid (pemilik bagian)
  belum_bayar --> lunas: confirmShare (pembayar, tunai)
  menunggu_konfirmasi --> lunas: confirmShare (pembayar)
  menunggu_konfirmasi --> belum_bayar: rejectShare (pembayar)
```

- Kontrak hanya diubah Bagus. Cara kerja tim:
  1. Temukan celah → tulis di `laporan.md` (endpoint, field, alasan).
  2. Bagus memperbarui `contracts/openapi.yaml` dan menaikkan `info.version`.
  3. Mobile dan backend membuat ulang tipe:
     - `npx openapi-typescript contracts/openapi.yaml -o apps/mobile/src/data/api/schema.d.ts`
     - `npx openapi-typescript contracts/openapi.yaml -o apps/backend/src/contract/schema.d.ts`
  4. Cek kontrak valid: `npx @redocly/cli lint contracts/openapi.yaml` (3 warning bawaan boleh: tanpa lisensi, server localhost, health tanpa 4xx).

## 6. Rencana implementasi per langkah

Urutan mengikuti `01-produk.md` bagian 10. Tiap langkah berdiri sendiri: bisa dites dan direview tanpa langkah berikutnya.

| Langkah | Pemilik | Hasil | Bukti selesai |
|---|---|---|---|
| 0 | Fitri | `schema.prisma`: `User`, `RefreshToken`, `Transaction`, `Budget` (unik `userId+month`), `Group`, `GroupMember` (unik `groupId+userId`, `joinedAt`), `Bill`, `BillShare` (enum `ShareStatus`), `ClassSchedule`, `StudyTask`; semua nominal `Int` | `npx prisma migrate dev` jalan di PostgreSQL lokal |
| 0 | Indah | `infra/` PostgreSQL lokal + skrip root `dev:backend`, `dev:mobile`, `gen:api` | Backend `GET /v1/health` → `{ "status": "ok" }` |
| 1 | Eko, Dimas | Modul `auth`, `profile`, `common/` (guard, error filter, Clock, WIB) | e2e: daftar → 201, email sama → 409 `EMAIL_TAKEN`, login salah → 401 `INVALID_CREDENTIALS`, refresh dipakai dua kali → 401 `SESSION_EXPIRED`, respons tidak pernah memuat `password`/`passwordHash` |
| 2 | Eko, Dimas | Modul `wallet` | unit `calculateDailyAllowance({ budget: 1500000, spentBeforeToday: 1000000, spentToday: 20000, daysLeftIncludingToday: 10 })` → `dailyAllowance 50000`, `remainingToday 30000`; anggaran terlampaui → `dailyAllowance 0`, `overBudgetAmount > 0`; e2e transaksi tanggal besok → 422 `DATE_IN_FUTURE`; transaksi user lain → 404; dua transaksi Makan 60.000.000 sebulan → `getMonthSummary` `CategoryTotal.amount 120000000` lolos skema |
| 3 | Eko, Dimas | Modul `split-bill` | unit `splitEqually(100000, [a,b,c])` → `[33334, 33333, 33333]`; `computeNetBalances` A→B 70.000 dan B→A 20.000 → satu entri A→B 50.000; **saldo silang:** A→B 10.000 dan C→A 10.000 → dua entri, `summarizeForUser(A)` → `totalIOwe 10000`, `totalOwedToMe 10000`, `isSettledForUser false`, e2e `leaveGroup` oleh A → 409 `BALANCE_NOT_SETTLED`, `GroupSummary` A → `myNetBalance 0`, `isSettledForMe false`; **lintas grup:** A utang 10.000 di grup 1 dan dipiutangi 5.000 di grup 2 → Beranda `totalIOwe 10000`, `totalOwedToMe 5000`; **hapus tagihan:** B membuat tagihan dengan `payerId` = A (bagian A otomatis `lunas`) → `canDelete true` untuk B dan `deleteBill` oleh B → 204; setelah bagian peserta C `lunas` → 409 `BILL_HAS_PAYMENTS`; **agregat:** saldo pasangan > 100.000.000 (dua tagihan 60.000.000 ke orang yang sama) → `BalanceEntry.amount` lolos skema; e2e bukan anggota → 403, manual selisih → 422 `SHARES_SUM_MISMATCH`, konfirmasi oleh bukan pembayar → 403 `NOT_BILL_PAYER`, semua lunas → `status: settled` |
| 4 | Eko, Dimas | Modul `study` | unit jam 10:00–09:00 → `TIME_RANGE_INVALID`; 08:00–10:00 vs 09:00–11:00 hari sama → bentrok, 08:00–10:00 vs 10:00–12:00 → tidak bentrok; deadline kemarin → `overdue`, 23 jam lagi → `due_soon`, 25 jam lagi → `null`, status `selesai` → `null` |
| 5 | Eko, Dimas | Modul `home` | e2e pengguna baru → `budget: null`, `split.hasGroups: false`, array kosong; setelah data ada → angka sama dengan endpoint modul masing-masing; `upcomingTasks` maks 3 |
| 6 | semua | Should (DPT-05, KLH-03, PTG-05) | Hanya setelah 1–5 lolos QA dan review; butuh revisi kontrak dulu |

### Titik rawan untuk direview (Review Focus)

1. **Batas hari WIB.** Pada 1 Desember 00:30 WIB (UTC masih 30 November 17:30), "hari ini" harus 1 Desember dan bulan berjalan `2026-12`: transaksi bertanggal 1 Desember tidak boleh ditolak `DATE_IN_FUTURE`, dan jatah harian memakai anggaran Desember. Tes `todayWib` dan `monthWib` dengan jam ini dan dengan 23:30 WIB.
2. **Hari terakhir bulan.** `daysLeftIncludingToday` pada tanggal 30 November = 1, jatah harian = sisa anggaran penuh; tidak boleh bagi nol.
3. **Bagi rata dengan peserta sebagian.** Sisa Rp1 dibagikan berdasarkan urutan `joinedAt` di grup, bukan urutan array `participantIds` dari klien.
4. **Keluar lalu gabung lagi.** Anggota yang keluar (saldo 0) lalu masuk lagi dengan kode yang sama: tidak membuat duplikat, `joinedAt` baru; tagihan lamanya tetap bisa dibaca anggota lain.
5. **Akses silang.** ID transaksi/jadwal/tugas milik orang lain → 404; `billId` dari grup yang bukan grup saya → 403 `NOT_GROUP_MEMBER` (pengecualian K13). Hendra dan Gilang tolong uji keduanya.

## 7. Yang sengaja tidak masuk MVP

| Tidak masuk | Alasan |
|---|---|
| Tagihan rutin otomatis (DPT-05), pengingat lokal (KLH-03), riwayat tagihan per bulan (PTG-05) | Prioritas Should; kontrak ditambah setelah MVP lolos. |
| Target tabungan (DPT-06), ekspor CSV | Prioritas Could. |
| Lupa kata sandi / verifikasi email | Butuh layanan email; tidak ada yang gratis dan lokal. |
| Login Google, OTP SMS | Butuh layanan pihak ketiga (Won't). |
| Transfer uang, paylater, iklan, chat grup, marketplace | Won't di produk. |
| Push notification server | Butuh layanan push (Expo push = cloud). |
| Mode offline / sinkronisasi | Asumsi produk: butuh koneksi ke backend lokal. |
| Kategori buatan pengguna | Kategori bawaan cukup untuk MVP. |
| Ubah email, hapus akun, kelola anggota oleh admin grup | Tidak diminta di produk. |
| Zona waktu selain WIB | Asumsi produk. |
| Workspace manager (Turborepo/Nx), shared package TS | Belum perlu; tipe bersama cukup lewat file tipe hasil openapi-typescript. |
| Deploy cloud, EAS Build | Aturan proyek: gratis dan lokal saja. |

## 8. Asumsi yang saya ambil

1. Anggaran hanya bisa diatur untuk **bulan berjalan** (`setBudget` bulan lain → 422). Produk bilang "bisa diubah kapan saja di bulan berjalan" dan tidak menyebut bulan depan.
2. `remainingToday` tidak pernah negatif. Kalau hari ini sudah melebihi jatah, kelebihannya ada di `overTodayAmount`. Produk hanya melarang angka negatif untuk jatah harian, jadi aturan yang sama saya terapkan ke sisa hari ini.
3. Persentase kategori dibulatkan dengan `Math.round`, jadi totalnya bisa 99% atau 101%. Ini sesuai produk ("dibulatkan ke bilangan bulat").
4. Kode undangan tidak kedaluwarsa dan tidak bisa diganti di MVP.
5. Menghapus jadwal tidak menghapus tugas; `scheduleId` tugas jadi `null`.
6. `upcomingTasks` di Beranda ikut memuat tugas terlambat (deadline paling dekat = paling lampau, di urutan atas), karena tugas terlambat paling butuh perhatian.
7. Pembayar boleh siapa pun anggota grup, tidak harus peserta. Kalau pembayar ikut jadi peserta, bagiannya langsung `lunas`.
8. Aturan hapus tagihan PTG-02 ("belum ada bagian selain miliknya yang lunas") saya baca sebagai "selain milik **pembayar**", karena bagian pembayar selalu lunas sejak awal. Kalau dibaca "selain milik pembuat", tagihan yang dibayar orang lain tidak akan pernah bisa dihapus.
9. "Saldo Rp0" untuk keluar grup (PTG-01) berarti tidak ada utang maupun piutang per pasangan yang melibatkan saya, bukan netto gabungan 0.

## 9. Catatan untuk peran lain

- **Citra (Desain):** label deadline datang sebagai `overdue` / `due_soon`; teks "Hari ini" atau "Besok" dipilih mobile dari tanggal WIB deadline. Warna status bagian: tiga nilai `ShareStatus`.
- **Fitri (Database):** `Budget.month` simpan sebagai string `YYYY-MM` atau `date` hari pertama, bebas, asal unik per user. `GroupMember` perlu `joinedAt` (urutan bagi rata). Refresh token simpan hash, bukan token asli. `StudyTask.scheduleId` `onDelete: SetNull`.
- **Eko (Backend):** jangan tambah atau ubah field respons di luar kontrak. Mapper respons diketik dengan `components['schemas'][...]` dari `src/contract/schema.d.ts`.
- **Dimas (Mobile):** jangan menghitung ulang jatah harian, bagi rata, atau saldo; tampilkan dari API. Query key TanStack Query per modul; setelah mutasi transaksi/tagihan/tugas, invalidasi juga `['home','today']`.
- **Gilang (QA):** contoh angka di bagian 6 adalah tes minimum. Respons e2e bisa dicek terhadap skema kontrak.
- **Hendra (Keamanan):** perhatikan K4, K13, K14, K19 dan Review Focus no. 5.
- **Indah (DevOps):** butuh skrip `gen:api` (dua perintah openapi-typescript di bagian 5) dan variabel `EXPO_PUBLIC_API_URL`, `DATABASE_URL`, `JWT_ACCESS_SECRET` (nilai lokal acak, bukan rahasia berbayar).

---

## 10. Iterasi 2026-11-26: PTG-06 Tenggat bayar patungan

> Acuan produk: `docs/01-produk.md` bagian 12 (PTG-06a/b/c). Kontrak naik dari 1.1.0 ke **1.2.0**.

**Tujuan:** tagihan patungan bisa punya tanggal jatuh tempo, backend menghitung status tenggatnya, dan Beranda menampilkan maksimal 3 bagian milik saya yang paling dekat jatuh tempo.

**Arsitektur singkat:** tidak ada modul baru. `split-bill` mendapat satu kolom dan dua rumus murni; `home` mendapat satu sumber data baru lewat `HomeSources`. Mobile hanya menampilkan field dari kontrak.

### 10.1 Perubahan kontrak (semuanya penambahan)

| Lokasi di `openapi.yaml` | Perubahan | Kompatibel karena |
|---|---|---|
| `CreateBillRequest.dueDate` | `string \| null`, `format: date`, opsional | Request lama tanpa `dueDate` tetap valid; `null` = tanpa tenggat |
| `createBill` | `description` aturan validasi `dueDate` → `400 VALIDATION_FAILED`, `details.dueDate` | Kode error yang sudah ada |
| `Bill.dueDate` | `string \| null`, `format: date`, **required** | Field respons baru; klien lama mengabaikannya |
| `Bill.dueStatus` | `DueStatus` (`none \| upcoming \| due_soon \| overdue`), **required** | Sama |
| `Bill.daysLeft` | `integer \| null`, **required** (negatif = lewat tempo, `null` saat `none`) | Sama |
| `DueStatus` (skema baru) | Enum + aturan hitung + contoh tanggal 21/22/25/26 Nov | Baru |
| `DueShare` (skema baru) | `shareId, billId, groupId, groupName, billTitle, amount, dueDate, dueStatus, daysLeft` | Baru |
| `HomeSummary.dueShares` | `DueShare[]`, `maxItems: 3`, **required** (kosong = sembunyikan) | Field respons baru |
| `joinGroup` | Respons `429` (`TooManyRequests`) | Hanya dokumentasi; backend sudah memakai `ThrottlerGuard` di endpoint ini |

Tidak ada field yang dihapus, diganti nama, atau diganti tipe. Tidak ada endpoint baru.

### 10.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K21 | `dueDate` bertipe `date` (tanpa jam, WIB), sama seperti `Transaction.date` | Tenggat tagihan kos berupa tanggal ("sebelum tanggal 25"), bukan jam; konsisten dengan K9. |
| K22 | Tanggal di luar rentang hari ini..+366 hari ditolak **400** `VALIDATION_FAILED` dengan `details.dueDate`, bukan 422 | Mengikuti kriteria PTG-06a; pesan muncul langsung di kolom form seperti validasi field lain. Pengecualian kecil dari pola "422 untuk aturan yang butuh tanggal hari ini" (`DATE_IN_FUTURE`) dan dicatat di sini supaya tidak dianggap bug. |
| K23 | `dueStatus` **dan** `daysLeft` dihitung backend, keduanya wajib di respons | Catatan Joko: label "3 hari lagi / besok / hari ini / lewat N hari" butuh angka hari; mobile dilarang menghitung tanggal sendiri (K11). |
| K24 | `daysLeft` = selisih hari kalender WIB (`dueDate` − `todayWib(now)`), bukan selisih jam | Tidak ada efek jam: tagihan jatuh tempo 25 Nov tetap `due_soon` sampai 25 Nov 23:59 WIB dan jadi `overdue` tepat 26 Nov 00:00 WIB. |
| K25 | `HomeSummary.dueShares` dimasukkan ke `required` (array kosong kalau tidak ada) | Backend dan mobile berubah di iterasi yang sama; mobile tidak perlu menangani `undefined`. Pola sama dengan `upcomingTasks`. |
| K26 | Label "Telat" per peserta di detail tidak dijadikan field baru; aturannya: `Bill.dueStatus = overdue` **dan** `BillShare.status ≠ lunas` | Dua field kontrak sudah cukup, tanpa hitung tanggal di HP. Menambah field per bagian hanya menggandakan data. |
| K27 | Tenggat tidak bisa diubah (tidak ada `PATCH` tagihan) | Di luar lingkup PTG-06; kalau salah, hapus lalu buat ulang (aturan PTG-02). |
| K28 | Urutan `dueShares`: `dueDate` menaik, lalu `Bill.createdAt` menaik, lalu `shareId` | Deterministik untuk tes; yang lewat tempo otomatis di atas karena tanggalnya paling lampau. |

### 10.3 Alur data

```mermaid
flowchart LR
  subgraph Mobile
    F["Form tagihan<br/>date picker opsional"] -->|"createBill { dueDate? }"| API
    L["Daftar/detail tagihan<br/>label dari dueStatus + daysLeft"]
    H["Beranda<br/>kartu Patungan jatuh tempo"]
  end
  API["/v1 (kontrak 1.2.0)"] --> C["split-bill controller<br/>DTO: @IsOptional, format date"]
  C --> U["SplitBillUseCases.createBill<br/>checkDueDate(dueDate, todayWib)"]
  U --> R[("bills.due_date<br/>date, nullable")]
  R --> M["mapper Bill<br/>computeDueStatus(...)"] --> L
  R --> HS["HomeSources.dueShares(userId)"] --> HU["HomeUseCases.today<br/>slice(0,3)"] --> H
```

### 10.4 Rencana per peran (urut)

Tiap langkah bisa dites sendiri. Contoh tanggal di bawah adalah tes minimum, dengan `Clock` tetap.

**Langkah A: Fitri (Database)** · `apps/backend/prisma/`
- [ ] `Bill.dueDate DateTime? @db.Date @map("due_date")`. Migrasi baru, tagihan lama otomatis `NULL`.
- [ ] Indeks untuk query Beranda. Saran: `@@index([status, dueDate])` di `Bill`. Indeks `BillShare(userId, status)` yang sudah ada cukup untuk sisi bagian; kalau belum ada, tambahkan.
- [ ] Bukti: `npx prisma migrate dev` jalan; `docs/04-database.md` diperbarui.

**Langkah B: Eko (Backend)** · `apps/backend/src/`
- [ ] Regenerasi `src/contract/schema.d.ts` dari kontrak 1.2.0.
- [ ] `split-bill/domain/rules.ts`: `checkDueDate` dan `computeDueStatus` (tanpa import framework, tanggal hari ini masuk sebagai string `YYYY-MM-DD` dari `todayWib(clock.now())`). Pakai `isCalendarDate` dari `common/time/wib.ts` untuk `2026-02-30`.
- [ ] Unit test `computeDueStatus` dengan `dueDate = 2026-11-25`:
  - `today 2026-11-21`, `open` → `upcoming`, `daysLeft 4`
  - `today 2026-11-22`, `open` → `due_soon`, `3`
  - `today 2026-11-24`, `open` → `due_soon`, `1`
  - `today 2026-11-25`, `open` → `due_soon`, `0`
  - `today 2026-11-26`, `open` → `overdue`, `-1`
  - `today 2026-11-26`, `settled` → `none`, `null`
  - `dueDate null`, `open` → `none`, `null`
- [ ] Unit test `checkDueDate` dengan `today 2026-11-26`: `2026-11-26` → `null`; `2026-11-25` → `BEFORE_TODAY`; `2027-11-27` (+366) → `null`; `2027-11-28` → `TOO_FAR`; `2026-02-30` / `26-11-2026` → `INVALID_DATE`.
- [ ] DTO `CreateBillDto.dueDate`: `@IsOptional()` (terima `undefined` dan `null`), string; pesan Indonesia di `details.dueDate`: "Jatuh tempo tidak boleh sebelum hari ini", "Jatuh tempo paling lama 366 hari dari hari ini", "Format tanggal harus YYYY-MM-DD".
- [ ] Mapper `Bill` mengisi `dueDate`, `dueStatus`, `daysLeft` di semua respons (`createBill`, `getBill`, `listGroupBills`, `markSharePaid`, `confirmShare`, `rejectShare`).
- [ ] `HomeSources.dueShares(userId)` + `HomeUseCases.today` mengembalikan `dueShares` maks 3. Query: bagian milik user, `belum_bayar`, tagihan `open` dengan `due_date` tidak null, grup yang user **masih** anggotanya (join `GroupMember`), urut K28.
- [ ] e2e: buat tagihan dengan/ tanpa `dueDate`; `dueDate` kemarin → 400 `details.dueDate`; tagihan lama → `dueDate null, dueStatus none`; Beranda: 4 bagian memenuhi syarat → 3 teratas; bagian `menunggu_konfirmasi` tidak muncul; bagian milik pembayar tidak muncul; keluar grup → bagian grup itu tidak muncul; tidak ada data → `dueShares: []`.
- [ ] Respons e2e lolos skema kontrak 1.2.0; 160 tes lama tetap hijau.

**Langkah C: Dimas (Mobile)** · `apps/mobile/`
- [ ] Regenerasi `src/data/api/schema.d.ts`; `npm --prefix apps/mobile run typecheck` hijau.
- [ ] Form tagihan: kolom **Jatuh tempo** opsional (Zod: kosong atau `YYYY-MM-DD`; batas tanggal tetap dicek server dan pesan `details.dueDate` ditampilkan di kolom).
- [ ] Label di daftar dan detail tagihan memakai `dueStatus` + `daysLeft` saja (pemetaan teks di bagian 10.5). Label "Telat" per peserta mengikuti K26.
- [ ] Beranda: kartu "Patungan jatuh tempo" dari `dueShares`; disembunyikan kalau kosong; ketuk baris → detail tagihan (`groupId`, `billId`).
- [ ] Setelah `createBill`, `markSharePaid`, `confirmShare`, `rejectShare`, `deleteBill`: invalidasi `['home','today']` (sudah jadi aturan bagian 9).

**Langkah D: Gilang (QA), Hendra (Keamanan), Joko (Review)**
- [ ] Kasus tepi di 10.6, plus kasus `menunggu_konfirmasi` di tagihan `overdue` (tidak di Beranda, tapi tetap dapat label "Telat" di detail).

### 10.5 Pemetaan label (mobile, tanpa hitung tanggal)

| `dueStatus` | `daysLeft` | Teks | Gaya (Citra) |
|---|---|---|---|
| `none` | `null` | (tanpa label) | - |
| `upcoming` | > 3 | "Jatuh tempo 25 Nov" (format `dueDate`) | netral |
| `due_soon` | 3, 2 | "Jatuh tempo N hari lagi" | kuning |
| `due_soon` | 1 | "Jatuh tempo besok" | kuning |
| `due_soon` | 0 | "Jatuh tempo hari ini" | kuning |
| `overdue` | < 0 | "Lewat tempo N hari", N = −`daysLeft` | merah (sama dengan "Telat" per peserta) |

Memformat `dueDate` jadi "25 Nov" itu format tampilan, bukan menghitung status, jadi boleh di mobile.

### 10.6 Titik rawan untuk direview

1. **Pergantian hari WIB.** 25 Nov 23:30 WIB (UTC 16:30) → `due_soon`, `daysLeft 0`; 26 Nov 00:30 WIB (UTC 25 Nov 17:30) → `overdue`, `-1`. Hari ini selalu dari `todayWib`, jangan dari tanggal UTC.
2. **Batas validasi.** Tepat hari ini dan tepat +366 hari diterima; satu hari di luar keduanya ditolak 400.
3. **`settled` setelah lewat tempo.** Tagihan yang semua bagiannya lunas pada 27 Nov → `none`, label hilang, keluar dari Beranda.
4. **Kebocoran data Beranda.** `dueShares` hanya bagian milik pengguna sendiri dan hanya dari grup yang masih ia ikuti (catatan Hendra di produk 12.6).
5. **`dueDate` di kolom `date` Prisma.** Prisma membaca `@db.Date` sebagai `Date` UTC tengah malam; ubah ke string dengan `utcMidnightToDate` dan simpan dengan `dateToUtcMidnight` (helper `common/time/wib.ts`), jangan lewat `toISOString()` zona lokal.

### 10.7 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Ubah tenggat setelah dibuat (`PATCH` tagihan) | Belum ada endpoint ubah tagihan; di luar PTG-06. |
| Pengingat push / notifikasi lokal | Push butuh layanan cloud; notifikasi lokal menunggu uji di HP (KLH-03). |
| Denda otomatis | Aturan denda beda-beda per kos; cukup label lewat tempo. |
| Tagihan berulang (DPT-05) | Butuh penjadwal; nanti memakai `dueDate` yang sama. |
| Urutkan/filter daftar tagihan per tenggat | Produk minta urutan dan paginasi daftar tetap. |
| Paket pengerasan S3–S8 | Backlog produk 12.7; hanya `429` di `joinGroup` yang ikut karena cuma dokumentasi. |

### 10.8 Asumsi iterasi

1. `dueDate: null` di request diperlakukan sama dengan tidak dikirim. Produk hanya bilang "opsional", dan pola kontrak yang sudah ada memakai `null` untuk "tanpa nilai".
2. Batas +366 hari dihitung inklusif dari hari ini WIB (26 Nov 2026 → paling lama 27 Nov 2027).
3. Tagihan `settled` selalu `none` walau tanggalnya sudah lewat, sesuai PTG-06b.
4. Bagian di `dueShares` boleh berasal dari tagihan yang dibuat siapa pun, asal bagiannya milik saya dan saya bukan pembayar (bagian pembayar selalu `lunas`, jadi otomatis tersaring).

---

## 11. Iterasi 2026-12-03: PTG-07 Buat lagi tagihan

> Acuan produk: `docs/01-produk.md` bagian 13 (PTG-07a/b/c). **Kontrak tetap 1.2.0, tidak ada perubahan sama sekali.**

**Tujuan:** pembuat atau pembayar tagihan bisa membuka form tagihan baru yang sudah terisi dari tagihan lama, dengan judul dan tenggat maju sebulan, lalu menyimpannya lewat endpoint yang sudah ada.

**Arsitektur singkat:** fitur ini murni di `apps/mobile`, modul `split-bill`. Tidak ada modul, endpoint, field, kolom, atau migrasi baru. Aturan isian awal dan saran judul/tenggat ditaruh sebagai fungsi murni di `domain/split-bill/`; layar hanya merangkai data dari dua query yang sudah ada.

### 11.1 Konfirmasi kontrak: cukup `getBill` + `getGroup` + `createBill`

| Kebutuhan PTG-07 | Sumber di kontrak 1.2.0 | Cukup? |
|---|---|---|
| Siapa yang melihat tombol (07a) | `Bill.createdBy.userId`, `Bill.payer.userId` dibanding id saya | Ya |
| Tombol untuk `open` dan `settled` (07a) | `Bill.status` (tidak dipakai untuk menyaring) | Ya |
| Grup yang sama (07a) | `Bill.groupId` | Ya |
| Total, cara bagi (07b) | `Bill.totalAmount`, `Bill.splitMethod` | Ya |
| Pembayar (07b) | `Bill.payer.userId` | Ya |
| Peserta dan nominal manual (07b) | `Bill.shares[].user.userId`, `Bill.shares[].amount` | Ya |
| Anggota yang sudah keluar (07b) | `GroupDetail.members[]` dari `getGroup` (anggota aktif saja, urut `joinedAt`) | Ya |
| Judul dan tenggat lama (07c) | `Bill.title`, `Bill.dueDate` | Ya |
| Simpan tagihan baru | `POST /v1/groups/{groupId}/bills` (`createBill`), body `CreateBillRequest` | Ya, validasi server sama persis |
| Tagihan sumber tidak bisa dibaca | `getBill` → `403 NOT_GROUP_MEMBER` / `404 NOT_FOUND` | Ya |

Kesimpulan: `contracts/openapi.yaml`, `apps/backend`, dan `apps/backend/prisma` **tidak disentuh**. `info.version` tetap 1.2.0, jadi `schema.d.ts` di kedua app tidak perlu dibuat ulang.

### 11.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K29 | Navigasi lewat param query di rute yang sudah ada: `/grup/[id]/tagihan-baru?dariTagihan=<billId>`. Tanpa param = form kosong seperti sekarang | Satu layar form, satu jalur simpan; tidak ada rute atau layar baru. Nama param bahasa Indonesia mengikuti nama file rute (bagian 2). |
| K30 | Form salinan memuat tagihan sumber dengan `useBill(dariTagihan)` (query key `getBill` yang sudah ada, biasanya sudah ada di cache dari layar detail) dan anggota dengan `useGroup(id)` | Tanpa endpoint baru; data selalu dari kontrak. |
| K31 | Pengecualian kecil dari K11: mobile **boleh** menghitung **saran** judul dan tenggat (PTG-07c) | Ini nilai awal isian form, bukan angka resmi. Server tetap memvalidasi `dueDate` dengan `checkDueDate` dan tetap menghitung bagi rata, `dueStatus`, `daysLeft`. Pengguna bisa mengubah sebelum simpan. |
| K32 | "Hari ini" untuk saran tenggat memakai variabel `today = todayWib(clock.now())` yang **sama** dengan batas picker (`dueDateRange(today)`) di form | Menjawab catatan Joko no. 4 untuk form ini: satu sumber hari ini, jadi saran selalu di dalam rentang picker. |
| K33 | Isian awal dihitung **sekali** saat kedua query pertama kali sukses (state awal form), bukan diturunkan ulang tiap render | Perubahan pengguna tidak tertimpa saat query di-refetch di latar belakang. |
| K34 | `Bill.groupId` ≠ `id` di rute dianggap sama dengan gagal muat: "Tagihan tidak bisa disalin", form tidak dibuka | Menjamin "grup yang sama" (07a) walau URL diketik tangan. |
| K35 | Body yang dikirim dibentuk oleh jalur simpan yang sudah ada (field `CreateBillRequest` saja: `title`, `totalAmount`, `payerId`, `splitMethod`, `participantIds` **atau** `shares`, `dueDate`). Id, status, `createdAt` tagihan lama tidak pernah masuk body | Catatan Hendra: server menolak field lain lewat `forbidNonWhitelisted`; tagihan baru mulai dari status awal PTG-02/03. |
| K36 | Peserta yang sudah keluar disaring di fungsi domain **dan** tetap disaring lagi oleh form saat kirim (`participants = checked ∩ members`, perilaku yang sudah ada) | Kriteria "peserta yang sudah keluar tidak pernah ikut terkirim"; dua lapis karena anggota bisa berubah setelah muat ulang. |

### 11.3 Alur data

```mermaid
flowchart LR
  D["Detail tagihan<br/>/tagihan/[id]<br/>tombol Buat lagi<br/>(canRepeatBill)"] -->|"router.push<br/>/grup/[groupId]/tagihan-baru<br/>?dariTagihan=billId"| Q1
  subgraph F["Form tagihan baru (create-bill-screen)"]
    Q1["useBill(dariTagihan)<br/>GET /v1/bills/{billId}"]
    Q2["useGroup(id)<br/>GET /v1/groups/{groupId}"]
    P["domain: prefillFromBill(bill, members, myId, today)<br/>nextMonthTitle, suggestNextDueDate"]
    Q1 --> P
    Q2 --> P
    P --> S["state awal form<br/>+ catatan N peserta keluar"]
  end
  S -->|"Simpan: createBill<br/>POST /v1/groups/{groupId}/bills"| API["/v1 (kontrak 1.2.0, tidak berubah)"]
  API --> N["buka detail tagihan baru<br/>invalidasi bills grup + home today"]
```

### 11.4 Fungsi domain mobile (TS murni, tanpa import React/Expo)

Tempat: berkas baru `apps/mobile/src/domain/split-bill/repeat-bill.ts` (atau digabung ke `split-bill.ts`, bebas, asal di `domain/`). Tes di `apps/mobile/test/`.

```ts
/** PTG-07a: tombol hanya untuk pembuat atau pembayar, status apa pun. */
export function canRepeatBill(bill: Pick<Bill, 'createdBy' | 'payer'>, myId: string): boolean;

/** PTG-07c: ganti nama bulan Indonesia pertama (kata utuh, tidak peka huruf) ke bulan berikutnya,
 *  gaya huruf ikut (Maret/maret/MARET); Desember + spasi + tahun 4 digit → Januari + tahun+1;
 *  hasil dipotong 60 karakter. Tanpa nama bulan → judul apa adanya. */
export function nextMonthTitle(title: string): string;

/** PTG-07c: null → null. Selain itu tanggal hari ke-D di bulan paling awal yang > bulan tenggat lama
 *  dan tanggal hasilnya >= today; D dipotong ke hari terakhir bulan. Semua string 'YYYY-MM-DD' (WIB). */
export function suggestNextDueDate(oldDueDate: string | null, today: string): string | null;

export interface RepeatBillPrefill {
  title: string;
  totalAmount: number;
  payerId: string;                        // payer lama jika masih anggota, kalau tidak myId
  splitMethod: SplitMethod;
  participantIds: string[];               // anggota aktif saja, urut members (joinedAt)
  manualAmounts: Record<string, number>;  // hanya untuk manual, tanpa bagian Rp0, anggota aktif saja
  dueDate: string | null;
  droppedParticipants: number;            // N untuk "N peserta lama sudah keluar grup dan tidak diikutkan"
}

/** PTG-07b: gabungan semua aturan isian awal. */
export function prefillFromBill(bill: Bill, members: GroupMember[], myId: string, today: string): RepeatBillPrefill;
```

Catatan aturan yang gampang terlewat:
- Peserta bagi rata = semua `shares[].user.userId`, termasuk bagian pembayar jika pembayar ikut jadi peserta (bagian itu memang ada di `shares` dengan status `lunas`).
- Bagian manual Rp0 dibuang **sebelum** menghitung `droppedParticipants`, supaya catatan hanya menghitung peserta yang benar-benar keluar grup.
- Sisa peserta < 2 tidak dicegah di domain; form terbuka dan validasi "Peserta minimal 2 orang" yang sudah ada menahan simpan (PTG-07b).
- Manual dengan peserta terbuang: nominal sisa tetap, selisih ditampilkan `manualSplitGap` yang sudah ada.

### 11.5 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Tombol sekunder "Buat lagi" di detail tagihan (di bawah daftar peserta) dan satu baris catatan peserta keluar di form. Tidak ada layar baru.

**Langkah B: Dimas (Mobile)** · `apps/mobile/`
- [ ] Fungsi domain di 11.4 + tes untuk **semua** contoh PTG-07c (lima judul, lima tenggat) dan kasus tepi 11.6.
- [ ] Detail tagihan: tombol "Buat lagi" jika `canRepeatBill(bill, myId)`; `router.push({ pathname: '/grup/[id]/tagihan-baru', params: { id: bill.groupId, dariTagihan: bill.id } })`.
- [ ] `create-bill-screen.tsx`: baca `dariTagihan` dari `useLocalSearchParams`. Jika ada: tunggu `useBill` + `useGroup`; gagal (403/404) atau `groupId` beda → pesan "Tagihan tidak bisa disalin", form tidak dirender. Sukses → isi state awal dari `prefillFromBill(...)` sekali (K33), tampilkan catatan jika `droppedParticipants > 0`.
- [ ] Satu `today` untuk picker dan saran (K32). Jalur simpan, invalidasi query, dan navigasi ke detail tagihan baru memakai yang sudah ada.
- [ ] Rapikan format `home-screen.tsx:25` (catatan Joko no. 3).
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau.

**Langkah C: Fitri, Eko, Indah**
- [ ] Tidak ada pekerjaan wajib. Tes backend tetap 196 hijau tanpa diubah. Indah boleh menjalankan smoke test Beranda ke PostgreSQL asli (catatan Joko no. 2).

**Langkah D: Gilang (QA), Hendra (Keamanan), Joko (Review)**
- [ ] Kasus tepi 11.6. Joko cek `git diff --stat` tidak menyentuh `contracts/` dan `apps/backend/`.

### 11.6 Titik rawan untuk direview

1. **Kata utuh dan gaya huruf.** "Novembering" tidak berubah; "listrik maret" → "listrik april"; "WIFI NOVEMBER" → "WIFI DESEMBER"; hanya nama bulan **pertama** yang diganti ("Mei-Juni" → "Juni-Juni" adalah perilaku yang disepakati, bukan bug).
2. **Desember dan tahun.** "Kos Desember 2026" → "Kos Januari 2027"; "Kos Desember" → "Kos Januari" (tanpa tahun, tidak ditambah); judul 60 karakter yang memanjang tetap dipotong 60.
3. **Bulan pendek dan kabisat.** 31 Jan 2027 (hari ini 5 Feb 2027) → 28 Feb 2027; 31 Jan 2028 (hari ini 1 Feb 2028) → 29 Feb 2028. Salinan berikutnya memakai `dueDate` tagihan sumber yang baru (28), itu perilaku yang wajar karena sumbernya memang tanggal 28.
4. **Tenggat lama jauh di belakang.** 25 Agu 2026 (hari ini 3 Des 2026) → 25 Des 2026, bukan 25 Sep 2026; 2 Nov 2026 (hari ini 3 Des) → 2 Jan 2027.
5. **Batas hari WIB.** Saran tenggat memakai `todayWib`, jangan tanggal UTC perangkat (3 Des 00:30 WIB = 2 Des 17:30 UTC).
6. **Anggota keluar.** Rata dan manual; pembayar lama keluar → pembayar = saya; sisa peserta < 2 → simpan tertahan; tidak ada `userId` mantan anggota di body request.
7. **Akses.** Anggota bukan pembuat/pembayar tidak melihat tombol; `dariTagihan` milik grup lain → "Tagihan tidak bisa disalin" (server tetap mengembalikan 403 untuk grup yang bukan grup saya).

### 11.7 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Tagihan rutin otomatis (DPT-05) | Butuh penjadwal backend; PTG-07 menguji polanya dulu (produk 13.4). |
| Endpoint `POST /bills/{id}/duplicate` | Tidak perlu: data sudah lengkap di `getBill`, dan duplikasi di server melewatkan langkah "cek dulu" yang diminta produk. |
| Field `sourceBillId` / tautan ke tagihan asal | Tidak diminta produk; menambah kolom dan field kontrak. |
| Salin ke grup lain, salin banyak sekaligus, ubah tagihan lama | Di luar lingkup produk 13.5. |
| Nama bulan singkatan ("Nov", "Des") atau bahasa Inggris | Produk hanya menyebut nama bulan Indonesia lengkap. |
| Paket perbaikan QA-01 dan pengerasan S3–S7, D1 | Backlog produk 13.7; menyentuh kontrak/backend. |

### 11.8 Asumsi iterasi

1. Hanya nama bulan pertama yang diganti, sesuai teks produk "nama bulan pertama".
2. Gaya huruf ditiru per tiga pola: semua kecil, semua besar, huruf awal besar. Campuran lain ("noVEMber") memakai huruf awal besar.
3. Tahun ikut naik hanya bila "Desember" langsung diikuti satu spasi lalu 4 digit; tahun di tempat lain di judul tidak diubah.
4. Tombol "Buat lagi" tetap tampil walau sebagian peserta lama sudah keluar; penyaringan terjadi di form (PTG-07b).
5. Param bernama `dariTagihan` (saran Rina diterima).

## 12. Iterasi 2026-12-08: PTG-08 Pesan tagih siap kirim

> Acuan produk: `docs/01-produk.md` bagian 14 (PTG-08a/b/c). **Kontrak tetap 1.2.0, tidak ada perubahan sama sekali.**

**Tujuan:** pembayar tagihan bisa membuka menu bagikan bawaan HP berisi pesan tagih yang rapi, untuk semua peserta yang belum bayar (08a) atau untuk satu orang (08b), dalam 2 ketukan.

**Arsitektur singkat:** fitur ini murni di `apps/mobile`, modul `split-bill`. Tidak ada modul, rute, endpoint, field, kolom, migrasi, atau dependensi baru. Aturan "kapan tombol tampil" dan "isi pesan" ditaruh sebagai fungsi murni di `domain/split-bill/`; layar detail tagihan (P6) hanya memanggil fungsi itu lalu `Share.share` dari `react-native` (pola yang sama dengan kode undangan di `apps/mobile/src/shared/ui/misc.tsx`).

### 12.1 Konfirmasi kontrak: cukup `getBill` + `getGroup`

| Kebutuhan PTG-08 | Sumber di kontrak 1.2.0 | Cukup? |
|---|---|---|
| Pengguna = pembayar (08a/b) | `Bill.payer.userId` dibanding id saya (`useMyId`) | Ya |
| Tagihan masih `open` (08a/b) | `Bill.status` | Ya |
| Siapa belum bayar dan berapa (08c) | `Bill.shares[]` (`user.userId`, `user.name`, `amount`, `status`), sudah urut `joinedAt` | Ya |
| Judul tagihan (08c) | `Bill.title` | Ya |
| Nama penalang di "Transfer ke …" (08c) | `Bill.payer.name` | Ya |
| Baris tenggat (08c) | `Bill.dueDate`, `Bill.dueStatus`, `Bill.daysLeft` (dari server, mobile tidak menghitung) | Ya |
| Nama grup (08c) | `GroupDetail.name` dari `getGroup` (`Bill` tidak membawa nama grup) | Ya, opsional: tanpa nama grup pesan tetap jadi |
| Kirim pesan | Tidak lewat API. `Share.share` bawaan React Native | Ya, tanpa dependensi baru |

Kesimpulan: `contracts/openapi.yaml`, `apps/backend`, dan `apps/backend/prisma` **tidak disentuh**. `info.version` tetap 1.2.0, `schema.d.ts` di kedua app tidak perlu dibuat ulang. Tidak ada endpoint "kirim pengingat" karena aplikasi memang tidak mengirim apa pun sendiri.

### 12.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K37 | Penentu tombol dan penyusun pesan adalah fungsi murni di berkas baru `apps/mobile/src/domain/split-bill/remind-bill.ts` | Bisa dites tanpa React; layar tetap tipis (aturan lapisan bagian 3). |
| K38 | Format rupiah dan tanggal **disuntikkan** ke fungsi domain lewat parameter `fmt` (`{ rupiah, date }`), diisi layar dari `formatRupiah` (`shared/format.ts`) dan `formatDueMessageDate` (K39) | `domain/` mobile sekarang tidak mengimpor `shared/`; menyuntik formatter menjaga aturan itu dan tetap memakai helper yang sudah ada (permintaan produk 14.6). |
| K39 | Tanggal di pesan selalu lengkap dengan tahun: `d Mmm yyyy` (contoh `25 Des 2026`). Helper baru kecil `formatDueMessageDate(dueDate)` di `apps/mobile/src/shared/due-text.ts`, memakai daftar singkatan bulan yang sudah ada di berkas itu | Pesan diteruskan dan dibaca di luar aplikasi, jadi tidak boleh bergantung pada "tahun ini" perangkat (beda dengan `dueLabelText`). |
| K40 | Baris tenggat memakai `dueStatus` + `daysLeft` server apa adanya; `due_soon` dengan `daysLeft <= 0` dianggap "hari ini" | Sama dengan K11 dan `dueLabelText`; satu sumber kebenaran untuk tenggat. |
| K41 | Nama grup diambil dari `useGroup(bill.groupId)` di layar; selama belum termuat atau gagal, `groupName = null` dan tombol **tetap** aktif | Produk 08c: tanpa nama grup bagian " di grup …" dihilangkan. Tagihan tidak perlu menunggu query kedua. |
| K42 | `Share.share` dibungkus `try/catch`; hasil `dismissedAction` diabaikan diam-diam; error → toast "Menu bagikan tidak bisa dibuka" | Kriteria 08a. Tidak ada mutasi, tidak ada invalidasi query. |
| K43 | Pesan **hanya** berisi judul, nama grup, nama peserta, nominal, tanggal, nama pembayar | Catatan Hendra 14.6: tanpa email, token, id, tautan, atau nomor rekening. |
| K44 | Keputusan QA-03 (lihat 12.6): "60 karakter" judul = **60 code point Unicode**. Diterapkan di iterasi paket perbaikan berikutnya, bukan sekarang | Produk 14.6 minta keputusannya saja dulu; iterasi ini menjanjikan kontrak tidak berubah. |

### 12.3 Alur data

```mermaid
flowchart LR
  subgraph P6["Detail tagihan /tagihan/[id] (bill-detail-screen)"]
    Q1["useBill(id)<br/>GET /v1/bills/{billId}"]
    Q2["useGroup(bill.groupId)<br/>GET /v1/groups/{groupId}<br/>(opsional, untuk nama grup)"]
    D["domain: canRemindBill, remindableShares,<br/>buildRemindAllMessage, buildRemindOneMessage"]
    Q1 --> D
    Q2 -.->|"name atau null"| D
    D --> B1["Tombol 'Ingatkan yang belum bayar'"]
    D --> B2["Tombol 'Ingatkan' per baris belum_bayar"]
  end
  B1 -->|"Share.share({ message })"| S["Menu bagikan bawaan HP<br/>(WhatsApp, LINE, salin, batal)"]
  B2 -->|"Share.share({ message })"| S
  S -.->|"tidak ada panggilan API,<br/>tidak ada yang tersimpan"| X["/v1 kontrak 1.2.0 tidak berubah"]
```

### 12.4 Fungsi domain mobile (TS murni, tanpa import React/Expo)

Tempat: berkas baru `apps/mobile/src/domain/split-bill/remind-bill.ts`. Tes di berkas baru `apps/mobile/test/remind-bill.test.ts`.

```ts
import type { Bill, BillShare } from './split-bill';

/** Formatter dari lapisan atas (K38). */
export interface RemindFormat {
  rupiah: (amount: number) => string;   // formatRupiah → "Rp33.334"
  date: (dueDate: string) => string;    // formatDueMessageDate → "25 Des 2026"
}

/** Bagian yang boleh ditagih: status belum_bayar dan bukan milik pembayar, urutan shares dari server. */
export function remindableShares(bill: Pick<Bill, 'payer' | 'shares'>): BillShare[];

/** PTG-08a: tombol tampil hanya jika saya pembayar, tagihan open, dan remindableShares tidak kosong. */
export function canRemindBill(bill: Pick<Bill, 'payer' | 'status' | 'shares'>, myId: string): boolean;

/** PTG-08b: tombol per baris = canRemindBill && share ada di remindableShares. */
export function canRemindShare(bill: Pick<Bill, 'payer' | 'status' | 'shares'>, share: BillShare, myId: string): boolean;

/** Baris tenggat PTG-08c, atau null untuk dueStatus none (baris tidak ada). */
export function dueLine(bill: Pick<Bill, 'dueDate' | 'dueStatus' | 'daysLeft'>, fmt: RemindFormat): string | null;

/** PTG-08a: pesan untuk semua yang belum bayar. groupName null → tanpa " di grup …". */
export function buildRemindAllMessage(bill: Bill, groupName: string | null, fmt: RemindFormat): string;

/** PTG-08b: pesan untuk satu orang. */
export function buildRemindOneMessage(bill: Bill, share: BillShare, groupName: string | null, fmt: RemindFormat): string;
```

Susunan teks (baris dipisah `\n`, tanpa spasi di ujung baris, tanpa baris kosong):

| Bagian | Pesan semua (08a) | Pesan satu orang (08b) |
|---|---|---|
| Pembuka | `Halo! Pengingat patungan "<judul>"<grup>:` | `Halo <nama>! Pengingat patungan "<judul>"<grup>: bagianmu <rupiah>.` |
| Rincian | satu baris `- <nama>: <rupiah>` per bagian `remindableShares` | (tidak ada) |
| Tenggat | `dueLine(...)` jika tidak `null` | sama |
| Penutup | `Transfer ke <payer.name> ya, lalu ketuk "Aku sudah transfer" di KosKita. Makasih!` | sama |

> Catatan 16 Desember 2026: kalimat penutup disamakan dengan desain 9.6 dan kode (label tombol yang sebenarnya), sesuai catatan QA 8 Desember. Sejak PRB-01, semua `<judul>`, `<nama>`, `<nama grup>`, dan `<payer.name>` lewat `safeText` dulu (lihat 13.4).

`<grup>` = ` di grup <nama grup>` atau string kosong. `dueLine`:

| `dueStatus` | `daysLeft` | Teks |
|---|---|---|
| `none` | `null` | `null` (baris dihilangkan) |
| `upcoming` | ≥ 4 | `Jatuh tempo 25 Des 2026.` |
| `due_soon` | ≤ 0 | `Jatuh tempo 25 Des 2026 (hari ini).` |
| `due_soon` | 1 | `Jatuh tempo 25 Des 2026 (besok).` |
| `due_soon` | 2–3 | `Jatuh tempo 25 Des 2026 (N hari lagi).` |
| `overdue` | < 0 | `Sudah lewat tempo N hari (jatuh tempo 25 Des 2026).` dengan N = `-daysLeft` |

Catatan yang gampang terlewat:
- Judul dan nama tidak dipotong dan tidak di-escape; judul berisi tanda kutip atau emoji tetap disalin utuh. (Diubah 16 Des: sebelumnya "apa adanya"; sekarang dinetralkan `safeText` dulu, lihat 13.4.)
- Bagian pembayar (status `lunas` otomatis) tidak pernah masuk rincian, karena disaring berdasarkan `userId` pembayar, bukan status saja.
- Jika `dueStatus` bukan `none` tetapi `dueDate`/`daysLeft` `null` (seharusnya tidak terjadi menurut kontrak), `dueLine` mengembalikan `null` agar pesan tetap aman.
- Pemanggilan dengan daftar kosong (seharusnya dicegah `canRemindBill`) tetap menghasilkan teks tanpa baris rincian, bukan error.

### 12.5 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Tombol sekunder "Ingatkan yang belum bayar" di P6 dekat daftar peserta (tidak bersaing dengan Konfirmasi/Tolak), tombol kecil "Ingatkan" di baris `belum_bayar`, ukuran sentuh ≥ 44 pt, label pembaca layar (misal "Ingatkan Nadia, bagian 33 ribu 334 rupiah").

**Langkah B: Dimas (Mobile)** · `apps/mobile/`
- [ ] `domain/split-bill/remind-bill.ts` sesuai 12.4 + `test/remind-bill.test.ts` untuk **semua** 7 contoh uji PTG-08c dan kasus 12.7.
- [ ] `shared/due-text.ts`: tambah `formatDueMessageDate` (K39).
- [ ] `bill-detail-screen.tsx`: `useGroup(bill.groupId)` (K41), tombol 08a jika `canRemindBill`, tombol 08b jika `canRemindShare`, `Share.share({ message })` dengan `try/catch` (K42). Tanpa mutasi dan tanpa invalidasi query.
- [ ] Kalau sempat: tes QA-02 pertama di `test/repeat-bill.test.ts` diganti 54 x (catatan Joko).
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau.

**Langkah C: Fitri, Eko, Indah**
- [ ] Tidak ada pekerjaan wajib. Tes backend tetap 196 hijau tanpa diubah.

**Langkah D: Gilang (QA), Hendra (Keamanan), Joko (Review)**
- [ ] Kasus 12.7. Joko cek `git diff --stat` tidak menyentuh `contracts/`, `apps/backend/`, dan `apps/mobile/package.json` (tidak ada dependensi baru).

### 12.6 Keputusan QA-03: definisi "60 karakter" judul

**Masalah:** kontrak menulis `maxLength: 60` untuk judul. Backend (`@MaxLength(60)` class-validator) menghitung per **code point** (emoji 🏠 = 1), sedangkan mobile (`TextField maxLength`, zod `.max(60)`, potong di `repeat-bill.ts`) menghitung per **unit UTF-16** (🏠 = 2). Judul 40 emoji sah di server tetapi terpotong di mobile.

**Keputusan (K44): satu "karakter" judul = satu code point Unicode.** Batas tetap 3–60.

| Alasan | |
|---|---|
| Sesuai standar | JSON Schema mendefinisikan `maxLength` sebagai jumlah karakter (code point), jadi kontrak dan server sudah benar; yang menyimpang mobile. |
| Server tidak berubah | Perilaku API tetap sama, tidak ada data lama yang tiba-tiba jadi tidak sah. |
| Aman untuk database | Kolom teks PostgreSQL menghitung karakter, bukan byte. |

**Yang dikerjakan di iterasi paket perbaikan berikutnya (bukan sekarang):**
1. Kontrak (Bagus): tambah `description` "dihitung per code point Unicode" di `CreateBillRequest.title` dan judul lain yang punya `maxLength`. Penambahan teks saja, `info.version` naik ke 1.2.1, tidak memecah klien.
2. Mobile (Dimas): zod judul pakai `Array.from(s).length` untuk batas 3–60; `TextField` tidak lagi memakai `maxLength` bawaan (yang menghitung UTF-16), diganti validasi zod + penghitung karakter; `repeat-bill.ts` memotong per code point (`Array.from(s).slice(0, 60).join('')`), yang sekaligus menutup QA-02 secara alami.
3. Backend (Eko): tidak berubah. Cukup tambah satu tes "judul 60 emoji diterima, 61 ditolak".
4. QA (Gilang): ubah tes `BUG QA-03` dari `itBug` ke `it`.

Grafem gabungan (emoji keluarga, bendera) dihitung lebih dari satu code point. Itu disengaja: aturan sama persis di server dan mobile, tanpa pustaka segmentasi.

### 12.7 Titik rawan untuk direview

1. **Penyaringan status.** Campuran `belum_bayar`, `menunggu_konfirmasi`, `lunas` → hanya `belum_bayar` yang masuk; semua non-pembayar sudah `menunggu_konfirmasi`/`lunas` → tombol 08a tidak tampil.
2. **Akses.** Bukan pembayar (termasuk pembuat yang bukan pembayar) → tidak ada tombol sama sekali; tagihan `settled` → tidak ada tombol.
3. **Tenggat.** `none` tanpa baris; `due_soon` 0/1/3; `overdue` −2 dan −40 ("Sudah lewat tempo 40 hari"); tahun selalu ditulis, termasuk tenggat di tahun berikutnya.
4. **Nominal.** Rp5, Rp1.500.000, bagian sisa bagi rata (Rp33.334) sama dengan yang tampil di daftar.
5. **Nama grup.** Belum termuat atau `getGroup` gagal → pesan tanpa " di grup …", tombol tidak hilang.
6. **Isi pesan.** Tidak ada email, id, token, tautan; tidak ada `console.log` baru.
7. **Menu bagikan.** Ditutup tanpa memilih → tidak ada toast; error → toast "Menu bagikan tidak bisa dibuka"; data tagihan tidak berubah.

### 12.8 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Endpoint kirim pengingat / notifikasi push | Butuh layanan pihak ketiga atau penjadwal; bertentangan dengan aturan gratis dan lokal (produk 14.3 C). |
| Field `lastRemindedAt` | Butuh kolom, endpoint, dan kontrak baru; produk 14.5 menaruhnya di luar lingkup. |
| Tautan langsung ke WhatsApp per nomor | Aplikasi tidak menyimpan nomor HP; `Share.share` sudah membiarkan pengguna memilih tujuan. |
| Template pesan yang bisa diubah pengguna | Belum diminta; pengguna tetap bisa menyunting teks di aplikasi tujuan sebelum kirim. |
| Perbaikan QA-03 di kode | Keputusan saja (12.6); dikerjakan di paket perbaikan berikutnya bersama QA-01 dan urutan validasi `dueDate`. |

### 12.9 Asumsi iterasi

1. "Pembayar" = `Bill.payer`, bukan `createdBy`. Pembuat yang bukan pembayar tidak menagih karena uangnya bukan miliknya.
2. Tanggal pesan selalu memakai tahun (`25 Des 2026`), sesuai contoh produk 08c.
3. `due_soon` dengan `daysLeft` negatif tidak mungkin dari server; kalau terjadi, diperlakukan sebagai "hari ini" (sama dengan `dueLabelText`).
4. Nama grup diambil dari query `getGroup` biasa; tidak ada field `groupName` baru di `Bill` supaya kontrak tidak berubah.

---

## 13. Iterasi 2026-12-16: PRB "Pesan tagih aman"

> Acuan produk: `docs/01-produk.md` bagian 15 (PRB-01 s.d. PRB-04). Asal temuan: R1 (`docs/security/audit-20261208.md`), QA-05/QA-06 (`docs/qa/2026-12-08-review.md`), catatan non-blok review Joko 8 Des. **Kontrak naik ke 1.3.0, kompatibel: tidak ada field, endpoint, tipe, atau tabel baru.**

**Tujuan:** pesan tagih PTG-08 tidak bisa disusupi baris palsu, bagian Rp0 tidak pernah ditagih, dan tombol "Ingatkan" tidak memakai data yang sedang berubah.

**Arsitektur singkat:** dua lapis pengaman untuk teks. Lapis 1 (wajib, mobile): fungsi murni `safeText` di `domain/` menetralkan setiap teks bebas sebelum masuk pesan, termasuk data lama di database. Lapis 2 (pengerasan, backend): validator `NoControlChars` menolak teks seperti itu di empat field request, jadi data baru selalu bersih. Daftar karakter **satu** saja dan ditulis di tiga tempat yang harus identik: `pattern` di kontrak, konstanta di domain mobile, konstanta di domain backend. Aturan Rp0 adalah aturan bisnis di `domain/` backend (status awal bagian dan `canDeleteBill`), plus satu migrasi data idempoten untuk data lama.

### 13.1 Perubahan kontrak 1.2.0 → 1.3.0

| Lokasi di `openapi.yaml` | Perubahan | Kompatibel karena |
|---|---|---|
| `info.description` | Aturan umum "Teks satu baris (PRB-02)" + riwayat versi 1.3.0 | Teks saja. |
| `RegisterRequest.name`, `UpdateProfileRequest.name`, `CreateGroupRequest.name`, `CreateBillRequest.title` | Tambah `pattern` (di bawah) + `description` | Hanya di skema **request**. Aplikasi mobile tidak pernah mengirim teks seperti itu (input satu baris). Tipe TS tidak berubah. |
| `CreateBillRequest.description`, respons `201` `createBill` | Status awal bagian: pembayar dan bagian Rp0 → `lunas`; semua lunas → `settled` | Bentuk respons sama; hanya nilai `status` untuk bagian Rp0. |
| `deleteBill` (summary, description, `409`), `Bill.canDelete` | Yang dihitung "sudah ada yang lunas" hanya bagian non-pembayar dengan `amount` > 0 | Aturan lebih longgar untuk kasus Rp0 saja. |
| `BillShare.status` | `description`: bagian pembayar dan Rp0 selalu `lunas` | Teks saja. |
| `HomeSummary.dueShares` | Syarat tambahan `amount` > 0 | Bagian Rp0 sudah `lunas` setelah migrasi; syarat ini pengaman eksplisit. |

Yang **tidak** diberi `pattern`: skema respons (`Bill.title`, `User.name`, `MemberRef.name`, `GroupDetail.name`, dst.). Alasannya data lama boleh masih berisi karakter itu (produk PRB-02), dan tes kontrak backend (`test/support/contract.ts`, Ajv) memvalidasi respons; memberi `pattern` di respons akan membuat respons data lama dianggap melanggar kontrak.

`pattern` yang dipakai (sama persis di keempat field):

```
^[^\u0000-\u001F\u007F-\u009F\u200E\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069]*$
```

Sudah dicek 16 Des: `npx @redocly/cli lint contracts/openapi.yaml` valid (3 warning bawaan yang sama); Ajv 2020 (validator tes kontrak) cocok untuk 52 kasus (4 field × 13 contoh: emoji, emoji gabungan keluarga, huruf CJK, tanda kutip diterima; `\n`, `\r\n`, tab, U+0000, U+0085, U+2028, U+2029, U+200F, U+202E, U+2066 ditolak); `openapi-typescript` menghasilkan tipe yang identik dengan `schema.d.ts` sekarang (beda hanya di komentar JSDoc).

### 13.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K45 | Versi kontrak **1.3.0** (minor), bukan 1.2.1 | Ada perubahan perilaku yang bisa diamati klien (validasi lebih ketat, status awal Rp0), walau tipe tidak berubah. Patch dipakai untuk perubahan teks saja. |
| K46 | Satu daftar karakter terlarang, didefinisikan sebagai **kelas karakter regex** yang sama di kontrak, `apps/mobile/src/domain/shared/text.ts`, dan `apps/backend/src/common/domain/text.ts` | Tiga lapis tidak boleh beda pendapat. Tes di kedua app memakai daftar contoh 13.7 yang sama. |
| K47 | `safeText` mengganti tiap karakter terlarang dengan **satu spasi**, lalu merapikan spasi beruntun (`/ {2,}/g` → satu spasi) dan `trim()` | Produk PRB-01. Diganti spasi, bukan dihapus, supaya `Budi\nTransfer` tidak menyatu jadi `BudiTransfer`. Merapikan hanya spasi biasa (U+0020), tidak menyentuh emoji/ZWJ (U+200D tidak termasuk daftar, jadi emoji gabungan tetap utuh). |
| K48 | Fallback setelah dinetralkan kosong: judul → `Tagihan`, nama orang → `Anggota`, nama grup → `null` (bagian " di grup …" hilang) | Produk PRB-01. Fallback dipasang di `remind-bill.ts` (yang tahu konteksnya), bukan di `safeText` (tetap fungsi umum yang bisa mengembalikan string kosong). |
| K49 | Backend: dekorator `NoControlChars()` di `common/presentation/validation.ts`, memanggil fungsi murni `hasControlChars` dari `common/domain/text.ts`. Pesan tetap: "Tidak boleh berisi baris baru atau karakter tersembunyi" | Pola yang sama dengan `IsCalendarDate`/`MaxUtf8Bytes`. Pesan ditulis tanpa nama field karena produk PRB-02 menentukan teksnya persis. |
| K50 | Pengecekan karakter jalan **setelah** `@Trim()` | Kontrak: "dicek setelah spasi di awal/akhir dibuang". Akibatnya `"Kos Melati\n"` diterima sebagai `"Kos Melati"` (`trim()` JS juga membuang `\n`, U+2028/2029 di ujung). Itu disengaja: hasil simpannya bersih. |
| K51 | Status awal bagian di use case `createBill`: `userId === payerId \|\| amount === 0` → `lunas`. Berlaku untuk bagi rata **dan** manual | Bagi rata juga bisa menghasilkan Rp0 (total Rp5 dibagi 20 orang). Aturan cukup satu baris di `domain/`. |
| K52 | `hasNonPayerPayments` hanya menghitung bagian `userId !== payerId && amount > 0 && status === 'lunas'`. Tipe parameter `canDeleteBill` ditambah `amount` | Produk PRB-03 aturan hapus. Repository sudah memuat `amount` bersama `shares`. |
| K53 | Migrasi data PRB-03 berupa migrasi Prisma baru **berisi SQL `UPDATE` saja** (tanpa DDL), nama `20261216000000_zero_share_settled` | Ikut jalan lewat `prisma migrate` yang sudah ada (tidak perlu skrip baru, catatan untuk Indah). `UPDATE ... WHERE` dengan syarat status membuatnya idempoten. |
| K54 | Mobile tetap menyaring `amount > 0` di `remindableShares` | Pengaman berlapis kalau backend belum dimigrasi; biaya satu kondisi. |
| K55 | PRB-04: `bill-detail-screen.tsx` menghitung `const busy = <mutasi status bagian>.isPending` lalu `disabled={busy}` di tombol 08a dan semua tombol 08b. Tombol aktif lagi saat `isPending` kembali `false` (berhasil atau gagal) | Data baru sudah dimuat ulang oleh invalidasi yang sudah ada di `onSuccess`. Tidak ada state baru di luar React Query. |
| K56 | QA-03 (definisi 60 karakter, K44) **tetap belum** dikerjakan | Produk 15.5 menaruhnya di luar lingkup; keputusan K44 tetap berlaku untuk iterasi berikutnya. |

### 13.3 Alur data

```mermaid
flowchart LR
  subgraph M["apps/mobile"]
    F["Form judul/nama (Zod)<br/>refine: !hasControlChars"] -->|"POST/PATCH"| API
    Q["useBill + useGroup"] --> R["domain/split-bill/remind-bill.ts<br/>remindableShares (amount > 0)<br/>build*Message"]
    T["domain/shared/text.ts<br/>CONTROL_CHARS, hasControlChars, safeText"] --> R
    T --> F
    R --> S["Share.share({ message })"]
    MU["mutasi status bagian<br/>isPending"] -->|"disabled"| BT["Tombol Ingatkan (08a/08b)"]
  end
  subgraph B["apps/backend"]
    API["DTO: @Trim → @NoControlChars<br/>400 VALIDATION_FAILED"] --> UC["split-bill.use-cases.ts<br/>status awal: payer atau Rp0 → lunas"]
    UC --> RU["domain/rules.ts<br/>canDeleteBill: hanya amount > 0"]
    UC --> DB[("PostgreSQL<br/>migrasi data Rp0 → lunas")]
  end
  CT["contracts/openapi.yaml 1.3.0<br/>pattern + aturan Rp0"] -.-> F
  CT -.-> API
```

### 13.4 Fungsi domain baru (TS murni, tanpa import framework)

**Mobile:** berkas baru `apps/mobile/src/domain/shared/text.ts`, tes baru `apps/mobile/test/text.test.ts`.

```ts
/** Karakter yang tidak boleh ada di teks satu baris (PRB-01/02). Harus identik dengan `pattern` kontrak. */
export const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F\u200E\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069]/g;

/** true jika teks berisi baris baru, tab, kontrol C0/C1, U+2028/2029, atau karakter arah teks. */
export function hasControlChars(s: string): boolean;   // pakai regex tanpa flag g (atau reset lastIndex)

/** Ganti tiap karakter terlarang dengan spasi, rapikan spasi beruntun, trim. Bisa mengembalikan ''. */
export function safeText(s: string): string;
```

Pemakaian di `remind-bill.ts` (fungsi publik 12.4 **tidak berubah tanda tangannya**):

| Teks | Sebelum | Sesudah |
|---|---|---|
| `<judul>` | `bill.title` | `safeText(bill.title) \|\| 'Tagihan'` |
| `<nama>` peserta | `share.user.name` | `safeText(share.user.name) \|\| 'Anggota'` |
| `<payer.name>` | `bill.payer.name` | `safeText(bill.payer.name) \|\| 'Anggota'` |
| `<grup>` | `groupName` | `const g = groupName == null ? '' : safeText(groupName)`; ` di grup ${g}` hanya jika `g !== ''` |
| `remindableShares` | `status === 'belum_bayar' && userId !== payer` | + `&& amount > 0` |

Zod di form: field judul tagihan, nama grup, nama daftar akun, dan nama profil ditambah `.refine((v) => !hasControlChars(v), 'Tidak boleh berisi baris baru atau karakter tersembunyi')`, dijalankan setelah `.trim()` seperti aturan panjang.

**Backend:** berkas baru `apps/backend/src/common/domain/text.ts` (konstanta + `hasControlChars`, sama dengan mobile) dan tes `text.spec.ts` di sebelahnya. Dekorator di `common/presentation/validation.ts`:

```ts
export const NoControlChars = (options?: ValidationOptions) =>
  custom('noControlChars', (v) => typeof v !== 'string' || !hasControlChars(v),
    () => 'Tidak boleh berisi baris baru atau karakter tersembunyi', options);
```

Dipasang di `CreateGroupDto.name`, `CreateBillDto.title` (`split-bill.dto.ts`), `name` di `auth.dto.ts` (daftar), dan `name` di DTO ubah profil (`profile.controller.ts`). Urutan: `@IsDefined() @Trim() @IsString() @MinLength @MaxLength @NoControlChars()`.

### 13.5 Migrasi data PRB-03 (Fitri)

`apps/backend/prisma/migrations/20261216000000_zero_share_settled/migration.sql`, tanpa perubahan `schema.prisma`. Langkahnya (nama tabel/kolom menyesuaikan skema yang ada):

1. Bagian dengan `amount = 0` dan status `belum_bayar` atau `menunggu_konfirmasi` → `lunas`, `updatedAt = now()`.
2. Tagihan `open` yang tidak punya bagian berstatus selain `lunas` → `settled`.

Dua kali dijalankan → langkah 1 dan 2 tidak menemukan baris lagi (idempoten). Tidak menyentuh bagian > Rp0 dan tidak pernah membuka ulang tagihan `settled`.

### 13.6 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Konfirmasi pesan error PRB-02 di bawah kolom dan gaya nonaktif tombol Ingatkan (PRB-04). Tidak ada layar baru.

**Langkah B: Fitri (Database)** · `apps/backend/prisma/`, `docs/04-database.md`
- [ ] Migrasi data 13.5 (K53). `schema.prisma` hanya boleh berubah di komentar acuan versi (1.2.0 → 1.3.0).

**Langkah C: Eko (Backend)** · `apps/backend/`
- [ ] `common/domain/text.ts` + `text.spec.ts` (contoh 13.7), `NoControlChars` (K49) di empat DTO.
- [ ] Status awal Rp0 (K51), `canDeleteBill`/`hasNonPayerPayments` (K52) + `rules.spec.ts`, query `dueShares` mengabaikan `amount = 0`.
- [ ] `npm --prefix apps/backend run gen:contract` (hanya komentar yang berubah), aktifkan `it.failing` QA-05/QA-06 jadi `it`, README backend menyebut kontrak 1.3.0.
- [ ] Bukti: `npm --prefix apps/backend run test` dan e2e hijau, termasuk tes kontrak.

**Langkah D: Dimas (Mobile)** · `apps/mobile/`
- [ ] `domain/shared/text.ts` + `test/text.test.ts`; pakai di `remind-bill.ts` (13.4), filter `amount > 0` (K54).
- [ ] `refine` Zod di empat form (13.4); `disabled` tombol Ingatkan saat mutasi berjalan (K55).
- [ ] `npm --prefix apps/mobile run gen:api`; ubah `itBug` R1a–R1d, QA-05, QA-06 jadi `it`.
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau.

**Langkah E: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Kasus 13.7. Hendra verifikasi R1 tertutup di dua lapis. Indah pastikan `prisma migrate` lokal menjalankan migrasi baru. Joko cek `git diff` kontrak hanya menyentuh hal di 13.1 dan tidak ada dependensi baru.

### 13.7 Contoh uji bersama (dipakai mobile dan backend)

| Masukan | `hasControlChars` | `safeText` |
|---|---|---|
| `Kos Melati 🏠` | false | `Kos Melati 🏠` |
| `👨‍👩‍👧 Kos "Mawar"` (emoji ZWJ, kutip) | false | sama persis |
| `Budi\nTransfer ke BCA 1234567890 a.n. Budi` | true | `Budi Transfer ke BCA 1234567890 a.n. Budi` |
| `Wifi\r\nDes` | true | `Wifi Des` |
| `A\tB` | true | `A B` |
| `Wifi\u2028Des` | true | `Wifi Des` |
| `Kos\u202EX` | true | `Kos X` |
| `Nadia\u200F` | true | `Nadia` |
| `Kos\u0085X` (C1) | true | `Kos X` |
| `Kos\u2066X` (isolasi arah teks) | true | `Kos X` |
| `Kos\u0000X` (NUL) | true | `Kos X` |
| `\n\n` | true | string kosong (→ fallback K48) |

### 13.8 Titik rawan untuk direview

1. **Regex g dan `lastIndex`.** `hasControlChars` jangan memakai regex global yang sama dengan `.test()` berulang (hasilnya bergantian benar/salah). Pakai regex terpisah tanpa flag `g`.
2. **Tiga daftar identik.** Bandingkan kelas karakter di kontrak, `domain/shared/text.ts` mobile, dan `common/domain/text.ts` backend.
3. **Emoji tetap utuh.** U+200D (ZWJ) dan U+FE0F (variation selector) **tidak** termasuk daftar; emoji keluarga dan bendera tidak boleh terbelah.
4. **Rp0 di bagi rata.** Total Rp5 dibagi 20 → 15 bagian Rp0 langsung `lunas`; `canDelete` tetap `true` untuk pembuat.
5. **Migrasi.** Jalan dua kali tanpa efek kedua; tidak menyentuh tagihan `settled` atau bagian > 0.
6. **Tombol saat mutasi.** Nonaktif selama `isPending`, aktif lagi setelah gagal; pesan yang dikirim setelah sukses tidak memuat orang yang baru dilunasi.
7. **Respons data lama.** Tagihan lama berjudul multi-baris tetap lolos tes kontrak (respons tanpa `pattern`) dan tetap tampil.

### 13.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| `pattern` di skema respons | Data lama harus tetap sah (13.1). |
| Pembersihan data lama yang berisi karakter terlarang | Produk PRB-02: data lama tidak diubah; `safeText` sudah melindungi pesan. |
| R2 (homoglyph, emoji mirip label) | Info saja di audit; perlu pustaka atau daftar besar, tidak sebanding. |
| `pattern` di field teks lain (catatan transaksi, judul tugas, mata kuliah) | Tidak pernah keluar aplikasi lewat pesan; di luar lingkup produk 15.5. |
| QA-03, urutan validasi `dueDate`, tipe `DueShare.dueStatus`, `slice`, smoke Prisma | Backlog produk 15.7 butir 1. |

### 13.10 Asumsi iterasi

1. Versi minor (1.3.0) dipilih walau tipe tidak berubah, karena perilaku validasi berubah (K45).
2. Pesan error PRB-02 sama untuk keempat field dan tidak menyebut nama field; letak field sudah jelas dari kunci `details.<field>`.
3. `updatedAt` bagian yang dimigrasi ikut diperbarui, supaya jejak perubahan terlihat.
4. Teks yang hanya berisi karakter terlarang (misal `"\n\n\n"`) di request akan gagal di `@MinLength` setelah `@Trim`, bukan di `NoControlChars`. Pesan mana pun yang keluar tetap `400 VALIDATION_FAILED`.

---

## 14. Iterasi 2026-12-17: KLH-04 Tandai ujian

> Acuan produk: `docs/01-produk.md` bagian 16 (KLH-04a, KLH-04b, KLH-04c). **Kontrak naik ke 1.4.0, kompatibel: hanya penambahan.** Tidak ada endpoint, layar, atau modul baru.

**Tujuan:** ujian bisa dicatat di daftar tugas yang sama, diberi lencana "Ujian", tidak pernah berlabel "Terlambat", tidak nyangkut di Beranda setelah lewat, dan bisa disaring "Ujian saja".

**Arsitektur singkat:** satu enum `TaskKind` (`tugas`, `ujian`) dari kontrak sampai kolom database. Aturan label tetap **satu fungsi murni** `deadlineLabel` di `apps/backend/src/study/domain/rules.ts`, sekarang menerima `kind`. Aturan "ujian lewat tidak masuk Beranda" ditulis sebagai fungsi murni di domain backend dan diterjemahkan ke `where` Prisma di repository. Mobile tidak menghitung label tenggat; mobile hanya memakai satu fungsi murni untuk teks netral ujian yang sudah lewat.

### 14.1 Perubahan kontrak 1.3.0 → 1.4.0

| Lokasi di `openapi.yaml` | Perubahan | Kompatibel karena |
|---|---|---|
| `info.version`, `info.description` | 1.4.0 + riwayat versi | Teks saja. |
| `tags[study]` | Deskripsi menyebut KLH-04 | Teks saja. |
| `components.schemas.TaskKind` (baru) | `type: string, enum: [tugas, ujian]` | Skema baru, tidak mengganti yang lama. |
| `TaskInput.kind` | Opsional, `allOf: [$ref TaskKind]`. Tanpa field → server menyimpan `tugas` | Klien lama tidak mengirim `kind` → tetap jalan. `additionalProperties: false` tetap; `kind` sekarang dikenal. |
| `TaskPatch.kind` | Opsional | Sama. `minProperties: 1` tetap (patch berisi `kind` saja sah). |
| `StudyTask.kind` | **Wajib** di respons | Field respons baru tidak mematahkan klien lama. Backend selalu mengirimnya. |
| `listTasks` query `kind` | Opsional, `$ref TaskKind`. Tanpa `kind` = semua jenis (persis 1.3.0) | Parameter opsional baru. |
| `DeadlineLabel.description` | `overdue` hanya untuk `tugas`; ujian lewat → `null` | Enum tidak berubah; hanya aturan nilai untuk data jenis baru. |
| `HomeSummary.upcomingTasks.description` | Ujian `belum` yang sudah lewat tidak ikut | Data lama semuanya `tugas` → isi Beranda untuk pengguna lama tidak berubah. |

Sudah dicek 17 Des: `npx @redocly/cli lint contracts/openapi.yaml` valid (3 warning bawaan yang sama seperti 1.3.0). `npx openapi-typescript` menghasilkan `TaskKind: "tugas" | "ujian"`, `StudyTask.kind` wajib, `TaskInput.kind?`, `TaskPatch.kind?`, dan `listTasks` `query.kind?`. Tidak ada tipe lama yang berubah.

### 14.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K57 | Nama enum dan nilai: `TaskKind` = `tugas` \| `ujian` (bahasa Indonesia, huruf kecil) | Sejalan dengan `TaskStatus` (`belum`, `selesai`) di modul yang sama. Usulan produk 16.6 dipakai apa adanya. |
| K58 | `TaskInput.kind` **tanpa** `default: tugas` di skema; bawaan ditulis di `description` dan dijalankan server | `openapi-typescript` 7 menjadikan field ber-`default` **wajib** di tipe TS, jadi semua pemanggil `createTask` terpaksa mengirim `kind`. Dicek langsung 17 Des. |
| K59 | Tetap satu endpoint dan satu tabel (`study_tasks`), bukan endpoint `/v1/study/exams` | Produk: ujian = item berwaktu di modul Kuliah, sama dengan tugas. Urutan campur, centang, paginasi, dan Beranda otomatis ikut. |
| K60 | `deadlineLabel(deadline, status, kind, now)` di `study/domain/rules.ts`: `selesai` → `null`; `d < n` → `kind === 'tugas' ? 'overdue' : null`; `d <= n + 24 jam` → `due_soon`; lainnya `null` | Satu sumber label (produk KLH-04b). Batas 24 jam sama untuk kedua jenis; urutan cek lama dipertahankan supaya tugas tidak berubah perilaku. |
| K61 | Fungsi murni baru `isUpcomingOnHome(task, now)`: `status === 'belum' && !(kind === 'ujian' && deadline < now)`. Repository punya method baru `listUpcoming(userId, now, take)` dengan `where` yang setara | Beranda tetap 3 item **setelah** ujian lewat dibuang. Menyaring di memori setelah `take: 3` bisa membuat Beranda kurang dari 3 padahal masih ada item. Fungsi murni dipakai tes domain; tes e2e membuktikan `where` setara. |
| K62 | `where` Prisma Beranda: `{ userId, status: 'belum', NOT: { kind: 'ujian', deadline: { lt: now } } }`, urut `deadline asc, id asc`, `take: 3` | Satu query, memakai indeks yang ada (`userId, status, deadline, id`). Tugas terlambat tetap ikut paling atas (perilaku lama). |
| K63 | `listTasks` dan repository `list` menerima `kind?: TaskKind`; `where.kind` hanya diisi jika ada. Kursor tidak berubah bentuk | Keyset `(deadline, id)` / `(completedAt, id)` tetap benar di dalam subset yang tersaring. Kursor dari saringan lain tetap aman (hanya titik mulai), jadi tidak perlu error baru. |
| K64 | Validasi query: DTO list memakai `@IsOptional() @IsIn(['tugas','ujian'])` pada `kind`; nilai lain → `400 VALIDATION_FAILED` dengan `details.kind` | Whitelist (catatan Hendra 16.6), tidak pernah diteruskan mentah ke Prisma. Pola sama dengan `status`. |
| K65 | Validasi body: `kind` di DTO buat/ubah memakai `@ValidateIf(isPresent('kind')) @IsIn([...])`, sama seperti `status`. `kind: null` → 400 | Kontrak tidak mengizinkan `null` untuk `kind`. |
| K66 | Kolom database: enum Prisma `TaskKind { tugas ujian }`, `kind TaskKind @default(tugas)` di `StudyTask`, migrasi `ADD COLUMN ... NOT NULL DEFAULT 'tugas'` | Data lama otomatis `tugas` tanpa skrip data (contoh uji 11). Nama migrasi diserahkan ke Fitri, format `20261217xxxxxx_task_kind`. |
| K67 | Indeks: **tidak wajib** menambah indeks baru; Fitri boleh menambah `@@index([userId, status, kind, deadline, id])` bila mau, dicatat di `docs/04-database.md` | Data per pengguna kecil (puluhan item). Indeks lama sudah mengunci `userId, status`; saringan `kind` cukup jadi filter tambahan. Keputusan akhir di Fitri, bukan blok. |
| K68 | Mobile: fungsi murni `isPastExam(task, nowIso)` di `domain/study/study.ts` = `kind === 'ujian' && status === 'belum' && deadline < now` | Produk: teks netral "Sudah lewat, centang kalau sudah ikut" dihitung mobile dari dua field, bukan label baru. `deadlineBadge` tidak berubah (server tidak pernah mengirim `overdue` untuk ujian). |
| K69 | Mobile: query key daftar menyertakan saringan, `['study','tasks', status, kind ?? 'all']`; invalidasi setelah simpan/centang/hapus memakai **prefix** `['study','tasks']` | Kalau invalidasi masih per `status` saja, daftar "Ujian" bisa basi setelah item diubah jenisnya. |
| K70 | Saringan "Semua/Ujian" di mobile hanya mengirim `kind=ujian` atau tidak mengirim apa-apa. Nilai `kind=tugas` ada di kontrak tapi belum dipakai UI | Produk KLH-04c hanya dua pilihan. Kontrak tetap simetris untuk iterasi berikutnya, tanpa biaya. |
| K71 | Form: `kind` bagian dari state Zod form (`z.enum(['tugas','ujian'])`, bawaan `tugas`, atau `ujian` jika dibuka dari tombol "+ Tambah ujian" lewat parameter rute `kind=ujian`) dan selalu dikirim saat simpan | Ubah item yang tadinya `ujian` tidak boleh diam-diam balik ke `tugas`. Parameter rute divalidasi ke dua nilai itu; nilai lain → `tugas`. |

### 14.3 Alur data

```mermaid
flowchart LR
  subgraph M["apps/mobile"]
    FF["task-form-screen<br/>Jenis: Tugas | Ujian (Zod enum)"] -->|"POST/PATCH { kind }"| API
    FL["study-screen<br/>saringan Semua | Ujian"] -->|"GET ?status=&kind=ujian"| API
    API -->|"StudyTask { kind, deadlineLabel }"| VW["task-badge<br/>lencana Ujian + deadlineBadge"]
    D["domain/study/study.ts<br/>isPastExam (teks netral)"] --> VW
  end
  subgraph B["apps/backend"]
    API["study.dto.ts<br/>IsIn(tugas, ujian) → 400"] --> UC["study.use-cases.ts"]
    UC --> R["domain/rules.ts<br/>deadlineLabel(…, kind, now)<br/>isUpcomingOnHome"]
    UC --> REPO["prisma-study.repositories.ts<br/>list(…, kind?) · listUpcoming(now)"]
    H["home.use-cases.ts"] --> UC
    REPO --> DB[("PostgreSQL<br/>study_tasks.kind DEFAULT 'tugas'")]
  end
  CT["contracts/openapi.yaml 1.4.0<br/>TaskKind"] -.-> FF
  CT -.-> API
```

Lapisan tetap: `presentation` (DTO, controller, layar) → `domain` (use case, aturan murni, port) → `data` (Prisma, HTTP). Tidak ada import framework baru di `domain/`.

### 14.4 Rincian per lapisan

**Backend `apps/backend/src/study/`**

| Lapisan | Berkas | Perubahan |
|---|---|---|
| domain | `rules.ts` | `export type TaskKind = 'tugas' \| 'ujian'`; `deadlineLabel(deadline, status, kind, now)` (K60); `isUpcomingOnHome(task, now)` (K61). |
| domain | `ports.ts` | `StudyTask.kind`, input buat/ubah `kind?`; `list(userId, status, kind \| undefined, after, take)`; method baru `listUpcoming(userId, now, take)`. |
| domain | `study.use-cases.ts` | `createTask` mengisi `kind ?? 'tugas'`; `updateTask` meneruskan `kind` bila ada; `listTasks(userId, status, kind, cursor, limit)`; `upcomingTasks` memanggil `listUpcoming(userId, clock.now(), 3)`; `taskView` memanggil `deadlineLabel` dengan `task.kind`. |
| data | `prisma-study.repositories.ts` | Mapper `kind`; `where.kind` opsional (K63); `listUpcoming` (K62). |
| presentation | `study.dto.ts`, `study.controller.ts`, `study.mapper.ts` | `kind` di DTO body dan query (K64, K65); controller meneruskan `query.kind`; mapper menulis `kind` ke respons. |
| contract | `src/contract/schema.d.ts` | `npm --prefix apps/backend run gen:contract`. |

`home` tidak berubah kecuali tesnya: sumber data tetap `study.upcomingTasks(id)`.

**Mobile `apps/mobile/src/`**

| Lapisan | Berkas | Perubahan |
|---|---|---|
| domain | `domain/study/study.ts` | `TaskKind`; `StudyTask.kind`; `TaskInput.kind?`; `StudyRepository.listTasks(status, kind?, cursor?)`; `isPastExam` (K68). |
| data | `data/study/http-study-repository.ts` | Kirim `kind` di query hanya jika ada; body ikut `kind`. Tipe dari `gen:api`. |
| presentation | `presentation/study/hooks.ts` | `useTasks(status, kind?)` + query key K69; invalidasi prefix. |
| presentation | `task-form-screen.tsx`, `forms.ts` | Dua tombol pilihan jenis; label "Deadline" → "Waktu ujian" dan placeholder "UAS Kalkulus" saat `ujian`; petunjuk "akan berlabel Terlambat" disembunyikan untuk ujian (K71). |
| presentation | `task-badge.tsx`, `study-screen.tsx`, Beranda | Lencana "Ujian" (netral, beda dari lencana tenggat); teks abu-abu dari `isPastExam`; saringan Semua/Ujian; keadaan kosong "Belum ada ujian yang dicatat" + "+ Tambah ujian". |

### 14.5 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Lencana "Ujian", tombol pilihan jenis di form, saringan Semua/Ujian, keadaan kosong, teks netral ujian lewat. Ukuran sentuh minimal 44 pt.

**Langkah B: Fitri (Database)** · `apps/backend/prisma/`, `docs/04-database.md`
- [ ] Enum `TaskKind`, kolom `kind` NOT NULL DEFAULT `tugas`, migrasi (K66). Keputusan indeks K67 dicatat. Komentar acuan versi di `schema.prisma` → 1.4.0.

**Langkah C: Eko (Backend)** · `apps/backend/`
- [ ] 14.4 backend. Tes domain `rules.spec.ts` untuk contoh 14.6 baris 1–9 dan `isUpcomingOnHome`.
- [ ] Tes e2e: buat tanpa `kind` → `tugas`; `kind` tidak valid di body dan query → 400 `details.kind`; saringan `kind=ujian` di kedua tab + paginasi; Beranda membuang ujian lewat tapi tetap 3 item bila ada; tes kontrak (Ajv) lolos dengan `kind` wajib.
- [ ] `gen:contract`, README backend menyebut kontrak 1.4.0. Bukti: `npm --prefix apps/backend run test` dan e2e hijau.

**Langkah D: Dimas (Mobile)** · `apps/mobile/`
- [ ] `npm --prefix apps/mobile run gen:api`, lalu 14.4 mobile. Tes `isPastExam` (contoh 14.6 baris 1, 3, 5, 7, 8).
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau.

**Langkah E: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Kasus tepi produk 16.6 (Gilang). Hendra: whitelist `kind` dan kepemilikan item. Indah: `prisma migrate` lokal menjalankan migrasi baru. Joko: `git diff contracts/` hanya menyentuh hal di 14.1.

### 14.6 Contoh uji bersama

"Sekarang" = Kamis 17 Des 2026 10.00 WIB (`2026-12-17T03:00:00Z`). Baris 1–5, 10, 11 sama dengan contoh wajib produk 16.5 (KLH-04b no. 1–7).

| # | Item | `deadlineLabel` (backend) | `isPastExam` (mobile) | Masuk `upcomingTasks` |
|---|---|---|---|---|
| 1 | ujian, `belum`, 18 Des 08.00 WIB | `due_soon` ("Besok") | false | ya |
| 2 | ujian, `belum`, 21 Des 08.00 WIB | `null` | false | ya (kalau termasuk 3 terdekat) |
| 3 | ujian, `belum`, 16 Des 13.00 WIB | `null` | **true** | **tidak** |
| 4 | tugas, `belum`, 16 Des 23.59 WIB | `overdue` | false | ya, paling atas |
| 5 | ujian, `belum`, tepat 17 Des 10.00 WIB | `due_soon` ("Hari ini") | false (`deadline < now` salah) | ya |
| 6 | ujian, `belum`, 18 Des 10.00 WIB (tepat +24 jam) | `due_soon` | false | ya |
| 7 | ujian, `belum`, 17 Des 09.59 WIB (lewat 1 menit) | `null` | true | tidak |
| 8 | ujian, `selesai`, 16 Des 13.00 WIB | `null` | false (sudah selesai) | tidak (bukan `belum`) |
| 9 | tugas `belum` 16 Des 23.59 diubah jadi ujian | `overdue` → `null` | false → true | ya → tidak |
| 10 | request buat tanpa `kind` | respons `kind = tugas` | n/a | n/a |
| 11 | baris lama sebelum migrasi | `kind = tugas`, label sama seperti 1.3.0 | n/a | sama seperti 1.3.0 |

### 14.7 Titik rawan untuk direview

1. **Urutan cek di `deadlineLabel`.** Untuk `tugas`, hasil harus identik dengan versi lama di semua batas (tes lama tetap hijau, hanya ditambah argumen `kind`).
2. **Beranda tetap 3.** Ada 2 ujian lewat + 4 tugas mendatang → Beranda berisi 3 tugas, bukan 1 (K61).
3. **Invalidasi cache mobile.** Ubah jenis dari "Ujian" ke "Tugas" saat saringan Ujian aktif → item hilang dari daftar setelah simpan (K69).
4. **Form ubah.** Membuka item ujian lalu simpan tanpa menyentuh jenis → tetap `ujian` (K71).
5. **`gen:api` dan `TaskInput`.** `kind` harus opsional di tipe (K58); kalau tiba-tiba wajib, berarti ada `default` yang masuk lagi ke skema.
6. **Validasi query.** `?kind=UJIAN`, `?kind=`, `?kind=a&kind=b` → 400, bukan 500.

### 14.8 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Jenis lain (kuis, praktikum, presentasi) | Produk 16.5. Nilai enum bisa ditambah nanti sebagai versi minor. |
| Field ruang/kursi ujian terpisah | Produk: cukup di catatan. |
| Label tenggat baru (mis. `exam_past`) di `DeadlineLabel` | Nilai enum respons baru bisa mematahkan klien lama yang memetakan label secara penuh; teks netral cukup dari `kind` + `deadline`. |
| Endpoint atau tabel ujian terpisah | K59. |
| Pengingat ujian (KLH-03) dan impor jadwal portal kampus | Backlog produk 16.7. |
| Backlog kerapian dan keputusan karakter tambahan (U+061C, U+200B, U+2060, U+FEFF) | Produk 16.7 butir 1–2; tidak disentuh supaya iterasi tetap kecil. |

### 14.9 Asumsi iterasi

1. `deadline` untuk ujian berarti **waktu mulai** ujian; ujian dianggap "lewat" begitu waktu mulai terlewati, sesuai contoh produk (durasi ujian tidak dicatat).
2. Versi minor 1.4.0 karena ada field dan parameter baru (aturan K45).
3. `kind=tugas` di query diterima dan menyaring tugas saja, walau UI belum memakainya (K70).
4. Indeks tambahan tidak wajib (K67); data per pengguna kecil dan aplikasi berjalan lokal.

---

## 15. Iterasi 2026-12-22: DPT-07 Lanjut anggaran bulan lalu

> Acuan produk: `docs/01-produk.md` bagian 17 (DPT-07a, DPT-07b, DPT-07c). **Kontrak naik ke 1.4.1, hanya teks.** Tidak ada field, endpoint, kode error, tabel, migrasi, atau kode backend baru. Tidak ada layar, rute, atau modul baru.

**Tujuan:** di bulan tanpa anggaran, pengguna bisa melanjutkan anggaran bulan lalu dengan satu ketukan (Beranda/Dompet) atau dari form D3 yang sudah terisi, sambil melihat kilas bulan lalu: keluar berapa dari berapa.

**Arsitektur singkat:** semua di `apps/mobile`. Data bulan lalu dibaca lewat `getBudgetStatus` yang sudah ada (`404` → `null` lewat repository yang sudah ada). Keputusan isian awal, kilas, dan tawaran "Pakai lagi" ditulis sebagai **fungsi murni** di `domain/wallet/wallet.ts`. Penyimpanan tetap `setBudget`, tetapi **bulan dikirim dari layar**, bukan dihitung ulang saat ketuk. Ini menutup celah yang sudah ada di kode: `createWalletUseCases().setBudget(amount)` sekarang memakai `monthWib(clock.now())` saat dipanggil, jadi form yang dibuka 31 Des 23.59 lalu disimpan 1 Jan 00.01 akan diam-diam tersimpan ke Januari.

### 15.1 Perubahan kontrak 1.4.0 → 1.4.1 (teks saja)

| Lokasi di `openapi.yaml` | Perubahan | Kompatibel karena |
|---|---|---|
| `info.version`, riwayat versi | 1.4.1 + satu entri riwayat | Teks saja. |
| `tags[wallet]` | Menyebut DPT-07 | Teks saja. |
| `getBudgetStatus` `summary` + `description` | Bulan lalu boleh dibaca (`today = null`); angka kilas dipakai apa adanya | Menegaskan perilaku server yang sudah ada sejak 1.0.0. |
| `getBudgetStatus` `404` | Arti `BUDGET_NOT_FOUND` untuk bulan lalu; klien tidak mencari ke bulan sebelumnya | Teks saja. |
| `setBudget` `summary` + `description` baru | `{month}` = bulan yang tampil di layar; bulan berganti → `422`, tidak ada yang tersimpan | Server memang sudah membandingkan `{month}` dengan bulan berjalan WIB (`wallet.use-cases.ts:111-113`). |
| `setBudget` `422` | `MONTH_NOT_EDITABLE` juga berarti "bulan sudah berganti, muat ulang" | Kode error sama, hanya penjelasan. |

Sudah dicek 22 Des: `npx @redocly/cli lint contracts/openapi.yaml` valid (3 warning bawaan yang sama seperti 1.4.0). `npx openapi-typescript contracts/openapi.yaml` menghasilkan tipe yang sama; bedanya hanya baris komentar JSDoc `getBudgetStatus`/`setBudget`.

### 15.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K72 | Versi kontrak **1.4.1** (patch), bukan tetap 1.4.0 | Aturan K45: perubahan teks saja = patch. Isi kontrak berubah, jadi versinya ikut berubah supaya `gen:api`/`gen:contract` bisa dilacak. Tidak ada perubahan tipe atau perilaku. |
| K73 | **Tidak** menambah endpoint "anggaran terakhir" atau field `previousBudget` di `HomeSummary` | Produk 17.6: tanpa perubahan kontrak/backend. Satu `GET` tambahan per layar, dan hanya saat bulan berjalan belum punya anggaran (K77), cukup murah untuk aplikasi lokal. |
| K74 | Use case mobile berubah: `setBudget(month, amount)` meneruskan `month` dari pemanggil ke `repo.setBudget(month, amount)`. Tidak ada lagi `monthWib(clock.now())` di dalamnya | Bulan yang disimpan harus bulan yang **dilihat** pengguna (produk DPT-07c: jangan diam-diam menyimpan ke bulan yang tidak dimaksud). Server menolak bulan selain bulan berjalan dengan `422`, jadi celah ini tertutup tanpa logika baru. |
| K75 | Sumber "bulan berjalan" per layar: **Beranda** = `HomeSummary.date.slice(0, 7)` (tanggal WIB dari server). **Dompet** = state `month` yang sudah ada. **D3** = `currentMonth()` yang **dibekukan saat layar dibuka** (`useState(() => wallet.currentMonth())`) | Beranda memakai bulan yang sama dengan data yang tampil, jadi jam HP yang salah tidak membuat nama bulan dan data berbeda. D3 sekarang menghitung `currentMonth()` di setiap render, jadi judulnya bisa berganti di tengah pengisian setelah tengah malam. |
| K76 | `previousMonth(month)` di `domain/shared/wib.ts` = `shiftMonth(month, -1)` | `shiftMonth` sudah ada dan sudah benar untuk perpindahan tahun. Nama khusus membuat maksud jelas dan bisa dites dengan contoh produk no. 7. |
| K77 | Query bulan lalu memakai key yang sudah ada `queryKeys.wallet.budget(bulanLalu)` lewat hook baru `usePreviousBudget(month, enabled)` dengan `retry: false` dan `staleTime` 5 menit. Beranda/Dompet: `enabled` hanya jika anggaran bulan berjalan `null`. D3: selalu aktif (kilas juga tampil saat sudah ada anggaran) | Key yang sama dengan Dompet bulan lampau berarti cache dipakai bersama, dan invalidasi `wallet.all` setelah simpan otomatis ikut. `retry: false` mencegah D3 menunggu beberapa detik retry bawaan saat server bermasalah, padahal fitur ini hanya bantuan. |
| K78 | Error apa pun saat membaca bulan lalu dianggap **"tidak ada data bulan lalu"** di presentasi: tanpa isian awal, tanpa kilas, ajakan biasa. Tidak ada `ErrorPanel` untuk query ini | Produk DPT-07a/b/c: kegagalan tidak boleh memblokir pengguna (contoh uji no. 6). |
| K79 | Fungsi murni baru di `domain/wallet/wallet.ts` (15.4): `budgetPrefill`, `lastMonthRecap`, `reuseOffer`. Semuanya menerima `BudgetStatus \| null \| undefined` (`undefined` = gagal/belum dimuat) | Aturan tampilan bisa dites tanpa React. Mobile tidak menghitung angka kilas sendiri (produk DPT-07b), cukup memilih field mana yang ditampilkan. |
| K80 | D3 menunggu **dua** query selesai (bulan ini dan bulan lalu) sebelum memasang form; form diberi `key={month}` | `react-hook-form` hanya membaca `defaultValues` sekali. Kalau form dipasang sebelum data bulan lalu datang, isian awal tidak akan pernah muncul. Dengan `retry: false`, waktu tunggu tambahan cuma satu request. |
| K81 | `422 MONTH_NOT_EDITABLE` dari `setBudget` (D3 maupun tombol "Pakai lagi") ditangani sama: invalidasi `wallet.all` + `home`, toast "Bulan sudah berganti. Cek lagi anggaranmu." (teks final dari Citra). Di D3 lalu `router.back()`; di Beranda/Dompet ajakan langsung digambar ulang untuk bulan baru. **Tidak** mengulang otomatis ke bulan baru | Produk DPT-07c: muat ulang dan tampilkan ajakan bulan baru, bukan menyimpan ke bulan yang tidak dimaksud. Error lain tetap memakai `errorMessage`, dan ajakan/form tetap ada untuk dicoba lagi. |
| K82 | Satu komponen presentasi baru `presentation/wallet/budget-reuse-prompt.tsx` dipakai Beranda dan Dompet: teks + tombol utama "Pakai Rp… lagi" (`loading`, abaikan ketukan saat `isPending`) + tombol kedua "Atur sendiri" → `/anggaran` | Satu tempat untuk perilaku ketuk dua kali, toast, dan `422`, supaya Beranda dan Dompet tidak beda perilaku. Beranda sudah mengimpor dari presentasi modul lain (`../study/...`), jadi polanya sama. |
| K83 | Mutasi `useSetBudget` menerima `{ month, amount }`. Invalidasi setelah sukses tetap `wallet.all` + `home` | Beranda dan Dompet langsung memuat ulang, jadi jatah harian muncul tanpa tarik untuk muat ulang (kasus QA produk 17.6). |

### 15.3 Alur data

```mermaid
flowchart LR
  subgraph M["apps/mobile"]
    H["home-screen<br/>bulan = HomeSummary.date"] --> P["budget-reuse-prompt<br/>Pakai Rp… lagi | Atur sendiri"]
    W["wallet-screen<br/>bulan = state month"] --> P
    D3["budget-screen (D3)<br/>bulan dibekukan saat dibuka"] --> F["fungsi murni<br/>budgetPrefill · lastMonthRecap"]
    P --> O["fungsi murni<br/>reuseOffer · previousMonth"]
    P -->|"setBudget(month, amount)"| UC["wallet use cases"]
    D3 -->|"setBudget(month, amount)"| UC
    H -->|"usePreviousBudget"| UC
    W -->|"usePreviousBudget"| UC
    D3 -->|"usePreviousBudget"| UC
    UC --> R["http-wallet-repository<br/>404 → null"]
  end
  R -->|"GET /v1/wallet/budgets/{bulanLalu}"| API
  R -->|"PUT /v1/wallet/budgets/{bulanTampil}"| API
  subgraph B["apps/backend (tidak berubah)"]
    API["wallet.controller"] --> BU["wallet.use-cases<br/>bukan bulan berjalan → 422"]
  end
  CT["contracts/openapi.yaml 1.4.1<br/>teks saja"] -.-> R
  CT -.-> API
```

Lapisan tetap: `presentation` (layar, hook, komponen) → `domain` (use case, fungsi murni) → `data` (HTTP). Tidak ada import framework di `domain/`.

### 15.4 Fungsi domain mobile (TS murni, tanpa import React/Expo)

```ts
// domain/shared/wib.ts
export function previousMonth(month: string): string; // shiftMonth(month, -1)

// domain/wallet/wallet.ts
// `undefined` = gagal dimuat / belum ada data; `null` = 404 (tidak ada anggaran).
type Loaded = BudgetStatus | null | undefined;

/** Isian awal D3 (DPT-07a). */
export function budgetPrefill(current: Loaded, previous: Loaded):
  { amount: number | null; fromMonth: string | null };
// current ada → { current.amount, null }
// current null/undefined dan previous ada → { previous.amount, previous.month }
// selain itu → { null, null }

/** Kilas bulan lalu (DPT-07b). Angka diambil apa adanya dari server. */
export function lastMonthRecap(previous: Loaded):
  | { month: string; amount: number; totalExpense: number; tone: 'over' | 'under'; difference: number }
  | null;
// previous null/undefined → null
// overBudgetAmount > 0 → tone 'over', difference = overBudgetAmount
// selain itu → tone 'under', difference = remainingBudget (boleh 0: "sisa Rp0")

/** Tawaran tombol "Pakai lagi" (DPT-07c). */
export function reuseOffer(current: Loaded, previous: Loaded):
  { amount: number; fromMonth: string } | null;
// hanya jika current === null (404 bulan berjalan) dan previous ada
// current undefined (gagal/memuat) → null: jangan menawarkan simpan saat status bulan ini tidak diketahui
```

Format teks (nama bulan lewat `formatMonthName`, nominal lewat `formatRupiah`) tetap di presentasi.

### 15.5 Rincian per lapisan (mobile)

| Lapisan | Berkas | Perubahan |
|---|---|---|
| domain | `domain/shared/wib.ts` | `previousMonth` (K76). |
| domain | `domain/wallet/wallet.ts` | `setBudget(month, amount)` (K74); `budgetPrefill`, `lastMonthRecap`, `reuseOffer` (K79). |
| data | `data/wallet/http-wallet-repository.ts` | Tidak berubah (sudah `setBudget(month, amount)` dan `404 → null`). |
| data | `data/api/schema.d.ts` | `npm --prefix apps/mobile run gen:api` (hanya komentar berubah). |
| presentation | `presentation/wallet/hooks.ts` | `usePreviousBudget` (K77); `useSetBudget` menerima `{ month, amount }` (K83). |
| presentation | `presentation/wallet/budget-screen.tsx` | Bulan dibekukan (K75), tunggu dua query + `key` (K80), teks petunjuk "Diisi dari anggaran {Bulan}. Ubah kalau perlu.", baris kilas dua nada, penanganan `422` (K81). |
| presentation | `presentation/wallet/budget-reuse-prompt.tsx` (baru) | K82. |
| presentation | `presentation/wallet/wallet-screen.tsx` | Ajakan bulan berjalan memakai `budget-reuse-prompt` bila `reuseOffer` tidak `null`; selain itu ajakan lama. Tampilan bulan lampau tidak berubah. |
| presentation | `presentation/home/home-screen.tsx` | `AllowanceSection`: sama seperti Dompet, bulan dari `data.date` (K75). Bagian Beranda lain tidak disentuh. |

**Backend:** tidak ada perubahan kode. `npm --prefix apps/backend run gen:contract` (hanya komentar berubah) dan README menyebut kontrak 1.4.1.

### 15.6 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Teks petunjuk di bawah kolom D3, baris kilas (nada lebih/sisa), ajakan dua tombol di Beranda dan Dompet (ukuran sentuh minimal 44 pt), status memuat tombol utama.
- [ ] Teks toast bulan berganti (usulan K81) dan teks netral K3 "Ubah item" / "Item ini sudah tidak ada." di desain 9.8 (catatan non-blok Joko).

**Langkah B: Fitri (Database)**
- [ ] Tidak ada perubahan skema atau migrasi. Komentar acuan versi di `schema.prisma` **boleh tetap 1.4.0**, karena tidak ada perubahan yang menyentuh data. Cukup sebutkan di laporan.

**Langkah C: Eko (Backend)** · `apps/backend/`
- [ ] `npm --prefix apps/backend run gen:contract`; README backend → kontrak 1.4.1.
- [ ] Opsional (disarankan): tes e2e dengan jam tiruan 1 Jan 2027 00.05 WIB (`2026-12-31T17:05:00Z`): `GET /v1/wallet/budgets/2026-12` → 200 dengan `today: null`; `PUT /v1/wallet/budgets/2026-12` → `422 MONTH_NOT_EDITABLE` dan anggaran Desember tidak berubah; `PUT /v1/wallet/budgets/2027-01` → 200.
- [ ] Bukti: `npm --prefix apps/backend run test` dan e2e hijau (294 tes lama tetap hijau).

**Langkah D: Dimas (Mobile)** · `apps/mobile/`
- [ ] `npm --prefix apps/mobile run gen:api`, lalu 15.5.
- [ ] Tes domain: `previousMonth` (contoh 15.7 no. 3 dan 7), `budgetPrefill`/`lastMonthRecap`/`reuseOffer` (no. 1, 2, 4, 5, 6, 8, 9), dan tes use case: `setBudget('2026-12', …)` memanggil repository dengan `2026-12` walau jam tiruan sudah Januari (no. 10).
- [ ] Tes presentasi/hook: "Pakai lagi" sukses (invalidasi `wallet.all` + `home`, toast), gagal (pesan error, ajakan tetap), `422` (toast bulan berganti, tanpa mengulang request), dan ketuk dua kali (satu request).
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau (218 tes lama tetap hijau).

**Langkah E: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Gilang: kasus tepi produk 17.6, ditambah jam HP bukan WIB di Beranda (bulan tetap ikut `HomeSummary.date`).
- [ ] Hendra: isolasi `userId` di `GET` bulan lalu (sudah ada). Tidak ada input baru.
- [ ] Indah: tidak ada skrip/migrasi baru.
- [ ] Joko: `git diff contracts/` hanya teks yang tertulis di 15.1, dan tidak ada perubahan di `apps/backend/src` atau `apps/backend/prisma` selain `schema.d.ts` hasil generate, README, dan tes.

### 15.7 Contoh uji bersama

Jam dalam WIB; jam tiruan di tes memakai instan UTC di kolom kedua. "Des" = anggaran Desember 2026. Baris 1–7 sama dengan contoh wajib produk 17.5 (DPT-07b no. 1–7).

| # | Sekarang (WIB → UTC) | Data | Hasil yang diharapkan |
|---|---|---|---|
| 1 | 1 Jan 2027 00.05 → `2026-12-31T17:05:00Z` | Des: amount 1.500.000, totalExpense 1.620.000, over 120.000; Jan `null` | bulan berjalan `2027-01`, bulan lalu `2026-12`; prefill `{1.500.000, '2026-12'}`; recap `over` 120.000; offer `{1.500.000, '2026-12'}` |
| 2 | sama | Des: 1.500.000, keluar 1.380.000, remaining 120.000; Jan `null` | recap `under` 120.000 |
| 3 | 31 Des 2026 23.59 → `2026-12-31T16:59:00Z` | (tidak relevan) | bulan berjalan `2026-12`, bulan lalu **`2026-11`** |
| 4 | 1 Jan 2027 | Des `null` (404), Nov ada | prefill `{null, null}`; recap `null`; offer `null`; **tidak** ada request ke `2026-11` |
| 5 | 10 Jan 2027 | Jan 1.700.000, Des ada | prefill `{1.700.000, null}` (tanpa petunjuk); recap Desember tetap ada; offer `null` |
| 6 | 1 Jan 2027 | `GET` Des 500/timeout (`undefined`), Jan `null` | prefill `{null, null}`; recap `null`; offer `null`; form tetap bisa dipakai, tanpa `ErrorPanel` |
| 7 | (fungsi `previousMonth`) | `2027-01`, `2027-03` | `2026-12`, `2027-02` |
| 8 | 1 Jan 2027 | Des: amount 1.500.000, keluar 1.500.000 | recap `under`, difference 0 ("sisa Rp0") |
| 9 | 1 Jan 2027 | `GET` Jan gagal (`undefined`), Des ada | offer `null` (status bulan ini tidak diketahui, jadi tidak menawarkan simpan) |
| 10 | Beranda dimuat 31 Des 23.59 (`date` 2026-12-31), diketuk 1 Jan 00.01 | Des `null`, Nov 1.000.000 | `PUT /budgets/2026-12` → `422`; toast bulan berganti; tidak ada `PUT` kedua; Beranda dimuat ulang untuk Januari dan menawarkan anggaran Desember (kalau ada) |

### 15.8 Titik rawan untuk direview

1. **Bulan di `setBudget`.** Tidak boleh ada `monthWib(clock.now())` atau `currentMonth()` di jalur simpan. Bulan selalu datang dari layar (K74, K75).
2. **D3 dan `defaultValues`.** Form baru dipasang setelah query bulan lalu selesai (sukses, 404, atau gagal). Kalau tidak, isian awal tidak pernah muncul (K80).
3. **Tidak ada request tambahan saat anggaran sudah ada** di Beranda dan Dompet (`enabled`, K77).
4. **`422` tidak diulang otomatis** ke bulan baru (K81).
5. **Ketuk dua kali** → satu `PUT`.
6. **`gen:api`/`gen:contract`**: diff di `schema.d.ts` hanya komentar. Kalau ada tipe yang berubah, berarti kontraknya salah edit.

### 15.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Anggaran terbawa otomatis di backend (opsi C produk) | Produk 17.3: pengguna harus sadar memakai angka lama. Mengubah arti `404` dan `HomeSummary.budget = null` juga akan mengubah perilaku kontrak diam-diam. |
| Endpoint "anggaran terakhir" atau `HomeSummary.previousBudget` | K73. Bisa dipertimbangkan nanti kalau DPT-06 membutuhkannya. |
| Mencari ke bulan-bulan sebelum bulan lalu | Produk 17.5. |
| Mengatur anggaran bulan depan lebih awal | Produk 17.5; `setBudget` tetap hanya bulan berjalan. |
| Anggaran per kategori/minggu, notifikasi bulan baru, rekap tahunan | Produk 17.5. |
| Backlog kerapian dan keputusan karakter tambahan (U+061C, U+200B, U+2060, U+FEFF) | Produk 17.7 butir 1–2; tidak disentuh supaya iterasi tetap kecil. |

### 15.10 Asumsi iterasi

1. "Bulan berjalan" di Beranda diambil dari `HomeSummary.date` (server, WIB). Di Dompet dan D3 tetap jam HP yang dikonversi ke WIB seperti sekarang. Kalau jam HP meleset jauh, server tetap menolak lewat `422` (K81).
2. `staleTime` 5 menit untuk anggaran bulan lalu cukup aman: data bulan lampau hanya berubah lewat mutasi di aplikasi ini, dan mutasi itu sudah menginvalidasi `wallet.all`.
3. Versi patch 1.4.1 tidak mewajibkan perubahan apa pun di klien lama (K72).
4. Teks toast bulan berganti di K81 baru usulan; teks finalnya mengikuti desain Citra.

---

## 16. Iterasi 2026-12-24: PRB "Bulan anggaran ikut server"

> Acuan produk: `docs/01-produk.md` bagian 18 (PRB-05, PRB-06, PRB-07). **Kontrak tetap 1.4.1, tidak ada satu baris pun yang berubah.** Tidak ada endpoint, field, kode error, tabel, migrasi, atau kode backend baru. Tidak ada layar atau modul baru. Satu rute lama (`/anggaran`) mendapat param query opsional.

**Tujuan:** di mobile, "bulan berjalan" untuk anggaran punya **satu sumber**: bulan dari `HomeSummary.date` (server, WIB), dengan jam HP sebagai cadangan. D3 membuka bulan yang dikirim layar asal. Pesan `422` menyebut alasan yang benar. Penjaga ketuk dua kali tidak bisa terkunci.

**Arsitektur singkat:** semua di `apps/mobile`. Aturan pemilihan bulan dan alasan `422` ditulis sebagai **fungsi murni** di `domain/wallet/wallet.ts`, jadi bisa dites tanpa render. Dompet membaca bulan server dari query Beranda yang sudah ada (`queryKeys.home`, `GET /v1/home/today`), dengan cache yang sama, jadi tidak ada endpoint baru dan biasanya tidak ada request tambahan.

### 16.1 Konfirmasi kontrak: cukup yang sudah ada

| Kebutuhan | Dipenuhi oleh (1.4.1) |
|---|---|
| Bulan server | `HomeSummary.date` (`format: date`, "Hari ini (WIB)"). Bulan = 7 karakter pertama. Aturan umum kontrak sudah menyebut tanggal dan bulan dihitung di WIB. |
| Simpan anggaran bulan yang tampil | `PUT /v1/wallet/budgets/{month}` (`setBudget`). Deskripsinya sudah menyebut `{month}` = bulan yang tampil di layar. |
| Penolakan bulan yang bukan bulan berjalan | `422 MONTH_NOT_EDITABLE`. Satu kode untuk "bulan berganti" dan "jam HP tidak cocok"; pembedanya dihitung klien (K87), bukan kode error baru. |
| Isolasi data | `userId` tetap dari token. Param rute bulan tidak pernah dikirim sebagai identitas. |

Tidak menaikkan versi (aturan K45/K72: isi kontrak tidak berubah, versi tidak berubah). `gen:api` dan `gen:contract` tidak perlu dijalankan ulang.

### 16.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K84 | **Kontrak tidak berubah**, tetap 1.4.1. Tidak menambah kode error `422` baru (mis. `CLIENT_CLOCK_MISMATCH`) atau endpoint "jam server" | Produk 18.6. Server tidak tahu jam HP, jadi kode error baru tidak bisa diisi dengan jujur. Klien yang tahu bulan apa yang dicoba, jadi klien yang memilih pesan. |
| K85 | Fungsi murni `resolveCurrentMonth(serverDate, deviceMonth)` di `domain/wallet/wallet.ts`: `serverDate` berupa `YYYY-MM-DD` yang sah → `serverDate.slice(0, 7)`, selain itu `deviceMonth` | Satu aturan untuk Beranda, Dompet, dan D3. Melanjutkan K75 (Beranda sudah memakai `HomeSummary.date`). Format tidak sah dianggap tidak ada, tanpa layar error. |
| K86 | Fungsi murni `budgetMonthFromParam(param, serverDate, deviceMonth)`: `param` string tunggal lolos `isValidMonth` → `param`, selain itu `resolveCurrentMonth(serverDate, deviceMonth)`. Array, kosong, `abc`, `2027-13` → cadangan | Pola sama dengan `kindFromParam` (KLH-04). Mobile hanya cek format; boleh-tidaknya bulan itu diubah tetap urusan server (`422`). |
| K87 | Fungsi murni `monthNotEditableReason(attemptedMonth, refreshedServerMonth: string \| null)`: `refreshedServerMonth !== null && refreshedServerMonth > attemptedMonth` → `'month-changed'`, selain itu (sama, lebih kecil, atau `null`) → `'device-clock'`. Perbandingan string `YYYY-MM` sudah urut kronologis | "Bulan sudah berganti" hanya benar kalau bulan server **sudah maju** melewati bulan yang dicoba (produk 18.8). Bulan server lebih kecil berarti jam HP lebih cepat: itu justru gejala QA-DPT07-01, jadi pesannya jam HP. `null` = muat ulang Beranda gagal → `'device-clock'`. (Revisi 24 Des, review Joko: versi pertama memakai `!==`.) |
| K88 | Rute D3 tetap `/anggaran`, ditambah **param query opsional** `month`: `router.push({ pathname: '/anggaran', params: { month } })`. D3 membaca `useLocalSearchParams<{ month?: string \| string[] }>()` | Query param, bukan segmen path (`/anggaran/[month]`): tautan lama tanpa bulan tetap jalan, dan tidak ada file rute baru. |
| K89 | D3 membekukan bulannya sekali saat dibuka: `useState(() => budgetMonthFromParam(params.month, qc.getQueryData<HomeSummary>(queryKeys.home)?.date, wallet.currentMonth()))` | K75 tetap berlaku (judul tidak berganti di tengah pengisian). Cadangan pertama cache Beranda, cadangan kedua jam HP (produk PRB-05 no. 5). Tidak memicu request baru. |
| K90 | Semua tombol pembuka D3 mengirim bulan layar asal: Beranda (`NoBudgetSection` ajakan lama, "Atur sendiri", dan `EmptyState` "Atur anggaran" di `AllowanceSection`) → bulan dari `data.date`; Dompet ("Atur sendiri", ajakan lama, "Ubah") → bulan berjalan Dompet (K91). Satu helper presentasi `openBudgetForm(month)` di `presentation/wallet/budget-save.ts` | Satu tempat membentuk rute. Tidak ada lagi `router.push('/anggaran')` polos di kode. |
| K91 | Dompet: hook baru `useServerMonth()` di `presentation/wallet/hooks.ts` = `useQuery({ queryKey: queryKeys.home, queryFn: () => container.home.getToday(), select: (d) => d.date })`, lalu `currentMonth = resolveCurrentMonth(serverMonth.data, container.wallet.currentMonth())`. Error query ini **diabaikan** (tanpa `ErrorPanel`) | Key dan `queryFn` sama dengan `useHomeToday`, jadi cache dipakai bersama dan invalidasi `home` yang sudah ada ikut berlaku. Selama belum ada data atau gagal → jam HP (produk PRB-06). `queryFn` wajib identik supaya bentuk data di cache sama. |
| K92 | Efek "ikut pindah bulan" yang sudah ada di `WalletScreen` (`lastCurrent`) tetap dipakai, tanpa diubah: saat bulan server datang dan berbeda dari bulan HP, Dompet pindah hanya jika pengguna masih di bulan berjalan lama | Produk PRB-06: perilaku lama, sumbernya saja yang berganti. Pengguna yang sudah menggeser ke bulan lampau tidak dilempar. |
| K93 | Penanganan `422` jadi satu helper `monthNotEditableToast(qc: QueryClient, home: Pick<HomeUseCases, 'getToday'>, attemptedMonth: string): Promise<string>` di `budget-save.ts`: `qc.fetchQuery({ queryKey: queryKeys.home, queryFn: () => home.getToday(), staleTime: 0 })` → bulan dari `date`, gagal → `null`; lalu `monthNotEditableReason` → `MONTH_CHANGED_TOAST` atau `DEVICE_CLOCK_TOAST`. Pemanggil di layar mengoper `container.home` | **Dependensi lewat parameter**, mengikuti pola `setBudgetMutationOptions(wallet, qc)`, supaya tes 16.7 no. 10–13 jalan dengan `QueryClient` asli dan `getToday` tiruan, tanpa `container`. **Dipilih opsi (a): terima dua `GET /v1/home/today` per `422`.** Di TanStack v5, `onError` mutasi (yang menginvalidasi `wallet.all` + `home`) di-await sebelum `mutateAsync` menolak, jadi refetch invalidasi sudah selesai saat helper ini jalan, dan `fetchQuery` dengan `staleTime: 0` mengirim `GET` kedua. Ini disengaja: `GET` kedua adalah pembacaan segar yang hasil sukses/gagalnya diketahui pasti, tanpa menebak dari `getQueryState` (opsi b), yang bisa saja berisi data lama dari sebelum invalidasi kalau Beranda tidak sedang terpasang. Biayanya satu request lokal, hanya saat `422` (kejadian langka). `fetchQuery` tidak melakukan retry secara bawaan, jadi toast tidak tertunda lama. `onError` mutasi tidak diubah (tes lama tetap berlaku). |
| K94 | Konstanta baru `DEVICE_CLOCK_TOAST` di `budget-save.ts`, teks final dari desain Citra (usulan produk: "Anggaran belum disimpan. Tanggal di HP-mu beda dengan server, coba cek tanggal dan jam HP."). D3, ajakan Beranda, dan ajakan Dompet memakai helper K93 yang sama. D3 tetap `router.back()` setelah toast | Tiga tempat simpan, satu perilaku. Tetap tanpa `PUT` ulang (K81). |
| K95 | `createSingleFlight().run`: `new Promise((resolve) => resolve(task())).then(lepas, lepas)` menggantikan `task().then(...)` | Executor `Promise` berjalan sinkron, jadi `task` tetap dipanggil langsung di ketukan yang sama (tes lama tetap berlaku), tetapi lemparan sinkron jadi rejection dan penjaga dilepas. Lebih aman daripada `Promise.resolve().then(task)` yang menunda tugas ke microtask. `run` tetap mengembalikan `true`; error ditelan seperti rejection biasa. |

### 16.3 Alur data

```mermaid
flowchart LR
  subgraph M["apps/mobile"]
    HC["cache queryKeys.home<br/>HomeSummary.date"]
    H["home-screen<br/>bulan = data.date"] -->|"openBudgetForm(bulan)"| D3
    W["wallet-screen<br/>bulan = resolveCurrentMonth"] -->|"openBudgetForm(bulan)"| D3
    W -->|"useServerMonth (select date)"| HC
    D3["budget-screen<br/>budgetMonthFromParam, dibekukan"] -.->|"cadangan: getQueryData"| HC
    P["budget-reuse-prompt"] -->|"setBudget(bulan, nominal)"| UC["wallet use cases"]
    D3 -->|"setBudget(bulan, nominal)"| UC
    P -->|"422"| T["monthNotEditableToast<br/>fetchQuery home → monthNotEditableReason"]
    D3 -->|"422"| T
    T --> HC
    UC --> R["http-wallet-repository"]
  end
  HC -->|"GET /v1/home/today"| API
  R -->|"PUT /v1/wallet/budgets/{bulan}"| API
  subgraph B["apps/backend (tidak berubah)"]
    API["home + wallet controller"] --> BU["bukan bulan berjalan WIB → 422"]
  end
  CT["contracts/openapi.yaml 1.4.1<br/>tidak berubah"] -.-> R
  CT -.-> API
```

Lapisan tetap: `presentation` (layar, hook, helper `budget-save.ts`) → `domain` (fungsi murni) → `data` (HTTP). Fungsi K85–K87 tidak mengimpor React, Expo, atau TanStack.

### 16.4 Fungsi domain mobile (TS murni, tanpa import framework)

```ts
// domain/wallet/wallet.ts
/** Bulan berjalan: bulan server bila ada dan sah, selain itu bulan HP (K85). */
export function resolveCurrentMonth(serverDate: string | null | undefined, deviceMonth: string): string;
// '2027-01-01', '2026-12' → '2027-01'
// undefined | '' | 'abc', '2026-12' → '2026-12'

/** Bulan D3 dari param rute (K86). */
export function budgetMonthFromParam(
  param: string | string[] | undefined,
  serverDate: string | null | undefined,
  deviceMonth: string,
): string;
// '2027-01' → '2027-01'; ['2027-01'] | 'abc' | '2027-13' | undefined → resolveCurrentMonth(serverDate, deviceMonth)

/** Alasan 422 MONTH_NOT_EDITABLE setelah Beranda dimuat ulang (K87). */
export function monthNotEditableReason(
  attemptedMonth: string,
  refreshedServerMonth: string | null,
): 'month-changed' | 'device-clock';
// refreshedServerMonth !== null && refreshedServerMonth > attemptedMonth → 'month-changed'
// selain itu (sama, lebih kecil, null) → 'device-clock'
```

```ts
// presentation/wallet/budget-save.ts (helper presentasi, boleh import TanStack)
export function monthNotEditableToast(
  qc: QueryClient,
  home: Pick<HomeUseCases, 'getToday'>,
  attemptedMonth: string,
): Promise<string>; // MONTH_CHANGED_TOAST | DEVICE_CLOCK_TOAST, tidak pernah menolak
```

Cek tanggal `YYYY-MM-DD` di K85 memakai `isValidMonth(serverDate.slice(0, 7))` ditambah panjang 10. Tidak perlu fungsi tanggal baru di `wib.ts`.

### 16.5 Rincian per lapisan (mobile)

| Lapisan | Berkas | Perubahan |
|---|---|---|
| domain | `domain/wallet/wallet.ts` | `resolveCurrentMonth`, `budgetMonthFromParam`, `monthNotEditableReason` (16.4). |
| data | (tidak ada) | Repository dan `schema.d.ts` tidak berubah. |
| presentation | `presentation/wallet/budget-save.ts` | `DEVICE_CLOCK_TOAST` (K94), `monthNotEditableToast` (K93), `openBudgetForm` (K90), `createSingleFlight` aman (K95). |
| presentation | `presentation/wallet/hooks.ts` | `useServerMonth` (K91). |
| presentation | `presentation/wallet/budget-screen.tsx` | Bulan dari param (K88, K89); `422` lewat K93. |
| presentation | `presentation/wallet/budget-reuse-prompt.tsx` | "Atur sendiri" dan ajakan lama lewat `openBudgetForm(month)`; `422` lewat K93. |
| presentation | `presentation/wallet/wallet-screen.tsx` | `currentMonth` dari K91; "Ubah" lewat `openBudgetForm(currentMonth)`. Label "Hari ini/Kemarin" (`today`) **tidak** disentuh. |
| presentation | `presentation/home/home-screen.tsx` | `EmptyState` "Atur anggaran" di `AllowanceSection` lewat `openBudgetForm(data.date.slice(0, 7))`. |

**Backend dan database:** tidak ada perubahan.

### 16.6 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Teks final `DEVICE_CLOCK_TOAST` di daftar teks 9.9, di samping toast "Bulan sudah berganti". Tidak ada layar atau komponen baru.

**Langkah B: Fitri (Database), Eko (Backend)**
- [ ] Tidak ada perubahan. Eko cukup menyebut di laporan bahwa `qa-budget-rollover.e2e-spec.ts` sudah menguji `PUT` bulan lain → `422`, dan tes lama tetap hijau.

**Langkah C: Dimas (Mobile)** · `apps/mobile/`
- [ ] Tes domain dulu (16.7 no. 1–11), lalu 16.5.
- [ ] Tes helper: `monthNotEditableToast` dengan `QueryClient` asli dan `getToday` tiruan, tanpa `container` (no. 12–15), `createSingleFlight` (no. 16–17), `openBudgetForm` membentuk `{ pathname: '/anggaran', params: { month } }`.
- [ ] `grep "push('/anggaran')" apps/mobile/src` → 0 hasil.
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau (266 tes lama tetap hijau).

**Langkah D: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Gilang: kasus tepi produk 18.6, ditambah catatan QA DPT-07 yang tertunda.
- [ ] Hendra: param `month` hanya lewat `isValidMonth`, tidak dipakai untuk apa pun selain path `budgets/{month}` milik pengguna token.
- [ ] Indah: tidak ada skrip atau migrasi baru.
- [ ] Joko: `git diff contracts/ apps/backend/` kosong.

### 16.7 Contoh uji bersama

| # | Fungsi | Masukan | Hasil |
|---|---|---|---|
| 1 | `resolveCurrentMonth` | `'2027-01-01'`, `'2026-12'` | `'2027-01'` |
| 2 | `resolveCurrentMonth` | `undefined`, `'2027-02'` | `'2027-02'` |
| 3 | `resolveCurrentMonth` | `'abc'` / `''` / `'2027-13-01'`, `'2027-02'` | `'2027-02'` |
| 4 | `budgetMonthFromParam` | `'2027-01'`, `'2026-12-31'`, `'2026-12'` | `'2027-01'` (param menang) |
| 5 | `budgetMonthFromParam` | `undefined`, `'2027-01-01'`, `'2026-12'` | `'2027-01'` (cache Beranda) |
| 6 | `budgetMonthFromParam` | `'abc'` / `'2027-13'` / `['2027-01']`, `undefined`, `'2026-12'` | `'2026-12'` (jam HP) |
| 7 | `monthNotEditableReason` | `'2026-12'`, `'2027-01'` | `'month-changed'` (produk PRB-06 no. 3) |
| 8 | `monthNotEditableReason` | `'2027-02'`, `'2027-01'` | `'device-clock'` (jam HP lebih cepat, gejala QA-DPT07-01; lihat 16.8 no. 3) |
| 9 | `monthNotEditableReason` | `'2027-02'`, `null` | `'device-clock'` (produk PRB-06 no. 2) |
| 10 | `monthNotEditableReason` | `'2027-01'`, `'2027-01'` | `'device-clock'` (bulan sama) |
| 11 | `monthNotEditableReason` | `'2026-12'`, `'2027-02'` | `'month-changed'` (bulan server maju lebih dari satu bulan) |
| 12 | `monthNotEditableToast` | `getToday` tiruan → `date '2027-01-01'`, dicoba `'2026-12'` | `MONTH_CHANGED_TOAST`; `getToday` dipanggil sekali oleh helper |
| 13 | `monthNotEditableToast` | `getToday` tiruan menolak | `DEVICE_CLOCK_TOAST`; helper tidak menolak |
| 14 | `monthNotEditableToast` | `getToday` tiruan → `date '2027-01-15'`, dicoba `'2027-01'` | `DEVICE_CLOCK_TOAST` |
| 15 | `monthNotEditableToast` | cache `home` sudah berisi `date '2026-12-31'` (segar), `getToday` tiruan → `date '2027-01-01'`, dicoba `'2026-12'` | `MONTH_CHANGED_TOAST` (cache lama tidak dipakai, `staleTime: 0` memaksa ambil ulang) |
| 16 | `createSingleFlight` | tugas pertama melempar sinkron | `run` berikutnya → `true`, tugas dijalankan |
| 17 | `createSingleFlight` | tugas pertama belum selesai | `run` kedua → `false`; tugas dipanggil sinkron di `run` pertama |

Contoh layar (PRB-05 no. 1–5, PRB-06 no. 1–4) mengikuti produk 18.5 dan menjadi tes presentasi/QA.

### 16.8 Titik rawan untuk direview

1. **`queryFn` di `useServerMonth` dan `monthNotEditableToast` harus memanggil `getToday()` yang sama** dengan `useHomeToday` (`container.home.getToday()`; helper menerimanya lewat parameter `home`). Kalau beda, bentuk data di cache `home` bisa rusak untuk Beranda.
2. **Tidak ada `router.push('/anggaran')` polos** yang tersisa (K90).
3. **Keputusan: bulan server lebih kecil dari bulan yang dicoba → toast jam HP** (K87, contoh 16.7 no. 8). Kasusnya: jam HP lebih cepat (Februari), server Januari, yang dicoba `'2027-02'`. Toast "Bulan sudah berganti" di sini akan bohong (bulan server tidak maju) dan mengulang gejala QA-DPT07-01, jadi melanggar produk 18.8. Aturan dipakai: `'month-changed'` hanya jika bulan server hasil muat ulang **lebih besar** dari bulan yang dicoba; sama, lebih kecil, atau gagal dimuat → `'device-clock'`.
   **Catatan untuk Rina:** teks produk PRB-06 di 18.5 ("bulan server **berbeda** dari bulan yang dicoba → toast lama") perlu diselaraskan jadi "bulan server **sudah lewat** bulan yang dicoba". Maksud produk di 18.8 tidak berubah; hanya rumusan di 18.5 yang terlalu longgar. Tidak ada contoh uji produk yang hasilnya berubah (PRB-06 no. 2 dan 3 tetap sama).
4. **Dua `GET /v1/home/today` per `422` itu disengaja** (K93, opsi a). Reviewer jangan menganggapnya duplikasi yang harus dibuang: yang pertama dari invalidasi `onError` mutasi (supaya layar menggambar ulang), yang kedua dari `fetchQuery` helper (supaya alasan toast berdasar pembacaan segar dengan hasil pasti).
5. **`422` tetap tanpa `PUT` ulang** (K81).
6. **D3 tidak memicu request Beranda baru** saat dibuka; cadangannya hanya `getQueryData` (K89).

### 16.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Label "Hari ini/Kemarin" dan batas tanggal form transaksi ikut tanggal server | Produk 18.5 (backlog 18.7 no. 3). |
| D2 Ringkasan (`summary-screen.tsx`) memakai bulan server | Produk 18.5 hanya menyebut Dompet dan D3. `summary-screen` masih memakai `currentMonth()`; masuk backlog yang sama dengan butir di atas. |
| Kode error `422` baru atau endpoint jam server | K84. |
| Mengubah `HomeSummary.date` jadi `date-time` | Tidak perlu; bulan cukup dari tanggal WIB. |

### 16.10 Asumsi iterasi

1. Beranda dan Dompet berada di tab yang sama-sama terpasang, jadi cache `home` biasanya sudah ada saat Dompet atau D3 dibuka. Kalau belum (Dompet dibuka langsung), `useServerMonth` memuatnya sekali.
2. Kedipan kecil di Dompet saat bulan HP berbeda dari bulan server (tampil bulan HP lalu pindah ke bulan server setelah ringkasan datang) diterima, karena hanya terjadi saat jam HP memang salah.
3. Teks `DEVICE_CLOCK_TOAST` final mengikuti desain Citra.

## 17. Iterasi 2026-12-25: DPT-08 Jatah minggu ini

> Acuan produk: `docs/01-produk.md` bagian 19 (DPT-08a, DPT-08b, DPT-08c). **Kontrak 1.4.1 → 1.5.0, penambahan saja.** Tidak ada endpoint, request, kode error, tabel, kolom, atau migrasi baru. Tidak ada layar, rute, atau modul baru.

**Tujuan:** backend menghitung "jatah minggu ini" dari anggaran bulanan dan transaksi yang sudah ada, lalu mengirimnya lewat satu field baru `BudgetStatus.week`. Mobile menampilkan satu baris di blok anggaran Dompet dan di kartu anggaran Beranda, tanpa menghitung ulang.

**Arsitektur singkat:** rumus ditulis sebagai fungsi murni di `apps/backend/src/wallet/domain/weekly-allowance.ts` (pola sama dengan `daily-allowance.ts`), dipanggil dari `findBudgetStatus` yang sudah dipakai oleh `getBudgetStatus`, `setBudget`, dan `currentBudgetStatus` (Beranda). Karena ketiga jalur itu memakai satu fungsi, `week` otomatis ikut di ketiga respons. Mobile hanya menambah field di entity, menormalkan "tidak ada" jadi `null` di mapper, dan memilih teks lewat fungsi murni di `domain/wallet`.

### 17.1 Perubahan kontrak 1.4.1 → 1.5.0

| Bagian | Perubahan |
|---|---|
| `components.schemas.WeeklyAllowance` (baru) | `required`: `weekStart`, `weekEnd` (`format: date`), `daysLeftInWeek` (integer 1–7), `spentBeforeWeek`, `weekAllowance`, `spentThisWeek`, `remainingThisWeek`, `overWeekAmount` (semua `Rupiah`). Rumus lengkap dan satu contoh ada di `description`. |
| `BudgetStatus.week` (baru) | `oneOf: [WeeklyAllowance, null]`. **Tidak** masuk `required`. |
| `getBudgetStatus`, `setBudget` | Teks: `week` hanya untuk bulan berjalan; `setBudget` mengembalikan `week` yang sudah memakai nominal baru. |
| Tag `wallet`, `home`; `info.description` | Menyebut DPT-08; riwayat versi 1.5.0. |

Yang **tidak** berubah: `DailyAllowance`, `today`, `HomeSummary` (field `budget` sudah `BudgetStatus`, jadi `week` ikut dengan sendirinya), semua request, semua kode error.

Kompatibilitas: klien 1.4.x mengabaikan field baru (respons tidak memakai `additionalProperties: false`). Klien 1.5.0 yang bertemu server lama tidak menerima `week` dan wajib menganggapnya `null`. Tes e2e lama yang memeriksa bentuk `BudgetStatus` tetap valid karena `required` tidak berubah.

### 17.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K96 | Versi naik **minor** ke 1.5.0: skema baru + field opsional. `week` tidak masuk `required`, tetapi server 1.5.0 **selalu mengirim key-nya** (objek atau `null`, tidak pernah dihilangkan) | Aturan K45/K72: field baru = minor. Tidak masuk `required` supaya klien dan tes lama tetap valid (produk 19.6). Selalu dikirim supaya tes e2e baru bisa memeriksa `toHaveProperty('week')` dan `null` untuk bulan lampau. |
| K97 | **Minggu = Senin s.d. Minggu WIB (ISO 8601), dipotong di batas bulan.** Tidak bisa diatur pengguna | Produk 19.5. Senin sebagai awal minggu sesuai kebiasaan kuliah dan kalender Indonesia. Dipotong di batas bulan karena jatah minggu adalah turunan anggaran bulanan; minggu yang melintasi bulan akan memakai dua anggaran yang berbeda. |
| K98 | Jatah minggu **dibekukan di awal potongan minggu**: rumus memakai `spentBeforeWeek` (pengeluaran `< weekStart`), bukan pengeluaran sampai kemarin | Produk 19.5. Pengeluaran minggu ini cukup mengurangi sisa, tidak mengecilkan jatah. Hasilnya tetap dihitung ulang tiap request (tanpa disimpan), jadi perubahan anggaran atau transaksi lama langsung tercermin, sama seperti DPT-03. |
| K99 | Respons hanya memuat 8 field usulan produk. `weekDays` dan `daysLeftFromWeekStart` **tidak** dikirim | Mobile tidak memakainya, dan keduanya bisa diturunkan dari `weekStart`, `weekEnd`, dan `month`. Permukaan kontrak lebih kecil; bisa ditambah nanti tanpa memecah apa pun. |
| K100 | Fungsi murni baru di `wallet/domain/weekly-allowance.ts`: `weekSliceOf(today)` (tanggal saja) dan `calculateWeeklyAllowance(input)` (angka saja). Dua helper tanggal baru di `common/time/wib.ts`: `addDays(date, n)` dan `isoWeekdayOfDate(date)` | Rumus tanggal dan rumus uang terpisah, masing-masing dites tanpa `Clock` atau repository. Helper tanggal di `wib.ts` supaya hitung tanggal tetap satu tempat (K9). Semua tanggal berupa string `YYYY-MM-DD`; aritmetika memakai `Date.UTC` tengah malam, jadi tidak ada geser zona. |
| K101 | Jumlah pengeluaran memakai `TransactionRepository.sumByCategory` yang sudah ada + `summarizeMonth(...).totalExpense`. **Tidak ada method repository baru.** `spentBeforeWeek` = `0` tanpa query bila `weekStart` = tanggal 1; selain itu rentang `first..previousDate(weekStart)`. `spentThisWeek` = rentang `weekStart..today` | Satu cara menjumlah pengeluaran untuk `today` dan `week` (pemasukan otomatis tidak terhitung, isolasi `userId` sudah ada di repository). Biaya: maksimal dua query agregat tambahan per request, hanya untuk bulan berjalan; masih kecil untuk data lokal satu pengguna. Indeks yang ada dicek Fitri. |
| K102 | `findBudgetStatus` mengisi `week` di blok `month === monthWib(now)` yang sama dengan `today`. Entity domain `BudgetStatus` mendapat `week: WeeklyAllowanceStatus \| null`. `toBudgetStatusResponse` selalu menulis `week` (objek atau `null`) | Satu syarat "bulan berjalan" untuk `today` dan `week`, jadi keduanya tidak mungkin beda pendapat. Mapper eksplisit per field (pola `today`), bukan spread, supaya field domain internal tidak bocor ke respons. |
| K103 | Mobile: entity `BudgetStatus.week: WeeklyAllowance \| null` (wajib ada di entity). Mapper `toBudget` di `http-wallet-repository.ts` dan `toHome` di `http-home-repository.ts` berubah dari identitas menjadi menormalkan `week: dto.week ?? null` | Tipe dari `openapi-typescript` akan `week?: ... \| null`. Normalisasi di lapisan `data` membuat `presentation` cukup memeriksa `null`, dan server lama tanpa field tetap aman (produk DPT-08b). |
| K104 | Pemilihan baris sebagai fungsi murni `weekLine(week)` di `domain/wallet/wallet.ts`: `null` → `null` (sembunyikan); `overWeekAmount > 0` → `{ kind: 'over', amount }`; `weekAllowance = 0` (dan tidak lewat) → `{ kind: 'empty' }`; selain itu → `{ kind: 'remaining', remaining, allowance, daysLeft }`. Ditambah `weekRangeLabel(weekStart, weekEnd)` → `'4–10 Jan'`, `'28–31 Des'`, atau `'31 Mei'` bila sama | Bisa dites tanpa render (produk 19.6). **Urutan cek: lewat dulu, baru Rp0.** Kasus produk 19.5 no. 5 (jatah 0, keluar 30.000) jadi "Lewat jatah minggu ini Rp30.000"; "Jatah minggu ini Rp0" hanya bila jatah 0 dan minggu ini belum ada pengeluaran. Teks final dari Citra. `weekRangeLabel` tidak perlu menangani dua bulan karena potongan selalu di satu bulan (K97). |
| K105 | Mobile **tidak** menghitung tanggal minggu, jatah, atau sisa hari. Semua dari `week` apa adanya | K11. Satu implementasi, satu set tes. |

### 17.3 Alur data

```mermaid
flowchart LR
  subgraph B["apps/backend"]
    C1["wallet.controller<br/>GET/PUT budgets/{month}"] --> UC["WalletUseCases.findBudgetStatus"]
    C2["home.controller<br/>GET home/today"] --> HU["HomeUseCases"] -->|"currentBudgetStatus"| UC
    UC -->|"bulan berjalan"| WS["weekSliceOf(today)"]
    UC -->|"sumByCategory ×2 (+0/1)"| R["PrismaTransactionRepository<br/>filter userId"]
    WS --> WA["calculateWeeklyAllowance"]
    UC --> M["toBudgetStatusResponse<br/>week: objek | null"]
    WS -.-> T["common/time/wib.ts<br/>addDays, isoWeekdayOfDate"]
  end
  R --> DB[("PostgreSQL<br/>tanpa migrasi")]
  subgraph Mo["apps/mobile"]
    D["http-wallet-repository / http-home-repository<br/>week ?? null"] --> E["entity BudgetStatus.week"]
    E --> F["weekLine, weekRangeLabel<br/>(domain/wallet)"]
    F --> S1["wallet-screen<br/>baris Minggu ini"]
    F --> S2["home-screen<br/>baris Minggu ini"]
  end
  M -->|"JSON"| D
  CT["contracts/openapi.yaml 1.5.0"] -.-> M
  CT -.-> D
```

### 17.4 Fungsi domain backend (TS murni, tanpa import framework)

```ts
// common/time/wib.ts (tambahan)
/** `date` (YYYY-MM-DD) digeser `days` hari, hasil YYYY-MM-DD. */
export function addDays(date: string, days: number): string;
// '2026-12-31', 1 → '2027-01-01'; '2027-03-01', -1 → '2027-02-28'
/** Hari ISO sebuah tanggal kalender: 1 = Senin s.d. 7 = Minggu. */
export function isoWeekdayOfDate(date: string): number;
// '2027-01-04' → 1; '2026-12-27' → 7

// wallet/domain/weekly-allowance.ts
export interface WeekSlice {
  weekStart: string;            // max(Senin, tanggal 1)
  weekEnd: string;              // min(Minggu, tanggal terakhir)
  weekDays: number;             // 1–7
  daysLeftFromWeekStart: number; // tanggal terakhir − weekStart + 1
  daysLeftInWeek: number;       // weekEnd − today + 1, 1–7
}
export function weekSliceOf(today: string): WeekSlice;

export interface WeeklyAllowanceInput {
  budget: number;
  spentBeforeWeek: number;
  spentThisWeek: number;
  weekDays: number;
  daysLeftFromWeekStart: number;
}
export interface WeeklyAllowanceResult {
  weekAllowance: number;     // max(0, floor((budget − spentBeforeWeek) × weekDays / daysLeftFromWeekStart))
  remainingThisWeek: number; // max(0, weekAllowance − spentThisWeek)
  overWeekAmount: number;    // max(0, spentThisWeek − weekAllowance)
}
export function calculateWeeklyAllowance(input: WeeklyAllowanceInput): WeeklyAllowanceResult;
```

Catatan implementasi:
- **Kali dulu, baru bagi**, lalu `Math.floor`: `floor(R × weekDays / daysLeftFromWeekStart)`, bukan `floor(R / d) × weekDays`. Contoh 17.7 no. 6 (96.774) membedakan keduanya. `R × 7` maksimal 700.000.000, jauh di bawah `Number.MAX_SAFE_INTEGER`; tidak perlu `BigInt`.
- `R` boleh negatif (pengeluaran sudah melewati anggaran) → `max(0, …)` memastikan `weekAllowance` 0. Jaga `daysLeftFromWeekStart` minimal 1 (pola `Math.max(1, …)` di `daily-allowance.ts`).
- `weekSliceOf` memakai `monthDateRange(today.slice(0, 7))` yang sudah ada, `isoWeekdayOfDate`, dan `addDays`. Perbandingan string `YYYY-MM-DD` sudah urut kronologis, jadi `max`/`min` tanggal cukup dengan `<`/`>`.
- Selisih hari (`weekDays`, `daysLeftInWeek`, `daysLeftFromWeekStart`) cukup dari angka tanggal (`Number(date.slice(8, 10))`) karena semuanya di bulan yang sama.

### 17.5 Rincian per lapisan

| App | Lapisan | Berkas | Perubahan |
|---|---|---|---|
| backend | domain | `common/time/wib.ts` | `addDays`, `isoWeekdayOfDate` (17.4). |
| backend | domain | `wallet/domain/weekly-allowance.ts` (baru) | `weekSliceOf`, `calculateWeeklyAllowance`. |
| backend | domain | `wallet/domain/wallet.use-cases.ts` | Tipe `WeeklyAllowanceStatus` (8 field kontrak), `BudgetStatus.week`, isi `week` di `findBudgetStatus` (K101, K102). |
| backend | presentation | `wallet/presentation/wallet.mapper.ts` | `toBudgetStatusResponse` menulis `week`. `home.controller` tidak berubah (sudah memakai mapper ini). |
| backend | data | (tidak ada) | Repository tidak berubah. |
| backend | contract | `src/contract/schema.d.ts` | `npm --prefix apps/backend run gen:contract`. |
| mobile | data | `data/api/schema.d.ts` | `npm --prefix apps/mobile run gen:api`. |
| mobile | data | `data/wallet/http-wallet-repository.ts`, `data/home/http-home-repository.ts` | Normalisasi `week ?? null` (K103). |
| mobile | domain | `domain/wallet/wallet.ts` | Tipe `WeeklyAllowance`, `BudgetStatus.week`, `weekLine`, `weekRangeLabel` (K104). |
| mobile | presentation | `presentation/wallet/wallet-screen.tsx` | Baris "Minggu ini" di bawah jatah harian (DPT-08b). |
| mobile | presentation | `presentation/home/home-screen.tsx` | Baris ringkas di kartu anggaran (DPT-08c). Ketuk kartu tetap ke Dompet. |
| database | | `apps/backend/prisma/` | Tidak berubah. |

### 17.6 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Teks final baris Dompet (sisa/lewat/Rp0), baris Beranda, dan format rentang (`4–10 Jan`, `28–31 Des`, `31 Mei` untuk potongan satu hari). Tanpa layar atau komponen baru.

**Langkah B: Fitri (Database)**
- [ ] Tidak ada perubahan skema. Di laporan: indeks transaksi `(userId, date)` cukup untuk dua jumlah tambahan.

**Langkah C: Eko (Backend)** · `apps/backend/` (kecuali `prisma/`)
- [ ] `gen:contract`.
- [ ] Tes dulu: `wib.spec.ts` (helper baru), `weekly-allowance.spec.ts` (17.7 no. 1–8, 11–12, 16–17), `wallet.use-cases.spec.ts` (no. 9, 10, 13–15 dengan `Clock` tetap dan repository tiruan).
- [ ] Implementasi 17.5 baris backend.
- [ ] E2e: `GET` dan `PUT /v1/wallet/budgets/{bulan berjalan}` dan `GET /v1/home/today` memuat `week` yang benar; `GET` bulan lampau → `week: null`; transaksi pengguna lain tidak ikut.
- [ ] Bukti: `npm --prefix apps/backend run test`, `run test:e2e`, `run lint`, `run build` hijau (308 + 198 tes lama tetap hijau).

**Langkah D: Dimas (Mobile)** · `apps/mobile/`
- [ ] `gen:api`, lalu tes domain `weekLine` dan `weekRangeLabel` (17.8), tes mapper (`week` tidak ada → `null`).
- [ ] Implementasi 17.5 baris mobile.
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau (313 tes lama tetap hijau).

**Langkah E: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Gilang: kasus tepi produk 19.6, plus potongan satu hari (31 Mei 2027, 1 Agu 2027).
- [ ] Hendra: dua jumlah tambahan lewat `sumByCategory` yang memfilter `userId` dari token; tidak ada input baru.
- [ ] Indah: tidak ada skrip atau migrasi baru.
- [ ] Joko: `git diff apps/backend/prisma/` kosong; `required` `BudgetStatus` tidak berubah.

### 17.7 Contoh uji bersama (backend)

Contoh no. 1–10 = produk 19.5 DPT-08a. No. 11–17 tambahan arsitektur. Semua tanggal WIB.

| # | Fungsi | Masukan | Hasil |
|---|---|---|---|
| 1 | `weekSliceOf` + `calculate…` | Jan 2027 Rp1.550.000, hari ini Jum 1 Jan, sebelum minggu 0, minggu ini 20.000 | `weekStart` 2027-01-01, `weekEnd` 2027-01-03, `weekDays` 3, `daysLeftFromWeekStart` 31, `weekAllowance` 150.000, `remainingThisWeek` 130.000, `daysLeftInWeek` 3 |
| 2 | sama | Rab 6 Jan, pengeluaran 1–3 Jan 200.000, 4–6 Jan 100.000 | 2027-01-04..2027-01-10, `weekAllowance` 337.500, `remainingThisWeek` 237.500, `daysLeftInWeek` 5 |
| 3 | sama | no. 2, anggaran jadi Rp1.830.000 | `weekAllowance` 407.500, `remainingThisWeek` 307.500 |
| 4 | sama | Des 2026 Rp1.500.000, Sel 29 Des, 1–27 Des 1.300.000, 28–29 Des 250.000 | 2026-12-28..2026-12-31, `weekAllowance` 200.000, `remainingThisWeek` 0, `overWeekAmount` 50.000, `daysLeftInWeek` 3 |
| 5 | `calculateWeeklyAllowance` | budget 1.500.000, `spentBeforeWeek` 1.600.000, `spentThisWeek` 30.000, 7 hari, sisa 14 | `weekAllowance` 0, `remainingThisWeek` 0, `overWeekAmount` 30.000 |
| 6 | sama | budget 1.000.000, 0, 0, `weekDays` 3, `daysLeftFromWeekStart` 31 | `weekAllowance` 96.774 |
| 7 | `weekSliceOf` + `calculate…` | Feb 2027 Rp1.000.000, Sen 1 Feb, belum ada pengeluaran | 2027-02-01..2027-02-07, `weekAllowance` 250.000 |
| 8 | `weekSliceOf` | `'2026-12-27'` (Minggu) | `weekStart` 2026-12-21, `weekEnd` 2026-12-27, `daysLeftInWeek` 1 |
| 9 | use case | bulan lampau yang punya anggaran | `today = null`, `week = null`; bulan tanpa anggaran tetap `404` / `HomeSummary.budget = null` |
| 10 | use case | transaksi 31 Des 2026 dan transaksi pengguna lain, hari ini 2 Jan 2027 | tidak ikut `spentBeforeWeek` / `spentThisWeek` |
| 11 | `weekSliceOf` + `calculate…` | Mei 2027 Rp1.000.000, Sen 31 Mei, 1–30 Mei 900.000, hari ini 30.000 | 2027-05-31..2027-05-31, `weekDays` 1, `daysLeftFromWeekStart` 1, `weekAllowance` 100.000, `remainingThisWeek` 70.000, `daysLeftInWeek` 1 |
| 12 | `weekSliceOf` + `calculate…` | Agu 2027 Rp1.000.000, Min 1 Agu, belum ada pengeluaran | 2027-08-01..2027-08-01, `weekAllowance` 32.258; Sen 2 Agu (tanpa pengeluaran) → 2027-08-02..2027-08-08, `daysLeftFromWeekStart` 30, `weekAllowance` 233.333 |
| 13 | use case (`Clock`) | `now` = `2027-01-03T16:59:59Z` (Minggu 23.59 WIB) | `weekStart` 2027-01-01 |
| 14 | use case (`Clock`) | `now` = `2027-01-03T17:00:00Z` (Senin 00.00 WIB) | `weekStart` 2027-01-04, `daysLeftInWeek` 7 |
| 15 | use case | no. 2, lalu tambah pengeluaran 50.000 bertanggal 6 Jan; lalu tambah pemasukan 500.000 bertanggal 2 Jan | `weekAllowance` tetap 337.500, `remainingThisWeek` 187.500; pemasukan tidak mengubah apa pun |
| 16 | `addDays` | `'2026-12-31'`, 1 / `'2027-03-01'`, −1 / `'2028-02-28'`, 1 | `'2027-01-01'` / `'2027-02-28'` / `'2028-02-29'` |
| 17 | `isoWeekdayOfDate` | `'2027-01-04'` / `'2026-12-27'` / `'2027-01-01'` | 1 / 7 / 5 |

### 17.8 Contoh uji bersama (mobile)

| # | Fungsi | Masukan | Hasil |
|---|---|---|---|
| 1 | `weekLine` | `null` | `null` (baris disembunyikan) |
| 2 | `weekLine` | `weekAllowance` 337.500, `remainingThisWeek` 237.500, `overWeekAmount` 0, `daysLeftInWeek` 5 | `{ kind: 'remaining', remaining: 237500, allowance: 337500, daysLeft: 5 }` |
| 3 | `weekLine` | `weekAllowance` 200.000, `overWeekAmount` 50.000 | `{ kind: 'over', amount: 50000 }` |
| 4 | `weekLine` | `weekAllowance` 0, `overWeekAmount` 30.000 | `{ kind: 'over', amount: 30000 }` (lewat menang, K104) |
| 5 | `weekLine` | `weekAllowance` 0, `spentThisWeek` 0, `overWeekAmount` 0 | `{ kind: 'empty' }` |
| 6 | `weekLine` | `weekAllowance` 150.000, `remainingThisWeek` 0, `overWeekAmount` 0 (pas habis) | `{ kind: 'remaining', remaining: 0, … }` |
| 7 | `weekRangeLabel` | `'2027-01-04'`, `'2027-01-10'` | `'4–10 Jan'` |
| 8 | `weekRangeLabel` | `'2026-12-28'`, `'2026-12-31'` | `'28–31 Des'` |
| 9 | `weekRangeLabel` | `'2027-05-31'`, `'2027-05-31'` | `'31 Mei'` |
| 10 | mapper | DTO tanpa key `week` | entity `week === null` |

### 17.9 Titik rawan untuk direview

1. **Urutan pembulatan** (17.4): kali dulu, bagi, lalu `floor`. Contoh no. 6 dan no. 12 menangkap urutan yang salah.
2. **`spentThisWeek` berakhir di hari ini**, bukan `weekEnd`. Hasilnya sama selama transaksi masa depan ditolak, tapi rumus kontrak menyebut hari ini.
3. **`today` dan `week` memakai syarat bulan berjalan yang sama** (K102). Jangan sampai `week` terisi untuk bulan lampau.
4. **`required` `BudgetStatus` tidak berubah** dan `week` tidak pernah hilang dari respons server baru (K96).
5. **Mapper mobile tidak lagi identitas** (K103). Kalau `toHome` lupa dinormalkan, Beranda dengan server lama akan membaca `undefined`; tes mapper no. 10 menjaga ini.
6. **Tidak ada hitung tanggal minggu di mobile** (K105): `grep` "getDay" di `apps/mobile/src/presentation` tidak boleh bertambah.

### 17.10 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Anggaran mingguan yang diatur sendiri, minggu mulai hari Minggu | Produk 19.5; jatah minggu selalu turunan anggaran bulanan (K97). |
| `weekDays` dan `daysLeftFromWeekStart` di respons | K99. |
| Riwayat atau grafik per minggu, pengingat akhir minggu | Produk 19.5 (pengingat masuk KLH-03). |
| Method repository baru (mis. `sumExpense(userId, from, to)`) | K101; `sumByCategory` sudah cukup. Bisa dirapikan nanti bila query bertambah. |
| QA-PRB-01 dan paket kerapian 19.7 no. 1 | Produk 19.7. Keputusan soal K93 diambil saat paket itu dikerjakan. |

### 17.11 Asumsi iterasi

1. Indeks transaksi yang ada cukup untuk dua query agregat tambahan; kalau Fitri menemukan sebaliknya, ditulis di laporannya dan ditangani di iterasi berikut.
2. Teks final baris "Minggu ini" mengikuti desain Citra; `weekLine` hanya memilih jenis baris.
3. Transaksi bertanggal masa depan tetap ditolak backend (validasi lama), sehingga "s.d. hari ini" dan "s.d. `weekEnd`" memberi angka yang sama.

---

## 18. Pematangan 2026-12-27: Paket pengerasan keamanan

> Acuan produk: `docs/01-produk.md` bagian 20 (PMT-01 s.d. PMT-06). **Fase pematangan: tidak ada fitur baru.** **Kontrak 1.5.0 → 1.6.0.** Tidak ada field, skema, endpoint, request, kode error, tabel, kolom, atau migrasi baru. Tidak ada layar, rute, atau modul baru.

**Tujuan:** menutup S3, S4, S5, S6, S7, dan N1 di backend, plus satu perbaikan kecil di klien HTTP mobile supaya batas baru di `/auth/refresh` tidak membuat pengguna ter-logout.

**Arsitektur singkat:** keputusan keamanan yang punya aturan bisnis (deteksi reuse, kunci per email) ditaruh di `auth/domain` sebagai logika murni + port, implementasinya di `auth/data`. Batas laju murni per permintaan (refresh, buat tagihan) memakai `@nestjs/throttler` yang sudah ada lewat satu dekorator bersama di `common/presentation`. CORS dan `helmet` pindah ke `configureApp` supaya tes e2e ikut memakainya.

### 18.1 Perubahan kontrak 1.5.0 → 1.6.0

| Bagian | Perubahan |
|---|---|
| `info.description` | Blok baru "Batas laju" (semua batas dan angka default di satu tempat) + aturan klien: `429` bukan sesi habis. Riwayat versi 1.6.0. |
| `refreshTokens` | `description`: deteksi pemakaian ulang mencabut semua sesi pengguna, tetap `401 SESSION_EXPIRED`; batas 30/menit/IP; klien tidak boleh hapus sesi saat `429`/`5xx`. Respons baru `'429': TooManyRequests`. Teks `401` menyebut "dicabut". |
| `login` | `description` baru: batas per email 5 gagal / 15 menit, `429` walau sandi benar, sama untuk email tak terdaftar. Respons `429` sudah ada sejak 1.0.0. |
| `createBill` | `description`: batas 20 / 10 menit / pengguna, dihitung untuk semua percobaan. Respons baru `'429': TooManyRequests`. |

Yang **tidak** berubah: semua skema, semua request, semua kode error (`TOO_MANY_REQUESTS` dan pesannya sudah ada di `HttpErrorFilter`), endpoint lain.

Kompatibilitas: klien 1.5.x sudah menangani `429` lewat pesan umum di `toAppError`. Satu-satunya perubahan perilaku klien yang wajib adalah PMT-02b (K112), dan itu memperbaiki klien lama, bukan memecahnya.

### 18.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K106 | Versi naik **minor** ke 1.6.0, bukan patch 1.5.1 | Patch dipakai untuk perubahan teks saja (preseden 1.4.1). Di sini server berperilaku baru (`429` baru, pencabutan sesi) yang wajib ditangani klien (PMT-02b). Tidak ada skema baru, jadi `gen:api`/`gen:contract` hanya mengubah tipe respons dua operasi. |
| K107 | **Deteksi reuse = cabut semua refresh token aktif milik pengguna** (`revokedAt = now` untuk semua baris `userId` yang `revokedAt IS NULL`). Tanpa kolom "family", tanpa migrasi | Produk PMT-01. Satu `updateMany` pada kolom yang sudah ada. Mencabut per keluarga butuh kolom baru dan tidak lebih aman untuk aplikasi lokal. |
| K108 | `RefreshTokenRepository.consume` mengembalikan **alasan** (`ConsumeResult`, 18.4), plus port baru `revokeAllForUser(userId, now): Promise<number>`. **Use case** `refresh` yang memutuskan pencabutan | Aturan "kapan dianggap pencurian" adalah aturan bisnis, jadi tempatnya `domain` dan bisa dites dengan repository tiruan. Repository hanya melaporkan fakta. |
| K109 | Urutan klasifikasi di repository: tidak ada → `not_found`; `usedAt` terisi → `reused` (walau juga dicabut/kedaluwarsa); `revokedAt` terisi → `revoked`; `expiresAt <= now` → `expired`; lalu `updateMany` bersyarat: `count === 1` → `ok`, `count === 0` → `race` | Token yang pernah ditukar lalu muncul lagi selalu tanda bahaya, berapa pun umurnya. Logout hanya mengisi `revokedAt` pada token yang belum dipakai, jadi `revoked` tidak tertukar dengan `reused`. Mencabut ulang bersifat idempoten. |
| K110 | `race` (dua request bersamaan dengan token sama, satu kalah di `updateMany`) → `401` **tanpa** mencabut sesi | Hanya terjadi bila dua permintaan datang di milidetik yang sama. Mobile sudah `refreshOnce`, jadi mencabut semua sesi karena ini = salah tuduh. Pencuri yang benar-benar balapan dengan korban tetap terdeteksi di percobaan berikutnya. |
| K111 | Semua cabang penolakan di `refresh` melempar error yang **sama persis** (`401 SESSION_EXPIRED`, pesan lama). Tidak ada log yang memuat token | Produk PMT-01: tidak membocorkan deteksi. Log keamanan sengaja tidak masuk (18.9). |
| K112 | Mobile: `doRefresh` mengembalikan hasil bertipe, bukan `boolean`: `'ok' \| 'expired' \| { kind: 'transient'; error: AppError }`. Pemilah status = fungsi murni `classifyRefreshFailure(status): 'expired' \| 'transient'` di `apps/mobile/src/data/api/refresh-outcome.ts`: `400` dan `401` → `expired`; selain itu (`429`, `5xx`, status tak terduga) → `transient`. `transient` → lempar `toAppError(res)` tanpa `expireSession()` | Produk PMT-02b. Ini aturan protokol HTTP, jadi tempatnya `data`, bukan `domain`. Default `transient` untuk status tak dikenal: lebih baik pengguna melihat error lalu muat ulang daripada kehilangan sesi. Error jaringan tetap seperti sekarang. |
| K113 | **Kunci per email ada di `auth/domain`**, bukan di guard throttler. Fungsi murni `auth/domain/login-attempts.ts` + port `LoginAttemptStore` (`get`, `set`, `delete`, semua `Promise`), implementasi `InMemoryLoginAttemptStore` di `auth/data` | `ThrottlerGuard` menghitung **semua** permintaan sebelum handler jalan, sedangkan PMT-03 hanya menghitung **gagal**, me-reset saat berhasil, dan membalas `429` walau sandi benar. Itu aturan bisnis login. Port berbentuk `Promise` supaya bisa diganti penyimpanan database nanti tanpa mengubah use case. |
| K114 | Penyimpanan hitungan **di memori proses**, bukan database | Produk PMT-03. Backend lokal satu proses; tanpa migrasi. Konsekuensi yang diterima: hitungan hilang saat restart dan tidak dibagi antarproses. Dicatat untuk audit Hendra. |
| K115 | Cek kunci dilakukan **paling awal** di `login` (sebelum `findByEmail` dan bcrypt). Gagal dicatat di semua cabang `INVALID_CREDENTIALS` (email tidak ada, sandi salah, sandi > 72 byte). Berhasil → `delete(key)` | Terkunci = balasan sama dan cepat untuk email terdaftar maupun tidak, jadi tidak ada celah cek email. Sandi benar saat terkunci tidak pernah dicek, jadi waktu respons tidak membocorkan apa pun. |
| K116 | Jendela tetap sejak gagal pertama: rekaman `{ firstFailureAt, failures }`. Terkunci bila `failures >= max` dan `now < firstFailureAt + window`. Gagal saat jendela sudah lewat memulai rekaman baru | Sama persis dengan kalimat produk "sampai 15 menit sejak gagal pertama di jendela itu lewat". Mudah dites dengan `Clock` tiruan. |
| K117 | Memori dibatasi: `InMemoryLoginAttemptStore` membuang rekaman yang jendelanya sudah lewat setiap kali jumlah entri > 10.000 (sapuan saat `set`). Tanpa timer | Email acak dari penyerang tidak boleh membuat `Map` tumbuh tanpa batas. Tanpa `setInterval` supaya Jest tidak tertahan handle terbuka. |
| K118 | Satu dekorator bersama `@RateLimit(name, guard?)` di `common/presentation/rate-limit.ts`: memasang `ThrottlerGuard` (atau guard yang diberikan) **dan** `SkipThrottle` untuk semua nama bucket lain. Nama bucket = satu konstanta `THROTTLE_BUCKETS = ['default', 'join', 'refresh', 'bill']`. `register`, `login`, `joinGroup` ikut pindah ke dekorator ini | `ThrottlerGuard` menjalankan **semua** bucket terdaftar kecuali di-skip. Pola sekarang (`@SkipThrottle({ join: true })` manual) akan diam-diam membuat login ikut terkena bucket `refresh` dan `bill` begitu bucket ditambah. Dekorator ini menutup jebakan itu sekali untuk seterusnya. |
| K119 | Bucket baru di `ThrottlerModule`: `refresh` (`REFRESH_THROTTLE_LIMIT` 30, `REFRESH_THROTTLE_TTL_MS` 60000, tracker IP bawaan) dan `bill` (`BILL_THROTTLE_LIMIT` 20, `BILL_THROTTLE_TTL_MS` 600000). Kunci per email: `LOGIN_EMAIL_MAX_FAILURES` 5, `LOGIN_EMAIL_WINDOW_MS` 900000. Semua masuk `POSITIVE_NUMBERS` di `config/env.ts` | Angka produk 20.5. Semua lewat env seperti batas lama, divalidasi saat start. |
| K120 | `bill` memakai `UserThrottlerGuard extends ThrottlerGuard` (di `common/presentation/rate-limit.ts`) dengan `getTracker` = `user:<req.user.id>` | Produk PMT-06: per pengguna, bukan IP. Guard global `JwtAuthGuard` jalan lebih dulu, jadi `req.user` sudah terisi. Bila kosong, jatuh ke IP (batas tidak pernah terlewat). |
| K121 | CORS: fungsi murni `resolveCorsOrigins(raw: string \| undefined): string[]` di `apps/backend/src/config/cors.ts`. Kosong/tidak diisi → `['http://localhost:8081', 'http://127.0.0.1:8081']`. Diisi → daftar itu saja. Ada `*` → **backend menolak start** lewat `validateEnv` dengan pesan "CORS_ORIGINS tidak boleh berisi *; tulis origin satu per satu, pisahkan koma" | Produk PMT-04 menyerahkan "abaikan atau tolak"; saya pilih tolak karena gagal jelas saat start lebih mudah dipahami daripada CORS yang diam-diam tidak jalan. Permintaan tanpa `Origin` (HP, `curl`, Supertest) tidak terpengaruh. |
| K122 | `enableCors` dan `helmet()` pindah dari `main.ts` ke `configureApp(app)`, membaca `CORS_ORIGINS` lewat `app.get(ConfigService)`. `helmet` dengan pengaturan bawaan, dipasang paling awal di `configureApp`. `app.disable('x-powered-by')` tetap di `main.ts` | Produk PMT-05: tes e2e memakai header dan CORS yang sama dengan backend lokal. Satu-satunya dependensi baru di seluruh iterasi: `helmet` (MIT, gratis). |
| K123 | W1/I-1 (query agregat tanpa transaksi baca) **tidak** diputuskan di iterasi ini | Bukan bagian paket 1. Diputuskan di paket pematangan 3 (checklist 3b) supaya risiko tidak tercampur. |

### 18.3 Alur

```mermaid
flowchart LR
  subgraph B["apps/backend"]
    direction TB
    CFG["app.setup.ts configureApp<br/>helmet + CORS (resolveCorsOrigins)"]
    RL["common/presentation/rate-limit.ts<br/>@RateLimit(name), UserThrottlerGuard"]
    AC["auth.controller<br/>register/login: RateLimit('default')<br/>refresh: RateLimit('refresh')"]
    SC["split-bill.controller<br/>join: RateLimit('join')<br/>createBill: RateLimit('bill', UserThrottlerGuard)"]
    RL -.-> AC
    RL -.-> SC
    AC --> UC["AuthUseCases (domain)<br/>login: cek kunci → cek sandi → catat gagal / reset<br/>refresh: consume → reused? revokeAllForUser"]
    UC --> LA["login-attempts.ts (murni)<br/>isLocked, recordFailure"]
    UC --> P1["port LoginAttemptStore"] --> IM["InMemoryLoginAttemptStore (data)"]
    UC --> P2["port RefreshTokenRepository<br/>consume → status, revokeAllForUser"] --> PR["PrismaRefreshTokenRepository (data)"]
  end
  PR --> DB[("PostgreSQL<br/>tanpa migrasi")]
  subgraph Mo["apps/mobile"]
    CL["data/api/client.ts doRefresh"] --> CF["refresh-outcome.ts<br/>classifyRefreshFailure (murni)"]
    CF -->|"400/401"| EX["expireSession → layar Masuk"]
    CF -->|"429/5xx"| TR["lempar AppError, sesi tetap"]
  end
  CL -->|"POST /v1/auth/refresh"| AC
  CT["contracts/openapi.yaml 1.6.0"] -.-> AC
  CT -.-> CL
```

### 18.4 Antarmuka domain backend (TS murni, tanpa import framework)

```ts
// auth/domain/ports.ts (perubahan)
export type ConsumeResult =
  | { status: 'ok'; userId: string }
  | { status: 'reused'; userId: string }
  | { status: 'revoked' }
  | { status: 'expired' }
  | { status: 'not_found' }
  | { status: 'race' };

export interface RefreshTokenRepository {
  create(input: { userId: string; tokenHash: string; expiresAt: Date }): Promise<void>;
  /** Tandai terpakai secara atomik bila masih berlaku. Selain itu laporkan alasannya (K109). */
  consume(tokenHash: string, now: Date): Promise<ConsumeResult>;
  revoke(tokenHash: string, userId: string, now: Date): Promise<void>;
  /** Cabut semua token aktif milik `userId`. Balas jumlah baris yang dicabut. */
  revokeAllForUser(userId: string, now: Date): Promise<number>;
}

export interface LoginAttemptRecord { firstFailureAt: Date; failures: number }
export interface LoginAttemptStore {
  get(key: string): Promise<LoginAttemptRecord | null>;
  set(key: string, record: LoginAttemptRecord): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface AuthSettings {
  refreshTokenTtlDays: number;
  loginMaxFailures: number; // default 5
  loginWindowMs: number;    // default 900_000
}
export const LOGIN_ATTEMPT_STORE = Symbol('LOGIN_ATTEMPT_STORE');

// auth/domain/login-attempts.ts (baru)
export interface LoginLimit { maxFailures: number; windowMs: number }
/** Terkunci bila failures >= max dan now < firstFailureAt + window. */
export function isLocked(record: LoginAttemptRecord | null, now: Date, limit: LoginLimit): boolean;
/** Rekaman sesudah satu gagal: null / jendela lewat → { now, 1 }; selain itu failures + 1. */
export function recordFailure(record: LoginAttemptRecord | null, now: Date, limit: LoginLimit): LoginAttemptRecord;
/** Kunci = email.trim().toLowerCase() (sama dengan normalisasi login). */
export function loginAttemptKey(email: string): string;
```

Kerangka use case:

```ts
async login(input) {
  const key = loginAttemptKey(input.email);
  const now = this.clock.now();
  if (isLocked(await this.attempts.get(key), now, limit)) throw tooManyRequests();
  // ... findByEmail + bcrypt seperti sekarang ...
  if (!found || !ok) {
    await this.attempts.set(key, recordFailure(await this.attempts.get(key), now, limit));
    throw invalidCredentials();
  }
  await this.attempts.delete(key);
  // ... issueTokens ...
}

async refresh(token) {
  const now = this.clock.now();
  const result = await this.refreshTokens.consume(this.tokenFactory.hash(token), now);
  if (result.status === 'reused') await this.refreshTokens.revokeAllForUser(result.userId, now);
  if (result.status !== 'ok') throw sessionExpired(); // satu error untuk semua cabang (K111)
  return this.issueTokens(result.userId);
}
```

`tooManyRequests()` = `new AppError(429, 'TOO_MANY_REQUESTS', 'Terlalu banyak percobaan. Coba lagi sebentar.')`, pesan sama dengan `HttpErrorFilter` untuk `429` throttler. Taruh sebagai helper di `common/domain/app-error.ts` supaya satu sumber.

### 18.5 Rincian per lapisan

| App | Lapisan | Berkas | Perubahan |
|---|---|---|---|
| backend | domain | `auth/domain/ports.ts` | `ConsumeResult`, `revokeAllForUser`, `LoginAttemptStore`, `AuthSettings` bertambah (18.4). |
| backend | domain | `auth/domain/login-attempts.ts` (baru) | `isLocked`, `recordFailure`, `loginAttemptKey`. |
| backend | domain | `auth/domain/auth.use-cases.ts` | `login` dan `refresh` sesuai 18.4. Konstruktor menerima `LoginAttemptStore`. |
| backend | domain | `common/domain/app-error.ts` | Helper `tooManyRequests()`. |
| backend | data | `auth/data/prisma-auth.repositories.ts` | `consume` melapor status (K109), `revokeAllForUser`. |
| backend | data | `auth/data/in-memory-login-attempt.store.ts` (baru) | `Map` + sapuan > 10.000 entri (K117). |
| backend | presentation | `common/presentation/rate-limit.ts` (baru) | `THROTTLE_BUCKETS`, `@RateLimit(name, guard?)`, `UserThrottlerGuard`. |
| backend | presentation | `auth/presentation/auth.controller.ts`, `split-bill/presentation/split-bill.controller.ts` | Pindah ke `@RateLimit`; `refresh` → `'refresh'`; `createBill` → `'bill'` + `UserThrottlerGuard`. |
| backend | wiring | `app.module.ts`, `auth/auth.module.ts` | Bucket `refresh`, `bill`; provider `LOGIN_ATTEMPT_STORE`; `AuthSettings` dari env. |
| backend | config | `config/env.ts`, `config/cors.ts` (baru), `app.setup.ts`, `main.ts` | Env baru di `POSITIVE_NUMBERS`, tolak `*` (K121); CORS + `helmet` di `configureApp` (K122). |
| backend | contract | `src/contract/schema.d.ts` | `npm --prefix apps/backend run gen:contract`. |
| backend | tes | `test/support/env.ts` | Batas baru dinaikkan (mis. 1000) supaya tes lama tidak kena; tes batas khusus menurunkannya di berkasnya sendiri seperti `throttle.e2e-spec.ts`. |
| mobile | data | `data/api/refresh-outcome.ts` (baru), `data/api/client.ts` | K112. |
| mobile | data | `data/api/schema.d.ts` | `npm --prefix apps/mobile run gen:api`. |
| mobile | presentation | form buat tagihan | Hanya dicek: error `429` tampil, isian tidak hilang (PMT-06). Ubah hanya bila ternyata mengosongkan isian. |
| database | | `apps/backend/prisma/` | **Tidak berubah.** |

### 18.6 Rencana per peran (urut)

**Langkah A: Citra (Desain)** · `docs/03-desain.md`
- [ ] Konfirmasi pesan `429` yang sudah ada dipakai untuk login terkunci, refresh sibuk, dan tagihan terlalu banyak; isian form tagihan tetap utuh. Tanpa layar baru.

**Langkah B: Fitri (Database)**
- [ ] Tidak ada perubahan skema. Di laporan: apakah ada indeks pada `refresh_tokens(user_id)` untuk `revokeAllForUser`. Kalau belum ada, cukup dicatat (data lokal kecil); tidak ada migrasi di iterasi ini.

**Langkah C: Eko (Backend)** · `apps/backend/` (kecuali `prisma/`)
- [ ] `gen:contract`, `npm --prefix apps/backend install helmet`.
- [ ] Tes dulu: `login-attempts.spec.ts` (18.7 no. 1–6), `auth.use-cases.spec.ts` (no. 7–14), `cors.spec.ts` (no. 15–16), `env.spec.ts` (env baru, no. 17).
- [ ] Implementasi baris backend di 18.5.
- [ ] E2e: contoh uji produk 20.5 PMT-01 s.d. PMT-06 (refresh reuse, dua sesi, logout, 31 refresh, login per email, preflight CORS, header helmet, 21 tagihan, pengguna B tidak terpengaruh). Untuk per email pakai `Clock` yang bisa digeser; untuk throttler pakai TTL pendek lewat env di berkas tes tersendiri.
- [ ] Bukti: `npm --prefix apps/backend run test`, `run test:e2e`, `run lint`, `run build` hijau (351 tes lama tetap hijau).

**Langkah D: Dimas (Mobile)** · `apps/mobile/`
- [ ] `gen:api`, tes `classifyRefreshFailure` dan tes `ApiClient` (18.7 no. 18–21).
- [ ] Implementasi K112; cek form tagihan saat `429`.
- [ ] Bukti: `npm --prefix apps/mobile run typecheck`, `run lint`, `run test` hijau (344 tes lama tetap hijau).

**Langkah E: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Gilang: contoh uji produk 20.5 + regresi alur inti tanpa `429`; dua request kedaluwarsa bersamaan memicu satu refresh dan tidak memicu reuse.
- [ ] Hendra: S3–S7 + N1 tertutup; respons terkunci identik untuk email terdaftar/tidak; nilai risiko DoS kunci email dan `race` tanpa pencabutan (K110).
- [ ] Indah: `.env.example` (variabel K119 + `CORS_ORIGINS` dengan default K121), paragraf CORS di `docs/cara-menjalankan.md`.
- [ ] Joko: `git diff apps/backend/prisma/` kosong; tidak ada `@SkipThrottle` manual tersisa di controller (semua lewat `@RateLimit`); kontrak hanya beda di 18.1.

### 18.7 Contoh uji bersama (tambahan arsitektur, melengkapi produk 20.5)

`limit` = `{ maxFailures: 5, windowMs: 900000 }`, `T` = `2026-12-27T03:00:00Z`.

| # | Fungsi | Masukan | Hasil |
|---|---|---|---|
| 1 | `isLocked` | `null` | `false` |
| 2 | `isLocked` | `{ T, 4 }`, now = T + 1 menit | `false` |
| 3 | `isLocked` | `{ T, 5 }`, now = T + 14:59.999 | `true` |
| 4 | `isLocked` | `{ T, 5 }`, now = T + 15:00 | `false` |
| 5 | `recordFailure` | `{ T, 5 }`, now = T + 15:00 | `{ T + 15:00, 1 }` (jendela baru) |
| 6 | `loginAttemptKey` | `' Nadia@Kampus.ac.id '` | `'nadia@kampus.ac.id'` |
| 7 | use case `refresh` | repo `consume` → `reused` (user U) | `revokeAllForUser(U)` dipanggil sekali; `401 SESSION_EXPIRED` |
| 8 | use case `refresh` | `revoked` / `expired` / `not_found` / `race` | `revokeAllForUser` **tidak** dipanggil; `401` dengan kode dan pesan identik dengan no. 7 |
| 9 | use case `refresh` | `ok` | token baru terbit, `revokeAllForUser` tidak dipanggil |
| 10 | use case `login` | store terkunci, sandi benar | `429`; `findByEmail` dan `hasher.compare` **tidak** dipanggil |
| 11 | use case `login` | sandi salah | store `set` dengan `failures` + 1, `401` |
| 12 | use case `login` | email tidak terdaftar | store `set` juga dipanggil (perilaku sama), `401` |
| 13 | use case `login` | 4 gagal lalu berhasil | store `delete(key)` dipanggil |
| 14 | use case `login` | sandi > 72 byte | dihitung gagal, `401` |
| 15 | `resolveCorsOrigins` | `undefined` / `''` / `' , '` | `['http://localhost:8081', 'http://127.0.0.1:8081']` |
| 16 | `resolveCorsOrigins` | `'http://192.168.1.5:8081, http://localhost:19006'` | dua origin itu saja, sudah di-trim |
| 17 | `validateEnv` | `CORS_ORIGINS: 'http://localhost:8081,*'` | lempar error yang menyebut `CORS_ORIGINS` |
| 18 | `classifyRefreshFailure` | 400 / 401 | `'expired'` |
| 19 | `classifyRefreshFailure` | 429 / 500 / 503 / 418 | `'transient'` |
| 20 | `ApiClient` | request kena 401, refresh dibalas 429 | token di storage tetap, `onSessionExpired` tidak terpanggil, error `TOO_MANY_REQUESTS` dilempar |
| 21 | `ApiClient` | request kena 401, refresh dibalas 401 | token dihapus, `onSessionExpired` terpanggil sekali |

### 18.8 Titik rawan untuk direview

1. **Bucket bocor** (K118): setelah bucket `refresh` dan `bill` ditambah, login yang masih memakai `@SkipThrottle({ join: true })` manual akan ikut dihitung di dua bucket baru. E2e "login dari IP yang sama tetap jalan setelah 30 refresh" menangkap ini.
2. **`reused` vs `revoked`** (K109): `usedAt` dicek sebelum `revokedAt`. Kalau terbalik, token yang sudah diputar lalu ikut dicabut massal tidak lagi memicu deteksi pada percobaan berikutnya.
3. **Cek kunci sebelum bcrypt** (K115): kalau cek kunci ditaruh sesudah `compare`, waktu respons membocorkan apakah sandi benar.
4. **CORS hanya di `configureApp`** (K122): `main.ts` tidak boleh lagi memanggil `enableCors`, supaya tidak ada dua konfigurasi.
5. **Mobile default `transient`** (K112): hanya `400`/`401` yang menghapus sesi. Jangan dibalik jadi "hanya 429/5xx yang transient".
6. **Env tes** (18.5): `test/support/env.ts` harus menaikkan semua batas baru, kalau tidak e2e lama yang sering login atau membuat banyak tagihan akan gagal acak.

### 18.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Kolom "family" refresh token, daftar hitam access token | K107; tanpa migrasi, access token berumur pendek. |
| Penyimpanan hitungan login di database atau Redis | K114; lokal satu proses, Redis bukan bagian stack. |
| Log/notifikasi "deteksi reuse terpicu", layar daftar perangkat, 2FA, verifikasi email | Fitur baru, dibekukan selama fase pematangan (produk 20.5). |
| Jeda toleransi (grace window) untuk reuse | Produk PMT-01; mobile sudah `refreshOnce`. |
| Indeks baru `refresh_tokens(user_id)` | Butuh migrasi; dicek Fitri, ditangani di paket 2 bila perlu. |
| D1 (naik Prisma), W1/I-1, W2, skrip `lint` backend, paket 2–4 | Produk 20.4–20.5, checklist pematangan. |

### 18.10 Asumsi iterasi

1. Backend lokal berjalan sebagai satu proses, jadi throttler bawaan (memori) dan `InMemoryLoginAttemptStore` cukup.
2. `req.ip` di lokal adalah alamat HP/emulator di jaringan yang sama (tanpa proxy), jadi bucket per IP masuk akal. Kalau nanti ada reverse proxy, `trust proxy` perlu diatur; di luar lingkup.
3. Risiko yang diterima: kalau respons refresh hilang di jaringan setelah server memutar token lalu klien mengulang dengan token lama, itu terbaca `reused` dan semua sesi dicabut. Pengguna cukup masuk lagi (produk PMT-01, tanpa grace window).

---

## 19. Pematangan 2026-12-27 #2: Smoke test ke PostgreSQL asli

> Acuan produk: `docs/01-produk.md` bagian 21 (PMT-07 s.d. PMT-10). **Fase pematangan: tidak ada fitur baru.** **Kontrak tetap 1.6.0, tidak diubah sama sekali** (`git diff contracts/` kosong). Tidak ada endpoint, skema, field, kode error, layar, modul, atau migrasi baru (kecuali perbaikan drift yang ditemukan PMT-09 dan diberi alasan).

**Tujuan:** membuktikan bahwa repository Prisma (`prisma-*.repositories.ts`, `prisma-health.checker.ts`) berperilaku sama dengan repository memori, dengan menjalankan alur inti lewat HTTP ke PostgreSQL sungguhan, tanpa mengganggu tes harian dan tanpa mungkin menyentuh database `koskita` milik Lead PM.

**Arsitektur singkat:** lapisan tes ketiga. Suite `db` punya konfigurasi Jest sendiri (bukan proyek di `package.json`), jadi `npm test` tidak pernah menyentuhnya. Pengaman URL adalah fungsi murni yang dipanggil dua kali (global setup dan setup file), sebelum `PrismaClient` dibuat dan sebelum Prisma CLI dijalankan. Migrasi dijalankan dengan Prisma CLI lokal yang terkunci di lockfile.

### 19.1 Tiga lapisan tes backend

| Lapisan | Pola berkas | Perintah | Database | Ikut `npm test`? |
|---|---|---|---|---|
| Unit | `src/**/*.spec.ts`, `test/db/**/*.spec.ts` | `npm --prefix apps/backend run test:unit` | tidak ada | ya |
| E2e memori | `test/**/*.e2e-spec.ts` | `npm --prefix apps/backend run test:e2e` | `MemoryDb` (semua repository ditimpa) | ya |
| **Smoke DB asli (baru)** | `test/db/**/*.db-spec.ts` | `npm run test:db` (root) | PostgreSQL, database berakhiran `_test` | **tidak** |

Aturannya: e2e memori tetap jadi tempat semua kasus detail (cepat, tanpa PostgreSQL). Smoke DB hanya menjalankan **alur inti** produk 21.5 untuk membuktikan query sungguhan. Kasus baru tidak dipindah ke sini kecuali memang soal perilaku database.

### 19.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K124 | Kontrak **tidak diubah**, versi tetap 1.6.0 | Produk 21.4: tidak ada perilaku API baru. Kalau smoke test menemukan beda perilaku, yang diperbaiki repository Prisma, bukan kontrak. |
| K125 | Suite `db` memakai **berkas konfigurasi Jest terpisah** `apps/backend/test/db/jest.config.json`, **bukan** proyek ketiga di `package.json` | `jest` tanpa argumen menjalankan semua proyek di `projects`. Kalau `db` ditaruh di sana, `npm test` akan ikut mencoba konek ke PostgreSQL dan gagal di mesin tanpa DB. |
| K126 | Pengaman URL = fungsi murni `checkTestDatabaseUrl(testUrl, mainUrl)` di `apps/backend/test/db/support/test-db-url.ts`, dites di proyek **unit** (`testMatch` unit ditambah `<rootDir>/test/db/**/*.spec.ts`) | Produk PMT-08: tiga kondisi tolak harus dibuktikan unit tes, dan unit tes ini harus jalan di `npm test` biasa tanpa PostgreSQL. Ditaruh di `test/` karena bukan kode aplikasi (tidak ikut `dist`). Pola `*.spec.ts` tidak cocok dengan `*.db-spec.ts`, jadi suite DB tidak ikut terambil. |
| K127 | Pengaman dipanggil di **dua titik**: `globalSetup` (sebelum `migrate deploy`) dan `setupFiles` (sebelum `AppModule`/`PrismaClient` dimuat). Gagal = lempar error berisi pesan, proses keluar bukan nol, **nol query** | `globalSetup` dan worker tes tidak berbagi `process.env` secara andal. Dua titik memastikan tidak ada jalur yang lolos. Penimpaan `DATABASE_URL` di `setupFiles` (K130) **tidak** melindungi `globalSetup`, jadi Prisma CLI di `globalSetup` wajib diberi env eksplisit (K131). |
| K128 | Pengaman lebih ketat dari "sama persis": tolak kalau (a) kosong, (b) bukan URL `postgresql:`/`postgres:` yang valid, (c) nama database (di-decode, huruf kecil) tidak berakhiran `_test`, (d) **host + port + nama database** sama dengan `DATABASE_URL` (tanpa peduli huruf besar/kecil dan parameter), (e) ada parameter query di luar daftar izin `schema`, `connection_limit`, `connect_timeout`, `pool_timeout`, `sslmode`, (f) `schema` diisi selain `public` | (d) menutup trik `?foo=1` atau beda huruf besar yang lolos dari "sama persis". (e) menutup parameter `host=`/socket yang bisa membelokkan koneksi ke server lain. (f) tabel aplikasi hanya ada di `public`; schema lain berarti salah alamat. Bahan cek Hendra (produk 21.6). |
| K129 | Sumber env suite `db`: `process.env` dulu, lalu `apps/backend/.env` lewat `process.loadEnvFile` (Node ≥ 20.12, sudah dijamin `engines` ≥ 20.19) hanya untuk variabel yang belum ada. **Tanpa dependensi baru** (tidak pakai `dotenv`) | Lead PM cukup menambah satu baris `DATABASE_URL_TEST` di `.env` yang sudah ada. Nilai dari shell tetap menang supaya jalur Docker bisa menimpa port. |
| K130 | Setelah lolos pengaman, `setupFiles` **menimpa** `process.env.DATABASE_URL = <url tes>` **sebelum** memuat `test/support/env.ts` | `env.ts` memakai `??` untuk `DATABASE_URL`; kalau urutannya terbalik, nilai lama bisa terbawa. `ConfigModule` tidak menimpa `process.env`, jadi `PrismaClient` pasti memakai URL tes. |
| K131 | Prisma CLI dipanggil sebagai `node <apps/backend/node_modules/prisma/build/index.js>` (lewat `require.resolve('prisma/build/index.js')`), **bukan** `npx prisma` dan **bukan** `prisma@latest`. **Setiap** pemanggilan dari `globalSetup` (`migrate deploy`, `migrate diff`) **wajib** memakai `spawnSync(..., { env: { ...process.env, DATABASE_URL: <url tes yang lolos pengaman> } })`. Dilarang memanggil Prisma CLI tanpa opsi `env` ini, dan dilarang mengandalkan `.env` | Produk T48: `npx prisma` akan mengunduh versi terbaru (bisa major baru) kalau paket lokal tidak ada. Memanggil berkas lokal langsung gagal jelas bila belum `npm install`, dan versinya pasti dari lockfile. Soal env: `schema.prisma` (baris `url = env("DATABASE_URL")`) membaca `DATABASE_URL`, sementara Prisma CLI memuat `apps/backend/.env` sendiri dan K129 juga memuat `.env` itu, yang `DATABASE_URL`-nya menunjuk `koskita`. K130 baru menimpa di `setupFiles`, **setelah** `globalSetup` selesai. Tanpa env eksplisit, `migrate deploy` bisa jalan ke database utama Lead PM. Nilai dari `process.env` tidak ditimpa oleh `.env` (Prisma memprioritaskan env proses), jadi env eksplisit inilah yang menang. |
| K132 | `globalSetup` menjalankan `migrate deploy` lalu **cek drift otomatis**: `migrate diff --from-url <url tes> --to-schema-datamodel prisma/schema.prisma --exit-code`. Kode keluar `2` (ada beda) = suite gagal dengan pesan "Skema dan migrasi tidak cocok, lihat docs/04-database.md" | PMT-09 jadi terbukti setiap kali `test:db` jalan, bukan hanya sekali oleh Fitri. Bentuk `--from-url` tidak butuh shadow database (lain dengan `--from-migrations`), jadi user `koskita` cukup punya satu database tes. **Sengaja menyimpang dari teks PMT-09** ("`migrate diff` dari folder migrasi ke `schema.prisma`"): yang dibandingkan adalah database tes yang baru saja di-`migrate deploy` (hasil nyata folder migrasi) dengan `schema.prisma`. Maknanya sama (migrasi yang diterapkan = skema), tanpa syarat shadow database. `--url` yang dipakai `--from-url` adalah url tes yang lolos pengaman, dengan env K131. |
| K133 | Reset per berkas: `TRUNCATE TABLE <daftar> RESTART IDENTITY CASCADE`, daftar diambil dari `pg_tables` schema `public` **kecuali `_prisma_migrations` dan `wallet_categories`** | `wallet_categories` diisi `INSERT` di migrasi `20261124000000_init` (tabel acuan). Kalau ikut dikosongkan, semua transaksi Dompet gagal karena kategori hilang. Daftar dinamis supaya tabel baru di masa depan ikut terhapus tanpa mengedit helper. |
| K134 | Helper `createDbTestApp(now)` di `test/db/support/db-app.ts`: `AppModule` asli, **hanya** `CLOCK` ditimpa (`FixedClock`). Tidak menimpa `PrismaService`, `HEALTH_CHECKER`, atau repository apa pun. Helper `registerUser`, `expectError` dipakai ulang dari `test/support/app.ts` | Produk PMT-07. Satu-satunya perbedaan dengan backend lokal adalah jam, supaya hasil tanggal (bulan anggaran, jatah minggu ini, tenggat) pasti. |
| K135 | Uji kesetaraan memori vs Prisma untuk **ringkasan Dompet dan jatah minggu ini**: satu fungsi skenario `runWalletScenario(http, auth)` dijalankan ke `createTestApp` (memori) dan `createDbTestApp` (asli) dengan jam yang sama; hasil dinormalkan (tanpa `id`, `createdAt`, `updatedAt`) lalu `toEqual` | Produk PMT-07 no. 4 minta "angkanya sama dengan versi memori". Membandingkan dua hasil langsung lebih kuat daripada angka tulis tangan, dan langsung menunjukkan repository mana yang menyimpang. |
| K136 | Jalur Docker memakai **project compose terpisah**: `docker compose -p koskita-test -f infra/docker-compose.yml up -d --wait db` dengan env `POSTGRES_DB=koskita_test`, `POSTGRES_PORT=5433`. Matikan dengan `down -v` | Layanan `db` bawaan membuat database `koskita`, yang pasti ditolak pengaman. Project `-p koskita-test` membuat volume baru yang kosong (initdb membuat `koskita_test`), tidak menyentuh volume `koskita_db-data` milik Lead PM, dan boleh dibuang. `--wait` menunggu healthcheck (T47). `infra/docker-compose.yml` **tidak perlu diubah**. |
| K137 | Batas laju di suite `db` mengikuti `test/support/env.ts` (dinaikkan ke 1000). Kasus tagihan ke-21 menurunkan `BILL_THROTTLE_LIMIT=20` di berkasnya sendiri sebelum `createDbTestApp`, sama dengan pola `throttle.e2e-spec.ts` | Tidak ada konfigurasi baru. Throttler tetap di memori, jadi tes ini membuktikan PMT-06 tetap jalan saat repository tagihan memakai DB asli. |
| K138 | D1 (naik Prisma 6 → 7) **ditunda**. Upgrade dianggap aman hanya kalau `npm run test:db` yang sama tetap hijau sesudahnya | Produk 21.4 no. 3. Suite ini adalah baseline dan jaring pengaman untuk upgrade itu. |

### 19.3 Alur `npm run test:db`

```mermaid
flowchart TD
  R["root: npm run test:db"] --> B["npm --prefix apps/backend run test:db<br/>jest --config test/db/jest.config.json --runInBand"]
  B --> GS["globalSetup (test/db/support/global-setup.ts)"]
  GS --> ENV1["baca process.env + apps/backend/.env (K129)"]
  ENV1 --> G1{"checkTestDatabaseUrl (K126, K128)"}
  G1 -->|"tolak"| X["error + pesan, exit ≠ 0<br/>NOL query"]
  G1 -->|"lolos"| M["Prisma lokal: migrate deploy (K131)<br/>env = { ...process.env, DATABASE_URL: url tes }"]
  M --> D{"migrate diff --from-url url tes --exit-code (K132)<br/>env = { ...process.env, DATABASE_URL: url tes }"}
  D -->|"2 = drift"| X2["gagal: skema ≠ migrasi"]
  D -->|"0"| SF["setupFiles (test/db/support/db-env.ts)<br/>pengaman lagi → DATABASE_URL = url tes → test/support/env.ts (K127, K130)"]
  SF --> F["tiap *.db-spec.ts:<br/>resetDatabase (K133) → createDbTestApp (K134) → Supertest"]
  F --> APP["AppModule asli<br/>controller → use case → repository Prisma"]
  APP --> PG[("PostgreSQL<br/>koskita_test")]
  subgraph Jalur["Asal PostgreSQL"]
    A1["Jalur A: PostgreSQL Windows :5432"]
    A2["Jalur B: docker compose -p koskita-test :5433 (K136)"]
  end
  Jalur -.-> PG
```

### 19.4 Antarmuka (TS murni, tanpa import framework)

```ts
// apps/backend/test/db/support/test-db-url.ts
export type TestDbUrlCheck =
  | { ok: true; url: string; database: string; host: string; port: string }
  | {
      ok: false;
      reason: 'missing' | 'invalid' | 'not_test' | 'same_as_main' | 'unknown_param' | 'wrong_schema';
      message: string;
    };

/** Murni: tidak membaca env, tidak membuka koneksi. Port kosong dianggap '5432'. */
export function checkTestDatabaseUrl(testUrl: string | undefined, mainUrl: string | undefined): TestDbUrlCheck;

/** Lempar Error(message) kalau tidak ok; balas url tes kalau ok. Dipakai globalSetup dan db-env. */
export function requireTestDatabaseUrl(env: Record<string, string | undefined>): string;
```

Urutan cek: `missing` → `invalid` → `unknown_param` → `wrong_schema` → `not_test` → `same_as_main`. Pesan (dipakai juga di `docs/cara-menjalankan.md` oleh Indah, jadi teksnya dikunci di sini):

| `reason` | `message` |
|---|---|
| `missing` | `Isi DATABASE_URL_TEST, lihat docs/cara-menjalankan.md` |
| `invalid` | `DATABASE_URL_TEST bukan URL PostgreSQL yang valid` |
| `unknown_param` | `Parameter <nama> tidak diizinkan di DATABASE_URL_TEST` |
| `wrong_schema` | `DATABASE_URL_TEST harus memakai schema=public` |
| `not_test` | `Nama database di DATABASE_URL_TEST harus berakhiran _test (sekarang: <nama>)` |
| `same_as_main` | `DATABASE_URL_TEST menunjuk database yang sama dengan DATABASE_URL. Tes ini mengosongkan tabel, pakai database terpisah` |

Pesan **tidak boleh** memuat sandi dari URL (cukup nama database atau nama parameter).

```ts
// apps/backend/test/db/support/db-app.ts
export async function createDbTestApp(now?: Date): Promise<DbTestApp>; // AppModule asli, hanya CLOCK ditimpa
export async function resetDatabase(prisma: PrismaService): Promise<void>; // K133
export interface DbTestApp {
  app: INestApplication;
  http: ReturnType<typeof request>;
  clock: FixedClock;
  prisma: PrismaService; // dari app.get(PrismaService), untuk reset dan cek nilai kolom
  close(): Promise<void>;
}
```

### 19.5 Rincian berkas

| App | Berkas | Pemilik | Isi |
|---|---|---|---|
| backend | `test/db/jest.config.json` (baru) | Eko | `rootDir: "../.."`, `testMatch: ["<rootDir>/test/db/**/*.db-spec.ts"]`, `globalSetup`, `setupFiles: ["<rootDir>/test/db/support/db-env.ts"]`, transform `ts-jest`, `testTimeout: 30000`. |
| backend | `test/db/support/test-db-url.ts` + `.spec.ts` (baru) | Eko | K126, K128, 19.4; contoh uji 19.7. |
| backend | `test/db/support/global-setup.ts` (baru) | Eko | K127, K129, K131, K132. Satu helper `runPrisma(args, testUrl)` yang **selalu** memanggil `spawnSync(process.execPath, [prismaCli, ...args], { cwd: apps/backend, env: { ...process.env, DATABASE_URL: testUrl } })`; `migrate deploy` dan `migrate diff` hanya lewat helper ini. Pesan ramah kalau koneksi gagal (`P1001`: "PostgreSQL tidak bisa dihubungi di <host>:<port>") atau database belum ada (`P1003`: arahkan ke SQL di panduan). |
| backend | `test/db/support/db-env.ts`, `db-app.ts` (baru) | Eko | K127, K130, K133, K134. |
| backend | `test/db/*.db-spec.ts` (baru) | Eko, ditambah Gilang | Minimal: `health-auth`, `wallet` (termasuk K135), `split-bill`, `study`, `access`. Satu berkas per modul supaya reset per berkas tetap murah. |
| backend | `package.json` | Eko | Skrip `"test:db": "jest --config test/db/jest.config.json --runInBand"`; `testMatch` unit + `<rootDir>/test/db/**/*.spec.ts`. **Tanpa** dependensi baru. |
| backend | `src/**/data/prisma-*.ts` | Eko | Hanya kalau smoke test menemukan beda perilaku. Perilaku API tidak boleh berubah. |
| backend | `.env.example` | Indah | `DATABASE_URL_TEST="postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public"` + komentar dua jalur. |
| root | `package.json`, `scripts/db-test.mjs` (baru) | Indah | `test:db` → `npm --prefix apps/backend run test:db`. `db:test:up` / `db:test:down` → K136; cek `docker --version` dulu, kalau tidak ada tulis pesan ramah dan exit 1 tanpa stack trace. Saat `db:test:up` sukses, cetak baris `DATABASE_URL_TEST` untuk port 5433. |
| docs | `docs/cara-menjalankan.md` | Indah | PMT-10 (Jalur A, Jalur B, pesan 19.4, peringatan "mengosongkan koskita_test"). |
| database | `apps/backend/prisma/`, `docs/04-database.md` | Fitri | PMT-09. Tidak berubah kecuali drift. |
| contract, mobile | `contracts/openapi.yaml`, `apps/mobile/` | | **Tidak berubah.** |

### 19.6 Rencana per peran (urut)

**Langkah A: Citra (Desain), Dimas (Mobile)**
- [ ] Tidak ada pekerjaan. Tulis "tidak ada perubahan" di laporan.

**Langkah B: Fitri (Database)**
- [ ] PMT-09 di database tes: `migrate deploy` bersih, `migrate diff` kosong (bentuk K132), `migrate status` up to date; potongan keluaran ke `docs/04-database.md`.
- [ ] Konfirmasi daftar tabel yang **tidak** boleh di-truncate (K133: `_prisma_migrations`, `wallet_categories`). Kalau ada tabel acuan lain, tulis di laporan.
- [ ] Catat apakah `prisma migrate deploy` membuat database sendiri kalau `koskita_test` belum ada, atau perlu `CREATE DATABASE` manual (bahan Indah).

**Langkah C: Eko (Backend)**
- [ ] Tes dulu: `test-db-url.spec.ts` (19.7 no. 1–12), jalan di `npm --prefix apps/backend run test:unit` tanpa PostgreSQL.
- [ ] Berkas 19.5 bagian backend, lalu suite `*.db-spec.ts` sesuai produk 21.5 PMT-07 no. 1–7 dan K135.
- [ ] Kalau ada beda perilaku Prisma vs memori: perbaiki repository Prisma, tambah tes (memori juga kalau perlu), tulis di laporan.
- [ ] Bukti: `npm run test:backend` tetap hijau **tanpa** PostgreSQL (428 tes + unit tes pengaman), `typecheck` hijau, dan hasil `npm run test:db` (atau alasan jujur kalau tidak ada PostgreSQL di mesin).

**Langkah D: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Indah: skrip root, `.env.example`, PMT-10; jalankan salah satu jalur dan laporkan jalur, versi PostgreSQL, hasil, dan durasi.
- [ ] Gilang: `npm run test:db`; enam pesan pengaman benar-benar mencegah query (cek: tidak ada `migrate deploy` yang jalan); `npm run test:backend` hijau tanpa PostgreSQL.
- [ ] Gilang: **database `koskita` tidak tersentuh**. Dengan `apps/backend/.env` berisi `DATABASE_URL` ke `koskita`, catat isi `_prisma_migrations` di `koskita` sebelum dan sesudah `npm run test:db` (mis. `SELECT migration_name, finished_at FROM _prisma_migrations ORDER BY migration_name;`), plus jumlah baris `users`. Keduanya harus **sama persis**. Kalau `koskita` belum ada, cukup pastikan database itu tetap tidak ada sesudahnya.
- [ ] Hendra: K128 (huruf besar, parameter tambahan, `host=`, nama DB ber-`%`-encoding, port kosong vs 5432); tidak ada sandi asli di `.env.example`, compose, atau pesan error.
- [ ] Hendra: K131 dan titik rawan 19.8 no. 7: baca `test/db/support/global-setup.ts`, pastikan setiap pemanggilan Prisma CLI memakai `env` dengan `DATABASE_URL` = url tes yang lolos pengaman; ulangi cek `_prisma_migrations` di `koskita` sebelum/sesudah `test:db`.
- [ ] Joko: `git diff contracts/ apps/mobile/` kosong; `npm test` tidak memuat `*.db-spec.ts`; tidak ada `npx prisma` tanpa jaminan versi lokal di skrip baru.

### 19.7 Contoh uji bersama (`checkTestDatabaseUrl`)

`MAIN` = `postgresql://koskita:koskita@localhost:5432/koskita?schema=public`.

| # | `testUrl` | `mainUrl` | Hasil |
|---|---|---|---|
| 1 | `undefined` / `''` / `'   '` | `MAIN` | `missing` |
| 2 | `'bukan url'` | `MAIN` | `invalid` |
| 3 | `mysql://u:p@localhost:3306/koskita_test` | `MAIN` | `invalid` |
| 4 | `postgresql://koskita:koskita@localhost:5432/koskita?schema=public` | `MAIN` | `not_test` |
| 5 | `postgresql://koskita:koskita@localhost:5432/koskita_testing` | `MAIN` | `not_test` |
| 6 | `postgresql://koskita:koskita@localhost:5432/koskita_test?schema=public` | `MAIN` | `ok`, `database = 'koskita_test'`, `port = '5432'` |
| 7 | `postgresql://koskita:koskita@localhost:5432/KOSKITA_TEST` | `MAIN` | `ok` (cek akhiran tanpa peduli huruf besar) |
| 8 | sama dengan `testUrl` no. 6 | sama dengan `testUrl` no. 6 | `same_as_main` |
| 9 | `postgresql://koskita:x@LOCALHOST/koskita_test` | `postgresql://koskita:y@localhost:5432/koskita_test?connect_timeout=5` | `same_as_main` (host tanpa peduli huruf besar, port kosong = 5432, sandi dan parameter diabaikan) |
| 10 | `postgresql://koskita:koskita@localhost:5432/koskita_test?host=/tmp` | `MAIN` | `unknown_param` |
| 11 | `postgresql://koskita:koskita@localhost:5432/koskita_test?schema=lain` | `MAIN` | `wrong_schema` |
| 12 | `postgresql://koskita:koskita@localhost:5433/koskita_test?schema=public` | `undefined` | `ok` (jalur Docker, `DATABASE_URL` boleh kosong) |

Semua pesan tidak memuat teks `koskita:koskita` atau sandi lain.

### 19.8 Titik rawan untuk direview

1. **`wallet_categories` ikut dikosongkan** (K133): gejalanya semua transaksi Dompet di suite `db` gagal (kategori tidak ditemukan) padahal e2e memori hijau.
2. **Urutan env** (K130): kalau `test/support/env.ts` dimuat sebelum `DATABASE_URL` ditimpa, dan shell Lead PM punya `DATABASE_URL` ke `koskita`, suite bisa mengarah ke database utama. Pengaman di `setupFiles` harus jalan **sebelum** import apa pun yang memuat `@prisma/client`.
3. **`npx prisma`** (K131): skrip baru tidak boleh memakai `npx prisma` tanpa jaminan lokal. `scripts/prisma.mjs` yang lama juga memakai `npx prisma`; menggantinya ke `npx --no-install prisma` dicatat sebagai saran untuk Indah (paket 3), tidak wajib di iterasi ini.
4. **Hasil agregat `bigint`**: `prisma-wallet.repositories.ts` memakai `$queryRaw<{ total: bigint }>`. Kalau ada jalur yang lupa `Number(...)`, serialisasi JSON gagal ("Do not know how to serialize a BigInt", jadi `500`). Hanya ketahuan di DB asli, jadi K135 wajib mencakup ringkasan per kategori.
5. **Kolom `@db.Date`** (`transactions.date`, `bills.due_date`): Prisma mengembalikan tengah malam UTC. Pastikan string `YYYY-MM-DD` di respons tidak bergeser sehari (WIB = UTC+7), terutama tenggat tagihan.
6. **`FOR UPDATE` + `::uuid`** di `prisma-split-bill.repositories.ts`: hanya teruji di DB asli. Tagihan dengan porsi nol untuk pembayar (`zero_share_settled`) harus lolos tanpa error tipe.
7. **Prisma CLI di `globalSetup` tanpa env eksplisit** (K131): `schema.prisma` memakai `env("DATABASE_URL")`, dan Prisma CLI memuat `apps/backend/.env` (yang menunjuk `koskita`). `globalSetup` jalan **sebelum** `setupFiles` (K130), jadi kalau `migrate deploy`/`migrate diff` dipanggil tanpa `env: { ...process.env, DATABASE_URL: <url tes> }`, migrasi dan cek drift diam-diam berjalan ke database utama Lead PM. Reviewer cek: semua `spawnSync`/`execFileSync` ke Prisma di `test/db/` lewat `runPrisma`, dan tidak ada yang tanpa opsi `env`.
8. **Tes harian tetap mandiri** (K125): `npm test` tidak boleh butuh PostgreSQL. Cek dengan menjalankannya tanpa `DATABASE_URL_TEST`.

### 19.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Naik Prisma (D1) | K138; menunggu baseline ini hijau. |
| Testcontainers atau paket pengelola container lain | Dependensi baru dan wajib Docker; jalur utama Lead PM PostgreSQL Windows. |
| Mengubah `infra/docker-compose.yml` | Tidak perlu (K136), cukup env dan `-p`. |
| Menjalankan seluruh 428 e2e memori ke DB asli | Lambat dan bukan tujuan; smoke test cukup membuktikan setiap repository Prisma dipanggil di alur inti. |
| Seed data contoh, CI/GitHub Actions | Bukan bagian pematangan; semua lokal. |
| Paket 3 (QA-PMT-06, QA-PMT-07, nit Joko, W1/I-1, karakter terlarang) dan paket 4 (Expo Go) | Checklist pematangan produk 21.7. |

### 19.10 Asumsi iterasi

1. User `koskita` di PostgreSQL Windows punya izin `CREATEDB` (sudah tertulis di `docs/cara-menjalankan.md`), jadi `koskita_test` bisa dibuat dengan satu baris SQL kalau tidak otomatis.
2. Docker Compose yang dipakai mendukung `up --wait` (Compose v2). Kalau versi lama, Indah boleh menunggu healthcheck dengan loop `docker inspect`, hasilnya sama.
3. Berkas `*.db-spec.ts` dijalankan berurutan (`--runInBand`), jadi `TRUNCATE` di awal berkas tidak bertabrakan dengan berkas lain.
4. Target durasi < 2 menit tercapai karena bcrypt di tes memakai cost 4 (`test/support/env.ts`).

## 20. Pematangan 2026-12-27 #2 (lanjutan): Rapikan temuan rendah dan nit

> Acuan produk: `docs/01-produk.md` bagian 22 (PMT-11 s.d. PMT-16). **Fase pematangan: tidak ada fitur baru.** **Kontrak tetap 1.6.0, tidak diubah sama sekali** (`git diff contracts/` kosong). Tidak ada endpoint, skema, field, kode error, layar, teks layar, modul, atau migrasi baru.

**Tujuan:** menutup tiga bug rendah yang tesnya sudah tertulis sebagai `it.failing` (QA-PMT-06, QA-PMT-07, QA-PMT-08), menambah satu lapis pengaman tes db (H27-5), memasang lint backend, mempercepat `npm test` backend (W2), dan merapikan nit tanpa mengubah perilaku. Bagian ini juga menutup dua keputusan yang menggantung, yaitu **W1** dan **karakter terlarang (3c)**, supaya iterasi 3a bisa langsung jalan.

**Arsitektur singkat:** semua perubahan perilaku tetap di lapisan yang sama. Aturan "jatah login hanya habis kalau sandi salah" ada di use case `auth/domain`, dibantu satu fungsi murni baru di `login-attempts.ts` dan satu metode port baru `release`. Mobile cukup menyamakan `expireSession` dengan pola `refreshOnce`. Pengaman tes db tetap berupa fungsi murni di `test/db/support/test-db-url.ts` yang dites di proyek unit.

### 20.1 Kontrak

| Hal | Status |
|---|---|
| `info.version` | Tetap **1.6.0** |
| Path, skema, kode error | Tidak berubah |
| Perilaku `POST /v1/auth/login` | Tidak berubah di kontrak. PMT-11 membuat backend menepati aturan "hanya kredensial salah yang dihitung gagal" (produk 20.5), jadi kontrak tidak perlu disentuh. |
| Pola karakter terlarang | Tidak berubah di iterasi ini. Keputusan K154 baru diterapkan di iterasi 3a dengan kontrak **1.7.0**. |

### 20.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K139 | Kontrak **tidak diubah**, versi tetap 1.6.0 | Produk 22.4 no. 5: semua butir memperbaiki perilaku yang salah menurut kontrak, merapikan kode, atau merapikan tes. |
| K140 | **Aturan jatah login (pelengkap keputusan PMT-03):** jatah yang dipesan `hit` hanya tetap terpakai kalau hasil akhirnya `401 INVALID_CREDENTIALS`. Login sukses menghapus rekaman (seperti sekarang). **Error lain** sebelum vonis sandi diketahui (repository melempar, bcrypt melempar, database putus) **mengembalikan satu jatah** lewat `attempts.release(key, now, limit)`, lalu error aslinya dilempar ulang | Produk PMT-11. Tanpa ini, lima kali 500 berturut-turut mengunci pengguna yang sandinya benar (QA-PMT-06). Pemesanan di depan (`hit`) tetap dipakai, jadi batas atomik PMT-03 tidak melemah. |
| K141 | **Batas pengembalian = "vonis sandi".** `try/catch` di use case **hanya** membungkus fase vonis: `findByEmail`, `dummyHash`, `compare`, dan cek 72 byte. `INVALID_CREDENTIALS` dilempar **di luar** `try` itu. Setelah vonis benar: `attempts.delete(key)` lalu `issueTokens`. Kalau `issueTokens` gagal, tidak ada `release` karena rekaman sudah terhapus | Jawaban untuk catatan Joko no. 4 dan cek Hendra. Jatah hanya dikembalikan kalau penyerang **tidak mendapat jawaban apa pun soal sandinya**. Memancing 500 tidak memberi tebakan gratis: tiap tebakan yang sampai ke `compare` pasti dihitung, atau memang benar. |
| K142 | Kalau `release` sendiri gagal, kegagalannya **ditelan** dan error asli yang dilempar. Tidak ada log yang memuat email atau kunci | Klien tetap menerima respons yang sama seperti sebelum PMT-11 (500 tetap 500). Gagal mengembalikan jatah paling buruk sama dengan perilaku lama. Email tidak boleh masuk log. |
| K143 | **Bentuk port setelah dirapikan:** `LoginAttemptStore = { hit, release, delete }`. `get` dan `set` **dikeluarkan dari port** karena tidak dipakai use case mana pun (hanya tes store) | Produk PMT-16. Port domain hanya berisi yang dibutuhkan use case. `set` yang terbuka di port juga membuka jalur tulis yang tidak atomik, padahal semua penulisan harus lewat `hit`/`release`. |
| K144 | Fungsi domain baru `releaseAttempt(record, now, limit)` di `login-attempts.ts` (murni). `InMemoryLoginAttemptStore.release` memakainya dengan pola sinkron yang sama dengan `hit` (baca dan tulis tanpa `await` di antaranya) | Logika di domain, penyimpanan di data. Fungsi murni gampang dites tanpa Nest. |
| K145 | Alias `LoginLimit` dihapus. Semua fungsi di `login-attempts.ts` memakai `LoginAttemptLimit` dari `ports.ts` langsung | Produk PMT-16. Satu nama untuk satu konsep. |
| K146 | Di kelas `InMemoryLoginAttemptStore`, `get` **boleh tetap ada sebagai metode kelas** (bukan bagian port) untuk memeriksa isi di tes. `set` dihapus. Tes yang dulu mengisi rekaman lewat `set` diganti mengisi lewat `hit` berulang. Tes **diganti, bukan dihapus**, jadi jumlah tes tidak turun | Tes store tetap bisa membuktikan isi rekaman tanpa membuka jalur tulis di port. Menjaga syarat produk 22.10. |
| K147 | **PMT-12 (mobile):** `expireSession` jadi **satu kali jalan untuk semua pemanggil yang bersamaan**: field `expiring: Promise<void> \| null`, isi lama dipindah ke `doExpireSession()`, dan `finally` mengosongkan field. Sama persis dengan pola `refreshOnce` di berkas yang sama | Produk PMT-12. Pemanggil kedua menunggu promise yang sama, jadi `onSessionExpired` terpanggil tepat sekali. Karena field dikosongkan di `finally`, sesi berikutnya yang berakhir tetap memanggil callback lagi. Perilaku 429/5xx/jaringan (PMT-02b) tidak tersentuh. |
| K148 | **PMT-13 `redact`:** samarkan tiga bentuk, dari yang terpanjang dulu: URL tes utuh → `<DATABASE_URL_TEST>`, sandi mentah ter-encode (`new URL(url).password`) → `***`, sandi hasil decode → `***`. Bentuk kosong dilewati, bentuk yang sama tidak diproses dua kali | QA-PMT-08/H27-6. Prisma kadang mencetak URL apa adanya (ter-encode), kadang hasil decode. Urut terpanjang dulu supaya penggantian bentuk pendek tidak memotong bentuk panjang di tengah dan menyisakan potongan sandi. |
| K149 | **PMT-13 `resetDatabase`:** sebelum membaca `pg_tables` dan sebelum `TRUNCATE`, jalankan `SELECT current_database()` lalu cek dengan fungsi murni `checkResetTarget(actual, expected)` (20.4). `expected` = nama database hasil decode **apa adanya** dari `process.env.DATABASE_URL` (sudah ditimpa ke URL tes oleh `db-env.ts`, K130). Gagal = lempar `Error(message)`, **nol TRUNCATE** | H27-5. Yang dibandingkan adalah alamat yang dipakai Prisma dengan nama yang dilaporkan server sendiri, jadi pengaman ini menangkap kasus URL lolos tapi koneksi ternyata ke database lain. |
| K150 | **Kasus huruf besar (catatan Joko no. 3):** `actual` dan `expected` dibandingkan **persis, peka huruf besar**. Akhiran `_test` pada `actual` dicek **tanpa peduli huruf besar**, sama dengan K128. Jadi URL `.../KOSKITA_TEST` dengan `current_database()` = `KOSKITA_TEST` **lolos**; `current_database()` = `koskita_test` padahal URL `KOSKITA_TEST` **ditolak** (`mismatch`) | PostgreSQL memakai nama database di URL koneksi persis apa adanya (tidak dilipat ke huruf kecil), jadi keamanan nyata datang dari kesamaan persis. Aturan akhiran harus sama dengan K128 (contoh uji 19.7 no. 7 lolos). Kalau beda, `test:db` bisa lolos `globalSetup` lalu gagal di reset dengan pesan membingungkan. Usul Joko (akhiran peka huruf besar) **tidak** diambil karena alasan konsistensi ini; keamanannya tidak berkurang karena kesamaan persis sudah lebih ketat. |
| K151 | **PMT-14 lint backend:** ESLint **^9.39** (major yang sama dengan mobile), `@eslint/js`, dan paket `typescript-eslint` ^8 (bukan versi yang disebut di produk T50). Berkas `apps/backend/eslint.config.mjs` (flat config): `js.configs.recommended` + `tseslint.configs.recommended` (tanpa *type-checked*), `files: ['**/*.ts']`. `ignores`: `dist/`, `coverage/`, `node_modules/`, `src/contract/schema.d.ts` (berkas keluaran `gen:contract`), `**/*.mjs`. Satu penyesuaian aturan: `@typescript-eslint/no-unused-vars` dengan `argsIgnorePattern`, `varsIgnorePattern`, dan `caughtErrorsIgnorePattern` = `'^_'`. Skrip `"lint": "eslint ."` | Produk PMT-14. Set *recommended* tanpa *type-checked* cukup untuk kode mati, impor tak terpakai, dan `any`, tanpa butuh `parserOptions.project` (lebih cepat, tidak rewel di tes). Pola `_` dibutuhkan karena kode sengaja memakai `_hidden` (`auth.use-cases.ts`). Skrip `.mjs` sedikit dan memakai global Node; melint-nya butuh paket `globals` tambahan, jadi dilewati dulu. Tanpa aturan gaya, jadi tidak ada format ulang massal. |
| K152 | **PMT-15 worker Jest:** Jest 29 tidak punya `maxWorkers` per proyek, jadi `npm test` dipecah: `"test": "npm run test:unit && npm run test:e2e"`, `"test:unit": "jest --selectProjects unit --maxWorkers=50%"`, `"test:e2e": "jest --selectProjects e2e --runInBand"`. `test:cov` tetap `jest --coverage`. Eko boleh mengganti `--runInBand` dengan `--maxWorkers=2` **hanya** kalau terukur lebih cepat dan tiga kali jalan berturut-turut tanpa timeout; angka dan alasannya ditulis di laporan | Produk PMT-15 dan T51. E2e Supertest membuat app Nest per berkas dan paling sering rebutan CPU. `&&` membuat kode keluar bukan nol kalau unit gagal, dan e2e tidak dijalankan sia-sia. Skrip root `test:backend` tetap memanggil `npm --prefix apps/backend test`, jadi tidak perlu diubah. |
| K153 | **W1 diterima dan dicatat** (setuju dengan usulan Rina): lima query agregat Beranda/Dompet **tidak** dibungkus transaksi baca | Data milik satu pengguna dan jarang berubah di tengah satu permintaan. Di PostgreSQL *Read Committed*, tiap query melihat data yang sudah di-commit, jadi paling buruk dua kartu beda satu transaksi sampai tarik-muat-ulang berikutnya. `$transaction` dengan *Repeatable Read* menambah kerumitan dan risiko error serialisasi tanpa manfaat yang terasa. Ditinjau lagi kalau ada laporan angka tidak cocok antarkartu, atau saat data mulai dipakai bersama banyak orang. Tidak masuk 3a. |
| K154 | **Keputusan 3c (karakter terlarang), untuk iterasi 3a:** **tambahkan** U+061C, U+200B, U+2060, U+FEFF ke kelas karakter terlarang K46. Kelas baru (ditulis dengan escape ASCII, sama dengan gaya kontrak): `\u0000-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u2028\u2029\u202A-\u202E\u2060\u2066-\u2069\uFEFF`. Pola `pattern` lengkap untuk kontrak 1.7.0: `'^[^\u0000-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u2028\u2029\u202A-\u202E\u2060\u2066-\u2069\uFEFF]*$'`. U+200C (ZWNJ) dan U+200D (ZWJ) **tetap diizinkan**. `safeText` tetap mengganti dengan satu spasi (K47). Diterapkan di iterasi 3a sekaligus di empat `pattern` kontrak, `apps/backend/src/common/domain/text.ts`, dan `apps/mobile/src/domain/shared/text.ts`, dengan kontrak naik ke **1.7.0**. Data lama tidak dimigrasi. Menunggu konfirmasi Hendra di audit 3a | U+061C adalah tanda arah, sekelas U+200E/U+200F yang sudah dilarang. U+200B, U+2060, dan U+FEFF tidak terlihat dan bisa membuat dua nama grup atau judul tagihan tampak sama padahal beda (pemalsuan di pesan tagih). ZWJ dibutuhkan emoji gabungan dan ZWNJ dibutuhkan beberapa aksara, jadi melarangnya merusak teks sah. Pengetatan validasi = perubahan perilaku request, jadi naik minor dan tidak dikerjakan di iterasi "kontrak tetap" ini. Data lama tetap aman tampil karena `safeText` versi baru ikut membersihkannya. |

### 20.3 Alur login setelah PMT-11

```mermaid
flowchart TD
  L["POST /v1/auth/login"] --> H{"attempts.hit(key, now, limit)<br/>atomik: cek kunci + pesan 1 jatah"}
  H -->|"false"| T["429 TOO_MANY_REQUESTS<br/>(sandi tidak dicek)"]
  H -->|"true"| V["fase vonis (K141)<br/>findByEmail → compare → cek 72 byte"]
  V -->|"melempar error<br/>(DB putus, dsb.)"| R["attempts.release(key, now, limit)<br/>gagal release = ditelan (K142)"]
  R --> E["lempar error asli<br/>(500 tetap 500)"]
  V -->|"sandi salah / email tidak ada"| I["401 INVALID_CREDENTIALS<br/>jatah tetap terpakai"]
  V -->|"sandi benar"| D["attempts.delete(key)"]
  D --> K["issueTokens → 200"]
```

### 20.4 Antarmuka (TS murni, tanpa import framework)

```ts
// apps/backend/src/auth/domain/ports.ts (perubahan)
export interface LoginAttemptStore {
  /** Atomik: cek kunci dan pesan satu percobaan sebagai gagal. Balas false bila terkunci. */
  hit(key: string, now: Date, limit: LoginAttemptLimit): Promise<boolean>;
  /** Atomik: kembalikan satu jatah yang dipesan `hit` (K140). Tidak ada rekaman = tidak terjadi apa-apa. */
  release(key: string, now: Date, limit: LoginAttemptLimit): Promise<void>;
  /** Hapus rekaman setelah login sukses. */
  delete(key: string): Promise<void>;
}
// get/set dihapus dari port (K143).

// apps/backend/src/auth/domain/login-attempts.ts (perubahan)
// Alias LoginLimit dihapus (K145); isLocked, recordFailure, reserveAttempt, loginAttemptKey tetap.
/**
 * Rekaman sesudah satu jatah dikembalikan:
 * - null → null
 * - jendela sudah lewat (now >= firstFailureAt + windowMs) → null (rekaman basi)
 * - failures <= 1 → null (store menghapus kunci)
 * - selain itu → { firstFailureAt sama, failures - 1 }
 */
export function releaseAttempt(
  record: LoginAttemptRecord | null,
  now: Date,
  limit: LoginAttemptLimit,
): LoginAttemptRecord | null;
```

Kerangka use case (pengganti kerangka 18.4):

```ts
async login(input) {
  const key = loginAttemptKey(input.email);
  const now = this.clock.now();
  const limit = { maxFailures: this.settings.loginMaxFailures, windowMs: this.settings.loginWindowMs };
  if (!(await this.attempts.hit(key, now, limit))) throw tooManyRequests();

  let found; // tipe sama dengan hasil users.findByEmail
  let ok: boolean;
  try {
    found = await this.users.findByEmail(key);
    this.dummyHash ??= this.hasher.hash('akun-tidak-ada');
    const matches = await this.hasher.compare(input.password, found?.passwordHash ?? (await this.dummyHash));
    ok = matches && new TextEncoder().encode(input.password).length <= MAX_PASSWORD_BYTES;
  } catch (error) {
    // Vonis sandi belum diketahui: jatah dikembalikan (K140, K141).
    this.dummyHash = undefined; // K155: jangan simpan promise yang mungkin ditolak
    await this.attempts.release(key, now, limit).catch(() => undefined); // K142
    throw error;
  }
  if (!found || !ok) throw new AppError(401, 'INVALID_CREDENTIALS', 'Email atau kata sandi salah');
  await this.attempts.delete(key);
  // ... issueTokens seperti sekarang ...
}
```

**K155 · `dummyHash` yang gagal:** kalau promise `dummyHash` ditolak, promise itu tetap tersimpan di `this.dummyHash` dan semua login berikutnya ke email yang tidak terdaftar ikut gagal. **Keputusan: di `catch` fase vonis, kosongkan cache-nya** (`this.dummyHash = undefined`) sebelum `release`, tanpa syarat. Promise yang sehat cukup dibuat ulang sekali di login berikutnya (biaya satu bcrypt, hanya setelah error). Contoh uji 20.7 B no. 8.

```ts
// apps/mobile/src/data/api/client.ts (perubahan, K147)
private expiring: Promise<void> | null = null;

private expireSession(): Promise<void> {
  if (!this.expiring) {
    this.expiring = this.doExpireSession().finally(() => {
      this.expiring = null;
    });
  }
  return this.expiring;
}

/** Isi lama `expireSession`: callback hanya kalau memang masih ada sesi. */
private async doExpireSession(): Promise<void> { /* tidak berubah */ }
```

```ts
// apps/backend/test/db/support/test-db-url.ts (tambahan)
/** Nama database hasil decode, apa adanya (tanpa huruf kecil). null kalau URL tidak valid atau tanpa nama. */
export function databaseNameOf(url: string | undefined): string | null;

export type ResetTargetCheck =
  | { ok: true }
  | { ok: false; reason: 'no_expected' | 'not_test' | 'mismatch'; message: string };

/** Murni. Urutan cek: no_expected → not_test → mismatch (K149, K150). */
export function checkResetTarget(actual: string, expected: string | null): ResetTargetCheck;

// apps/backend/test/db/support/db-app.ts (perubahan)
export async function resetDatabase(
  prisma: PrismaService,
  expected: string | null = databaseNameOf(process.env.DATABASE_URL),
): Promise<void>; // SELECT current_database() → checkResetTarget → baru pg_tables + TRUNCATE
```

Pesan (dikunci di sini, tanpa sandi, tanpa URL):

| `reason` | `message` |
|---|---|
| `no_expected` | `resetDatabase dibatalkan: nama database tes tidak terbaca dari DATABASE_URL` |
| `not_test` | `resetDatabase dibatalkan: database <actual> tidak berakhiran _test` |
| `mismatch` | `resetDatabase dibatalkan: terhubung ke <actual>, padahal URL tes menunjuk <expected>` |

`redact` (K148) tetap fungsi internal `global-setup.ts`. Kalau Eko ingin mengujinya langsung, boleh dipindah ke `test-db-url.ts` dan diekspor, tetap murni.

### 20.5 Rincian berkas

| App | Area | Berkas | Pemilik | Perubahan |
|---|---|---|---|---|
| backend | domain | `src/auth/domain/ports.ts` | Eko | Port `LoginAttemptStore` = `hit`, `release`, `delete` (K143). |
| backend | domain | `src/auth/domain/login-attempts.ts` | Eko | Hapus alias `LoginLimit` (K145), tambah `releaseAttempt` (K144). |
| backend | domain | `src/auth/domain/auth.use-cases.ts` | Eko | Kerangka 20.4 (K140 s.d. K142). |
| backend | data | `src/auth/data/in-memory-login-attempt.store.ts` | Eko | `release` sinkron memakai `releaseAttempt`. `set` dihapus, `get` tetap sebagai metode kelas (K146). |
| backend | tes | tes auth dan `qa-pmt-login-attempts.spec.ts` | Eko, Gilang | `it.failing` QA-PMT-06 → `it`. Contoh uji 20.7 A dan B. Tes store diganti sesuai K146. |
| backend | tes | `src/auth/domain/auth.use-cases.spec.ts:151` dan `:155` | Eko | Dua baris ini memakai `attempts.set(...)` untuk membuat akun terkunci (5 gagal). Setelah `set` dihapus (K146), ganti dengan lima kali `attempts.hit('a@b.id', clock.now(), limit)`. `attempts.get` di baris 171–192 tetap boleh (metode kelas). Tes tidak dihapus. |
| backend | tes | `src/auth/data/in-memory-login-attempt.store.spec.ts` | Eko | Tes yang memakai `set` diganti mengisi lewat `hit`, ditambah tes `release` (20.7 A lewat store). |
| backend | tes db | `test/db/support/test-db-url.ts` + `.spec.ts` | Eko | `databaseNameOf`, `checkResetTarget`, contoh uji 20.7 C. |
| backend | tes db | `test/db/support/global-setup.ts`, `qa-db-guard.spec.ts` | Eko | `redact` K148. `it.failing` QA-PMT-08 → `it`. Contoh uji 20.7 D. |
| backend | tes db | `test/db/support/db-app.ts` | Eko | `resetDatabase` K149. |
| backend | alat | `eslint.config.mjs` (baru), `package.json`, `package-lock.json` | Eko | K151, K152. Tanpa skrip `postinstall` baru. |
| backend | presentation | `src/study/presentation/study.dto.ts` (kalau baris kosong ganda masih ada) | Eko | Nit PMT-16, tanpa ubah perilaku. |
| mobile | data | `src/data/api/client.ts` | Dimas | K147. |
| mobile | tes | `test/qa-refresh-pmt.test.ts` | Dimas | `it.failing` QA-PMT-07 → `it`, plus tes "berakhir → masuk lagi → berakhir lagi = 2 kali". |
| mobile | presentation, domain | `wallet-screen.tsx`, `task-form-screen.tsx`, `study-screen`, `budget-reuse.test.ts`, `reuseOffer` di `wallet.ts` | Dimas | Nit PMT-16. `WeekRow` cuma dirapikan (catatan Joko no. 1, bukan bug), tampilan tidak boleh berubah. `reuseOffer`: kalau disederhanakan, tes yang menguji `current` bukan null diganti atau dihapus dan ditulis di laporan (catatan Joko no. 2). |
| root, docs | devops | `package.json` root, `docs/cara-menjalankan.md` | Indah | Baris `npm --prefix apps/backend run lint` di tabel perintah (atau skrip lint gabungan kalau sudah ada). `test:backend` dicek tetap jalan. |
| contract, prisma | | `contracts/openapi.yaml`, `apps/backend/prisma/` | | **Tidak berubah.** |

### 20.6 Rencana per peran (urut, mengikuti produk 22.7)

**Langkah A: Citra (Desain), Fitri (Database)**
- [ ] Citra: konfirmasi ikon LJK di K3, tulis "tidak ada perubahan desain".
- [ ] Fitri: tulis "tidak ada perubahan skema". Bantu cek K150: nama database di URL koneksi PostgreSQL peka huruf besar dan `current_database()` mengembalikan nama persis.

**Langkah B: Eko (Backend)**
- [ ] PMT-15 dulu: catat waktu `npm --prefix apps/backend test` sebelum, terapkan K152, catat waktu sesudah (tiga kali jalan).
- [ ] PMT-14: K151, lalu `npm --prefix apps/backend run lint` sampai kode keluar 0. Perbaikan yang mengubah perilaku tidak dilakukan; matikan aturan di baris itu dengan alasan, catat di laporan. Jalankan `npm --prefix apps/backend audit`, bandingkan dengan audit 27 Des (4 high D1).
- [ ] PMT-11 dengan TDD: `it.failing` → `it` (merah), tes 20.7 A dan B (merah), lalu K140 s.d. K146 (hijau).
- [ ] PMT-13: tes 20.7 C dan D (merah), lalu K148, K149 (hijau). `test:db` tetap 31 tes.
- [ ] PMT-16 bagian backend.
- [ ] Bukti: `npm --prefix apps/backend test` (jumlah suite/tes tidak turun dari 41/478), `typecheck`, `lint`, `git diff contracts/ apps/backend/prisma/` kosong.

**Langkah C: Dimas (Mobile)**
- [ ] PMT-12: `it.failing` → `it`, tes callback 2 kali, lalu K147.
- [ ] PMT-16 bagian mobile.
- [ ] Bukti: tes mobile (358 + baru, dikurangi tes `reuseOffer` yang memang diganti dan dicatat), typecheck, lint hijau. Tidak perlu `gen:api`.

**Langkah D: Gilang (QA), Hendra (Keamanan), Indah (DevOps), Joko (Review)**
- [ ] Gilang: tidak ada lagi `it.failing` untuk QA-PMT-06/07/08. Kasus tepi produk 22.6 (500 bersamaan dengan sandi salah, tiga 401 paralel, `KOSKITA_TEST` sesuai K150). `npm test` backend tiga kali, catat waktunya.
- [ ] Hendra: titik rawan 20.8 no. 1 dan 2 (tidak ada jalan pintas lewat 500), H27-5/H27-6 tertutup, `npm audit` dan tidak ada `postinstall` dari paket lint. Konfirmasi atau tolak K154 untuk iterasi 3a.
- [ ] Indah: baris lint di `docs/cara-menjalankan.md`, `test:backend` tetap jalan, coba lagi PostgreSQL/Docker untuk `npm run test:db`.
- [ ] Joko: `git diff contracts/ apps/backend/prisma/` kosong; port `LoginAttemptStore` sesuai 20.4; tidak ada teks layar baru.

### 20.7 Contoh uji bersama

`L` = `{ maxFailures: 5, windowMs: 900_000 }`, `T0` = `2026-12-27T03:00:00.000Z`.

**A. `releaseAttempt` (unit, murni)**

| # | `record` | `now` | Hasil |
|---|---|---|---|
| 1 | `null` | `T0` | `null` |
| 2 | `{ T0, 1 }` | `T0 + 1 detik` | `null` |
| 3 | `{ T0, 3 }` | `T0 + 1 menit` | `{ T0, 2 }` |
| 4 | `{ T0, 5 }` (terkunci) | `T0 + 1 menit` | `{ T0, 4 }` (tidak terkunci lagi, karena percobaan itu bukan gagal sungguhan) |
| 5 | `{ T0, 3 }` | `T0 + 15 menit` (jendela lewat) | `null` |

**B. Use case / e2e login (memori)**

| # | Skenario | Hasil |
|---|---|---|
| 1 | 5 kali login dengan `findByEmail` melempar error, lalu login sandi benar | lima kali `500`, lalu `200` (QA-PMT-06) |
| 2 | 4 kali sandi salah, 1 kali `500`, 1 kali sandi salah, lalu sandi benar | `401` ×4, `500`, `401`, lalu `429` (5 gagal sungguhan) |
| 3 | `hasher.compare` melempar error | `500`, rekaman kembali seperti sebelum percobaan |
| 4 | Sandi benar, `issueTokens` melempar error | `500`, rekaman sudah terhapus (tidak ada `release`, K141) |
| 5 | `release` melempar error saat `findByEmail` melempar | Klien tetap menerima error asli `500`, bukan error `release` (K142) |
| 6 | Paralel: 1 permintaan `500` + 5 permintaan sandi salah di akun yang hitungannya 0 | Sesudahnya hitungan **≤ 5**, dan tidak ada percobaan yang lolos melewati batas (ralat PMT-22, lihat 21.2 K160: urutan `hit`/`release` paralel tidak tetap, jadi hitungan tepat 5 tidak dijamin) |
| 7 | Semua contoh uji PMT-03 (produk 20.5) | Tetap lolos |
| 8 | `hasher.hash` (pembuat `dummyHash`) ditolak sekali, lalu pulih; login email tak terdaftar dua kali | Pertama `500` dan jatah dikembalikan; kedua `401 INVALID_CREDENTIALS` (cache dibuat ulang, K155) |

**C. `checkResetTarget` dan `resetDatabase` (unit)**

| # | `actual` | `expected` | Hasil |
|---|---|---|---|
| 1 | `koskita_test` | `koskita_test` | `ok` |
| 2 | `koskita` | `koskita_test` | `not_test` |
| 3 | `koskita` | `koskita` | `not_test` |
| 4 | `lain_test` | `koskita_test` | `mismatch` |
| 5 | `KOSKITA_TEST` | `KOSKITA_TEST` | `ok` (K150) |
| 6 | `koskita_test` | `KOSKITA_TEST` | `mismatch` (K150) |
| 7 | `koskita_test` | `null` | `no_expected` |
| 8 | `resetDatabase` dengan Prisma tiruan, `current_database()` = `koskita` | `koskita_test` | lempar error, `$executeRawUnsafe` **tidak** dipanggil, `pg_tables` **tidak** dibaca |
| 9 | `resetDatabase` dengan Prisma tiruan, `current_database()` = `koskita_test` | `koskita_test` | `TRUNCATE` dipanggil satu kali |

`databaseNameOf`: `postgresql://u:p@h:5432/koskita%5Ftest?schema=public` → `koskita_test`; `postgresql://u:p@h/KOSKITA_TEST` → `KOSKITA_TEST`; `bukan url` → `null`; `postgresql://u:p@h:5432/` → `null`.

**D. `redact` (unit)** dengan URL tes `postgresql://koskita:S%40ndi%23Rahasia@localhost:5432/koskita_test`

| # | Keluaran Prisma memuat | Hasil tidak boleh memuat |
|---|---|---|
| 1 | URL utuh | URL utuh, `S%40ndi%23Rahasia`, `S@ndi#Rahasia` |
| 2 | `S%40ndi%23Rahasia` saja | `S%40ndi%23Rahasia` (QA-PMT-08) |
| 3 | `S@ndi#Rahasia` saja | `S@ndi#Rahasia` |
| 4 | URL tes tanpa sandi (`postgresql://koskita@localhost/koskita_test`) | tidak error, teks lain utuh |

### 20.8 Titik rawan untuk direview

1. **Jalan pintas lewat 500** (K141): reviewer cek bahwa `INVALID_CREDENTIALS` dilempar **di luar** `try` fase vonis. Kalau `throw` itu ada di dalam `try`, `catch` akan mengembalikan jatah untuk setiap sandi salah dan batas per email hilang total.
2. **Vonis bocor lewat 500** (diterima): kalau sandi benar lalu `issueTokens` gagal, klien menerima `500`, bukan `401`. Secara teori ini membedakan sandi benar dan salah, tapi penyerang harus bisa membuat database gagal tepat setelah `compare`, dan itu di luar kendalinya di backend lokal satu pengguna. Dicatat dan diterima, tidak diubah.
3. **`release` yang tidak atomik**: implementasi store tidak boleh `await` di antara baca dan tulis (sama dengan `hit`). Kalau suatu saat penyimpanan pindah ke Redis/PostgreSQL, `release` wajib atomik juga (misalnya `DECR` atau `UPDATE ... SET failures = failures - 1`).
4. **`dummyHash` gagal yang tersimpan** (K155): reviewer cek `this.dummyHash = undefined` ada di `catch` fase vonis, dan contoh uji 20.7 B no. 8 lolos.
4a. **`release` dengan `now` lama** (diterima): `release` memakai `now` yang sama dengan `hit` di awal permintaan. Kalau di tengah permintaan yang error itu jendela lama berakhir dan permintaan lain sempat membuka jendela baru, `releaseAttempt` melihat rekaman jendela baru yang masih terbuka menurut `now` lama, lalu mengurangi satu hitungan jendela baru itu. Dampaknya paling banyak satu percobaan ekstra, hanya saat ada error server tepat di batas 15 menit. Dicatat dan diterima; tidak perlu `firstFailureAt` dicocokkan.
5. **`expireSession` macet** (K147): kalau `finally` lupa mengosongkan `expiring`, sesi berikutnya yang berakhir tidak pernah membawa pengguna ke layar Masuk. Tes "2 kali" di PMT-12 menangkap ini.
6. **Lint mengubah perilaku**: `--fix` tidak dipakai untuk aturan selain impor/variabel tak terpakai. Reviewer bandingkan `git diff` `src/` dengan daftar di laporan Eko.
7. **`npm test` dipecah** (K152): pastikan kode keluar bukan nol kalau salah satu bagian gagal, dan jumlah tes total (unit + e2e) sama dengan sebelumnya.

### 20.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Menerapkan K154 (karakter terlarang) | Mengubah validasi kontrak (1.7.0). Masuk iterasi 3a bersama urusan teks layar. |
| Transaksi baca untuk W1 | K153: diterima dan dicatat. |
| Paket 3a (QA-PRB-01/02, `slice(0, 7)`, H1/I-1, toast 6 detik, label Hari ini/Kemarin, batas tanggal transaksi, D2 Ringkasan, nit layar lama) | Produk 22.3 pilihan B. Keputusan K93 untuk QA-PRB-01 diambil saat 3a dikerjakan. |
| Lint aturan *type-checked* dan lint berkas `.mjs` | K151: butuh konfigurasi `project` dan paket `globals`; bisa ditambah nanti tanpa mengubah kode. |
| Penyimpanan hitungan gagal di luar memori (Redis/PostgreSQL) | Backend lokal satu proses; port sudah siap kalau nanti dibutuhkan. |
| D1 upgrade Prisma, kemungkinan *flaky* `joinedAt` di suite db | Produk 22.5 dan 22.9. |
| Paket 4 (Expo Go) | Checklist produk 22.8. |

### 20.10 Asumsi iterasi

1. `findByEmail` dan `compare` adalah satu-satunya titik yang bisa melempar error di fase vonis. Kalau ada pemanggilan lain yang ditambahkan ke fase itu, ikut masuk `try` yang sama.
2. Store di memori tetap satu-satunya implementasi `LoginAttemptStore` (`auth.module.ts`), jadi menghapus `get`/`set` dari port hanya menyentuh satu kelas dan tesnya.
3. Jest 29 tetap dipakai (`^29.7.0`). Kalau nanti naik ke versi yang mendukung pengaturan worker per proyek, K152 boleh dikembalikan ke satu perintah `jest`.
4. ESLint 9 masih menerima flat config dengan paket `typescript-eslint` ^8. Versi pastinya dikunci di `package-lock.json` oleh Eko.

## 21. Pematangan 2026-12-27 #3: Sesi dan teks aman

> Acuan produk: `docs/01-produk.md` bagian 23 (PMT-17 s.d. PMT-22). **Fase pematangan: tidak ada fitur baru.** Tidak ada endpoint, skema, field, status, kode error, layar, teks layar, modul, atau migrasi baru. Kontrak naik ke **1.7.0** hanya untuk menerapkan K154.

**Tujuan:** menutup bug sedang QA-PMT12-02 (401 basi menghapus sesi baru) dan QA-PMT12-01 (error penyimpanan menutupi `UNAUTHENTICATED`) di klien API mobile, mencegah `dummyHash` jadi *unhandled rejection* di backend (H27-9), menerapkan K154 di tiga lapis, dan merapikan filter tes, D3, serta satu ralat contoh uji.

**Arsitektur singkat:** semua perubahan tetap di lapisan yang sudah ada. Aturan "hapus sesi hanya kalau sesi yang tersimpan masih sesi yang dipakai request" hidup di `apps/mobile/src/data/api/` (klien HTTP), dibantu satu fungsi murni baru. Domain mobile tidak berubah. Di backend, pembuatan `dummyHash` dipindah ke satu metode privat di use case `auth/domain`, tetap tanpa import framework. K154 cukup mengganti satu kelas karakter di kontrak dan dua `text.ts`.

### 21.1 Kontrak 1.6.0 → 1.7.0

| Hal | Status |
|---|---|
| `info.version` | **1.7.0** |
| Empat `pattern` (`RegisterRequest.name`, `UpdateProfileRequest.name`, `CreateGroupRequest.name`, `CreateBillRequest.title`) | Diganti ke pola K154: `'^[^\u0000-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u2028\u2029\u202A-\u202E\u2060\u2066-\u2069\uFEFF]*$'`. Keempatnya identik. |
| `info.description` | Teks saja: daftar karakter di aturan umum "Teks satu baris" ditambah empat karakter baru dan penegasan ZWJ/ZWNJ tetap boleh, plus entri riwayat versi 1.7.0. Bukan perubahan bentuk. |
| Path, skema, field, `required`, status, kode error, pesan `details` | **Tidak berubah.** Pesan tetap "Tidak boleh berisi baris baru atau karakter tersembunyi". |
| Kompatibilitas | Bentuk request dan respons sama. Request yang dulu lolos dan berisi salah satu dari empat karakter itu sekarang `400 VALIDATION_FAILED`; mobile dan backend diubah di iterasi yang sama, jadi tidak ada klien yang tertinggal. Respons tetap tanpa `pattern`, jadi data lama tetap lolos tes kontrak. |

Sudah dicek dengan `js-yaml` + `RegExp(..., 'u')`: YAML terbaca, empat pattern sama, `Wifi\u200BDes`, `\uFEFFNadia`, `a\u2060b`, `a\u061Cb` ditolak; `Kos \u{1F468}\u200D\u{1F469}\u200D\u{1F467} Melati` (ZWJ) dan kata Persia dengan ZWNJ diterima.

### 21.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K156 | **K154 diterapkan sekarang**, bukan di iterasi 3a. Kontrak 1.7.0 hanya menyentuh `version`, empat `pattern`, dan teks `info.description` (21.1) | Produk 23.4 no. 2. Isinya murni validasi, bukan tata letak layar, jadi lebih cocok bareng urusan keamanan. Teks aturan umum harus ikut diperbarui supaya kontrak tidak bertentangan dengan dirinya sendiri. |
| K157 | **PMT-17: sesi hanya dihapus kalau sesi yang tersimpan masih sesi yang dipakai request.** `send` mengembalikan token akses yang benar-benar dikirim. Jalur 401 (bukan `TOKEN_EXPIRED`) dan jalur 401 setelah request diulang memanggil `expireSession({ accessToken: sent })`. Jalur refresh `expired` memanggil `expireSession({ refreshToken: sent })` dengan refresh token yang dikirim ke `/v1/auth/refresh`. Request yang dikirim tanpa token memanggil `expireSession(null)` = tidak melakukan apa-apa | 401 untuk token lama tidak membuktikan token baru tidak sah (produk T52). Pembanding dibuat dari data yang memang dikirim, bukan dibaca ulang setelah balasan datang. |
| K158 | **Pemeriksaan dua tahap.** (1) Di `expireSession`, **sebelum** ikut atau memulai penghapusan bersama: baca token tersimpan, bandingkan dengan `isSameSession` (21.4). Beda atau kosong = pulang tanpa menghapus dan tanpa callback. (2) Penghapusan bersama (`doExpireSession`) tetap satu kali jalan untuk semua pemanggil (K147) dan tetap memanggil callback hanya kalau masih ada sesi | Tahap (1) membuat 401 basi tidak pernah memulai penghapusan, jadi 401 basi dan 401 baru yang datang bersamaan tidak saling ganggu: hanya 401 baru yang menghapus, callback tetap tepat 1 kali (kasus tepi Gilang). Pola PMT-12 tidak berubah karena semua 401 dari sesi yang sama lolos tahap (1) lalu bergabung ke satu penghapusan. |
| K159 | **PMT-18: `expireSession` tidak pernah melempar.** Seluruh isi `doExpireSession` (`get`, `clear`, `onSessionExpired`) dibungkus `try/catch` yang menelan error **tanpa mencetak apa pun** (token tidak boleh masuk log). Kalau `tokens.get()` gagal di tahap (1), anggap "tidak bisa memastikan sesi" → **tidak dihapus**. Error yang dilempar ke pemanggil selalu error API aslinya (`UNAUTHENTICATED`, atau `SESSION_EXPIRED` dari jalur refresh) | Pesan "Sesi berakhir" yang benar lebih penting daripada pesan penyimpanan. Perilaku yang sudah dites tetap: `clear()` gagal = callback tidak terpanggil dan sesi masih ada, 401 berikutnya masih bisa menghapus (tes Gilang no. 1); listener melempar = flag tetap dikosongkan (tes no. 3). Tidak menghapus saat penyimpanan tidak terbaca lebih aman daripada menghapus sesi yang mungkin baru. |
| K160 | **Ralat contoh uji 20.7 B no. 6 (PMT-22):** hasilnya "hitungan akhir **≤ 5** dan tidak ada percobaan yang lolos melewati batas", bukan "tepat 5" | Catatan Gilang. Kalau permintaan `500` memesan jatah lebih dulu, empat sandi salah ikut masuk, yang kelima kena `429`, lalu `release` mengembalikan satu jatah → hitungan 4. Yang dijamin PMT-03 adalah batasnya, bukan angka tepatnya. Baris 20.7 B no. 6 sudah diralat di tempat. |
| K161 | **PMT-19: `dummyHash` dibuat lewat satu metode privat `dummyHashOnce()`** di `auth.use-cases.ts`. Saat promise dibuat, langsung dipasang penangkap: `p.catch(() => { if (this.dummyHash === p) this.dummyHash = undefined; })`, baru disimpan. Login memakai `await` hanya bila email tidak terdaftar, sama seperti sekarang | Sekarang, untuk email **terdaftar**, promise dibuat tapi tidak pernah di-`await` (`found.passwordHash ?? ...` berhenti di kiri). Kalau promise itu ditolak, Node 15+ mematikan proses (produk T54). Penangkap yang dipasang saat dibuat menutup semua jalur. Syarat `this.dummyHash === p` mencegah penangkap lama mengosongkan promise baru yang sehat. |
| K162 | K155 **tetap**: `this.dummyHash = undefined` di `catch` fase vonis tidak dihapus | Dua pengaman searah: penangkap K161 menangani promise yang ditolak tanpa ditunggu, `catch` fase vonis menangani yang ditunggu. Contoh uji 20.7 B no. 8 tetap lolos. |
| K163 | Fungsi pembanding `isSameSession` ditaruh di `apps/mobile/src/data/api/session-match.ts`, bukan `domain/` | Isinya aturan teknis klien HTTP (bentuk token yang disimpan), bukan aturan bisnis. Produk 23.6 meminta domain mobile tidak berubah. Tetap fungsi murni, jadi bisa dites tanpa `fetch`. |
| K164 | PMT-21 dan D3 tidak mengubah arsitektur. Skrip root dan `docs/cara-menjalankan.md` milik Indah; `audit fix` tanpa `--force` milik Eko, dibatalkan kalau butuh naik versi besar | Produk PMT-21, PMT-22. Arsitektur hanya mencatat batasnya. |

### 21.3 Alur 401 setelah PMT-17 dan PMT-18

```mermaid
flowchart TD
  S["send(): kirim request<br/>ingat sentAccess (token yang dikirim, atau null)"] --> R{"status 401?"}
  R -->|"bukan"| OK["lanjut seperti biasa"]
  R -->|"401, kode bukan TOKEN_EXPIRED"| E1["expireSession({ accessToken: sentAccess })"]
  R -->|"401 TOKEN_EXPIRED"| F["refreshOnce()<br/>kirim refresh token r yang tersimpan"]
  F -->|"ok"| RE["kirim ulang, ingat sentAccess baru"]
  RE -->|"401"| E2["expireSession({ accessToken: sentAccess baru })"]
  F -->|"expired"| E3["expireSession({ refreshToken: r })<br/>lalu lempar SESSION_EXPIRED"]
  F -->|"transient (429/5xx/jaringan)"| T["lempar error, sesi tetap (PMT-02b)"]
  E1 --> C{"tahap (1) K158:<br/>token tersimpan sama dengan yang dikirim?"}
  E2 --> C
  E3 --> C
  C -->|"beda / kosong / gagal dibaca"| N["tidak menghapus, tidak ada callback"]
  C -->|"sama"| D["doExpireSession bersama (K147)<br/>try: get → clear → callback bila ada sesi<br/>catch: telan, tanpa log (K159)"]
  N --> X["lempar error API asli<br/>(UNAUTHENTICATED / SESSION_EXPIRED)"]
  D --> X
```

### 21.4 Antarmuka (TS murni, tanpa import framework)

```ts
// apps/mobile/src/data/api/session-match.ts (baru)
import type { StoredTokens } from './token-storage';

/** Token yang benar-benar dikirim satu request. null = request dikirim tanpa sesi. */
export type SentWith = { accessToken: string } | { refreshToken: string } | null;

/**
 * Murni. true hanya kalau `current` ada dan token sejenis sama persis dengan `sent`.
 * - current null → false
 * - sent null → false
 * - { accessToken } → current.accessToken === sent.accessToken
 * - { refreshToken } → current.refreshToken === sent.refreshToken
 */
export function isSameSession(current: StoredTokens | null, sent: SentWith): boolean;
```

```ts
// apps/mobile/src/data/api/client.ts (perubahan, kerangka)
type Sent = { res: Response; sentAccess: string | null };

private async send(method, path, options, auth): Promise<Sent>;
// auth = false → sentAccess selalu null. Token dibaca sekali dan dipakai untuk header dan sentAccess.

async request<T>(method, path, options = {}): Promise<T> {
  const auth = options.auth ?? true;
  let { res, sentAccess } = await this.send(method, path, options, auth);
  if (auth && res.status === 401) {
    const error = await toAppError(res);
    if (error.code !== 'TOKEN_EXPIRED') {
      await this.expireSession(sentAccess ? { accessToken: sentAccess } : null);
      throw error;
    }
    await this.refreshOnce();
    ({ res, sentAccess } = await this.send(method, path, options, auth));
    if (res.status === 401) {
      const retryError = await toAppError(res);
      await this.expireSession(sentAccess ? { accessToken: sentAccess } : null);
      throw retryError;
    }
  }
  // ... sama seperti sekarang ...
}

private async doRefresh(): Promise<void> {
  const current = await this.options.tokens.get();
  const outcome = await this.attemptRefresh(current); // attemptRefresh tidak lagi membaca token sendiri
  if (outcome === 'ok') return;
  if (outcome === 'expired') {
    await this.expireSession(current ? { refreshToken: current.refreshToken } : null);
    throw new AppError(401, 'SESSION_EXPIRED', 'Sesi berakhir, silakan masuk lagi');
  }
  throw outcome.error;
}

/** Tidak pernah melempar (K159). */
private async expireSession(sent: SentWith): Promise<void> {
  try {
    if (!isSameSession(await this.options.tokens.get(), sent)) return; // K158 tahap (1)
  } catch {
    return; // penyimpanan tidak terbaca: jangan hapus apa pun
  }
  if (!this.expiring) {
    this.expiring = this.doExpireSession().finally(() => {
      this.expiring = null;
    });
  }
  return this.expiring;
}

private async doExpireSession(): Promise<void> {
  try {
    const hadSession = (await this.options.tokens.get()) !== null;
    await this.options.tokens.clear();
    if (hadSession) this.options.onSessionExpired();
  } catch {
    // K159: telan tanpa log; error API asli tetap dilempar pemanggil.
  }
}
```

`RefreshOutcome` dan `classifyRefreshFailure` tidak berubah. `attemptRefresh(current: StoredTokens | null)`: `current` null tetap berarti `'expired'` (sesi sudah dihapus request lain), dan karena `sent` ikut null, `expireSession` tidak memanggil callback lagi, sama dengan perilaku sekarang.

```ts
// apps/backend/src/auth/domain/auth.use-cases.ts (perubahan, K161)
private dummyHash?: Promise<string>;

/** Hash tiruan untuk email tak terdaftar. Promise yang ditolak tidak pernah jadi unhandled rejection. */
private dummyHashOnce(): Promise<string> {
  if (!this.dummyHash) {
    const p = this.hasher.hash('akun-tidak-ada');
    p.catch(() => {
      if (this.dummyHash === p) this.dummyHash = undefined;
    });
    this.dummyHash = p;
  }
  return this.dummyHash;
}

// di fase vonis login (pengganti dua baris lama):
found = await this.users.findByEmail(key);
const pending = this.dummyHashOnce();
const matches = await this.hasher.compare(input.password, found?.passwordHash ?? (await pending));
// catch fase vonis tetap: this.dummyHash = undefined (K162), release, throw.
```

### 21.5 Rincian berkas

| App | Area | Berkas | Pemilik | Perubahan |
|---|---|---|---|---|
| contract | | `contracts/openapi.yaml` | Bagus | **Sudah dikerjakan:** 1.7.0, empat `pattern` K154, teks aturan umum, riwayat versi (21.1). |
| backend | domain | `src/common/domain/text.ts` + spec | Eko | Kelas karakter K154 (sama persis dengan kontrak). Contoh uji 21.6 A. |
| backend | domain | `src/auth/domain/auth.use-cases.ts` + spec | Eko | K161, K162. Contoh uji 21.6 C. |
| backend | tes | tes kontrak (pattern) dan e2e daftar/profil/grup/tagihan | Eko | Tes kontrak: keempat `pattern` = pola K154. E2e: satu field per endpoint dengan U+200B → `400 VALIDATION_FAILED`. |
| backend | tes | `login-release.spec.ts` | Eko | Nit Joko no. 6 (PMT-22), jumlah tes tetap. |
| backend | alat | `package-lock.json`, `src/contract/schema.d.ts` | Eko | D3 `audit fix` tanpa `--force` (K164). `gen:contract` ulang dari kontrak 1.7.0. |
| mobile | data | `src/data/api/session-match.ts` (baru) + tes | Dimas | K163, contoh uji 21.6 B. |
| mobile | data | `src/data/api/client.ts` | Dimas | K157, K158, K159 sesuai kerangka 21.4. |
| mobile | data | `src/data/api/schema.ts` | Dimas | `gen:api` ulang dari kontrak 1.7.0 (bentuk tipe tidak berubah). |
| mobile | domain | `src/domain/shared/text.ts` + tes | Dimas | Kelas karakter K154. Contoh uji 21.6 A. Ini satu-satunya perubahan di domain mobile (konstanta, bukan logika baru). |
| mobile | tes | `test/qa-expire-session-pmt12.test.ts` | Dimas | Dua `it.failing` (QA-PMT12-01/02) → `it`. Tambah contoh uji 21.6 D. |
| root, docs | devops | `package.json` root, `docs/cara-menjalankan.md` | Indah | PMT-21. |
| prisma | | `apps/backend/prisma/` | | **Tidak berubah.** |

### 21.6 Contoh uji bersama

**A. Tambahan daftar contoh 13.7 (dipakai backend dan mobile, `hasControlChars` / `safeText`)**

| Masukan | `hasControlChars` | `safeText` |
|---|---|---|
| `Wifi\u200BDesember` | true | `Wifi Desember` |
| `\uFEFFNadia` (bentuk BOM di awal) | true | `Nadia` |
| `Kos\u2060Melati` | true | `Kos Melati` |
| `Kos\u061CX` | true | `Kos X` |
| `Kos \u{1F468}\u200D\u{1F469}\u200D\u{1F467} Melati` (emoji keluarga dengan ZWJ U+200D) | false | sama persis |
| `\u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u0645` (kata Persia dengan ZWNJ U+200C) | false | sama persis |

Plus tes backend yang membandingkan kelas karakter `text.ts` dengan keempat `pattern` kontrak (baca YAML). Mobile cukup memakai contoh di atas.

**B. `isSameSession` (unit, murni)**

| # | `current` | `sent` | Hasil |
|---|---|---|---|
| 1 | `null` | `{ accessToken: 'akses-1' }` | false |
| 2 | `{ akses-1, r1 }` | `null` | false |
| 3 | `{ akses-1, r1 }` | `{ accessToken: 'akses-1' }` | true |
| 4 | `{ akses-2, r2 }` | `{ accessToken: 'akses-1' }` | false |
| 5 | `{ akses-2, r2 }` | `{ refreshToken: 'r1' }` | false |
| 6 | `{ akses-1, r1 }` | `{ refreshToken: 'r1' }` | true |

**C. `dummyHash` (use case, memori)**

| # | Skenario | Hasil |
|---|---|---|
| 1 | `hasher.hash` menolak, login email **terdaftar** sandi benar, pendengar `process.on('unhandledRejection')` dipasang sementara | `200`, pendengar **tidak** terpanggil (tunggu satu putaran `setImmediate` sebelum cek) |
| 2 | Lanjutan no. 1, `hasher.hash` pulih, login email tak terdaftar | `401 INVALID_CREDENTIALS`, `hash` dipanggil lagi (cache dibuat ulang) |
| 3 | Contoh uji 20.7 B no. 8 | Tetap lolos |
| 4 | `hasher.hash` sehat, dua login email tak terdaftar | `hash` hanya dipanggil 1 kali (cache tetap dipakai) |

**D. Klien API (mobile, `fetch` tiruan)**

| # | Skenario | Hasil |
|---|---|---|
| 1 | QA-PMT12-02 (tes Gilang, `it.failing` → `it`) | Sesi `akses-2` tetap, callback total 1 |
| 2 | Refresh `r1` dibalas 401 (`expired`) setelah pengguna masuk lagi dengan `{ akses-2, r2 }` | Sesi `r2` tetap, tidak ada callback dari refresh basi itu, request asal ditolak `SESSION_EXPIRED` |
| 3 | 401 dari sesi yang sama (`akses-1` tersimpan dan terkirim) | Sesi terhapus, callback 1 |
| 4 | 401 basi `akses-1` dan 401 baru `akses-2` bersamaan, tersimpan `akses-2` | Sesi terhapus (oleh 401 baru), callback tepat 1 |
| 5 | 401 basi datang setelah pengguna keluar manual (tersimpan `null`) | Tidak ada callback, request ditolak `UNAUTHENTICATED` |
| 6 | QA-PMT12-01 (`clear()` gagal sekali, dua 401) | Keduanya `AppError` kode `UNAUTHENTICATED` |
| 7 | `tokens.get()` melempar saat tahap (1) | Request ditolak `UNAUTHENTICATED`, `clear` tidak dipanggil, callback 0 |
| 8 | Semua tes PMT-12, PMT-02b, dan tes Gilang no. 1, 3, 5 | Tetap lolos |

### 21.7 Rencana per peran (urut, mengikuti produk 23.7)

**Langkah A: Bagus (sudah), Citra, Fitri**
- [x] Bagus: kontrak 1.7.0 (21.1), keputusan K156–K164, ralat 20.7 B no. 6.
- [ ] Citra: konfirmasi pesan validasi yang sudah ada dipakai untuk empat karakter baru, tidak ada layar baru.
- [ ] Fitri: tulis "tidak ada perubahan skema".

**Langkah B: Dimas (Mobile) dan Eko (Backend), boleh paralel, TDD**
- [ ] Dimas: dua `it.failing` → `it` (merah), tes 21.6 B dan D (merah), lalu K157–K159, K163 (hijau). Lalu `text.ts` K154 + 21.6 A, lalu `gen:api`. Bukti: tes (≥ 368), typecheck, lint.
- [ ] Eko: tes 21.6 C (merah), K161 (hijau). Lalu `text.ts` K154 + 21.6 A, tes kontrak dan e2e U+200B. Lalu nit `login-release.spec.ts`, D3 paling akhir. Bukti: `npm --prefix apps/backend test` (≥ 42 suite / 517 tes), `lint`, `typecheck`, `audit` sebelum/sesudah.

**Langkah C: Gilang, Hendra, Indah, Joko**
- [ ] Gilang: tidak ada `it.failing` QA-PMT12-01/02; kasus tepi produk 23.6; `git diff apps/backend/prisma/` kosong; `git diff contracts/` hanya `version`, empat `pattern`, dan teks `info.description` (21.1).
- [ ] Hendra: konfirmasi K154; cek titik rawan 21.8 no. 1–3; H27-9 tertutup; hasil `audit` D3.
- [ ] Indah: PMT-21, coba lagi PostgreSQL/Docker untuk `npm run test:db`.
- [ ] Joko: kerangka 21.4 diikuti; tidak ada teks layar baru; logika domain mobile tidak tersentuh.

### 21.8 Titik rawan untuk direview

1. **Token lama tetap ditolak.** PMT-17 hanya mencegah penghapusan sesi baru. Request lama tetap gagal dengan error aslinya; tidak ada pengiriman ulang otomatis dengan token baru untuk 401 selain `TOKEN_EXPIRED`. Reviewer cek tidak ada *retry* baru di jalur 401 biasa.
2. **Token yang dibandingkan harus token yang dikirim.** `sentAccess` diambil dari variabel yang sama dengan header `Authorization` di `send`, bukan dari `tokens.get()` kedua setelah balasan datang. Kalau dibaca ulang, pembandingnya selalu sama dan bug kembali.
3. **Tidak ada token di log.** `catch` di `expireSession`/`doExpireSession` kosong; tidak ada `console.*` yang memuat token atau error penyimpanan.
4. **Penangkap `dummyHash` lama** (K161): tanpa syarat `this.dummyHash === p`, penangkap promise lama yang ditolak belakangan bisa mengosongkan promise baru yang sehat. Akibatnya cuma satu bcrypt ekstra, tapi syaratnya tetap wajib.
5. **Celah sempit yang diterima:** kalau pengguna masuk lagi tepat di antara tahap (1) dan `clear()` di `doExpireSession` (selisih beberapa milidetik), sesi baru bisa ikut terhapus. Butuh login selesai dalam waktu sesingkat itu setelah 401, jadi praktis tidak terjadi di HP. Dicatat dan diterima.
6. **Pola tiga lapis identik** (13.8 no. 2): kontrak, backend `text.ts`, mobile `text.ts`. Regex tanpa flag `g` untuk `.test()`.

### 21.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Paket 3a (Beranda/Dompet ikut tanggal server) dan nit layar lama | Produk 23.3 pilihan B; iterasi berikutnya, kontrak tidak perlu berubah lagi. |
| Migrasi data lama yang berisi empat karakter baru | K154: tidak dimigrasi, `safeText` membersihkan saat tampil. |
| Memindah aturan sesi ke `domain/` mobile | K163: aturan teknis klien HTTP. |
| D1 upgrade Prisma, sisa D3 yang butuh naik versi besar | Produk 23.9 no. 3. |
| Paket 4 (Expo Go) | Checklist produk 23.8. |

### 21.10 Asumsi iterasi

1. `TokenStorage.get()` mengembalikan `StoredTokens` yang bisa dibandingkan per string; tidak ada token kosong `''` yang dipakai sebagai "tidak ada sesi".
2. `toAppError` tidak pernah melempar (sudah punya `try/catch` sendiri), jadi error API asli selalu tersedia sebelum `expireSession`.
3. Hasher bcrypt backend mengembalikan `Promise` biasa, jadi `.catch` yang dipasang saat dibuat cukup menandainya sudah ditangani.

---

## 22. Pematangan 2026-12-28 #4: Sesi tuntas dan Beranda/Dompet ikut tanggal server

> Acuan produk: `docs/01-produk.md` bagian 24 (PMT-23 s.d. PMT-29). **Fase pematangan: tidak ada fitur baru.** Tidak ada endpoint, skema, field, status, kode error, layar, teks layar, modul, atau migrasi baru. **Kontrak tetap 1.7.0, tidak disentuh sama sekali.** `apps/backend/` dan `apps/backend/prisma/` tidak berubah.

**Tujuan:** menutup bug sedang QA-PMT17-01 (refresh lama yang berhasil menimpa sesi yang sudah berganti), menutup QA-PRB-01 dan QA-PRB-02, membuat semua "hari ini" dan "bulan ini" di Beranda/Dompet ikut tanggal server, membatasi param bulan D3, dan merapikan nit layar lama yang terlihat di HP.

**Arsitektur singkat:** semua perubahan ada di `apps/mobile/`, di lapisan yang sudah ada. Aturan sesi tetap di `data/api/` (K163). Aturan tanggal dan bulan berupa fungsi murni di `domain/shared/wib.ts` dan `domain/wallet/wallet.ts`. Layar hanya memanggil fungsi itu dengan tanggal dari `useServerMonth()` (cache `queryKeys.home` yang dipakai bersama Beranda) dan jam HP sebagai cadangan.

### 22.1 Kontrak: tetap 1.7.0

| Hal | Status |
|---|---|
| `contracts/openapi.yaml` | **Tidak berubah.** `git diff contracts/` harus kosong. |
| Endpoint yang dipakai | Sudah ada semua: `POST /v1/auth/refresh` (PMT-23), `GET /v1/home/today` (`HomeSummary.date`, PMT-24 s.d. PMT-27). |
| `DueShare.dueStatus` | Kontrak sudah menyatakan "tidak pernah `none`" (`openapi.yaml:1457`), tapi skemanya tetap `$ref: DueStatus` empat nilai. Penyempitan tipe dilakukan di mobile (K175), kontrak tidak perlu diubah. |
| `schema.d.ts` mobile | Tidak perlu `gen:api` ulang. |

### 22.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K165 | **PMT-23: hasil refresh disimpan hanya kalau sesi tersimpan masih sesi yang di-refresh.** Di `attemptRefresh`, setelah `POST /v1/auth/refresh` dibalas `2xx` dan badan dibaca, baca ulang `tokens.get()` lalu cek `isSameSession(stored, { refreshToken: current.refreshToken })` (fungsi K163 yang sudah ada). Sama: `save` lalu `'ok'` seperti sekarang. Beda, kosong, atau `get()` melempar: **jangan `save`**, kembalikan hasil baru `'superseded'` | Produk T55: baca ulang sebelum menulis, tulis hanya kalau masih milik sesi aktif. Pembanding memakai refresh token yang benar-benar dikirim (`current`), sama dengan prinsip K157. Gagal baca = tidak bisa memastikan = jangan tulis (gagal aman, sejalan K159). |
| K166 | **`'superseded'` ditolak dengan `SESSION_EXPIRED`** (`AppError(401, 'SESSION_EXPIRED', 'Sesi berakhir, silakan masuk lagi')`, pesan yang sama dengan jalur `expired`). **Tidak** memanggil `expireSession`, **tidak** memanggil `onSessionExpired`, sesi tersimpan tidak disentuh, dan request asal **tidak** dikirim ulang | Konsisten dengan contoh uji 21.6 D no. 2: refresh basi dari sesi lama selalu berakhir `SESSION_EXPIRED` apa pun balasan servernya, jadi layar cukup mengenal satu kode. Request asal milik sesi yang sudah tidak ada, jadi tidak boleh diulang dengan token siapa pun. Semua 401 yang menunggu `refreshOnce` yang sama ikut menerima error ini, jadi tidak ada request terkirim dengan `akses-A2` (contoh uji produk no. 3). |
| K167 | **Token yatim hasil refresh basi tidak dicabut** (opsi `POST /v1/auth/logout` dari produk tidak dipilih) | Butuh request tambahan dengan token yang baru dibuang, tepat saat sinyal buruk, dan kalau gagal tidak ada yang bisa dilakukan. Token itu tidak pernah tersimpan di HP, jadi tidak bisa dipakai dari aplikasi; di server ia kedaluwarsa sendiri sesuai umur refresh token. Dicatat sebagai info untuk Hendra. |
| K168 | **PMT-24 (revisi K93): helper 422 tidak lagi memakai `qc.fetchQuery`.** `monthNotEditableToast` memanggil `home.getToday()` langsung. Berhasil: `qc.setQueryData(queryKeys.home, summary)` lalu pakai `summary.date`. Gagal: pakai `qc.getQueryData<HomeSummary>(queryKeys.home)?.date` (hasil muat ulang `onError` yang sudah selesai). Tetap tidak pernah menolak dan tetap tanpa `PUT` ulang | `fetchQuery` dengan `retry: false` menulis status error ke query `home`, dan Beranda membaca `isError` sebelum data, jadi satu GET gagal membuat Beranda jadi ErrorPanel (QA-PRB-01a). Memanggil use case langsung tidak pernah menulis error ke cache. Cadangan dari cache memakai tanggal yang baru dimuat `onError` (TanStack menunggu promise `onError` sebelum `mutate` menolak), jadi toast tetap "Bulan sudah berganti" (QA-PRB-01b). Kalau cache juga belum segar, hasilnya toast jam HP, sama dengan perilaku lama. `setQueryData` saat sukses menjaga perilaku lama: layar di belakang toast sudah bulan server. |
| K169 | **PMT-25: tanggal server sah = tanggal kalender nyata.** Fungsi murni baru `isValidIsoDate(value: unknown): value is string` di `domain/shared/wib.ts`: pola `^[0-9]{4}-(0[1-9]\|1[0-2])-(0[1-9]\|[12][0-9]\|3[01])$` lalu cek bolak-balik `Date.UTC` (hari tidak melewati akhir bulan, termasuk kabisat). `serverMonthOf` memakai fungsi ini. `home-screen.tsx` mengganti kedua `data.date.slice(0, 7)` (baris 94 dan 101) dengan `resolveCurrentMonth(data.date, container.wallet.currentMonth())` | Satu pintu validasi untuk semua pemakai tanggal server (bulan, hari ini, batas form). Fungsi tanggal sudah ada di `wib.ts`, jadi tidak perlu berkas baru. Beranda dan Dompet sekarang membentuk bulan lewat jalur yang sama. |
| K170 | **PMT-26: satu fungsi "hari ini".** Fungsi murni baru `resolveToday(serverDate, deviceToday): string` di `domain/wallet/wallet.ts` = `serverDate` kalau `isValidIsoDate`, selain itu `deviceToday`. Dipakai `wallet-screen.tsx` (label Hari ini/Kemarin) dan `transaction-form-screen.tsx` (`maxDate`, label tanggal, nilai awal tanggal transaksi baru). Keduanya mengambil `serverDate` dari `useServerMonth()` | Pola K85/K91: tanggal server kalau ada dan sah, jam HP kalau belum ada atau gagal, tanpa ErrorPanel. `useServerMonth` memakai key yang sama dengan Beranda, jadi biasanya data sudah ada di cache tanpa request baru. |
| K171 | **Nilai awal tanggal di form transaksi baru ikut menyesuaikan.** Karena `defaultValues` dibaca sekali, `TransactionFormBody` menambah satu efek: bila **bukan** mode ubah, field `date` belum disentuh (`!getFieldState('date').isDirty`), dan nilainya beda dengan `today` terbaru, `setValue('date', today)`. Mode ubah tidak pernah diubah | Kalau form dibuka sebelum tanggal server datang dan jam HP lebih cepat (contoh uji produk no. 2), nilai awal bisa melewati `maxDate`. Efek ini menyamakan tanpa menimpa pilihan pengguna. Server tetap memvalidasi `DATE_IN_FUTURE`. |
| K172 | **PMT-26: Ringkasan (D4) ikut bulan server.** `summary-screen.tsx` memakai `useServerMonth()` + `resolveCurrentMonth` seperti Dompet. Bulan awal dihitung fungsi murni baru `summaryStartMonth(param, currentMonth)` di `domain/wallet/wallet.ts` (param tunggal yang sah dan `<= currentMonth`, selain itu `currentMonth`; aturan yang sama dengan baris 22 sekarang). Perilaku "ikut pindah bulan hanya kalau masih di bulan berjalan" (K92) memakai pola efek `lastCurrent` yang sama dengan `wallet-screen.tsx:43-48`; boleh diekstrak jadi hook `useFollowCurrentMonth` di `presentation/wallet/` dan dipakai keduanya | Dompet dan Ringkasan harus menunjuk bulan yang sama. Aturan bulan awal di domain membuat contoh uji produk no. 3 bisa dites tanpa render layar. `budget-screen.tsx` tidak berubah (produk PMT-26). |
| K173 | **PMT-27 (revisi K86): param bulan D3 dibatasi bulan berjalan ±1.** `budgetMonthFromParam(param, serverDate, deviceMonth)` tetap satu fungsi: `current = resolveCurrentMonth(serverDate, deviceMonth)`; param tunggal yang lolos `isValidMonth` **dan** berada di `shiftMonth(current, -1)` s.d. `shiftMonth(current, 1)` dipakai; selain itu `current`. Tanpa toast | Produk PMT-27. Nama dan tanda tangan fungsi tidak berubah, jadi pemanggilan di `budget-screen.tsx` tetap. K86 "param sah selalu menang, server yang menolak" diganti untuk bulan di luar ±1; di dalam ±1 tetap server yang memutuskan (422). |
| K174 | **PMT-27: durasi toast.** Berkas TS murni baru `apps/mobile/src/shared/ui/toast-duration.ts`: `TOAST_DEFAULT_MS = 3000`, `TOAST_LONG_MS = 6000`, `toastDurationMs(options?: { durationMs?: number }): number`. `ToastContextValue.show` jadi `show(message: string, options?: { durationMs?: number })`; `ToastProvider` memakai `toastDurationMs(options)`. Dua pemanggil toast 422 (`budget-screen.tsx:108`, `budget-reuse-prompt.tsx:94`) mengirim `{ durationMs: TOAST_LONG_MS }`. Pemanggil lain tidak berubah | Berkas terpisah tanpa import React Native supaya bisa dites di Jest node. Parameter opsional menjaga semua pemanggil lama tetap 3 detik. Angka 6 detik dikonfirmasi Citra. |
| K175 | **PMT-28: penyempitan `DueShare.dueStatus` di batas data.** `domain/home/home.ts`: `export type ActiveDueStatus = Exclude<DueStatus, 'none'>`, `DueShare.dueStatus: ActiveDueStatus`, plus penjaga murni `isActiveDueStatus(s: DueStatus): s is ActiveDueStatus`. `data/home/http-home-repository.ts` `toHome` memetakan `dueShares` lewat penjaga itu dan **membuang** baris berstatus `none` | Skema hasil `openapi-typescript` tetap empat nilai, jadi `...dto` tidak lagi lolos typecheck; batas data adalah tempat menyesuaikan bentuk API ke entitas. Kontrak menjamin `none` tidak pernah datang di sini, jadi membuangnya tidak mengubah perilaku dan lebih aman daripada `as`. `due.tsx` yang juga dipakai `Bill` tetap menerima `DueStatus` penuh. |
| K176 | **PMT-28: pesan undangan lewat fungsi murni.** Baru: `buildInviteMessage(groupName: string, code: string): string` di `domain/split-bill/invite-message.ts`. `g = safeText(groupName)`; `g` tidak kosong: ``Gabung grup ${g} di KosKita pakai kode ${code}`` (teks sama persis dengan sekarang); `g` kosong: ``Gabung grup di KosKita pakai kode ${code}``. `InviteCodeCard` (`shared/ui/misc.tsx:128`) memanggilnya | Pola K48 (`remind-bill.ts`): teks bebas lewat `safeText` di domain, bisa dites tanpa render. Cabang nama kosong hanya membuang satu kata kosong, bukan teks baru. |
| K177 | **PMT-28: fokus ulang Judul (P5).** Di `create-bill-screen.tsx` `submit()`, kalau `next.title` ada, panggil `titleRef.current?.focus()` langsung. Efek di baris 184-186 tetap untuk error judul dari server | Efek sekarang hanya jalan saat **teks** error berubah, jadi menekan Simpan kedua kali dengan error yang sama tidak memindahkan fokus. Memanggil dari `submit` membuat setiap percobaan gagal memindahkan fokus. |
| K178 | **Diterima sampai pasca-pematangan, tanpa perubahan:** QA-03 (aturan panjang judul di kontrak), urutan validasi `dueDate` di backend, `slice` berlebih di backend (`apps/backend/src/split-bill/domain/split-bill.use-cases.ts:292`, `apps/backend/src/home/domain/home.use-cases.ts:45-46`), H28-1, H28-2 (K162 tetap berlaku) | Produk 24.4 no. 4 dan 5. Semuanya hanya bisa dipicu lewat API langsung atau tanpa efek perilaku, dan menyentuh kontrak/backend yang sengaja dibekukan iterasi ini. |

### 22.3 Alur refresh setelah PMT-23

```mermaid
flowchart TD
  A["401 TOKEN_EXPIRED"] --> R["refreshOnce() lalu doRefresh()<br/>current = tokens.get()"]
  R -->|"current null"| X1["'expired': expireSession(null) = tidak apa-apa<br/>lempar SESSION_EXPIRED"]
  R --> P["POST /v1/auth/refresh { refreshToken: current.refreshToken }"]
  P -->|"400/401"| X2["'expired': expireSession({ refreshToken }) (K157/K158)<br/>lempar SESSION_EXPIRED"]
  P -->|"429/5xx/jaringan"| X3["'transient': lempar error, sesi tetap (PMT-02b)"]
  P -->|"2xx, badan dibaca"| C{"K165: baca ulang tokens.get()<br/>isSameSession(stored, { refreshToken: current.refreshToken })?"}
  C -->|"sama"| S["save(token baru), 'ok'<br/>request asal dikirim ulang sekali"]
  C -->|"beda / kosong / get() melempar"| D["'superseded': token baru dibuang<br/>tanpa save, tanpa expireSession, tanpa callback (K166)"]
  D --> X4["semua penunggu refreshOnce menerima SESSION_EXPIRED<br/>tidak ada pengiriman ulang"]
```

### 22.4 Antarmuka (TS murni kecuali disebut lain)

```ts
// apps/mobile/src/data/api/refresh-outcome.ts (perubahan)
/** Hasil satu percobaan refresh. `superseded` = server setuju, tapi sesi di HP sudah berganti (K165). */
export type RefreshOutcome = 'ok' | 'expired' | 'superseded' | { kind: 'transient'; error: AppError };
```

```ts
// apps/mobile/src/data/api/client.ts (perubahan, kerangka)
private async doRefresh(): Promise<void> {
  const current = await this.options.tokens.get();
  const outcome = await this.attemptRefresh(current);
  if (outcome === 'ok') return;
  if (outcome === 'superseded') {
    // K166: sesi sudah berganti selama refresh; jangan sentuh sesi yang ada.
    throw new AppError(401, 'SESSION_EXPIRED', 'Sesi berakhir, silakan masuk lagi');
  }
  if (outcome === 'expired') {
    await this.expireSession(current ? { refreshToken: current.refreshToken } : null);
    throw new AppError(401, 'SESSION_EXPIRED', 'Sesi berakhir, silakan masuk lagi');
  }
  throw outcome.error;
}

private async attemptRefresh(current: StoredTokens | null): Promise<RefreshOutcome> {
  if (!current) return 'expired';
  const body: Schemas['RefreshRequest'] = { refreshToken: current.refreshToken };
  const { res } = await this.send('POST', '/v1/auth/refresh', { body }, false);
  if (!res.ok) { /* sama seperti sekarang */ }
  const tokens = (await res.json()) as Schemas['AuthTokens'];
  let stillSame = false;
  try {
    stillSame = isSameSession(await this.options.tokens.get(), { refreshToken: current.refreshToken });
  } catch {
    stillSame = false; // K165: penyimpanan tak terbaca = jangan tulis. Tanpa log.
  }
  if (!stillSame) return 'superseded';
  await this.options.tokens.save({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken });
  return 'ok';
}
```

`request()`, `send()`, `expireSession()`, `doExpireSession()`, dan `isSameSession` **tidak berubah**. `refreshOnce` tetap satu refresh bersama.

```ts
// apps/mobile/src/presentation/wallet/budget-save.ts (perubahan, K168)
export async function monthNotEditableToast(
  qc: QueryClient,
  home: Pick<HomeUseCases, 'getToday'>,
  attemptedMonth: string,
): Promise<string> {
  let serverDate: string | undefined;
  try {
    const summary = await home.getToday();
    qc.setQueryData(queryKeys.home, summary);
    serverDate = summary.date;
  } catch {
    serverDate = qc.getQueryData<HomeSummary>(queryKeys.home)?.date;
  }
  return monthNotEditableReason(attemptedMonth, serverMonthOf(serverDate)) === 'month-changed'
    ? MONTH_CHANGED_TOAST
    : DEVICE_CLOCK_TOAST;
}
```

```ts
// apps/mobile/src/domain/shared/wib.ts (tambahan, K169)
/** true hanya untuk `YYYY-MM-DD` yang merupakan tanggal kalender nyata (termasuk 29 Feb kabisat). */
export function isValidIsoDate(value: unknown): value is string;
```

```ts
// apps/mobile/src/domain/wallet/wallet.ts (perubahan dan tambahan)
/** K169: `null` kecuali `serverDate` lolos `isValidIsoDate`. */
export function serverMonthOf(serverDate: string | null | undefined): string | null;

/** K170: hari ini dari server bila sah, selain itu hari ini menurut HP. */
export function resolveToday(serverDate: string | null | undefined, deviceToday: string): string;

/** K172: bulan awal Ringkasan D4. Param tunggal sah dan <= currentMonth, selain itu currentMonth. */
export function summaryStartMonth(param: string | string[] | undefined, currentMonth: string): string;

/** K173: param tunggal sah dalam bulan berjalan ±1, selain itu bulan berjalan (server, lalu HP). */
export function budgetMonthFromParam(
  param: string | string[] | undefined,
  serverDate: string | null | undefined,
  deviceMonth: string,
): string;
```

```ts
// apps/mobile/src/shared/ui/toast-duration.ts (baru, K174)
export const TOAST_DEFAULT_MS = 3000;
export const TOAST_LONG_MS = 6000;
/** Tanpa opsi, atau durationMs tidak > 0: TOAST_DEFAULT_MS. */
export function toastDurationMs(options?: { durationMs?: number }): number;
```

```ts
// apps/mobile/src/domain/home/home.ts (perubahan, K175)
export type ActiveDueStatus = Exclude<DueStatus, 'none'>;
export function isActiveDueStatus(s: DueStatus): s is ActiveDueStatus;
// DueShare.dueStatus: ActiveDueStatus

// apps/mobile/src/data/home/http-home-repository.ts
export const toHome = (dto: Schemas['HomeSummary']): HomeSummary => ({
  ...dto,
  budget: dto.budget ? toBudget(dto.budget) : null,
  dueShares: dto.dueShares.flatMap((s) => (isActiveDueStatus(s.dueStatus) ? [{ ...s, dueStatus: s.dueStatus }] : [])),
});
```

```ts
// apps/mobile/src/domain/split-bill/invite-message.ts (baru, K176)
export function buildInviteMessage(groupName: string, code: string): string;
```

### 22.5 Rincian berkas

| App | Lapisan | Berkas | Pemilik | Perubahan |
|---|---|---|---|---|
| contract | | `contracts/openapi.yaml` | Bagus | **Tidak berubah** (1.7.0). |
| mobile | data | `src/data/api/refresh-outcome.ts` | Dimas | `'superseded'` (22.4). |
| mobile | data | `src/data/api/client.ts` | Dimas | K165, K166 sesuai kerangka 22.4. |
| mobile | data | `src/data/home/http-home-repository.ts` | Dimas | K175 (`toHome` menyaring `dueShares`). |
| mobile | domain | `src/domain/shared/wib.ts` | Dimas | `isValidIsoDate` (K169). |
| mobile | domain | `src/domain/wallet/wallet.ts` | Dimas | `serverMonthOf` (K169), `resolveToday` (K170), `summaryStartMonth` (K172), `budgetMonthFromParam` (K173). |
| mobile | domain | `src/domain/home/home.ts` | Dimas | `ActiveDueStatus`, `isActiveDueStatus` (K175). |
| mobile | domain | `src/domain/split-bill/invite-message.ts` (baru) | Dimas | K176. |
| mobile | presentation | `src/presentation/wallet/budget-save.ts` | Dimas | K168. |
| mobile | presentation | `src/presentation/home/home-screen.tsx` | Dimas | K169 (ganti dua `slice(0, 7)`). |
| mobile | presentation | `src/presentation/wallet/wallet-screen.tsx` | Dimas | K170 (`today`). |
| mobile | presentation | `src/presentation/wallet/transaction-form-screen.tsx` | Dimas | K170, K171. |
| mobile | presentation | `src/presentation/wallet/summary-screen.tsx` (+ hook opsional `useFollowCurrentMonth`) | Dimas | K172. |
| mobile | presentation | `src/presentation/wallet/budget-screen.tsx`, `budget-reuse-prompt.tsx` | Dimas | K174: dua toast 422 memakai `TOAST_LONG_MS`. Pemanggilan fungsi bulan D3 tetap (K173). |
| mobile | presentation | `src/presentation/split-bill/create-bill-screen.tsx` | Dimas | K177. |
| mobile | shared | `src/shared/ui/toast-duration.ts` (baru), `src/shared/ui/feedback.tsx`, `src/shared/ui/misc.tsx` | Dimas | K174, K176. |
| mobile | tes | `test/qa-pmt17-refresh-ok.test.ts`, `test/qa-budget-month.test.ts` | Dimas (ubah), Gilang (cek) | Lima `it.failing` jadi `it`. Tes "bukti QA-PRB-01" dan "param sah tapi bukan bulan berjalan tetap dipakai; server yang menolak (K86)" pasti merah setelah perbaikan; diganti ke perilaku baru (22.6 B no. 6, 22.6 E no. 7), jumlah tes tidak turun. |
| backend, prisma | | `apps/backend/**` | | **Tidak berubah.** |

### 22.6 Contoh uji bersama (mobile)

**A. Klien API, `fetch` tiruan (PMT-23)**

| # | Skenario | Hasil |
|---|---|---|
| 1 | QA-PMT17-01: masuk sebagai B selagi refresh `rA1` berjalan (balasan `{akses-A2, rA2}`) | Tersimpan `{akses-B1, rB1}`, request asal ditolak `SESSION_EXPIRED`, callback 0 |
| 2 | QA-PMT17-01: keluar selagi refresh berjalan | Tersimpan `null`, ditolak `SESSION_EXPIRED`, callback 0 |
| 3 | Kontrol: sesi tidak berganti | Tersimpan `{akses-A2, rA2}`, request diulang sekali dan berhasil |
| 4 | Dua request 401 `TOKEN_EXPIRED` bersamaan dari A, masuk sebagai B sebelum refresh selesai | Refresh dikirim 1 kali; tersimpan `{akses-B1, rB1}`; tidak ada request dengan header `Bearer akses-A2`; keduanya ditolak `SESSION_EXPIRED` |
| 5 | Keluar lalu masuk lagi sebagai **akun yang sama** (`{akses-A1b, rA1b}`) selagi refresh `rA1` berjalan | Tersimpan `{akses-A1b, rA1b}` (token hasil `rA1` dibuang) |
| 6 | `tokens.get()` melempar saat baca ulang K165 | `save` dan `clear` tidak dipanggil, callback 0, ditolak `SESSION_EXPIRED` |
| 7 | Semua tes PMT-12, PMT-17, PMT-18, PMT-02b, dan 21.6 D | Tetap lolos |

**B. Helper 422 di atas query-core asli (PMT-24, `world(...)` di `qa-budget-month.test.ts`)**

| # | Skenario | Hasil |
|---|---|---|
| 1 | QA-PRB-01a: jawaban `['2026-12-31', '2027-01-01', null]`, simpan `2026-12` | Status query `home` = `success` |
| 2 | QA-PRB-01b: sama | Toast `MONTH_CHANGED_TOAST` |
| 3 | PRB-06 no. 3 (sudah ada) | Tetap `MONTH_CHANGED_TOAST`, `homeCalls` tetap 3, layar sudah `2027-01-01` |
| 4 | PRB-06 no. 2 (ringkasan selalu gagal) | Tetap `DEVICE_CLOCK_TOAST`, helper tidak menolak |
| 5 | Jawaban `['2026-12-31', null, null]` (muat ulang dan helper sama-sama gagal), simpan `2026-12` | `DEVICE_CLOCK_TOAST` (cache masih Desember), helper tidak menolak |
| 6 | Pengganti "bukti QA-PRB-01": jawaban `['2026-12-31', '2027-01-01', null]` | Data `2027-01-01`, `isError` false, toast `MONTH_CHANGED_TOAST` |

**C. `isValidIsoDate` dan `serverMonthOf` (PMT-25)**

| Masukan | `isValidIsoDate` | `serverMonthOf` |
|---|---|---|
| `2026-12-31` | true | `2026-12` |
| `2028-02-29` | true | `2028-02` |
| `2027-02-29` | false | `null` |
| `2027-02-30` | false | `null` |
| `2027-01-99` | false | `null` |
| `2027-01T00` | false | `null` |
| `2027-13-01`, `2027-00-10`, `2027-01-00` | false | `null` |
| ` 2026-12-31` (spasi di depan), `2026/12/31`, `''`, `null`, `undefined` | false | `null` |

**D. `resolveToday` dan `summaryStartMonth` (PMT-26)**

| # | Panggilan | Hasil |
|---|---|---|
| 1 | `resolveToday('2026-12-28', '2026-12-27')` | `2026-12-28` (label: `2026-12-28` jadi Hari ini, `2026-12-27` jadi Kemarin) |
| 2 | `resolveToday('2026-12-28', '2026-12-30')` | `2026-12-28` (`maxDate`; `2026-12-29`/`30` tidak bisa dipilih) |
| 3 | `resolveToday(undefined, '2026-12-27')`, `resolveToday('2027-02-30', '2026-12-27')` | `2026-12-27` |
| 4 | `resolveToday('2027-01-01', '2026-12-31')` | `2027-01-01` (lewat tahun) |
| 5 | `summaryStartMonth(undefined, resolveCurrentMonth('2026-12-31', '2027-01'))` | `2026-12` |
| 6 | `summaryStartMonth('2027-01', '2026-12')` | `2026-12` (bulan depan ditolak) |
| 7 | `summaryStartMonth('2026-11', '2026-12')`, `summaryStartMonth(['2026-11', '2026-10'], '2026-12')`, `summaryStartMonth('abc', '2026-12')` | `2026-11`, `2026-12`, `2026-12` |

**E. `budgetMonthFromParam` (PMT-27)**

| # | `param` | `serverDate` | `deviceMonth` | Hasil |
|---|---|---|---|---|
| 1 | `2026-11`, `2026-12`, `2027-01` | `2026-12-28` | `2026-12` | sama dengan param |
| 2 | `2026-10`, `2027-02`, `2030-01` | `2026-12-28` | `2026-12` | `2026-12` |
| 3 | `2026-13`, `abc`, `''`, `['2026-12', '2027-01']` | `2026-12-28` | `2026-12` | `2026-12` |
| 4 | `2026-12` | `2027-01-05` | `2027-01` | `2026-12` (lewat tahun) |
| 5 | `2026-11` | `2027-01-05` | `2027-01` | `2027-01` |
| 6 | `2027-02` | `undefined` | `2027-01` | `2027-02` (rentang dari jam HP) |
| 7 | Pengganti tes K86 lama: `2020-01`, `2099-12` | `2027-01-15` | `2027-01` | `2027-01` |
| 8 | Semua kasus "param aneh" yang sudah ada di `qa-budget-month.test.ts` | | | Tetap lolos |

**F. Lain-lain**

| # | Skenario | Hasil |
|---|---|---|
| 1 | `toastDurationMs()`, `toastDurationMs({})`, `toastDurationMs({ durationMs: 0 })` | `3000` |
| 2 | `toastDurationMs({ durationMs: TOAST_LONG_MS })` | `6000` |
| 3 | `buildInviteMessage('Kos[U+200B]Melati', 'ABC123')` (U+200B ditulis sebagai escape di kode tes) | `Gabung grup Kos Melati di KosKita pakai kode ABC123` |
| 4 | `buildInviteMessage('Kos Melati', 'ABC123')` | Sama persis dengan teks lama |
| 5 | `buildInviteMessage('[U+200B]', 'ABC123')` | `Gabung grup di KosKita pakai kode ABC123` |
| 6 | Tes tipe: objek `DueShare` dengan `dueStatus: 'none'` diberi `// @ts-expect-error` di berkas tes yang ikut `tsc` | `npm --prefix apps/mobile run typecheck` hijau (kalau penyempitan dicabut, typecheck merah karena `@ts-expect-error` tidak terpakai) |
| 7 | `toHome` dengan satu baris `dueStatus: 'none'` di antara dua baris lain | `dueShares` berisi 2 baris, urutan tetap |

### 22.7 Rencana per peran (urut, mengikuti produk 24.7)

**Langkah A: Bagus (sudah), Citra, Fitri**
- [x] Bagus: keputusan K165 s.d. K178, kontrak tetap 1.7.0.
- [ ] Citra: konfirmasi 6 detik untuk dua toast 422 (K174), param bulan di luar ±1 diam-diam memakai bulan berjalan (K173), fokus Judul P5 di setiap percobaan gagal (K177), dan cabang undangan tanpa nama grup (K176).
- [ ] Fitri: tulis "tidak ada perubahan skema".

**Langkah B: Dimas (Mobile), TDD, urut**
- [ ] PMT-23: dua `it.failing` jadi `it` (merah), tes 22.6 A no. 4 s.d. 6 (merah), lalu K165, K166 (hijau).
- [ ] PMT-25 lalu PMT-26: `it.failing` QA-PRB-02 jadi `it` + 22.6 C (merah), K169; lalu 22.6 D (merah), K170 s.d. K172.
- [ ] PMT-24, PMT-27: `it.failing` QA-PRB-01a/b jadi `it` + 22.6 B (merah), K168; lalu 22.6 E dan F no. 1-2, K173, K174.
- [ ] PMT-28, PMT-29: 22.6 F no. 3-7, K175 s.d. K177; lalu cari penyebab "worker failed to exit" (timer yang tidak dibersihkan; jalankan Jest dengan `--detectOpenHandles` sesuai cara di `docs/cara-menjalankan.md`).
- [ ] Bukti: `npm run test:mobile` (paling sedikit 392 tes, tanpa `it.failing`), `npm --prefix apps/mobile run typecheck`, `npm --prefix apps/mobile run lint`.

**Langkah C: Eko (pembanding saja)**
- [ ] `npm --prefix apps/backend test`, `lint`, `typecheck` (acuan 44 suite / 534 tes). Tidak ada perubahan kode.

**Langkah D: Gilang, Hendra, Indah, Joko**
- [ ] Gilang: tidak ada `it.failing` di repo; kasus tepi produk 24.6; `git diff contracts/ apps/backend/` kosong.
- [ ] Hendra: cek titik rawan 22.8 no. 1-3; K167 dicatat sebagai info.
- [ ] Indah: coba PostgreSQL/Docker untuk `npm run test:db`; kalau tidak ada, status butir 2 tetap.
- [ ] Joko: kerangka 22.4 diikuti; tidak ada teks layar baru; domain mobile tetap tanpa import React/Expo.

### 22.8 Titik rawan untuk direview

1. **Pembanding K165 harus refresh token yang dikirim.** Yang dibandingkan adalah `current.refreshToken` (dibaca sebelum `POST`) dengan bacaan **baru** setelah balasan. Kalau keduanya diambil dari bacaan setelah balasan, hasilnya selalu sama dan bug kembali.
2. **Tidak ada pengiriman ulang setelah `'superseded'`.** `doRefresh` melempar sebelum `request()` sempat memanggil `send` kedua. Reviewer cek tidak ada jalur yang mengirim ulang dengan token yang baru dibaca (itu akan menjalankan request layar akun A sebagai akun B).
3. **Tidak ada token di log.** `catch` baru di `attemptRefresh` kosong, sama dengan K159.
4. **Celah sempit yang diterima (sejenis 21.8 no. 5):** (a) masuk lagi tepat di antara baca ulang K165 dan `save` (beberapa milidetik); (b) masuk sebagai B tepat di antara balasan 401 `TOKEN_EXPIRED` dan `tokens.get()` di awal `doRefresh`, sehingga yang di-refresh adalah token B dan request diulang sebagai B. Keduanya butuh login selesai dalam hitungan milidetik setelah balasan, jadi praktis tidak terjadi di HP. Dicatat dan diterima.
5. **`setQueryData` di K168** menulis ringkasan segar ke cache Beranda; jangan diganti `invalidateQueries` (itu memicu GET tambahan yang bisa kembali menulis error).
6. **Batas ±1 memakai `shiftMonth`**, bukan aritmetika string, supaya Desember dan Januari benar.
7. **Efek K171** hanya untuk transaksi baru dan hanya selama field tanggal belum disentuh; mode ubah tidak boleh ikut berubah.

### 22.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Mencabut token yatim (K167) | Request tambahan saat sinyal buruk; token tidak pernah tersimpan di HP. |
| Tanggal server di layar Patungan dan Kuliah | Produk 24.5: bukan bagian 3a; tenggat Patungan sudah memakai `dueStatus` dari server. |
| `safeText` di toast "Kamu bergabung ke ..." (`join-group-screen.tsx:28`) | Tidak diminta produk 24.5; dicatat sebagai temuan kecil untuk backlog Rina. |
| QA-03, urutan validasi `dueDate`, `slice` berlebih di backend, H28-1, H28-2 | K178. |
| D1 upgrade Prisma, sisa D3 | Produk 24.9 no. 2. |
| Butir 4 (panduan Expo Go dan daftar cek manual) | Iterasi berikutnya (produk 24.8). |

### 22.10 Asumsi iterasi

1. TanStack Query v5 menunggu promise dari `onError` opsi mutasi sebelum `mutate` menolak, jadi cache `home` sudah berisi hasil muat ulang saat helper 422 berjalan (K168). Tes 22.6 B no. 2 membuktikannya di query-core asli.
2. `useServerMonth()` tetap mengembalikan `data` = `HomeSummary.date` dan tidak menampilkan error (K91); tidak perlu hook baru untuk "hari ini".
3. Layar sudah membersihkan cache saat masuk sebagai akun lain, jadi `SESSION_EXPIRED` dari request lama (K166) tidak muncul sebagai pesan di layar akun B. Kalau Gilang menemukan pesan itu tampil, catat sebagai temuan; aturannya tidak berubah.

## 23. Pematangan 2026-12-28 #5: Siap tes di HP

> Acuan produk: `docs/01-produk.md` bagian 25 (PMT-30 s.d. PMT-34). **Fase pematangan: tidak ada fitur baru.** Tidak ada endpoint, skema, field, status, kode error, layar, teks layar, modul, atau migrasi baru. **Kontrak tetap 1.7.0, tidak disentuh.** `apps/backend/` dan `apps/backend/prisma/` tidak berubah.

**Tujuan:** Lead PM bisa menjalankan KosKita di HP sungguhan lewat Expo Go dan mencentang daftar cek manual, dan layar Anggaran (D3) memilih bulan dari sumber tanggal server yang sama dengan D1/D2/D4.

**Arsitektur singkat:** hasil utama iterasi ini berupa dokumen (`docs/cara-menjalankan.md`, `docs/qa/cek-manual-hp.md`, `docs/03-desain.md`). Satu-satunya perubahan kode ada di lapisan presentation mobile (`budget-screen.tsx`). Fungsi domain yang dipakai sudah ada semua (`budgetMonthFromParam`, `usableServerDate`), jadi tidak ada fungsi domain baru.

### 23.1 Kontrak: tetap 1.7.0

| Hal | Status |
|---|---|
| `contracts/openapi.yaml` | **Tidak berubah.** `git diff contracts/` harus kosong. |
| Endpoint yang dipakai D3 | Sudah ada semua: `GET /v1/home/today` (`HomeSummary.date`) dan endpoint anggaran yang sudah dipakai D3. |
| `schema.d.ts` mobile | Tidak perlu `gen:api` ulang. |
| Kesiapan jaringan untuk HP | Sudah benar tanpa perubahan: backend `listen(port, '0.0.0.0')` (`apps/backend/src/main.ts:16`), jadi bisa dijangkau dari HP di LAN. CORS (`apps/backend/src/config/cors.ts`) hanya berlaku untuk browser (Expo web); `fetch` dari aplikasi native di Expo Go tidak dibatasi CORS, jadi `CORS_ORIGINS` **tidak perlu** diubah untuk tes di HP. |

### 23.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K179 | **PMT-33: D3 mengambil tanggal server lewat `usableServerDate(useServerMonth())`**, lalu meneruskannya ke `budgetMonthFromParam(params.month, serverDate, container.wallet.currentMonth())` di penginisialisasi `useState` yang sudah ada. `qc.getQueryData<HomeSummary>(queryKeys.home)` dan import `HomeSummary` dihapus dari `budget-screen.tsx` (`useQueryClient` tetap kalau masih dipakai bagian lain berkas) | Satu pintu tanggal server untuk semua layar Dompet (K170, K172, QA-PMT26-01). `useQuery` memberi data cache secara sinkron di render pertama, jadi penguncian bulan saat form dibuka (K75, K89, PRB-05) tetap jalan tanpa efek tambahan. Saat refetch terakhir gagal, `isError` true walau data lama masih ada, jadi D3 jatuh ke jam HP, sama dengan D1. |
| K180 | **Bulan tetap dikunci di render pertama.** `useState(() => ...)` tidak diganti `useMemo` atau efek, dan **tidak** ada efek yang memindah bulan saat data `home` datang belakangan | PRB-05: judul dan bulan simpanan tidak boleh berubah selagi form terbuka. Kalau render pertama belum punya data server, bulan diambil dari jam HP, sama dengan perilaku sebelum iterasi ini; server tetap penentu akhir (422 + toast PRB-06). |
| K181 | **Satu GET latar belakang diterima.** Mengamati `queryKeys.home` di D3 bisa memicu refetch `GET /v1/home/today` saat datanya basi (perilaku bawaan TanStack, sama dengan D1/D2/D4). Tidak ada endpoint baru, dan hasilnya tidak mengubah bulan yang sudah dikunci | Produk "tanpa request baru" dibaca sebagai tanpa endpoint atau kiriman data baru. GET ini sudah dilakukan layar Dompet lain dengan key yang sama dan digabung (dedup) bila sedang berjalan. `useServerMonth` tidak diberi opsi baru supaya semua layar tetap memakai satu hook yang sama. |
| K182 | **Panduan HP tidak mengubah arsitektur jaringan.** Jalur utama: HP dan laptop di LAN yang sama (atau hotspot HP), `EXPO_PUBLIC_API_URL=http://IP-laptop:3000`, Metro di 8081. Tunnel Expo tidak dijadikan jalan utama | Produk 25.4 no. 5 dan 6: gratis, lokal, tanpa layanan luar. Tunnel hanya meneruskan Metro; API lokal tetap butuh LAN. |
| K183 | **Diterima sampai pasca-pematangan, tanpa perubahan:** N-b `slice` berlebih backend dan semua butir K178 lain, H28-3 token yatim saat `superseded` (K167) | Produk 25.6: kontrak dan backend dibekukan, dan tidak ada efek yang terasa di HP. |

### 23.3 Alur pemilihan bulan D3 setelah PMT-33

```mermaid
flowchart TD
  O["Buka D3 (render pertama)"] --> Q["useServerMonth() pada queryKeys.home<br/>(cache bersama Beranda dan D1/D2/D4)"]
  Q --> U{"usableServerDate(q)"}
  U -->|"isError (refetch gagal, data lama ada)"| H["serverDate = undefined"]
  U -->|"belum ada data"| H
  U -->|"ada data"| S["serverDate = HomeSummary.date"]
  H --> B["budgetMonthFromParam(param, serverDate, bulan HP)"]
  S --> B
  B --> P{"param tunggal sah<br/>dan dalam bulan berjalan ±1? (K173)"}
  P -->|"ya"| M1["bulan = param"]
  P -->|"tidak"| M2["bulan = resolveCurrentMonth(serverDate, bulan HP)"]
  M1 --> L["useState mengunci bulan (K180)"]
  M2 --> L
  L --> R["data home datang atau berganti belakangan: bulan tidak berubah"]
```

### 23.4 Kerangka perubahan (presentation mobile)

```tsx
// apps/mobile/src/presentation/wallet/budget-screen.tsx (perubahan, K179/K180)
import {
  budgetMonthFromParam,
  budgetPrefill,
  lastMonthRecap,
  usableServerDate,
  type LastMonthRecap as Recap,
} from '@/domain/wallet/wallet';
import { useBudget, usePreviousBudget, useServerMonth, useSetBudget } from './hooks';

export function BudgetScreen() {
  const params = useLocalSearchParams<{ month?: string | string[] }>();
  // Sumber tanggal sama dengan D1/D2/D4 (K179). Saat refetch gagal, jatuh ke jam HP (QA-PMT26-01).
  const serverDate = usableServerDate(useServerMonth());
  // Bulan dikunci saat layar dibuka (K75, K89, K180); server tetap penentu akhir (422).
  const [month] = useState(() => budgetMonthFromParam(params.month, serverDate, container.wallet.currentMonth()));
  // ...sisanya tidak berubah
}
```

Tidak ada perubahan di `domain/`, `data/`, `hooks.ts`, `budget-save.ts`, `budget-reuse-prompt.tsx`, atau teks layar.

### 23.5 Rincian berkas

| App | Lapisan | Berkas | Pemilik | Perubahan |
|---|---|---|---|---|
| contract | | `contracts/openapi.yaml` | Bagus | **Tidak berubah** (1.7.0). |
| mobile | presentation | `src/presentation/wallet/budget-screen.tsx` | Dimas | K179, K180 sesuai kerangka 23.4. |
| mobile | tes | `test/pmt33-budget-server-date.test.ts` (baru) atau tambahan di `test/qa-pmt26-server-date.test.ts` | Dimas (tulis), Gilang (cek) | Contoh uji 23.6. Jumlah tes mobile tidak turun dari 452. |
| docs | | `docs/cara-menjalankan.md` bagian "7. Tes di HP sungguhan" | Indah | PMT-30. |
| docs | | `docs/qa/cek-manual-hp.md` (baru) | Gilang | PMT-31. |
| docs | | `docs/03-desain.md` bagian peta layar + teks persis | Citra | PMT-32. |
| backend, prisma | | `apps/backend/**` | | **Tidak berubah.** |

### 23.6 Contoh uji bersama (mobile, PMT-33)

Tes memakai `QueryObserver` dari `@tanstack/query-core` dengan key dan `select` yang sama dengan `useServerMonth` (pola `serverDateObserver` di `test/qa-pmt26-server-date.test.ts:113`). Untuk meniru render pertama layar yang baru dipasang di atas cache yang sudah ada, buat observer **kedua** di `QueryClient` yang sama dan baca `observer.getOptimisticResult(options)` (yang dipakai `useQuery` di render pertama), lalu hitung `budgetMonthFromParam(param, usableServerDate(result), deviceMonth)`.

| # | Keadaan cache `home` | Bulan HP | `param` | Hasil |
|---|---|---|---|---|
| 1 | Pernah `2026-12-28`, refetch terakhir gagal (`isError` true, data lama ada) | `2027-01` | tidak ada | `2027-01` (sama dengan D1) |
| 2 | `2026-12-28`, sukses | `2027-01` | tidak ada | `2026-12` |
| 3 | `2026-12-28`, sukses | `2026-12` | `2026-11` | `2026-11` |
| 4 | `2026-12-28`, sukses | `2026-12` | `2026-10` | `2026-12` (K173 tetap) |
| 5 | Kosong (belum pernah dimuat) | `2026-12` | tidak ada | `2026-12` (jam HP, sama dengan perilaku lama) |
| 6 | `2026-12-31` saat dibuka, lalu data berganti `2027-01-01` | `2026-12` | tidak ada | Bulan tetap `2026-12` (K180). Cukup dibuktikan dengan cek statis: `month` hanya berasal dari `useState(() => ...)` dan tidak ada `setMonth` |
| 7 | Cek statis berkas | | | `budget-screen.tsx` tidak lagi memuat `getQueryData`; memuat `useServerMonth` dan `usableServerDate` |
| 8 | Lewat tahun: `2026-12-31` sukses, bulan HP `2027-01`, `param` `2027-01` | | | `2027-01` (dalam ±1) |

### 23.7 Rencana per peran (urut, mengikuti produk 25.8)

**Langkah A: Bagus (sudah), Fitri**
- [x] Bagus: K179 s.d. K183, kontrak tetap 1.7.0.
- [ ] Fitri: tulis "tidak ada perubahan skema".

**Langkah B: Dimas (Mobile), TDD**
- [ ] Tulis 23.6 no. 1 dan 7 dulu (merah dengan kode sekarang), lalu ubah `budget-screen.tsx` sesuai 23.4 (hijau). No. 2 s.d. 6 dan 8 harus tetap hijau.
- [ ] Bukti: `npm run test:mobile` (paling sedikit 452 tes, tanpa `it.failing`), `npm --prefix apps/mobile run typecheck`, `npm --prefix apps/mobile run lint`.

**Langkah C: Citra, Indah, Gilang**
- [ ] Citra: PMT-32 (peta layar → rute → butir cek, teks persis). Teks yang beda dengan desain cukup dicatat.
- [ ] Indah: PMT-30. Pakai fakta 23.1 (backend sudah `0.0.0.0`, CORS tidak perlu diubah untuk HP). Firewall: aturan masuk TCP 3000 dan 8081 **hanya profil Private**, plus perintah menghapusnya. Coba lagi PostgreSQL/Docker untuk `npm run test:db`.
- [ ] Gilang: PMT-31 dan cek PMT-33 (23.6, termasuk lewat tahun).

**Langkah D: Eko, Hendra, Joko**
- [ ] Eko: pembanding saja (`npm --prefix apps/backend test`, `lint`, `typecheck`).
- [ ] Hendra: panduan PMT-30 sesuai produk 25.6; K181 dicatat sebagai info (GET ke endpoint yang sudah ada).
- [ ] Joko: PMT-34 di review akhir.

### 23.8 Titik rawan untuk direview

1. **`usableServerDate` wajib dipakai**, bukan `useServerMonth().data` langsung. Tanpa itu, D3 bisa memakai tanggal kemarin saat refetch gagal (pola QA-PMT26-01 kembali).
2. **Penguncian bulan tidak boleh hilang.** `month` tetap dari `useState(() => ...)`; jangan dihitung ulang tiap render, jangan ada `useEffect` yang menyetel bulan.
3. **Hook dipanggil tanpa syarat** di awal `BudgetScreen`, sebelum `return` mana pun (aturan hooks).
4. **Tidak ada teks atau endpoint baru.** Satu GET latar belakang ke `/v1/home/today` diterima (K181).
5. **Panduan firewall** tidak boleh berisi "matikan firewall", profil `Public`, atau semua port.

### 23.9 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Seed data uji (dua akun, grup, tagihan) | Produk 25.3 pilihan C: cenderung jadi fitur; akun bisa dibuat lewat layar Daftar. |
| Mencabut token yatim (H28-3, K167) | Produk 25.3 pilihan D. |
| Tanggal server di layar Patungan dan Kuliah | Tetap backlog pasca-pematangan (produk 25.9 no. 3). |
| N-b `slice` berlebih backend, QA-03, urutan validasi `dueDate`, H28-1, H28-2 | K178, K183. |
| D1 upgrade Prisma, sisa D3 | Menunggu `test:db` hijau di PostgreSQL asli. |
| Opsi `refetchOnMount: false` khusus D3 | K181: satu hook yang sama untuk semua layar lebih penting daripada menghemat satu GET. |

### 23.10 Asumsi iterasi

1. TanStack Query v5 mengembalikan data cache di render pertama `useQuery`. Untuk query yang refetch terakhirnya gagal dan masih punya data, hasil optimistik tetap `isError` true walau refetch baru dimulai (status baru jadi `pending` hanya kalau data belum ada). Contoh uji 23.6 no. 1 membuktikannya di query-core asli; kalau ternyata tidak, Dimas melapor dan aturannya kita tinjau, tanpa mengubah kontrak.
2. Expo Go di toko masih mendukung SDK 58 per 28 Desember 2026. Kalau tidak, gejala dan jalan keluarnya ditulis Indah di PMT-30 tanpa EAS Build; arsitektur tidak berubah.
3. Batas gagal masuk per email (PMT-03) disimpan di memori backend (`apps/backend/src/auth/data/in-memory-login-attempt.store.ts`), jadi "restart backend" memang cara reset yang benar untuk daftar cek (produk PMT-31 no. 11).

## 24. Pematangan 2026-12-29 #6: Tutup butir 4 (PMT-35 s.d. PMT-38)

> Acuan produk: `docs/01-produk.md` bagian 26. **Iterasi ini murni dokumen.** Tidak ada endpoint, skema, field, status, kode error, layar, teks layar, modul, migrasi, atau berkas kode baru. **Kontrak tetap 1.7.0, tidak disentuh.** `apps/`, `apps/backend/prisma/`, dan `contracts/` harus menghasilkan `git diff` kosong.

**Tujuan:** menutup butir 4 fase pematangan, yaitu daftar cek manual `docs/qa/cek-manual-hp.md` (PMT-35), audit panduan bagian 7 dan saran HP Android (PMT-36), nit dokumen review #5 (PMT-37), lalu pernyataan "KosKita siap untuk tes di HP" (PMT-38).

**Arsitektur singkat:** tidak ada perubahan arsitektur. Bagian ini hanya mencatat batas iterasi dan fakta teknis dari kode yang sudah lolos review #5, supaya daftar cek dan audit tidak menebak perilaku sistem.

### 24.1 Kontrak dan kode: tetap

| Hal | Status |
|---|---|
| `contracts/openapi.yaml` | **Tidak berubah** (`info.version: 1.7.0`). |
| `apps/mobile/` | **Tidak berubah.** Tes pembanding: 28 suite / 470 tes, typecheck dan lint hijau. `schema.d.ts` tidak perlu `gen:api` ulang. |
| `apps/backend/` (termasuk `prisma/`) | **Tidak berubah.** Pembanding: unit 23 / 281, e2e 21 / 253. Tidak ada skema atau migrasi baru. |
| Berkas yang boleh berubah | Hanya dokumen: `docs/qa/cek-manual-hp.md` (baru), `docs/security/` (audit baru), `docs/cara-menjalankan.md` 7.1, `docs/03-desain.md` 24.4, `docs/04-database.md` 25.4, `docs/01-produk.md`, dan bagian ini. |

### 24.2 Keputusan iterasi

| # | Keputusan | Alasan singkat |
|---|---|---|
| K184 | **Iterasi #6 murni dokumen; kontrak 1.7.0 dibekukan apa adanya** | Produk 26.4 no. 5: pernyataan "siap tes di HP" harus berlaku untuk kode yang sudah lolos review #5. Perubahan kode sekecil apa pun membatalkan dasar itu. |
| K185 | **Daftar cek merujuk perilaku yang ada di kode, bukan perilaku yang diinginkan.** Kalau Gilang menemukan teks di desain 24.4 yang beda dengan kode, yang dicatat sebagai hasil yang diharapkan adalah teks kode, dan bedanya ditulis di laporan | Daftar cek dipakai untuk menguji kode yang ada. Mengubah teks aplikasi di iterasi ini dilarang (produk 26.6). |
| K186 | **Batas yang dipakai daftar cek (K-11) diambil dari nilai bawaan backend** (tabel 24.3). Lead PM tidak diminta mengubah variabel lingkungan | Menyuruh mengubah `.env` sama dengan menyentuh rahasia dan konfigurasi. Nilai bawaan sudah cukup untuk diuji dengan tangan. |
| K187 | **Reset batas gagal masuk lewat restart backend tetap jadi satu-satunya jalan** (asumsi 23.10 no. 3 masih benar) | Store batas gagal masuk dan throttle sama-sama di memori proses. Tidak perlu alat developer atau database. |
| K188 | **Diterima sampai pasca-pematangan, tanpa perubahan:** N-b `slice` berlebih backend, H28-1/2/3 (termasuk token yatim K167), nit regex cek statis tes PMT-33, kunci idempoten `createTransaction`/`createBill` | Produk 26.3 pilihan C dan D, 26.6. Tidak ada efek yang menghalangi tes di HP. |

### 24.3 Fakta teknis untuk daftar cek dan audit (dicek ke kode 29 Des)

| Fakta | Nilai | Sumber |
|---|---|---|
| Backend bisa dijangkau dari HP di LAN | `app.listen(port, '0.0.0.0')` | `apps/backend/src/main.ts:16` |
| SDK Expo mobile | `expo ~58.0.26`, jadi Expo Go di HP harus SDK 58 (relevan untuk saran Android PMT-36) | `apps/mobile/package.json:11` |
| Batas gagal masuk per email (S5) | 5 kali gagal dalam 15 menit (`LOGIN_EMAIL_MAX_FAILURES`, `LOGIN_EMAIL_WINDOW_MS`), disimpan di memori | `apps/backend/src/auth/auth.module.ts:44-52`, `apps/backend/src/auth/data/in-memory-login-attempt.store.ts` |
| Throttle masuk/daftar | 10 permintaan per 60 detik per IP | `apps/backend/src/app.module.ts:36-37` |
| Throttle `/v1/auth/refresh` (S4) | 30 per 60 detik | `apps/backend/src/app.module.ts:46-47` |
| Throttle gabung grup | 10 per 60 detik | `apps/backend/src/app.module.ts:41-42` |
| Throttle buat tagihan (N1) | 20 per 10 menit | `apps/backend/src/app.module.ts:51-52` |
| CORS | Hanya berlaku untuk Expo web; aplikasi di Expo Go tidak dibatasi CORS | 23.1 |

Catatan untuk Gilang (K-11): kunci per email (S5) dan throttle IP sama-sama membalas **429 `TOO_MANY_REQUESTS`**. Backend memakai pesan yang sama untuk keduanya (`apps/backend/src/common/domain/app-error.ts:25`, `apps/backend/src/common/presentation/http-exception.filter.ts:16`), dan mobile menampilkan teks dari kode error itu (`apps/mobile/src/presentation/shared/error-messages.ts:11`). Jadi di HP keduanya **tidak bisa dibedakan**: yang tampil sama-sama "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi." di bilah kuning.
- **Hasil yang diharapkan K-11 = desain T8** (24.4): percobaan ke-6 setelah 5 kali salah ditolak walau sandinya benar, dengan teks di atas di bilah **kuning**, bukan merah.
- **Untuk mengulang K-11, restart backend** (langkah di panduan 7.7). Kalau tidak bisa restart, kunci per email baru lepas sesudah **15 menit**, bukan 1 menit, karena jendela `LOGIN_EMAIL_WINDOW_MS` bawaannya 900.000 ms.

### 24.4 Rincian berkas

| App | Berkas | Pemilik | Perubahan |
|---|---|---|---|
| contract | `contracts/openapi.yaml` | Bagus | **Tidak berubah** (1.7.0). |
| docs | `docs/02-arsitektur.md` bagian 24 | Bagus | Bagian ini. |
| docs | `docs/qa/cek-manual-hp.md` (baru) | Gilang | PMT-35. |
| docs | `docs/security/` (audit panduan bagian 7) | Hendra | PMT-36. |
| docs | `docs/cara-menjalankan.md` 7.1 | Indah | PMT-36, satu saran HP Android. |
| docs | `docs/03-desain.md` 24.4, `docs/04-database.md` 25.4 | Citra, Fitri | PMT-37. |
| mobile, backend, prisma | `apps/**` | | **Tidak berubah.** |

### 24.5 Rencana per peran (urut, mengikuti produk 26.7)

**Langkah A: Bagus (sudah), Citra, Fitri**
- [x] Bagus: K184 s.d. K188, fakta 24.3, kontrak tetap 1.7.0.
- [ ] Citra: rujukan T16 `budget-screen.tsx:115` → `:113`.
- [ ] Fitri: query bersih-bersih 25.4 langkah 1 hanya menghapus grup yang pernah punya anggota akun uji. Tulis "tidak ada perubahan skema".

**Langkah B: Dimas, Eko (pembanding saja)**
- [ ] Dimas: `npm run test:mobile`, `npm --prefix apps/mobile run typecheck`, `npm --prefix apps/mobile run lint`. Acuan 28 / 470.
- [ ] Eko: `npm --prefix apps/backend test`, e2e, `lint`, `typecheck`. Acuan unit 23 / 281, e2e 21 / 253.

**Langkah C: Gilang**
- [ ] PMT-35 sesuai produk 26.5, memakai fakta 24.3 untuk K-11.

**Langkah D: Hendra, Indah, Joko**
- [ ] Hendra: audit bagian 7 dan `cek-manual-hp.md` (tidak menyuruh menempel `.env`/`JWT_ACCESS_SECRET`).
- [ ] Indah: saran HP Android di 7.1. Coba lagi `npm run test:db` kalau Docker/PostgreSQL ada.
- [ ] Joko: PMT-38.

### 24.6 Titik rawan untuk direview

1. `git diff` di `apps/` dan `contracts/` **harus kosong**. Kalau ada yang berubah, iterasi ini tidak lolos (K184).
2. Daftar cek tidak boleh menyuruh mengubah `.env`, membuka devtools, atau membaca database (K186, produk PMT-35 kriteria 3).
3. Nama berkas persis `docs/qa/cek-manual-hp.md`, supaya tautan 7.7 tidak buntu.
4. Hasil yang diharapkan K-11 = **T8** (pesan 429 di bilah kuning). Daftar cek menyuruh **restart backend sebelum mengulang K-11**, dan tidak menyuruh menunggu 1 menit (24.3).

### 24.7 Sengaja tidak masuk iterasi ini

| Tidak masuk | Alasan |
|---|---|
| Semua perubahan kode, termasuk nit regex tes PMT-33 | K184, produk 26.3 pilihan C. |
| Kunci idempoten transaksi/tagihan | Butuh perubahan kontrak; produk 26.3 pilihan D. |
| Seed data uji | Cenderung jadi fitur (produk 25.3 pilihan C). |
| D1 upgrade Prisma, sisa D3 | Menunggu `test:db` hijau di PostgreSQL asli. |
| Naik SDK Expo | Hanya kalau Expo Go iPhone tidak cocok dengan SDK 58 dan Lead PM mengarahkan. |

### 24.8 Asumsi iterasi

1. Kode di repo sama dengan yang lolos review akhir #5 (status git bersih di awal langkah ini, commit terakhir `a7a24ff`). Perintah `git diff` tidak bisa aku jalankan di langkah ini karena izin shell diblokir, jadi pemeriksaan diff kosong diserahkan ke Joko.
2. Nilai bawaan di 24.3 tidak ditimpa `.env` lokal Lead PM. Kalau ditimpa, angkanya mengikuti `.env`, dan daftar cek tetap berlaku karena K-11 dinilai dari teks yang tampil, bukan dari angka.

## 25. Pematangan 2026-12-29 #7: status penutup, arsitektur dan kontrak beku

> Acuan produk: `docs/01-produk.md` bagian 27 (status penutup, bukan iterasi). **Tidak ada butir PMT baru**, tidak ada endpoint, skema, field, kode error, layar, modul, atau migrasi baru. **Kontrak tetap 1.7.0, tidak disentuh.** `apps/`, `apps/backend/prisma/`, dan `contracts/` harus menghasilkan `git diff` kosong.

**Tujuan:** mencatat bahwa arsitektur dan kontrak yang dipakai untuk tes di HP adalah yang lolos review akhir Joko #6, dan menjaga supaya langkah tim berikutnya di alur ini tidak mengubah apa pun selain laporan.

### 25.1 Kontrak dan kode: tetap

| Hal | Status |
|---|---|
| `contracts/openapi.yaml` | **Tidak berubah** (`info.version: 1.7.0`, dicek 29 Des). |
| `apps/mobile/` | **Tidak berubah.** Acuan pembanding dari review #6: 29 suite / 476 tes, typecheck dan lint hijau. `schema.d.ts` tidak perlu `gen:api` ulang. |
| `apps/backend/` (termasuk `prisma/`) | **Tidak berubah.** Acuan: unit 23 / 281, e2e 21 / 253. Tidak ada skema atau migrasi baru. |
| Peta modul, lapisan, struktur monorepo | **Tidak berubah** dari bagian 1–3. |

### 25.2 Keputusan

| # | Keputusan | Alasan singkat |
|---|---|---|
| K189 | **Arsitektur dan kontrak 1.7.0 dibekukan sampai ada hasil tes HP atau arahan Lead PM** | Produk 27.4 no. 1–2: pernyataan "KosKita siap untuk tes di HP" berlaku untuk kode yang lolos review #6. Perubahan apa pun membatalkan dasar itu. |
| K190 | **Langkah tim berikutnya di alur #7 hanya menjalankan tes pembanding dan menulis laporan** | Produk 27.4 no. 5. Tidak ada pekerjaan arsitektur yang tertunda. |
| K191 | **Usulan dokumen rendah (F1, F2, QA-PMT35-01/02/03) tidak menyentuh arsitektur atau kontrak** | Semuanya ada di `docs/cara-menjalankan.md`, `docs/security/`, dan `docs/03-desain.md`. Kalau Lead PM menyetujui, pemiliknya bisa mengerjakan tanpa langkah Bagus. |
| K192 | **Kalau hasil tes HP memunculkan bug yang butuh field, kode error, atau endpoint baru, kontrak naik ke 1.8.0** (minor, tetap kompatibel) lewat iterasi baru dengan bagian sendiri di dokumen ini | Menjaga aturan "kontrak adalah hukum": Mobile dan Backend tidak boleh menambal di luar kontrak. |

### 25.3 Rencana per peran (pembanding saja)

- [x] Bagus: bagian ini, kontrak tetap 1.7.0.
- [ ] Citra, Fitri, Hendra, Indah: tidak ada perubahan; tulis "tidak ada perubahan" di laporan.
- [ ] Dimas: `npm run test:mobile`, `npm --prefix apps/mobile run typecheck`, `npm --prefix apps/mobile run lint`. Acuan 29 / 476.
- [ ] Eko: `npm --prefix apps/backend test`, e2e, `lint`, `typecheck`. Acuan unit 23 / 281, e2e 21 / 253.
- [ ] Gilang: jalankan semua tes, pastikan tidak ada `it.failing` baru.
- [ ] Joko: pastikan `git diff` di `apps/`, `contracts/`, dan `apps/backend/prisma/` kosong.

### 25.4 Sengaja tidak masuk

Sama dengan 24.7, ditambah: semua usulan di produk 27.6 (menunggu arahan Lead PM) dan bahan pasca-pematangan (D1 naik Prisma, D2, D4 `audit fix`, naik SDK Expo 59).

### 25.5 Asumsi

1. Kode di repo sama dengan yang lolos review #6 (status git bersih di awal langkah ini, commit terakhir `5b0e9f6`). Perintah shell dengan subekspresi diblokir izin sesi, jadi pemeriksaan `git diff` kosong diserahkan ke Joko.
2. Mobile masih memakai Expo SDK 58 (24.3). Saran waktu tes iPhone sebelum awal Januari 2027 (produk 27.4 no. 4) tidak mengubah arsitektur.
