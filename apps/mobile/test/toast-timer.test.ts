import { createToastTimer, TOAST_DEFAULT_MS, TOAST_LONG_MS } from '../src/shared/ui/toast-duration';

// QA-PMT27-01: logika timer `ToastProvider.show` (feedback.tsx) dengan timer palsu.
// `visible` meniru state `message` di ToastProvider: true saat show, false saat timer memanggil hide.

function toast() {
  let visible = false;
  const timer = createToastTimer(() => {
    visible = false;
  });
  return {
    show(options?: { durationMs?: number }) {
      visible = true;
      timer.start(options);
    },
    cancel: () => timer.cancel(),
    visible: () => visible,
  };
}

describe('QA-PMT27-01: timer toast', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('tanpa opsi → masih tampil di 2999 ms, hilang di 3000 ms', () => {
    const t = toast();
    t.show();
    jest.advanceTimersByTime(TOAST_DEFAULT_MS - 1);
    expect(t.visible()).toBe(true);
    jest.advanceTimersByTime(1);
    expect(t.visible()).toBe(false);
  });

  it('TOAST_LONG_MS → masih tampil di 3000 ms, hilang di 6000 ms', () => {
    const t = toast();
    t.show({ durationMs: TOAST_LONG_MS });
    jest.advanceTimersByTime(3000);
    expect(t.visible()).toBe(true);
    jest.advanceTimersByTime(2999);
    expect(t.visible()).toBe(true);
    jest.advanceTimersByTime(1);
    expect(t.visible()).toBe(false);
  });

  it('toast baru menggantikan yang lama: timer lama tidak menyembunyikan toast baru', () => {
    const t = toast();
    t.show();
    jest.advanceTimersByTime(2000);
    t.show({ durationMs: TOAST_LONG_MS });
    jest.advanceTimersByTime(1000); // 3000 ms sejak toast pertama
    expect(t.visible()).toBe(true);
    jest.advanceTimersByTime(5000); // 6000 ms sejak toast kedua
    expect(t.visible()).toBe(false);
  });

  it('cancel (unmount) → hide tidak pernah dipanggil', () => {
    const t = toast();
    t.show();
    t.cancel();
    jest.advanceTimersByTime(10_000);
    expect(t.visible()).toBe(true);
  });
});
