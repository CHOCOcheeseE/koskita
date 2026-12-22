-- KLH-04: tandai ujian (kontrak 1.4.0, arsitektur K66).
-- Kolom baru NOT NULL dengan DEFAULT 'tugas': semua baris lama otomatis jadi tugas tanpa skrip data.
-- PostgreSQL 11+ menyimpan default konstan di metadata, jadi tabel tidak ditulis ulang.

-- CreateEnum
CREATE TYPE "TaskKind" AS ENUM ('tugas', 'ujian');

-- AlterTable
ALTER TABLE "study_tasks" ADD COLUMN "kind" "TaskKind" NOT NULL DEFAULT 'tugas';
