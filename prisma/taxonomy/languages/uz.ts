/**
 * O'zbek tili (uz) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - "So'z turkumlari", O'zbek Vikipediyasi (O'zME asosida; adabiyot:
 *    "O'zbek tili grammatikasi", 1-jild, T., 1975; "Hozirgi o'zbek adabiy tili",
 *    1-qism, T., 1980): https://uz.wikipedia.org/wiki/So%CA%BBz_turkumlari
 *  - "Olmosh": https://uz.wikipedia.org/wiki/Olmosh
 *  - "Son (tilshunoslik)": https://uz.wikipedia.org/wiki/Son_(tilshunoslik)
 *  - Vikilug'at: Shartli qisqartmalar (qo'llanish, soha, til va grammatik
 *    belgilar: kt., s.t., esk., shv., poet., ko'chma, kam qo'll., kams., kest.,
 *    salb., hazil., dag'l., vulg., rasm., bol., jarg., so'k., maxs.; arab., f.,
 *    r., ingl. ...; ot, sif., fl., rvsh., olm., yuk., bog'l.):
 *    https://uz.wiktionary.org/wiki/Vikilug%CA%BBat:Shartli_qisqartmalar
 *  - O'zbek tilining izohli lug'ati (onlayn): https://izoh.uz/word/qisqartma
 *  - Universal Dependencies, Uzbek (VerbForm, Voice, NumType, PronType):
 *    https://universaldependencies.org/uz/index.html
 *  - Fe'l nisbatlari: https://inlibrary.uz/index.php/science-research/article/view/92704
 *  - Sifat darajalari: https://infoedu.uz/sifat-darajalari
 *  - Ot turlari: https://infoedu.uz/ot-soz-turkumi
 *  - Ravish turlari: https://inlibrary.uz/index.php/pedagogs/article/view/99199
 *  - Yuklama va bog'lovchi turlari:
 *    https://arxiv.uz/uz/documents/referatlar/tilshunoslik/yordamchi-so-zlar-2
 *  - Modal, undov, taqlid so'zlar:
 *    https://oefen.uz/uz/documents/slaydlar/umumiy/taqlid-modal-va-undov-so-zlar
 *  - Leksik qatlamlar:
 *    https://arxiv.uz/uz/documents/referatlar/tilshunoslik/hozirgi-o-zbek-adabiy-tilining-leksik-tarixiy-etimologik-qatlamlari
 *  - Orfoepiya: https://zenodo.org/records/7846541
 *  Eslatma: oxirgi yetti manba o'quv-ilmiy maqola va materiallar; ular bir-biri
 *  va yuqoridagi akademik manbalar bilan solishtirib olindi.
 *
 * Qarorlar (bahsli joylar):
 *  - 12 ta so'z turkumi maktab an'anasi bo'yicha: mustaqil (ot, sifat, son,
 *    olmosh, fe'l, ravish), yordamchi (ko'makchi, bog'lovchi, yuklama), alohida
 *    guruh (modal so'z, undov, taqlid so'z). Ayrim darsliklarda turkumlar soni
 *    10–12 ta, taqlid so'z mustaqil so'zlar qatoriga ham qo'shiladi.
 *  - Sifat darajalari maktab darsligidagidek 4 ta (ozaytirma bilan); ayrim
 *    akademik grammatikalarda 3 ta.
 *  - Ravish turlari 6 ta (sabab va maqsad bilan); ayrim manbalarda 4 ta.
 *  - Sifatdosh, ravishdosh, harakat nomi alohida turkum emas — fe'lning vazifa
 *    shakllari.
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'ot',
  'sifat',
  'son',
  'olmosh',
  "fe'l",
  'ravish',
  "ko'makchi",
  "bog'lovchi",
  'yuklama',
  "modal so'z",
  'undov',
  "taqlid so'z",
];

const lang: LanguageSeed = {
  shortCode: 'uz',
  title: 'Uzbek',
  nativeTitle: "O'zbek tili",
  isRtl: false,
  partsOfSpeech: [
    {
      title: 'ot',
      shortTitle: 'ot',
      description:
        "Mustaqil so'z turkumi: shaxs, narsa, joy, hodisa yoki tushunchani bildiradi; kim? nima? qayer? so'rog'iga javob beradi; son, egalik va kelishik bilan o'zgaradi (kitob, Toshkent, quvonch).",
    },
    {
      title: 'sifat',
      shortTitle: 'sif.',
      description:
        "Mustaqil so'z turkumi: predmetning belgisini bildiradi; qanday? qanaqa? qaysi? so'rog'iga javob beradi (oq, katta, aqlli, kuzgi).",
    },
    {
      title: 'son',
      shortTitle: 'son',
      description:
        "Mustaqil so'z turkumi: predmetning miqdori yoki tartibini bildiradi; necha? qancha? nechanchi? so'rog'iga javob beradi (besh, beshta, beshinchi).",
    },
    {
      title: 'olmosh',
      shortTitle: 'olm.',
      description:
        "Mustaqil so'z turkumi: ot, sifat yoki son o'rnida qo'llanib, ularni ko'rsatadi, so'raydi yoki umumlashtiradi (men, bu, kim, hamma, hech kim).",
    },
    {
      title: "fe'l",
      shortTitle: "fe'l",
      description:
        "Mustaqil so'z turkumi: harakat yoki holatni bildiradi; nima qilmoq? so'rog'iga javob beradi; zamon, mayl, shaxs-son, nisbat, bo'lishli-bo'lishsizlik shakllariga ega (o'qimoq, kelmoq). Sifatdosh, ravishdosh va harakat nomi fe'lning vazifa shakllari.",
    },
    {
      title: 'ravish',
      shortTitle: 'rvsh.',
      description:
        "Mustaqil so'z turkumi: harakat yoki belgining belgisini bildiradi; qanday? qachon? qayerda? qancha? so'rog'iga javob beradi, odatda o'zgarmaydi (tez, kecha, uzoqda, ko'p).",
    },
    {
      title: "ko'makchi",
      shortTitle: "ko'makchi",
      description:
        "Yordamchi so'z: ot yoki otlashgan so'zni boshqa so'zga bog'lab, turli grammatik munosabatlarni bildiradi (bilan, uchun, kabi, haqida, sari).",
    },
    {
      title: "bog'lovchi",
      shortTitle: "bog'l.",
      description:
        "Yordamchi so'z: uyushiq bo'laklarni va gaplarni bog'laydi (va, ammo, lekin, yoki, chunki, agar).",
    },
    {
      title: 'yuklama',
      shortTitle: 'yuk.',
      description:
        "Yordamchi so'z: so'z yoki gapga so'roq, kuchaytirish, ta'kid, ayirish, gumon kabi qo'shimcha ma'no qo'shadi (-mi, -chi, -u/-yu, -da, faqat, hatto).",
    },
    {
      title: "modal so'z",
      shortTitle: 'modal',
      description:
        "Alohida guruh so'zi: so'zlovchining fikrga munosabatini (ishonch, gumon, tasdiq, inkor) bildiradi, gapda odatda kirish so'z bo'ladi (albatta, ehtimol, balki, shekilli).",
    },
    {
      title: 'undov',
      shortTitle: 'undov',
      description:
        "Alohida guruh so'zi: his-hayajon yoki buyruq-xitobni nomlamasdan ifodalaydi (oh, voy, obbo, hoy, beh).",
    },
    {
      title: "taqlid so'z",
      shortTitle: 'taqlid',
      description:
        "Alohida guruh so'zi: tabiat va jamiyatdagi tovushlarni yoki narsalarning ko'rinishi, harakat-holatini ifodalaydi (taq-taq, gumbur, yalt, lip-lip).",
    },
  ],
  propertyCategories: [
    {
      title: 'Atoqli va turdosh ot',
      description:
        'Ot muayyan bir narsaning nomimi yoki bir turdagi narsalarning umumiy nomimi.',
      isMutuallyExclusive: true,
      partsOfSpeech: ['ot'],
      properties: [
        {
          value: 'atoqli',
          description:
            'Atoqli ot: muayyan shaxs, joy, narsaning nomi, bosh harf bilan yoziladi (Alisher, Toshkent, Amudaryo, Mars).',
        },
        {
          value: 'turdosh',
          description:
            'Turdosh ot: bir jinsdagi narsalarning umumiy nomi (odam, shahar, daryo, gul).',
        },
      ],
    },
    {
      title: 'Aniq va mavhum ot',
      description:
        "Ot sezgi a'zolari bilan idrok etiladigan narsanimi yoki tushunchanimi bildiradi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['ot'],
      properties: [
        {
          value: 'aniq',
          description:
            "Aniq (konkret) ot: ko'rish, ushlash mumkin bo'lgan narsa (kitob, uy, daraxt, dutor).",
        },
        {
          value: 'mavhum',
          description:
            "Mavhum ot: faqat tafakkur orqali anglanadigan tushuncha (quvonch, aql, do'stlik, vaqt).",
        },
      ],
    },
    {
      title: 'Yakka va jamlovchi ot',
      description:
        "Ot bitta narsani yoki bir turdagi narsalar to'dasini bildiradi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['ot'],
      properties: [
        {
          value: 'yakka',
          description: "Yakka ot: alohida bitta narsa (daraxt, qo'y, askar).",
        },
        {
          value: 'jamlovchi',
          description:
            "Jamlovchi ot: bir turdagi narsalar to'dasi, birlik shaklida ham jamlikni bildiradi (o'rmon, poda, qo'shin, xalq).",
        },
      ],
    },
    {
      title: 'Sifat turi',
      description:
        "Belgining o'zi bevosita ifodalanadimi (asliy) yoki boshqa narsaga munosabat orqalimi (nisbiy). Daraja shakllarini asosan asliy sifatlar oladi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['sifat'],
      properties: [
        {
          value: 'asliy',
          description:
            'Asliy sifat: barqaror belgini bevosita bildiradi (oq, katta, shirin, aqlli).',
        },
        {
          value: 'nisbiy',
          description:
            'Nisbiy sifat: belgini material, joy, vaqt va boshqalarga munosabat orqali bildiradi (toshli, kuzgi, qishloqdagi, ilmiy).',
        },
      ],
    },
    {
      title: 'Sifat darajasi',
      description:
        "Belgining me'yorga nisbatan ortiq yoki kamligi (maktab darsligi bo'yicha 4 ta daraja). Lug'atda daraja shaklidagi so'z (ko'kimtir, qip-qizil) uchun belgilanadi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['sifat'],
      properties: [
        {
          value: 'oddiy',
          description:
            "Oddiy daraja: belgi qiyoslanmaydi, qo'shimchasiz (issiq, katta).",
        },
        {
          value: 'qiyosiy',
          description:
            "Qiyosiy daraja: -roq qo'shimchasi bilan (issiqroq, kattaroq).",
        },
        {
          value: 'orttirma',
          description:
            "Orttirma daraja: eng, juda, g'oyat, nihoyatda so'zlari yoki takror bilan (eng issiq, yam-yashil, qip-qizil).",
        },
        {
          value: 'ozaytirma',
          description:
            "Ozaytirma daraja: sal, biroz, picha so'zlari yoki -(i)mtir, -imtil qo'shimchalari bilan (sal issiq, ko'kimtir).",
        },
      ],
    },
    {
      title: 'Son turi',
      description:
        "Sonning ma'no turi: miqdor sonlar (sanoq, dona, chama, jamlovchi, taqsim, kasr) va tartib son.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['son'],
      properties: [
        { value: 'sanoq', description: "Sanoq son: bir, ikki, o'n, yuz." },
        { value: 'dona', description: "Dona son (-ta): beshta, o'nta." },
        {
          value: 'chama',
          description:
            "Chama son (-tacha, -lab, -larcha): o'ntacha, yuzlab, minglarcha.",
        },
        {
          value: 'jamlovchi',
          description: 'Jamlovchi son (-ov, -ala): beshov, uchala, ikkalasi.',
        },
        {
          value: 'taqsim',
          description: 'Taqsim son (-tadan): beshtadan, ikkitadan.',
        },
        { value: 'kasr', description: 'Kasr son: uchdan ikki, yarim, chorak.' },
        {
          value: 'tartib',
          description: "Tartib son (-(i)nchi): birinchi, ikkinchi, o'ninchi.",
        },
      ],
    },
    {
      title: 'Olmosh turi',
      description:
        "Olmoshning ma'no turi (maktab darsligidagi 7 ta guruh; ayrim manbalarda gumon olmoshi alohida ajratilmaydi).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['olmosh'],
      properties: [
        {
          value: 'kishilik',
          description: 'Kishilik olmoshi: men, sen, u, biz, siz, ular.',
        },
        {
          value: "o'zlik",
          description: "O'zlik olmoshi: o'z (o'zim, o'zing, o'zi).",
        },
        {
          value: "ko'rsatish",
          description: "Ko'rsatish olmoshi: bu, shu, o'sha, u, mana, ana.",
        },
        {
          value: "so'roq",
          description:
            "So'roq olmoshi: kim, nima, qanday, qaysi, qancha, necha.",
        },
        {
          value: 'belgilash',
          description:
            "Belgilash-jamlash olmoshi: hamma, barcha, bari, har kim, har nima, ayrim, ba'zi.",
        },
        {
          value: "bo'lishsizlik",
          description:
            "Bo'lishsizlik olmoshi: hech kim, hech nima, hech qanday, hech qaysi.",
        },
        {
          value: 'gumon',
          description: 'Gumon olmoshi: allakim, allanima, kimdir, nimadir.',
        },
      ],
    },
    {
      title: "O'timlilik",
      description:
        "Fe'lning tushum kelishigidagi vositasiz to'ldiruvchini talab qilishi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ["fe'l"],
      properties: [
        {
          value: "o'timli",
          description:
            "O'timli fe'l: harakat vositasiz to'ldiruvchiga o'tadi (kitobni o'qimoq, xat yozmoq).",
        },
        {
          value: "o'timsiz",
          description:
            "O'timsiz fe'l: vositasiz to'ldiruvchi olmaydi (kelmoq, uxlamoq, kulmoq).",
        },
      ],
    },
    {
      title: 'Nisbat',
      description:
        "Fe'l nisbati: harakat bilan uning bajaruvchisi (ega) munosabati. Bir nechta nisbat qo'shimchasi qatorlashsa, oxirgisi nisbatni belgilaydi (yoz-dir-il-di — majhul).",
      isMutuallyExclusive: true,
      partsOfSpeech: ["fe'l"],
      properties: [
        {
          value: 'aniq',
          description:
            "Aniq nisbat: maxsus qo'shimchasiz, bajaruvchi ma'lum (yozdi, keldi).",
        },
        {
          value: "o'zlik",
          description:
            "O'zlik nisbati (-n, -in, -l, -il): harakat bajaruvchining o'ziga qaytadi (kiyindi, yuvindi).",
        },
        {
          value: 'majhul',
          description:
            "Majhul nisbat (-l, -il, -n, -in): bajaruvchi noma'lum (yozildi, kiyildi).",
        },
        {
          value: 'birgalik',
          description:
            'Birgalik nisbati (-sh, -ish): harakat birgalikda bajariladi (yozishdi, kulishdi).',
        },
        {
          value: 'orttirma',
          description:
            "Orttirma nisbat (-t, -tir, -dir, -giz, -kiz, -ir, -ar, -iz): harakat boshqa shaxs orqali bajariladi (o'qitdi, yozdirdi, keltirdi).",
        },
      ],
    },
    {
      title: "Fe'l turi",
      description:
        "Fe'lning vazifasiga ko'ra turi. Bir fe'lning turli ma'nolari turli guruhga kirishi mumkin (olmoq — mustaqil va ko'makchi).",
      isMutuallyExclusive: true,
      partsOfSpeech: ["fe'l"],
      properties: [
        {
          value: 'mustaqil',
          description:
            "Mustaqil (yetakchi) fe'l: to'liq leksik ma'noga ega (o'qimoq, kelmoq).",
        },
        {
          value: "ko'makchi",
          description:
            "Ko'makchi fe'l: yetakchi fe'lga qo'shimcha ma'no beradi (o'qib chiqdi, yozib qo'ydi, aytib berdi).",
        },
        {
          value: "to'liqsiz",
          description: "To'liqsiz fe'l: e- (edi, ekan, emish, esa).",
        },
      ],
    },
    {
      title: 'Ravish turi',
      description:
        "Ravishning ma'no turi (6 ta guruh; ayrim manbalarda sabab va maqsad ravishlari alohida ajratilmaydi).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['ravish'],
      properties: [
        {
          value: 'holat',
          description: 'Holat (tarz) ravishi: tez, sekin, piyoda, birdan.',
        },
        {
          value: 'miqdor-daraja',
          description:
            "Miqdor-daraja ravishi: ko'p, oz, bir oz, juda, g'oyat, nihoyatda.",
        },
        {
          value: 'payt',
          description: 'Payt ravishi: endi, hali, doim, kecha, saharlab.',
        },
        {
          value: "o'rin",
          description: "O'rin ravishi: nari, beri, uzoqda, unda-bunda.",
        },
        {
          value: 'sabab',
          description: 'Sabab ravishi: noiloj, noilojlikdan, chorasizlikdan.',
        },
        {
          value: 'maqsad',
          description: "Maqsad ravishi: ataylab, jo'rttaga, qasddan, atayin.",
        },
      ],
    },
    {
      title: "Ko'makchi turi",
      description: "Ko'makchining kelib chiqishi va vazifasi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ["ko'makchi"],
      properties: [
        {
          value: "sof ko'makchi",
          description:
            "Faqat ko'makchi vazifasida keladi: bilan, uchun, kabi, singari, sari, uzra.",
        },
        {
          value: "vazifadosh ko'makchi",
          description:
            "Ot, fe'l yoki ravishdan o'tgan, ko'makchi vazifasida ham keladi: ko'ra, qarab, tomon, keyin, oldin, ust, ost.",
        },
      ],
    },
    {
      title: "Bog'lovchi turi",
      description:
        "Bog'lovchining ma'no va vazifa turi: teng bog'lovchilar (biriktiruv, zidlov, ayiruv, inkor) va ergashtiruvchi bog'lovchilar.",
      isMutuallyExclusive: false,
      partsOfSpeech: ["bog'lovchi"],
      properties: [
        {
          value: 'biriktiruv',
          description: "Biriktiruv bog'lovchisi: va, hamda, bilan, -u/-yu.",
        },
        {
          value: 'zidlov',
          description: "Zidlov bog'lovchisi: ammo, lekin, biroq, balki.",
        },
        {
          value: 'ayiruv',
          description: "Ayiruv bog'lovchisi: yo, yoki, yoxud, goh ... goh.",
        },
        { value: 'inkor', description: "Inkor bog'lovchisi: na ... na." },
        {
          value: 'ergashtiruvchi',
          description:
            "Ergashtiruvchi bog'lovchi: chunki, agar, toki, go'yo, -ki.",
        },
      ],
    },
    {
      title: 'Yuklama turi',
      description:
        "Yuklamaning ma'no turi. Ayrim yuklamalar bir nechta ma'noda keladi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['yuklama'],
      properties: [
        {
          value: "so'roq-taajjub",
          description:
            "So'roq va taajjub yuklamasi: -mi, -chi, -a/-ya, nahotki.",
        },
        {
          value: "kuchaytiruv-ta'kid",
          description:
            "Kuchaytiruv va ta'kid yuklamasi: -u/-yu, -da, ham, hatto, axir, -ku, -oq/-yoq.",
        },
        {
          value: 'ayiruv-chegaralov',
          description:
            "Ayiruv va chegaralov yuklamasi: faqat, atigi, yolg'iz, -gina/-kina/-qina.",
        },
        {
          value: 'aniqlov',
          description: 'Aniqlov yuklamasi: xuddi, naq, aynan.',
        },
        { value: 'gumon', description: 'Gumon yuklamasi: -dir (kelgandir).' },
        { value: 'inkor', description: 'Inkor yuklamasi: na.' },
      ],
    },
    {
      title: "Modal so'z turi",
      description: "Modal so'z bildiradigan munosabat.",
      isMutuallyExclusive: true,
      partsOfSpeech: ["modal so'z"],
      properties: [
        {
          value: 'ishonch',
          description: 'Ishonch: albatta, shubhasiz, darhaqiqat.',
        },
        {
          value: 'gumon',
          description: 'Gumon: ehtimol, balki, shekilli, chamasi.',
        },
        { value: 'tasdiq', description: "Tasdiq: ha, xo'p, mayli." },
        { value: 'inkor', description: "Inkor: yo'q." },
      ],
    },
    {
      title: 'Undov turi',
      description: "Undovning ma'no turi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['undov'],
      properties: [
        {
          value: 'his-hayajon',
          description: 'His-hayajon undovi: oh, voy, eh, obbo.',
        },
        {
          value: 'buyruq-xitob',
          description:
            'Buyruq-xitob (chaqirish, haydash) undovi: hoy, beh, pisht, kisht.',
        },
      ],
    },
    {
      title: 'Taqlid turi',
      description: "Taqlid so'zning nimaga taqlid qilishi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ["taqlid so'z"],
      properties: [
        {
          value: 'tovushga taqlid',
          description: 'Tovushga taqlid: taq-taq, gumbur, pix-pix.',
        },
        {
          value: 'obrazga taqlid',
          description:
            'Harakat-holat (obraz)ga taqlid: yalt, lip-lip, milt-milt.',
        },
      ],
    },
    {
      title: "So'z tuzilishi",
      description:
        "So'zning tuzilishiga ko'ra turi. Qo'shma so'zlar ham yasama hisoblanishi mumkin, shuning uchun bir nechta qiymat tanlash mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['ot', 'sifat', 'son', 'olmosh', "fe'l", 'ravish'],
      properties: [
        {
          value: 'tub',
          description: "Tub so'z: yasovchi qo'shimchasiz (non, ko'z, oq, kel).",
        },
        {
          value: 'yasama',
          description:
            "Yasama so'z: so'z yasovchi qo'shimcha bilan (ishchi, gulzor, o'qituvchi).",
        },
        {
          value: "qo'shma",
          description:
            "Qo'shma so'z: ikki asosdan bitta tushuncha (toshbaqa, oshqozon, belbog').",
        },
        {
          value: 'juft',
          description:
            "Juft so'z: ikki so'z juftlashadi (ota-ona, katta-kichik, oldi-berdi).",
        },
        {
          value: 'takroriy',
          description:
            "Takroriy so'z: bir so'z takrorlanadi (uy-uy, ko'p-ko'p, oz-oz).",
        },
        {
          value: 'qisqartma',
          description: "Qisqartma so'z: BMT, O'zMU, ToshDU.",
        },
      ],
    },
    {
      title: "Qo'llanish belgisi",
      description:
        "Izohli lug'at belgilari: uslub, davr, hudud va emotsional-ekspressiv bo'yoq. Bir ma'noda bir nechta belgi bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'kitobiy',
          description: '(kt.) Kitobiy: yozma, ilmiy, rasmiy nutqqa xos.',
        },
        {
          value: "so'zlashuv",
          description: "(s.t.) So'zlashuv: og'zaki kundalik nutqqa xos.",
        },
        {
          value: 'rasmiy',
          description: '(rasm.) Rasmiy-idoraviy uslubga xos.',
        },
        {
          value: 'poetik',
          description: "(poet.) Poetik: asosan she'riyatda qo'llanadi.",
        },
        {
          value: 'shevaga xos',
          description:
            "(shv.) Shevaga xos: adabiy tilda emas, ayrim shevalarda qo'llanadi.",
        },
        {
          value: 'jargon',
          description: '(jarg.) Jargon: muayyan ijtimoiy guruh nutqiga xos.',
        },
        {
          value: 'bolalar nutqi',
          description: "(bol.) Bolalar nutqiga xos so'z.",
        },
        {
          value: 'maxsus',
          description:
            '(maxs.) Maxsus: muayyan soha atamasi (sohasi «Soha» kategoriyasida).',
        },
        {
          value: 'eskirgan',
          description:
            "(esk.) Eskirgan: faol qo'llanishdan chiqqan so'z yoki ma'no (arxaizm).",
        },
        {
          value: 'tarixiy',
          description:
            "Tarixiy so'z (istorizm): o'tmishda bo'lgan narsa-hodisa nomi (amir, beklarbegi).",
        },
        {
          value: "kam qo'llanadigan",
          description: "(kam qo'll.) Kam qo'llanadi.",
        },
        {
          value: "ko'chma",
          description: "Ko'chma ma'no: so'z to'g'ri emas, ko'chma ma'noda.",
        },
        {
          value: 'kamsitish',
          description: "(kams.) Kamsitish, mensimaslik ma'nosi.",
        },
        { value: 'kesatiq', description: '(kest.) Kesatiq, kinoya.' },
        { value: 'salbiy', description: '(salb.) Salbiy baho.' },
        { value: 'hazil', description: '(hazil.) Hazil tarzida.' },
        { value: "dag'al", description: "(dag'l.) Dag'al, qo'pol." },
        { value: 'vulgar', description: '(vulg.) Vulgar, odobsiz.' },
        { value: "so'kish", description: "(so'k.) So'kish, haqorat." },
      ],
    },
    {
      title: 'Soha',
      description:
        "So'z yoki ma'no qaysi fan/soha atamasi ekani (Vikilug'at soha belgilari asosida). Ro'yxatni admin panelda kengaytirish mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        { value: 'anatomiya', description: '(anat.) Anatomiya.' },
        { value: 'astronomiya', description: '(astr.) Astronomiya.' },
        { value: 'biologiya', description: '(biol.) Biologiya.' },
        { value: 'botanika', description: '(bot.) Botanika.' },
        { value: 'din', description: 'Din.' },
        { value: 'fizika', description: '(fiz.) Fizika.' },
        { value: 'geografiya', description: '(geogr.) Geografiya.' },
        { value: 'harbiy', description: 'Harbiy ish.' },
        { value: 'huquq', description: '(huq.) Huquq.' },
        { value: 'informatika', description: 'Informatika.' },
        { value: 'iqtisodiyot', description: '(iqt.) Iqtisodiyot.' },
        { value: 'kimyo', description: '(kim.) Kimyo.' },
        { value: 'matematika', description: '(mat.) Matematika.' },
        { value: 'musiqa', description: '(mus.) Musiqa.' },
        { value: 'sport', description: '(sport.) Sport.' },
        { value: 'tarix', description: '(tar.) Tarix.' },
        { value: 'texnika', description: '(tex.) Texnika.' },
        { value: 'tibbiyot', description: '(tib.) Tibbiyot.' },
        { value: 'tilshunoslik', description: 'Tilshunoslik.' },
        { value: 'zoologiya', description: '(zool.) Zoologiya.' },
      ],
    },
    {
      title: 'Leksik qatlam',
      description:
        "So'zning kelib chiqishi: o'z qatlam (umumturkiy, sof o'zbekcha) yoki o'zlashgan qatlam (forscha-tojikcha, arabcha, ruscha-baynalmilal va boshqalar).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'umumturkiy',
          description:
            "O'z qatlam: turkiy tillarda umumiy so'z (tog', suv, tosh, til, qo'l).",
        },
        {
          value: "sof o'zbekcha",
          description: "O'z qatlam: o'zbek tilining o'zida hosil bo'lgan so'z.",
        },
        {
          value: 'forscha-tojikcha',
          description: "(f.) Fors-tojik tilidan o'zlashgan.",
        },
        { value: 'arabcha', description: "(arab.) Arab tilidan o'zlashgan." },
        { value: 'ruscha', description: "(r.) Rus tilidan o'zlashgan." },
        {
          value: 'baynalmilal',
          description:
            "Rus tili orqali o'tgan baynalmilal (Yevropa) so'z (gazeta, avtobus, teatr).",
        },
        { value: "mo'g'ulcha", description: "Mo'g'ul tilidan o'zlashgan." },
        {
          value: 'inglizcha',
          description: "(ingl.) Ingliz tilidan o'zlashgan.",
        },
        {
          value: 'fransuzcha',
          description: "(fr.) Fransuz tilidan o'zlashgan.",
        },
        { value: 'nemischa', description: "(nem.) Nemis tilidan o'zlashgan." },
        { value: 'lotincha', description: "(lot.) Lotin tilidan o'zlashgan." },
        { value: 'yunoncha', description: "(yun.) Yunon tilidan o'zlashgan." },
        { value: 'xitoycha', description: "(xit.) Xitoy tilidan o'zlashgan." },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: 'Adabiy talaffuz',
      description:
        "O'zbek adabiy tilining orfoepik me'yoriga mos talaffuz (masalan, ketdi — [ketti], aytdi — [aytti]).",
    },
    {
      title: 'Shevaga xos talaffuz',
      description:
        "Adabiy me'yordan farq qiluvchi sheva talaffuzi (masalan, qipchoq yoki o'g'uz lahjalariga xos); ma'lumot sifatida beriladi.",
    },
  ],
};

export default lang;
