/**
 * Nemischa – o'zbekcha lug'at (qisqa boshlang'ich to'plam).
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Goethe-Institut, Goethe-Zertifikat A1: Start Deutsch 1 – Wortliste:
 *    https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf
 *  - Goethe-Institut, Goethe-Zertifikat A2 – Wortliste (2016; ko'plik va
 *    Perfekt shakllari bilan):
 *    https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf
 *  - Goethe-Institut, Goethe-Zertifikat B1 – Wortliste:
 *    https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf
 *  - Duden online (Wortart, Genus, Plural, Lautschrift, Perfektbildung):
 *    https://www.duden.de/rechtschreibung/<so'z>
 *
 * CEFR darajasi: so'z Goethe A1 ro'yxatida bo'lsa — a1; faqat A2 ro'yxatida
 * bo'lsa — a2. Konjugation Duden'dagi «starkes/schwaches/unregelmäßiges Verb»
 * belgisidan, Hilfsverb Goethe A2 ro'yxatidagi Perfekt shaklidan olindi.
 * IPA Duden «Lautschrift» (bor joyda) va Duden Aussprachewörterbuch me'yorida.
 */
import type { DictionarySeed } from '../types';

const STD = 'Standarddeutsch (Deutschland, Duden)';

const d: DictionarySeed = {
  sourceLanguage: 'de',
  targetLanguage: 'uz',
  title: "Nemischa – o'zbekcha lug'at",
  description:
    "Nemis tilining eng ko'p ishlatiladigan A1–A2 so'zlari (Goethe-Institut ro'yxatlari asosida): o'zbekcha tarjima, IPA talaffuz, grammatik belgilar va misollar bilan.",
  isActive: true,
  words: [
    {
      value: 'Haus',
      pos: 'Substantiv',
      pronunciations: [{ category: STD, value: '[haʊ̯s]' }],
      meanings: [
        {
          value: 'uy, bino',
          shortValue: 'uy',
          notes: 'das Haus, des Hauses, die Häuser',
          cefr: 'a1',
          properties: [
            { category: 'Genus', value: 'neutrum' },
            { category: 'Numerus', value: 'Singular und Plural' },
            { category: 'Pluralbildung', value: '-er' },
            { category: 'Pluralbildung', value: 'mit Umlaut' },
            { category: 'Deklination', value: 'stark' },
          ],
          examples: [
            {
              value: 'In welchem Haus wohnst du?',
              usage: 'Sen qaysi uyda yashaysan?',
            },
          ],
        },
        {
          value: 'uy (oila yashaydigan joy); «nach Hause» – uyga, «zu Hause» – uyda',
          shortValue: 'uy (xonadon)',
          cefr: 'a1',
          properties: [{ category: 'Genus', value: 'neutrum' }],
          examples: [
            {
              value: 'Ich bleibe heute zu Hause.',
              usage: 'Bugun uyda qolaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'Frau',
      pos: 'Substantiv',
      pronunciations: [{ category: STD, value: '[fraʊ̯]' }],
      meanings: [
        {
          value: 'ayol',
          shortValue: 'ayol',
          notes: 'die Frau, der Frau, die Frauen',
          cefr: 'a1',
          properties: [
            { category: 'Genus', value: 'feminin' },
            { category: 'Numerus', value: 'Singular und Plural' },
            { category: 'Pluralbildung', value: '-(e)n' },
          ],
          examples: [
            {
              value: 'Kennen Sie diese Frau?',
              usage: 'Siz bu ayolni taniysizmi?',
            },
          ],
        },
        {
          value: 'xotin, rafiqa',
          shortValue: 'xotin',
          cefr: 'a1',
          properties: [{ category: 'Genus', value: 'feminin' }],
          examples: [
            {
              value: 'Das ist meine Frau.',
              usage: 'Bu mening xotinim.',
            },
          ],
        },
        {
          value: 'xonim (familiya oldida murojaat)',
          shortValue: 'xonim',
          cefr: 'a1',
          properties: [{ category: 'Genus', value: 'feminin' }],
          examples: [
            {
              value: 'Das ist Frau Becker.',
              usage: 'Bu Bekker xonim.',
            },
          ],
        },
      ],
    },
    {
      value: 'Mann',
      pos: 'Substantiv',
      pronunciations: [{ category: STD, value: '[man]' }],
      meanings: [
        {
          value: 'erkak, kishi',
          shortValue: 'erkak',
          notes: 'der Mann, des Mann(e)s, die Männer',
          cefr: 'a1',
          properties: [
            { category: 'Genus', value: 'maskulin' },
            { category: 'Numerus', value: 'Singular und Plural' },
            { category: 'Pluralbildung', value: '-er' },
            { category: 'Pluralbildung', value: 'mit Umlaut' },
            { category: 'Deklination', value: 'stark' },
          ],
          examples: [
            {
              value: 'Der Mann dort ist mein Lehrer.',
              usage: 'Ana u yerdagi kishi mening o\'qituvchim.',
            },
          ],
        },
        {
          value: 'er (turmush o\'rtog\'i)',
          shortValue: 'er',
          cefr: 'a1',
          properties: [{ category: 'Genus', value: 'maskulin' }],
          examples: [
            {
              value: 'Mein Mann arbeitet bei der Polizei.',
              usage: 'Erim politsiyada ishlaydi.',
            },
          ],
        },
      ],
    },
    {
      value: 'Kind',
      pos: 'Substantiv',
      pronunciations: [{ category: STD, value: '[kɪnt]' }],
      meanings: [
        {
          value: 'bola, farzand',
          shortValue: 'bola',
          notes: 'das Kind, des Kind(e)s, die Kinder',
          cefr: 'a1',
          properties: [
            { category: 'Genus', value: 'neutrum' },
            { category: 'Numerus', value: 'Singular und Plural' },
            { category: 'Pluralbildung', value: '-er' },
            { category: 'Deklination', value: 'stark' },
          ],
          examples: [
            {
              value: 'Wie viele Kinder haben Sie?',
              usage: 'Nechta farzandingiz bor?',
            },
          ],
        },
      ],
    },
    {
      value: 'Ferien',
      pos: 'Substantiv',
      pronunciations: [{ category: STD, value: '[ˈfeːri̯ən]' }],
      meanings: [
        {
          value: "ta'til (maktab, universitet ta'tili)",
          shortValue: "ta'til",
          notes: 'die Ferien (faqat ko\'plik; Duden: Pluralwort)',
          cefr: 'a2',
          properties: [
            { category: 'Numerus', value: 'nur Plural (Pluraletantum)' },
          ],
          examples: [
            {
              value: 'Bald haben wir Ferien.',
              usage: "Yaqinda bizda ta'til boshlanadi.",
            },
          ],
        },
      ],
    },
    {
      value: 'gehen',
      pos: 'Verb',
      pronunciations: [{ category: STD, value: '[ˈɡeːən]' }],
      meanings: [
        {
          value: 'yurmoq, (piyoda) bormoq',
          shortValue: 'bormoq',
          notes: 'geht – ging – ist gegangen',
          cefr: 'a1',
          properties: [
            { category: 'Konjugation', value: 'unregelmäßig' },
            { category: 'Hilfsverb im Perfekt', value: 'sein' },
            { category: 'Transitivität und Reflexivität', value: 'intransitiv' },
            { category: 'Verbart', value: 'Vollverb' },
          ],
          examples: [
            {
              value: 'Ich gehe jetzt nach Hause.',
              usage: 'Men hozir uyga ketyapman.',
            },
          ],
        },
        {
          value: "(ishlar) bormoq, kechmoq; «Wie geht's?» – Qalaysiz?",
          shortValue: 'kechmoq (ahvol)',
          cefr: 'a1',
          properties: [
            { category: 'Konjugation', value: 'unregelmäßig' },
            { category: 'Transitivität und Reflexivität', value: 'unpersönlich' },
            { category: 'Verbart', value: 'Vollverb' },
          ],
          examples: [
            {
              value: "Hallo Inge! Wie geht's?",
              usage: 'Salom, Inge! Ishlaring qalay?',
            },
          ],
        },
      ],
    },
    {
      value: 'haben',
      pos: 'Verb',
      pronunciations: [{ category: STD, value: '[ˈhaːbn̩]' }],
      meanings: [
        {
          value: "ega bo'lmoq; (biror narsasi) bor bo'lmoq",
          shortValue: "ega bo'lmoq",
          notes: 'hat – hatte – hat gehabt',
          cefr: 'a1',
          properties: [
            { category: 'Konjugation', value: 'unregelmäßig' },
            { category: 'Hilfsverb im Perfekt', value: 'haben' },
            { category: 'Transitivität und Reflexivität', value: 'transitiv' },
            { category: 'Verbart', value: 'Vollverb' },
          ],
          examples: [
            {
              value: 'Ich habe ein neues Auto.',
              usage: 'Mening yangi mashinam bor.',
            },
          ],
        },
        {
          value: "Perfekt va Plusquamperfekt yasovchi yordamchi fe'l",
          shortValue: "yordamchi fe'l",
          cefr: 'a1',
          properties: [
            { category: 'Konjugation', value: 'unregelmäßig' },
            { category: 'Verbart', value: 'Hilfsverb' },
          ],
          examples: [
            {
              value: 'Ich habe meine Hausaufgaben gemacht.',
              usage: 'Men uy vazifamni bajardim.',
            },
          ],
        },
      ],
    },
    {
      value: 'anrufen',
      pos: 'Verb',
      pronunciations: [{ category: STD, value: '[ˈanruːfn̩]' }],
      meanings: [
        {
          value: "telefon qilmoq, qo'ng'iroq qilmoq",
          shortValue: "qo'ng'iroq qilmoq",
          notes: 'ruft an – rief an – hat angerufen',
          cefr: 'a1',
          properties: [
            { category: 'Konjugation', value: 'stark' },
            { category: 'Hilfsverb im Perfekt', value: 'haben' },
            { category: 'Trennbarkeit', value: 'trennbar' },
            { category: 'Transitivität und Reflexivität', value: 'transitiv' },
            { category: 'Kasusrektion', value: 'Akkusativ' },
          ],
          examples: [
            {
              value: 'Kann ich Sie heute Abend anrufen?',
              usage: "Sizga bugun kechqurun qo'ng'iroq qilsam bo'ladimi?",
            },
          ],
        },
      ],
    },
    {
      value: 'gut',
      pos: 'Adjektiv',
      pronunciations: [{ category: STD, value: '[ɡuːt]' }],
      meanings: [
        {
          value: "yaxshi, a'lo",
          shortValue: 'yaxshi',
          notes: 'gut – besser – am besten',
          cefr: 'a1',
          properties: [{ category: 'Komparation', value: 'unregelmäßig' }],
          examples: [
            {
              value: 'Das finde ich gut.',
              usage: 'Menimcha, bu yaxshi.',
            },
          ],
        },
      ],
    },
    {
      value: 'schlecht',
      pos: 'Adjektiv',
      pronunciations: [{ category: STD, value: '[ʃlɛçt]' }],
      meanings: [
        {
          value: 'yomon',
          shortValue: 'yomon',
          cefr: 'a1',
          properties: [{ category: 'Komparation', value: 'regelmäßig' }],
          examples: [
            {
              value: 'Das Wetter ist heute schlecht.',
              usage: 'Bugun havo yomon.',
            },
          ],
        },
        {
          value: "«mir ist schlecht» – ko'nglim aynayapti, o'zimni yomon his qilyapman",
          shortValue: "ko'ngli aynigan",
          cefr: 'a1',
          examples: [
            {
              value: 'Mir ist schlecht!',
              usage: "Ko'nglim aynayapti!",
            },
          ],
        },
      ],
    },
    {
      value: 'heute',
      pos: 'Adverb',
      pronunciations: [{ category: STD, value: '[ˈhɔɪ̯tə]' }],
      meanings: [
        {
          value: 'bugun',
          shortValue: 'bugun',
          cefr: 'a1',
          properties: [{ category: 'Adverbart', value: 'temporal' }],
          examples: [
            {
              value: 'Ich habe heute keine Zeit.',
              usage: "Bugun vaqtim yo'q.",
            },
          ],
        },
      ],
    },
    {
      value: 'mit',
      pos: 'Präposition',
      pronunciations: [{ category: STD, value: '[mɪt]' }],
      meanings: [
        {
          value: 'bilan (birgalikda)',
          shortValue: 'bilan',
          cefr: 'a1',
          properties: [{ category: 'Kasusrektion', value: 'Dativ' }],
          examples: [
            {
              value: 'Trinken Sie den Kaffee mit Milch?',
              usage: 'Qahvani sut bilan ichasizmi?',
            },
          ],
        },
        {
          value: 'bilan, orqali (transport vositasi)',
          shortValue: 'bilan (transport)',
          cefr: 'a1',
          properties: [{ category: 'Kasusrektion', value: 'Dativ' }],
          examples: [
            {
              value: 'Er kommt mit dem Auto.',
              usage: 'U mashinada keladi.',
            },
          ],
        },
      ],
    },
    {
      value: 'weil',
      pos: 'Konjunktion',
      pronunciations: [{ category: STD, value: '[vaɪ̯l]' }],
      meanings: [
        {
          value: "chunki, ...gani uchun (sabab ergash gapi; fe'l gap oxiriga o'tadi)",
          shortValue: 'chunki',
          cefr: 'a2',
          properties: [{ category: 'Konjunktionsart', value: 'unterordnend' }],
          examples: [
            {
              value: 'Ich kann nicht kommen, weil ich arbeiten muss.',
              usage: 'Kela olmayman, chunki ishlashim kerak.',
            },
          ],
        },
      ],
    },
    {
      value: 'hallo',
      pos: 'Interjektion',
      pronunciations: [
        { category: STD, value: '[ˈhalo]' },
        { category: STD, value: '[haˈloː]' },
      ],
      meanings: [
        {
          value: 'salom (norasmiy salomlashish; telefonda «allo»)',
          shortValue: 'salom',
          cefr: 'a1',
          examples: [
            {
              value: 'Hallo, wie heißt du?',
              usage: 'Salom, isming nima?',
            },
          ],
        },
      ],
    },
  ],
  relations: [
    { from: 'gut', to: 'schlecht', type: 'antonym' },
    { from: 'Mann', to: 'Frau', type: 'related', note: 'erkak – ayol; er – xotin' },
    { from: 'Kind', to: 'Frau', type: 'related', note: 'oila a\'zolari' },
    { from: 'Haus', to: 'Kind', type: 'related', note: 'oila, xonadon' },
  ],
};

export default d;
