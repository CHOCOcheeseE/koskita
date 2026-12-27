import { useEffect, useRef, useState } from 'react';

/**
 * Bulan yang tampil di layar dengan aturan K92: kalau bulan berjalan berganti (mis. tanggal server datang
 * atau 422 bulan berganti) saat layar masih menampilkan bulan berjalan lama, layar ikut pindah.
 * Kalau pengguna sedang melihat bulan lampau lain, pilihannya tidak diubah. Dipakai D1 Dompet dan D4 Ringkasan.
 */
export function useFollowCurrentMonth(currentMonth: string, initialMonth: string = currentMonth) {
  const [month, setMonth] = useState(initialMonth);
  const lastCurrent = useRef(currentMonth);
  useEffect(() => {
    if (lastCurrent.current === currentMonth) return;
    // Bulan yang melewati bulan berjalan baru (jam HP lebih cepat dari server) juga tidak boleh tetap tampil.
    if (month === lastCurrent.current || month > currentMonth) setMonth(currentMonth);
    lastCurrent.current = currentMonth;
  }, [currentMonth, month]);
  return [month, setMonth] as const;
}
