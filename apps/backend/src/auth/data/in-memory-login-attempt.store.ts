import { LoginAttemptRecord, LoginAttemptStore } from '../domain/ports';

/** Batas jumlah entri sebelum rekaman yang jendelanya sudah lewat dibuang. */
export const LOGIN_ATTEMPT_SWEEP_THRESHOLD = 10_000;

/**
 * Hitungan gagal login di memori proses (backend lokal satu proses).
 * Hilang saat restart. Tanpa timer supaya tidak menahan proses atau Jest.
 */
export class InMemoryLoginAttemptStore implements LoginAttemptStore {
  private readonly records = new Map<string, LoginAttemptRecord>();

  constructor(
    private readonly windowMs: number,
    private readonly now: () => Date = () => new Date(),
    private readonly sweepThreshold = LOGIN_ATTEMPT_SWEEP_THRESHOLD,
  ) {}

  get size(): number {
    return this.records.size;
  }

  async get(key: string): Promise<LoginAttemptRecord | null> {
    const record = this.records.get(key);
    return record ? { ...record } : null;
  }

  async set(key: string, record: LoginAttemptRecord): Promise<void> {
    this.records.set(key, { ...record });
    if (this.records.size > this.sweepThreshold) this.sweep();
  }

  async delete(key: string): Promise<void> {
    this.records.delete(key);
  }

  private sweep(): void {
    const now = this.now().getTime();
    for (const [key, record] of this.records) {
      if (record.firstFailureAt.getTime() + this.windowMs <= now) this.records.delete(key);
    }
  }
}
