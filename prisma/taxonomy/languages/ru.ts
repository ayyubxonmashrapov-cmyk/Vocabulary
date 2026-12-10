/**
 * Rus tili (ru) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - «Русская грамматика», АН СССР, 1980 (onlayn matn): http://rusgram.narod.ru/
 *    § 1116 (10 ta so'z turkumi), §§ 1129–1136 (одушевлённость, род, общий род),
 *    §§ 1173–1190 (склонение), §§ 1647–1656 (наречие, предикативы, предлог),
 *    §§ 1689–1705 (частицы, междометия, звукоподражания):
 *    http://rusgram.narod.ru/1111-1120.html, http://rusgram.narod.ru/1121-1146.html,
 *    http://rusgram.narod.ru/1173-1193.html, http://rusgram.narod.ru/1645-1668.html,
 *    http://rusgram.narod.ru/1689-1705.html
 *  - С. И. Ожегов, Н. Ю. Шведова, «Толковый словарь русского языка» —
 *    «Как пользоваться словарём» (пометы книжн., высок., офиц., разг., прост.,
 *    обл., спец., стар., устар., ирон., шутл., неодобр., пренебр., презр.,
 *    бран., груб.; м., ж., ср., м. и ж.; сов., несов.; в знач. сказ.):
 *    https://www.slovari.ru/default.aspx?p=258
 *  - «Словарь русского языка» под ред. А. П. Евгеньевой (МАС) — пометы
 *    (нескл., мн., собир., сов. и несов., перех., безл., трад.-поэт., почтит.,
 *    перен., числ. колич./собир./порядк.): https://www.slovari.ru/default.aspx?s=0&p=272
 *  - Орфоэпические словари под ред. Р. И. Аванесова / «Большой орфоэпический
 *    словарь» (пометы доп., доп. устар.; qidiruv iqtiboslari orqali):
 *    https://ruslang.ru/doc/apresjan_festschrift2011/Kalenchuk-Kasatkina-Kasatkin.pdf
 *  - Universal Dependencies, UPOS: https://universaldependencies.org/u/pos/index.html
 *    va Russian: https://universaldependencies.org/ru/index.html
 *
 * Qarorlar (bahsli joylar):
 *  - Turkumlar maktab an'anasi bo'yicha: 10 ta asosiy (АГ-80 § 1116) + причастие,
 *    деепричастие (maktabda alohida turkum yoki fe'lning alohida shakli; АГ-80 da
 *    fe'l shakllari) + слово категории состояния (Щерба/Виноградов; АГ-80 § 1653
 *    da «предикативы», Ожегов «в знач. сказ.»). Модальные слова alohida turkum
 *    qilinmadi (АГ-80 ularni zarracha/ravishlar ichida ko'radi); звукоподражания
 *    междометие ichida (АГ-80 § 1700).
 *  - АГ-80 olmoshlarni «местоимение-существительное» deb ajratadi; bu yerda
 *    maktabdagidek bitta «местоимение».
 *  - Склонение raqamlari MAKTAB an'anasida: 1-е = -а/-я, 2-е = м.р. nol
 *    qo'shimcha va ср.р. -о/-е, 3-е = ж.р. -ь. АГ-80 (§ 1173) da 1- va 2-
 *    tartibi teskari.
 *  - Порядковые числительные maktabdagidek son turkumida (АГ-80 sifat deb hisoblaydi).
 *  - Разряды частиц АГ-80 (§§ 1689–1696) bo'yicha.
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'существительное',
  'прилагательное',
  'числительное',
  'местоимение',
  'глагол',
  'причастие',
  'деепричастие',
  'наречие',
  'слово категории состояния',
  'предлог',
  'союз',
  'частица',
  'междометие',
];

const lang: LanguageSeed = {
  shortCode: 'ru',
  title: 'Russian',
  nativeTitle: 'Русский',
  isRtl: false,
  partsOfSpeech: [
    {
      title: 'существительное',
      shortTitle: 'сущ.',
      description:
        'Ot (mustaqil turkum): predmetni bildiradi; rod, son, kelishik va jonli/jonsizlik kategoriyalariga ega (стол, мама, радость).',
    },
    {
      title: 'прилагательное',
      shortTitle: 'прил.',
      description:
        'Sifat (mustaqil turkum): predmet belgisini bildiradi; rod, son, kelishikda otga moslashadi (красный, деревянный, мамин).',
    },
    {
      title: 'числительное',
      shortTitle: 'числ.',
      description:
        'Son (mustaqil turkum): miqdor yoki sanoq tartibini bildiradi (пять, двое, пятый, две трети).',
    },
    {
      title: 'местоимение',
      shortTitle: 'мест.',
      description:
        "Olmosh (mustaqil turkum): predmet, belgi yoki miqdorni nomlamay, ko'rsatadi (я, свой, этот, кто, никто).",
    },
    {
      title: 'глагол',
      shortTitle: 'гл.',
      description:
        "Fe'l (mustaqil turkum): harakat yoki holatni bildiradi; vid, zamon, mayl, shaxs, son kategoriyalariga ega (читать, прочитать).",
    },
    {
      title: 'причастие',
      shortTitle: 'прич.',
      description:
        "Sifatdosh: harakat orqali predmet belgisini bildiradi (читающий, прочитанный). Maktab grammatikasida alohida turkum yoki fe'lning alohida shakli; АГ-80 da fe'l shakli.",
    },
    {
      title: 'деепричастие',
      shortTitle: 'деепр.',
      description:
        "Ravishdosh: qo'shimcha harakatni bildiradi, o'zgarmaydi (читая, прочитав). Maktab grammatikasida alohida turkum yoki fe'lning alohida shakli; АГ-80 da fe'l shakli.",
    },
    {
      title: 'наречие',
      shortTitle: 'нареч.',
      description:
        "Ravish (mustaqil turkum): harakat, belgi yoki predmet belgisini bildiradi, o'zgarmaydi (быстро, здесь, вчера, очень).",
    },
    {
      title: 'слово категории состояния',
      shortTitle: 'предик.',
      description:
        "Holat so'zi (predikativ): shaxssiz gapda kesim bo'lib, holatni bildiradi (холодно, можно, нельзя, жаль). Ожегов lug'atida «в знач. сказ.» deb belgilanadi; АГ-80 da «предикативы».",
    },
    {
      title: 'предлог',
      shortTitle: 'предл.',
      description:
        "Predlog (yordamchi turkum): ot va olmoshning boshqa so'zlarga munosabatini bildiradi (в, на, из-за, в течение).",
    },
    {
      title: 'союз',
      shortTitle: 'союз',
      description:
        "Bog'lovchi (yordamchi turkum): uyushiq bo'laklar va gaplarni bog'laydi (и, но, что, потому что).",
    },
    {
      title: 'частица',
      shortTitle: 'част.',
      description:
        "Yuklama (yordamchi turkum): so'z yoki gapga qo'shimcha ma'no qo'shadi yoki shakl yasaydi (не, ли, бы, даже, только).",
    },
    {
      title: 'междометие',
      shortTitle: 'межд.',
      description:
        "Undov (alohida guruh): his-tuyg'u, buyruq yoki odob formulasini nomlamay ifodalaydi (ах, ой, брысь, спасибо). Taqlid so'zlar (звукоподражания: бац, ха-ха) ham shu guruhga yaqin.",
    },
  ],
  propertyCategories: [
    {
      title: 'Род',
      description:
        "Otning grammatik rodi (Ожегов: м., ж., ср., м. и ж.). Har bir ma'noda me'yoriy rod bitta; «общий» — shaxsning jinsiga qarab m. yoki j. bo'ladigan otlar.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['существительное'],
      properties: [
        { value: 'мужской', description: 'Erkak rodi (м.): стол, конь, папа.' },
        { value: 'женский', description: 'Ayol rodi (ж.): мама, земля, ночь.' },
        {
          value: 'средний',
          description: "O'rta rod (ср.): окно, поле, время.",
        },
        {
          value: 'общий',
          description:
            'Umumiy rod (м. и ж.): shaxs jinsiga qarab moslashadi — сирота, плакса, зевака.',
        },
      ],
    },
    {
      title: 'Одушевлённость',
      description:
        "Jonli yoki jonsizlik: jonli otlarda ko'plikdagi tushum kelishigi qaratqich kelishigiga, jonsizlarda bosh kelishigiga teng (АГ-80 § 1129). Ayrim otlar (вирус, микроб) ikki xil qo'llanadi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['существительное'],
      properties: [
        {
          value: 'одушевлённое',
          description: 'Jonli: odam va hayvonlarni bildiradi (вижу студентов).',
        },
        {
          value: 'неодушевлённое',
          description:
            'Jonsiz: narsa va tushunchalarni bildiradi (вижу столы).',
        },
      ],
    },
    {
      title: 'Число',
      description:
        "Faqat bitta son shakliga ega otlar. Oddiy otlarda (birlik va ko'plik shakli bor) belgilanmaydi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['существительное'],
      properties: [
        {
          value: 'только единственное',
          description:
            'Faqat birlik (singularia tantum): молоко, молодёжь, любовь.',
        },
        {
          value: 'только множественное',
          description:
            "Faqat ko'plik (pluralia tantum, lug'atda «мн.»): ножницы, сани, сливки.",
        },
      ],
    },
    {
      title: 'Склонение',
      description:
        "Otning turlanish turi (maktab an'anasi bo'yicha raqamlangan; АГ-80 da 1- va 2-turlanish o'rni almashgan).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['существительное'],
      properties: [
        {
          value: '1-е склонение',
          description:
            '-а/-я bilan tugaydigan ayol va erkak rodidagi otlar: мама, земля, папа, судья.',
        },
        {
          value: '2-е склонение',
          description:
            "Nol qo'shimchali erkak rodi va -о/-е li o'rta rod otlari: стол, конь, окно, поле.",
        },
        {
          value: '3-е склонение',
          description:
            '-ь bilan tugaydigan ayol rodidagi otlar: ночь, мышь, тетрадь.',
        },
        {
          value: 'разносклоняемое',
          description:
            "Aralash turlanuvchi: -мя bilan tugaydigan o'rta rod otlari (время, имя, знамя …), путь va дитя.",
        },
        {
          value: 'адъективное',
          description:
            'Sifat kabi turlanuvchi otlar: больной, столовая, мороженое.',
        },
        {
          value: 'несклоняемое',
          description:
            "Turlanmaydigan otlar (lug'atda «нескл.»): кофе, пальто, кино, жюри.",
        },
      ],
    },
    {
      title: 'Разряд существительного',
      description:
        "Otning ma'no guruhi. Bir ot bir nechta guruhga kirishi mumkin (молодёжь — turdosh va jamlovchi).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['существительное'],
      properties: [
        {
          value: 'собственное',
          description: 'Atoqli ot: Москва, Волга, Иван.',
        },
        {
          value: 'нарицательное',
          description: 'Turdosh ot: город, река, человек.',
        },
        { value: 'конкретное', description: 'Aniq ot: стол, дерево, книга.' },
        {
          value: 'отвлечённое',
          description: 'Mavhum ot: радость, смелость, бег.',
        },
        {
          value: 'вещественное',
          description: 'Modda oti: молоко, золото, сахар.',
        },
        {
          value: 'собирательное',
          description:
            "Jamlovchi ot (lug'atda «собир.»): листва, студенчество, детвора.",
        },
      ],
    },
    {
      title: 'Разряд прилагательного',
      description: "Sifatning ma'no guruhi (ma'no bo'yicha bittasi).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['прилагательное'],
      properties: [
        {
          value: 'качественное',
          description:
            "Asliy sifat: daraja va qisqa shaklga ega bo'lishi mumkin (красивый, большой).",
        },
        {
          value: 'относительное',
          description:
            'Nisbiy sifat: material, joy, vaqt va boshqalarga munosabatni bildiradi (деревянный, школьный).',
        },
        {
          value: 'притяжательное',
          description: 'Egalik sifati: мамин, отцов, лисий.',
        },
      ],
    },
    {
      title: 'Разряд числительного',
      description:
        "Sonning ma'no turi (МАС: числ. колич., собир., порядк.). АГ-80 tartib sonlarni sifat deb hisoblaydi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['числительное'],
      properties: [
        {
          value: 'количественное',
          description: 'Sanoq son: пять, сто, тысяча.',
        },
        { value: 'порядковое', description: 'Tartib son: пятый, сотый.' },
        {
          value: 'собирательное',
          description: 'Jamlovchi son: двое, трое, оба.',
        },
        { value: 'дробное', description: 'Kasr son: две трети, полтора.' },
      ],
    },
    {
      title: 'Разряд местоимения',
      description:
        "Olmoshning ma'no turi (maktabdagi 9 ta guruh). Ayrim olmoshlar ikki guruhga kiradi (кто — so'roq va nisbiy).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['местоимение'],
      properties: [
        { value: 'личное', description: 'Kishilik: я, ты, он, мы, вы, они.' },
        { value: 'возвратное', description: "O'zlik: себя." },
        {
          value: 'притяжательное',
          description: 'Egalik: мой, твой, наш, свой.',
        },
        {
          value: 'указательное',
          description: "Ko'rsatish: этот, тот, такой, столько.",
        },
        {
          value: 'определительное',
          description: 'Belgilash: весь, каждый, сам, любой.',
        },
        {
          value: 'вопросительное',
          description: "So'roq: кто, что, какой, сколько.",
        },
        {
          value: 'относительное',
          description:
            "Nisbiy (qo'shma gapda bog'lovchi so'z): кто, что, который.",
        },
        {
          value: 'неопределённое',
          description: 'Gumon: кто-то, что-нибудь, некто, несколько.',
        },
        {
          value: 'отрицательное',
          description: "Bo'lishsizlik: никто, ничто, некого.",
        },
      ],
    },
    {
      title: 'Вид',
      description:
        "Fe'l vidi (Ожегов: сов., несов.; МАС: сов. и несов.). Har bir fe'l bitta vidga yoki ikki vidli guruhga kiradi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['глагол', 'причастие', 'деепричастие'],
      properties: [
        {
          value: 'совершенный',
          description:
            'Tugallangan vid (сов.), «что сделать?»: прочитать, решить.',
        },
        {
          value: 'несовершенный',
          description:
            'Tugallanmagan vid (несов.), «что делать?»: читать, решать.',
        },
        {
          value: 'двувидовой',
          description:
            "Ikki vidli (сов. и несов.): bir shakl ikkala vid ma'nosida — жениться, казнить, исследовать.",
        },
      ],
    },
    {
      title: 'Переходность',
      description:
        "Fe'lning tushum kelishigidagi vositasiz to'ldiruvchini talab qilishi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['глагол'],
      properties: [
        {
          value: 'переходный',
          description: "O'timli (перех.): читать книгу, строить дом.",
        },
        {
          value: 'непереходный',
          description: "O'timsiz (неперех.): спать, идти, смеяться.",
        },
      ],
    },
    {
      title: 'Возвратность',
      description: "Fe'lda -ся/-сь qo'shimchasi bor-yo'qligi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['глагол'],
      properties: [
        {
          value: 'возвратный',
          description: "O'zlik (-ся/-сь): умываться, смеяться.",
        },
        { value: 'невозвратный', description: '-ся/-сь siz: умывать, читать.' },
      ],
    },
    {
      title: 'Спряжение',
      description:
        "Fe'lning tuslanish turi (hozirgi/kelasi zamon shaxs qo'shimchalari).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['глагол'],
      properties: [
        {
          value: 'I спряжение',
          description:
            'I tuslanish: -ешь, -ет, -ем, -ете, -ут/-ют (читать — читаешь).',
        },
        {
          value: 'II спряжение',
          description:
            'II tuslanish: -ишь, -ит, -им, -ите, -ат/-ят (говорить — говоришь).',
        },
        {
          value: 'разноспрягаемый',
          description:
            "Aralash tuslanuvchi: хотеть, бежать, чтить (ba'zi darsliklarda есть, дать ham shu guruhda).",
        },
      ],
    },
    {
      title: 'Безличность',
      description:
        "Fe'lning shaxssiz qo'llanishi (МАС: безл., в безл. употр.).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['глагол'],
      properties: [
        {
          value: 'безличный',
          description: "Shaxssiz fe'l (безл.): светает, нездоровится.",
        },
        {
          value: 'в безличном употреблении',
          description:
            "Shaxsli fe'lning shaxssiz qo'llanishi (в безл. употр.): Дует из окна.",
        },
      ],
    },
    {
      title: 'Залог причастия',
      description: 'Sifatdoshning aniq yoki majhul ekani.',
      isMutuallyExclusive: true,
      partsOfSpeech: ['причастие'],
      properties: [
        {
          value: 'действительное',
          description:
            "Aniq (faol): belgini bajaruvchining o'zi — читающий, прочитавший.",
        },
        {
          value: 'страдательное',
          description:
            "Majhul: ish-harakat ta'sirini oluvchi belgisi — читаемый, прочитанный.",
        },
      ],
    },
    {
      title: 'Разряд наречия',
      description:
        "Ravishning ma'no turi (АГ-80 § 1649, 1652: belgilovchi va holat ravishlari).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['наречие'],
      properties: [
        {
          value: 'образа действия',
          description: 'Tarz: быстро, пешком, по-дружески.',
        },
        {
          value: 'меры и степени',
          description: 'Miqdor-daraja: очень, слишком, вдвое.',
        },
        { value: 'места', description: "O'rin: здесь, далеко, наверху." },
        { value: 'времени', description: 'Payt: вчера, теперь, долго.' },
        { value: 'причины', description: 'Sabab: сгоряча, поневоле.' },
        { value: 'цели', description: 'Maqsad: нарочно, назло.' },
      ],
    },
    {
      title: 'Разряд предлога',
      description:
        'Predlogning kelib chiqishi (АГ-80 § 1656: первообразные/непервообразные).',
      isMutuallyExclusive: true,
      partsOfSpeech: ['предлог'],
      properties: [
        {
          value: 'непроизводный',
          description: 'Tub (первообразный): в, на, за, к, от, из.',
        },
        {
          value: 'производный',
          description:
            'Yasama (непервообразный): ot, ravish yoki ravishdoshdan — вследствие, около, благодаря.',
        },
      ],
    },
    {
      title: 'Строение',
      description: "Predlog yoki bog'lovchining tuzilishi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['предлог', 'союз'],
      properties: [
        {
          value: 'простой',
          description: "Sodda (bir so'z): в, из-за, и, что.",
        },
        {
          value: 'составной',
          description:
            "Tarkibli (ikki-uch so'z): в течение, потому что, так как.",
        },
      ],
    },
    {
      title: 'Разряд союза',
      description: "Bog'lovchining sintaktik turi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['союз'],
      properties: [
        {
          value: 'сочинительный',
          description: "Teng bog'lovchi: и, а, но, или.",
        },
        {
          value: 'подчинительный',
          description:
            "Ergashtiruvchi bog'lovchi: что, чтобы, потому что, если.",
        },
      ],
    },
    {
      title: 'Разряд частицы',
      description:
        'Yuklamaning vazifasi (АГ-80 §§ 1689–1696). Ayrim yuklamalar bir nechta guruhga kiradi.',
      isMutuallyExclusive: false,
      partsOfSpeech: ['частица'],
      properties: [
        {
          value: 'формообразующая',
          description:
            'Shakl yasovchi: бы (shart mayli), пусть, давай (buyruq).',
        },
        { value: 'отрицательная', description: 'Inkor: не, ни.' },
        { value: 'вопросительная', description: "So'roq: ли, неужели, разве." },
        {
          value: 'характеризующая протекание действия',
          description:
            'Harakatning vaqtda kechishini bildiruvchi: было, бывало, чуть не.',
        },
        {
          value: 'модальная',
          description:
            "Modal: so'zlovchining munosabati, baho, ta'kid — даже, ведь, же, только, вот.",
        },
        { value: 'реплика', description: 'Javob replikasi: да, нет, точно.' },
      ],
    },
    {
      title: 'Разряд междометия',
      description: "Undovning ma'no turi (АГ-80 §§ 1700–1704).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['междометие'],
      properties: [
        {
          value: 'эмоциональное',
          description: 'His-hayajon: ах, ой, ура, фи.',
        },
        {
          value: 'побудительное',
          description:
            'Iroda/buyruq (волеизъявление): брысь, тпру, караул, ау.',
        },
        {
          value: 'этикетное',
          description: 'Odob formulasi: здравствуйте, спасибо, прощайте.',
        },
        {
          value: 'звукоподражание',
          description: 'Tovushga taqlid: бац, ха-ха, мяу, хлоп.',
        },
      ],
    },
    {
      title: 'Пометы',
      description:
        "Izohli lug'at belgilari (Ожегов–Шведова, МАС): uslub, davr, hudud va emotsional baho. Bir ma'noda bir nechta belgi bo'lishi mumkin (разг. устар.).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'книжное',
          description:
            '(книжн.) Kitobiy: yozma, ilmiy, publitsistik nutqqa xos.',
        },
        {
          value: 'высокое',
          description:
            "(высок.) Yuksak: nutqqa tantanavor, ko'tarinki ohang beradi.",
        },
        {
          value: 'официальное',
          description:
            '(офиц.) Rasmiy: rasmiy-idoraviy munosabatlar nutqiga xos.',
        },
        {
          value: 'традиционно-поэтическое',
          description: "(трад.-поэт.) An'anaviy she'riy so'z.",
        },
        {
          value: 'разговорное',
          description:
            "(разг.) So'zlashuv: kundalik og'zaki nutqqa xos, adabiy me'yor doirasida.",
        },
        {
          value: 'просторечное',
          description:
            "(прост.) Oddiy so'zlashuv: adabiy bo'lmagan shahar og'zaki nutqiga xos.",
        },
        {
          value: 'областное',
          description: "(обл.) Shevaga xos: mahalliy, dialektal so'z.",
        },
        {
          value: 'специальное',
          description: '(спец.) Maxsus: kasbiy, ilmiy yoki texnik sohaga xos.',
        },
        {
          value: 'устарелое',
          description:
            "(устар.) Eskirgan: faol qo'llanishdan chiqqan yoki chiqmoqda, lekin hali tushuniladi.",
        },
        {
          value: 'старое',
          description: "(стар.) Eski: qadimgi rus hayotiga oid (tarixiy so'z).",
        },
        { value: 'ироническое', description: '(ирон.) Kinoya.' },
        { value: 'шутливое', description: '(шутл.) Hazil.' },
        {
          value: 'неодобрительное',
          description: "(неодобр.) Norozilik, ma'qullamaslik.",
        },
        { value: 'пренебрежительное', description: '(пренебр.) Mensimaslik.' },
        { value: 'презрительное', description: '(презр.) Nafrat, xor qilish.' },
        { value: 'почтительное', description: '(почтит.) Hurmat bilan.' },
        { value: 'бранное', description: "(бран.) So'kish, haqorat." },
        { value: 'грубое', description: "(груб.) Qo'pol." },
        { value: 'переносное', description: "(перен.) Ko'chma ma'no." },
      ],
    },
    {
      title: 'Специальная область',
      description:
        "So'z yoki ma'no qaysi fan/soha atamasi ekani. Ro'yxatni admin panelda kengaytirish mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        { value: 'анатомия', description: 'Anatomiya.' },
        { value: 'астрономия', description: 'Astronomiya.' },
        { value: 'биология', description: 'Biologiya.' },
        { value: 'ботаника', description: 'Botanika.' },
        { value: 'военное дело', description: 'Harbiy ish.' },
        { value: 'география', description: 'Geografiya.' },
        { value: 'информатика', description: 'Informatika.' },
        { value: 'история', description: 'Tarix.' },
        { value: 'лингвистика', description: 'Tilshunoslik.' },
        { value: 'математика', description: 'Matematika.' },
        { value: 'медицина', description: 'Tibbiyot.' },
        { value: 'музыка', description: 'Musiqa.' },
        { value: 'право', description: 'Huquq.' },
        { value: 'религия', description: 'Din.' },
        { value: 'спорт', description: 'Sport.' },
        { value: 'техника', description: 'Texnika.' },
        { value: 'физика', description: 'Fizika.' },
        { value: 'химия', description: 'Kimyo.' },
        { value: 'экономика', description: 'Iqtisodiyot.' },
        { value: 'зоология', description: 'Zoologiya.' },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: "Moskva me'yori",
      description:
        "Rus adabiy tilining asosiy orfoepik me'yori (Moskva talaffuzi asosida shakllangan): urg'u va talaffuz Аванесов tahriridagi orfoepik lug'at va «Большой орфоэпический словарь» bo'yicha.",
    },
    {
      title: 'Ruxsat etilgan variant',
      description:
        "Orfoepik lug'atlarda «доп.» belgisi: me'yorga zid emas, lekin asosiy variantdan kamroq qo'llanadigan talaffuz yoki urg'u.",
    },
    {
      title: 'Eskirgan variant',
      description:
        "Orfoepik lug'atlarda «доп. устар.» belgisi: eskirib borayotgan, lekin hali ruxsat etilgan talaffuz, jumladan eski Moskva talaffuzi (булочная — [булошная]).",
    },
  ],
};

export default lang;
