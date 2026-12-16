-- PRB-03: bagian Rp0 tidak pernah ditagih (kontrak 1.3.0, arsitektur 13.5 / K53).
-- Migrasi data saja: tidak ada DDL, schema.prisma tidak berubah.
-- Idempoten: dijalankan dua kali, langkah 1 dan 2 tidak menemukan baris lagi.
-- Tidak menyentuh bagian > Rp0 dan tidak pernah membuka ulang tagihan settled.
-- updated_at diisi manual karena @updatedAt diisi Prisma Client, bukan oleh database.

-- Langkah 1: bagian Rp0 yang masih belum_bayar / menunggu_konfirmasi menjadi lunas.
-- Bagian milik pembayar sudah lunas sejak dibuat, jadi syarat amount = 0 sudah cukup.
UPDATE "bill_shares"
SET "status" = 'lunas',
    "updated_at" = CURRENT_TIMESTAMP
WHERE "amount" = 0
  AND "status" IN ('belum_bayar', 'menunggu_konfirmasi');

-- Langkah 2: tagihan open yang semua bagiannya kini lunas menjadi settled (aturan N6).
-- Syarat EXISTS menjaga tagihan tanpa baris bagian (seharusnya tidak ada) agar tidak ikut tertutup.
UPDATE "bills" AS b
SET "status" = 'settled',
    "updated_at" = CURRENT_TIMESTAMP
WHERE b."status" = 'open'
  AND EXISTS (
    SELECT 1 FROM "bill_shares" AS s WHERE s."bill_id" = b."id"
  )
  AND NOT EXISTS (
    SELECT 1 FROM "bill_shares" AS s
    WHERE s."bill_id" = b."id"
      AND s."status" <> 'lunas'
  );
