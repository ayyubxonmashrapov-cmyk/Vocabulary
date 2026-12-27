/**
 * Fransuzcha – o'zbekcha lug'at (qisqa boshlang'ich to'plam).
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - FLELex / Beacco (CEFRLex, UCLouvain CENTAL): Beacco va boshq.
 *    «Niveau A1/A2/B1… pour le français» referensiallari bilan FLELex chastota
 *    ma'lumotlari birlashtirilgan CEFR darajali leksikon (Pintard & François,
 *    READI 2020): https://cental.uclouvain.be/cefrlex/flelex/download/
 *    (FleLex_TT_Beacco.tsv, «level» ustuni)
 *  - Wiktionnaire (fransuzcha Vikilug'at) — rod, IPA:
 *    https://fr.wiktionary.org/wiki/<so'z>
 *  - Le Petit Robert belgilari (n. m., v. tr., v. intr., loc. conj.) —
 *    taksonomiya fayliga qarang.
 *
 * CEFR darajasi: lemma uchun FLELex/Beacco «level» qiymati. Ko'p ma'noli
 * so'zlarda qo'shimcha ma'no darajasi lemma darajasidan past qo'yilmagan.
 * IPA «Français de référence (France)» me'yorida (Wiktionnaire bilan solishtirildi).
 */
import type { DictionarySeed } from '../types';

const STD = 'Français de référence (France)';

const d: DictionarySeed = {
  sourceLanguage: 'fr',
  targetLanguage: 'uz',
  title: "Fransuzcha – o'zbekcha lug'at",
  description:
    "Fransuz tilining asosiy A1–B1 so'zlari (FLELex/Beacco CEFR leksikoni asosida): o'zbekcha tarjima, IPA talaffuz, grammatik belgilar va misollar bilan.",
  isActive: true,
  words: [
    {
      value: 'maison',
      pos: 'nom',
      pronunciations: [{ category: STD, value: '[mɛzɔ̃]' }],
      meanings: [
        {
          value: 'uy',
          shortValue: 'uy',
          notes: 'une maison, des maisons',
          cefr: 'a1',
          properties: [
            { category: 'Genre', value: 'féminin' },
            { category: 'Nombre', value: 'singulier et pluriel' },
          ],
          examples: [
            {
              value: 'Nous habitons dans une petite maison.',
              usage: 'Biz kichkina uyda yashaymiz.',
            },
          ],
        },
        {
          value: "«à la maison» – uyda, uyga",
          shortValue: 'uyda / uyga',
          cefr: 'a1',
          properties: [{ category: 'Genre', value: 'féminin' }],
          examples: [
            {
              value: 'Ce soir, je reste à la maison.',
              usage: 'Bugun kechqurun uyda qolaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'femme',
      pos: 'nom',
      pronunciations: [{ category: STD, value: '[fam]' }],
      meanings: [
        {
          value: 'ayol',
          shortValue: 'ayol',
          cefr: 'a1',
          properties: [
            { category: 'Genre', value: 'féminin' },
            { category: 'Nombre', value: 'singulier et pluriel' },
          ],
          examples: [
            {
              value: 'Cette femme est médecin.',
              usage: 'Bu ayol shifokor.',
            },
          ],
        },
        {
          value: 'xotin, rafiqa',
          shortValue: 'xotin',
          cefr: 'a1',
          properties: [{ category: 'Genre', value: 'féminin' }],
          examples: [
            {
              value: 'Je vous présente ma femme.',
              usage: 'Sizni xotinim bilan tanishtiraman.',
            },
          ],
        },
      ],
    },
    {
      value: 'homme',
      pos: 'nom',
      pronunciations: [{ category: STD, value: '[ɔm]' }],
      meanings: [
        {
          value: 'erkak, kishi',
          shortValue: 'erkak',
          cefr: 'a1',
          properties: [
            { category: 'Genre', value: 'masculin' },
            { category: 'Nombre', value: 'singulier et pluriel' },
          ],
          examples: [
            {
              value: 'Un homme attend devant la porte.',
              usage: 'Eshik oldida bir kishi kutib turibdi.',
            },
          ],
        },
        {
          value: 'inson, odam (umuman)',
          shortValue: 'inson',
          cefr: 'a2',
          properties: [{ category: 'Genre', value: 'masculin' }],
          examples: [
            {
              value: "L'homme a besoin d'eau pour vivre.",
              usage: "Inson yashashi uchun suvga muhtoj.",
            },
          ],
        },
      ],
    },
    {
      value: 'emploi',
      pos: 'nom',
      pronunciations: [{ category: STD, value: '[ɑ̃plwa]' }],
      meanings: [
        {
          value: 'ish joyi, ish (lavozim)',
          shortValue: 'ish (joyi)',
          cefr: 'a2',
          properties: [
            { category: 'Genre', value: 'masculin' },
            { category: 'Nombre', value: 'singulier et pluriel' },
          ],
          examples: [
            {
              value: 'Mon frère cherche un emploi à Lyon.',
              usage: 'Akam Liondan ish qidiryapti.',
            },
          ],
        },
        {
          value: "«emploi du temps» – dars (ish) jadvali",
          shortValue: 'jadval',
          cefr: 'a2',
          properties: [{ category: 'Genre', value: 'masculin' }],
          examples: [
            {
              value: 'Mon emploi du temps est très chargé cette semaine.',
              usage: "Bu hafta jadvalim juda tig'iz.",
            },
          ],
        },
      ],
    },
    {
      value: 'avenir',
      pos: 'nom',
      pronunciations: [{ category: STD, value: '[av(ə)niʁ]' }],
      meanings: [
        {
          value: 'kelajak',
          shortValue: 'kelajak',
          cefr: 'b1',
          properties: [
            { category: 'Genre', value: 'masculin' },
            { category: 'Nombre', value: 'singulier uniquement' },
          ],
          examples: [
            {
              value: "Personne ne connaît l'avenir.",
              usage: 'Kelajakni hech kim bilmaydi.',
            },
          ],
        },
      ],
    },
    {
      value: 'être',
      pos: 'verbe',
      pronunciations: [{ category: STD, value: '[ɛtʁ]' }],
      meanings: [
        {
          value: "bo'lmoq (bog'lama fe'l); ...dir",
          shortValue: "bo'lmoq",
          notes: 'je suis, tu es, il est, nous sommes, vous êtes, ils sont; passé composé: j\'ai été',
          cefr: 'a1',
          properties: [
            { category: 'Groupe verbal', value: '3e groupe' },
            { category: 'Auxiliaire', value: 'avoir' },
          ],
          examples: [
            {
              value: 'Je suis étudiant.',
              usage: 'Men talabaman.',
            },
          ],
        },
        {
          value: "harakat fe'llari va pronominal fe'llarning murakkab zamonlarini yasovchi yordamchi fe'l",
          shortValue: "yordamchi fe'l",
          cefr: 'a1',
          properties: [{ category: 'Groupe verbal', value: '3e groupe' }],
          examples: [
            {
              value: 'Elle est partie hier.',
              usage: 'U kecha ketdi.',
            },
          ],
        },
      ],
    },
    {
      value: 'aller',
      pos: 'verbe',
      pronunciations: [{ category: STD, value: '[ale]' }],
      meanings: [
        {
          value: 'bormoq',
          shortValue: 'bormoq',
          notes: 'je vais, tu vas, il va, nous allons, vous allez, ils vont',
          cefr: 'a1',
          properties: [
            { category: 'Groupe verbal', value: '3e groupe' },
            { category: 'Auxiliaire', value: 'être' },
            { category: 'Transitivité', value: 'intransitif' },
          ],
          examples: [
            {
              value: 'Je vais au travail en bus.',
              usage: 'Men ishga avtobusda boraman.',
            },
          ],
        },
        {
          value: "(ahvol) bo'lmoq; «Ça va ?» – Ishlar yaxshimi?",
          shortValue: 'ahvoli (yaxshi/yomon)',
          cefr: 'a1',
          properties: [
            { category: 'Groupe verbal', value: '3e groupe' },
            { category: 'Transitivité', value: 'intransitif' },
          ],
          examples: [
            {
              value: 'Bonjour, comment allez-vous ?',
              usage: 'Assalomu alaykum, ahvolingiz qanday?',
            },
          ],
        },
      ],
    },
    {
      value: 'finir',
      pos: 'verbe',
      pronunciations: [{ category: STD, value: '[finiʁ]' }],
      meanings: [
        {
          value: 'tugatmoq',
          shortValue: 'tugatmoq',
          notes: 'je finis, nous finissons; j\'ai fini',
          cefr: 'a1',
          properties: [
            { category: 'Groupe verbal', value: '2e groupe' },
            { category: 'Auxiliaire', value: 'avoir' },
            { category: 'Transitivité', value: 'transitif direct' },
          ],
          examples: [
            {
              value: "J'ai fini mes devoirs.",
              usage: 'Men uy vazifalarimni tugatdim.',
            },
          ],
        },
        {
          value: 'tugamoq',
          shortValue: 'tugamoq',
          cefr: 'a1',
          properties: [
            { category: 'Groupe verbal', value: '2e groupe' },
            { category: 'Auxiliaire', value: 'avoir' },
            { category: 'Transitivité', value: 'intransitif' },
          ],
          examples: [
            {
              value: 'Le cours finit à midi.',
              usage: 'Dars tushda tugaydi.',
            },
          ],
        },
      ],
    },
    {
      value: 'bon',
      pos: 'adjectif',
      pronunciations: [{ category: STD, value: '[bɔ̃]' }],
      meanings: [
        {
          value: 'yaxshi',
          shortValue: 'yaxshi',
          notes: 'bon, bonne; qiyosiy daraja: meilleur',
          cefr: 'a1',
          examples: [
            {
              value: "C'est un bon livre.",
              usage: 'Bu yaxshi kitob.',
            },
          ],
        },
        {
          value: 'mazali',
          shortValue: 'mazali',
          cefr: 'a1',
          examples: [
            {
              value: 'Ce gâteau est très bon.',
              usage: 'Bu tort juda mazali.',
            },
          ],
        },
      ],
    },
    {
      value: 'mauvais',
      pos: 'adjectif',
      pronunciations: [{ category: STD, value: '[mɔvɛ]' }],
      meanings: [
        {
          value: 'yomon',
          shortValue: 'yomon',
          notes: 'mauvais, mauvaise',
          cefr: 'a1',
          examples: [
            {
              value: "Il fait mauvais aujourd'hui.",
              usage: 'Bugun havo yomon.',
            },
          ],
        },
      ],
    },
    {
      value: "aujourd'hui",
      pos: 'adverbe',
      pronunciations: [{ category: STD, value: '[oʒuʁdɥi]' }],
      meanings: [
        {
          value: 'bugun',
          shortValue: 'bugun',
          cefr: 'a1',
          examples: [
            {
              value: "Aujourd'hui, nous sommes lundi.",
              usage: 'Bugun dushanba.',
            },
          ],
        },
        {
          value: 'hozirgi kunda, hozir',
          shortValue: 'hozirgi kunda',
          cefr: 'a2',
          examples: [
            {
              value: "Aujourd'hui, tout le monde a un téléphone portable.",
              usage: "Hozirgi kunda hammaning qo'l telefoni bor.",
            },
          ],
        },
      ],
    },
    {
      value: 'je',
      pos: 'pronom',
      pronunciations: [{ category: STD, value: '[ʒə]' }],
      meanings: [
        {
          value: "men (kishilik olmoshi; unli oldida j')",
          shortValue: 'men',
          cefr: 'a1',
          properties: [{ category: 'Type de pronom', value: 'personnel' }],
          examples: [
            {
              value: "J'habite à Tachkent.",
              usage: 'Men Toshkentda yashayman.',
            },
          ],
        },
      ],
    },
    {
      value: 'avec',
      pos: 'préposition',
      pronunciations: [{ category: STD, value: '[avɛk]' }],
      meanings: [
        {
          value: 'bilan',
          shortValue: 'bilan',
          cefr: 'a1',
          examples: [
            {
              value: 'Je prends mon café avec du lait.',
              usage: 'Men qahvamni sut bilan ichaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'parce que',
      pos: 'conjonction de subordination',
      pronunciations: [{ category: STD, value: '[paʁs(ə)kə]' }],
      meanings: [
        {
          value: 'chunki, ...gani uchun',
          shortValue: 'chunki',
          cefr: 'a1',
          examples: [
            {
              value: "Je reste à la maison parce que je suis malade.",
              usage: 'Uyda qolaman, chunki kasalman.',
            },
          ],
        },
      ],
    },
    {
      value: 'merci',
      pos: 'interjection',
      pronunciations: [{ category: STD, value: '[mɛʁsi]' }],
      meanings: [
        {
          value: 'rahmat',
          shortValue: 'rahmat',
          cefr: 'a1',
          examples: [
            {
              value: 'Merci beaucoup pour votre aide !',
              usage: 'Yordamingiz uchun katta rahmat!',
            },
          ],
        },
      ],
    },
  ],
  relations: [
    { from: 'bon', to: 'mauvais', type: 'antonym' },
    { from: 'homme', to: 'femme', type: 'related', note: 'erkak – ayol' },
    { from: "aujourd'hui", to: 'avenir', type: 'related', note: 'zamon' },
    { from: 'aller', to: 'être', type: 'related', note: "aller passé composé'ni être bilan yasaydi" },
  ],
};

export default d;
