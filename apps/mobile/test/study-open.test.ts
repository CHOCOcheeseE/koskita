import { homeUpcomingTasks } from '../src/domain/study/study';
import {
  applyOpenRequest,
  parseOpenRequest,
  studyOpenParams,
  type OpenRequest,
  type StudyViewState,
} from '../src/presentation/study/open-request';
import { NEUTRAL_EDIT_TEXT, pendingEditText } from '../src/presentation/study/task-form-text';

/**
 * Tiru alur StudyScreen: tab Kuliah tetap ter-mount, param rute berganti tiap kali dibuka dari Beranda.
 * Permintaan hanya diterapkan bila `key`-nya beda dari yang terakhir dilihat.
 */
function simulate(start: StudyViewState, steps: ({ open: Record<string, string> } | { user: Partial<StudyViewState> })[]) {
  let state = start;
  let seen: string | null = null;
  for (const step of steps) {
    if ('user' in step) {
      state = { ...state, ...step.user };
      continue;
    }
    const req: OpenRequest | null = parseOpenRequest(step.open);
    if (req && req.key !== seen) {
      seen = req.key;
      state = applyOpenRequest(state, req);
    }
  }
  return state;
}

describe('buka K1 dari Beranda (QA-K1, desain 15.3)', () => {
  it('param berisi segmen dan token unik dari waktu', () => {
    expect(studyOpenParams('tugas', 1766000000000)).toEqual({ segmen: 'tugas', buka: '1766000000000' });
  });

  it('segmen tidak dikenal atau kosong diabaikan', () => {
    expect(parseOpenRequest({})).toBeNull();
    expect(parseOpenRequest({ segmen: 'patungan', buka: '1' })).toBeNull();
    expect(parseOpenRequest({ segmen: ['tugas'], buka: '1' })).toBeNull();
  });

  it('token berbeda menghasilkan key berbeda walau segmen sama', () => {
    const a = parseOpenRequest(studyOpenParams('tugas', 1));
    const b = parseOpenRequest(studyOpenParams('tugas', 2));
    expect(a?.key).not.toEqual(b?.key);
  });

  it('ke Tugas selalu reset saringan ke Semua; ke Jadwal saringan tetap', () => {
    expect(applyOpenRequest({ segment: 'tugas', filter: 'ujian' }, { segment: 'tugas', key: 'x' })).toEqual({
      segment: 'tugas',
      filter: 'semua',
    });
    expect(applyOpenRequest({ segment: 'tugas', filter: 'ujian' }, { segment: 'jadwal', key: 'y' })).toEqual({
      segment: 'jadwal',
      filter: 'ujian',
    });
  });

  it('pembukaan kedua dari Beranda dengan segmen=tugas tetap kembali ke Semua', () => {
    const end = simulate({ segment: 'jadwal', filter: 'semua' }, [
      { open: studyOpenParams('tugas', 1000) },
      { user: { filter: 'ujian' } },
      { open: studyOpenParams('tugas', 2000) },
    ]);
    expect(end).toEqual({ segment: 'tugas', filter: 'semua' });
  });

  it('pembukaan kedua juga mengembalikan segmen bila pengguna sudah pindah ke Jadwal', () => {
    const end = simulate({ segment: 'jadwal', filter: 'semua' }, [
      { open: studyOpenParams('tugas', 1000) },
      { user: { segment: 'jadwal', filter: 'ujian' } },
      { open: studyOpenParams('tugas', 2000) },
    ]);
    expect(end).toEqual({ segment: 'tugas', filter: 'semua' });
  });

  it('render ulang dengan param yang sama tidak menimpa pilihan pengguna', () => {
    const params = studyOpenParams('tugas', 1000);
    const end = simulate({ segment: 'jadwal', filter: 'semua' }, [{ open: params }, { user: { filter: 'ujian' } }, { open: params }]);
    expect(end).toEqual({ segment: 'tugas', filter: 'ujian' });
  });
});

describe('judul K3 selagi memuat atau error (QA-K2)', () => {
  it('dari K1 dengan kind=ujian memakai teks ujian', () => {
    expect(pendingEditText('ujian')).toEqual({ editTitle: 'Ubah ujian', notFound: 'Ujian ini sudah tidak ada.' });
  });
  it('dari K1 dengan kind=tugas memakai teks tugas', () => {
    expect(pendingEditText('tugas')).toEqual({ editTitle: 'Ubah tugas', notFound: 'Tugas ini sudah tidak ada.' });
  });
  it('tanpa param kind memakai teks netral, bukan "tugas"', () => {
    expect(pendingEditText(undefined)).toEqual(NEUTRAL_EDIT_TEXT);
    expect(/tugas|ujian/i.test(NEUTRAL_EDIT_TEXT.editTitle)).toBe(false);
  });
  it('param tidak dikenal jatuh ke tugas sesuai K71', () => {
    expect(pendingEditText('UJIAN').editTitle).toBe('Ubah tugas');
  });
});

describe('Tugas terdekat di Beranda (QA-K3)', () => {
  const NOW = '2026-12-17T03:00:00.000Z';
  const t = (id: string, kind: 'tugas' | 'ujian', deadline: string) => ({ id, kind, status: 'belum' as const, deadline });

  it('membuang ujian yang sudah lewat dari cache basi, tugas terlambat tetap tampil', () => {
    const items = [
      t('a', 'tugas', '2026-12-16T16:59:00Z'),
      t('b', 'ujian', '2026-12-17T02:59:00Z'),
      t('c', 'ujian', '2026-12-18T01:00:00Z'),
    ];
    expect(homeUpcomingTasks(items, NOW).map((x) => x.id)).toEqual(['a', 'c']);
  });

  it('semua ujian lewat menghasilkan daftar kosong (keadaan kosong B1)', () => {
    expect(homeUpcomingTasks([t('b', 'ujian', '2026-12-16T06:00:00Z')], NOW)).toEqual([]);
  });
});
