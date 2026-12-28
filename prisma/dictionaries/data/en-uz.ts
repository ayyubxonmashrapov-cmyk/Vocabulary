/**
 * Inglizcha – o'zbekcha lug'at (en-uz): 148 ta asosiy so'z, A1–B2.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Oxford University Press, "The Oxford 3000 by CEFR level" (PDF) —
 *    so'zlar ro'yxati va har bir so'z+turkum uchun CEFR darajasi:
 *    https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000_by_CEFR_level.pdf
 *  - Oxford Advanced Learner's Dictionary (OALD) onlayn maqolalari —
 *    UK va US IPA, ma'nolar (sense) darajasidagi CEFR belgilari, grammatik
 *    kodlar ([countable], [uncountable], [plural], [transitive], [intransitive])
 *    va uslub belgilari ((informal)):
 *    https://www.oxfordlearnersdictionaries.com/definition/english/<maqola>
 *    (masalan: .../definition/english/time_1, .../definition/english/can1)
 *  - Fe'llarning noqoidali shakllari (V2/V3) va sifat/ravish darajalari —
 *    o'sha OALD maqolalaridagi shakllar jadvali va "comparative/superlative"
 *    ma'lumotlari bo'yicha.
 *
 * CEFR qanday qo'yilgan:
 *  - Har bir ma'noning `cefr` qiymati OALD maqolasidagi o'sha ma'noning
 *    (sense) CEFR belgisidan olingan. Maqolada bitta ma'no bo'lib, unga
 *    alohida belgi qo'yilmagan bo'lsa (food, teacher, apple, advice, two …),
 *    "Oxford 3000 by CEFR level" ro'yxatidagi so'z+turkum darajasi olingan.
 *  - Taqsimot: A1 — ma'nolarning aksariyati, A2 — bir qismi, B1 — bir nechta
 *    (friendship, kind, question 2-ma'no, see 3-ma'no, they 2-ma'no …).
 *    Darajasi aniqlanmagan ma'no kiritilmagan.
 *
 * Talaffuz: IPA aynan OALD dagidek (UK = BrE, US = NAmE). OALD ning hozirgi
 * NAmE transkripsiyasida GOAT unlisi /əʊ/ bilan yoziladi (go /ɡəʊ/) — o'zgartirilmadi.
 * Kuchli/kuchsiz shaklga ega yordamchi so'zlarda (you, he, at, and, but, can,
 * must, because) urg'uli (kuchli) shakl berilgan.
 *
 * Keyin qo'shilgan 30 ta so'z (dream … nature, travel … share, find out,
 * look after, famous … brave) boshqacha tekshirilgan, chunki OALD maqolalari ochilmadi:
 *  - CEFR — "American Oxford 3000" ro'yxatidagi so'z+turkum darajasi (ma'no
 *    darajasida emas); find out va look after — Cambridge "A2 Key" so'zlar
 *    ro'yxatida borligi uchun A2.
 *  - IPA OALD uslubida yozilgan, lekin OALD bilan solishtirilmagan; US
 *    talaffuzi (frazali fe'llardan tashqari) CMU Pronouncing Dictionary bilan
 *    solishtirilgan.
 *
 * O'zbekcha tarjimalar: zamonaviy adabiy o'zbek tili, lotin yozuvi, ASCII
 * apostrof (o', g'). Misollar OALD ma'no ta'riflariga mos, o'quvchi darajasidagi
 * qisqa gaplar.
 */
import type { DictionarySeed } from '../types';

const UK = (v: string) => ({ category: 'UK', value: v });
const US = (v: string) => ({ category: 'US', value: v });
const C = { category: 'Countability', value: 'countable' };
const U = { category: 'Countability', value: 'uncountable' };
const REG = { category: 'Tense', value: 'regular' };
const IRR = { category: 'Tense', value: 'irregular' };
const T = { category: 'Transitivity', value: 'transitive' };
const I = { category: 'Transitivity', value: 'intransitive' };
const ER = { category: 'Comparison', value: '-er/-est' };
const MORE = { category: 'Comparison', value: 'more/most' };
const CMP_IRR = { category: 'Comparison', value: 'irregular' };
const PERS = { category: 'Pronoun type', value: 'personal' };
const SG = { category: 'Number', value: 'singular' };
const PL = { category: 'Number', value: 'plural' };
const COORD = { category: 'Conjunction type', value: 'coordinating' };
const SUBORD = { category: 'Conjunction type', value: 'subordinating' };
const INSEP = { category: 'Separability', value: 'inseparable' };
const CARD = { category: 'Numeral type', value: 'cardinal' };

const d: DictionarySeed = {
  sourceLanguage: 'en',
  targetLanguage: 'uz',
  title: "Inglizcha – o'zbekcha lug'at",
  description:
    "Ingliz tilining eng muhim 148 ta asosiy so'zi (asosan A1–A2, bir nechtasi B1–B2): ot, fe'l, frazali fe'l, sifat, ravish, olmosh, predlog, bog'lovchi, son, undov va modal fe'llar. So'zlar va CEFR darajalari Oxford 3000 (CEFR bo'yicha) ro'yxati hamda Oxford Advanced Learner's Dictionary ma'no belgilari asosida; Britaniya va Amerika talaffuzi (IPA) berilgan. Har bir ma'noda o'zbekcha tarjima va tarjimali misol gap bor.",
  isActive: true,
  words: [
    // ───────────────────────────── noun ─────────────────────────────
    {
      value: 'book',
      pos: 'noun',
      pronunciations: [UK('/bʊk/'), US('/bʊk/')],
      meanings: [
        {
          value: "kitob — muqovaga tikilgan bosma sahifalar yoki elektron shakldagi asar",
          shortValue: 'kitob',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'She is reading a book about animals.',
              usage: "U hayvonlar haqida kitob o'qiyapti.",
            },
          ],
        },
      ],
    },
    {
      value: 'house',
      pos: 'noun',
      pronunciations: [UK('/haʊs/'), US('/haʊs/')],
      meanings: [
        {
          value: "uy — odamlar, odatda bir oila yashaydigan bino",
          shortValue: 'uy',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'They live in a big house.', usage: 'Ular katta uyda yashaydi.' },
          ],
        },
      ],
    },
    {
      value: 'family',
      pos: 'noun',
      pronunciations: [UK('/ˈfæməli/'), US('/ˈfæməli/')],
      meanings: [
        {
          value: "oila — ota-ona va ularning farzandlari",
          shortValue: 'oila',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'I have a small family.', usage: 'Mening oilam kichik.' },
          ],
        },
        {
          value: "farzandlar, bolalar (er-xotin yoki kishining, ayniqsa yosh bolalari)",
          shortValue: 'farzandlar',
          cefr: 'a2',
          properties: [C, U],
          examples: [
            {
              value: 'They want to start a family.',
              usage: "Ular farzand ko'rishni xohlashadi.",
            },
          ],
        },
      ],
    },
    {
      value: 'friend',
      pos: 'noun',
      pronunciations: [UK('/frend/'), US('/frend/')],
      meanings: [
        {
          value: "do'st, o'rtoq — yaxshi taniydigan va yoqtiradigan kishi",
          shortValue: "do'st",
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'He is my best friend.', usage: "U mening eng yaqin do'stim." },
          ],
        },
        {
          value: "ijtimoiy tarmoqdagi do'st (kontaktlar ro'yxatidagi kishi)",
          shortValue: "do'st (ijtimoiy tarmoqda)",
          cefr: 'a2',
          properties: [C],
          examples: [
            {
              value: 'She has 300 friends on Facebook.',
              usage: "Uning Facebookda 300 ta do'sti bor.",
            },
          ],
        },
      ],
    },
    {
      value: 'water',
      pos: 'noun',
      pronunciations: [UK('/ˈwɔːtə(r)/'), US('/ˈwɔːtər/')],
      meanings: [
        {
          value: "suv — rangsiz, hidsiz va ta'msiz suyuqlik",
          shortValue: 'suv',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Can I have a glass of water, please?',
              usage: "Bir stakan suv bersangiz bo'ladimi?",
            },
          ],
        },
      ],
    },
    {
      value: 'food',
      pos: 'noun',
      pronunciations: [UK('/fuːd/'), US('/fuːd/')],
      meanings: [
        {
          value: "ovqat, oziq-ovqat — odamlar yoki hayvonlar yeydigan narsalar",
          shortValue: 'ovqat',
          cefr: 'a1',
          properties: [U, C],
          examples: [
            {
              value: 'We need to buy some food.',
              usage: 'Biz oziq-ovqat sotib olishimiz kerak.',
            },
          ],
        },
      ],
    },
    {
      value: 'time',
      pos: 'noun',
      pronunciations: [UK('/taɪm/'), US('/taɪm/')],
      meanings: [
        {
          value: "vaqt — daqiqa, soat, kun bilan o'lchanadigan muddat",
          shortValue: 'vaqt',
          cefr: 'a1',
          properties: [U],
          examples: [
            { value: "I don't have much time.", usage: "Vaqtim ko'p emas." },
          ],
        },
        {
          value: "soat — soatda ko'rsatilgan vaqt",
          shortValue: 'soat (vaqt)',
          cefr: 'a1',
          properties: [U],
          examples: [{ value: 'What time is it?', usage: "Soat necha bo'ldi?" }],
        },
        {
          value: "marta — biror ish qilingan yoki sodir bo'lgan holat",
          shortValue: 'marta',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'I have been to London three times.',
              usage: "Men Londonda uch marta bo'lganman.",
            },
          ],
        },
      ],
    },
    {
      value: 'day',
      pos: 'noun',
      pronunciations: [UK('/deɪ/'), US('/deɪ/')],
      meanings: [
        {
          value: 'kun — 24 soatlik vaqt',
          shortValue: 'kun',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'There are seven days in a week.',
              usage: 'Bir haftada yetti kun bor.',
            },
          ],
        },
        {
          value: "kunduz — tongdan qorong'i tushguncha bo'lgan yorug' vaqt",
          shortValue: 'kunduz',
          cefr: 'a1',
          properties: [C, U],
          examples: [
            {
              value: 'The days are longer in summer.',
              usage: "Yozda kunlar uzunroq bo'ladi.",
            },
          ],
        },
      ],
    },
    {
      value: 'year',
      pos: 'noun',
      pronunciations: [UK('/jɪə(r)/'), US('/jɪr/')],
      meanings: [
        {
          value: "yil — 12 oylik davr (1-yanvardan 31-dekabrgacha yoki istalgan paytdan boshlab)",
          shortValue: 'yil',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'We moved to Tashkent last year.',
              usage: "Biz o'tgan yili Toshkentga ko'chib keldik.",
            },
            { value: 'My brother is ten years old.', usage: "Ukam o'n yoshda." },
          ],
        },
      ],
    },
    {
      value: 'school',
      pos: 'noun',
      pronunciations: [UK('/skuːl/'), US('/skuːl/')],
      meanings: [
        {
          value: "maktab — bolalar ta'lim oladigan joy",
          shortValue: 'maktab',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'My sister goes to school by bus.',
              usage: 'Singlim maktabga avtobusda boradi.',
            },
          ],
        },
        {
          value: "darslar, o'qish vaqti — kun davomida maktabdagi mashg'ulotlar",
          shortValue: "darslar (maktabda)",
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: "School starts at eight o'clock.",
              usage: 'Darslar soat sakkizda boshlanadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'teacher',
      pos: 'noun',
      pronunciations: [UK('/ˈtiːtʃə(r)/'), US('/ˈtiːtʃər/')],
      meanings: [
        {
          value: "o'qituvchi, muallim — kasbi dars berish bo'lgan kishi",
          shortValue: "o'qituvchi",
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'Our teacher is very kind.',
              usage: "Bizning o'qituvchimiz juda mehribon.",
            },
          ],
        },
      ],
    },
    {
      value: 'student',
      pos: 'noun',
      pronunciations: [UK('/ˈstjuːdnt/'), US('/ˈstuːdnt/')],
      meanings: [
        {
          value: "talaba — universitet yoki kollejda o'qiydigan kishi",
          shortValue: 'talaba',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'My brother is a university student.',
              usage: 'Akam universitet talabasi.',
            },
          ],
        },
        {
          value: "o'quvchi — maktabda (ayniqsa o'rta maktabda) o'qiydigan bola",
          shortValue: "o'quvchi",
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'There are thirty students in our class.',
              usage: "Sinfimizda o'ttizta o'quvchi bor.",
            },
          ],
        },
      ],
    },
    {
      value: 'city',
      pos: 'noun',
      pronunciations: [UK('/ˈsɪti/'), US('/ˈsɪti/')],
      meanings: [
        {
          value: 'shahar — katta va muhim aholi punkti',
          shortValue: 'shahar',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'Samarkand is an old city.', usage: 'Samarqand — qadimiy shahar.' },
          ],
        },
      ],
    },
    {
      value: 'money',
      pos: 'noun',
      pronunciations: [UK('/ˈmʌni/'), US('/ˈmʌni/')],
      meanings: [
        {
          value: "pul — ishlab topiladigan va narsa sotib olishda ishlatiladigan vosita",
          shortValue: 'pul',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: "I don't have any money with me.",
              usage: "Yonimda umuman pul yo'q.",
            },
          ],
        },
      ],
    },
    {
      value: 'job',
      pos: 'noun',
      pronunciations: [UK('/dʒɒb/'), US('/dʒɑːb/')],
      meanings: [
        {
          value: "ish, lavozim — doimiy maosh olinadigan ish joyi",
          shortValue: 'ish (lavozim)',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'My father has a new job.', usage: 'Otamning yangi ishi bor.' },
          ],
        },
        {
          value: "yumush, vazifa — bajarilishi kerak bo'lgan muayyan ish",
          shortValue: 'yumush',
          cefr: 'a2',
          properties: [C],
          examples: [
            {
              value: 'I have a few jobs to do at home.',
              usage: 'Uyda bir nechta qiladigan ishim bor.',
            },
          ],
        },
      ],
    },
    {
      value: 'morning',
      pos: 'noun',
      pronunciations: [UK('/ˈmɔːnɪŋ/'), US('/ˈmɔːrnɪŋ/')],
      meanings: [
        {
          value: "ertalab, tong — uyg'ongandan tushgacha bo'lgan vaqt",
          shortValue: 'ertalab',
          cefr: 'a1',
          properties: [C, U],
          examples: [
            {
              value: 'I drink coffee every morning.',
              usage: 'Men har kuni ertalab qahva ichaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'night',
      pos: 'noun',
      pronunciations: [UK('/naɪt/'), US('/naɪt/')],
      meanings: [
        {
          value: "tun, kecha — ikki kun orasidagi qorong'i vaqt",
          shortValue: 'tun',
          cefr: 'a1',
          properties: [C, U],
          examples: [
            { value: 'The baby cried all night.', usage: "Chaqaloq tun bo'yi yig'ladi." },
          ],
        },
        {
          value: "kechqurun — uxlashga yotguncha bo'lgan vaqt",
          shortValue: 'kechqurun',
          cefr: 'a1',
          properties: [C, U],
          examples: [
            {
              value: "Let's go to the cinema on Saturday night.",
              usage: 'Shanba kuni kechqurun kinoga boraylik.',
            },
          ],
        },
      ],
    },
    {
      value: 'child',
      pos: 'noun',
      pronunciations: [UK('/tʃaɪld/'), US('/tʃaɪld/')],
      meanings: [
        {
          value: "bola — hali voyaga yetmagan inson",
          shortValue: 'bola',
          notes: "Ko'plik shakli noqoidali: children /ˈtʃɪldrən/.",
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'The children are playing in the garden.',
              usage: "Bolalar bog'da o'ynashyapti.",
            },
          ],
        },
        {
          value: "farzand — har qanday yoshdagi o'g'il yoki qiz",
          shortValue: 'farzand',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'They have three children.', usage: 'Ularning uchta farzandi bor.' },
          ],
        },
      ],
    },
    {
      value: 'man',
      pos: 'noun',
      pronunciations: [UK('/mæn/'), US('/mæn/')],
      meanings: [
        {
          value: 'erkak, kishi — katta yoshli erkak inson',
          shortValue: 'erkak',
          notes: "Ko'plik shakli noqoidali: men /men/.",
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'A tall man opened the door.',
              usage: "Eshikni baland bo'yli bir erkak ochdi.",
            },
          ],
        },
      ],
    },
    {
      value: 'woman',
      pos: 'noun',
      pronunciations: [UK('/ˈwʊmən/'), US('/ˈwʊmən/')],
      meanings: [
        {
          value: 'ayol, xotin-qiz — katta yoshli ayol inson',
          shortValue: 'ayol',
          notes: "Ko'plik shakli noqoidali: women /ˈwɪmɪn/.",
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'The woman next to me was reading a newspaper.',
              usage: "Yonimdagi ayol gazeta o'qiyotgan edi.",
            },
          ],
        },
      ],
    },
    {
      value: 'mother',
      pos: 'noun',
      pronunciations: [UK('/ˈmʌðə(r)/'), US('/ˈmʌðər/')],
      meanings: [
        {
          value: 'ona',
          shortValue: 'ona',
          cefr: 'a1',
          properties: [C],
          examples: [{ value: 'My mother is a doctor.', usage: 'Onam shifokor.' }],
        },
      ],
    },
    {
      value: 'father',
      pos: 'noun',
      pronunciations: [UK('/ˈfɑːðə(r)/'), US('/ˈfɑːðər/')],
      meanings: [
        {
          value: 'ota',
          shortValue: 'ota',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'His father works in a bank.', usage: 'Uning otasi bankda ishlaydi.' },
          ],
        },
      ],
    },
    {
      value: 'apple',
      pos: 'noun',
      pronunciations: [UK('/ˈæpl/'), US('/ˈæpl/')],
      meanings: [
        {
          value: "olma — qizil yoki yashil po'stli, ichi oq dumaloq meva",
          shortValue: 'olma',
          cefr: 'a1',
          properties: [C],
          examples: [
            { value: 'She eats an apple every day.', usage: 'U har kuni bitta olma yeydi.' },
          ],
        },
      ],
    },
    {
      value: 'bread',
      pos: 'noun',
      pronunciations: [UK('/bred/'), US('/bred/')],
      meanings: [
        {
          value: "non — un, suv va xamirturushdan pishiriladigan oziq",
          shortValue: 'non',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Can you buy some bread on your way home?',
              usage: 'Uyga qaytayotib non olib kela olasanmi?',
            },
          ],
        },
      ],
    },
    {
      value: 'weather',
      pos: 'noun',
      pronunciations: [UK('/ˈweðə(r)/'), US('/ˈweðər/')],
      meanings: [
        {
          value: "ob-havo — muayyan joy va vaqtdagi havo holati",
          shortValue: 'ob-havo',
          cefr: 'a1',
          properties: [U],
          examples: [
            { value: 'The weather is very nice today.', usage: 'Bugun havo juda yaxshi.' },
          ],
        },
      ],
    },
    {
      value: 'advice',
      pos: 'noun',
      pronunciations: [UK('/ədˈvaɪs/'), US('/ədˈvaɪs/')],
      meanings: [
        {
          value: 'maslahat — kishiga nima qilish kerakligi haqidagi fikr yoki taklif',
          shortValue: 'maslahat',
          notes: "Sanalmaydi: a piece of advice — bitta maslahat (an advice emas).",
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Can you give me some advice?',
              usage: 'Menga maslahat bera olasizmi?',
            },
          ],
        },
      ],
    },
    {
      value: 'information',
      pos: 'noun',
      pronunciations: [UK('/ˌɪnfəˈmeɪʃn/'), US('/ˌɪnfərˈmeɪʃn/')],
      meanings: [
        {
          value: "ma'lumot, axborot — kimdir yoki nimadir haqidagi faktlar",
          shortValue: "ma'lumot",
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'For more information, visit our website.',
              usage: "Batafsil ma'lumot uchun saytimizga kiring.",
            },
          ],
        },
      ],
    },
    {
      value: 'people',
      pos: 'noun',
      pronunciations: [UK('/ˈpiːpl/'), US('/ˈpiːpl/')],
      meanings: [
        {
          value: 'odamlar, kishilar',
          shortValue: 'odamlar',
          notes: "Ko'plik ma'nosida keladi, fe'l ham ko'plikda: People are…",
          cefr: 'a1',
          properties: [PL],
          examples: [
            {
              value: 'There were a lot of people at the concert.',
              usage: "Konsertda odam juda ko'p edi.",
            },
          ],
        },
      ],
    },
    {
      value: 'question',
      pos: 'noun',
      pronunciations: [UK('/ˈkwestʃən/'), US('/ˈkwestʃən/')],
      meanings: [
        {
          value: "savol — ma'lumot so'rash uchun aytilgan gap yoki so'z",
          shortValue: 'savol',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'Can I ask you a question?',
              usage: "Sizga bir savol bersam bo'ladimi?",
            },
          ],
        },
        {
          value: "masala — muhokama qilinishi yoki hal etilishi kerak bo'lgan mavzu",
          shortValue: 'masala',
          cefr: 'b1',
          properties: [C],
          examples: [
            {
              value: 'The question of money is very important.',
              usage: 'Pul masalasi juda muhim.',
            },
          ],
        },
      ],
    },
    {
      value: 'language',
      pos: 'noun',
      pronunciations: [UK('/ˈlæŋɡwɪdʒ/'), US('/ˈlæŋɡwɪdʒ/')],
      meanings: [
        {
          value: "til — muayyan xalq yoki mamlakatning so'zlashuv va yozuv tizimi",
          shortValue: 'til',
          cefr: 'a1',
          properties: [C],
          examples: [
            {
              value: 'How many languages do you speak?',
              usage: 'Siz nechta tilda gaplashasiz?',
            },
          ],
        },
        {
          value: "til, nutq — insonning tovush va so'zlar orqali muloqot qilishi",
          shortValue: 'til (umuman)',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Children learn language very quickly.',
              usage: "Bolalar tilni juda tez o'rganadi.",
            },
          ],
        },
      ],
    },
    {
      value: 'idea',
      pos: 'noun',
      pronunciations: [UK('/aɪˈdɪə/'), US('/aɪˈdiːə/')],
      meanings: [
        {
          value: "fikr, g'oya, taklif — nima qilish haqidagi reja yoki o'y",
          shortValue: 'fikr',
          cefr: 'a1',
          properties: [C],
          examples: [{ value: "That's a good idea!", usage: 'Bu yaxshi fikr!' }],
        },
        {
          value: "tasavvur — biror narsa haqida ongdagi taxminiy tushuncha",
          shortValue: 'tasavvur',
          cefr: 'a2',
          properties: [U, SG],
          examples: [
            {
              value: 'I have no idea where she lives.',
              usage: 'Uning qayerda yashashini umuman bilmayman.',
            },
          ],
        },
      ],
    },
    {
      value: 'news',
      pos: 'noun',
      pronunciations: [UK('/njuːz/'), US('/nuːz/')],
      meanings: [
        {
          value: "xabar, yangilik — yaqinda sodir bo'lgan voqea haqidagi ma'lumot",
          shortValue: 'xabar',
          notes: "Sanalmaydi, fe'l birlikda: The news is good.",
          cefr: 'a1',
          properties: [U],
          examples: [
            { value: 'I have some good news for you.', usage: 'Senga yaxshi xabarim bor.' },
          ],
        },
        {
          value: 'yangiliklar — televizor yoki radiodagi muntazam axborot eshittirishi',
          shortValue: 'yangiliklar (eshittirish)',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'I watch the news every evening.',
              usage: "Men har kuni kechqurun yangiliklarni ko'raman.",
            },
          ],
        },
      ],
    },
    {
      value: 'friendship',
      pos: 'noun',
      pronunciations: [UK('/ˈfrendʃɪp/'), US('/ˈfrendʃɪp/')],
      meanings: [
        {
          value: "do'stlik — do'stlar o'rtasidagi munosabat",
          shortValue: "do'stlik",
          cefr: 'b1',
          properties: [C],
          examples: [
            {
              value: 'Their friendship began at school.',
              usage: "Ularning do'stligi maktabda boshlangan.",
            },
          ],
        },
      ],
    },

    {
      value: 'dream',
      pos: 'noun',
      pronunciations: [UK('/driːm/'), US('/driːm/')],
      meanings: [
        {
          value: "tush — uyqu paytida ko'riladigan voqea va tasvirlar",
          shortValue: 'tush',
          cefr: 'a2',
          properties: [C],
          examples: [
            {
              value: 'I had a strange dream last night.',
              usage: "Kecha tunda g'alati tush ko'rdim.",
            },
          ],
        },
        {
          value: 'orzu — kishi juda istaydigan, amalga oshishini kutadigan narsa',
          shortValue: 'orzu',
          cefr: 'a2',
          properties: [C],
          examples: [
            {
              value: 'Her dream is to become a doctor.',
              usage: "Uning orzusi — shifokor bo'lish.",
            },
          ],
        },
      ],
    },
    {
      value: 'future',
      pos: 'noun',
      pronunciations: [UK('/ˈfjuːtʃə(r)/'), US('/ˈfjuːtʃər/')],
      meanings: [
        {
          value: 'kelajak — hozirdan keyin keladigan vaqt',
          shortValue: 'kelajak',
          cefr: 'a1',
          properties: [SG],
          examples: [
            {
              value: 'What are your plans for the future?',
              usage: 'Kelajak uchun qanday rejalaringiz bor?',
            },
          ],
        },
      ],
    },
    {
      value: 'success',
      pos: 'noun',
      pronunciations: [UK('/səkˈses/'), US('/səkˈses/')],
      meanings: [
        {
          value: "muvaffaqiyat — ko'zlangan maqsadga yoki yaxshi natijaga erishish",
          shortValue: 'muvaffaqiyat',
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Hard work is the key to success.',
              usage: 'Mehnat — muvaffaqiyat kaliti.',
            },
          ],
        },
      ],
    },
    {
      value: 'failure',
      pos: 'noun',
      pronunciations: [UK('/ˈfeɪljə(r)/'), US('/ˈfeɪljər/')],
      meanings: [
        {
          value: 'muvaffaqiyatsizlik — maqsadga erisha olmaslik',
          shortValue: 'muvaffaqiyatsizlik',
          cefr: 'b2',
          properties: [U],
          examples: [
            {
              value: 'Do not be afraid of failure.',
              usage: "Muvaffaqiyatsizlikdan qo'rqmang.",
            },
          ],
        },
      ],
    },
    {
      value: 'knowledge',
      pos: 'noun',
      pronunciations: [UK('/ˈnɒlɪdʒ/'), US('/ˈnɑːlɪdʒ/')],
      meanings: [
        {
          value: "bilim — o'qish yoki tajriba orqali olingan ma'lumot va tushunchalar",
          shortValue: 'bilim',
          cefr: 'a2',
          properties: [U],
          examples: [
            {
              value: 'She has a good knowledge of history.',
              usage: 'U tarixni yaxshi biladi.',
            },
          ],
        },
      ],
    },
    {
      value: 'technology',
      pos: 'noun',
      pronunciations: [UK('/tekˈnɒlədʒi/'), US('/tekˈnɑːlədʒi/')],
      meanings: [
        {
          value: "texnologiya — ilmiy bilimlarni amalda, masalan yangi qurilmalar yaratishda qo'llash",
          shortValue: 'texnologiya',
          cefr: 'a2',
          properties: [U, C],
          examples: [
            {
              value: 'Technology is changing the way we learn.',
              usage: "Texnologiya o'rganish usulimizni o'zgartirmoqda.",
            },
          ],
        },
      ],
    },
    {
      value: 'journey',
      pos: 'noun',
      pronunciations: [UK('/ˈdʒɜːni/'), US('/ˈdʒɜːrni/')],
      meanings: [
        {
          value: "safar, yo'l — bir joydan boshqa joyga, ayniqsa uzoqqa borish",
          shortValue: 'safar',
          cefr: 'b1',
          properties: [C],
          examples: [
            {
              value: 'The journey takes about three hours.',
              usage: 'Safar taxminan uch soat davom etadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'adventure',
      pos: 'noun',
      pronunciations: [UK('/ədˈventʃə(r)/'), US('/ədˈventʃər/')],
      meanings: [
        {
          value: "sarguzasht — g'ayrioddiy, hayajonli yoki xavfli voqea yoki safar",
          shortValue: 'sarguzasht',
          cefr: 'a2',
          properties: [C],
          examples: [
            {
              value: 'Our trip to the mountains was a real adventure.',
              usage: "Tog'larga safarimiz haqiqiy sarguzasht bo'ldi.",
            },
          ],
        },
      ],
    },
    {
      value: 'opportunity',
      pos: 'noun',
      pronunciations: [UK('/ˌɒpəˈtjuːnəti/'), US('/ˌɑːpərˈtuːnəti/')],
      meanings: [
        {
          value: 'imkoniyat — biror ishni qilish uchun qulay vaqt yoki sharoit',
          shortValue: 'imkoniyat',
          cefr: 'a2',
          properties: [C, U],
          examples: [
            {
              value: 'This is a great opportunity to practise your English.',
              usage: 'Bu ingliz tilingizni mashq qilish uchun ajoyib imkoniyat.',
            },
          ],
        },
      ],
    },
    {
      value: 'health',
      pos: 'noun',
      pronunciations: [UK('/helθ/'), US('/helθ/')],
      meanings: [
        {
          value: "sog'liq, salomatlik — inson tanasi yoki ruhiyatining holati",
          shortValue: "sog'liq",
          cefr: 'a1',
          properties: [U],
          examples: [
            {
              value: 'Fresh fruit is good for your health.',
              usage: "Yangi mevalar sog'liq uchun foydali.",
            },
          ],
        },
      ],
    },
    {
      value: 'culture',
      pos: 'noun',
      pronunciations: [UK('/ˈkʌltʃə(r)/'), US('/ˈkʌltʃər/')],
      meanings: [
        {
          value: "madaniyat — xalq yoki jamiyatning urf-odatlari, san'ati va turmush tarzi",
          shortValue: 'madaniyat',
          cefr: 'a1',
          properties: [U, C],
          examples: [
            {
              value: 'I want to learn more about Uzbek culture.',
              usage: "Men o'zbek madaniyati haqida ko'proq bilmoqchiman.",
            },
          ],
        },
      ],
    },
    {
      value: 'nature',
      pos: 'noun',
      pronunciations: [UK('/ˈneɪtʃə(r)/'), US('/ˈneɪtʃər/')],
      meanings: [
        {
          value: "tabiat — inson yaratmagan olam: o'simliklar, hayvonlar, tog'lar, dengizlar",
          shortValue: 'tabiat',
          cefr: 'a2',
          properties: [U],
          examples: [
            {
              value: 'We must protect nature.',
              usage: 'Biz tabiatni asrashimiz kerak.',
            },
          ],
        },
      ],
    },
    // ───────────────────────────── verb ─────────────────────────────
    {
      value: 'go',
      pos: 'verb',
      pronunciations: [UK('/ɡəʊ/'), US('/ɡəʊ/')],
      meanings: [
        {
          value: "bormoq, ketmoq — bir joydan boshqa joyga harakat qilmoq",
          shortValue: 'bormoq',
          notes: 'go — went — gone',
          cefr: 'a1',
          properties: [IRR, I],
          examples: [
            { value: 'I go to work by metro.', usage: 'Men ishga metroda boraman.' },
          ],
        },
        {
          value: "(biror ish uchun) bormoq — muayyan maqsadda biror joyga bormoq",
          shortValue: '(…ga) bormoq',
          cefr: 'a1',
          properties: [IRR, I],
          examples: [
            {
              value: 'Do you want to go swimming?',
              usage: 'Suzishga borishni xohlaysanmi?',
            },
          ],
        },
      ],
    },
    {
      value: 'come',
      pos: 'verb',
      pronunciations: [UK('/kʌm/'), US('/kʌm/')],
      meanings: [
        {
          value: "kelmoq — so'zlovchi yoki biror joy tomon harakat qilmoq, yetib kelmoq",
          shortValue: 'kelmoq',
          notes: 'come — came — come',
          cefr: 'a1',
          properties: [IRR, I],
          examples: [
            { value: 'Come here, please.', usage: 'Bu yerga keling, iltimos.' },
          ],
        },
        {
          value: "kelmoq, sodir bo'lmoq (vaqt, fasl, voqea haqida)",
          shortValue: "kelmoq (sodir bo'lmoq)",
          cefr: 'a2',
          properties: [IRR, I],
          examples: [
            { value: 'Winter came early this year.', usage: 'Bu yil qish erta keldi.' },
          ],
        },
      ],
    },
    {
      value: 'eat',
      pos: 'verb',
      pronunciations: [UK('/iːt/'), US('/iːt/')],
      meanings: [
        {
          value: "yemoq — ovqatni og'izga solib chaynab yutmoq",
          shortValue: 'yemoq',
          notes: 'eat — ate — eaten',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [{ value: "I don't eat meat.", usage: "Men go'sht yemayman." }],
        },
        {
          value: 'ovqatlanmoq',
          shortValue: 'ovqatlanmoq',
          cefr: 'a1',
          properties: [IRR, I],
          examples: [
            {
              value: 'Where shall we eat tonight?',
              usage: 'Bugun kechqurun qayerda ovqatlanamiz?',
            },
          ],
        },
      ],
    },
    {
      value: 'drink',
      pos: 'verb',
      pronunciations: [UK('/drɪŋk/'), US('/drɪŋk/')],
      meanings: [
        {
          value: 'ichmoq — suyuqlikni yutmoq',
          shortValue: 'ichmoq',
          notes: 'drink — drank — drunk',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'She drinks green tea every day.',
              usage: "U har kuni ko'k choy ichadi.",
            },
          ],
        },
        {
          value: 'ichkilik ichmoq — spirtli ichimlik ichmoq (ayniqsa muntazam)',
          shortValue: 'ichkilik ichmoq',
          cefr: 'a2',
          properties: [IRR, I],
          examples: [
            {
              value: "He doesn't drink or smoke.",
              usage: 'U ichmaydi ham, chekmaydi ham.',
            },
          ],
        },
      ],
    },
    {
      value: 'read',
      pos: 'verb',
      pronunciations: [UK('/riːd/'), US('/riːd/')],
      meanings: [
        {
          value: "o'qimoq — yozilgan yoki bosilgan matnni ko'rib tushunmoq",
          shortValue: "o'qimoq",
          notes: 'read /riːd/ — read /red/ — read /red/',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I read the newspaper every morning.',
              usage: "Men har kuni ertalab gazeta o'qiyman.",
            },
          ],
        },
      ],
    },
    {
      value: 'write',
      pos: 'verb',
      pronunciations: [UK('/raɪt/'), US('/raɪt/')],
      meanings: [
        {
          value: "yozmoq — qog'oz yoki boshqa sirtga harf va raqamlar tushirmoq",
          shortValue: 'yozmoq',
          notes: 'write — wrote — written',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'Please write your name here.',
              usage: 'Iltimos, ismingizni shu yerga yozing.',
            },
          ],
        },
        {
          value: 'xat yozmoq — biror kishiga xat yoki xabar yozib yubormoq',
          shortValue: 'xat yozmoq',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I wrote a letter to my grandmother.',
              usage: 'Men buvimga xat yozdim.',
            },
          ],
        },
      ],
    },
    {
      value: 'speak',
      pos: 'verb',
      pronunciations: [UK('/spiːk/'), US('/spiːk/')],
      meanings: [
        {
          value: "gapirmoq, so'zlashmoq — kimgadir biror narsa haqida gapirmoq",
          shortValue: 'gapirmoq',
          notes: 'speak — spoke — spoken',
          cefr: 'a1',
          properties: [IRR, I],
          examples: [
            {
              value: 'Can I speak to Anna, please?',
              usage: "Anna bilan gaplashsam bo'ladimi?",
            },
          ],
        },
        {
          value: '(biror tilda) gapira olmoq, tilni bilmoq',
          shortValue: '(tilda) gapirmoq',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            { value: 'Do you speak English?', usage: 'Siz inglizcha gapirasizmi?' },
          ],
        },
      ],
    },
    {
      value: 'see',
      pos: 'verb',
      pronunciations: [UK('/siː/'), US('/siː/')],
      meanings: [
        {
          value: "ko'rmoq — ko'z bilan idrok qilmoq",
          shortValue: "ko'rmoq",
          notes: 'see — saw — seen',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I can see the mountains from my window.',
              usage: "Derazamdan tog'larni ko'ra olaman.",
            },
          ],
        },
        {
          value: "ko'rishmoq, uchrashmoq — kimdir bilan uchrashmoq",
          shortValue: "ko'rishmoq",
          cefr: 'a1',
          properties: [IRR, T],
          examples: [{ value: "I'll see you tomorrow.", usage: "Ertaga ko'rishamiz." }],
        },
        {
          value: 'tushunmoq, anglamoq',
          shortValue: 'tushunmoq',
          cefr: 'b1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I see what you mean.',
              usage: 'Nima demoqchi ekaningizni tushunaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'know',
      pos: 'verb',
      pronunciations: [UK('/nəʊ/'), US('/nəʊ/')],
      meanings: [
        {
          value: "bilmoq — ongida ma'lumotga ega bo'lmoq",
          shortValue: 'bilmoq',
          notes: 'know — knew — known',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'Do you know his phone number?',
              usage: 'Uning telefon raqamini bilasizmi?',
            },
          ],
        },
        {
          value: "tanimoq — kishi, joy yoki narsa bilan tanish bo'lmoq",
          shortValue: 'tanimoq',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            {
              value: 'I have known her for ten years.',
              usage: "Men uni o'n yildan beri taniyman.",
            },
          ],
        },
      ],
    },
    {
      value: 'think',
      pos: 'verb',
      pronunciations: [UK('/θɪŋk/'), US('/θɪŋk/')],
      meanings: [
        {
          value: "deb o'ylamoq, hisoblamoq — biror fikrda bo'lmoq",
          shortValue: "deb o'ylamoq",
          notes: 'think — thought — thought',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I think it will rain today.',
              usage: "Menimcha, bugun yomg'ir yog'adi.",
            },
          ],
        },
        {
          value: "o'ylamoq, fikr yuritmoq — aqlni ishlatmoq",
          shortValue: "o'ylamoq",
          cefr: 'a1',
          properties: [IRR, I, T],
          examples: [
            {
              value: 'Think before you answer.',
              usage: "Javob berishdan oldin o'ylab ko'ring.",
            },
          ],
        },
      ],
    },
    {
      value: 'make',
      pos: 'verb',
      pronunciations: [UK('/meɪk/'), US('/meɪk/')],
      meanings: [
        {
          value: 'yasamoq, tayyorlamoq — biror narsani yaratmoq yoki tayyorlamoq',
          shortValue: 'tayyorlamoq',
          notes: 'make — made — made',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            {
              value: 'My mother is making dinner.',
              usage: 'Onam kechki ovqat tayyorlayapti.',
            },
          ],
        },
        {
          value: "biror holatga solmoq, -tirmoq (his-tuyg'u uyg'otmoq)",
          shortValue: '…qilmoq (holatga solmoq)',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            { value: 'This song makes me happy.', usage: "Bu qo'shiq meni xursand qiladi." },
          ],
        },
      ],
    },
    {
      value: 'give',
      pos: 'verb',
      pronunciations: [UK('/ɡɪv/'), US('/ɡɪv/')],
      meanings: [
        {
          value: 'bermoq, uzatmoq — biror narsani kishining qo‘liga bermoq',
          shortValue: 'bermoq',
          notes: 'give — gave — given',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            { value: 'Give me the book, please.', usage: 'Kitobni menga bering, iltimos.' },
          ],
        },
        {
          value: "sovg'a qilmoq, hadya etmoq",
          shortValue: "sovg'a qilmoq",
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'What did they give you for your birthday?',
              usage: "Tug'ilgan kuningga senga nima sovg'a qilishdi?",
            },
          ],
        },
      ],
    },
    {
      value: 'buy',
      pos: 'verb',
      pronunciations: [UK('/baɪ/'), US('/baɪ/')],
      meanings: [
        {
          value: "sotib olmoq — pul to'lab biror narsaga ega bo'lmoq",
          shortValue: 'sotib olmoq',
          notes: 'buy — bought — bought',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I bought a new phone yesterday.',
              usage: 'Kecha yangi telefon sotib oldim.',
            },
          ],
        },
      ],
    },
    {
      value: 'sell',
      pos: 'verb',
      pronunciations: [UK('/sel/'), US('/sel/')],
      meanings: [
        {
          value: 'sotmoq — biror narsani pulga almashtirib bermoq',
          shortValue: 'sotmoq',
          notes: 'sell — sold — sold',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'They sell fruit and vegetables at the market.',
              usage: 'Ular bozorda meva va sabzavot sotishadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'open',
      pos: 'verb',
      pronunciations: [UK('/ˈəʊpən/'), US('/ˈəʊpən/')],
      meanings: [
        {
          value: 'ochmoq — eshik, deraza, qopqoq kabilarni ochiq holatga keltirmoq',
          shortValue: 'ochmoq',
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'Could you open the window, please?',
              usage: 'Derazani ochib yubora olasizmi?',
            },
          ],
        },
        {
          value: 'ochmoq — kompyuter dasturi yoki faylni ishga tushirmoq',
          shortValue: 'ochmoq (fayl)',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: 'Open the file and read the text.',
              usage: "Faylni oching va matnni o'qing.",
            },
          ],
        },
      ],
    },
    {
      value: 'close',
      pos: 'verb',
      pronunciations: [UK('/kləʊz/'), US('/kləʊz/')],
      meanings: [
        {
          value: 'yopmoq — eshik, deraza, ko‘z kabilarni yopiq holatga keltirmoq',
          shortValue: 'yopmoq',
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [{ value: 'Please close the door.', usage: 'Iltimos, eshikni yoping.' }],
        },
        {
          value: "yopilmoq — do'kon, muassasa ma'lum vaqtga ishini to'xtatmoq",
          shortValue: 'yopilmoq',
          cefr: 'a1',
          properties: [REG, I, T],
          examples: [
            {
              value: 'The shop closes at nine.',
              usage: "Do'kon soat to'qqizda yopiladi.",
            },
          ],
        },
      ],
    },
    {
      value: 'like',
      pos: 'verb',
      pronunciations: [UK('/laɪk/'), US('/laɪk/')],
      meanings: [
        {
          value: "yoqtirmoq — biror narsa yoki kishini yoqimli deb bilmoq",
          shortValue: 'yoqtirmoq',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            { value: 'Do you like football?', usage: 'Futbolni yoqtirasizmi?' },
          ],
        },
        {
          value: "istamoq (would like — muloyim iltimos yoki taklif)",
          shortValue: 'istamoq (muloyim)',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: "I'd like a cup of tea, please.",
              usage: 'Bir piyola choy istardim.',
            },
          ],
        },
      ],
    },
    {
      value: 'love',
      pos: 'verb',
      pronunciations: [UK('/lʌv/'), US('/lʌv/')],
      meanings: [
        {
          value: "sevmoq — kimgadir kuchli mehr va muhabbat his qilmoq",
          shortValue: 'sevmoq',
          cefr: 'a1',
          properties: [REG, T],
          examples: [{ value: 'I love you.', usage: 'Men seni sevaman.' }],
        },
        {
          value: "juda yaxshi ko'rmoq — biror narsani juda yoqtirmoq",
          shortValue: "juda yaxshi ko'rmoq",
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: 'She loves reading.',
              usage: "U kitob o'qishni juda yaxshi ko'radi.",
            },
          ],
        },
      ],
    },
    {
      value: 'live',
      pos: 'verb',
      pronunciations: [UK('/lɪv/'), US('/lɪv/')],
      meanings: [
        {
          value: 'yashamoq, istiqomat qilmoq — biror joyda uyi bo‘lmoq',
          shortValue: 'yashamoq (joyda)',
          cefr: 'a1',
          properties: [REG, I],
          examples: [{ value: 'Where do you live?', usage: 'Qayerda yashaysiz?' }],
        },
        {
          value: "yashamoq, umr ko'rmoq — tirik bo'lmoq",
          shortValue: 'yashamoq (tirik bo‘lmoq)',
          cefr: 'a1',
          properties: [REG, I],
          examples: [
            {
              value: 'My grandfather lived to the age of ninety.',
              usage: "Bobom to'qson yoshgacha yashagan.",
            },
          ],
        },
      ],
    },
    {
      value: 'learn',
      pos: 'verb',
      pronunciations: [UK('/lɜːn/'), US('/lɜːrn/')],
      meanings: [
        {
          value: "o'rganmoq — o'qish yoki tajriba orqali bilim yoki ko'nikma olmoq",
          shortValue: "o'rganmoq",
          notes: 'learn — learned/learnt — learned/learnt',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            { value: 'I am learning English.', usage: "Men ingliz tilini o'rganyapman." },
          ],
        },
        {
          value: 'yodlamoq, yod olmoq',
          shortValue: 'yodlamoq',
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            {
              value: 'We have to learn this poem by heart.',
              usage: "Biz bu she'rni yod olishimiz kerak.",
            },
          ],
        },
      ],
    },
    {
      value: 'teach',
      pos: 'verb',
      pronunciations: [UK('/tiːtʃ/'), US('/tiːtʃ/')],
      meanings: [
        {
          value: "dars bermoq, o'qitmoq — maktab yoki universitetda dars bermoq",
          shortValue: 'dars bermoq',
          notes: 'teach — taught — taught',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'She teaches maths at a school.',
              usage: 'U maktabda matematikadan dars beradi.',
            },
          ],
        },
        {
          value: "o'rgatmoq — kimgadir biror ishni qilishni ko'rsatmoq",
          shortValue: "o'rgatmoq",
          cefr: 'a1',
          properties: [IRR, T],
          examples: [
            { value: 'My father taught me to swim.', usage: "Otam menga suzishni o'rgatgan." },
          ],
        },
      ],
    },
    {
      value: 'start',
      pos: 'verb',
      pronunciations: [UK('/stɑːt/'), US('/stɑːrt/')],
      meanings: [
        {
          value: 'boshlamoq — biror ishni qila boshlamoq',
          shortValue: 'boshlamoq',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: 'We start work at nine.',
              usage: "Biz ishni soat to'qqizda boshlaymiz.",
            },
          ],
        },
        {
          value: 'boshlanmoq',
          shortValue: 'boshlanmoq',
          cefr: 'a1',
          properties: [REG, I],
          examples: [
            {
              value: 'The film starts at 7 p.m.',
              usage: 'Film kechki soat 7 da boshlanadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'finish',
      pos: 'verb',
      pronunciations: [UK('/ˈfɪnɪʃ/'), US('/ˈfɪnɪʃ/')],
      meanings: [
        {
          value: 'tugatmoq, yakunlamoq — biror ishni oxiriga yetkazmoq',
          shortValue: 'tugatmoq',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: 'Have you finished your homework?',
              usage: 'Uy vazifangni tugatdingmi?',
            },
          ],
        },
        {
          value: 'tugamoq, nihoyasiga yetmoq',
          shortValue: 'tugamoq',
          cefr: 'a1',
          properties: [REG, I],
          examples: [
            { value: "The lesson finishes at 2 o'clock.", usage: 'Dars soat 2 da tugaydi.' },
          ],
        },
      ],
    },
    {
      value: 'work',
      pos: 'verb',
      pronunciations: [UK('/wɜːk/'), US('/wɜːrk/')],
      meanings: [
        {
          value: "ishlamoq, mehnat qilmoq — jismoniy yoki aqliy kuch sarflamoq",
          shortValue: 'mehnat qilmoq',
          cefr: 'a1',
          properties: [REG, I],
          examples: [{ value: 'He works very hard.', usage: "U juda ko'p mehnat qiladi." }],
        },
        {
          value: "ishlamoq — biror joyda ishda bo'lmoq",
          shortValue: 'ishlamoq (ishxonada)',
          cefr: 'a1',
          properties: [REG, I],
          examples: [
            {
              value: 'My sister works in a hospital.',
              usage: 'Opam kasalxonada ishlaydi.',
            },
          ],
        },
        {
          value: "ishlamoq — mashina yoki qurilma soz bo'lmoq",
          shortValue: 'ishlamoq (qurilma)',
          cefr: 'a2',
          properties: [REG, I],
          examples: [{ value: "The lift isn't working.", usage: 'Lift ishlamayapti.' }],
        },
      ],
    },
    {
      value: 'remember',
      pos: 'verb',
      pronunciations: [UK('/rɪˈmembə(r)/'), US('/rɪˈmembər/')],
      meanings: [
        {
          value: 'eslamoq, yodda saqlamoq — voqea yoki kishini xotirada saqlamoq',
          shortValue: 'eslamoq',
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'I remember my first day at school.',
              usage: 'Maktabdagi birinchi kunimni eslayman.',
            },
          ],
        },
        {
          value: 'unutmaslik — biror ishni qilishni esdan chiqarmaslik',
          shortValue: 'unutmaslik',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            { value: 'Remember to buy some milk.', usage: 'Sut olishni unutma.' },
          ],
        },
      ],
    },
    {
      value: 'forget',
      pos: 'verb',
      pronunciations: [UK('/fəˈɡet/'), US('/fərˈɡet/')],
      meanings: [
        {
          value: 'unutmoq — qilish kerak bo‘lgan ishni esdan chiqarmoq',
          shortValue: 'unutmoq',
          notes: 'forget — forgot — forgotten',
          cefr: 'a1',
          properties: [IRR, T, I],
          examples: [
            {
              value: "Don't forget to call your mother.",
              usage: "Onangga qo'ng'iroq qilishni unutma.",
            },
          ],
        },
        {
          value: 'esdan chiqarmoq — biror narsani eslay olmaslik',
          shortValue: 'esdan chiqarmoq',
          cefr: 'a2',
          properties: [IRR, T, I],
          examples: [
            {
              value: "I've forgotten her name.",
              usage: 'Uning ismini esimdan chiqarib qo‘ydim.',
            },
          ],
        },
      ],
    },

    {
      value: 'travel',
      pos: 'verb',
      pronunciations: [UK('/ˈtrævl/'), US('/ˈtrævl/')],
      meanings: [
        {
          value: 'sayohat qilmoq, safar qilmoq — bir joydan boshqa joyga borish',
          shortValue: 'sayohat qilmoq',
          cefr: 'a1',
          properties: [REG, I],
          examples: [
            {
              value: 'I love travelling to new places.',
              usage: "Men yangi joylarga sayohat qilishni yaxshi ko'raman.",
            },
          ],
        },
      ],
    },
    {
      value: 'discover',
      pos: 'verb',
      pronunciations: [UK('/dɪˈskʌvə(r)/'), US('/dɪˈskʌvər/')],
      meanings: [
        {
          value: "kashf qilmoq, topmoq — ilgari noma'lum bo'lgan narsani birinchi bo'lib aniqlash",
          shortValue: 'kashf qilmoq',
          cefr: 'a2',
          properties: [REG, T],
          examples: [
            {
              value: 'Scientists have discovered a new planet.',
              usage: 'Olimlar yangi sayyorani kashf qilishdi.',
            },
          ],
        },
      ],
    },
    {
      value: 'explore',
      pos: 'verb',
      pronunciations: [UK('/ɪkˈsplɔː(r)/'), US('/ɪkˈsplɔːr/')],
      meanings: [
        {
          value: "o'rganib chiqmoq, kezib chiqmoq — joyni yaxshiroq bilish uchun aylanib ko'rish",
          shortValue: 'kezib chiqmoq',
          cefr: 'b1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'We spent the day exploring the old city.',
              usage: "Biz kunni eski shaharni kezib o'tkazdik.",
            },
          ],
        },
      ],
    },
    {
      value: 'achieve',
      pos: 'verb',
      pronunciations: [UK('/əˈtʃiːv/'), US('/əˈtʃiːv/')],
      meanings: [
        {
          value: 'erishmoq — harakat va mehnat bilan maqsadga yetish',
          shortValue: 'erishmoq',
          cefr: 'a2',
          properties: [REG, T],
          examples: [
            {
              value: 'You can achieve your goals if you work hard.',
              usage: "Ko'p mehnat qilsangiz, maqsadlaringizga erisha olasiz.",
            },
          ],
        },
      ],
    },
    {
      value: 'imagine',
      pos: 'verb',
      pronunciations: [UK('/ɪˈmædʒɪn/'), US('/ɪˈmædʒɪn/')],
      meanings: [
        {
          value: 'tasavvur qilmoq — biror narsani xayolda gavdalantirish',
          shortValue: 'tasavvur qilmoq',
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'Imagine a world without music.',
              usage: 'Musiqasiz dunyoni tasavvur qiling.',
            },
          ],
        },
      ],
    },
    {
      value: 'improve',
      pos: 'verb',
      pronunciations: [UK('/ɪmˈpruːv/'), US('/ɪmˈpruːv/')],
      meanings: [
        {
          value: "yaxshilamoq, yaxshilanmoq — avvalgidan yaxshiroq qilish yoki bo'lish",
          shortValue: 'yaxshilamoq, yaxshilanmoq',
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'I want to improve my English.',
              usage: 'Men ingliz tilimni yaxshilamoqchiman.',
            },
          ],
        },
      ],
    },
    {
      value: 'create',
      pos: 'verb',
      pronunciations: [UK('/kriˈeɪt/'), US('/kriˈeɪt/')],
      meanings: [
        {
          value: 'yaratmoq — yangi narsani yuzaga keltirish',
          shortValue: 'yaratmoq',
          cefr: 'a1',
          properties: [REG, T],
          examples: [
            {
              value: 'They created a new website for students.',
              usage: "Ular o'quvchilar uchun yangi sayt yaratishdi.",
            },
          ],
        },
      ],
    },
    {
      value: 'share',
      pos: 'verb',
      pronunciations: [UK('/ʃeə(r)/'), US('/ʃer/')],
      meanings: [
        {
          value: "bo'lishmoq, baham ko'rmoq — biror narsani boshqalar bilan birga ishlatish yoki ularga ham berish",
          shortValue: "bo'lishmoq",
          cefr: 'a1',
          properties: [REG, T, I],
          examples: [
            {
              value: 'He shared his lunch with a friend.',
              usage: "U tushligini do'sti bilan bo'lishdi.",
            },
          ],
        },
      ],
    },
    // ───────────────────────────── phrasal verb ─────────────────────────────
    {
      value: 'find out',
      pos: 'phrasal verb',
      pronunciations: [UK('/ˌfaɪnd ˈaʊt/'), US('/ˌfaɪnd ˈaʊt/')],
      meanings: [
        {
          value: "bilib olmoq, aniqlamoq — so'rab, o'qib yoki izlab ma'lumot olish",
          shortValue: 'bilib olmoq',
          cefr: 'a2',
          properties: [IRR, T, I],
          examples: [
            {
              value: 'I need to find out what time the train leaves.',
              usage: 'Poyezd soat nechada ketishini bilib olishim kerak.',
            },
          ],
        },
      ],
    },
    {
      value: 'look after',
      pos: 'phrasal verb',
      pronunciations: [UK('/ˌlʊk ˈɑːftə(r)/'), US('/ˌlʊk ˈæftər/')],
      meanings: [
        {
          value: "g'amxo'rlik qilmoq, qaramoq — biror kishi yoki narsaning holi uchun javobgar bo'lish",
          shortValue: 'qaramoq',
          cefr: 'a2',
          properties: [REG, T, INSEP],
          examples: [
            {
              value: 'She looks after her little brother after school.',
              usage: 'U maktabdan keyin ukasiga qaraydi.',
            },
          ],
        },
      ],
    },
    // ─────────────────────────── adjective ───────────────────────────
    {
      value: 'good',
      pos: 'adjective',
      pronunciations: [UK('/ɡʊd/'), US('/ɡʊd/')],
      meanings: [
        {
          value: 'yaxshi, sifatli — yuqori yoki maqbul darajadagi',
          shortValue: 'yaxshi',
          notes: 'good — better — best',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [{ value: 'This is a very good film.', usage: 'Bu juda yaxshi film.' }],
        },
        {
          value: 'yoqimli, maroqli',
          shortValue: 'yoqimli',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [{ value: 'We had a good holiday.', usage: "Ta'tilimiz yaxshi o'tdi." }],
        },
        {
          value: "usta, mohir — biror ishni yaxshi qila oladigan (good at …)",
          shortValue: 'mohir',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [
            { value: 'She is good at maths.', usage: 'U matematikani yaxshi biladi.' },
          ],
        },
      ],
    },
    {
      value: 'bad',
      pos: 'adjective',
      pronunciations: [UK('/bæd/'), US('/bæd/')],
      meanings: [
        {
          value: "yomon, noxush — muammoli, ko'ngilsiz",
          shortValue: 'yomon',
          notes: 'bad — worse — worst',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [{ value: 'I have some bad news.', usage: 'Menda yomon xabar bor.' }],
        },
        {
          value: 'sifatsiz, past darajadagi',
          shortValue: 'sifatsiz',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [
            {
              value: 'The food in this café is bad.',
              usage: 'Bu kafedagi ovqat yomon.',
            },
          ],
        },
        {
          value: "jiddiy, og'ir (kasallik, xato va h.k.)",
          shortValue: "og'ir, jiddiy",
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [{ value: 'She has a bad cold.', usage: 'U qattiq shamollagan.' }],
        },
      ],
    },
    {
      value: 'big',
      pos: 'adjective',
      pronunciations: [UK('/bɪɡ/'), US('/bɪɡ/')],
      meanings: [
        {
          value: "katta — o'lchami, miqdori yoki darajasi katta",
          shortValue: 'katta',
          cefr: 'a1',
          properties: [ER],
          examples: [
            { value: 'They live in a big city.', usage: 'Ular katta shaharda yashaydi.' },
          ],
        },
        {
          value: "katta (yoshi kattaroq): big sister — opa, big brother — aka",
          shortValue: 'katta (yoshda)',
          cefr: 'a2',
          properties: [ER],
          examples: [{ value: 'This is my big sister.', usage: 'Bu mening opam.' }],
        },
        {
          value: 'muhim, jiddiy',
          shortValue: 'muhim',
          cefr: 'a2',
          properties: [ER],
          examples: [{ value: "It's a big decision.", usage: 'Bu muhim qaror.' }],
        },
      ],
    },
    {
      value: 'small',
      pos: 'adjective',
      pronunciations: [UK('/smɔːl/'), US('/smɔːl/')],
      meanings: [
        {
          value: "kichik, kichkina — o'lchami, soni yoki miqdori katta emas",
          shortValue: 'kichik',
          cefr: 'a1',
          properties: [ER],
          examples: [
            { value: 'Our flat is quite small.', usage: 'Bizning kvartiramiz ancha kichik.' },
          ],
        },
        {
          value: 'yosh, kichkina (bola haqida)',
          shortValue: 'yosh (bola)',
          cefr: 'a1',
          properties: [ER],
          examples: [
            {
              value: 'They have two small children.',
              usage: 'Ularning ikkita yosh bolasi bor.',
            },
          ],
        },
      ],
    },
    {
      value: 'new',
      pos: 'adjective',
      pronunciations: [UK('/njuː/'), US('/nuː/')],
      meanings: [
        {
          value: "yangi — yaqinda yaratilgan, sotib olingan yoki avval bo'lmagan",
          shortValue: 'yangi',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'I need a new phone.', usage: 'Menga yangi telefon kerak.' }],
        },
        {
          value: 'yangi kelgan, hali tanish bo‘lmagan (joy yoki ishga)',
          shortValue: 'yangi (kelgan)',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'Are you new here?', usage: 'Siz bu yerda yangimisiz?' }],
        },
      ],
    },
    {
      value: 'old',
      pos: 'adjective',
      pronunciations: [UK('/əʊld/'), US('/əʊld/')],
      meanings: [
        {
          value: "…yoshda (yosh haqida so'raganda va aytganda)",
          shortValue: '…yoshda',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'How old are you?', usage: 'Necha yoshdasiz?' }],
        },
        {
          value: 'keksa, qari — uzoq yashagan',
          shortValue: 'keksa',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'My grandfather is very old.', usage: 'Bobom juda keksa.' }],
        },
        {
          value: 'eski — ancha vaqtdan beri mavjud yoki ishlatilgan',
          shortValue: 'eski',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'This is an old house.', usage: 'Bu eski uy.' }],
        },
      ],
    },
    {
      value: 'young',
      pos: 'adjective',
      pronunciations: [UK('/jʌŋ/'), US('/jʌŋ/')],
      meanings: [
        {
          value: "yosh — hali katta yoshga yetmagan, qari emas",
          shortValue: 'yosh',
          cefr: 'a1',
          properties: [ER],
          examples: [
            {
              value: 'She is too young to drive.',
              usage: 'U mashina haydash uchun hali juda yosh.',
            },
          ],
        },
      ],
    },
    {
      value: 'happy',
      pos: 'adjective',
      pronunciations: [UK('/ˈhæpi/'), US('/ˈhæpi/')],
      meanings: [
        {
          value: 'xursand, baxtli — quvonch his qiladigan yoki ko‘rsatadigan',
          shortValue: 'xursand',
          cefr: 'a1',
          properties: [ER],
          examples: [
            {
              value: 'The children look very happy.',
              usage: "Bolalar juda xursand ko'rinadi.",
            },
          ],
        },
        {
          value: "mamnun, rozi — biror narsadan qoniqqan",
          shortValue: 'mamnun',
          cefr: 'a2',
          properties: [ER],
          examples: [
            {
              value: 'Are you happy with your new job?',
              usage: 'Yangi ishingizdan mamnunmisiz?',
            },
          ],
        },
      ],
    },
    {
      value: 'sad',
      pos: 'adjective',
      pronunciations: [UK('/sæd/'), US('/sæd/')],
      meanings: [
        {
          value: "g'amgin, xafa — qayg'uli holatdagi",
          shortValue: 'xafa',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'Why are you so sad?', usage: 'Nega bunchalik xafasan?' }],
        },
        {
          value: "qayg'uli, achinarli — kishini xafa qiladigan",
          shortValue: "qayg'uli",
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: "It's a very sad story.", usage: "Bu juda qayg'uli hikoya." }],
        },
      ],
    },
    {
      value: 'hot',
      pos: 'adjective',
      pronunciations: [UK('/hɒt/'), US('/hɑːt/')],
      meanings: [
        {
          value: 'issiq, qaynoq — harorati yuqori',
          shortValue: 'issiq',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: "It's very hot today.", usage: 'Bugun juda issiq.' }],
        },
        {
          value: "achchiq — qalampir va ziravorli (ovqat haqida)",
          shortValue: 'achchiq',
          cefr: 'b1',
          properties: [ER],
          examples: [
            {
              value: 'This soup is too hot for me.',
              usage: "Bu sho'rva men uchun juda achchiq.",
            },
          ],
        },
      ],
    },
    {
      value: 'cold',
      pos: 'adjective',
      pronunciations: [UK('/kəʊld/'), US('/kəʊld/')],
      meanings: [
        {
          value: 'sovuq — harorati odatdagidan past',
          shortValue: 'sovuq',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: "It's cold outside.", usage: 'Tashqarida sovuq.' }],
        },
        {
          value: 'sovuq, sovutilgan (ovqat yoki ichimlik haqida)',
          shortValue: 'sovuq (ichimlik)',
          cefr: 'a1',
          properties: [ER],
          examples: [
            { value: 'Would you like a cold drink?', usage: 'Sovuq ichimlik istaysizmi?' },
          ],
        },
      ],
    },
    {
      value: 'easy',
      pos: 'adjective',
      pronunciations: [UK('/ˈiːzi/'), US('/ˈiːzi/')],
      meanings: [
        {
          value: "oson, yengil — ko'p kuch talab qilmaydigan",
          shortValue: 'oson',
          cefr: 'a1',
          properties: [ER],
          examples: [{ value: 'The test was very easy.', usage: 'Test juda oson edi.' }],
        },
      ],
    },
    {
      value: 'difficult',
      pos: 'adjective',
      pronunciations: [UK('/ˈdɪfɪkəlt/'), US('/ˈdɪfɪkəlt/')],
      meanings: [
        {
          value: 'qiyin, mushkul — kuch yoki mahorat talab qiladigan',
          shortValue: 'qiyin',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            { value: 'Chinese is a difficult language.', usage: 'Xitoy tili — qiyin til.' },
          ],
        },
        {
          value: "og'ir, muammoli — ko'p tashvish keltiradigan",
          shortValue: "og'ir",
          cefr: 'a1',
          properties: [MORE],
          examples: [
            {
              value: 'It was a difficult time for our family.',
              usage: "Bu oilamiz uchun og'ir davr edi.",
            },
          ],
        },
      ],
    },
    {
      value: 'beautiful',
      pos: 'adjective',
      pronunciations: [UK('/ˈbjuːtɪfl/'), US('/ˈbjuːtɪfl/')],
      meanings: [
        {
          value: "chiroyli, go'zal",
          shortValue: 'chiroyli',
          cefr: 'a1',
          properties: [MORE],
          examples: [{ value: 'What a beautiful garden!', usage: "Qanday chiroyli bog'!" }],
        },
      ],
    },
    {
      value: 'expensive',
      pos: 'adjective',
      pronunciations: [UK('/ɪkˈspensɪv/'), US('/ɪkˈspensɪv/')],
      meanings: [
        {
          value: "qimmat — ko'p pul turadigan",
          shortValue: 'qimmat',
          cefr: 'a1',
          properties: [MORE],
          examples: [{ value: 'This car is too expensive.', usage: 'Bu mashina juda qimmat.' }],
        },
      ],
    },
    {
      value: 'cheap',
      pos: 'adjective',
      pronunciations: [UK('/tʃiːp/'), US('/tʃiːp/')],
      meanings: [
        {
          value: 'arzon — kam pul turadigan',
          shortValue: 'arzon',
          cefr: 'a1',
          properties: [ER],
          examples: [
            { value: 'Fruit is cheap in summer.', usage: "Yozda meva arzon bo'ladi." },
          ],
        },
        {
          value: 'arzon (narxlari past joy yoki xizmat)',
          shortValue: 'arzon (joy)',
          cefr: 'a1',
          properties: [ER],
          examples: [
            { value: 'We stayed in a cheap hotel.', usage: "Biz arzon mehmonxonada to'xtadik." },
          ],
        },
      ],
    },
    {
      value: 'kind',
      pos: 'adjective',
      pronunciations: [UK('/kaɪnd/'), US('/kaɪnd/')],
      meanings: [
        {
          value: "mehribon, xushfe'l — boshqalarga g'amxo'r va saxiy",
          shortValue: 'mehribon',
          cefr: 'b1',
          properties: [ER],
          examples: [
            {
              value: 'Our neighbours are very kind people.',
              usage: 'Qo‘shnilarimiz juda mehribon odamlar.',
            },
          ],
        },
      ],
    },

    {
      value: 'famous',
      pos: 'adjective',
      pronunciations: [UK('/ˈfeɪməs/'), US('/ˈfeɪməs/')],
      meanings: [
        {
          value: "mashhur, taniqli — ko'p odamlar biladigan",
          shortValue: 'mashhur',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            {
              value: 'Samarkand is famous for its beautiful buildings.',
              usage: "Samarqand go'zal binolari bilan mashhur.",
            },
          ],
        },
      ],
    },
    {
      value: 'important',
      pos: 'adjective',
      pronunciations: [UK('/ɪmˈpɔːtnt/'), US('/ɪmˈpɔːrtnt/')],
      meanings: [
        {
          value: "muhim — katta ahamiyatga yoki ta'sirga ega bo'lgan",
          shortValue: 'muhim',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            {
              value: 'It is important to sleep well.',
              usage: 'Yaxshi uxlash muhim.',
            },
          ],
        },
      ],
    },
    {
      value: 'modern',
      pos: 'adjective',
      pronunciations: [UK('/ˈmɒdn/'), US('/ˈmɑːdərn/')],
      meanings: [
        {
          value: 'zamonaviy — hozirgi davrga oid; eng yangi usul va uskunalarga asoslangan',
          shortValue: 'zamonaviy',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            {
              value: 'They work in a modern office.',
              usage: 'Ular zamonaviy ofisda ishlashadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'ancient',
      pos: 'adjective',
      pronunciations: [UK('/ˈeɪnʃənt/'), US('/ˈeɪnʃənt/')],
      meanings: [
        {
          value: "qadimgi, qadimiy — juda uzoq o'tmishga oid",
          shortValue: 'qadimgi',
          cefr: 'a2',
          properties: [MORE],
          examples: [
            {
              value: 'Khiva is an ancient city.',
              usage: 'Xiva — qadimiy shahar.',
            },
          ],
        },
      ],
    },
    {
      value: 'useful',
      pos: 'adjective',
      pronunciations: [UK('/ˈjuːsfl/'), US('/ˈjuːsfl/')],
      meanings: [
        {
          value: 'foydali — ishga yaraydigan, yordam beradigan',
          shortValue: 'foydali',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            {
              value: 'This dictionary is very useful.',
              usage: "Bu lug'at juda foydali.",
            },
          ],
        },
      ],
    },
    {
      value: 'successful',
      pos: 'adjective',
      pronunciations: [UK('/səkˈsesfl/'), US('/səkˈsesfl/')],
      meanings: [
        {
          value: 'muvaffaqiyatli — maqsadiga yoki yaxshi natijaga erishgan',
          shortValue: 'muvaffaqiyatli',
          cefr: 'a2',
          properties: [MORE],
          examples: [
            {
              value: 'She is a successful writer.',
              usage: 'U — muvaffaqiyatli yozuvchi.',
            },
          ],
        },
      ],
    },
    {
      value: 'creative',
      pos: 'adjective',
      pronunciations: [UK('/kriˈeɪtɪv/'), US('/kriˈeɪtɪv/')],
      meanings: [
        {
          value: "ijodkor, ijodiy — yangi g'oyalar yarata oladigan yoki shuni talab qiladigan",
          shortValue: 'ijodkor',
          cefr: 'a2',
          properties: [MORE],
          examples: [
            {
              value: 'She is a very creative designer.',
              usage: 'U juda ijodkor dizayner.',
            },
          ],
        },
      ],
    },
    {
      value: 'brave',
      pos: 'adjective',
      pronunciations: [UK('/breɪv/'), US('/breɪv/')],
      meanings: [
        {
          value: "jasur, botir — xavf yoki qiyinchilikdan qo'rqmaydigan",
          shortValue: 'jasur',
          cefr: 'b1',
          properties: [ER],
          examples: [
            {
              value: 'The brave boy saved his friend.',
              usage: "Jasur bola do'stini qutqardi.",
            },
          ],
        },
      ],
    },
    // ──────────────────────────── adverb ────────────────────────────
    {
      value: 'very',
      pos: 'adverb',
      pronunciations: [UK('/ˈveri/'), US('/ˈveri/')],
      meanings: [
        {
          value: "juda, g'oyat — sifat va ravishni kuchaytiradi",
          shortValue: 'juda',
          cefr: 'a1',
          properties: [{ category: 'Comparison', value: 'non-gradable' }],
          examples: [
            { value: 'The film was very interesting.', usage: 'Film juda qiziqarli edi.' },
          ],
        },
      ],
    },
    {
      value: 'always',
      pos: 'adverb',
      pronunciations: [UK('/ˈɔːlweɪz/'), US('/ˈɔːlweɪz/')],
      meanings: [
        {
          value: 'doim, har doim — har safar, hamma vaqt',
          shortValue: 'doim',
          cefr: 'a1',
          examples: [
            { value: 'He always gets up at six.', usage: 'U doim soat oltida turadi.' },
          ],
        },
        {
          value: "azaldan, ko'pdan beri — esda qolgan paytdan beri",
          shortValue: 'azaldan',
          cefr: 'a2',
          examples: [
            {
              value: "I've always wanted to visit Paris.",
              usage: "Men Parijga borishni ko'pdan beri orzu qilaman.",
            },
          ],
        },
      ],
    },
    {
      value: 'often',
      pos: 'adverb',
      pronunciations: [UK('/ˈɒfn/'), US('/ˈɔːfn/')],
      meanings: [
        {
          value: "tez-tez, ko'pincha — ko'p marta",
          shortValue: 'tez-tez',
          cefr: 'a1',
          properties: [MORE],
          examples: [
            { value: 'Do you often go to the cinema?', usage: 'Kinoga tez-tez borasizmi?' },
          ],
        },
      ],
    },
    {
      value: 'never',
      pos: 'adverb',
      pronunciations: [UK('/ˈnevə(r)/'), US('/ˈnevər/')],
      meanings: [
        {
          value: 'hech qachon',
          shortValue: 'hech qachon',
          cefr: 'a1',
          examples: [
            {
              value: 'I have never been to Japan.',
              usage: "Men hech qachon Yaponiyada bo'lmaganman.",
            },
          ],
        },
      ],
    },
    {
      value: 'here',
      pos: 'adverb',
      pronunciations: [UK('/hɪə(r)/'), US('/hɪr/')],
      meanings: [
        {
          value: 'bu yerda, shu yerda; bu yerga',
          shortValue: 'bu yerda',
          cefr: 'a1',
          examples: [{ value: 'I live here.', usage: 'Men shu yerda yashayman.' }],
        },
        {
          value: 'mana (biror narsani berayotganda yoki ko‘rsatayotganda)',
          shortValue: 'mana',
          cefr: 'a1',
          examples: [{ value: 'Here is your coffee.', usage: 'Mana, qahvangiz.' }],
        },
      ],
    },
    {
      value: 'today',
      pos: 'adverb',
      pronunciations: [UK('/təˈdeɪ/'), US('/təˈdeɪ/')],
      meanings: [
        {
          value: 'bugun',
          shortValue: 'bugun',
          cefr: 'a1',
          examples: [
            { value: 'What are you doing today?', usage: 'Bugun nima qilyapsan?' },
          ],
        },
        {
          value: 'bugungi kunda, hozirgi davrda',
          shortValue: 'bugungi kunda',
          cefr: 'a1',
          examples: [
            {
              value: 'Many young people today use social media.',
              usage: 'Bugungi kunda ko‘plab yoshlar ijtimoiy tarmoqlardan foydalanadi.',
            },
          ],
        },
      ],
    },
    {
      value: 'tomorrow',
      pos: 'adverb',
      pronunciations: [UK('/təˈmɒrəʊ/'), US('/təˈmɑːrəʊ/')],
      meanings: [
        {
          value: 'ertaga',
          shortValue: 'ertaga',
          cefr: 'a1',
          examples: [{ value: 'See you tomorrow!', usage: "Ertaga ko'rishguncha!" }],
        },
      ],
    },
    {
      value: 'yesterday',
      pos: 'adverb',
      pronunciations: [UK('/ˈjestədeɪ/'), US('/ˈjestərdeɪ/')],
      meanings: [
        {
          value: 'kecha (bugundan oldingi kun)',
          shortValue: 'kecha',
          cefr: 'a1',
          examples: [{ value: 'I saw him yesterday.', usage: "Men uni kecha ko'rdim." }],
        },
      ],
    },
    {
      value: 'well',
      pos: 'adverb',
      pronunciations: [UK('/wel/'), US('/wel/')],
      meanings: [
        {
          value: 'yaxshi, durust — yaxshi yoki to‘g‘ri tarzda',
          shortValue: 'yaxshi',
          notes: 'well — better — best',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [{ value: 'She sings very well.', usage: 'U juda yaxshi kuylaydi.' }],
        },
        {
          value: 'yaxshilab, puxta — to‘liq va to‘g‘ri',
          shortValue: 'yaxshilab',
          cefr: 'a1',
          properties: [CMP_IRR],
          examples: [
            { value: 'Shake the bottle well.', usage: 'Shishani yaxshilab chayqating.' },
          ],
        },
      ],
    },
    {
      value: 'already',
      pos: 'adverb',
      pronunciations: [UK('/ɔːlˈredi/'), US('/ɔːlˈredi/')],
      meanings: [
        {
          value: "allaqachon — hozirgacha yoki o'sha paytgacha (…ib bo'lmoq)",
          shortValue: 'allaqachon',
          cefr: 'a2',
          examples: [
            {
              value: 'I have already eaten.',
              usage: "Men allaqachon ovqatlanib bo'ldim.",
            },
          ],
        },
        {
          value: "-ib qolibdi-ku (kutilganidan tez sodir bo'lganiga hayronlik)",
          shortValue: '(shunchalik tez) …ib qolibdi',
          cefr: 'a2',
          examples: [
            {
              value: "Is it ten o'clock already?",
              usage: "Nahotki, soat o'n bo'lib qoldi?",
            },
          ],
        },
      ],
    },
    {
      value: 'slowly',
      pos: 'adverb',
      pronunciations: [UK('/ˈsləʊli/'), US('/ˈsləʊli/')],
      meanings: [
        {
          value: 'sekin, asta — past tezlikda',
          shortValue: 'sekin',
          cefr: 'a2',
          properties: [MORE],
          examples: [
            { value: 'Please speak more slowly.', usage: 'Iltimos, sekinroq gapiring.' },
          ],
        },
      ],
    },

    // ──────────────────────────── pronoun ────────────────────────────
    {
      value: 'I',
      pos: 'pronoun',
      pronunciations: [UK('/aɪ/'), US('/aɪ/')],
      meanings: [
        {
          value: "men (gapiruvchi o'zi haqida, ega vazifasida)",
          shortValue: 'men',
          notes: "Har doim bosh harf bilan yoziladi. To'ldiruvchi shakli: me.",
          cefr: 'a1',
          properties: [PERS, SG],
          examples: [{ value: 'I am a student.', usage: 'Men talabaman.' }],
        },
      ],
    },
    {
      value: 'you',
      pos: 'pronoun',
      pronunciations: [UK('/juː/'), US('/juː/')],
      meanings: [
        {
          value: 'sen, siz, sizlar (tinglovchi)',
          shortValue: 'sen, siz',
          cefr: 'a1',
          properties: [PERS, SG, PL],
          examples: [{ value: 'Are you ready?', usage: 'Tayyormisan?' }],
        },
        {
          value: "kishi, odam (umuman har kim haqida)",
          shortValue: 'kishi (umuman)',
          cefr: 'a2',
          properties: [PERS],
          examples: [
            { value: "You can't smoke here.", usage: "Bu yerda chekish mumkin emas." },
          ],
        },
      ],
    },
    {
      value: 'he',
      pos: 'pronoun',
      pronunciations: [UK('/hiː/'), US('/hiː/')],
      meanings: [
        {
          value: 'u (erkak kishi yoki erkak jinsli hayvon haqida)',
          shortValue: 'u (erkak)',
          cefr: 'a1',
          properties: [PERS, SG],
          examples: [{ value: 'He is my brother.', usage: 'U mening akam.' }],
        },
      ],
    },
    {
      value: 'she',
      pos: 'pronoun',
      pronunciations: [UK('/ʃiː/'), US('/ʃiː/')],
      meanings: [
        {
          value: 'u (ayol kishi yoki urg‘ochi hayvon haqida)',
          shortValue: 'u (ayol)',
          cefr: 'a1',
          properties: [PERS, SG],
          examples: [
            { value: 'She works as a nurse.', usage: "U hamshira bo'lib ishlaydi." },
          ],
        },
      ],
    },
    {
      value: 'we',
      pos: 'pronoun',
      pronunciations: [UK('/wiː/'), US('/wiː/')],
      meanings: [
        {
          value: 'biz',
          shortValue: 'biz',
          cefr: 'a1',
          properties: [PERS, PL],
          examples: [{ value: 'We are from Uzbekistan.', usage: "Biz O'zbekistondanmiz." }],
        },
      ],
    },
    {
      value: 'they',
      pos: 'pronoun',
      pronunciations: [UK('/ðeɪ/'), US('/ðeɪ/')],
      meanings: [
        {
          value: 'ular (oldin aytilgan odamlar, hayvonlar yoki narsalar)',
          shortValue: 'ular',
          cefr: 'a1',
          properties: [PERS, PL],
          examples: [{ value: 'They are my friends.', usage: "Ular mening do'stlarim." }],
        },
        {
          value: 'u (jinsi aytilmagan yoki noma’lum bir kishi haqida)',
          shortValue: 'u (jinsi noma’lum)',
          cefr: 'b1',
          properties: [PERS, SG],
          examples: [
            {
              value: 'Someone left their bag here. I hope they come back for it.',
              usage: 'Kimdir sumkasini shu yerda qoldiribdi. U qaytib keladi, degan umiddaman.',
            },
          ],
        },
      ],
    },
    {
      value: 'something',
      pos: 'pronoun',
      pronunciations: [UK('/ˈsʌmθɪŋ/'), US('/ˈsʌmθɪŋ/')],
      meanings: [
        {
          value: 'nimadir, biror narsa',
          shortValue: 'nimadir',
          cefr: 'a1',
          properties: [{ category: 'Pronoun type', value: 'indefinite' }],
          examples: [{ value: 'I want to eat something.', usage: 'Biror narsa yegim kelyapti.' }],
        },
      ],
    },

    // ────────────────────────── preposition ──────────────────────────
    {
      value: 'in',
      pos: 'preposition',
      pronunciations: [UK('/ɪn/'), US('/ɪn/')],
      meanings: [
        {
          value: 'ichida, -da (joy: biror narsaning ichida)',
          shortValue: 'ichida, -da',
          cefr: 'a1',
          examples: [{ value: 'The keys are in my bag.', usage: 'Kalitlar sumkamda.' }],
        },
        {
          value: '-da (vaqt: oy, yil, fasl, kun qismi)',
          shortValue: '-da (vaqt)',
          cefr: 'a1',
          examples: [{ value: 'My birthday is in May.', usage: "Tug'ilgan kunim mayda." }],
        },
        {
          value: "-dan keyin (ma'lum muddat o'tgach)",
          shortValue: '-dan keyin',
          cefr: 'a1',
          examples: [
            { value: "I'll be back in ten minutes.", usage: "O'n daqiqadan keyin qaytaman." },
          ],
        },
      ],
    },
    {
      value: 'on',
      pos: 'preposition',
      pronunciations: [UK('/ɒn/'), US('/ɑːn/')],
      meanings: [
        {
          value: 'ustida, -da (sirtga tegib turgan holda)',
          shortValue: 'ustida',
          cefr: 'a1',
          examples: [{ value: 'The book is on the table.', usage: 'Kitob stol ustida.' }],
        },
        {
          value: '-da, … kuni (hafta kuni, sana)',
          shortValue: '… kuni',
          cefr: 'a1',
          examples: [{ value: 'See you on Monday.', usage: "Dushanba kuni ko'rishamiz." }],
        },
        {
          value: '-da (transport vositasida)',
          shortValue: '-da (transportda)',
          cefr: 'a1',
          examples: [{ value: 'I saw her on the bus.', usage: "Men uni avtobusda ko'rdim." }],
        },
      ],
    },
    {
      value: 'at',
      pos: 'preposition',
      pronunciations: [UK('/æt/'), US('/æt/')],
      meanings: [
        {
          value: '-da (aniq joy, nuqta)',
          shortValue: '-da (joy)',
          cefr: 'a1',
          examples: [
            { value: "I'll meet you at the station.", usage: 'Sizni vokzalda kutib olaman.' },
          ],
        },
        {
          value: 'soat …da (aniq vaqt)',
          shortValue: 'soat …da',
          cefr: 'a1',
          examples: [
            {
              value: "We have dinner at 7 o'clock.",
              usage: 'Biz soat 7 da kechki ovqatni yeymiz.',
            },
          ],
        },
      ],
    },
    {
      value: 'with',
      pos: 'preposition',
      pronunciations: [UK('/wɪð/'), US('/wɪð/')],
      meanings: [
        {
          value: 'bilan, birga',
          shortValue: 'bilan',
          cefr: 'a1',
          examples: [
            { value: 'I live with my parents.', usage: 'Men ota-onam bilan yashayman.' },
          ],
        },
        {
          value: '-li (biror narsasi bor)',
          shortValue: '-li',
          cefr: 'a1',
          examples: [
            {
              value: 'They live in a house with a big garden.',
              usage: "Ular katta bog'li uyda yashaydi.",
            },
          ],
        },
        {
          value: 'bilan (vosita: biror narsani ishlatib)',
          shortValue: 'bilan (vosita)',
          cefr: 'a1',
          examples: [
            { value: 'Cut the bread with this knife.', usage: 'Nonni shu pichoq bilan kesing.' },
          ],
        },
      ],
    },
    {
      value: 'without',
      pos: 'preposition',
      pronunciations: [UK('/wɪˈðaʊt/'), US('/wɪˈðaʊt/')],
      meanings: [
        {
          value: '-siz (biror narsasi yo‘q holda)',
          shortValue: '-siz',
          cefr: 'a1',
          examples: [
            { value: "I can't live without music.", usage: 'Men musiqasiz yashay olmayman.' },
          ],
        },
        {
          value: '-masdan, -may (biror ishni qilmasdan)',
          shortValue: '-masdan',
          cefr: 'a1',
          examples: [
            {
              value: 'He left without saying goodbye.',
              usage: 'U xayrlashmasdan ketib qoldi.',
            },
          ],
        },
      ],
    },
    {
      value: 'before',
      pos: 'preposition',
      pronunciations: [UK('/bɪˈfɔː(r)/'), US('/bɪˈfɔːr/')],
      meanings: [
        {
          value: '-dan oldin, -dan avval',
          shortValue: '-dan oldin',
          cefr: 'a1',
          examples: [
            {
              value: 'Wash your hands before dinner.',
              usage: "Kechki ovqatdan oldin qo'lingizni yuving.",
            },
          ],
        },
      ],
    },
    {
      value: 'after',
      pos: 'preposition',
      pronunciations: [UK('/ˈɑːftə(r)/'), US('/ˈæftər/')],
      meanings: [
        {
          value: '-dan keyin, -dan so‘ng (vaqt)',
          shortValue: '-dan keyin',
          cefr: 'a1',
          examples: [{ value: "Let's meet after lunch.", usage: 'Tushlikdan keyin uchrashaylik.' }],
        },
        {
          value: '-dan keyin, ortidan (tartibda)',
          shortValue: 'ortidan',
          cefr: 'b1',
          examples: [
            {
              value: 'Your name comes after mine on the list.',
              usage: "Ro'yxatda sizning ismingiz menikidan keyin keladi.",
            },
          ],
        },
      ],
    },

    // ────────────────────────── conjunction ──────────────────────────
    {
      value: 'and',
      pos: 'conjunction',
      pronunciations: [UK('/ænd/'), US('/ænd/')],
      meanings: [
        {
          value: 'va, hamda',
          shortValue: 'va',
          cefr: 'a1',
          properties: [COORD],
          examples: [
            {
              value: 'I have a brother and a sister.',
              usage: 'Mening bitta akam va bitta singlim bor.',
            },
          ],
        },
        {
          value: "va, so'ng (harakatlar ketma-ketligi)",
          shortValue: "va so'ng",
          cefr: 'a1',
          properties: [COORD],
          examples: [
            {
              value: 'She opened the door and went out.',
              usage: 'U eshikni ochdi va tashqariga chiqdi.',
            },
          ],
        },
      ],
    },
    {
      value: 'but',
      pos: 'conjunction',
      pronunciations: [UK('/bʌt/'), US('/bʌt/')],
      meanings: [
        {
          value: 'lekin, ammo, biroq',
          shortValue: 'lekin',
          cefr: 'a1',
          properties: [COORD],
          examples: [
            {
              value: 'The house is small but very comfortable.',
              usage: 'Uy kichik, lekin juda qulay.',
            },
          ],
        },
      ],
    },
    {
      value: 'or',
      pos: 'conjunction',
      pronunciations: [UK('/ɔː(r)/'), US('/ɔːr/')],
      meanings: [
        {
          value: 'yoki, yo',
          shortValue: 'yoki',
          cefr: 'a1',
          properties: [COORD],
          examples: [
            {
              value: 'Would you like tea or coffee?',
              usage: 'Choy ichasizmi yoki qahva?',
            },
          ],
        },
        {
          value: "bo'lmasa, aks holda (ogohlantirishda)",
          shortValue: "bo'lmasa",
          cefr: 'a1',
          properties: [COORD],
          examples: [
            { value: "Hurry up or you'll be late.", usage: "Shoshiling, bo'lmasa kechikasiz." },
          ],
        },
      ],
    },
    {
      value: 'because',
      pos: 'conjunction',
      pronunciations: [UK('/bɪˈkɒz/'), US('/bɪˈkɔːz/')],
      meanings: [
        {
          value: 'chunki, …gani uchun',
          shortValue: 'chunki',
          cefr: 'a1',
          properties: [SUBORD],
          examples: [
            {
              value: "I didn't go out because it was raining.",
              usage: "Tashqariga chiqmadim, chunki yomg'ir yog'ayotgan edi.",
            },
          ],
        },
      ],
    },
    {
      value: 'if',
      pos: 'conjunction',
      pronunciations: [UK('/ɪf/'), US('/ɪf/')],
      meanings: [
        {
          value: 'agar, …sa (shart)',
          shortValue: 'agar',
          cefr: 'a1',
          properties: [SUBORD],
          examples: [
            {
              value: 'If it rains, we will stay at home.',
              usage: "Agar yomg'ir yog'sa, uyda qolamiz.",
            },
          ],
        },
        {
          value: "…mi, yo'qmi (bilvosita so'roqda)",
          shortValue: "…mi-yo'qmi",
          cefr: 'a1',
          properties: [SUBORD],
          examples: [
            {
              value: 'Do you know if he is at home?',
              usage: "U uydami-yo'qmi, bilasizmi?",
            },
          ],
        },
      ],
    },
    {
      value: 'although',
      pos: 'conjunction',
      pronunciations: [UK('/ɔːlˈðəʊ/'), US('/ɔːlˈðəʊ/')],
      meanings: [
        {
          value: "garchi …sa ham, …bo'lishiga qaramay",
          shortValue: 'garchi … bo‘lsa ham',
          cefr: 'a2',
          properties: [SUBORD],
          examples: [
            {
              value: 'Although it was cold, we went for a walk.',
              usage: "Havo sovuq bo'lsa ham, sayrga chiqdik.",
            },
          ],
        },
      ],
    },

    // ──────────────────────────── numeral ────────────────────────────
    {
      value: 'one',
      pos: 'numeral',
      pronunciations: [UK('/wʌn/'), US('/wʌn/')],
      meanings: [
        {
          value: 'bir (1)',
          shortValue: 'bir',
          cefr: 'a1',
          properties: [CARD],
          examples: [{ value: 'I have one brother.', usage: 'Mening bitta akam bor.' }],
        },
      ],
    },
    {
      value: 'two',
      pos: 'numeral',
      pronunciations: [UK('/tuː/'), US('/tuː/')],
      meanings: [
        {
          value: 'ikki (2)',
          shortValue: 'ikki',
          cefr: 'a1',
          properties: [CARD],
          examples: [{ value: 'We have two cats.', usage: 'Bizning ikkita mushugimiz bor.' }],
        },
      ],
    },
    {
      value: 'ten',
      pos: 'numeral',
      pronunciations: [UK('/ten/'), US('/ten/')],
      meanings: [
        {
          value: "o'n (10)",
          shortValue: "o'n",
          cefr: 'a1',
          properties: [CARD],
          examples: [
            { value: 'The shop opens at ten.', usage: "Do'kon soat o'nda ochiladi." },
          ],
        },
      ],
    },
    {
      value: 'hundred',
      pos: 'numeral',
      pronunciations: [UK('/ˈhʌndrəd/'), US('/ˈhʌndrəd/')],
      meanings: [
        {
          value: 'yuz (100)',
          shortValue: 'yuz',
          cefr: 'a1',
          properties: [CARD],
          examples: [
            {
              value: 'This book has two hundred pages.',
              usage: 'Bu kitob ikki yuz sahifadan iborat.',
            },
          ],
        },
        {
          value: "yuzlab, juda ko'p (hundreds of …)",
          shortValue: 'yuzlab',
          cefr: 'a1',
          properties: [CARD],
          examples: [
            {
              value: 'Hundreds of people came to the concert.',
              usage: 'Konsertga yuzlab odamlar keldi.',
            },
          ],
        },
      ],
    },
    {
      value: 'first',
      pos: 'numeral',
      pronunciations: [UK('/fɜːst/'), US('/fɜːrst/')],
      meanings: [
        {
          value: 'birinchi (1-)',
          shortValue: 'birinchi',
          cefr: 'a1',
          properties: [{ category: 'Numeral type', value: 'ordinal' }],
          examples: [
            {
              value: 'January is the first month of the year.',
              usage: 'Yanvar — yilning birinchi oyi.',
            },
          ],
        },
      ],
    },

    // ────────────────────────── interjection ──────────────────────────
    {
      value: 'hello',
      pos: 'interjection',
      pronunciations: [UK('/həˈləʊ/'), US('/həˈləʊ/')],
      meanings: [
        {
          value: 'salom, assalomu alaykum; allo (telefonda)',
          shortValue: 'salom',
          cefr: 'a1',
          examples: [
            { value: 'Hello, how are you?', usage: 'Salom, qalaysiz?' },
            { value: 'Hello? Who is speaking?', usage: 'Allo? Kim gapiryapti?' },
          ],
        },
      ],
    },
    {
      value: 'goodbye',
      pos: 'interjection',
      pronunciations: [UK('/ˌɡʊdˈbaɪ/'), US('/ˌɡʊdˈbaɪ/')],
      meanings: [
        {
          value: "xayr, xayr-ma'zur (xayrlashganda)",
          shortValue: 'xayr',
          cefr: 'a1',
          examples: [
            {
              value: 'Goodbye! See you next week.',
              usage: "Xayr! Keyingi hafta ko'rishamiz.",
            },
          ],
        },
      ],
    },
    {
      value: 'thanks',
      pos: 'interjection',
      pronunciations: [UK('/θæŋks/'), US('/θæŋks/')],
      meanings: [
        {
          value: 'rahmat, tashakkur (minnatdorlik bildirganda)',
          shortValue: 'rahmat',
          cefr: 'a1',
          examples: [{ value: 'Thanks for your help.', usage: 'Yordamingiz uchun rahmat.' }],
        },
        {
          value: "rahmat (taklifni muloyim rad etganda: No, thanks)",
          shortValue: "yo'q, rahmat",
          cefr: 'a1',
          examples: [
            {
              value: '"More coffee?" "No, thanks."',
              usage: '"Yana qahva quyaymi?" "Yo\'q, rahmat."',
            },
          ],
        },
      ],
    },
    {
      value: 'wow',
      pos: 'interjection',
      pronunciations: [UK('/waʊ/'), US('/waʊ/')],
      meanings: [
        {
          value: 'voy, vou (hayrat yoki zavqni bildiradi)',
          shortValue: 'voy!',
          cefr: 'a2',
          properties: [{ category: 'Register', value: 'informal' }],
          examples: [
            { value: 'Wow! What a beautiful dress!', usage: "Voy! Qanday chiroyli ko'ylak!" },
          ],
        },
      ],
    },

    // ─────────────────────────── modal verb ───────────────────────────
    {
      value: 'can',
      pos: 'modal verb',
      pronunciations: [UK('/kæn/'), US('/kæn/')],
      meanings: [
        {
          value: '…a olmoq (imkoniyat)',
          shortValue: '…a olmoq',
          notes: "Inkor: cannot / can't; o'tgan zamon: could.",
          cefr: 'a1',
          examples: [{ value: 'Can you help me?', usage: 'Menga yordam bera olasizmi?' }],
        },
        {
          value: '…a olmoq, …ni bilmoq (qobiliyat, mahorat)',
          shortValue: '…ni bilmoq',
          cefr: 'a1',
          examples: [
            {
              value: 'She can speak three languages.',
              usage: 'U uchta tilda gapira oladi.',
            },
          ],
        },
        {
          value: "mumkin, ruxsat (…sa bo'ladi)",
          shortValue: "mumkin (ruxsat)",
          cefr: 'a2',
          examples: [
            {
              value: 'You can use my phone.',
              usage: "Telefonimdan foydalansangiz bo'ladi.",
            },
          ],
        },
      ],
    },
    {
      value: 'must',
      pos: 'modal verb',
      pronunciations: [UK('/mʌst/'), US('/mʌst/')],
      meanings: [
        {
          value: 'shart, kerak, …ishi lozim (zarurat, majburiyat)',
          shortValue: 'kerak, shart',
          notes: "Inkor: must not / mustn't — mumkin emas.",
          cefr: 'a1',
          examples: [
            {
              value: 'You must wear a seat belt.',
              usage: 'Xavfsizlik kamarini taqishingiz shart.',
            },
          ],
        },
        {
          value: "…sa kerak (mantiqiy taxmin)",
          shortValue: '…sa kerak',
          cefr: 'b1',
          examples: [
            {
              value: 'You must be tired after your long journey.',
              usage: 'Uzoq yo‘ldan keyin charchagan bo‘lsangiz kerak.',
            },
          ],
        },
      ],
    },
  ],
  relations: [
    { from: 'good', to: 'bad', type: 'antonym' },
    { from: 'big', to: 'small', type: 'antonym' },
    { from: 'new', to: 'old', type: 'antonym', note: 'yangi — eski' },
    { from: 'young', to: 'old', type: 'antonym', note: 'yosh — keksa' },
    { from: 'happy', to: 'sad', type: 'antonym' },
    { from: 'hot', to: 'cold', type: 'antonym' },
    { from: 'easy', to: 'difficult', type: 'antonym' },
    { from: 'expensive', to: 'cheap', type: 'antonym' },
    { from: 'buy', to: 'sell', type: 'antonym' },
    { from: 'open', to: 'close', type: 'antonym' },
    { from: 'start', to: 'finish', type: 'antonym' },
    { from: 'remember', to: 'forget', type: 'antonym' },
    { from: 'always', to: 'never', type: 'antonym' },
    { from: 'before', to: 'after', type: 'antonym' },
    { from: 'with', to: 'without', type: 'antonym' },
    { from: 'man', to: 'woman', type: 'antonym' },
    { from: 'mother', to: 'father', type: 'antonym' },
    { from: 'day', to: 'night', type: 'antonym' },
    { from: 'yesterday', to: 'tomorrow', type: 'antonym' },
    { from: 'hello', to: 'goodbye', type: 'antonym' },
    { from: 'teach', to: 'learn', type: 'related', note: "o'rgatmoq — o'rganmoq" },
    { from: 'teacher', to: 'student', type: 'related' },
    { from: 'teacher', to: 'teach', type: 'related' },
    { from: 'friend', to: 'friendship', type: 'related' },
    { from: 'read', to: 'write', type: 'related' },
    { from: 'like', to: 'love', type: 'related', note: "love — kuchliroq ma'no" },
    { from: 'success', to: 'failure', type: 'antonym' },
    { from: 'modern', to: 'ancient', type: 'antonym', note: 'zamonaviy — qadimiy' },
    { from: 'discover', to: 'find out', type: 'synonym', note: "find out — ma'lumotni bilib olish" },
    { from: 'success', to: 'successful', type: 'related' },
    { from: 'achieve', to: 'success', type: 'related' },
    { from: 'create', to: 'creative', type: 'related' },
    { from: 'know', to: 'knowledge', type: 'related', note: 'bilmoq — bilim' },
    { from: 'learn', to: 'knowledge', type: 'related' },
    { from: 'discover', to: 'explore', type: 'related' },
    { from: 'travel', to: 'journey', type: 'related', note: 'sayohat qilmoq — safar' },
    { from: 'journey', to: 'adventure', type: 'related' },
    { from: 'dream', to: 'imagine', type: 'related' },
    { from: 'language', to: 'culture', type: 'related' },
  ],
};

export default d;
