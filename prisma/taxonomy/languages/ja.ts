/**
 * Yapon tili (ja) — taksonomiya seed.
 *
 * Tekshirilgan manbalar:
 *  - Universal Dependencies, UPOS: https://universaldependencies.org/u/pos/index.html
 *  - UD yapon tili (UniDic → UPOS moslashuvi; 名詞-普通名詞-サ変可能 /
 *    形状詞可能; 代名詞, 形状詞, 接頭辞, 接尾辞 alohida):
 *    https://universaldependencies.org/ja/index.html
 *    https://universaldependencies.org/docsv1/ja/overview/morphology.html
 *  - 品詞 (学校文法, 橋本進吉 tizimi — 10 品詞; 形容動詞 va 代名詞 bo'yicha
 *    bahslar): https://ja.wikipedia.org/wiki/品詞
 *  - 活用 (口語: 五段・上一段・下一段・カ変・サ変; 下二段 faqat 得る):
 *    https://ja.wikipedia.org/wiki/活用
 *  - 自動詞・他動詞: https://ja.wikipedia.org/wiki/自動詞
 *  - 語種 (和語・漢語・外来語・混種語; 国立国語研究所 tadqiqotlari):
 *    https://ja.wikipedia.org/wiki/語種
 *  - 文化審議会答申『敬語の指針』(2007) — 5 tur: 尊敬語・謙譲語Ⅰ・
 *    謙譲語Ⅱ(丁重語)・丁寧語・美化語 (asl PDF ochilmadi, ilmiy maqolalar orqali):
 *    https://tokyo-metro-u.repo.nii.ac.jp/record/8431/files/20028-006-003.pdf
 *    https://www.sn-hoki.co.jp/articles/95314
 *  - JLPT (N1–N5, «認定の目安»; jlpt.jp texnik xizmatda edi, rasmiy
 *    qo'llanma va universitet nusxasi orqali):
 *    https://www.jlpt.jp/reference/pdf/guidebook1.pdf
 *    https://www.fast.kumamoto-u.ac.jp/gsst/wp-content/uploads/2024/03/⑤【留学生外国籍向け】日本語能力試験　JLPT.pdf
 *  - NHK放送文化研究所編『NHK日本語発音アクセント新辞典』(NHK出版, 2016;
 *    pasayish «＼» belgisi bilan): https://www.jpf.go.jp/j/project/japanese/teach/tsushin/bookshelf/201610.html
 *    https://ci.nii.ac.jp/ncid/BB21277659
 *  - Romaji: 文化審議会答申「改定ローマ字のつづり方」(2025) va
 *    令和7年内閣告示第4号 — Hepburn asosida:
 *    https://www.mext.go.jp/b_menu/activity/detail/2025/20250820_2.html
 *    https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/pdf/94336801_01.pdf
 *
 * Bahsli / tanlangan yechimlar:
 *  - Asos — 学校文法 ning 10 品詞. Qo'shimcha ravishda lug'atlar va UniDic
 *    amaliyotiga ko'ra 代名詞 (学校文法da 名詞 ichida), 接頭辞 va 接尾辞
 *    (学校文法da 品詞 emas, «接頭語/接尾語») alohida berildi.
 *  - 形容動詞 alohida turkum (学校文法); 日本語教育 da «ナ形容詞», UniDic da
 *    «形状詞»; 益岡・田窪 (1992) uni 形容詞 ichiga kiritadi. Shuning uchun
 *    «形容詞の種類» kategoriyasi kerak emas.
 *  - 助詞の種類 — 口語 学校文法 ning 4 turi; 係助詞 (は、も) 文語/UniDic da
 *    alohida, bu yerda 副助詞 ichida.
 *  - JLPT 2010-yildan beri darajalar bo'yicha rasmiy so'z ro'yxatini e'lon
 *    qilmaydi — so'zga daraja belgilash taxminiy (eski 出題基準 va boshqa
 *    ro'yxatlar asosida).
 *  - Romanizatsiya: modifikatsiyalangan Hepburn, cho'ziq unli makron bilan (ō).
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  '名詞 (meishi)',
  '代名詞 (daimeishi)',
  '動詞 (dōshi)',
  '形容詞 (keiyōshi)',
  '形容動詞 (keiyōdōshi)',
  '副詞 (fukushi)',
  '連体詞 (rentaishi)',
  '接続詞 (setsuzokushi)',
  '感動詞 (kandōshi)',
  '助動詞 (jodōshi)',
  '助詞 (joshi)',
  '接頭辞 (settōji)',
  '接尾辞 (setsubiji)',
];

const lang: LanguageSeed = {
  shortCode: 'ja',
  title: 'Japanese',
  nativeTitle: '日本語',
  isRtl: false,
  partsOfSpeech: [
    {
      title: '名詞 (meishi)',
      shortTitle: '名',
      description:
        "Ot (体言): 山、学校、東京、三つ、こと. Mustaqil (自立語), tuslanmaydi; ega bo'la oladi. 学校文法da 普通名詞, 固有名詞, 数詞, 形式名詞 shu turkumga kiradi.",
    },
    {
      title: '代名詞 (daimeishi)',
      shortTitle: '代',
      description:
        "Olmosh: 私、あなた、彼、これ、それ、どこ、だれ. 学校文法da 名詞 ning bir turi; lug'atlar va UniDic da alohida turkum (UD: PRON).",
    },
    {
      title: '動詞 (dōshi)',
      shortTitle: '動',
      description:
        "Fe'l (用言): harakat, holat yoki mavjudlikni bildiradi, tuslanadi. Lug'at shakli (終止形) -u tovushi bilan tugaydi: 書く、食べる、ある、する、来る. Tuslanish turi va o'timliligi alohida xususiyatlarda.",
    },
    {
      title: '形容詞 (keiyōshi)',
      shortTitle: '形',
      description:
        "Sifat (用言), lug'at shakli «-い» bilan tugaydi: 高い、美しい、新しい. 日本語教育da «イ形容詞». O'zi tuslanadi: 高くない、高かった.",
    },
    {
      title: '形容動詞 (keiyōdōshi)',
      shortTitle: '形動',
      description:
        "Sifatdosh-ot (用言), lug'at shakli «-だ», otdan oldin «-な»: 静かだ / 静かな、きれいだ、便利だ. 日本語教育da «ナ形容詞», UniDic da «形状詞». Ba'zi grammatikachilar (益岡・田窪) uni 形容詞 ichida ko'radi.",
    },
    {
      title: '副詞 (fukushi)',
      shortTitle: '副',
      description:
        "Ravish: asosan fe'l, sifat va boshqa ravishni aniqlaydi, tuslanmaydi: ゆっくり、とても、たぶん、もう、きらきら. 学校文法da holat (状態), daraja (程度) va modal (陳述) ravishlarga bo'linadi.",
    },
    {
      title: '連体詞 (rentaishi)',
      shortTitle: '連体',
      description:
        "Faqat otdan oldin keladigan, tuslanmaydigan aniqlovchi so'z: この、その、あの、どの、あらゆる、大きな、いわゆる.",
    },
    {
      title: '接続詞 (setsuzokushi)',
      shortTitle: '接',
      description:
        "Bog'lovchi (gap yoki so'zlarni bog'laydi, mustaqil so'z): そして、しかし、だから、または、それから.",
    },
    {
      title: '感動詞 (kandōshi)',
      shortTitle: '感',
      description:
        "Undov, javob va murojaat so'zlari: ああ、まあ、はい、いいえ、もしもし.",
    },
    {
      title: '助動詞 (jodōshi)',
      shortTitle: '助動',
      description:
        "Yordamchi fe'l (付属語, tuslanadi): fe'l va boshqa so'zlarga qo'shilib ma'no qo'shadi — れる・られる, せる・させる, ない, た, ます, です, だ, たい, らしい, ようだ. UD: AUX.",
    },
    {
      title: '助詞 (joshi)',
      shortTitle: '助',
      description:
        "Yuklama-ko'makchi (付属語, tuslanmaydi): so'zlar munosabatini yoki ma'no ottenkasini bildiradi — が、を、に、へ、で、は、も、から、ね、よ. Turi «助詞の種類» kategoriyasida.",
    },
    {
      title: '接頭辞 (settōji)',
      shortTitle: '接頭',
      description:
        "Old qo'shimcha (prefiks): お〜、ご〜、不〜、未〜、真〜 (お茶、不便、真夜中). 学校文法da «接頭語» deyiladi va mustaqil 品詞 emas; lug'atlar va UniDic da alohida yozuv.",
    },
    {
      title: '接尾辞 (setsubiji)',
      shortTitle: '接尾',
      description:
        "Ort qo'shimcha (suffiks): 〜さん、〜たち、〜的、〜性、〜らしい; hisob so'zlar (助数詞) ham: 〜枚、〜本、〜人. 学校文法da «接尾語»; lug'atlar va UniDic da alohida yozuv.",
    },
  ],
  propertyCategories: [
    {
      title: '動詞の活用の種類 (dōshi no katsuyō no shurui)',
      description:
        "Fe'lning tuslanish turi (学校文法, hozirgi til — 口語). Qavsda 日本語教育dagi guruh (I/II/III) ham ko'rsatilgan.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['動詞 (dōshi)'],
      properties: [
        {
          value: '五段活用 (godan katsuyō)',
          description:
            "Besh qatorli tuslanish (I guruh, «u-fe'llar»): 書く、読む、話す、待つ、帰る. Istisno: 行く → 行って.",
        },
        {
          value: '上一段活用 (kami-ichidan katsuyō)',
          description:
            'Yuqori bir qatorli (II guruh, «-iru»): 見る、起きる、いる、着る.',
        },
        {
          value: '下一段活用 (shimo-ichidan katsuyō)',
          description:
            "Quyi bir qatorli (II guruh, «-eru»): 食べる、寝る、出る、教える. Eslatma: 得る ning «うる» shakli eski 下二段 qoldig'i.",
        },
        {
          value: 'カ行変格活用 (ka-gyō henkaku katsuyō)',
          description:
            "«Ka» qatori noto'g'ri tuslanishi (カ変, III guruh): faqat 来る (くる) va u bilan qo'shma fe'llar (持って来る).",
        },
        {
          value: 'サ行変格活用 (sa-gyō henkaku katsuyō)',
          description:
            "«Sa» qatori noto'g'ri tuslanishi (サ変, III guruh): する va «ot + する» fe'llari (勉強する、運動する).",
        },
      ],
    },
    {
      title: '自動詞・他動詞 (jidōshi / tadōshi)',
      description:
        "Fe'lning o'timliligi. Yaponchada ko'p fe'llar juft bo'ladi: 開く (あく) / 開ける, 落ちる / 落とす. Eslatma: 道を歩く kabi harakat joyini bildiruvchi «を» bilan keladigan fe'llar 自動詞 hisoblanadi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['動詞 (dōshi)'],
      properties: [
        {
          value: '自動詞 (jidōshi)',
          description:
            "O'timsiz fe'l: vositasiz to'ldiruvchi (を) olmaydi: ドアが開く、雨が降る、落ちる.",
        },
        {
          value: '他動詞 (tadōshi)',
          description:
            "O'timli fe'l: «を» bilan to'ldiruvchi oladi: ドアを開ける、本を読む、落とす.",
        },
        {
          value: '自他両用 (jita ryōyō)',
          description:
            "Bir xil shaklda ham o'timsiz, ham o'timli: 開く (ひらく) — 戸が開く / 戸を開く; 閉じる、増す.",
        },
      ],
    },
    {
      title: '助詞の種類 (joshi no shurui)',
      description:
        "Yuklama turi (口語 学校文法 bo'yicha 4 tur). 係助詞 (は、も、こそ) bu yerda 副助詞 ichida; 文語 grammatikasi va UniDic da alohida. Bir xil shakl turli ma'noda turli turga kirishi mumkin (と, から, の).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['助詞 (joshi)'],
      properties: [
        {
          value: '格助詞 (kaku-joshi)',
          description:
            "Kelishik yuklamasi (asosan otdan keyin, so'zning gapdagi vazifasini bildiradi): が、の、を、に、へ、と、から、より、で、や.",
        },
        {
          value: '接続助詞 (setsuzoku-joshi)',
          description:
            "Bog'lovchi yuklama (gap qismlarini bog'laydi): ば、と、ても、けれど、が、ので、から、ながら、て.",
        },
        {
          value: '副助詞 (fuku-joshi)',
          description:
            "Ma'no qo'shuvchi yuklama: は、も、こそ、さえ、でも、しか、まで、ばかり、だけ、ほど、くらい、など.",
        },
        {
          value: '終助詞 (shū-joshi)',
          description:
            "Gap oxiridagi modal yuklama (so'roq, his, ta'kid): か、な、よ、ね、ぞ、わ、の.",
        },
      ],
    },
    {
      title: '名詞の用法 (meishi no yōhō)',
      description:
        "Otning qo'shimcha grammatik imkoniyatlari (UniDic: 名詞-普通名詞-サ変可能 / 形状詞可能 / 副詞可能). Bir ot bir nechta imkoniyatga ega bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['名詞 (meishi)'],
      properties: [
        {
          value: 'サ変可能 (sahen kanō)',
          description:
            "«する» qo'shilib fe'l bo'ladi (サ変名詞): 勉強 → 勉強する、運動 → 運動する、電話 → 電話する.",
        },
        {
          value: '形状詞可能 (keijōshi kanō)',
          description:
            '«な / だ» bilan sifat vazifasida ham keladi: 健康 → 健康な、自由 → 自由な.',
        },
        {
          value: '副詞可能 (fukushi kanō)',
          description:
            'Yuklamasiz ravish (hol) vazifasida keladi: 今日、明日、毎日、全部.',
        },
      ],
    },
    {
      title: '敬語 (keigo)',
      description:
        "Hurmat shakllari — 文化審議会答申『敬語の指針』(2007) dagi 5 tur. An'anaviy 3 bo'linish: 尊敬語・謙譲語 (= Ⅰ + Ⅱ)・丁寧語 (= 丁寧語 + 美化語). Ba'zi shakllar ikki turga birdan kiradi (ご案内いたします — Ⅰ + Ⅱ).",
      isMutuallyExclusive: false,
      partsOfSpeech: [
        '名詞 (meishi)',
        '代名詞 (daimeishi)',
        '動詞 (dōshi)',
        '助動詞 (jodōshi)',
        '接頭辞 (settōji)',
        '接尾辞 (setsubiji)',
      ],
      properties: [
        {
          value: '尊敬語 (sonkeigo)',
          description:
            "Hurmat shakli: suhbatdosh yoki uchinchi shaxsning harakati, narsasini ulug'laydi: いらっしゃる、おっしゃる、召し上がる、お〜になる、御社.",
        },
        {
          value: '謙譲語Ⅰ (kenjōgo I)',
          description:
            "Kamtarlik shakli I: o'z harakati yo'naltirilgan shaxsni ulug'laydi: 伺う、申し上げる、差し上げる、お〜する.",
        },
        {
          value: '謙譲語Ⅱ・丁重語 (kenjōgo II / teichōgo)',
          description:
            "Kamtarlik shakli II (丁重語): tinglovchiga nisbatan o'z harakatini odobli-kamtarona aytadi: 参る、申す、いたす、おる.",
        },
        {
          value: '丁寧語 (teineigo)',
          description:
            'Muloyim uslub: tinglovchiga nisbatan odob: です、ます、ございます.',
        },
        {
          value: '美化語 (bikago)',
          description:
            'Nafislashtirish: narsani chiroyli, madaniyatli ifodalash: お茶、お酒、ご飯.',
        },
      ],
    },
    {
      title: '語種 (goshu)',
      description:
        "So'zning kelib chiqishi bo'yicha turi (国立国語研究所 tadqiqotlarida qo'llanadigan an'anaviy 4 tur).",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: '和語 (wago)',
          description:
            "Asl yapon so'zi (kun-o'qilish): やま (山)、かわ (川)、さくら、食べる.",
        },
        {
          value: '漢語 (kango)',
          description:
            "Xitoycha (on-o'qilishdagi) so'z, jumladan Yaponiyada yasalganlari: 山脈、経済、哲学、勉強.",
        },
        {
          value: '外来語 (gairaigo)',
          description:
            "Xitoy tilidan boshqa (asosan G'arb) tillardan o'zlashma, odatda katakana bilan: ペン、コーヒー、エネルギー; 和製英語 ham shu yerda.",
        },
        {
          value: '混種語 (konshugo)',
          description:
            "Turli turdagi qismlardan qo'shma so'z: 歯ブラシ (和+外)、運動靴 (漢+和)、プロ野球 (外+漢).",
        },
      ],
    },
    {
      title: 'JLPT レベル (JLPT reberu)',
      description:
        "Yapon tili bilish imtihoni (日本語能力試験) darajasi: N5 — eng oson, N1 — eng qiyin. Diqqat: 2010-yildan beri rasmiy daraja bo'yicha so'z ro'yxati e'lon qilinmagan, shuning uchun so'zga daraja belgilash taxminiy.",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'N5',
          description:
            "Asosiy yapon tilini ma'lum darajada tushunadi (基本的な日本語をある程度理解することができる).",
        },
        {
          value: 'N4',
          description:
            'Asosiy yapon tilini tushunadi (基本的な日本語を理解することができる).',
        },
        {
          value: 'N3',
          description:
            "Kundalik vaziyatlardagi yapon tilini ma'lum darajada tushunadi (日常的な場面で使われる日本語をある程度理解することができる).",
        },
        {
          value: 'N2',
          description:
            "Kundalik vaziyatlardan tashqari, kengroq doiradagi yapon tilini ham ma'lum darajada tushunadi.",
        },
        {
          value: 'N1',
          description:
            "Keng doiradagi vaziyatlarda qo'llanadigan yapon tilini tushunadi (幅広い場面で使われる日本語を理解することができる).",
        },
      ],
    },
  ],
  pronunciationCategories: [
    {
      title: '共通語・東京式アクセント (NHK)',
      description:
        "Standart yapon tili (共通語) — Tokio talaffuzi va ohang urg'usi (pitch accent) asosida. Me'yoriy manba: NHK放送文化研究所『NHK日本語発音アクセント新辞典』(2016), ohang pasayishi «＼» bilan belgilanadi (masalan, はし＼ «ko'prik», は＼し «tayoqcha»).",
    },
    {
      title: '読み仮名 (yomigana, kana)',
      description:
        "So'zning kana bilan yozilgan o'qilishi (furigana): kanji so'z uchun hiragana (日本 → にほん), 外来語 uchun katakana. Bir kanji so'zning bir nechta o'qilishi bo'lishi mumkin (今日 → きょう / こんにち).",
    },
    {
      title: 'Hepburn romaji (ヘボン式ローマ字)',
      description:
        "Lotin yozuvida o'qilish — modifikatsiyalangan Hepburn: し shi, ち chi, つ tsu, ふ fu, じ ji, ん har doim n (shinbun); cho'ziq unli makron bilan (とうきょう → Tōkyō). 2025-yilgi 令和7年内閣告示第4号「ローマ字のつづり方」 ham Hepburn asosida (cho'ziq unli makron yoki ikki harf bilan).",
    },
    {
      title: '関西・京阪式アクセント (Kansai)',
      description:
        "Kansay (Osaka, Kioto) mintaqaviy talaffuzi — 京阪式 ohang urg'usi Tokio me'yoridan farq qiladi (masalan, はし «ko'prik» va «tayoqcha» urg'ulari teskari). Faqat mintaqaviy ma'lumot sifatida.",
    },
  ],
};

export default lang;
