/**
 * Lug'at seed formati. Har bir lug'at `data/<manba>-<maqsad>.ts` faylida
 * `export default` qilinadi (masalan `en-uz.ts`).
 *
 * Barcha nomlar (so'z turkumi, talaffuz va xususiyat kategoriyalari) bazadagi
 * taksonomiyadagi `title`/`value` bilan AYNAN mos bo'lishi kerak
 * (qarang: prisma/taxonomy/languages/<til>.ts). Runner buni bazaga qarab tekshiradi.
 */
export type Cefr = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

export interface ExampleSeed {
  /** Manba tilidagi gap */
  value: string;
  /** O'zbekcha tarjimasi (Example.usage) */
  usage: string;
}

export interface MeaningSeed {
  /** O'zbekcha ma'no/tarjima (to'liq) */
  value: string;
  /** Qisqa tarjima (≤128), ro'yxatlarda ko'rinadi */
  shortValue?: string;
  /** Qo'shimcha izoh (o'zbekcha) */
  notes?: string;
  cefr?: Cefr;
  /** Xususiyatlar: kategoriya title + qiymat value (taksonomiyadan aynan) */
  properties?: { category: string; value: string }[];
  examples?: ExampleSeed[];
}

export interface WordSeed {
  /** Bosh so'z (≤128), manba tilining odatiy yozuvida */
  value: string;
  /** So'z turkumi — taksonomiyadagi PartOfSpeech.title aynan */
  pos: string;
  /** category = PronunciationCategory.title aynan; value ≤128 */
  pronunciations?: { category: string; value: string }[];
  meanings: MeaningSeed[];
}

export interface RelationSeed {
  from: string;
  /** Bir xil yozuvli so'z bir nechta turkumda bo'lsa — aniqlashtirish */
  fromPos?: string;
  to: string;
  toPos?: string;
  type: 'synonym' | 'antonym' | 'related' | 'idiom' | 'phrasal_verb';
  note?: string;
}

export interface DictionarySeed {
  /** Language.shortCode */
  sourceLanguage: string;
  targetLanguage: string;
  /** ≤128 */
  title: string;
  description: string;
  isActive: boolean;
  words: WordSeed[];
  /** synonym/antonym/related ikki tomonlama (A→B va B→A) saqlanadi */
  relations?: RelationSeed[];
}
