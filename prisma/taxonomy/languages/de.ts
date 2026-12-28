/**
 * Nemis tili (de) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Duden online, «Wortart» yordam sahifasi (Duden onlayn lug'atidagi so'z
 *    turkumi belgilari: Substantiv m/f/n, starkes/schwaches/unregelmäßiges Verb,
 *    Pluralwort, Präposition …): https://www.duden.de/hilfe/wortart
 *  - Duden online, «Gebrauch» yordam sahifasi (stilistik, sprechintention,
 *    hududiy va zamoniy belgilar ta'riflari): https://www.duden.de/hilfe/gebrauch
 *  - Duden online, «Grammatik» yordam sahifasi (Genitiv/Plural, «Perfektbildung
 *    mit hat/ist», «Präposition mit Dativ»): https://www.duden.de/hilfe/grammatik
 *  - Duden, «Sprachwissen für Lernende»: Wortarten ro'yxati va jadvali (11 tur;
 *    Konjunktion nebenordnend/unterordnend; Numerale: Kardinal-, Ordinal-,
 *    Bruchzahl, Multiplikativum; Adverb: lokal/temporal/kausal/modal):
 *    https://www.duden.de/sprachwissen/fuer-lernende
 *    https://www.duden.de/sprachwissen/fuer-lernende/wortarten-tabelle
 *  - Duden, Die deutsche Rechtschreibung (namuna PDF), «Abkürzungen im
 *    Wörterverzeichnis» (Präp., Konj., geh., ugs., landsch., österr., schweiz.):
 *    https://shop.duden.de/media/47/2c/54/1687429858/Leseprobe_9783411913435_Duden_Die_deutsche_Rechtschreibung.pdf
 *  - Duden Band 6, Das Aussprachewörterbuch, 8. Aufl. (namuna PDF; «Variation in
 *    der Standardaussprache»: Deutschland, Österreich, Schweiz):
 *    https://shop.duden.de/media/ac/d1/fd/1702430119/Leseprobe_9783411040681_Duden_–_Das_Aussprachewörterbuch.pdf
 *  - Universal Dependencies: UPOS https://universaldependencies.org/u/pos/ va
 *    German (AUX = sein/haben/werden + modal fe'llar; Gender, Number, Case,
 *    Degree): https://universaldependencies.org/de/index.html
 *  - Ko'plik shakllari (5 qo'shimcha: -e, -(e)n, -er, -s, nol + Umlaut) —
 *    Wien universiteti sharhi (Duden-Grammatik 2016 ga tayanadi):
 *    https://wishare.univie.ac.at/fileadmin/user_upload/p_wishare/Phaenomenbeschreibung_Plural_der_Substantive_des_Deutschen.pdf
 *
 * Qarorlar (bahsli joylar):
 *  - Turkumlar Duden «für Lernende» dagi 11 ta an'anaviy tur. Duden-Grammatik
 *    (2016+) beshta leksema sinfi (Verb, Nomen, Adjektiv, Artikelwort/Pronomen,
 *    Nichtflektierbare) ni ajratadi — lug'at uchun an'anaviy 11 tur qulayroq.
 *    Duden onlayndagi «Eigenname», «Präfix», «Suffix» turkum qilinmadi.
 *  - shortTitle: Präp., Konj. — Duden ro'yxatidan; qolganlari nemis
 *    leksikografiyasidagi odatiy qisqartmalar (Subst., Adj., Adv., …).
 *  - «gemischt» konjugatsiya (rennen – rannte – gerannt) — grammatika an'anasi;
 *    Duden onlayn bunday fe'llarni «unregelmäßiges Verb» deb belgilaydi.
 *  - «vulgär» Duden «Gebrauch» ro'yxatida alohida ta'riflanmagan, lekin shu
 *    sahifa matnida va lug'at maqolalarida ishlatiladi.
 *  - Genus, Hilfsverb, Trennbarkeit — mutually exclusive EMAS: der/das Joghurt,
 *    hat/ist gesessen, übersiedeln (ikkala variant ham me'yoriy).
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'Substantiv',
  'Verb',
  'Adjektiv',
  'Adverb',
  'Artikel',
  'Pronomen',
  'Numerale',
  'Präposition',
  'Konjunktion',
  'Partikel',
  'Interjektion',
];

const lang: LanguageSeed = {
  shortCode: 'de',
  title: 'German',
  nativeTitle: 'Deutsch',
  isRtl: false,

  partsOfSpeech: [
    {
      title: 'Substantiv',
      shortTitle: 'Subst.',
      description:
        "Ot (Nomen, Hauptwort). Narsa, shaxs, tushuncha nomi; doim bosh harf bilan yoziladi, rod (Genus) ga ega va kelishik hamda son bo'yicha turlanadi: der Tisch, die Sonne, das Tier.",
    },
    {
      title: 'Verb',
      shortTitle: 'V.',
      description:
        "Fe'l (Zeitwort). Harakat, jarayon yoki holatni bildiradi; shaxs, son, zamon, mayl va nisbat bo'yicha tuslanadi. Lug'atda infinitiv shaklida beriladi: gehen, schenken, sprechen.",
    },
    {
      title: 'Adjektiv',
      shortTitle: 'Adj.',
      description:
        "Sifat (Eigenschaftswort). Belgi va xususiyatni bildiradi; ot oldida turlanadi, ko'pchiligi daraja (Komparation) hosil qiladi: laut, grün, schön – schöner – am schönsten.",
    },
    {
      title: 'Adverb',
      shortTitle: 'Adv.',
      description:
        "Ravish (Umstandswort). O'zgarmas so'z; o'rin, payt, sabab yoki tarzni bildiradi: gestern, dort, deshalb, gern.",
    },
    {
      title: 'Artikel',
      shortTitle: 'Art.',
      description:
        "Artikl (Begleiter). Otning rodi, soni va kelishigini ko'rsatadi: aniq artikl (der, die, das) va noaniq artikl (ein, eine).",
    },
    {
      title: 'Pronomen',
      shortTitle: 'Pron.',
      description:
        "Olmosh (Fürwort). Turlanadigan so'z; otning o'rnida keladi yoki uni aniqlaydi: ich, sich, mein, dieser, der (nisbiy), wer, niemand.",
    },
    {
      title: 'Numerale',
      shortTitle: 'Num.',
      description:
        'Son (Zahlwort). Miqdor yoki tartibni bildiradi: drei, der dritte, ein Drittel, dreimal. Tartib sonlar sifatdek turlanadi.',
    },
    {
      title: 'Präposition',
      shortTitle: 'Präp.',
      description:
        "Predlog (Verhältniswort). O'zgarmas so'z; o'zidan keyingi so'zni ma'lum kelishikda (Akkusativ, Dativ yoki Genitiv) talab qiladi: für, mit, in, wegen.",
    },
    {
      title: 'Konjunktion',
      shortTitle: 'Konj.',
      description:
        "Bog'lovchi (Bindewort). So'z, so'z birikmasi yoki gaplarni bog'laydi: teng bog'lovchilar (und, oder, aber, denn) va ergash gap bog'lovchilari (dass, weil, ob, wenn).",
    },
    {
      title: 'Partikel',
      shortTitle: 'Part.',
      description:
        "Yuklama. O'zgarmas so'z; gapga ta'kid, his yoki modal ma'no qo'shadi, mustaqil gap bo'lagi bo'lmaydi: doch, ja, halt, nur, sogar, nicht.",
    },
    {
      title: 'Interjektion',
      shortTitle: 'Interj.',
      description:
        "Undov (Ausrufewort). His-hayajon, chaqiriq yoki tovushga taqlidni bildiradigan o'zgarmas so'z: ach, au, hallo, pst.",
    },
  ],

  propertyCategories: [
    {
      title: 'Genus',
      description:
        "Otning grammatik rodi; lug'atda artikl bilan ko'rsatiladi (der/die/das). Ba'zi otlar bir ma'noda ikki rodda qo'llanadi (der/das Joghurt), shuning uchun bir nechta qiymat tanlash mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Substantiv'],
      properties: [
        {
          value: 'maskulin',
          description:
            'Muzakkar (erkak) rod, artikli der: der Baum, der Lehrer.',
        },
        {
          value: 'feminin',
          description:
            'Muannas (ayol) rod, artikli die: die Sonne, die Zeitung.',
        },
        {
          value: 'neutrum',
          description: "O'rta rod, artikli das: das Tier, das Mädchen.",
        },
      ],
    },
    {
      title: 'Numerus',
      description:
        "Otning son jihatidan qo'llanishi: ham birlik, ham ko'plikda ishlatiladimi yoki faqat bittasida.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Substantiv'],
      properties: [
        {
          value: 'Singular und Plural',
          description:
            "Oddiy sanaladigan ot: birlik va ko'plik shakllari bor (der Tisch – die Tische).",
        },
        {
          value: 'nur Singular (Singularetantum)',
          description:
            "Faqat birlikda ishlatiladi; ko'plik shakli yo'q yoki odatda ishlatilmaydi: das Obst, die Milch, der Durst.",
        },
        {
          value: 'nur Plural (Pluraletantum)',
          description:
            "Faqat ko'plikda ishlatiladi (Duden: «Pluralwort»): die Ferien, die Leute, die Eltern.",
        },
      ],
    },
    {
      title: 'Pluralbildung',
      description:
        "Ko'plik shaklining yasalish turi (qo'shimcha va Umlaut). Duden lug'atida ko'plik shakli har bir ot uchun beriladi. Umlaut qo'shimcha bilan birga belgilanadi; ba'zi otlarda ikki variant bor (Pizzas/Pizzen).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Substantiv'],
      properties: [
        { value: '-e', description: "Ko'plik -e bilan: der Tag – die Tage." },
        {
          value: '-(e)n',
          description:
            "Ko'plik -n yoki -en bilan: die Frau – die Frauen, die Blume – die Blumen.",
        },
        {
          value: '-er',
          description:
            "Ko'plik -er bilan (odatda Umlaut bilan): das Kind – die Kinder, das Buch – die Bücher.",
        },
        {
          value: '-s',
          description:
            "Ko'plik -s bilan (ko'pincha o'zlashma so'zlar): das Auto – die Autos.",
        },
        {
          value: 'endungslos',
          description:
            "Qo'shimchasiz ko'plik: der Lehrer – die Lehrer, das Zimmer – die Zimmer.",
        },
        {
          value: 'mit Umlaut',
          description:
            "Ko'plikda o'zak unlisi Umlautga o'tadi (a→ä, o→ö, u→ü, au→äu): der Vater – die Väter, die Hand – die Hände.",
        },
        {
          value: 'fremdsprachlicher Plural',
          description:
            "O'zlashma so'zlarning o'ziga xos ko'pligi: das Museum – die Museen, das Tempo – die Tempi, das Komma – die Kommata.",
        },
      ],
    },
    {
      title: 'Deklination',
      description:
        "Muzakkar va o'rta rod otlarining birlikdagi turlanish turi (kuchli, kuchsiz, aralash). Muannas otlar birlikda qo'shimcha olmaydi, ular uchun odatda belgilanmaydi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Substantiv'],
      properties: [
        {
          value: 'stark',
          description:
            'Kuchli turlanish: Genitivda -(e)s oladi: des Tisches, des Kindes.',
        },
        {
          value: 'schwach (n-Deklination)',
          description:
            'Kuchsiz turlanish: Nominativdan boshqa barcha shakllarda -(e)n oladi: der Mensch – des Menschen, den Studenten.',
        },
        {
          value: 'gemischt',
          description:
            "Aralash turlanish: birlikda kuchli (-s), ko'plikda -(e)n: das Auge – des Auges – die Augen, der Name – des Namens.",
        },
      ],
    },
    {
      title: 'Konjugation',
      description:
        "Fe'lning tuslanish turi: o'tgan zamon (Präteritum) va Partizip II qanday yasalishi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Verb'],
      properties: [
        {
          value: 'schwach',
          description:
            "Kuchsiz (to'g'ri) fe'l: o'zak unlisi o'zgarmaydi, -te/-t qo'shimchalari: schenken – schenkte – geschenkt.",
        },
        {
          value: 'stark',
          description:
            "Kuchli fe'l: o'tgan zamon shakllarida o'zak unlisi o'zgaradi (Ablaut), Partizip II -en bilan: sprechen – sprach – gesprochen.",
        },
        {
          value: 'gemischt',
          description:
            "Aralash fe'l: unli o'zgaradi, lekin qo'shimchalar kuchsizniki: rennen – rannte – gerannt, denken – dachte – gedacht. Duden onlayn ularni «unregelmäßig» deb beradi.",
        },
        {
          value: 'unregelmäßig',
          description:
            "Noto'g'ri fe'l: o'zakning o'zi butunlay o'zgaradi: gehen – ging – gegangen, sein – war – gewesen.",
        },
      ],
    },
    {
      title: 'Hilfsverb im Perfekt',
      description:
        "Perfekt va Plusquamperfekt qaysi yordamchi fe'l bilan yasaladi (Duden: «Perfektbildung mit hat/ist»). Ba'zi fe'llar ikkalasini oladi (Janubiy Germaniya, Avstriya va Shveytsariyada «ist gesessen»).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Verb'],
      properties: [
        {
          value: 'haben',
          description:
            "Perfekt haben bilan: ich habe gelesen. Ko'pchilik o'timli va qaytim fe'llar.",
        },
        {
          value: 'sein',
          description:
            "Perfekt sein bilan: ich bin gegangen. Harakat yoki holat o'zgarishini bildiruvchi o'timsiz fe'llar, shuningdek sein, werden, bleiben.",
        },
      ],
    },
    {
      title: 'Trennbarkeit',
      description:
        "Prefiksli fe'lda old qism (Partikel) gapda ajraladimi yoki yo'q. Ko'pincha ma'noga bog'liq (úmfahren / umfáhren).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Verb'],
      properties: [
        {
          value: 'trennbar',
          description:
            "Ajraladigan fe'l: old qism urg'uli va gap oxiriga ketadi: anrufen – ich rufe an, angerufen.",
        },
        {
          value: 'untrennbar',
          description:
            "Ajralmaydigan fe'l: prefiks (be-, ver-, er-, zer- …) urg'usiz, ajralmaydi, Partizip II da ge- olmaydi: verstehen – ich verstehe, verstanden.",
        },
      ],
    },
    {
      title: 'Transitivität und Reflexivität',
      description:
        "Fe'lning to'ldiruvchi bilan bog'lanishi: o'timli, o'timsiz, qaytim yoki shaxssiz qo'llanish. Bitta ma'noda bir nechta bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Verb'],
      properties: [
        {
          value: 'transitiv',
          description:
            "O'timli: Akkusativdagi to'g'ri to'ldiruvchi oladi va passiv yasaydi: einen Brief schreiben.",
        },
        {
          value: 'intransitiv',
          description:
            "O'timsiz: Akkusativ to'ldiruvchisiz ishlatiladi: schlafen, kommen.",
        },
        {
          value: 'reflexiv',
          description:
            'Qaytim: sich olmoshi bilan ishlatiladi: sich freuen, sich waschen, sich (Dativ) etwas vorstellen.',
        },
        {
          value: 'unpersönlich',
          description:
            'Shaxssiz: faqat es bilan ishlatiladi: es regnet, es gibt.',
        },
      ],
    },
    {
      title: 'Verbart',
      description:
        "Fe'lning gapdagi vazifasi bo'yicha turi. Bitta fe'l turli ma'nolarda turli vazifada kelishi mumkin (haben: «ega bo'lmoq» – Vollverb, Perfektda – Hilfsverb).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Verb'],
      properties: [
        {
          value: 'Vollverb',
          description: "Mustaqil ma'noli asosiy fe'l: arbeiten, lesen, geben.",
        },
        {
          value: 'Hilfsverb',
          description:
            "Yordamchi fe'l: murakkab zamon va passiv yasaydi: haben, sein, werden (UD: AUX).",
        },
        {
          value: 'Modalverb',
          description:
            "Modal fe'l: imkoniyat, zarurat, istakni bildiradi, infinitiv bilan keladi: dürfen, können, mögen, müssen, sollen, wollen.",
        },
        {
          value: 'Kopulaverb',
          description:
            "Bog'lama fe'l: ot yoki sifat kesim bilan keladi: sein, werden, bleiben (er wird Arzt).",
        },
      ],
    },
    {
      title: 'Kasusrektion',
      description:
        "So'z qaysi kelishikni talab qiladi (Duden: «Präposition mit Dativ»). Predloglar, shuningdek fe'l va sifatlar uchun (jemandem helfen, einer Sache bewusst). Bir nechta qiymat mumkin (wegen + Genitiv, so'zlashuvda + Dativ).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Präposition', 'Verb', 'Adjektiv'],
      properties: [
        {
          value: 'Akkusativ',
          description:
            'Tushum kelishigini talab qiladi: für, durch, gegen, ohne, um; jemanden fragen.',
        },
        {
          value: 'Dativ',
          description:
            "Jo'nalish (Dativ) kelishigini talab qiladi: mit, nach, bei, seit, von, zu, aus; jemandem helfen.",
        },
        {
          value: 'Genitiv',
          description:
            'Qaratqich kelishigini talab qiladi: wegen, während, trotz, infolge; einer Sache gedenken.',
        },
        {
          value: 'Wechselpräposition (Dativ/Akkusativ)',
          description:
            "Almashinuvchi predlog: joy (wo?) – Dativ, yo'nalish (wohin?) – Akkusativ: an, auf, hinter, in, neben, über, unter, vor, zwischen.",
        },
      ],
    },
    {
      title: 'Komparation',
      description:
        "Sifat (va ba'zi ravishlar) darajalari: Positiv – Komparativ – Superlativ. Ba'zi sifatlarda Umlautli va Umlautsiz variantlar teng ishlatiladi (gesünder/gesunder).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['Adjektiv', 'Adverb'],
      properties: [
        {
          value: 'regelmäßig',
          description:
            'Muntazam: -er / am -sten: klein – kleiner – am kleinsten.',
        },
        {
          value: 'mit Umlaut',
          description:
            "Darajalarda Umlaut paydo bo'ladi: alt – älter – am ältesten, groß – größer.",
        },
        {
          value: 'unregelmäßig',
          description:
            "Noto'g'ri (suppletiv) darajalar: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten.",
        },
        {
          value: 'nicht steigerbar',
          description:
            "Daraja hosil qilmaydi (mutlaq ma'noli): tot, schwanger, ledig, täglich.",
        },
      ],
    },
    {
      title: 'Pronomenart',
      description:
        "Olmoshning ma'no-vazifa turi (an'anaviy nemis grammatikasi bo'yicha).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Pronomen'],
      properties: [
        {
          value: 'Personalpronomen',
          description: 'Kishilik olmoshi: ich, du, er, sie, es, wir, ihr, Sie.',
        },
        {
          value: 'Reflexivpronomen',
          description: "O'zlik (qaytim) olmoshi: sich, mich, dir.",
        },
        { value: 'Reziprokpronomen', description: "O'zaro olmosh: einander." },
        {
          value: 'Possessivpronomen',
          description: 'Egalik olmoshi: mein, dein, sein, unser.',
        },
        {
          value: 'Demonstrativpronomen',
          description:
            "Ko'rsatish olmoshi: dieser, jener, derselbe, der (urg'uli).",
        },
        {
          value: 'Relativpronomen',
          description:
            "Nisbiy olmosh (ergash gapni bog'laydi): der, die, das, welcher.",
        },
        {
          value: 'Interrogativpronomen',
          description: "So'roq olmoshi: wer, was, welcher.",
        },
        {
          value: 'Indefinitpronomen',
          description:
            'Gumon (noaniq) olmoshi: man, jemand, niemand, etwas, nichts, alle.',
        },
      ],
    },
    {
      title: 'Zahlwortart',
      description: "Son turi (Duden «Wortarten-Tabelle» bo'yicha).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Numerale'],
      properties: [
        {
          value: 'Kardinalzahl',
          description: 'Sanoq son: eins, zwei, hundert.',
        },
        {
          value: 'Ordinalzahl',
          description:
            'Tartib son, sifatdek turlanadi: der erste, der zweite, der hundertste.',
        },
        {
          value: 'Bruchzahl',
          description:
            'Kasr son, -tel bilan (istisno: halb): ein Drittel, ein Viertel.',
        },
        {
          value: 'Multiplikativum',
          description: 'Karrali son, -mal yoki -fach bilan: dreimal, zweifach.',
        },
      ],
    },
    {
      title: 'Konjunktionsart',
      description:
        "Bog'lovchi turi: teng yoki ergash bog'lovchi (Duden «Wortarten-Tabelle»).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Konjunktion'],
      properties: [
        {
          value: 'nebenordnend',
          description:
            "Teng bog'lovchi (koordinierend): teng huquqli gap yoki bo'laklarni bog'laydi, so'z tartibini o'zgartirmaydi: und, oder, aber, denn, sondern.",
        },
        {
          value: 'unterordnend',
          description:
            "Ergash bog'lovchi (Subjunktion): ergash gapni boshlaydi, tuslangan fe'l gap oxiriga o'tadi: dass, weil, obwohl, wenn, ob.",
        },
      ],
    },
    {
      title: 'Adverbart',
      description:
        "Ravishning ma'no turi (Duden «Wortarten-Tabelle»: lokal, temporal, kausal, modal).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['Adverb'],
      properties: [
        {
          value: 'lokal',
          description:
            "O'rin ravishi (wo? wohin? woher?): hier, dort, oben, hinaus.",
        },
        {
          value: 'temporal',
          description:
            'Payt ravishi (wann? wie lange? wie oft?): heute, bald, immer, oft.',
        },
        {
          value: 'kausal',
          description: 'Sabab ravishi (warum?): deshalb, darum, folglich.',
        },
        {
          value: 'modal',
          description: 'Tarz ravishi (wie?): gern, sehr, so, vergebens.',
        },
      ],
    },
    {
      title: 'Stilebene',
      description:
        "Duden'ning stilistik belgilari (stilistische Markierungen): so'z yoki ma'noning qaysi uslub qatlamiga tegishliligi. Belgilanmagan so'z — neytral standart til.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'gehoben',
          description:
            "Yuksak uslub (geh.): tantanali vaziyatlarda va ba'zan adabiyotda ishlatiladi: Antlitz, entschlafen.",
        },
        {
          value: 'bildungssprachlich',
          description:
            "Ziyolilar tili: yuqori umumiy bilim talab qiladigan (ko'pincha o'zlashma) so'zlar: eklatant, obsolet.",
        },
        {
          value: 'umgangssprachlich',
          description:
            "So'zlashuv (ugs.): kundalik muloqotda, asosan og'zaki nutqda ishlatiladi: kriegen, Kumpel.",
        },
        {
          value: 'salopp',
          description:
            "Beparvo so'zlashuv: odatda e'tiborsiz, erkin tarzda ishlatiladigan so'zlar.",
        },
        {
          value: 'familiär',
          description:
            "Oilaviy-samimiy: yaqin do'stlar yoki oila davrasida ishlatiladi.",
        },
        {
          value: 'Jargon',
          description:
            "Jargon: kasb yoki muhit bilan bog'liq muayyan doiralarda ishlatiladi.",
        },
        {
          value: 'derb',
          description:
            "Qo'pol: dag'al va oddiy ifoda usuli: Fresse, sturzbesoffen.",
        },
        {
          value: 'vulgär',
          description:
            "Behayo (vulgar): ochiq-oshkor haqoratli yoki odobsiz so'z; derbdan ham kuchliroq.",
        },
        {
          value: 'selten',
          description:
            "Kam ishlatiladigan: kundalik qo'llanishda uchraydi, lekin juda kam.",
        },
      ],
    },
    {
      title: 'Bewertung (Sprechintention)',
      description:
        "Duden'ning «Gebrauchs- bzw. Sprechintentionsangaben» belgilari: so'zlovchining munosabati yoki niyati. Stil qatlami bilan birga kelishi mumkin (ugs. abwertend).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'abwertend',
          description: 'Kamsituvchi, salbiy baho beruvchi (pejorativ).',
        },
        {
          value: 'scherzhaft',
          description: 'Hazil tarzida ishlatiladi (scherzh.).',
        },
        { value: 'spöttisch', description: 'Masxara, kinoya bilan.' },
        {
          value: 'ironisch',
          description: 'Kinoyali: aytilganning teskarisi nazarda tutiladi.',
        },
        {
          value: 'verhüllend',
          description: 'Evfemizm: noxush narsani yumshatib, yashirib aytish.',
        },
        {
          value: 'nachdrücklich',
          description: "Ta'kidli, kuchaytirilgan ifoda.",
        },
        {
          value: 'gespreizt',
          description: "Sun'iy-dabdabali, o'rinsiz baland uslub.",
        },
        { value: 'Schimpfwort', description: "So'kish, haqorat so'zi." },
      ],
    },
    {
      title: 'Zeitliche Markierung',
      description:
        "Duden'ning zamoniy belgilari: so'zning hozirgi tildagi faolligi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'veraltend',
          description:
            'Eskirib borayotgan: umumiy hozirgi tilda kam, asosan keksa avlod ishlatadi: Backfisch.',
        },
        {
          value: 'veraltet',
          description: 'Eskirgan: endi faqat eski adabiy matnlarda uchraydi.',
        },
        {
          value: 'historisch',
          description:
            "Tarixiy: o'tgan tarixiy davrga oid narsani bildiradi: Lehnswesen, Landsknecht.",
        },
      ],
    },
    {
      title: 'Regionale Markierung',
      description:
        "Duden'ning hududiy belgilari: so'z yoki ma'no qaysi hududda ishlatiladi. Bir nechta hudud birga ko'rsatilishi mumkin (süddeutsch, österreichisch).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'norddeutsch',
          description:
            'Shimoliy Germaniyada ishlatiladi (nordd.): Sonnabend («shanba»).',
        },
        {
          value: 'süddeutsch',
          description: 'Janubiy Germaniyada ishlatiladi (südd.): grüß Gott.',
        },
        {
          value: 'österreichisch',
          description:
            'Avstriya standart nemis tilida (österr.): Jänner, Paradeiser.',
        },
        {
          value: 'schweizerisch',
          description:
            'Shveytsariya standart nemis tilida (schweiz.): Velo, parkieren.',
        },
        {
          value: 'landschaftlich',
          description:
            "Mintaqaviy (landsch.): ma'lum bir hududga aniq bog'lab bo'lmaydigan mahalliy so'z.",
        },
        {
          value: 'DDR',
          description:
            "GDR davriga oid, birlashuvdan keyin yo'qolgan narsalar nomi: FDJ, Volkskammer.",
        },
        {
          value: 'regional (neue Bundesländer)',
          description:
            "GDRga xos, hozir ham sharqiy yerlarda ishlatiladigan so'z va qo'llanishlar.",
        },
      ],
    },
  ],

  pronunciationCategories: [
    {
      title: 'Standarddeutsch (Deutschland, Duden)',
      description:
        "Germaniyadagi standart talaffuz (Duden Band 6 «Das Aussprachewörterbuch» me'yori): rasmiy nutq, radio-televideniye talaffuzi. Lug'atdagi asosiy IPA transkripsiyasi.",
    },
    {
      title: 'Österreichisches Standarddeutsch',
      description:
        "Avstriya standart talaffuzi: Germaniya me'yoridan ba'zi farqlari bor (masalan, Chemie, China so'z boshida [k]; ko'p o'zlashmalarda boshqacha urg'u). Duden 8-nashrida «österr.» belgisi bilan beriladi.",
    },
    {
      title: 'Schweizer Standarddeutsch',
      description:
        "Shveytsariya standart nemis talaffuzi (Schweizerhochdeutsch): o'ziga xos unli va r talaffuzi, o'zlashmalarda boshqacha urg'u. Duden 8-nashrida «schweiz.» belgisi bilan beriladi.",
    },
  ],
};

export default lang;
