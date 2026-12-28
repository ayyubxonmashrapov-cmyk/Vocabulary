/**
 * Arab tili (ar) — taksonomiya seed.
 *
 * Tekshirilgan manbalar:
 *  - Universal Dependencies, UPOS teglari:
 *    https://universaldependencies.org/u/pos/index.html
 *  - Universal Dependencies, arab tili (Gender=Masc/Fem, Number=Sing/Dual/Plur,
 *    Case, Aspect, Mood, Voice; CCONJ/SCONJ farqlanmaydi):
 *    https://universaldependencies.org/ar/index.html
 *  - "Arabic verbs" — I–X va Iq–IVq bablar, I bab unli naqshlari, zaif fe'l
 *    turlari: https://en.wikipedia.org/wiki/Arabic_verbs
 *  - «فعل معتل» — مثال، أجوف، ناقص، لفيف مفروق/مقرون:
 *    https://ar.wikipedia.org/wiki/فعل_معتل
 *  - «الممنوع من الصرف» — منصرف / ممنوع من الصرف:
 *    https://ar.wikipedia.org/wiki/الممنوع_من_الصرف
 *  - Al-Mustansiriyya universiteti ma'ruzalari (qidiruv parchalari orqali):
 *    «المجرّد والمزيد من الأفعال» (أبواب الثلاثي الستة)
 *    https://www.uomustansiriyah.edu.iq/media/lectures/8/8_2018_03_27!08_42_51_PM.docx
 *    «أبنية المشتقات» (اسم الفاعل، اسم المفعول، الصفة المشبهة، صيغ المبالغة،
 *    اسم التفضيل، اسما الزمان والمكان، اسم الآلة)
 *    https://www.uomustansiriyah.edu.iq/media/lectures/8/8_2018_03_27!08_53_20_PM.docx
 *  - Klassik an'ana: Ibn Molik «Alfiyya» (كلامنا لفظ مفيد… واسم وفعل ثم حرف
 *    الكلم) — so'zning uch turi: اسم، فعل، حرف.
 *
 * Bahsli / tanlangan yechimlar:
 *  - Klassik nahvda faqat 3 tur bor (اسم/فعل/حرف). Ikki tilli lug'at uchun
 *    amaliy bo'lishi uchun ularning an'anaviy kichik turlari (صفة، اسم علم،
 *    ضمير، اسم إشارة، اسم موصول، ظرف، اسم عدد، اسم فعل، حرف جر، حرف عطف،
 *    حرف نفي، أداة استفهام، أداة شرط) alohida turkum qilib berildi; qolgan
 *    yuklamalar umumiy «حرف» ga tushadi.
 *  - «صفة» an'anada ism hisoblanadi (na't — sintaktik vazifa), lekin lug'at
 *    va UD (ADJ) amaliyotiga ko'ra alohida.
 *  - «أداة استفهام» / «أداة شرط» ichida ham ism (من، متى) ham harf (هل، إنْ)
 *    bor — lug'at uchun bitta turkumga birlashtirildi.
 *  - Fe'l bablari G'arb (Wright, Hans Wehr) raqamlashida (I–X) va arabcha
 *    vazn bilan beriladi; kam uchraydigan XI–XV bablar kiritilmadi.
 *  - «اسم جمع» va «اسم جنس جمعي» qat'iy ko'plik turi emas (grammatikalarda
 *    ko'plik bobida «ملحقات» sifatida ko'riladi) — izohda ta'kidlangan.
 */
import type { LanguageSeed } from '../types';

const NOMINALS = ['اسم (ism)', 'صفة (ṣifa)', 'اسم علم (ism ʿalam)'];

const lang: LanguageSeed = {
  shortCode: 'ar',
  title: 'Arabic',
  nativeTitle: 'العربية',
  isRtl: true,
  partsOfSpeech: [
    {
      title: 'اسم (ism)',
      shortTitle: 'اسم',
      description:
        "Ot (ism). Klassik grammatikadagi uch so'z turidan biri (اسم، فعل، حرف). Bu yerda turdosh otlar va masdarlar: كتاب، رجل، كتابة. Sifat, atoqli ot, olmoshlar va boshqa ism turlari alohida turkum qilib berilgan.",
    },
    {
      title: 'صفة (ṣifa)',
      shortTitle: 'صفة',
      description:
        "Sifat: كبير، جميل، أحمر، مكتوب. An'anaviy nahvda ism turkumiga kiradi (نعت — sintaktik vazifa), lekin lug'atlarda va UD (ADJ) da alohida beriladi. Jins, son va kelishikda otga moslashadi.",
    },
    {
      title: 'اسم علم (ism ʿalam)',
      shortTitle: 'علم',
      description:
        'Atoqli ot: kishi, joy va boshqa nomlar — محمد، فاطمة، مكة، مصر. UD: PROPN.',
    },
    {
      title: 'فعل (fiʿl)',
      shortTitle: 'فعل',
      description:
        "Fe'l. Lug'atda an'anaga ko'ra o'tgan zamon (ماضٍ), 3-shaxs, birlik, muzakkar shaklida beriladi: كَتَبَ، قَالَ، اِسْتَخْدَمَ. Bab (وزن), ildiz turi va o'timliligi alohida xususiyatlarda belgilanadi.",
    },
    {
      title: 'ضمير (ḍamīr)',
      shortTitle: 'ضمير',
      description:
        "Kishilik olmoshi: alohida (منفصل) — أنا، أنتَ، هو، نحن; qo'shimcha (متصل) — ـه، ـكِ، ـنا. Doim مبني (o'zgarmas).",
    },
    {
      title: 'اسم إشارة (ism ishāra)',
      shortTitle: 'إشارة',
      description:
        "Ko'rsatish olmoshi: هذا، هذه، ذلك، تلك، هؤلاء، أولئك. UD da DET/PRON sifatida beriladi.",
    },
    {
      title: 'اسم موصول (ism mawṣūl)',
      shortTitle: 'موصول',
      description:
        "Nisbiy olmosh (bog'lovchi ism): الذي، التي، الذين، اللاتي، مَن، ما. Ergash gapni otga bog'laydi.",
    },
    {
      title: 'أداة استفهام (adāt istifhām)',
      shortTitle: 'استفهام',
      description:
        "So'roq so'zlari: so'roq ismlari (مَن، ما، ماذا، متى، أين، كيف، كم، أيّ) va so'roq harflari (هل، أَ). Lug'at uchun bitta turkumga birlashtirilgan.",
    },
    {
      title: 'أداة شرط (adāt sharṭ)',
      shortTitle: 'شرط',
      description:
        "Shart so'zlari: إنْ، إذا، لو، لولا، مَن، ما، مهما، أينما، كلّما. Ichida ham harflar, ham shart ismlari bor.",
    },
    {
      title: 'ظرف (ẓarf)',
      shortTitle: 'ظرف',
      description:
        "Zamon va o'rin hollari (ravish vazifasidagi so'zlar): ظرف زمان — الآن، أمس، قبل، بعد، دائمًا; ظرف مكان — فوق، تحت، عند، أمام، حيث. Arab tilida alohida «ravish» turkumi yo'q, lug'atda ظرف sifatida beriladi. UD: ADV.",
    },
    {
      title: 'اسم عدد (ism ʿadad)',
      shortTitle: 'عدد',
      description:
        'Son: sanoq sonlar — واحد، اثنان، ثلاثة، عشرة، مئة، ألف; tartib sonlar — أوّل، ثانٍ، ثالث. 3–10 sonlari sanalayotgan ot bilan teskari jinsda keladi. UD: NUM.',
    },
    {
      title: 'اسم فعل (ism fiʿl)',
      shortTitle: 'اسم فعل',
      description:
        "Ism al-fe'l — fe'l ma'nosini beradigan, lekin o'zgarmaydigan so'zlar: هيهات (qanchalar uzoq!), آمين (shunday bo'lsin), صهْ (jim!), هيّا (qani, ketdik!). Klassik nahvdagi alohida tur; ko'p undov so'zlar (آهِ، أُفٍّ) ham an'anaviy ravishda ism al-fe'l hisoblanadi.",
    },
    {
      title: 'حرف جر (ḥarf jarr)',
      shortTitle: 'حرف جر',
      description:
        "Old ko'makchi (predlog): مِن، إلى، عن، على، في، بـ، لـ، كـ، حتى، منذ. O'zidan keyingi otni jarr (qaratqich) holatiga qo'yadi. UD: ADP.",
    },
    {
      title: 'حرف عطف (ḥarf ʿaṭf)',
      shortTitle: 'حرف عطف',
      description:
        "Teng bog'lovchi: و، فـ، ثُمّ، أو، أم، بل، لكنْ، لا، حتى. Ergash bog'lovchilar (أنْ، أنّ، لأنّ، كي) umumiy «حرف» turkumiga kiradi. UD arab tilida CCONJ va SCONJ farqlanmaydi.",
    },
    {
      title: 'حرف نفي (ḥarf nafy)',
      shortTitle: 'نفي',
      description:
        "Inkor yuklamalari: لا، لم، لن، ما، لمّا. Eslatma: ليس — inkor ma'nosidagi fe'l (فعل جامد), u «فعل» turkumida beriladi.",
    },
    {
      title: 'حرف (ḥarf)',
      shortTitle: 'حرف',
      description:
        'Boshqa yuklama va harflar: قد، سوف، سـ، إنّ va uning «opa-singillari» (أنّ، كأنّ، لكنّ، ليت، لعلّ), masdar harflari (أنْ، كي), nido (يا), istisno (إلّا) va h.k. Yuqoridagi aniq turkumlarga kirmaydigan harflar uchun.',
    },
  ],
  propertyCategories: [
    {
      title: 'الجنس (al-jins)',
      description:
        "Grammatik jins. Arab tilida ikki jins bor; ba'zi otlar ikkala jinsda ham qo'llanadi. UD: Gender=Masc/Fem.",
      isMutuallyExclusive: true,
      partsOfSpeech: [
        ...NOMINALS,
        'ضمير (ḍamīr)',
        'اسم إشارة (ism ishāra)',
        'اسم موصول (ism mawṣūl)',
        'اسم عدد (ism ʿadad)',
      ],
      properties: [
        {
          value: 'مذكر (mudhakkar)',
          description: 'Muzakkar (erkak jinsi): كتاب، رجل، بيت.',
        },
        {
          value: 'مؤنث (muʾannath)',
          description:
            "Muannas (ayol jinsi): ko'pincha ـة، ـى، ـاء bilan tugaydi (مدرسة، كبرى، صحراء); ma'nan (أمّ، بنت) yoki eshitilishicha (سماعي) muannas otlar ham bor: شمس، أرض، يد، دار.",
        },
        {
          value: 'يذكر ويؤنث (yudhakkar wa-yuʾannath)',
          description:
            "Ikkala jinsda ham qo'llanadigan otlar: طريق، سوق، سكّين، حال.",
        },
      ],
    },
    {
      title: 'العدد (al-ʿadad)',
      description:
        "Grammatik son: birlik, ikkilik va ko'plik. UD: Number=Sing/Dual/Plur.",
      isMutuallyExclusive: true,
      partsOfSpeech: [
        'اسم (ism)',
        'صفة (ṣifa)',
        'ضمير (ḍamīr)',
        'اسم إشارة (ism ishāra)',
        'اسم موصول (ism mawṣūl)',
      ],
      properties: [
        {
          value: 'مفرد (mufrad)',
          description:
            "Birlik: كتاب، معلّمة. Lug'atda bosh so'z odatda birlikda.",
        },
        {
          value: 'مثنى (muthannā)',
          description:
            "Ikkilik (ikki dona): ـانِ (raf') / ـَيْنِ (nasb, jarr) qo'shimchasi bilan: كتابان، معلّمتين، هذان.",
        },
        {
          value: 'جمع (jamʿ)',
          description:
            "Ko'plik (uch va undan ortiq): كتب، معلّمون، هؤلاء. Ko'plik turi «نوع الجمع» kategoriyasida.",
        },
      ],
    },
    {
      title: 'نوع الجمع (nawʿ al-jamʿ)',
      description:
        "Ko'plik yasalish turi. Bir otning bir nechta ko'plik shakli bo'lishi mumkin (masalan, عين → عيون / أعين), shuning uchun bir nechta qiymat tanlash mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['اسم (ism)', 'صفة (ṣifa)'],
      properties: [
        {
          value: 'جمع مذكر سالم (jamʿ mudhakkar sālim)',
          description:
            "Sog'lom muzakkar ko'plik: ـونَ / ـِينَ qo'shimchasi bilan: مهندسون، معلّمين. Asosan aqlli mavjudotlarni bildiruvchi muzakkar ismlar va sifatlarda.",
        },
        {
          value: 'جمع مؤنث سالم (jamʿ muʾannath sālim)',
          description:
            "Sog'lom muannas ko'plik: ـات qo'shimchasi bilan: معلّمات، سيّارات، اجتماعات.",
        },
        {
          value: 'جمع تكسير (jamʿ taksīr)',
          description:
            "Singan (ichki) ko'plik: so'z ichki tuzilishi o'zgaradi: كتاب → كُتُب، رجل → رجال، مسجد → مساجد. Ko'plik vazni lug'atda alohida ko'rsatiladi.",
        },
        {
          value: 'اسم جمع (ism jamʿ)',
          description:
            "Jamlovchi ot: ma'nosi ko'plik, lekin o'z o'zagidan birlik shakli yo'q: قوم، رهط، إبل. Qat'iy ko'plik turi emas, grammatikalarda ko'plikka qo'shimcha (ملحق) sifatida ko'riladi.",
        },
        {
          value: 'اسم جنس جمعي (ism jins jamʿī)',
          description:
            "Jins (to'da) oti: birligi ـة yoki ـيّ qo'shib yasaladi: شجر → شجرة، تمر → تمرة، عرب → عربيّ. Qat'iy ko'plik turi emas.",
        },
      ],
    },
    {
      title: 'الصرف (al-ṣarf)',
      description:
        "Ismning tanvin olishi: munsarif (to'liq turlanadigan) yoki g'ayri munsarif (diptot). Lug'atlarda (masalan, Hans Wehr) alohida belgilanadi.",
      isMutuallyExclusive: true,
      partsOfSpeech: NOMINALS,
      properties: [
        {
          value: 'منصرف (munṣarif)',
          description:
            "To'liq turlanadi: uch kelishik qo'shimchasi va tanvin oladi: كتابٌ، كتابًا، كتابٍ.",
        },
        {
          value: 'ممنوع من الصرف (mamnūʿ min al-ṣarf)',
          description:
            "Diptot: tanvin olmaydi, ال siz va izofasiz holatda jarrda kasra o'rniga fatha oladi: مساجدَ، أحمدَ، فاطمةَ، صحراءَ، أكبرَ.",
        },
      ],
    },
    {
      title: 'الإعراب والبناء (al-iʿrāb wa-l-bināʾ)',
      description:
        "So'z oxirining gapdagi vazifaga qarab o'zgarishi (mu'rab) yoki o'zgarmasligi (mabniy). Ismlar uchun; fe'lda bu shaklga bog'liq (ماضٍ va أمر — mabniy, مضارع — asosan mu'rab), shuning uchun fe'lga bog'lanmagan.",
      isMutuallyExclusive: true,
      partsOfSpeech: [
        ...NOMINALS,
        'ضمير (ḍamīr)',
        'اسم إشارة (ism ishāra)',
        'اسم موصول (ism mawṣūl)',
        'أداة استفهام (adāt istifhām)',
        'أداة شرط (adāt sharṭ)',
        'ظرف (ẓarf)',
        'اسم عدد (ism ʿadad)',
        'اسم فعل (ism fiʿl)',
      ],
      properties: [
        {
          value: 'معرب (muʿrab)',
          description:
            "Mu'rab: oxiri kelishikka qarab o'zgaradi (ـُ / ـَ / ـِ): الكتابُ، الكتابَ، الكتابِ. Ko'pchilik otlar shunday.",
        },
        {
          value: 'مبني (mabnī)',
          description:
            "Mabniy: oxiri o'zgarmaydi: هو، هذا، الذي، حيثُ، الآنَ، مَن. Olmoshlar, ko'rsatish va nisbiy ismlar (ikkilik shakllardan tashqari), ko'p so'roq/shart ismlari.",
        },
      ],
    },
    {
      title: 'نوع الاسم حسب آخره (nawʿ al-ism ḥasab ākhirih)',
      description:
        "Mu'rab ismning oxirgi harfiga qarab turi: turlanishi va tanvin olishi shunga bog'liq.",
      isMutuallyExclusive: true,
      partsOfSpeech: NOMINALS,
      properties: [
        {
          value: 'صحيح الآخر (ṣaḥīḥ al-ākhir)',
          description:
            "Oxiri sog'lom (illat bo'lmagan) undosh: كتاب، قلم، مدرسة. Barcha kelishik belgilari ko'rinadi.",
        },
        {
          value: 'مقصور (maqṣūr)',
          description:
            "Oxiri lozim alif (ـى / ـا): فتى، عصا، مستشفى. Kelishik belgilari ko'rinmaydi (taqdiriy).",
        },
        {
          value: 'منقوص (manqūṣ)',
          description:
            "Oxiri lozim yo (ـي) va undan oldin kasra: القاضي / قاضٍ، النادي، محامٍ. Raf' va jarrda belgi taqdiriy.",
        },
        {
          value: 'ممدود (mamdūd)',
          description:
            'Oxiri zoid alifdan keyin hamza (ـاء): صحراء، سماء، بناء.',
        },
      ],
    },
    {
      title: 'صيغة الاسم (ṣīghat al-ism)',
      description:
        "Ismning yasalish turi: jomid (fe'ldan yasalmagan), masdar yoki an'anaviy mushtaqqot (fe'ldan yasalgan ismlar). Ba'zi shakllar bir vaqtda ikki turga to'g'ri kelishi mumkin (masalan, مَوعِد — zamon va o'rin ismi).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['اسم (ism)', 'صفة (ṣifa)'],
      properties: [
        {
          value: 'جامد (jāmid)',
          description:
            "Jomid ism: fe'ldan yasalmagan asl ot: رجل، شجر، حجر، أسد.",
        },
        {
          value: 'مصدر (maṣdar)',
          description:
            "Masdar (harakat nomi): كتابة، دراسة، تعليم، استقبال. Har bir bab o'z masdar vazniga ega (masalan, II — تَفْعِيل).",
        },
        {
          value: 'اسم فاعل (ism fāʿil)',
          description:
            "Ism al-fo'il (harakatni bajaruvchi): كاتب، قارئ، مُعَلِّم، مُسافِر.",
        },
        {
          value: 'اسم مفعول (ism mafʿūl)',
          description:
            "Ism al-maf'ul (harakat ta'sir qilgan narsa/shaxs): مكتوب، مقروء، مُرْسَل.",
        },
        {
          value: 'صفة مشبهة (ṣifa mushabbaha)',
          description:
            "Sifati mushabbaha (doimiy belgi): كريم، حَسَن، صعب، أحمر. Asosan o'timsiz uch harfli fe'llardan.",
        },
        {
          value: 'صيغة مبالغة (ṣīghat mubālagha)',
          description:
            "Mubolag'a sig'asi (belgining kuchli darajasi): فَعّال، فَعُول، مِفْعال، فَعِيل، فَعِل — علّام، صبور، مِقدام.",
        },
        {
          value: 'اسم تفضيل (ism tafḍīl)',
          description:
            'Ism at-tafzil (qiyosiy/orttirma daraja), أَفْعَل vaznida: أكبر، أحسن; muannasi فُعْلَى: كبرى.',
        },
        {
          value: 'اسم زمان (ism zamān)',
          description:
            'Zamon ismi (harakat vaqti): مَوْعِد، مَغْرِب. مَفْعَل / مَفْعِل vaznlarida.',
        },
        {
          value: 'اسم مكان (ism makān)',
          description:
            "O'rin ismi (harakat joyi): مَكْتَب، مَسْجِد، مَلْعَب. مَفْعَل / مَفْعِل vaznlarida.",
        },
        {
          value: 'اسم آلة (ism āla)',
          description:
            'Asbob ismi: مِفْتاح، مِبْرَد، مِكْنَسة; zamonaviy فَعّالة vazni ham: غسّالة، ثلّاجة.',
        },
      ],
    },
    {
      title: 'وزن الفعل (wazn al-fiʿl)',
      description:
        "Fe'l bobi (وزن): uch harfli mujarrad (I), mazid bablar (II–X) va to'rt harfli bablar (Iq–IVq). Raqamlash G'arb arabshunosligida (Wright, Hans Wehr) qabul qilingan; arab an'anasida bob vazn bilan ataladi. Kam uchraydigan XI–XV bablar kiritilmagan.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['فعل (fiʿl)'],
      properties: [
        {
          value: 'I — فَعَلَ / فَعِلَ / فَعُلَ',
          description:
            "Uch harfli mujarrad (asl) fe'l: كَتَبَ، شَرِبَ، كَرُمَ. Unli naqshi «باب الفعل الثلاثي» kategoriyasida.",
        },
        {
          value: 'II — فَعَّلَ',
          description:
            "Ikkinchi harf tashdidli: دَرَّسَ، عَلَّمَ. Ko'pincha kauzativ yoki kuchaytirma ma'no. Masdar: تَفْعِيل.",
        },
        {
          value: 'III — فَاعَلَ',
          description:
            "Birinchi harfdan keyin alif: سَاعَدَ، كَاتَبَ. Ko'pincha boshqa shaxsga yo'naltirilgan harakat. Masdar: مُفَاعَلَة / فِعَال.",
        },
        {
          value: 'IV — أَفْعَلَ',
          description:
            "Boshida hamza: أَرْسَلَ، أَعْلَنَ. Ko'pincha kauzativ. Masdar: إِفْعَال.",
        },
        {
          value: 'V — تَفَعَّلَ',
          description:
            "II bobning o'zlik/natija shakli: تَعَلَّمَ، تَكَلَّمَ. Masdar: تَفَعُّل.",
        },
        {
          value: 'VI — تَفَاعَلَ',
          description:
            "III bobning birgalik/o'zaro shakli: تَعَاوَنَ، تَبَادَلَ. Masdar: تَفَاعُل.",
        },
        {
          value: 'VII — اِنْفَعَلَ',
          description: "Majhul/o'zlik ma'no: اِنْكَسَرَ، اِنْطَلَقَ. Masdar: اِنْفِعَال.",
        },
        {
          value: 'VIII — اِفْتَعَلَ',
          description:
            'Birinchi harfdan keyin ت: اِجْتَمَعَ، اِشْتَرَكَ. Masdar: اِفْتِعَال.',
        },
        {
          value: 'IX — اِفْعَلَّ',
          description:
            "Rang va jismoniy belgiga ega bo'lish: اِحْمَرَّ، اِصْفَرَّ. Masdar: اِفْعِلَال.",
        },
        {
          value: 'X — اِسْتَفْعَلَ',
          description:
            "Ko'pincha so'rash yoki deb hisoblash ma'nosi: اِسْتَخْدَمَ، اِسْتَقْبَلَ. Masdar: اِسْتِفْعَال.",
        },
        {
          value: 'Iq — فَعْلَلَ',
          description: "To'rt harfli mujarrad fe'l: تَرْجَمَ، زَلْزَلَ. Masdar: فَعْلَلَة.",
        },
        {
          value: 'IIq — تَفَعْلَلَ',
          description: "To'rt harfli, ت bilan: تَزَلْزَلَ، تَفَلْسَفَ.",
        },
        {
          value: 'IIIq — اِفْعَنْلَلَ',
          description: "To'rt harfli, kam uchraydi: اِحْرَنْجَمَ.",
        },
        {
          value: 'IVq — اِفْعَلَلَّ',
          description: "To'rt harfli: اِطْمَأَنَّ، اِقْشَعَرَّ.",
        },
      ],
    },
    {
      title: 'باب الفعل الثلاثي (bāb al-fiʿl al-thulāthī)',
      description:
        "Uch harfli mujarrad (I bob) fe'lning o'tgan zamon va hozirgi-kelasi zamondagi o'rta harf unlisi — an'anaviy olti «bob». Faqat I bob fe'llari uchun; ba'zi fe'llar ikki bobda ham keladi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['فعل (fiʿl)'],
      properties: [
        {
          value: 'فَعَلَ يَفْعُلُ (نَصَرَ يَنْصُرُ)',
          description: 'a–u naqshi: كَتَبَ يَكْتُبُ، قَعَدَ يَقْعُدُ.',
        },
        {
          value: 'فَعَلَ يَفْعِلُ (ضَرَبَ يَضْرِبُ)',
          description: 'a–i naqshi: جَلَسَ يَجْلِسُ، كَسَبَ يَكْسِبُ.',
        },
        {
          value: 'فَعَلَ يَفْعَلُ (فَتَحَ يَفْتَحُ)',
          description:
            "a–a naqshi: odatda o'rta yoki oxirgi harf bo'g'iz harfi (ء، ه، ع، ح، غ، خ) bo'ladi: ذَهَبَ يَذْهَبُ، قَرَأَ يَقْرَأُ.",
        },
        {
          value: 'فَعِلَ يَفْعَلُ (عَلِمَ يَعْلَمُ)',
          description: 'i–a naqshi: شَرِبَ يَشْرَبُ، فَهِمَ يَفْهَمُ.',
        },
        {
          value: 'فَعُلَ يَفْعُلُ (كَرُمَ يَكْرُمُ)',
          description:
            "u–u naqshi: faqat holat/belgi fe'llari: كَبُرَ يَكْبُرُ، صَعُبَ يَصْعُبُ.",
        },
        {
          value: 'فَعِلَ يَفْعِلُ (حَسِبَ يَحْسِبُ)',
          description: 'i–i naqshi, kam uchraydi: حَسِبَ يَحْسِبُ، وَرِثَ يَرِثُ.',
        },
      ],
    },
    {
      title: 'الصحيح والمعتل (al-ṣaḥīḥ wa-l-muʿtall)',
      description:
        "Fe'l o'zagidagi harflar turi: sog'lom (صحيح) yoki illat harfi (و، ي) bor (معتل). Tuslanishi shunga bog'liq. Bir fe'l ikki turga birdan kirishi mumkin (masalan, جاء — أجوف va مهموز), shuning uchun bir nechta qiymat tanlanadi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['فعل (fiʿl)'],
      properties: [
        {
          value: 'صحيح سالم (ṣaḥīḥ sālim)',
          description:
            "Sog'lom: o'zakda illat harfi, hamza va bir xil harf takrori yo'q: كَتَبَ، جَلَسَ.",
        },
        {
          value: 'صحيح مهموز (ṣaḥīḥ mahmūz)',
          description:
            "Hamzali: o'zak harflaridan biri hamza — أَخَذَ (فاء), سَأَلَ (عين), قَرَأَ (لام).",
        },
        {
          value: 'صحيح مضعف (ṣaḥīḥ muḍaʿʿaf)',
          description:
            "Tashdidli (qo'sh): ikkinchi va uchinchi harf bir xil — مَدَّ، شَدَّ; to'rt harflida — زَلْزَلَ.",
        },
        {
          value: 'معتل مثال (muʿtall mithāl)',
          description: 'Birinchi harfi illat harfi: وَعَدَ، وَجَدَ، يَسَرَ.',
        },
        {
          value: 'معتل أجوف (muʿtall ajwaf)',
          description: "O'rta harfi illat harfi: قَالَ، نَامَ، بَاعَ.",
        },
        {
          value: 'معتل ناقص (muʿtall nāqiṣ)',
          description: 'Oxirgi harfi illat harfi: دَعَا، رَمَى، نَسِيَ.',
        },
        {
          value: 'معتل لفيف مفروق (muʿtall lafīf mafrūq)',
          description:
            "Ikki illat harfi orasida sog'lom harf bor (birinchi va uchinchi): وَقَى، وَعَى.",
        },
        {
          value: 'معتل لفيف مقرون (muʿtall lafīf maqrūn)',
          description:
            'Ikki illat harfi yonma-yon (ikkinchi va uchinchi): شَوَى، رَوَى، طَوَى.',
        },
      ],
    },
    {
      title: 'اللزوم والتعدي (al-luzūm wa-l-taʿaddī)',
      description:
        "Fe'lning o'timliligi: to'ldiruvchi oladimi va nechta. Bir fe'l turli ma'nolarda yoki ikki xil boshqaruv bilan kelishi mumkin, shuning uchun bir nechta qiymat tanlanadi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['فعل (fiʿl)'],
      properties: [
        {
          value: 'لازم (lāzim)',
          description: "O'timsiz: to'ldiruvchi olmaydi: جَلَسَ، نَامَ، ذَهَبَ.",
        },
        {
          value: 'متعدٍّ بحرف جر (mutaʿaddin bi-ḥarf jarr)',
          description:
            "Predlog orqali to'ldiruvchi oladi (an'anada لازم hisoblanadi): رَغِبَ في، بَحَثَ عن، اِعْتَمَدَ على. Predlog lug'atda fe'l bilan birga beriladi.",
        },
        {
          value: 'متعدٍّ إلى مفعول واحد (ilā mafʿūl wāḥid)',
          description:
            "O'timli, bitta vositasiz to'ldiruvchi bilan: كَتَبَ الرسالةَ، فَتَحَ البابَ.",
        },
        {
          value: 'متعدٍّ إلى مفعولين (ilā mafʿūlayn)',
          description:
            "Ikki vositasiz to'ldiruvchi bilan: أَعْطَى، مَنَحَ; ظَنَّ va «opa-singillari»: ظننتُ الجوَّ باردًا.",
        },
        {
          value: 'متعدٍّ إلى ثلاثة مفاعيل (ilā thalāthat mafāʿīl)',
          description: "Uch to'ldiruvchi bilan: أَرَى، أَعْلَمَ، أَنْبَأَ.",
        },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: 'الفصحى — Fusha (MSA)',
      description:
        "Zamonaviy standart arab tili (Fusha): ta'lim, matbuot, rasmiy nutq va adabiyotda qo'llanadigan umumarab adabiy me'yor. Lug'atdagi asosiy talaffuz shu bo'yicha (harakatlar bilan) beriladi.",
    },
    {
      title: 'المصرية — Egyptian (Misr)',
      description:
        "Misr so'zlashuv lahjasi (Qohira me'yori): masalan, ق ko'pincha hamza kabi, ج esa [g] kabi talaffuz qilinadi. Kino va media orqali keng tushuniladi.",
    },
    {
      title: 'الشامية — Levantine (Shom)',
      description:
        "Shom (Levant) so'zlashuv lahjalari: Suriya, Livan, Iordaniya, Falastin. Masalan, ق shaharlarda ko'pincha hamza, ث/ذ esa ت/د yoki س/ز kabi aytiladi.",
    },
    {
      title: "الخليجية — Gulf (Fors ko'rfazi)",
      description:
        "Fors ko'rfazi so'zlashuv lahjalari: Quvayt, Bahrayn, Qatar, BAA, Ummon qismi va Saudiya Arabistonining sharqi. Masalan, ق ko'pincha [g], ك ba'zan [tʃ] kabi aytiladi.",
    },
  ],
};

export default lang;
