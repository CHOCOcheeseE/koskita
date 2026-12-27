// Env tetap untuk tes. Tidak membaca .env supaya hasil tes sama di semua mesin.
// Batas laju dinaikkan supaya tes biasa tidak kena 429; tes batas menurunkannya di berkasnya sendiri.
process.env.JWT_ACCESS_SECRET = 'rahasia-tes-lokal-yang-panjangnya-lebih-dari-32-karakter';
process.env.ACCESS_TOKEN_TTL_SECONDS = '900';
process.env.REFRESH_TOKEN_TTL_DAYS = '30';
process.env.AUTH_THROTTLE_LIMIT = process.env.AUTH_THROTTLE_LIMIT ?? '1000';
process.env.AUTH_THROTTLE_TTL_MS = '60000';
process.env.JOIN_THROTTLE_LIMIT = process.env.JOIN_THROTTLE_LIMIT ?? '1000';
process.env.JOIN_THROTTLE_TTL_MS = '60000';
process.env.REFRESH_THROTTLE_LIMIT = process.env.REFRESH_THROTTLE_LIMIT ?? '1000';
process.env.REFRESH_THROTTLE_TTL_MS = '60000';
process.env.BILL_THROTTLE_LIMIT = process.env.BILL_THROTTLE_LIMIT ?? '1000';
process.env.BILL_THROTTLE_TTL_MS = '600000';
process.env.LOGIN_EMAIL_MAX_FAILURES = process.env.LOGIN_EMAIL_MAX_FAILURES ?? '1000';
process.env.LOGIN_EMAIL_WINDOW_MS = '900000';
// Kosong = origin bawaan lokal (http://localhost:8081, http://127.0.0.1:8081).
process.env.CORS_ORIGINS = process.env.CORS_ORIGINS ?? '';
// bcrypt cost rendah hanya untuk tes supaya cepat; produksi tetap 10.
process.env.BCRYPT_ROUNDS = '4';
process.env.DATABASE_URL = process.env.DATABASE_URL ?? 'postgresql://tes:tes@localhost:5432/tes';
