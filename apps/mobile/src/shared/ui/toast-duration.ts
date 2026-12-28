/** Lama tampil toast biasa (desain bagian 7 `Toast`). */
export const TOAST_DEFAULT_MS = 3000;

/** Lama tampil dua toast `422` yang membawa kabar angka belum tersimpan (desain 23.4, K174). */
export const TOAST_LONG_MS = 6000;

/** Tanpa opsi, atau `durationMs` tidak lebih dari 0: `TOAST_DEFAULT_MS`. */
export function toastDurationMs(options?: { durationMs?: number }): number {
  const ms = options?.durationMs;
  return typeof ms === 'number' && ms > 0 ? ms : TOAST_DEFAULT_MS;
}

/**
 * Timer sembunyi toast (QA-PMT27-01). `start` membatalkan timer lama (toast baru menggantikan yang lama,
 * desain 23.4) lalu memanggil `hide` setelah `toastDurationMs(options)`. `cancel` untuk unmount.
 */
export function createToastTimer(hide: () => void) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const cancel = () => {
    if (timer) clearTimeout(timer);
    timer = null;
  };
  return {
    start(options?: { durationMs?: number }) {
      cancel();
      timer = setTimeout(() => {
        timer = null;
        hide();
      }, toastDurationMs(options));
    },
    cancel,
  };
}
