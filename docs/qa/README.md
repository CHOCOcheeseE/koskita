# QA KosKita

## Menjalankan tes

```bash
# Backend: unit + e2e (termasuk tes kasus tepi QA di test/qa-edge.e2e-spec.ts)
npm --prefix apps/backend test

# Hanya tes QA backend
npm --prefix apps/backend run test:e2e -- --testPathPattern qa-edge

# Mobile: aturan domain murni + ApiClient (memakai Jest milik backend, mobile tidak punya runner sendiri)
npx --prefix apps/backend jest --config apps/mobile/test/jest.config.json

# Typecheck dan lint mobile
npm --prefix apps/mobile run typecheck
npm --prefix apps/mobile run lint
```

Catatan:

- `apps/mobile/test/jest-globals.d.ts` berisi deklarasi minimal `describe`/`it`/`expect` supaya `tsc` mobile tetap hijau tanpa `@types/jest`.
- Tes bertanda `it.failing` adalah bug yang sudah dilaporkan. Tes itu hijau selama bug masih ada dan akan merah setelah bug diperbaiki. Setelah itu, ganti `it.failing` menjadi `it`.
- Tes e2e backend memakai repository in-memory. Repository Prisma (`apps/backend/src/*/data/prisma-*.ts`) belum pernah dijalankan ke PostgreSQL asli.

## Laporan

- [2026-11-24: review mobile dan backend](./2026-11-24-review.md)
- [2026-11-26: review PTG-06 tenggat patungan](./2026-11-26-review.md) (tes: `apps/backend/test/qa-due-date.e2e-spec.ts`, `apps/mobile/test/qa-due.test.ts`)
- [2026-12-22: review KLH-04 tandai ujian](./2026-12-22-review.md) (tes: `apps/backend/test/qa-exam-kind.e2e-spec.ts`, `apps/backend/src/study/data/qa-prisma-study.repositories.spec.ts`, `apps/mobile/test/qa-exam-kind.test.ts`)
- 2026-12-22: review DPT-07 lanjut anggaran bulan lalu, ringkasannya disusulkan di bagian 7 laporan 24 Des (tes: `apps/mobile/test/qa-budget-reuse.test.ts`, `apps/backend/test/qa-budget-rollover.e2e-spec.ts`)
- [2026-12-24: review PRB-05/06/07 bulan anggaran ikut server](./2026-12-24-review.md) (tes: `apps/mobile/test/qa-budget-month.test.ts`)
- [2026-12-25: review DPT-08 jatah minggu ini](./2026-12-25-review.md) (tes: `apps/backend/src/wallet/domain/qa-weekly-allowance.spec.ts`, `apps/backend/test/qa-weekly-allowance.e2e-spec.ts`, `apps/mobile/test/qa-week-allowance.test.ts`)
- [2026-12-27: review paket pengerasan keamanan 1.6.0](./2026-12-27-review.md) (tes: `apps/backend/test/qa-pmt-security.e2e-spec.ts`, `apps/backend/src/auth/domain/qa-pmt-login-attempts.spec.ts`, `apps/mobile/test/qa-refresh-pmt.test.ts`)
- [2026-12-28 (#5): review PMT-33 D3 ikut tanggal server](./2026-12-28-review-pmt33.md) (tes: `apps/mobile/test/qa-pmt33-budget-server-date.test.ts`)
- [2026-12-29 (#6): review PMT-35 dan tes pembanding](./2026-12-29-review-pmt35.md) (tes: `apps/mobile/test/qa-pmt35-cek-manual-hp.test.ts`)
- [2026-12-29 (#7): verifikasi status penutup, QA-PMT7-01 NUL di teks bebas](./2026-12-29-review-alur7.md) (tes: `apps/backend/test/qa-nul-text.e2e-spec.ts`, `apps/backend/test/db/qa-nul-text.db-spec.ts`)

## Tes di HP

- [Daftar cek manual di HP](./cek-manual-hp.md) untuk Lead PM (PMT-35), dipakai bersama `docs/cara-menjalankan.md` bagian 7.
