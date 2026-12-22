import { kindFromParam, type TaskKind } from '@/domain/study/study';

export type KindText = {
  noun: string;
  newTitle: string;
  editTitle: string;
  notFound: string;
  timeLabel: string;
  titlePlaceholder: string;
  notePlaceholder: string;
  saved: string;
  deleted: string;
};

/** Teks K3 yang ikut jenis (desain 9.8). */
export const TASK_FORM_TEXT: Record<TaskKind, KindText> = {
  tugas: {
    noun: 'tugas',
    newTitle: 'Tugas baru',
    editTitle: 'Ubah tugas',
    notFound: 'Tugas ini sudah tidak ada.',
    timeLabel: 'Deadline',
    titlePlaceholder: 'Kuis Statistika',
    notePlaceholder: 'Bab 3–4',
    saved: 'Tugas disimpan',
    deleted: 'Tugas dihapus',
  },
  ujian: {
    noun: 'ujian',
    newTitle: 'Ujian baru',
    editTitle: 'Ubah ujian',
    notFound: 'Ujian ini sudah tidak ada.',
    timeLabel: 'Waktu ujian',
    titlePlaceholder: 'UAS Kalkulus',
    notePlaceholder: 'Ruang, nomor kursi, bahan yang dibawa',
    saved: 'Ujian disimpan',
    deleted: 'Ujian dihapus',
  },
};

/** Teks netral saat jenis item belum diketahui (mode ubah tanpa param `kind`). */
export const NEUTRAL_EDIT_TEXT = { editTitle: 'Ubah item', notFound: 'Item ini sudah tidak ada.' } as const;

/**
 * Judul dan pesan 404 mode ubah selagi item belum termuat (memuat / error).
 * K1 mengirim `kind` lewat param rute; tanpa param, teks netral supaya ujian tidak tampil sebagai "tugas".
 */
export function pendingEditText(paramKind: string | string[] | undefined): { editTitle: string; notFound: string } {
  if (paramKind === undefined) return NEUTRAL_EDIT_TEXT;
  const t = TASK_FORM_TEXT[kindFromParam(paramKind)];
  return { editTitle: t.editTitle, notFound: t.notFound };
}
