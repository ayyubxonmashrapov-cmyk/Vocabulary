/**
 * Qidiruv/taqqoslash uchun yagona normalizatsiya (Words.normalizedValue, Meanings.normalizedValue,
 * qidiruv so'rovlari, typing-quiz javoblari).
 *
 * - trim + bir nechta bo'shliqni bittaga qisqartirish + lowercase
 * - O'zbek apostrof variantlari bitta ASCII `'` ga: o' o‘ oʻ o’ o` o´ g‘ gʻ ʼ ′ → '
 *
 * Egasi: Agent D (Discovery). Boshqa agentlar faqat import qiladi.
 */
export const APOSTROPHE_VARIANTS = /[‘’ʻʼʹ`´′‛]/g;

export function normalizeText(value: string): string {
  return value
    .normalize('NFC')
    .replace(APOSTROPHE_VARIANTS, "'")
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}
