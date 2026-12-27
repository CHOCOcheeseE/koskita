import { applyDecorators, CanActivate, Injectable, Type, UseGuards } from '@nestjs/common';
import { SkipThrottle, ThrottlerGuard } from '@nestjs/throttler';

/** Semua bucket throttler yang terdaftar di AppModule. Tambah bucket baru di sini juga. */
export const THROTTLE_BUCKETS = ['default', 'join', 'refresh', 'bill'] as const;
export type ThrottleBucket = (typeof THROTTLE_BUCKETS)[number];

/**
 * Pasang satu bucket throttler pada rute. ThrottlerGuard menjalankan semua bucket terdaftar
 * kecuali di-skip, jadi bucket lain selalu di-skip di sini supaya tidak ikut menghitung.
 */
export function RateLimit(bucket: ThrottleBucket, guard: Type<CanActivate> = ThrottlerGuard): MethodDecorator & ClassDecorator {
  const skip = Object.fromEntries(THROTTLE_BUCKETS.filter((b) => b !== bucket).map((b) => [b, true]));
  return applyDecorators(UseGuards(guard), SkipThrottle(skip));
}

/** Throttler per pengguna masuk (`user:<id>`). Jatuh ke IP bila belum ada pengguna, jadi batas tidak pernah terlewat. */
@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  protected override async getTracker(req: Record<string, unknown>): Promise<string> {
    const user = req.user as { id?: unknown } | undefined;
    if (user && typeof user.id === 'string') return `user:${user.id}`;
    return super.getTracker(req);
  }
}
