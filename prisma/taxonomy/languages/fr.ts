/**
 * Fransuz tili (fr) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Le Petit Robert de la langue française, «Tableau des termes, signes
 *    conventionnels et abréviations du dictionnaire» (n. m., n. f., n. m. ou f.,
 *    n. m. pl., inv., v. tr., v. tr. ind., v. intr., v. pron., v. pron. réfl.,
 *    v. pron. récipr., pronom. pass., v. impers., dét., art., conj., prép.,
 *    interj.; belgilar fam., pop., arg., vulg., littér., poét., didact., vieilli,
 *    vx, région., péj., plais., iron., fig., néol., rare — ta'riflari bilan):
 *    https://petitrobert.lerobert.com/aidepr/Pages/pdf/abrevs.pdf
 *  - Dictionnaire de l'Académie française, 9e éd., «Tableau des abréviations»
 *    (N. m., N. f., Adj., Adv., Prép., Conj. de coord., Conj. de sub., Interj.,
 *    V. tr., V. intr., V. pron., Fam., Pop., Litt., Poét., Péj., Vulg., Fig.):
 *    https://dictionnaire-academie.fr/annexes/abreviations.html
 *  - Ministère de l'Éducation nationale, «La grammaire du français –
 *    Terminologie grammaticale» (juin 2020) — «Points de vigilance» (8 ta so'z
 *    turkumi; interjection 8 tur tarkibiga kirmaydi; voix pronominale:
 *    réfléchi/réciproque, sens passif, essentiellement pronominal):
 *    https://sites.ac-nancy-metz.fr/lettres/wp-content/uploads/2020/11/La-grammaire-du-francais-points-de-vigilance-VF.pdf
 *  - OQLF, Vitrine linguistique, «Les classes de mots» (déterminant: article +
 *    possessif, démonstratif, indéfini, numéral, relatif, interrogatif,
 *    exclamatif; pronom turlari):
 *    https://vitrinelinguistique.oqlf.gouv.qc.ca/24297/la-grammaire/la-grammaire-actuelle/les-classes-de-mots-et-les-groupes/les-classes-de-mots
 *  - Universal Dependencies, UPOS (CCONJ / SCONJ, DET): https://universaldependencies.org/u/pos/
 *  - Usito (Université de Sherbrooke) — Kvebekdagi standart fransuz tili
 *    lug'ati: https://www.usherbrooke.ca/usito/
 *
 * Qarorlar (bahsli joylar):
 *  - Article alohida turkum emas: Terminologie 2020, OQLF va Grevisse (12e éd.
 *    dan beri) bo'yicha «déterminant» tarkibida; turi «Type de déterminant»
 *    kategoriyasida (article défini/indéfini/partitif …).
 *  - Conjonction ikkiga bo'lindi (Académie: «Conj. de coord.» / «Conj. de sub.»,
 *    UD: CCONJ / SCONJ).
 *  - Interjection Terminologie 2020 da 8 turkumga kirmaydi, lekin barcha
 *    lug'atlar (Robert, Académie) «interj.» belgisini beradi — lug'at uchun
 *    saqlandi.
 *  - «soutenu» Robert/Académie jadvalida yo'q (ular «littéraire» ishlatadi);
 *    maktabdagi registrlar shkalasi (familier – courant – soutenu) dan olindi.
 *  - Fe'l guruhlari (1er/2e/3e groupe) — an'anaviy maktab tasnifi.
 *  - Genre mutually exclusive EMAS: Robert «n. m. ou f.» (après-midi) va «n.»
 *    (épicène: un/une élève) belgilarini beradi.
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'nom',
  'verbe',
  'adjectif',
  'adverbe',
  'déterminant',
  'pronom',
  'préposition',
  'conjonction de coordination',
  'conjonction de subordination',
  'interjection',
];

const lang: LanguageSeed = {
  shortCode: 'fr',
  title: 'French',
  nativeTitle: 'Français',
  isRtl: false,

  partsOfSpeech: [
    {
      title: 'nom',
      shortTitle: 'n.',
      description:
        "Ot (substantif). Narsa, shaxs yoki tushuncha nomi; rodga ega va son bo'yicha o'zgaradi. Lug'atda «n. m.» / «n. f.» deb beriladi: la maison, le livre.",
    },
    {
      title: 'verbe',
      shortTitle: 'v.',
      description:
        "Fe'l. Harakat yoki holatni bildiradi; shaxs, son, zamon, mayl va nisbat bo'yicha tuslanadi. Lug'atda infinitivda va «v. tr.», «v. intr.», «v. pron.» belgilari bilan beriladi: parler, finir, prendre.",
    },
    {
      title: 'adjectif',
      shortTitle: 'adj.',
      description:
        'Sifat (adjectif qualificatif). Otning belgisini bildiradi va u bilan rod hamda sonda moslashadi: grand – grande – grands.',
    },
    {
      title: 'adverbe',
      shortTitle: 'adv.',
      description:
        "Ravish. O'zgarmas so'z; fe'l, sifat yoki boshqa ravishni aniqlaydi: vite, très, hier, ici.",
    },
    {
      title: 'déterminant',
      shortTitle: 'dét.',
      description:
        "Aniqlovchi so'z (determinant). Ot oldida keladi va uni gapga kiritadi: artikllar (le, un, du), ko'rsatish (ce), egalik (mon), son (deux), noaniq (chaque) va boshqalar. An'anaviy grammatikada artikl alohida turkum edi.",
    },
    {
      title: 'pronom',
      shortTitle: 'pron.',
      description:
        "Olmosh. Ot yoki ot birikmasining o'rnida keladi: je, le, celui-ci, le mien, qui, personne.",
    },
    {
      title: 'préposition',
      shortTitle: 'prép.',
      description:
        "Predlog. O'zgarmas so'z; so'zni boshqa so'zga bog'lab, munosabat bildiradi: à, de, pour, avec, sans.",
    },
    {
      title: 'conjonction de coordination',
      shortTitle: 'conj. de coord.',
      description:
        "Teng bog'lovchi. Bir xil vazifadagi so'z yoki gaplarni bog'laydi: mais, ou, et, donc, or, ni, car.",
    },
    {
      title: 'conjonction de subordination',
      shortTitle: 'conj. de sub.',
      description:
        "Ergash bog'lovchi. Ergash gapni bosh gapga bog'laydi: que, quand, si, comme, lorsque, puisque.",
    },
    {
      title: 'interjection',
      shortTitle: 'interj.',
      description:
        "Undov. His-hayajon yoki chaqiriqni ifodalaydigan o'zgarmas so'z (taqlid so'zlar ham shu yerda): oh, ah, hélas, chut. Terminologie 2020 uni 8 asosiy turkumdan tashqarida ko'radi.",
    },
  ],

  propertyCategories: [
    {
      title: 'Genre',
      description:
        "Otning grammatik rodi (Robert: n. m., n. f.). Rodi o'zgaruvchan («n. m. ou f.»: après-midi) yoki ikki rodda bir shaklli (épicène: un/une élève) otlar uchun ikkala qiymat tanlanadi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['nom'],
      properties: [
        {
          value: 'masculin',
          description: 'Muzakkar rod (n. m.): le livre, un arbre.',
        },
        {
          value: 'féminin',
          description: 'Muannas rod (n. f.): la table, une idée.',
        },
      ],
    },
    {
      title: 'Nombre',
      description:
        "Otning son jihatidan qo'llanishi (Robert: n. m. pl., inv.).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['nom'],
      properties: [
        {
          value: 'singulier et pluriel',
          description:
            "Oddiy ot: birlik va ko'plik shakllari bor (un livre – des livres, un cheval – des chevaux).",
        },
        {
          value: 'invariable',
          description:
            "O'zgarmas (inv.): ko'plikda shakli o'zgarmaydi: un/des prix, un/des nez.",
        },
        {
          value: 'pluriel uniquement',
          description:
            "Faqat ko'plikda ishlatiladi (n. m. pl. / n. f. pl.): les mœurs, les fiançailles, les ténèbres.",
        },
        {
          value: 'singulier uniquement',
          description:
            "Odatda faqat birlikda ishlatiladi: la faim, le courage (ma'lum ma'nolarda).",
        },
      ],
    },
    {
      title: 'Groupe verbal',
      description:
        "Fe'lning an'anaviy tuslanish guruhi (maktab tasnifi). Bitta fe'l faqat bitta guruhga kiradi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verbe'],
      properties: [
        {
          value: '1er groupe',
          description:
            'Birinchi guruh: infinitivi -er bilan tugaydi (aller dan tashqari): parler, aimer.',
        },
        {
          value: '2e groupe',
          description:
            "Ikkinchi guruh: infinitivi -ir, ko'plik 1-shaxsda -issons: finir – nous finissons, choisir.",
        },
        {
          value: '3e groupe',
          description:
            "Uchinchi guruh: qolgan barcha (asosan noto'g'ri) fe'llar: aller, venir, prendre, voir, faire, être, avoir.",
        },
      ],
    },
    {
      title: 'Auxiliaire',
      description:
        "Murakkab zamonlar (passé composé va b.) qaysi yordamchi fe'l bilan yasaladi. Ba'zi fe'llar ma'nosiga ko'ra ikkalasini oladi (monter, passer, sortir).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['verbe'],
      properties: [
        {
          value: 'avoir',
          description: "avoir bilan: j'ai mangé. Fe'llarning aksariyati.",
        },
        {
          value: 'être',
          description:
            "être bilan: je suis venu(e). Harakat/holat o'zgarishi fe'llari (aller, venir, naître, mourir …) va barcha pronominal fe'llar.",
        },
      ],
    },
    {
      title: 'Transitivité',
      description:
        "Fe'lning to'ldiruvchi bilan qurilishi (Robert: v. tr., v. tr. ind., v. intr., v. impers.). Bir fe'l turli ma'nolarda turlicha qurilishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['verbe'],
      properties: [
        {
          value: 'transitif direct',
          description:
            "Vositasiz o'timli (v. tr.): to'ldiruvchi predlogsiz keladi: lire un livre.",
        },
        {
          value: 'transitif indirect',
          description:
            "Vositali o'timli (v. tr. ind.): to'ldiruvchi predlog (à, de) bilan keladi: parler à qqn, douter de qqch.",
        },
        {
          value: 'intransitif',
          description:
            "O'timsiz (v. intr.): to'ldiruvchi olmaydi: dormir, arriver.",
        },
        {
          value: 'impersonnel',
          description:
            'Shaxssiz (v. impers.): faqat il bilan: il pleut, il faut.',
        },
      ],
    },
    {
      title: 'Verbe pronominal',
      description:
        "Fe'lning se/me/te olmoshi bilan qo'llanish turi (Robert: v. pron., v. pron. réfl., v. pron. récipr., pronom. pass.; Terminologie 2020: voix pronominale).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verbe'],
      properties: [
        {
          value: 'essentiellement pronominal',
          description:
            "Faqat pronominal shaklda mavjud (v. pron.): s'évanouir, se souvenir, s'enfuir.",
        },
        {
          value: 'réfléchi',
          description:
            "O'zlik: harakat egasining o'ziga qaytadi (v. pron. réfl.): se laver, se regarder.",
        },
        {
          value: 'réciproque',
          description:
            "O'zaro: bir necha ega bir-biriga ta'sir qiladi (v. pron. récipr.): se battre, s'aimer (l'un l'autre).",
        },
        {
          value: 'à sens passif',
          description:
            "Majhul ma'noli (pronom. pass.): ce livre se vend bien («bu kitob yaxshi sotiladi»).",
        },
      ],
    },
    {
      title: 'Type de déterminant',
      description:
        'Determinant turi (OQLF, Terminologie 2020). Artikllar ham shu yerda.',
      isMutuallyExclusive: true,
      partsOfSpeech: ['déterminant'],
      properties: [
        {
          value: 'article défini',
          description: "Aniq artikl (art. déf.): le, la, les, l'.",
        },
        {
          value: 'article indéfini',
          description: 'Noaniq artikl: un, une, des.',
        },
        {
          value: 'article partitif',
          description: "Qism artikli: du, de la, de l' (du pain).",
        },
        {
          value: 'possessif',
          description: 'Egalik determinanti: mon, ta, leurs.',
        },
        {
          value: 'démonstratif',
          description: "Ko'rsatish determinanti: ce, cet, cette, ces.",
        },
        {
          value: 'interrogatif',
          description: "So'roq determinanti: quel livre ?",
        },
        {
          value: 'exclamatif',
          description: 'Undov determinanti: quelle chance !',
        },
        {
          value: 'relatif',
          description:
            'Nisbiy determinant (kitobiy): lequel, laquelle (auquel cas).',
        },
        {
          value: 'indéfini',
          description:
            'Noaniq miqdor determinanti: chaque, plusieurs, aucun, certains.',
        },
        {
          value: 'numéral cardinal',
          description:
            'Sanoq son determinanti (dét. numér. card.): deux, cent.',
        },
      ],
    },
    {
      title: 'Type de pronom',
      description:
        'Olmosh turi (OQLF «Les classes de mots»; Robert: pron. pers., pron. dém., pron. rel.).',
      isMutuallyExclusive: true,
      partsOfSpeech: ['pronom'],
      properties: [
        {
          value: 'personnel',
          description:
            "Kishilik olmoshi (o'zlik va en, y bilan): je, me, lui, se, en, y.",
        },
        {
          value: 'démonstratif',
          description: "Ko'rsatish olmoshi: celui, celle-ci, ceci, cela, ça.",
        },
        {
          value: 'possessif',
          description: 'Egalik olmoshi: le mien, la tienne, les nôtres.',
        },
        {
          value: 'relatif',
          description: 'Nisbiy olmosh: qui, que, dont, où, lequel.',
        },
        {
          value: 'interrogatif',
          description: "So'roq olmoshi: qui ?, que ?, quoi ?, lequel ?",
        },
        {
          value: 'indéfini',
          description: "Noaniq olmosh: on, personne, rien, quelqu'un, chacun.",
        },
        {
          value: 'numéral',
          description: "Son olmoshi: deux (j'en veux deux).",
        },
      ],
    },
    {
      title: 'Registre',
      description:
        "Nutq uslubi (niveau de langue) belgilari, asosan Le Robert ta'riflari bo'yicha. Belgilanmagan so'z — «courant» (neytral). Belgilar birga kelishi mumkin (fam. et vieilli).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'soutenu',
          description:
            'Yuksak uslub: rasmiy yoki puxta nutq (maktabdagi familier – courant – soutenu shkalasidan).',
        },
        {
          value: 'littéraire',
          description:
            'Adabiy (littér.): asosan nafis yozma tilda ishlatiladi, odatda oddiyroq sinonimi bor.',
        },
        {
          value: 'poétique',
          description: "Poetik (poét.): asosan she'riyatda ishlatiladi.",
        },
        {
          value: 'didactique',
          description:
            "Ilmiy-o'quv (didact.): faqat ilmiy, o'quv adabiyotida ishlatiladi, oddiy so'zlashuvda emas.",
        },
        {
          value: 'familier',
          description:
            "So'zlashuv (fam.): kundalik og'zaki va yozma nutqda, lekin tantanali vaziyatda ishlatilmaydi; ijtimoiy kelib chiqishga emas, vaziyatga bog'liq.",
        },
        {
          value: 'populaire',
          description:
            "Oddiy xalq tili (pop.): xalq muhitining og'zaki nutqiga xos, yuqori ijtimoiy muhitda ishlatilmaydi.",
        },
        {
          value: 'argotique',
          description:
            "Argo (arg.): ma'lum (ko'pincha kasbiy) muhit jargoni; keng ommaga notanish.",
        },
        {
          value: 'vulgaire',
          description:
            "Behayo (vulg.): odatda jinsiy yoki zo'ravonlik bilan bog'liq, odobli nutqda ishlatib bo'lmaydigan so'z.",
        },
      ],
    },
    {
      title: 'Marque temporelle',
      description:
        "So'zning zamonda faolligi va ishlatilish chastotasi (Robert: vieilli, vx, néol., rare).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'vieilli',
          description:
            "Eskirib borayotgan: hozir ham tushuniladi, lekin jonli so'zlashuvda tabiiy ishlatilmaydi.",
        },
        {
          value: 'vieux',
          description:
            'Eskirgan, arxaizm (vx): hozir tushunilmaydi yoki qiyin tushuniladi, faqat uslubiy maqsadda ishlatiladi.',
        },
        {
          value: 'néologisme',
          description:
            "Neologizm (néol.): yaqinda paydo bo'lgan yangi so'z yoki ma'no.",
        },
        { value: 'rare', description: "Kam ishlatiladigan so'z yoki ma'no." },
      ],
    },
    {
      title: 'Valeur et emploi',
      description:
        "So'zlovchining munosabati va ma'noning ko'chma ishlatilishi (Robert: péj., plais., iron., fig.).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'péjoratif',
          description:
            'Kamsituvchi (péj.): nafrat yoki salbiy baho bilan ishlatiladi.',
        },
        { value: 'plaisant', description: 'Hazil tarzida (plais.).' },
        {
          value: 'ironique',
          description:
            "Kinoyali (iron.): masxara uchun, ko'pincha teskari ma'noda.",
        },
        {
          value: 'figuré',
          description:
            "Ko'chma ma'no (fig.): obrazdan kelib chiqqan, aniq ma'noga mos mavhum ma'no.",
        },
      ],
    },
    {
      title: 'Variété géographique',
      description:
        "Hududiy belgi (Robert: région. — Fransiyaning ma'lum hududlari yoki boshqa frankofon mamlakatlarga xos, umumiy qo'llanishda bo'lmagan so'z).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'régional (France)',
          description: "Fransiyaning ma'lum bir hududiga xos so'z yoki ma'no.",
        },
        {
          value: 'Québec',
          description:
            'Kvebek (Kanada) fransuz tiliga xos: courriel, magasiner, char («mashina»).',
        },
        {
          value: 'Belgique',
          description:
            "Belgiya fransuz tiliga xos: septante, nonante, s'il vous plaît («marhamat»).",
        },
        {
          value: 'Suisse',
          description:
            'Shveytsariya fransuz tiliga xos: septante, huitante, natel.',
        },
        {
          value: 'Afrique',
          description:
            "Afrika frankofon mamlakatlari fransuz tiliga xos so'z yoki ma'no.",
        },
      ],
    },
  ],

  pronunciationCategories: [
    {
      title: 'Français de référence (France)',
      description:
        "Fransiyadagi standart talaffuz (Parij va shimoliy Fransiya madaniy nutqiga asoslangan); Le Robert, Larousse lug'atlaridagi IPA transkripsiyasi shu me'yorda.",
    },
    {
      title: 'Français du Québec',
      description:
        "Kvebekdagi standart talaffuz (Usito lug'ati me'yori): i, u, ou ning t/d dan keyin affrikatlashuvi (tu [tsy], dire [dzir]), cho'ziq unlilarning diftonglashuvi va b.",
    },
    {
      title: 'Français de Belgique',
      description:
        "Belgiya fransuz talaffuzi: ba'zi hollarda unli cho'ziqligi saqlanadi, brin/brun kabi burun unlilari farqlanadi.",
    },
    {
      title: 'Français de Suisse',
      description:
        "Shveytsariya fransuz (Romandiya) talaffuzi: unli cho'ziqligi va o'ziga xos ohang bilan ajralib turadi.",
    },
  ],
};

export default lang;
