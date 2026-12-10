/**
 * Xitoy tili (zh; Mandarin / 普通话, soddalashtirilgan iyerogliflar) —
 * taksonomiya seed.
 *
 * Tekshirilgan manbalar:
 *  - Universal Dependencies, UPOS: https://universaldependencies.org/u/pos/index.html
 *  - Universal Dependencies, xitoy tili (hisob so'zlar NOUN + NounType=Clf;
 *    PART: 的/得/地/所…; AUX: modal fe'llar, 是, 了/着/过):
 *    https://universaldependencies.org/zh/index.html
 *  - 《现代汉语词典》(第7版, 商务印书馆, 2016) — 5-nashrdan beri har bir so'zga
 *    12 ta so'z turkumi belgisi (名、动、形、数、量、代、副、介、连、助、叹、
 *    拟声) va 〈书〉〈口〉〈方〉 kabi uslub belgilari qo'yiladi. Bosma nashr
 *    an'anasi; kirish qismi (凡例) onlayn ochiq emas, quyidagi ilmiy maqolalar
 *    orqali tekshirildi:
 *    https://www.cuhk.edu.hk/ics/clrc/scl_19/wen_chang_yan.pdf (〈方〉/〈书〉)
 *    https://xbbjb.ucass.edu.cn/__local/E/02/B5/DBA31452CEA09CADC2AB352E1F8_437211D1_F37F1.pdf
 *  - 黄伯荣、廖序东《现代汉语》 va «暂拟汉语教学语法系统» (1956) /
 *    «中学教学语法系统提要» (1984) — 实词/虚词 bo'linishi (an'anaviy darslik).
 *  - HSK 3.0 / 《国际中文教育中文水平等级标准》(GF 0025—2021): «三等九级»
 *    (初等 1–3, 中等 4–6, 高等 7–9):
 *    https://www.chinesetest.cn/HSK
 *    https://english.beijing.gov.cn/studyinginbeijing/news/202512/t20251222_4355931.html
 *    https://www.tuttocina.it/HSK/NuovoHSK-lineamenti.pdf
 *  - Hanyu Pinyin: GB/T 16159-2012 «汉语拼音正词法基本规则»
 *    https://www.chinesestandard.net/PDF/English.aspx/GBT16159-2012
 *    ISO 7098:2015 https://www.iso.org/standard/61420.html
 *    https://en.wikipedia.org/wiki/Pinyin
 *
 * Bahsli / tanlangan yechimlar:
 *  - nativeTitle «中文» tanlandi (GF 0025—2021 va 国际中文教育 atamasi, UI
 *    tanlagichlarda keng tarqalgan); tilshunoslik atamasi «汉语» (现代汉语,
 *    汉语水平考试) — izohda.
 *  - So'z turkumlari 《现代汉语词典》 dagi 12 ta asosiy turkum bo'yicha.
 *    黄廖《现代汉语》 区别词 (属性词) va 语气词 ni alohida ajratadi; 现汉 esa
 *    属性词 ni 〈形〉, 语气词 ni 〈助〉, 方位词 ni 〈名〉, 助动词/趋向动词 ni
 *    〈动〉 ichida beradi — shu yo'l tutildi.
 *  - «成语» so'z turkumi EMAS (现汉 成语/熟语 ga turkum belgisi qo'ymaydi);
 *    lug'at yozuvlari uchun amaliy belgi sifatida qo'shildi.
 *  - HSK darajalari HSK 3.0 (1–6 va 7–9 bitta umumiy «高等» bosqich, chunki
 *    standartda 7–9 uchun ko'rsatkichlar alohida bo'linmagan). HSK 2.0 (1–6)
 *    darajalari bilan bir xil emas.
 *  - Ohanglar (声调) xususiyat emas — talaffuz (pinyin) ichida.
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  '名词 (míngcí)',
  '动词 (dòngcí)',
  '形容词 (xíngróngcí)',
  '数词 (shùcí)',
  '量词 (liàngcí)',
  '代词 (dàicí)',
  '副词 (fùcí)',
  '介词 (jiècí)',
  '连词 (liáncí)',
  '助词 (zhùcí)',
  '叹词 (tàncí)',
  '拟声词 (nǐshēngcí)',
  '成语 (chéngyǔ)',
];

const lang: LanguageSeed = {
  shortCode: 'zh',
  title: 'Chinese',
  nativeTitle: '中文',
  isRtl: false,
  partsOfSpeech: [
    {
      title: '名词 (míngcí)',
      shortTitle: '名',
      description:
        "Ot: 书、学生、北京、时间. 《现代汉语词典》da 方位词 (o'rin-joy so'zlari: 上、下、里、外、前、后) ham 〈名〉 belgisi bilan beriladi. Xitoy tilida ot son bo'yicha o'zgarmaydi; son bilan hisob so'z (量词) orqali birikadi.",
    },
    {
      title: '动词 (dòngcí)',
      shortTitle: '动',
      description:
        "Fe'l: 吃、看、学习、喜欢. 现汉 da yordamchi (modal) fe'llar — 助动词 (能、会、可以、应该、要) va yo'nalish fe'llari — 趋向动词 (来、去、上、下、进、出) ham 〈动〉 bilan belgilanadi. UD da modal fe'llar va 是 — AUX.",
    },
    {
      title: '形容词 (xíngróngcí)',
      shortTitle: '形',
      description:
        "Sifat: 大、好、漂亮、高兴. 现汉 da 属性词 (区别词: 男、女、大型、高等 — faqat aniqlovchi bo'ladigan, 很 bilan kelmaydigan so'zlar) ham 〈形〉 ostida «属性词» izohi bilan beriladi; 黄廖《现代汉语》 ularni alohida 区别词 turkumiga ajratadi.",
    },
    {
      title: '数词 (shùcí)',
      shortTitle: '数',
      description:
        "Son: 一、二、两、十、百、千、万、亿、半. Tartib sonlar 第 old qo'shimchasi bilan yasaladi (第一). Ot bilan odatda hisob so'z orqali birikadi: 三本书.",
    },
    {
      title: '量词 (liàngcí)',
      shortTitle: '量',
      description:
        "Hisob so'z (klassifikator): ot uchun — 名量词 (个、本、张、条), harakat soni uchun — 动量词 (次、遍、趟、下). Son yoki ko'rsatish olmoshi bilan ot orasida keladi: 一本书、这个人. UD: NOUN (NounType=Clf).",
    },
    {
      title: '代词 (dàicí)',
      shortTitle: '代',
      description:
        "Olmosh: kishilik (人称代词: 我、你、他、她、我们), ko'rsatish (指示代词: 这、那、这里、那么), so'roq (疑问代词: 谁、什么、哪、怎么、多少).",
    },
    {
      title: '副词 (fùcí)',
      shortTitle: '副',
      description:
        "Ravish: 很、都、也、就、才、已经、常常; inkor 不、没 (有) ham shu turkumda. Fe'l yoki sifatdan oldin keladi.",
    },
    {
      title: '介词 (jiècí)',
      shortTitle: '介',
      description:
        "Predlog (old ko'makchi): 在、从、对、向、把、被、给、跟、比. Ot yoki olmosh bilan birikma hosil qilib, fe'lga bog'lanadi: 在学校学习.",
    },
    {
      title: '连词 (liáncí)',
      shortTitle: '连',
      description:
        "Bog'lovchi: 和、而且、但是、或者、因为、所以、如果、虽然. Ba'zi so'zlar ham 介词, ham 连词 bo'ladi (跟、和、同).",
    },
    {
      title: '助词 (zhùcí)',
      shortTitle: '助',
      description:
        "Yordamchi so'z (yuklama): bog'lovchi — 结构助词 (的、地、得), aspekt — 动态助词 (了、着、过), modal — 语气助词 (吗、呢、吧、啊). 黄廖 modal yuklamalarni alohida 语气词 turkumiga ajratadi; 现汉 ularni 〈助〉 ichida beradi. UD: PART / AUX.",
    },
    {
      title: '叹词 (tàncí)',
      shortTitle: '叹',
      description: 'Undov: 啊、哎、哦、喂、哎呀、嗯.',
    },
    {
      title: '拟声词 (nǐshēngcí)',
      shortTitle: '拟声',
      description:
        "Tovushga taqlid so'z (onomatopeya): 哗啦、砰、汪汪、叮当、轰隆.",
    },
    {
      title: '成语 (chéngyǔ)',
      shortTitle: '成语',
      description:
        "Chengyu — turg'un, odatda to'rt bo'g'inli ibora: 一心一意、自言自语、半途而废、画蛇添足. Grammatik so'z turkumi emas (现汉 成语 ga turkum belgisi qo'ymaydi); lug'at yozuvlari uchun amaliy belgi.",
    },
  ],
  propertyCategories: [
    {
      title: '量词搭配 (liàngcí dāpèi)',
      description:
        "Otning qaysi hisob so'z bilan ishlatilishi. Bir ot bir nechta hisob so'z bilan kelishi mumkin (一个老师 / 一位老师; 一条鱼 / 一尾鱼), shuning uchun bir nechta qiymat tanlanadi. Eng ko'p ishlatiladigan 名量词 lar.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['名词 (míngcí)'],
      properties: [
        {
          value: '个 (gè)',
          description:
            "Eng umumiy hisob so'z: odamlar va ko'p narsalar uchun — 一个人、一个苹果、一个问题. So'zlashuvda boshqa hisob so'zlar o'rnida ham ishlatiladi.",
        },
        {
          value: '位 (wèi)',
          description: 'Odamlar uchun hurmat bilan: 一位老师、三位客人.',
        },
        {
          value: '口 (kǒu)',
          description: "Oila a'zolari soni; quduq: 我家有四口人、一口井.",
        },
        {
          value: '本 (běn)',
          description: 'Kitob va daftarlar: 一本书、两本词典.',
        },
        {
          value: '只 (zhī)',
          description:
            "Ko'p hayvonlar (ayniqsa qushlar) va juft a'zolarning biri: 一只猫、一只鸟、一只手.",
        },
        {
          value: '条 (tiáo)',
          description:
            'Uzun, ingichka yoki egiluvchan narsalar; xabar, qoida: 一条鱼、一条路、一条裤子、一条新闻.',
        },
        {
          value: '张 (zhāng)',
          description:
            'Yassi yuzali narsalar: 一张纸、一张桌子、一张床、一张照片.',
        },
        {
          value: '件 (jiàn)',
          description:
            'Kiyim (ustki), buyum, ish yoki voqea: 一件衣服、一件礼物、一件事.',
        },
        {
          value: '辆 (liàng)',
          description: "G'ildirakli transport: 一辆车、一辆自行车.",
        },
        {
          value: '台 (tái)',
          description: 'Mashina va uskunalar: 一台电脑、一台电视.',
        },
        {
          value: '部 (bù)',
          description:
            'Film, katta asar, telefon: 一部电影、一部小说、一部手机.',
        },
        {
          value: '架 (jià)',
          description: 'Samolyot, ramali uskunalar: 一架飞机、一架钢琴.',
        },
        {
          value: '艘 (sōu)',
          description: 'Kemalar: 一艘船.',
        },
        {
          value: '把 (bǎ)',
          description:
            "Dastali yoki qo'l bilan ushlanadigan narsalar: 一把伞、一把刀、一把椅子、一把钥匙.",
        },
        {
          value: '支 (zhī)',
          description:
            "Tayoqsimon narsalar; qo'shiq, guruh (jamoa): 一支笔、一支歌、一支队伍.",
        },
        {
          value: '根 (gēn)',
          description: 'Ingichka uzun narsalar: 一根绳子、一根香蕉、一根头发.',
        },
        {
          value: '块 (kuài)',
          description:
            "Bo'lak yoki parcha; soat; so'zlashuvda pul birligi (yuan): 一块蛋糕、一块手表、十块钱.",
        },
        {
          value: '片 (piàn)',
          description:
            "Yupqa bo'lak; keng maydon: 一片面包、一片树叶、一片森林.",
        },
        {
          value: '颗 (kē)',
          description: 'Mayda yumaloq narsalar: 一颗星星、一颗牙、一颗心.',
        },
        {
          value: '棵 (kē)',
          description: "Daraxt va o'simliklar: 一棵树、一棵白菜.",
        },
        {
          value: '朵 (duǒ)',
          description: 'Gullar, bulutlar: 一朵花、一朵云.',
        },
        {
          value: '头 (tóu)',
          description: 'Yirik hayvonlar: 一头牛、一头猪、一头大象.',
        },
        {
          value: '匹 (pǐ)',
          description: 'Otlar: 一匹马.',
        },
        {
          value: '座 (zuò)',
          description:
            "Katta, qo'zg'almas inshoot va tabiiy ob'ektlar: 一座山、一座桥、一座楼.",
        },
        {
          value: '所 (suǒ)',
          description: 'Muassasalar, binolar: 一所学校、一所医院.',
        },
        {
          value: '家 (jiā)',
          description: "Oila, korxona, do'kon: 一家公司、一家饭馆、一家人.",
        },
        {
          value: '间 (jiān)',
          description: 'Xonalar: 一间屋子、一间教室.',
        },
        {
          value: '层 (céng)',
          description: 'Qavat, qatlam: 三层楼、一层纸.',
        },
        {
          value: '套 (tào)',
          description:
            "To'plam, komplekt; kvartira: 一套衣服、一套书、一套房子.",
        },
        {
          value: '双 (shuāng)',
          description: 'Juft narsalar: 一双鞋、一双筷子、一双手.',
        },
        {
          value: '对 (duì)',
          description: 'Juftlik (ikki kishi/narsa): 一对夫妻、一对耳环.',
        },
        {
          value: '份 (fèn)',
          description:
            "Porsiya, nusxa, ish o'rni: 一份报纸、一份工作、一份礼物.",
        },
        {
          value: '封 (fēng)',
          description: 'Xatlar: 一封信、一封邮件.',
        },
        {
          value: '篇 (piān)',
          description: 'Maqola, insho, matn: 一篇文章、一篇作文.',
        },
        {
          value: '首 (shǒu)',
          description: "She'r va qo'shiqlar: 一首歌、一首诗.",
        },
        {
          value: '门 (mén)',
          description: 'Fan, kurs, til: 一门课、两门外语.',
        },
        {
          value: '道 (dào)',
          description:
            'Savol (masala), taom, chiziq, eshik: 一道题、一道菜、一道光.',
        },
        {
          value: '顶 (dǐng)',
          description: 'Bosh kiyimi, chodir: 一顶帽子、一顶帐篷.',
        },
        {
          value: '面 (miàn)',
          description: 'Yassi narsalar: 一面镜子、一面旗子.',
        },
        {
          value: '种 (zhǒng)',
          description: 'Tur, xil: 一种水果、这种方法.',
        },
        {
          value: '群 (qún)',
          description: "To'da, guruh: 一群人、一群羊.",
        },
        {
          value: '些 (xiē)',
          description: 'Noaniq miqdor (bir nechta): 一些人、这些书.',
        },
        {
          value: '杯 (bēi)',
          description: "Stakan/piyola (idish o'lchovi): 一杯水、一杯茶.",
        },
        {
          value: '瓶 (píng)',
          description: "Shisha (idish o'lchovi): 一瓶水、一瓶啤酒.",
        },
        {
          value: '碗 (wǎn)',
          description: "Kosa (idish o'lchovi): 一碗饭、一碗汤.",
        },
      ],
    },
    {
      title: 'HSK 等级 (HSK děngjí)',
      description:
        "HSK 3.0 darajasi — 《国际中文教育中文水平等级标准》(GF 0025—2021) asosida «三等九级»: 初等 (1–3), 中等 (4–6), 高等 (7–9). HSK 7–9 bitta imtihon va bitta umumiy so'z ro'yxati. Eski HSK 2.0 (1–6) darajalari bilan bir xil emas.",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'HSK 1 — 初等 (chūděng)',
          description: "1-daraja, boshlang'ich bosqich (初等).",
        },
        {
          value: 'HSK 2 — 初等 (chūděng)',
          description: "2-daraja, boshlang'ich bosqich (初等).",
        },
        {
          value: 'HSK 3 — 初等 (chūděng)',
          description: "3-daraja, boshlang'ich bosqich (初等).",
        },
        {
          value: 'HSK 4 — 中等 (zhōngděng)',
          description: "4-daraja, o'rta bosqich (中等).",
        },
        {
          value: 'HSK 5 — 中等 (zhōngděng)',
          description: "5-daraja, o'rta bosqich (中等).",
        },
        {
          value: 'HSK 6 — 中等 (zhōngděng)',
          description: "6-daraja, o'rta bosqich (中等).",
        },
        {
          value: 'HSK 7–9 — 高等 (gāoděng)',
          description:
            "7–9-darajalar, yuqori bosqich (高等): bitta imtihon, so'z ro'yxati darajalarga bo'linmagan.",
        },
      ],
    },
    {
      title: '语体 (yǔtǐ)',
      description:
        "Uslub (registr) belgisi, 《现代汉语词典》dagi 〈书〉 va 〈口〉 belgilariga mos. Belgisiz so'z — umumiy (neytral) uslubda.",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: '书面语 (shūmiànyǔ)',
          description:
            "Kitobiy/yozma uslub, ko'pincha klassik (文言) unsurli (现汉 da 〈书〉 belgisi), masalan: 亦、诞辰、莅临.",
        },
        {
          value: '口语 (kǒuyǔ)',
          description:
            "So'zlashuv uslubi (现汉 da 〈口〉 belgisi), masalan: 溜达、哥们儿.",
        },
      ],
    },
    {
      title: '离合词 (líhécí)',
      description:
        "Ajraladigan so'z: ikki bo'g'inli (odatda fe'l + to'ldiruvchi) so'z bo'lib, orasiga boshqa unsur kirishi mumkin: 见面 → 见了一面, 睡觉 → 睡了一个好觉, 帮忙 → 帮个忙. 现汉 da pinyinida «//» bilan ko'rsatiladi (jiàn//miàn).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['动词 (dòngcí)', '形容词 (xíngróngcí)'],
      properties: [
        {
          value: '离合词 (líhécí)',
          description:
            "So'z ajraladigan (离合) turga kiradi. Diqqat: bunday fe'l odatda qo'shimcha to'ldiruvchi olmaydi (*见面他 emas, 跟他见面).",
        },
      ],
    },
    {
      title: '及物性 (jíwùxìng)',
      description:
        "Fe'lning o'timliligi: vositasiz to'ldiruvchi oladimi. Ba'zi fe'llar ikkala usulda ishlatiladi, shuning uchun bir nechta qiymat tanlash mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['动词 (dòngcí)'],
      properties: [
        {
          value: '及物动词 (jíwù dòngcí)',
          description:
            "O'timli: vositasiz to'ldiruvchi oladi: 吃饭、看书、喜欢音乐.",
        },
        {
          value: '不及物动词 (bùjíwù dòngcí)',
          description:
            "O'timsiz: vositasiz to'ldiruvchi olmaydi: 休息、出发、咳嗽.",
        },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: 'Pinyin — 普通话 (Pǔtōnghuà)',
      description:
        "Standart xitoy tili (Putonghua, Pekin talaffuzi asosida) — Hanyu Pinyin (汉语拼音方案, 1958) bilan, ohanglar diakritik belgilar bilan (mā, má, mǎ, mà, ma). Yozish qoidalari: GB/T 16159-2012; xalqaro: ISO 7098:2015. Me'yoriy o'qilish uchun 《现代汉语词典》.",
    },
    {
      title: 'Zhuyin — 國語 (Guóyǔ, Tayvan)',
      description:
        "Tayvan standarti (國語): 注音符號 (ㄅㄆㄇㄈ) bilan. Ba'zi so'zlar o'qilishi materikdan farq qiladi, masalan: 垃圾 lèsè (Tayvan) — lājī (materik), 星期 xīngqí — xīngqī. Manba: 教育部《重編國語辭典修訂本》.",
    },
  ],
};

export default lang;
