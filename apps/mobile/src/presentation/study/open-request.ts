/**
 * Permintaan membuka K1 dari layar lain (Beranda) lewat param rute.
 * Tab Kuliah tetap ter-mount, jadi tiap pembukaan membawa token unik `buka`;
 * tanpa token, pembukaan kedua dengan `segmen` yang sama tidak terdeteksi.
 */
export type Segment = 'jadwal' | 'tugas';
/** Saringan K1: Semua (tanpa `kind`) atau Ujian (`kind=ujian`), K70. */
export type KindFilter = 'semua' | 'ujian';

export type OpenRequest = { segment: Segment; key: string };
export type StudyViewState = { segment: Segment; filter: KindFilter };

type RouteParam = string | string[] | undefined;

/** Param rute untuk membuka K1; `nowMs` jadi token unik tiap ketukan. */
export function studyOpenParams(segment: Segment, nowMs: number): { segmen: Segment; buka: string } {
  return { segmen: segment, buka: String(nowMs) };
}

/** Baca param rute; `null` bila tidak ada permintaan yang sah. */
export function parseOpenRequest(params: { segmen?: RouteParam; buka?: RouteParam }): OpenRequest | null {
  const segmen = params.segmen;
  if (segmen !== 'jadwal' && segmen !== 'tugas') return null;
  const token = typeof params.buka === 'string' ? params.buka : '';
  return { segment: segmen, key: `${segmen}:${token}` };
}

/** Terapkan permintaan: pindah segmen; ke Tugas selalu mulai dari saringan Semua (desain 15.3). */
export function applyOpenRequest(state: StudyViewState, request: OpenRequest): StudyViewState {
  return { segment: request.segment, filter: request.segment === 'tugas' ? 'semua' : state.filter };
}
