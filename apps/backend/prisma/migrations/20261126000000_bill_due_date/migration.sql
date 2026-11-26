-- PTG-06a: tenggat bayar patungan (kontrak 1.2.0).
-- Kolom baru nullable tanpa default: semua tagihan lama otomatis NULL (= tanpa tenggat).

-- AlterTable
ALTER TABLE "bills" ADD COLUMN "due_date" DATE;

-- CreateIndex
-- PTG-06c Beranda dueShares dan pengingat jatuh tempo: tagihan open urut due_date lalu created_at.
CREATE INDEX "bills_status_due_date_created_at_idx" ON "bills"("status", "due_date", "created_at");
