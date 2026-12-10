/**
 * Ingliz tili (en) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Universal Dependencies, UPOS (17 ta turkum):
 *    https://universaldependencies.org/u/pos/index.html
 *  - Universal Dependencies, English: https://universaldependencies.org/en/index.html
 *  - Oxford Advanced Learner's Dictionary (OALD) belgilari — approving,
 *    disapproving, figurative, formal, humorous, informal, ironic, literary,
 *    offensive, slang, specialist, taboo, dialect, old-fashioned, old use:
 *    https://japanknowledge.com/contents/oald/hanrei07.html
 *    (rasmiy sahifa: https://www.oxfordlearnersdictionaries.com/about/english/labels)
 *  - OALD 10-nashr hududiy variant belgilari (15 ta: BrE, NEngE, ScotE, WelshE,
 *    IrishE, US, CanE, NAmE, AustralE, NZE, SAfrE, WAfrE, EAfrE, IndE, SEAsianE):
 *    https://helhoard.com/2021-09-09.html (Hotta R., OALD10 so'zboshisidan iqtibos)
 *  - Cambridge Dictionary blog — [C], [U], [S] va [I], [T], [I, T] kodlari:
 *    https://dictionaryblog.cambridge.org/2014/11/26/countability-grammar-codes
 *    https://dictionaryblog.cambridge.org/2017/02/01/transitive-or-intransitive-countable-or-uncountable-what-does-it-all-mean/
 *  - Cambridge Dictionary "Labels & Codes" ([L], [before noun], [after verb]):
 *    https://dictionary.cambridge.org/help/codes.html (qidiruv iqtibosi orqali)
 *  - Oxford Languages "Labelling our datasets" (formal, informal, literary,
 *    archaic, dated ta'riflari): https://languages.oup.com/?p=26765
 *    (qidiruv iqtibosi orqali)
 *
 * Qarorlar:
 *  - 'noun', 'verb', 'adjective', 'adverb', 'preposition', 'conjunction',
 *    'pronoun', 'phrasal verb' hamda 'Number', 'Countability', 'Register',
 *    'Tense' (va ularning qiymatlari) mavjud ma'lumotlar bilan moslik uchun
 *    o'zgarmagan va birinchi o'rinlarda turadi.
 *  - Turkumlar lug'at an'anasiga ko'ra (OALD/Cambridge): determiner, article,
 *    numeral, interjection, auxiliary verb, modal verb qo'shildi. Zamonaviy
 *    grammatikada (CGEL) artikllar determinativlarning bir turi, lekin
 *    lug'atlar a/an va the'ni alohida "article" deb belgilaydi. OALD 'number'
 *    va 'exclamation' deydi — bu yerda an'anaviy 'numeral' va 'interjection'.
 *  - Countability va Transitivity: Cambridge bir ma'noga [C or U], [I, T]
 *    beradi, shuning uchun ular bir-birini istisno qilmaydi. Number ham
 *    (you, they kabi olmoshlar ikkala songa ega) istisno qilmaydi.
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'conjunction',
  'pronoun',
  'phrasal verb',
  'determiner',
  'article',
  'numeral',
  'interjection',
  'auxiliary verb',
  'modal verb',
];

const lang: LanguageSeed = {
  shortCode: 'en',
  title: 'English',
  nativeTitle: 'English',
  isRtl: false,
  partsOfSpeech: [
    {
      title: 'noun',
      shortTitle: 'n.',
      description:
        'Ot: shaxs, narsa, joy, hodisa yoki tushunchani bildiradi (water, idea, London).',
    },
    {
      title: 'verb',
      shortTitle: 'v.',
      description:
        "Fe'l: harakat, jarayon yoki holatni bildiradi (run, think, seem).",
    },
    {
      title: 'adjective',
      shortTitle: 'adj.',
      description:
        'Sifat: narsa yoki shaxsning belgisini bildiradi (big, happy, wooden).',
    },
    {
      title: 'adverb',
      shortTitle: 'adv.',
      description:
        "Ravish: harakat, belgi yoki butun gapning tarzi, payti, o'rni, darajasini bildiradi (quickly, here, very).",
    },
    {
      title: 'preposition',
      shortTitle: 'prep.',
      description:
        "Predlog: ot yoki olmosh oldidan kelib, joy, vaqt, yo'nalish va boshqa munosabatlarni bildiradi (in, on, at, for).",
    },
    {
      title: 'conjunction',
      shortTitle: 'conj.',
      description:
        "Bog'lovchi: so'z, birikma va gaplarni bog'laydi (and, but, because, although).",
    },
    {
      title: 'pronoun',
      shortTitle: 'pron.',
      description:
        "Olmosh: ot yoki ot birikmasi o'rnida qo'llanadi (I, they, myself, who, something).",
    },
    {
      title: 'phrasal verb',
      shortTitle: 'phr. v.',
      description:
        "Frazali fe'l: fe'l + ravish yoki predlog (zarracha)dan iborat, ko'pincha yangi ma'noli birlik (give up, look after). Lug'atlarda alohida bosh so'z sifatida beriladi.",
    },
    {
      title: 'determiner',
      shortTitle: 'det.',
      description:
        "Determinativ (aniqlovchi so'z): ot oldidan kelib, uning qaysi, kimniki yoki qancha ekanini ko'rsatadi (this, my, some, every, which).",
    },
    {
      title: 'article',
      shortTitle: 'art.',
      description:
        "Artikl: noaniq a/an va aniq the. Lug'atlarda alohida belgilanadi; zamonaviy grammatikada determinativlarning bir turi hisoblanadi.",
    },
    {
      title: 'numeral',
      shortTitle: 'num.',
      description:
        "Son: miqdor yoki tartibni bildiradi (one, twenty, first, half). Oxford lug'atlarida 'number' deb belgilanadi.",
    },
    {
      title: 'interjection',
      shortTitle: 'interj.',
      description:
        "Undov: his-hayajon, munosabat, chaqiriq yoki salomni bildiradi (oh, wow, ouch, hello). Oxford va Cambridge lug'atlarida 'exclamation' deb belgilanadi.",
    },
    {
      title: 'auxiliary verb',
      shortTitle: 'aux. v.',
      description:
        "Yordamchi fe'l: zamon, aspekt, majhul nisbat, inkor va so'roq shakllarini yasashda qatnashadi (be, have, do).",
    },
    {
      title: 'modal verb',
      shortTitle: 'modal v.',
      description:
        "Modal fe'l: imkoniyat, zarurat, ruxsat, ehtimol kabi ma'nolarni bildiradi; o'zidan keyin to'siqsiz infinitiv keladi (can, could, may, might, must, shall, should, will, would).",
    },
  ],
  propertyCategories: [
    {
      title: 'Number',
      description:
        "Grammatik son: ma'noning faqat birlikda yoki faqat ko'plikda qo'llanishi (the Internet; trousers). Olmoshlarda shaxsning soni (I — birlik, we — ko'plik; you ikkalasi ham).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['noun', 'pronoun'],
      properties: [
        {
          value: 'singular',
          description:
            "Birlik (Cambridge [S], Oxford [sing.]): faqat birlik shaklida qo'llanadi (the Internet).",
        },
        {
          value: 'plural',
          description:
            "Ko'plik (Oxford [pl.]): faqat ko'plik shaklida qo'llanadi (trousers, scissors, the police).",
        },
      ],
    },
    {
      title: 'Countability',
      description:
        "Otning sanaladigan yoki sanalmaydigan ekani. Cambridge bir ma'noga [C or U] berishi mumkin (coffee), shuning uchun ikkala qiymat birga tanlanishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['noun'],
      properties: [
        {
          value: 'countable',
          description:
            "[C] Sanaladigan: birlikda a/an/one bilan keladi, ko'plik shakli bor (apple, chair).",
        },
        {
          value: 'uncountable',
          description:
            "[U] Sanalmaydigan: ko'plik shakli yo'q, a/an olmaydi (air, sugar, advice).",
        },
      ],
    },
    {
      title: 'Register',
      description:
        "Uslub va qo'llanish belgilari (Oxford Advanced Learner's Dictionary belgilari asosida). Bir ma'noda bir nechta belgi bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'formal',
          description:
            "Rasmiy: jiddiy yoki rasmiy nutq va hujjatlarda qo'llanadi, kundalik suhbatda emas.",
        },
        {
          value: 'informal',
          description:
            "Norasmiy: do'stlar orasida, erkin vaziyatlarda qo'llanadi; jiddiy yozuvda ishlatilmaydi.",
        },
        {
          value: 'slang',
          description:
            "Sleng: juda norasmiy, ko'pincha muayyan guruh (yoshlar, kasb egalari) nutqiga xos.",
        },
        {
          value: 'literary',
          description:
            "Adabiy: asosan badiiy adabiyot va she'riyatda uchraydi.",
        },
        {
          value: 'specialist',
          description:
            "Maxsus: muayyan soha mutaxassislari ishlatadigan atama (texnik so'z).",
        },
        {
          value: 'old-fashioned',
          description:
            "Eskirib borayotgan: faol qo'llanishdan chiqib bormoqda.",
        },
        {
          value: 'old use',
          description:
            "Eskirgan (arxaik): hozir qo'llanmaydi, eski matnlarda uchraydi.",
        },
        {
          value: 'offensive',
          description:
            'Haqoratli: irq, din, jins, nogironlik kabi jihatlardan kishini haqorat qiladi; ishlatmaslik kerak.',
        },
        {
          value: 'taboo',
          description:
            "Tabu: ko'pchilik juda qo'pol yoki uyatli deb hisoblaydi; ishlatmaslik kerak.",
        },
        {
          value: 'approving',
          description:
            "Ma'qullovchi: so'zlovchining ma'qullashi yoki zavqini bildiradi (feisty, petite).",
        },
        {
          value: 'disapproving',
          description:
            "Qoralovchi: so'zlovchining norozilik yoki mensimasligini bildiradi (blinkered, newfangled).",
        },
        {
          value: 'humorous',
          description: "Hazil: kulgili ta'sir uchun ishlatiladi.",
        },
        {
          value: 'ironic',
          description:
            "Kinoya: so'z zohiriy ma'nosining teskarisini anglatish uchun ishlatiladi.",
        },
        {
          value: 'figurative',
          description:
            "Ko'chma: so'z to'g'ri emas, ko'chma (metaforik) ma'noda.",
        },
        {
          value: 'dialect',
          description:
            "Dialekt: asosan Britaniyaning ayrim hududlari shevalarida qo'llanadi.",
        },
      ],
    },
    {
      title: 'Tense',
      description:
        "Fe'lning o'tgan zamon (V2) va o'tgan zamon sifatdoshi (V3) shakllari qoidali yoki noqoidali yasalishi. Ikki xil shakli bor fe'llar (learn — learned/learnt) noqoidali fe'llar ro'yxatida beriladi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verb', 'phrasal verb'],
      properties: [
        {
          value: 'regular',
          description:
            "Qoidali: V2 va V3 -ed qo'shimchasi bilan yasaladi (work — worked — worked).",
        },
        {
          value: 'irregular',
          description:
            'Noqoidali: V2/V3 alohida shakllarga ega (go — went — gone, put — put — put).',
        },
      ],
    },
    {
      title: 'Transitivity',
      description:
        "Fe'lning to'ldiruvchi talab qilishi (Cambridge kodlari). Bir ma'no ham o'timli, ham o'timsiz bo'lishi mumkin ([I, T]).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['verb', 'phrasal verb'],
      properties: [
        {
          value: 'transitive',
          description:
            "[T] O'timli: vositasiz to'ldiruvchi bilan keladi (repair a car, encourage sb).",
        },
        {
          value: 'intransitive',
          description:
            "[I] O'timsiz: to'ldiruvchisiz keladi (sneeze, laugh, arrive).",
        },
        {
          value: 'linking',
          description:
            "[L] Bog'lama fe'l: o'zidan keyin egaga oid ot yoki sifat keladi (be, become, seem).",
        },
      ],
    },
    {
      title: 'Comparison',
      description:
        "Sifat va ravishning qiyosiy va orttirma darajalari qanday yasalishi. Ayrim so'zlar ikki usulda ham yasaladi (clever — cleverer/more clever).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['adjective', 'adverb'],
      properties: [
        {
          value: '-er/-est',
          description:
            "Qo'shimcha bilan: -er, -est (tall — taller — tallest, fast — faster).",
        },
        {
          value: 'more/most',
          description:
            "So'z bilan: more, most (beautiful — more beautiful — most beautiful).",
        },
        {
          value: 'irregular',
          description:
            'Noqoidali: alohida shakllar (good — better — best, bad — worse — worst, well — better).',
        },
        {
          value: 'non-gradable',
          description:
            "Darajalanmaydi: qiyosiy shakli yo'q (dead, unique, daily).",
        },
      ],
    },
    {
      title: 'Position',
      description:
        "Sifatning gapdagi o'rni bo'yicha cheklovi (Cambridge/Oxford belgilari). Faqat cheklangan sifatlar uchun belgilanadi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['adjective'],
      properties: [
        {
          value: 'before noun',
          description:
            'Faqat ot oldida (atributiv): an utter fool, the main reason.',
        },
        {
          value: 'after verb',
          description:
            "Faqat fe'ldan keyin (predikativ): The child is asleep, She looked abashed.",
        },
        {
          value: 'after noun',
          description:
            'Faqat otdan keyin (postpozitiv): the president elect, food galore.',
        },
      ],
    },
    {
      title: 'Separability',
      description:
        "O'timli frazali fe'lda to'ldiruvchi fe'l bilan zarracha orasiga kira oladimi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['phrasal verb'],
      properties: [
        {
          value: 'separable',
          description:
            "Ajraladigan: to'ldiruvchi o'rtada ham, oxirida ham kela oladi (turn the light off / turn off the light).",
        },
        {
          value: 'inseparable',
          description:
            "Ajralmaydigan: to'ldiruvchi faqat zarrachadan keyin keladi (look after the children).",
        },
      ],
    },
    {
      title: 'Noun type',
      description: 'Otning atoqli yoki turdosh ekani.',
      isMutuallyExclusive: true,
      partsOfSpeech: ['noun'],
      properties: [
        {
          value: 'common',
          description:
            'Turdosh ot: bir turdagi narsalarning umumiy nomi (city, river).',
        },
        {
          value: 'proper',
          description:
            'Atoqli ot: muayyan shaxs, joy yoki narsa nomi, bosh harf bilan yoziladi (London, Thames).',
        },
      ],
    },
    {
      title: 'Pronoun type',
      description:
        "Olmoshning ma'no turi. Ayrim olmoshlar bir nechta turga kiradi (who — so'roq va nisbiy).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['pronoun'],
      properties: [
        {
          value: 'personal',
          description: 'Kishilik: I, you, he, she, it, we, they, me, them.',
        },
        {
          value: 'possessive',
          description: 'Egalik: mine, yours, hers, ours, theirs.',
        },
        {
          value: 'reflexive',
          description: "O'zlik: myself, yourself, themselves.",
        },
        {
          value: 'reciprocal',
          description: "Birgalik (o'zaro): each other, one another.",
        },
        {
          value: 'demonstrative',
          description: "Ko'rsatish: this, that, these, those.",
        },
        {
          value: 'interrogative',
          description: "So'roq: who, whom, whose, what, which.",
        },
        {
          value: 'relative',
          description: 'Nisbiy: who, whom, whose, which, that.',
        },
        {
          value: 'indefinite',
          description:
            'Gumon/belgilash: someone, anything, everybody, nobody, none, all.',
        },
      ],
    },
    {
      title: 'Determiner type',
      description: "Determinativning ma'no turi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['determiner'],
      properties: [
        {
          value: 'demonstrative',
          description: "Ko'rsatish: this, that, these, those.",
        },
        {
          value: 'possessive',
          description: 'Egalik: my, your, his, her, its, our, their.',
        },
        {
          value: 'quantifier',
          description:
            'Miqdor: some, any, no, all, each, every, many, much, few.',
        },
        { value: 'interrogative', description: "So'roq: which, what, whose." },
      ],
    },
    {
      title: 'Definiteness',
      description: 'Artiklning aniq yoki noaniq ekani.',
      isMutuallyExclusive: true,
      partsOfSpeech: ['article'],
      properties: [
        { value: 'definite', description: 'Aniq artikl: the.' },
        { value: 'indefinite', description: 'Noaniq artikl: a, an.' },
      ],
    },
    {
      title: 'Numeral type',
      description: "Sonning ma'no turi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['numeral'],
      properties: [
        { value: 'cardinal', description: 'Sanoq son: one, two, hundred.' },
        {
          value: 'ordinal',
          description: 'Tartib son: first, second, hundredth.',
        },
        { value: 'fractional', description: 'Kasr son: half, third, quarter.' },
      ],
    },
    {
      title: 'Conjunction type',
      description:
        "Bog'lovchining sintaktik turi. Juft (correlative) bog'lovchilar teng yoki ergashtiruvchi bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['conjunction'],
      properties: [
        {
          value: 'coordinating',
          description: "Teng bog'lovchi: and, but, or, nor, so, yet.",
        },
        {
          value: 'subordinating',
          description:
            "Ergashtiruvchi bog'lovchi: because, although, if, when, that.",
        },
        {
          value: 'correlative',
          description:
            "Juft bog'lovchi: both … and, either … or, neither … nor.",
        },
      ],
    },
    {
      title: 'Variety',
      description:
        "Ingliz tilining hududiy varianti (OALD 10-nashr belgilari). So'z yoki ma'no bir nechta variantga xos bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        { value: 'British', description: 'BrE — Britaniya inglizchasi.' },
        {
          value: 'Northern England',
          description: 'NEngE — Shimoliy Angliya inglizchasi.',
        },
        { value: 'Scottish', description: 'ScotE — Shotlandiya inglizchasi.' },
        { value: 'Welsh', description: 'WelshE — Uels inglizchasi.' },
        { value: 'Irish', description: 'IrishE — Irlandiya inglizchasi.' },
        { value: 'American', description: 'US — Amerika (AQSH) inglizchasi.' },
        { value: 'Canadian', description: 'CanE — Kanada inglizchasi.' },
        {
          value: 'North American',
          description: 'NAmE — Shimoliy Amerika (AQSH va Kanada) inglizchasi.',
        },
        {
          value: 'Australian',
          description: 'AustralE — Avstraliya inglizchasi.',
        },
        {
          value: 'New Zealand',
          description: 'NZE — Yangi Zelandiya inglizchasi.',
        },
        {
          value: 'South African',
          description: 'SAfrE — Janubiy Afrika inglizchasi.',
        },
        {
          value: 'West African',
          description: "WAfrE — G'arbiy Afrika inglizchasi.",
        },
        {
          value: 'East African',
          description: 'EAfrE — Sharqiy Afrika inglizchasi.',
        },
        {
          value: 'Indian',
          description: 'IndE — Hindiston (Janubiy Osiyo) inglizchasi.',
        },
        {
          value: 'South-East Asian',
          description: 'SEAsianE — Janubi-Sharqiy Osiyo inglizchasi.',
        },
      ],
    },
    {
      title: 'Subject',
      description:
        "Soha belgisi: so'z yoki ma'no asosan qaysi fan/soha atamasi ekani. Ro'yxatni admin panelda kengaytirish mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        { value: 'anatomy', description: 'Anatomiya.' },
        { value: 'astronomy', description: 'Astronomiya.' },
        { value: 'biology', description: 'Biologiya.' },
        { value: 'botany', description: 'Botanika.' },
        { value: 'business', description: 'Biznes, tijorat.' },
        { value: 'chemistry', description: 'Kimyo.' },
        {
          value: 'computing',
          description: 'Informatika, kompyuter texnologiyalari.',
        },
        { value: 'economics', description: 'Iqtisodiyot.' },
        { value: 'finance', description: 'Moliya.' },
        { value: 'geography', description: 'Geografiya.' },
        { value: 'grammar', description: 'Grammatika, tilshunoslik.' },
        { value: 'history', description: 'Tarix.' },
        { value: 'law', description: 'Huquq.' },
        { value: 'mathematics', description: 'Matematika.' },
        { value: 'medical', description: 'Tibbiyot.' },
        { value: 'military', description: 'Harbiy ish.' },
        { value: 'music', description: 'Musiqa.' },
        { value: 'physics', description: 'Fizika.' },
        { value: 'politics', description: 'Siyosat.' },
        { value: 'religion', description: 'Din.' },
        { value: 'sport', description: 'Sport.' },
        { value: 'technical', description: 'Texnika.' },
        { value: 'zoology', description: 'Zoologiya.' },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: 'UK',
      description:
        "Britaniya talaffuzi: Oxford va Cambridge lug'atlarida beriladigan standart janubiy britaniya talaffuzi (an'anaviy nomi Received Pronunciation, RP).",
    },
    {
      title: 'US',
      description:
        "Amerika talaffuzi: General American me'yori; r tovushi unlidan keyin ham talaffuz qilinadi (car, water).",
    },
    {
      title: 'AU',
      description: 'Avstraliya talaffuzi (General Australian).',
    },
  ],
};

export default lang;
