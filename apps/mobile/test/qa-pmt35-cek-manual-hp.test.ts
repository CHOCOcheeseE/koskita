// QA PMT-35: penjaga daftar cek manual di HP (docs/qa/cek-manual-hp.md).
// Teks dalam «…» di daftar cek adalah "hasil yang diharapkan" yang dicari Lead PM di layar.
// Kalau teks aplikasi berubah tanpa daftar cek ikut diperbarui, tes ini merah.

declare const __dirname: string;

// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs') as {
  readFileSync: (p: string, e: string) => string;
  readdirSync: (p: string, o: { withFileTypes: true }) => { name: string; isDirectory: () => boolean }[];
  existsSync: (p: string) => boolean;
};
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path') as { join: (...p: string[]) => string };

const ROOT = path.join(__dirname, '..', '..', '..');
const CHECKLIST = path.join(ROOT, 'docs', 'qa', 'cek-manual-hp.md');
const SRC = path.join(__dirname, '..', 'src');

function readSources(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...readSources(full));
    else if (/\.tsx?$/.test(entry.name) && entry.name !== 'schema.d.ts') out.push(fs.readFileSync(full, 'utf8'));
  }
  return out;
}

const doc = fs.readFileSync(CHECKLIST, 'utf8');
const source = readSources(SRC).join('\n');

/** Semua teks «…» di daftar cek, dipecah di placeholder `{…}`, hanya potongan bermakna (≥ 3 karakter). */
function quotedFragments(): string[] {
  const quotes = Array.from(doc.matchAll(/«([^»]+)»/g), (m) => m[1]);
  const fragments = quotes.flatMap((q) => q.split(/\{[^}]*\}/g)).filter((f) => f.trim().length >= 3);
  return Array.from(new Set(fragments));
}

describe('PMT-35: docs/qa/cek-manual-hp.md', () => {
  it('berkas ada di nama persis yang dirujuk cara-menjalankan 7.7', () => {
    expect(fs.existsSync(CHECKLIST)).toBe(true);
    const guide = fs.readFileSync(path.join(ROOT, 'docs', 'cara-menjalankan.md'), 'utf8');
    expect(guide).toContain('docs/qa/cek-manual-hp.md');
  });

  it('memuat 12 kelompok wajib K-1 s.d. K-12', () => {
    const missing = Array.from({ length: 12 }, (_, i) => `### K-${i + 1} ·`).filter((h) => !doc.includes(h));
    expect(missing).toEqual([]);
  });

  it('ID HP-xx wajib unik dan tiap baris butir punya kolom hasil lolos/gagal', () => {
    const rows = doc.split('\n').filter((l) => /^\| HP-(\d{2}|O\d) \|/.test(l));
    const ids = rows.map((l) => l.split('|')[1].trim());
    expect(new Set(ids).size).toBe(ids.length);
    expect(rows.filter((l) => !l.includes('`[ ] lolos  [ ] gagal`'))).toEqual([]);
    expect(ids.filter((id) => /^HP-\d{2}$/.test(id)).length >= 50).toBe(true);
  });

  it('setiap teks «…» yang diharapkan benar-benar ada di kode mobile', () => {
    const fragments = quotedFragments();
    expect(fragments.length >= 60).toBe(true);
    expect(fragments.filter((f) => !source.includes(f))).toEqual([]);
  });

  it('K-11 paling akhir, K-10 diakhiri pengingat tanggal otomatis, K-9 tidak memakai "Halo, {nama}"', () => {
    const order = ['### K-1 ·', '### K-2 ·', '### K-3 ·', '### K-5 ·', '### K-6 ·', '### K-4 ·', '### K-9 ·', '### K-8 ·', '### K-7 ·', '### K-10 ·', '### K-12 ·', '### K-11 ·'];
    const positions = order.map((h) => doc.indexOf(h));
    expect(positions.every((p, i) => i === 0 || p > positions[i - 1])).toBe(true);
    const k10 = doc.slice(doc.indexOf('### K-10 ·'), doc.indexOf('### K-12 ·'));
    expect(k10).toContain('Kembalikan tanggal dan waktu otomatis');
    const k9 = doc.slice(doc.indexOf('### K-9 ·'), doc.indexOf('### K-4 · Patungan bagian 2'));
    expect(k9.includes('Halo, ')).toBe(false);
  });

  it('cara melapor melarang menempel rahasia, dan tidak ada langkah yang menyuruh membuka .env', () => {
    const report = doc.slice(doc.indexOf('## F.'));
    expect(report).toContain('JWT_ACCESS_SECRET');
    expect(report).toContain('Jangan pernah');
    expect(report).toContain('npm run doctor');
    const steps = doc.slice(doc.indexOf('## C.'), doc.indexOf('## F.'));
    expect(/buka .*\.env|edit .*\.env|ubah .*\.env/i.test(steps)).toBe(false);
  });
});
