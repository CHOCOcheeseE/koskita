import { safeText } from '../shared/text';

/**
 * Teks undangan grup untuk menu bagikan (P2/P4, K176). Nama grup lewat `safeText` (K47) supaya nama lama
 * yang berisi karakter terlarang tampil rapi. Nama yang habis setelah dirapikan tidak ditulis sama sekali.
 */
export function buildInviteMessage(groupName: string, code: string): string {
  const g = safeText(groupName);
  return g ? `Gabung grup ${g} di KosKita pakai kode ${code}` : `Gabung grup di KosKita pakai kode ${code}`;
}
