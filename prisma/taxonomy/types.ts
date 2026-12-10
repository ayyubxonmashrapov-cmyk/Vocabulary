/**
 * Taksonomiya seed formati. Har bir til `languages/<shortCode>.ts` faylida
 * `export default` qilinadi. `position` massivdagi tartibdan olinadi (1 dan).
 * Tavsiflar (description) o'zbek tilida — admin panel o'zbekcha.
 */
export interface PartOfSpeechSeed {
  /** Shu tilning o'zida (masalan: "noun", "существительное", "ot", "名詞") */
  title: string;
  /** Qisqa belgi (≤16 belgi): "n.", "сущ.", "ot" */
  shortTitle?: string;
  /** O'zbekcha izoh */
  description: string;
}

export interface PropertySeed {
  /** ≤64 belgi, kategoriya ichida unikal */
  value: string;
  description: string;
}

export interface PropertyCategorySeed {
  /** ≤64 belgi, til ichida unikal */
  title: string;
  description: string;
  isMutuallyExclusive: boolean;
  /** Bog'lanadigan so'z turkumlari — `partsOfSpeech[].title` qiymatlari */
  partsOfSpeech: string[];
  properties: PropertySeed[];
}

export interface PronunciationCategorySeed {
  /** ≤128 belgi: "UK", "US", "Moskva me'yori", "Pinyin" ... */
  title: string;
  description: string;
}

export interface LanguageSeed {
  /** ISO 639-1: en, ru, uz, ar, de, tr, es, fr, zh, ja */
  shortCode: string;
  /** Inglizcha nom (≤64): "Russian" */
  title: string;
  /** Tilning o'zidagi nomi (≤64): "Русский" */
  nativeTitle: string;
  isRtl: boolean;
  partsOfSpeech: PartOfSpeechSeed[];
  propertyCategories: PropertyCategorySeed[];
  pronunciationCategories: PronunciationCategorySeed[];
}
