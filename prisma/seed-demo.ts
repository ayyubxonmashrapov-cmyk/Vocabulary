/**
 * DEMO ma'lumotlar seed'i (idempotent).
 *
 *   npm run seed:demo          -> yaratadi / yetishmaganini to'ldiradi
 *   npm run seed:demo:clean    -> faqat demo lug'atlar va bo'sh qolgan demo taksonomiyani o'chiradi
 *
 * Har bir yozuv barqaror tabiiy kalit bo'yicha topiladi (til shortCode, lug'at nomi,
 * til + so'z turkumi nomi, lug'at + turkum + normalizedValue, so'z + ma'no position, ...),
 * shuning uchun qayta ishga tushirish hech narsani o'zgartirmaydi.
 * users / roles / permissions jadvallariga umuman tegilmaydi.
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { CefrLevel, PrismaClient } from '../generated/prisma/client';
import { normalizeText } from '../src/common/helper/normalize';

/** WordService bilan aynan bir xil qoida (o'zbek apostrof variantlari ham) */
const normalize = normalizeText;

// ---------------------------------------------------------------------------
// Taksonomiya
// ---------------------------------------------------------------------------

const LANGUAGES = [
  { shortCode: 'en', title: 'English', nativeTitle: 'English', isRtl: false },
  { shortCode: 'uz', title: 'Uzbek', nativeTitle: "O'zbekcha", isRtl: false },
  { shortCode: 'ru', title: 'Russian', nativeTitle: 'Русский', isRtl: false },
] as const;

type LangCode = (typeof LANGUAGES)[number]['shortCode'];

type PosKey =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'preposition'
  | 'conjunction'
  | 'pronoun'
  | 'phrasal verb';

interface PosSeed {
  title: string;
  shortTitle: string;
  description: string;
  position: number;
}

const EN_POS: PosSeed[] = [
  {
    title: 'noun',
    shortTitle: 'n.',
    position: 1,
    description: 'Ot: shaxs, narsa, joy yoki tushunchani bildiradi',
  },
  {
    title: 'verb',
    shortTitle: 'v.',
    position: 2,
    description: "Fe'l: harakat yoki holatni bildiradi",
  },
  {
    title: 'adjective',
    shortTitle: 'adj.',
    position: 3,
    description: 'Sifat: belgi yoki xususiyatni bildiradi',
  },
  {
    title: 'adverb',
    shortTitle: 'adv.',
    position: 4,
    description:
      "Ravish: harakatning qanday, qachon, qayerda bo'lishini bildiradi",
  },
  {
    title: 'preposition',
    shortTitle: 'prep.',
    position: 5,
    description:
      "Predlog: so'zlar orasidagi joy, vaqt yoki munosabatni bildiradi",
  },
  {
    title: 'conjunction',
    shortTitle: 'conj.',
    position: 6,
    description: "Bog'lovchi: so'z va gaplarni bog'laydi",
  },
  {
    title: 'pronoun',
    shortTitle: 'pron.',
    position: 7,
    description: "Olmosh: ot o'rnida ishlatiladi",
  },
  {
    title: 'phrasal verb',
    shortTitle: 'phr. v.',
    position: 8,
    description: "Frazali fe'l: fe'l + predlog/ravishdan iborat birikma",
  },
];

const UZ_POS: PosSeed[] = [
  {
    title: 'ot',
    shortTitle: 'ot',
    position: 1,
    description: "Shaxs, narsa yoki tushunchani bildiruvchi so'z turkumi",
  },
  {
    title: "fe'l",
    shortTitle: "fe'l",
    position: 2,
    description: "Harakat yoki holatni bildiruvchi so'z turkumi",
  },
  {
    title: 'sifat',
    shortTitle: 'sif.',
    position: 3,
    description: "Belgini bildiruvchi so'z turkumi",
  },
  {
    title: 'ravish',
    shortTitle: 'rav.',
    position: 4,
    description: "Harakatning belgisini bildiruvchi so'z turkumi",
  },
];

type PropValue =
  | 'singular'
  | 'plural'
  | 'countable'
  | 'uncountable'
  | 'formal'
  | 'informal'
  | 'slang'
  | 'regular'
  | 'irregular';

interface CategorySeed {
  title: string;
  description: string;
  isMutuallyExclusive: boolean;
  position: number;
  pos: PosKey[];
  properties: { value: PropValue; description: string }[];
}

const ALL_EN_POS: PosKey[] = EN_POS.map((p) => p.title as PosKey);

const EN_CATEGORIES: CategorySeed[] = [
  {
    title: 'Number',
    description: "Birlik yoki ko'plik shakli",
    isMutuallyExclusive: true,
    position: 1,
    pos: ['noun', 'pronoun'],
    properties: [
      { value: 'singular', description: 'Birlik' },
      { value: 'plural', description: "Ko'plik" },
    ],
  },
  {
    title: 'Countability',
    description: 'Sanaladigan yoki sanalmaydigan ot',
    isMutuallyExclusive: true,
    position: 2,
    pos: ['noun'],
    properties: [
      {
        value: 'countable',
        description: "Sanaladigan (a/an, ko'plik shakli bor)",
      },
      { value: 'uncountable', description: 'Sanalmaydigan (a/an olmaydi)' },
    ],
  },
  {
    title: 'Register',
    description: 'Nutq uslubi',
    isMutuallyExclusive: false,
    position: 3,
    pos: ALL_EN_POS,
    properties: [
      { value: 'formal', description: 'Rasmiy uslub' },
      { value: 'informal', description: "So'zlashuv uslubi" },
      { value: 'slang', description: 'Jargon' },
    ],
  },
  {
    title: 'Tense',
    description: "Fe'lning o'tgan zamon shakli: qoidali yoki noqoidali",
    isMutuallyExclusive: true,
    position: 4,
    pos: ['verb', 'phrasal verb'],
    properties: [
      { value: 'regular', description: "Qoidali fe'l (-ed qo'shimchasi)" },
      { value: 'irregular', description: "Noqoidali fe'l (alohida shakllar)" },
    ],
  },
];

const EN_PRONUNCIATION_CATEGORIES = [
  { title: 'UK', description: 'Britaniya talaffuzi', position: 1 },
  { title: 'US', description: 'Amerika talaffuzi', position: 2 },
] as const;

// ---------------------------------------------------------------------------
// So'zlar
// ---------------------------------------------------------------------------

/** [inglizcha gap, tarjimasi] — Example.value / Example.usage */
type ExampleSeed = [string, string];

interface MeaningSeed {
  cefr: CefrLevel;
  short: string;
  value: string;
  props: PropValue[];
  examples: ExampleSeed[];
  notes?: string;
}

interface WordSeed {
  value: string;
  pos: PosKey;
  uk: string;
  us: string;
  meanings: MeaningSeed[];
}

const { a1, a2, b1, b2, c1 } = CefrLevel;

const m = (
  cefr: CefrLevel,
  short: string,
  value: string,
  props: PropValue[],
  examples: ExampleSeed[],
  notes?: string,
): MeaningSeed => ({ cefr, short, value, props, examples, notes });

const w = (
  value: string,
  pos: PosKey,
  uk: string,
  us: string,
  ...meanings: MeaningSeed[]
): WordSeed => ({ value, pos, uk, us, meanings });

const EN_UZ_TITLE = "English → O'zbek (demo)";
const EN_RU_TITLE = 'English → Русский (demo)';

const EN_UZ_WORDS: WordSeed[] = [
  // --- nouns ---
  w(
    'book',
    'noun',
    '/bʊk/',
    '/bʊk/',
    m(
      a1,
      'kitob',
      'Bosma yoki elektron shakldagi, sahifalardan iborat yozma asar',
      ['countable'],
      [
        [
          "I'm reading a really good book.",
          "Men juda yaxshi kitob o'qiyapman.",
        ],
        [
          'She has written three books about history.',
          'U tarix haqida uchta kitob yozgan.',
        ],
      ],
    ),
    m(
      b2,
      'hisob daftarlari',
      "Kompaniyaning moliyaviy yozuvlari, buxgalteriya hisobi (ko'plikda: the books)",
      ['countable', 'plural'],
      [
        [
          "An accountant checks the company's books every month.",
          'Buxgalter har oy kompaniyaning hisob daftarlarini tekshiradi.',
        ],
      ],
    ),
  ),
  w(
    'run',
    'noun',
    '/rʌn/',
    '/rʌn/',
    m(
      a2,
      'yugurish',
      "Yugurish mashg'uloti; qisqa masofaga yugurib chiqish",
      ['countable'],
      [["Let's go for a run in the park.", 'Keling, parkda yugurib kelaylik.']],
    ),
    m(
      b2,
      'ketma-ketlik',
      'Bir xil voqealarning ketma-ket takrorlanishi',
      ['countable'],
      [
        [
          'The team had a run of five wins.',
          "Jamoa ketma-ket beshta g'alabaga erishdi.",
        ],
      ],
    ),
  ),
  w(
    'light',
    'noun',
    '/laɪt/',
    '/laɪt/',
    m(
      a1,
      "yorug'lik",
      "Quyosh yoki chiroqdan taraladigan, ko'rishga imkon beruvchi nur",
      ['uncountable'],
      [
        [
          'This room gets a lot of natural light.',
          "Bu xonaga tabiiy yorug'lik ko'p tushadi.",
        ],
      ],
    ),
    m(
      a1,
      'chiroq',
      "Yorug'lik beruvchi asbob; lampa, chiroq",
      ['countable'],
      [
        [
          'Could you turn off the light, please?',
          "Iltimos, chiroqni o'chirib qo'ya olasizmi?",
        ],
        ['The traffic lights turned green.', "Svetofor yashil rangga o'tdi."],
      ],
    ),
  ),
  w(
    'water',
    'noun',
    '/ˈwɔːtə/',
    '/ˈwɔːtər/',
    m(
      a1,
      'suv',
      'Rangsiz, hidsiz suyuqlik; ichish va hayot uchun zarur modda',
      ['uncountable', 'singular'],
      [
        [
          'Can I have a glass of water, please?',
          "Bir stakan suv bersangiz bo'ladimi?",
        ],
      ],
    ),
  ),
  w(
    'house',
    'noun',
    '/haʊs/',
    '/haʊs/',
    m(
      a1,
      'uy',
      'Odamlar yashaydigan bino, odatda bir oila uchun',
      ['countable'],
      [
        [
          'They live in a big house near the river.',
          'Ular daryo yaqinidagi katta uyda yashashadi.',
        ],
      ],
    ),
  ),
  w(
    'friend',
    'noun',
    '/frend/',
    '/frend/',
    m(
      a1,
      "do'st",
      'Yaqin munosabatdagi, ishonchli inson',
      ['countable'],
      [
        ['She is my best friend.', "U mening eng yaqin do'stim."],
        [
          "I'm meeting some friends for dinner tonight.",
          "Bugun kechqurun do'stlarim bilan kechki ovqatda uchrashaman.",
        ],
      ],
    ),
  ),
  w(
    'time',
    'noun',
    '/taɪm/',
    '/taɪm/',
    m(
      a1,
      'vaqt',
      "Soat, daqiqa va kunlarda o'lchanadigan davomiylik",
      ['uncountable'],
      [["I don't have much time today.", "Bugun vaqtim unchalik ko'p emas."]],
    ),
    m(
      a1,
      'marta',
      "Biror ish sodir bo'lgan holat; marta, safar",
      ['countable'],
      [
        [
          "I've been to London three times.",
          "Men Londonda uch marta bo'lganman.",
        ],
      ],
    ),
  ),
  w(
    'people',
    'noun',
    '/ˈpiːpl/',
    '/ˈpiːpl/',
    m(
      a1,
      'odamlar',
      "Insonlar; 'person' so'zining ko'plik shakli",
      ['countable', 'plural'],
      [
        [
          'Many people visit this museum every year.',
          "Har yili bu muzeyga ko'plab odamlar tashrif buyuradi.",
        ],
      ],
    ),
  ),
  w(
    'news',
    'noun',
    '/njuːz/',
    '/nuːz/',
    m(
      a2,
      'yangilik',
      "Yaqinda sodir bo'lgan voqealar haqidagi ma'lumot",
      ['uncountable', 'singular'],
      [['I have some good news for you.', 'Sizga bir yaxshi yangiligim bor.']],
      "Ko'plikka o'xshasa ham, birlikdagi fe'l bilan ishlatiladi: The news is good.",
    ),
  ),
  w(
    'advice',
    'noun',
    '/ədˈvaɪs/',
    '/ədˈvaɪs/',
    m(
      a2,
      'maslahat',
      'Biror kishiga nima qilish kerakligi haqida aytilgan fikr',
      ['uncountable'],
      [
        [
          'Can you give me some advice about choosing a university?',
          "Universitet tanlash bo'yicha menga maslahat bera olasizmi?",
        ],
      ],
      "'an advice' deyilmaydi: a piece of advice.",
    ),
  ),
  w(
    'weather',
    'noun',
    '/ˈweðə/',
    '/ˈweðər/',
    m(
      a1,
      'ob-havo',
      "Ma'lum joy va vaqtdagi havo holati: harorat, yomg'ir, shamol",
      ['uncountable'],
      [['The weather is lovely today.', 'Bugun ob-havo juda yoqimli.']],
    ),
  ),
  w(
    'job',
    'noun',
    '/dʒɒb/',
    '/dʒɑːb/',
    m(
      a1,
      'ish',
      'Pul evaziga muntazam bajariladigan ish, lavozim',
      ['countable'],
      [['She got a new job at a bank.', 'U bankda yangi ishga joylashdi.']],
    ),
  ),
  w(
    'money',
    'noun',
    '/ˈmʌni/',
    '/ˈmʌni/',
    m(
      a1,
      'pul',
      "Narsalar sotib olish uchun ishlatiladigan tanga va qog'oz pullar",
      ['uncountable'],
      [
        [
          'I need to save money for a new laptop.',
          "Yangi noutbuk uchun pul yig'ishim kerak.",
        ],
      ],
    ),
  ),
  w(
    'knowledge',
    'noun',
    '/ˈnɒlɪdʒ/',
    '/ˈnɑːlɪdʒ/',
    m(
      b1,
      'bilim',
      "O'qish yoki tajriba orqali egallangan ma'lumot va tushuncha",
      ['uncountable'],
      [
        [
          'He has a good knowledge of European history.',
          "Uning Yevropa tarixi bo'yicha bilimi yaxshi.",
        ],
      ],
    ),
  ),
  w(
    'experience',
    'noun',
    '/ɪkˈspɪəriəns/',
    '/ɪkˈspɪriəns/',
    m(
      b1,
      'tajriba',
      "Biror ishni bajarish orqali orttirilgan bilim va ko'nikma",
      ['uncountable'],
      [
        [
          'Do you have any experience of working with children?',
          'Bolalar bilan ishlash tajribangiz bormi?',
        ],
      ],
    ),
    m(
      b1,
      'taassurot',
      "Insonga ta'sir qilgan voqea, kechinma",
      ['countable'],
      [
        [
          'Travelling alone was an amazing experience.',
          "Yolg'iz sayohat qilish ajoyib taassurot bo'ldi.",
        ],
      ],
    ),
  ),
  w(
    'environment',
    'noun',
    '/ɪnˈvaɪrənmənt/',
    '/ɪnˈvaɪrənmənt/',
    m(
      b1,
      'atrof-muhit',
      "Odamlar, hayvonlar va o'simliklar yashaydigan tabiiy olam (the environment)",
      ['uncountable', 'singular'],
      [
        [
          'We must protect the environment for future generations.',
          'Kelajak avlodlar uchun atrof-muhitni asrashimiz kerak.',
        ],
      ],
    ),
    m(
      b2,
      'muhit',
      'Inson yashaydigan yoki ishlaydigan sharoit',
      ['countable'],
      [
        [
          'The company offers a friendly working environment.',
          "Kompaniya do'stona ish muhitini taklif qiladi.",
        ],
      ],
    ),
  ),
  w(
    'decision',
    'noun',
    '/dɪˈsɪʒn/',
    '/dɪˈsɪʒn/',
    m(
      a2,
      'qaror',
      'Bir necha imkoniyatdan birini tanlash natijasi',
      ['countable'],
      [
        [
          'It was a difficult decision to leave my hometown.',
          "Ona shahrimni tark etish qiyin qaror bo'ldi.",
        ],
        [
          'We need to make a decision by Friday.',
          'Juma kunigacha qaror qabul qilishimiz kerak.',
        ],
      ],
    ),
  ),
  w(
    'challenge',
    'noun',
    '/ˈtʃælɪndʒ/',
    '/ˈtʃælɪndʒ/',
    m(
      b2,
      'sinov',
      'Kuch va mahorat talab qiladigan murakkab vazifa',
      ['countable'],
      [
        [
          'Learning a new language is a real challenge.',
          "Yangi til o'rganish haqiqiy sinov.",
        ],
      ],
    ),
  ),
  w(
    'opportunity',
    'noun',
    '/ˌɒpəˈtjuːnəti/',
    '/ˌɑːpərˈtuːnəti/',
    m(
      b1,
      'imkoniyat',
      'Biror narsani qilish uchun qulay vaziyat yoki payt',
      ['countable'],
      [
        [
          'This job is a great opportunity to gain experience.',
          'Bu ish tajriba orttirish uchun ajoyib imkoniyat.',
        ],
      ],
    ),
  ),
  w(
    'kid',
    'noun',
    '/kɪd/',
    '/kɪd/',
    m(
      a2,
      'bola',
      "Bola, farzand (so'zlashuvda)",
      ['countable', 'informal'],
      [['How many kids do they have?', 'Ularning nechta bolasi bor?']],
    ),
  ),
  w(
    'guy',
    'noun',
    '/ɡaɪ/',
    '/ɡaɪ/',
    m(
      a2,
      'yigit',
      "Erkak kishi, yigit (so'zlashuvda)",
      ['countable', 'informal'],
      [["He's a really nice guy.", 'U juda yoqimli yigit.']],
    ),
  ),
  w(
    'buck',
    'noun',
    '/bʌk/',
    '/bʌk/',
    m(
      b2,
      'dollar',
      'Dollar (jargon, asosan AQShda)',
      ['countable', 'slang'],
      [
        [
          'Can you lend me ten bucks?',
          "Menga o'n dollar qarz berib tura olasanmi?",
        ],
      ],
    ),
  ),
  w(
    'consequence',
    'noun',
    '/ˈkɒnsɪkwəns/',
    '/ˈkɑːnsəkwens/',
    m(
      b2,
      'oqibat',
      "Biror harakat yoki voqeaning natijasi, ko'pincha salbiy",
      ['countable'],
      [
        [
          'Climate change has serious consequences for agriculture.',
          "Iqlim o'zgarishi qishloq xo'jaligi uchun jiddiy oqibatlarga olib keladi.",
        ],
      ],
    ),
  ),
  w(
    'inquiry',
    'noun',
    '/ɪnˈkwaɪəri/',
    '/ˈɪŋkwəri/',
    m(
      b2,
      "so'rov",
      "Ma'lumot olish uchun berilgan rasmiy savol",
      ['countable', 'formal'],
      [
        [
          'We received several inquiries about the new course.',
          "Yangi kurs haqida bir nechta so'rov oldik.",
        ],
      ],
    ),
  ),
  w(
    'resilience',
    'noun',
    '/rɪˈzɪliəns/',
    '/rɪˈzɪliəns/',
    m(
      c1,
      'bardoshlilik',
      'Qiyinchiliklardan keyin tez tiklanish qobiliyati',
      ['uncountable'],
      [
        [
          'Her resilience helped her recover after the accident.',
          'Bardoshliligi unga baxtsiz hodisadan keyin tiklanishga yordam berdi.',
        ],
      ],
    ),
  ),

  // --- verbs ---
  w(
    'book',
    'verb',
    '/bʊk/',
    '/bʊk/',
    m(
      a2,
      'band qilmoq',
      "Joy, chipta yoki xonani oldindan buyurtma qilib qo'ymoq",
      ['regular'],
      [
        [
          "We booked a table for two at eight o'clock.",
          'Biz soat sakkizga ikki kishilik stol band qildik.',
        ],
        [
          'Have you booked your flight yet?',
          'Aviachiptangizni band qildingizmi?',
        ],
      ],
    ),
  ),
  w(
    'run',
    'verb',
    '/rʌn/',
    '/rʌn/',
    m(
      a1,
      'yugurmoq',
      'Oyoqlar yordamida tez harakatlanmoq',
      ['irregular'],
      [
        [
          'He runs five kilometres every morning.',
          'U har kuni ertalab besh kilometr yuguradi.',
        ],
      ],
    ),
    m(
      b1,
      'boshqarmoq',
      'Biznes, tashkilot yoki tadbirni boshqarmoq, yuritmoq',
      ['irregular'],
      [
        [
          'She runs a small café in the city centre.',
          'U shahar markazida kichik kafe yuritadi.',
        ],
      ],
    ),
    m(
      b1,
      'ishlamoq',
      "Mashina yoki dastur ishlamoq, faoliyatda bo'lmoq",
      ['irregular'],
      [['The engine is running smoothly.', 'Dvigatel bir maromda ishlayapti.']],
    ),
  ),
  w(
    'light',
    'verb',
    '/laɪt/',
    '/laɪt/',
    m(
      b1,
      'yoqmoq',
      'Olov yoqmoq; sham, gugurt va hokazolarni yondirmoq',
      ['irregular'],
      [
        [
          'She lit a candle and sat by the window.',
          "U sham yoqib, deraza yoniga o'tirdi.",
        ],
      ],
      "O'tgan zamon shakli: lit (ba'zan lighted).",
    ),
  ),
  w(
    'go',
    'verb',
    '/ɡəʊ/',
    '/ɡoʊ/',
    m(
      a1,
      'bormoq',
      'Bir joydan boshqa joyga harakatlanmoq',
      ['irregular'],
      [
        ['I go to school by bus.', 'Men maktabga avtobusda boraman.'],
        [
          'Where did you go last weekend?',
          "O'tgan dam olish kunlari qayerga bordingiz?",
        ],
      ],
    ),
  ),
  w(
    'make',
    'verb',
    '/meɪk/',
    '/meɪk/',
    m(
      a1,
      'tayyorlamoq',
      'Biror narsani yaratmoq, tayyorlamoq yoki ishlab chiqarmoq',
      ['irregular'],
      [
        [
          'She made a cake for my birthday.',
          "U tug'ilgan kunim uchun tort pishirdi.",
        ],
      ],
    ),
    m(
      a2,
      'majbur qilmoq',
      'Biror kishini biror ishni qilishga majbur qilmoq',
      ['irregular'],
      [
        [
          'My parents made me clean my room.',
          'Ota-onam meni xonamni tozalashga majbur qilishdi.',
        ],
      ],
    ),
  ),
  w(
    'take',
    'verb',
    '/teɪk/',
    '/teɪk/',
    m(
      a1,
      'olmoq',
      "Qo'l bilan olmoq yoki o'zi bilan olib ketmoq",
      ['irregular'],
      [
        [
          'Take an umbrella — it might rain.',
          "Soyabon olib ol — yomg'ir yog'ishi mumkin.",
        ],
      ],
    ),
    m(
      a2,
      'vaqt olmoq',
      "Ma'lum vaqtni talab qilmoq",
      ['irregular'],
      [
        [
          'The journey takes about two hours.',
          "Yo'l taxminan ikki soat vaqt oladi.",
        ],
      ],
    ),
  ),
  w(
    'eat',
    'verb',
    '/iːt/',
    '/iːt/',
    m(
      a1,
      'yemoq',
      'Ovqatni chaynab yutmoq; ovqatlanmoq',
      ['irregular'],
      [
        [
          'We usually eat dinner at seven.',
          'Biz odatda soat yettida kechki ovqatni yeymiz.',
        ],
      ],
    ),
  ),
  w(
    'work',
    'verb',
    '/wɜːk/',
    '/wɜːrk/',
    m(
      a1,
      'ishlamoq',
      'Pul topish uchun ish bajarmoq',
      ['regular'],
      [['My father works in a hospital.', 'Otam kasalxonada ishlaydi.']],
    ),
    m(
      a2,
      'ishlamoq (qurilma)',
      "Qurilma to'g'ri ishlamoq, faoliyat ko'rsatmoq",
      ['regular'],
      [["The lift isn't working again.", 'Lift yana ishlamayapti.']],
    ),
  ),
  w(
    'study',
    'verb',
    '/ˈstʌdi/',
    '/ˈstʌdi/',
    m(
      a1,
      "o'qimoq",
      "Bilim olish uchun o'qimoq, tahsil olmoq",
      ['regular'],
      [
        [
          'She is studying medicine at university.',
          "U universitetda tibbiyot bo'yicha tahsil olmoqda.",
        ],
      ],
    ),
  ),
  w(
    'help',
    'verb',
    '/help/',
    '/help/',
    m(
      a1,
      'yordam bermoq',
      "Biror kishiga ishni osonlashtirmoq, ko'maklashmoq",
      ['regular'],
      [
        [
          'Can you help me carry these bags?',
          "Bu sumkalarni ko'tarishga yordam bera olasizmi?",
        ],
      ],
    ),
  ),
  w(
    'understand',
    'verb',
    '/ˌʌndəˈstænd/',
    '/ˌʌndərˈstænd/',
    m(
      a1,
      'tushunmoq',
      "So'z, fikr yoki vaziyatning ma'nosini anglamoq",
      ['irregular'],
      [["I don't understand this question.", 'Men bu savolni tushunmayapman.']],
    ),
  ),
  w(
    'choose',
    'verb',
    '/tʃuːz/',
    '/tʃuːz/',
    m(
      a2,
      'tanlamoq',
      'Bir nechta narsadan birini tanlamoq',
      ['irregular'],
      [
        [
          'You can choose any colour you like.',
          'Istalgan rangni tanlashingiz mumkin.',
        ],
      ],
    ),
  ),
  w(
    'improve',
    'verb',
    '/ɪmˈpruːv/',
    '/ɪmˈpruːv/',
    m(
      a2,
      'yaxshilamoq',
      'Biror narsani avvalgidan yaxshiroq qilmoq',
      ['regular'],
      [
        [
          'I want to improve my English.',
          'Men ingliz tilimni yaxshilamoqchiman.',
        ],
      ],
    ),
  ),
  w(
    'borrow',
    'verb',
    '/ˈbɒrəʊ/',
    '/ˈbɑːroʊ/',
    m(
      a2,
      'qarzga olmoq',
      'Biror narsani qaytarib berish sharti bilan vaqtincha olmoq',
      ['regular'],
      [
        [
          'Can I borrow your pen for a minute?',
          "Ruchkangizni bir daqiqaga olib tursam bo'ladimi?",
        ],
      ],
    ),
  ),
  w(
    'achieve',
    'verb',
    '/əˈtʃiːv/',
    '/əˈtʃiːv/',
    m(
      b1,
      'erishmoq',
      'Mehnat va harakat bilan maqsadga erishmoq',
      ['regular'],
      [
        [
          'She achieved her goal of running a marathon.',
          'U marafon yugurish maqsadiga erishdi.',
        ],
      ],
    ),
  ),
  w(
    'avoid',
    'verb',
    '/əˈvɔɪd/',
    '/əˈvɔɪd/',
    m(
      b1,
      'saqlanmoq',
      'Biror narsadan qochmoq, uni qilmaslikka harakat qilmoq',
      ['regular'],
      [
        [
          'Try to avoid eating too much sugar.',
          "Ko'p shakar iste'mol qilishdan saqlaning.",
        ],
      ],
    ),
  ),
  w(
    'seek',
    'verb',
    '/siːk/',
    '/siːk/',
    m(
      b2,
      'izlamoq',
      'Biror narsani qidirmoq yoki olishga intilmoq',
      ['irregular', 'formal'],
      [
        [
          'Many young people seek work abroad.',
          "Ko'plab yoshlar chet elda ish izlaydi.",
        ],
      ],
    ),
  ),
  w(
    'undermine',
    'verb',
    '/ˌʌndəˈmaɪn/',
    '/ˌʌndərˈmaɪn/',
    m(
      c1,
      'putur yetkazmoq',
      'Biror narsani asta-sekin zaiflashtirmoq',
      ['regular'],
      [
        [
          "Constant criticism can undermine a child's confidence.",
          "Doimiy tanqid bolaning o'ziga bo'lgan ishonchiga putur yetkazishi mumkin.",
        ],
      ],
    ),
  ),
  w(
    'thrive',
    'verb',
    '/θraɪv/',
    '/θraɪv/',
    m(
      c1,
      'gullab-yashnamoq',
      'Muvaffaqiyatli rivojlanmoq, ravnaq topmoq',
      ['regular'],
      [
        [
          'Small businesses thrive in this part of the city.',
          'Shaharning bu qismida kichik bizneslar gullab-yashnaydi.',
        ],
      ],
    ),
  ),

  // --- phrasal verbs ---
  w(
    'give up',
    'phrasal verb',
    '/ɡɪv ˈʌp/',
    '/ɡɪv ˈʌp/',
    m(
      b1,
      'tashlamoq',
      "Biror odatni yoki ishni qilishni butunlay to'xtatmoq",
      ['irregular'],
      [['He gave up smoking last year.', "U o'tgan yili chekishni tashladi."]],
    ),
    m(
      b1,
      "taslim bo'lmoq",
      "Muvaffaqiyatga ishonmay, urinishni to'xtatmoq",
      ['irregular'],
      [["Don't give up — you're almost there!", "Taslim bo'lmang — oz qoldi!"]],
    ),
  ),
  w(
    'look after',
    'phrasal verb',
    '/lʊk ˈɑːftə/',
    '/lʊk ˈæftər/',
    m(
      a2,
      "g'amxo'rlik qilmoq",
      "Biror kishi yoki narsaga qarab turmoq, g'amxo'rlik qilmoq",
      ['regular'],
      [
        [
          "Can you look after my cat while I'm away?",
          "Men yo'qligimda mushugimga qarab tura olasizmi?",
        ],
      ],
    ),
  ),
  w(
    'find out',
    'phrasal verb',
    '/faɪnd ˈaʊt/',
    '/faɪnd ˈaʊt/',
    m(
      a2,
      'bilib olmoq',
      "Biror ma'lumotni aniqlamoq, bilib olmoq",
      ['irregular'],
      [
        [
          'I need to find out what time the train leaves.',
          "Poyezd soat nechada jo'nashini bilib olishim kerak.",
        ],
      ],
    ),
  ),

  // --- adjectives ---
  w(
    'big',
    'adjective',
    '/bɪɡ/',
    '/bɪɡ/',
    m(
      a1,
      'katta',
      'Hajmi yoki miqdori katta',
      [],
      [
        [
          'They have a big garden behind the house.',
          "Ularning uy ortida katta bog'i bor.",
        ],
      ],
    ),
  ),
  w(
    'happy',
    'adjective',
    '/ˈhæpi/',
    '/ˈhæpi/',
    m(
      a1,
      'xursand',
      'Mamnun va quvonchli holatdagi; baxtli',
      [],
      [["I'm so happy to see you!", "Sizni ko'rganimdan juda xursandman!"]],
    ),
  ),
  w(
    'cheap',
    'adjective',
    '/tʃiːp/',
    '/tʃiːp/',
    m(
      a1,
      'arzon',
      'Narxi past',
      [],
      [
        [
          'This restaurant is cheap but very good.',
          'Bu restoran arzon, lekin juda yaxshi.',
        ],
      ],
    ),
  ),
  w(
    'busy',
    'adjective',
    '/ˈbɪzi/',
    '/ˈbɪzi/',
    m(
      a1,
      'band',
      "Qiladigan ishi ko'p, bo'sh vaqti yo'q",
      [],
      [["I'm very busy this week.", 'Bu hafta juda bandman.']],
    ),
    m(
      a2,
      'gavjum',
      "Odam yoki transport ko'p bo'lgan (joy)",
      [],
      [
        [
          'This is one of the busiest streets in the city.',
          "Bu shahardagi eng gavjum ko'chalardan biri.",
        ],
      ],
    ),
  ),
  w(
    'important',
    'adjective',
    '/ɪmˈpɔːtnt/',
    '/ɪmˈpɔːrtnt/',
    m(
      a1,
      'muhim',
      'Katta ahamiyatga ega',
      [],
      [
        [
          "It's important to drink enough water.",
          'Yetarlicha suv ichish muhim.',
        ],
      ],
    ),
  ),
  w(
    'careful',
    'adjective',
    '/ˈkeəfl/',
    '/ˈkerfl/',
    m(
      a2,
      'ehtiyotkor',
      'Xato yoki xavfdan saqlanish uchun diqqat qiladigan',
      [],
      [['Be careful — the floor is wet.', "Ehtiyot bo'ling — pol ho'l."]],
    ),
  ),
  w(
    'cool',
    'adjective',
    '/kuːl/',
    '/kuːl/',
    m(
      a1,
      'salqin',
      'Biroz sovuq, yoqimli darajada sovuq',
      [],
      [
        [
          "It's cool in the evenings here.",
          "Bu yerda kechqurunlari salqin bo'ladi.",
        ],
      ],
    ),
    m(
      a2,
      "zo'r",
      "Juda yaxshi, ajoyib (so'zlashuvda)",
      ['informal'],
      [["That's a really cool jacket!", "Bu juda zo'r kurtka ekan!"]],
    ),
  ),
  w(
    'reliable',
    'adjective',
    '/rɪˈlaɪəbl/',
    '/rɪˈlaɪəbl/',
    m(
      b1,
      'ishonchli',
      "Ishonsa bo'ladigan, doimo yaxshi ishlaydigan",
      [],
      [
        [
          'We need a reliable car for the trip.',
          'Safar uchun bizga ishonchli mashina kerak.',
        ],
      ],
    ),
  ),
  w(
    'awesome',
    'adjective',
    '/ˈɔːsəm/',
    '/ˈɑːsəm/',
    m(
      b1,
      "zo'r",
      "Juda ajoyib, zo'r (so'zlashuvda)",
      ['informal'],
      [['The concert last night was awesome!', "Kechagi konsert zo'r bo'ldi!"]],
    ),
  ),
  w(
    'significant',
    'adjective',
    '/sɪɡˈnɪfɪkənt/',
    '/sɪɡˈnɪfɪkənt/',
    m(
      b2,
      'sezilarli',
      "Ahamiyatli yoki ta'sir ko'rsatadigan darajada katta",
      [],
      [
        [
          'There has been a significant increase in prices.',
          "Narxlarda sezilarli o'sish kuzatildi.",
        ],
      ],
    ),
  ),
  w(
    'ambiguous',
    'adjective',
    '/æmˈbɪɡjuəs/',
    '/æmˈbɪɡjuəs/',
    m(
      c1,
      "ikki ma'noli",
      "Bir nechta ma'noda tushunilishi mumkin bo'lgan; noaniq",
      [],
      [
        [
          'The wording of the contract is ambiguous.',
          'Shartnoma matnini ikki xil tushunish mumkin.',
        ],
      ],
    ),
  ),
  w(
    'sophisticated',
    'adjective',
    '/səˈfɪstɪkeɪtɪd/',
    '/səˈfɪstɪkeɪtɪd/',
    m(
      c1,
      'murakkab',
      'Juda rivojlangan va puxta ishlab chiqilgan (texnika, tizim)',
      [],
      [
        [
          'The phone uses sophisticated technology.',
          "Telefonda murakkab texnologiya qo'llanilgan.",
        ],
      ],
    ),
  ),

  // --- adverbs ---
  w(
    'quickly',
    'adverb',
    '/ˈkwɪkli/',
    '/ˈkwɪkli/',
    m(
      a1,
      'tez',
      'Katta tezlik bilan, qisqa vaqtda',
      [],
      [
        [
          'She quickly finished her homework.',
          'U uy vazifasini tezda tugatdi.',
        ],
      ],
    ),
  ),
  w(
    'always',
    'adverb',
    '/ˈɔːlweɪz/',
    '/ˈɔːlweɪz/',
    m(
      a1,
      'har doim',
      'Har safar, doimo',
      [],
      [
        [
          'He always drinks coffee in the morning.',
          'U har doim ertalab qahva ichadi.',
        ],
      ],
    ),
  ),
  w(
    'already',
    'adverb',
    '/ɔːlˈredi/',
    '/ɔːlˈredi/',
    m(
      a2,
      'allaqachon',
      'Kutilgandan oldin; shu paytgacha',
      [],
      [
        [
          "I've already seen this film.",
          "Men bu filmni allaqachon ko'rganman.",
        ],
      ],
    ),
  ),
  w(
    'probably',
    'adverb',
    '/ˈprɒbəbli/',
    '/ˈprɑːbəbli/',
    m(
      a2,
      'ehtimol',
      'Katta ehtimol bilan',
      [],
      [['It will probably rain tomorrow.', "Ertaga ehtimol yomg'ir yog'adi."]],
    ),
  ),
  w(
    'eventually',
    'adverb',
    '/ɪˈventʃuəli/',
    '/ɪˈventʃuəli/',
    m(
      b1,
      'oxir-oqibat',
      "Uzoq vaqt yoki ko'p harakatdan so'ng; nihoyat",
      [],
      [
        [
          'After hours of searching, we eventually found the keys.',
          "Soatlab qidirganimizdan so'ng, oxiri kalitlarni topdik.",
        ],
      ],
    ),
  ),
  w(
    'nevertheless',
    'adverb',
    '/ˌnevəðəˈles/',
    '/ˌnevərðəˈles/',
    m(
      b2,
      'shunga qaramay',
      'Oldin aytilganiga qaramasdan',
      ['formal'],
      [
        [
          'The task was difficult; nevertheless, they completed it on time.',
          "Vazifa qiyin edi, shunga qaramay ular uni o'z vaqtida bajarishdi.",
        ],
      ],
    ),
  ),

  // --- boshqa turkumlar ---
  w(
    'because',
    'conjunction',
    '/bɪˈkɒz/',
    '/bɪˈkɔːz/',
    m(
      a1,
      'chunki',
      'Sababni bildiradi',
      [],
      [
        [
          'I stayed at home because I was ill.',
          "Kasal bo'lganim uchun uyda qoldim.",
        ],
      ],
    ),
  ),
  w(
    'although',
    'conjunction',
    '/ɔːlˈðəʊ/',
    '/ɔːlˈðoʊ/',
    m(
      b1,
      'garchi',
      "...ga qaramay; garchi ... bo'lsa ham",
      [],
      [
        [
          'Although it was raining, we went for a walk.',
          "Yomg'ir yog'ayotgan bo'lsa ham, biz sayrga chiqdik.",
        ],
      ],
    ),
  ),
  w(
    'between',
    'preposition',
    '/bɪˈtwiːn/',
    '/bɪˈtwiːn/',
    m(
      a1,
      'orasida',
      "Ikki narsa yoki kishi oralig'ida",
      [],
      [
        [
          'The bank is between the post office and the café.',
          "Bank pochta bilan kafe o'rtasida joylashgan.",
        ],
      ],
    ),
  ),
  w(
    'everyone',
    'pronoun',
    '/ˈevriwʌn/',
    '/ˈevriwʌn/',
    m(
      a1,
      'hamma',
      'Har bir kishi, barcha odamlar',
      ['singular'],
      [
        [
          'Everyone in the class passed the exam.',
          "Sinfdagi hamma imtihondan o'tdi.",
        ],
      ],
      "Birlikdagi fe'l bilan ishlatiladi: Everyone is here.",
    ),
  ),
];

const EN_RU_WORDS: WordSeed[] = [
  w(
    'book',
    'noun',
    '/bʊk/',
    '/bʊk/',
    m(
      a1,
      'книга',
      'Печатное или электронное произведение, состоящее из страниц',
      ['countable'],
      [["I'm reading a really good book.", 'Я читаю очень хорошую книгу.']],
    ),
  ),
  w(
    'water',
    'noun',
    '/ˈwɔːtə/',
    '/ˈwɔːtər/',
    m(
      a1,
      'вода',
      'Прозрачная жидкость без цвета и запаха, необходимая для жизни',
      ['uncountable', 'singular'],
      [
        [
          'Can I have a glass of water, please?',
          'Можно мне стакан воды, пожалуйста?',
        ],
      ],
    ),
  ),
  w(
    'friend',
    'noun',
    '/frend/',
    '/frend/',
    m(
      a1,
      'друг',
      'Близкий человек, которому доверяешь',
      ['countable'],
      [['She is my best friend.', 'Она моя лучшая подруга.']],
    ),
  ),
  w(
    'go',
    'verb',
    '/ɡəʊ/',
    '/ɡoʊ/',
    m(
      a1,
      'идти, ехать',
      'Перемещаться из одного места в другое',
      ['irregular'],
      [['I go to school by bus.', 'Я езжу в школу на автобусе.']],
    ),
  ),
  w(
    'happy',
    'adjective',
    '/ˈhæpi/',
    '/ˈhæpi/',
    m(
      a1,
      'счастливый',
      'Довольный, испытывающий радость',
      [],
      [["I'm so happy to see you!", 'Я так рад тебя видеть!']],
    ),
  ),
];

// ---------------------------------------------------------------------------
// Runtime
// ---------------------------------------------------------------------------

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

type Stat = { created: number; updated: number; unchanged: number };
const stats: Record<string, Stat> = {};
const track = (model: string, kind: keyof Stat) => {
  stats[model] ??= { created: 0, updated: 0, unchanged: 0 };
  stats[model][kind]++;
};

/** existing ↔ desired: farq bormi (null/undefined teng hisoblanadi) */
const differs = (existing: object, desired: Record<string, unknown>) =>
  Object.entries(desired).some(
    ([k, v]) =>
      ((existing as Record<string, unknown>)[k] ?? null) !== (v ?? null),
  );

/**
 * Umumiy find-or-create(+update) yordamchisi.
 * find: tabiiy kalit bo'yicha qidiradi; desired maydonlari farq qilsa update qiladi.
 */
async function ensure<T extends { id: number }>(
  model: string,
  find: () => Promise<T | null>,
  create: () => Promise<T>,
  update: (id: number) => Promise<T>,
  desired: Record<string, unknown>,
): Promise<T> {
  const existing = await find();
  if (!existing) {
    track(model, 'created');
    return create();
  }
  if (differs(existing, desired)) {
    track(model, 'updated');
    return update(existing.id);
  }
  track(model, 'unchanged');
  return existing;
}

async function seedLanguages() {
  const ids = {} as Record<LangCode, number>;
  for (const lang of LANGUAGES) {
    const data = { ...lang };
    const row = await ensure(
      'language',
      () => db.language.findUnique({ where: { shortCode: lang.shortCode } }),
      () => db.language.create({ data }),
      (id) => db.language.update({ where: { id }, data }),
      data,
    );
    ids[lang.shortCode] = row.id;
  }
  return ids;
}

async function seedPartsOfSpeech(languageId: number, list: PosSeed[]) {
  const ids = new Map<string, number>();
  for (const pos of list) {
    const data = { languageId, ...pos };
    const row = await ensure(
      'partOfSpeech',
      () =>
        db.partOfSpeech.findUnique({
          where: { languageId_title: { languageId, title: pos.title } },
        }),
      () => db.partOfSpeech.create({ data }),
      (id) => db.partOfSpeech.update({ where: { id }, data }),
      data,
    );
    ids.set(pos.title, row.id);
  }
  return ids;
}

async function seedPropertyTaxonomy(
  languageId: number,
  posIds: Map<string, number>,
) {
  const propertyIds = new Map<PropValue, number>();
  for (const cat of EN_CATEGORIES) {
    const { pos, properties, ...fields } = cat;
    const data = { languageId, ...fields };
    const category = await ensure(
      'propertyCategory',
      () =>
        db.propertyCategory.findUnique({
          where: { languageId_title: { languageId, title: cat.title } },
        }),
      () => db.propertyCategory.create({ data }),
      (id) => db.propertyCategory.update({ where: { id }, data }),
      data,
    );

    for (const posTitle of pos) {
      const partOfSpeechId = posIds.get(posTitle)!;
      const key = {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId,
          propertyCategoryId: category.id,
        },
      };
      const link = await db.partOfSpeechPropertyCategory.findUnique({
        where: key,
      });
      if (link) {
        track('posPropertyCategory', 'unchanged');
      } else {
        await db.partOfSpeechPropertyCategory.create({
          data: { partOfSpeechId, propertyCategoryId: category.id },
        });
        track('posPropertyCategory', 'created');
      }
    }

    for (const [index, prop] of properties.entries()) {
      const pdata = {
        categoryId: category.id,
        value: prop.value,
        description: prop.description,
        position: index + 1,
      };
      const row = await ensure(
        'property',
        () =>
          db.property.findUnique({
            where: {
              categoryId_value: { categoryId: category.id, value: prop.value },
            },
          }),
        () => db.property.create({ data: pdata }),
        (id) => db.property.update({ where: { id }, data: pdata }),
        pdata,
      );
      propertyIds.set(prop.value, row.id);
    }
  }
  return propertyIds;
}

async function seedPronunciationCategories(languageId: number) {
  const ids = new Map<string, number>();
  for (const cat of EN_PRONUNCIATION_CATEGORIES) {
    const data = { languageId, ...cat };
    const row = await ensure(
      'pronunciationCategory',
      () =>
        db.pronunciationCategory.findUnique({
          where: { languageId_title: { languageId, title: cat.title } },
        }),
      () => db.pronunciationCategory.create({ data }),
      (id) => db.pronunciationCategory.update({ where: { id }, data }),
      data,
    );
    ids.set(cat.title, row.id);
  }
  return ids;
}

async function seedDictionary(
  title: string,
  description: string,
  sourceLanguageId: number,
  targetLanguageId: number,
  isActive: boolean,
) {
  const data = {
    title,
    description,
    sourceLanguageId,
    targetLanguageId,
    isActive,
  };
  return ensure(
    'dictionary',
    () =>
      db.dictionary.findFirst({
        where: { title, sourceLanguageId, targetLanguageId },
        orderBy: { id: 'asc' },
      }),
    () => db.dictionary.create({ data }),
    (id) => db.dictionary.update({ where: { id }, data }),
    data,
  );
}

async function seedWords(
  dictionaryId: number,
  words: WordSeed[],
  posIds: Map<string, number>,
  propertyIds: Map<PropValue, number>,
  pronIds: Map<string, number>,
) {
  for (const seed of words) {
    const partOfSpeechId = posIds.get(seed.pos)!;
    const normalizedValue = normalize(seed.value);
    const wdata = {
      dictionaryId,
      partOfSpeechId,
      value: seed.value,
      normalizedValue,
    };
    const word = await ensure(
      'word',
      () =>
        db.word.findUnique({
          where: {
            dictionaryId_normalizedValue_partOfSpeechId: {
              dictionaryId,
              normalizedValue,
              partOfSpeechId,
            },
          },
        }),
      () => db.word.create({ data: wdata }),
      (id) => db.word.update({ where: { id }, data: wdata }),
      wdata,
    );

    for (const [title, value] of [
      ['UK', seed.uk],
      ['US', seed.us],
    ] as const) {
      const categoryId = pronIds.get(title)!;
      const pdata = { wordId: word.id, categoryId, value, audio: null };
      await ensure(
        'pronunciation',
        () =>
          db.pronunciation.findFirst({
            where: { wordId: word.id, categoryId },
            orderBy: { id: 'asc' },
          }),
        () => db.pronunciation.create({ data: pdata }),
        (id) => db.pronunciation.update({ where: { id }, data: pdata }),
        { value },
      );
    }

    for (const [index, ms] of seed.meanings.entries()) {
      const position = index + 1;
      const mdata = {
        wordId: word.id,
        position,
        shortValue: ms.short,
        value: ms.value,
        normalizedValue: normalize(ms.value),
        notes: ms.notes ?? null,
        cefrLevel: ms.cefr,
      };
      const meaning = await ensure(
        'meaning',
        () =>
          db.meaning.findFirst({
            where: { wordId: word.id, position },
            orderBy: { id: 'asc' },
          }),
        () => db.meaning.create({ data: mdata }),
        (id) => db.meaning.update({ where: { id }, data: mdata }),
        mdata,
      );

      for (const [value, usage] of ms.examples) {
        const edata = { meaningId: meaning.id, value, usage };
        await ensure(
          'example',
          () =>
            db.example.findFirst({
              where: { meaningId: meaning.id, value },
              orderBy: { id: 'asc' },
            }),
          () => db.example.create({ data: edata }),
          (id) => db.example.update({ where: { id }, data: edata }),
          { usage },
        );
      }

      for (const prop of ms.props) {
        const propertyId = propertyIds.get(prop)!;
        const key = {
          meaningId_propertyId: { meaningId: meaning.id, propertyId },
        };
        if (await db.meaningProperty.findUnique({ where: key })) {
          track('meaningProperty', 'unchanged');
        } else {
          await db.meaningProperty.create({
            data: { meaningId: meaning.id, propertyId },
          });
          track('meaningProperty', 'created');
        }
      }
    }
  }
}

/** dictionary.wordCount ni haqiqiy so'zlar soniga tenglashtirish */
async function syncWordCount(dictionaryId: number) {
  const count = await db.word.count({ where: { dictionaryId } });
  const dict = await db.dictionary.findUniqueOrThrow({
    where: { id: dictionaryId },
  });
  if (dict.wordCount !== count) {
    await db.dictionary.update({
      where: { id: dictionaryId },
      data: { wordCount: count },
    });
  }
  return count;
}

async function seed() {
  const lang = await seedLanguages();
  const enPos = await seedPartsOfSpeech(lang.en, EN_POS);
  await seedPartsOfSpeech(lang.uz, UZ_POS);
  const propertyIds = await seedPropertyTaxonomy(lang.en, enPos);
  const pronIds = await seedPronunciationCategories(lang.en);

  const enUz = await seedDictionary(
    EN_UZ_TITLE,
    "Demo: A1–C1 darajadagi keng tarqalgan inglizcha so'zlar, o'zbekcha tarjima, talaffuz va misollar bilan",
    lang.en,
    lang.uz,
    true,
  );
  const enRu = await seedDictionary(
    EN_RU_TITLE,
    "Demo: tayyorlanayotgan (nofaol) inglizcha-ruscha lug'at, 5 ta so'z",
    lang.en,
    lang.ru,
    false,
  );

  await seedWords(enUz.id, EN_UZ_WORDS, enPos, propertyIds, pronIds);
  await seedWords(enRu.id, EN_RU_WORDS, enPos, propertyIds, pronIds);

  const uzCount = await syncWordCount(enUz.id);
  const ruCount = await syncWordCount(enRu.id);

  console.log('Demo seed natijasi:');
  console.table(stats);
  const total = (k: keyof Stat) =>
    Object.values(stats).reduce((sum, s) => sum + s[k], 0);
  console.log(
    `Jami: created=${total('created')}, updated=${total('updated')}, unchanged=${total('unchanged')}`,
  );
  console.log(
    `"${EN_UZ_TITLE}" wordCount=${uzCount}; "${EN_RU_TITLE}" wordCount=${ruCount}`,
  );
}

/**
 * Faqat demo lug'atlarni (so'zlar, ma'nolar, misollar, talaffuzlar, meaning_properties
 * kaskad bilan) va boshqa bog'liqligi qolmagan demo taksonomiyani o'chiradi.
 */
async function clean() {
  const removed: Record<string, number> = {};
  const add = (k: string, n: number) => (removed[k] = (removed[k] ?? 0) + n);

  const langs = await db.language.findMany({
    where: { shortCode: { in: LANGUAGES.map((l) => l.shortCode) } },
  });
  const byCode = new Map(langs.map((l) => [l.shortCode, l.id]));
  const en = byCode.get('en');

  // 1) Demo lug'atlar
  const dicts = await db.dictionary.findMany({
    where: {
      title: { in: [EN_UZ_TITLE, EN_RU_TITLE] },
      sourceLanguageId: en ?? -1,
    },
    select: { id: true },
  });
  if (dicts.length) {
    const ids = dicts.map((d) => d.id);
    add('word', await db.word.count({ where: { dictionaryId: { in: ids } } }));
    add(
      'dictionary',
      (await db.dictionary.deleteMany({ where: { id: { in: ids } } })).count,
    );
  }

  if (en !== undefined) {
    // 2) Xususiyatlar: ishlatilmagan demo property lar; kategoriya bo'shab qolsa - o'zi ham
    for (const cat of EN_CATEGORIES) {
      const category = await db.propertyCategory.findUnique({
        where: { languageId_title: { languageId: en, title: cat.title } },
        include: {
          properties: { include: { _count: { select: { meanings: true } } } },
        },
      });
      if (!category) continue;
      const seedValues = new Set<string>(cat.properties.map((p) => p.value));
      const deletable = category.properties.filter(
        (p) => seedValues.has(p.value) && p._count.meanings === 0,
      );
      if (deletable.length === category.properties.length) {
        await db.propertyCategory.delete({ where: { id: category.id } }); // properties + pos links kaskad
        add('propertyCategory', 1);
        add('property', deletable.length);
      } else if (deletable.length) {
        add(
          'property',
          (
            await db.property.deleteMany({
              where: { id: { in: deletable.map((p) => p.id) } },
            })
          ).count,
        );
      }
    }

    // 3) Talaffuz kategoriyalari (talaffuzlari qolmagan bo'lsa)
    add(
      'pronunciationCategory',
      (
        await db.pronunciationCategory.deleteMany({
          where: {
            languageId: en,
            title: { in: EN_PRONUNCIATION_CATEGORIES.map((c) => c.title) },
            pronunciations: { none: {} },
          },
        })
      ).count,
    );
  }

  // 4) So'z turkumlari (so'zlari va demo bo'lmagan kategoriya bog'lanishlari yo'q bo'lsa)
  for (const [code, list] of [
    ['en', EN_POS],
    ['uz', UZ_POS],
  ] as const) {
    const languageId = byCode.get(code);
    if (languageId === undefined) continue;
    add(
      'partOfSpeech',
      (
        await db.partOfSpeech.deleteMany({
          where: {
            languageId,
            title: { in: list.map((p) => p.title) },
            words: { none: {} },
            propertyCategories: { none: {} },
          },
        })
      ).count,
    );
  }

  // 5) Tillar: hech qanday bog'liq yozuv qolmagan bo'lsa
  for (const l of LANGUAGES) {
    const row = await db.language.findUnique({
      where: { shortCode: l.shortCode },
      include: {
        _count: {
          select: {
            partsOfSpeech: true,
            propertyCategories: true,
            pronunciationCategories: true,
            sourceDictionaries: true,
            targetDictionaries: true,
          },
        },
      },
    });
    if (!row || row.title !== l.title || row.nativeTitle !== l.nativeTitle)
      continue;
    if (Object.values(row._count).every((n) => n === 0)) {
      await db.language.delete({ where: { id: row.id } });
      add('language', 1);
    }
  }

  console.log("Demo clean natijasi (o'chirilganlar):");
  console.table(removed);
}

const isClean = process.argv.includes('--clean');

(isClean ? clean() : seed())
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
