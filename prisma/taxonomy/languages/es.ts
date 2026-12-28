/**
 * Ispan tili (es) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - RAE/ASALE, Diccionario de la lengua española (DLE), 23.ª ed. (2014) —
 *    kirish qismi «Advertencias», «La vigesimotercera edición…» va
 *    «Abreviaturas y signos empleados» (m., f., m. y f., m. o f., adj., adv.,
 *    art., pron., prep., conj., interj., tr., intr., prnl., impers., copulat.,
 *    aux., U. t. c., U. m. c.; coloq., cult., vulg., malson., pop., rur., jerg.,
 *    germ., infant., poét., despect., peyor., irón., fest., eufem., afect.;
 *    desus., p. us.; Am., Am. Cen., Am. Mer., Ant., Esp., Méx., Arg., Ur., …):
 *    https://dle.rae.es/docs/DLE-Edición-del-Tricentenario.pdf
 *  - RAE/ASALE, Nueva gramática de la lengua española (2009) va Gramática
 *    básica (2011) dagi so'z turkumlari — A. Delgado Torrico, «¿Determinante o
 *    pronombre? Las clases transversales en la Nueva Gramática…», marcoELE 22
 *    (2016), NGLE/GB iqtiboslari bilan (sustantivo, adjetivo, determinante,
 *    pronombre, verbo, adverbio, preposición, conjunción, interjección; artículo,
 *    demostrativos, posesivos, cuantificadores = determinantes):
 *    https://www.redalyc.org/journal/921/92153510005/92153510005.pdf
 *  - RAE, Glosario de términos gramaticales — «clase de palabras»,
 *    «clase transversal»: https://www.rae.es/gtg/clase-de-palabras
 *  - RAE, Ortografía (2010), «El seseo y el ceceo», «El yeísmo»:
 *    https://www.rae.es/ortografía/el-seseo-y-el-ceceo
 *    https://www.rae.es/ortografía/el-yeísmo
 *  - Universal Dependencies, UPOS: https://universaldependencies.org/u/pos/
 *
 * Qarorlar (bahsli joylar):
 *  - Turkumlar RAE Gramática básica (2011) dagi 9 tur: «artículo» alohida turkum
 *    emas, «determinante» ichida (NGLE: «los artículos, los demostrativos y los
 *    posesivos constituyen la clase de los determinantes»). DLE esa hali ham
 *    «art.» belgisini ishlatadi — «Tipo de determinante» kategoriyasida saqlandi.
 *  - shortTitle: DLE qisqartmalari (sust., adj., pron., adv., prep., conj.,
 *    interj.). «det.» va «v.» DLE ro'yxatida yo'q — umumiy grammatik
 *    qisqartmalar (DLE fe'lni turkum belgisi bilan emas, tr./intr./prnl. bilan
 *    beradi).
 *  - DLE 23 da ravish kichik turlari («t.», «m.», «cant.») va «defect.» belgisi
 *    olib tashlangan — shuning uchun bu yerda ham kiritilmadi.
 *  - Género DLE marcación bo'yicha 4 qiymat va mutually exclusive (har bir
 *    ma'noga DLE bitta belgi qo'yadi: m., f., m. y f., m. o f.).
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'sustantivo',
  'adjetivo',
  'determinante',
  'pronombre',
  'verbo',
  'adverbio',
  'preposición',
  'conjunción',
  'interjección',
];

const lang: LanguageSeed = {
  shortCode: 'es',
  title: 'Spanish',
  nativeTitle: 'Español',
  isRtl: false,

  partsOfSpeech: [
    {
      title: 'sustantivo',
      shortTitle: 'sust.',
      description:
        'Ot (nombre). Narsa, shaxs yoki tushuncha nomi; rod va songa ega. DLE da rod belgisi bilan beriladi (m., f.): piedra, bondad, casa.',
    },
    {
      title: 'adjetivo',
      shortTitle: 'adj.',
      description:
        'Sifat. Otning belgisini bildiradi va u bilan rod hamda sonda moslashadi: fértil, digital, alto – alta – altos.',
    },
    {
      title: 'determinante',
      shortTitle: 'det.',
      description:
        "Aniqlovchi so'z (determinante). Ot oldida kelib, uning ma'nosini aniqlaydi: artikllar (el, un), ko'rsatish (este), egalik (mi), miqdor (algún, tres). RAE (2011) bo'yicha artikl shu turkumga kiradi.",
    },
    {
      title: 'pronombre',
      shortTitle: 'pron.',
      description:
        "Olmosh. Otning o'rnida keladi yoki shaxs, narsani ko'rsatadi: tú, alguien, este, quien, nada.",
    },
    {
      title: 'verbo',
      shortTitle: 'v.',
      description:
        "Fe'l. Harakat, jarayon yoki holatni bildiradi; shaxs, son, zamon, mayl va aspekt bo'yicha tuslanadi. DLE da infinitivda va tr./intr./prnl. belgilari bilan beriladi: vivir, estar, hablar.",
    },
    {
      title: 'adverbio',
      shortTitle: 'adv.',
      description:
        "Ravish. O'zgarmas so'z; fe'l, sifat yoki boshqa ravishni aniqlaydi: antes, bien, lejos, abiertamente.",
    },
    {
      title: 'preposición',
      shortTitle: 'prep.',
      description:
        "Predlog. O'zgarmas so'z; o'zidan keyingi so'zni boshqa so'zga bog'laydi: con, desde, de, durante, para.",
    },
    {
      title: 'conjunción',
      shortTitle: 'conj.',
      description:
        "Bog'lovchi. So'z, birikma yoki gaplarni bog'laydi: y, o, pero, pues, aunque, que, porque.",
    },
    {
      title: 'interjección',
      shortTitle: 'interj.',
      description:
        "Undov. His-hayajon, chaqiriq yoki murojaatni ifodalaydigan o'zgarmas so'z: caramba, oh, eh, vaya.",
    },
  ],

  propertyCategories: [
    {
      title: 'Género',
      description:
        "Otning grammatik rodi — DLE belgilari bo'yicha. Har bir ma'noga bitta belgi qo'yiladi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['sustantivo'],
      properties: [
        {
          value: 'masculino',
          description: 'Muzakkar rod (m.): el libro, el día.',
        },
        {
          value: 'femenino',
          description: 'Muannas rod (f.): la casa, la mano.',
        },
        {
          value: 'masculino y femenino',
          description:
            "m. y f.: bir shaklli umumiy rodli otlar (el/la taxista, el/la testigo) va rod bo'yicha o'zgaruvchi otlar (niño, ña; profesor, ra). DLE 2014 gacha «com.».",
        },
        {
          value: 'masculino o femenino',
          description:
            "m. o f.: ikki rodda ham bir xil ma'noda ishlatiladigan otlar (el/la mar, el/la azúcar). DLE 2014 gacha «amb.» (ambiguo).",
        },
      ],
    },
    {
      title: 'Número',
      description:
        "Otning son jihatidan qo'llanishi (DLE: m. pl., f. pl.; U. m. en pl.).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['sustantivo'],
      properties: [
        {
          value: 'singular y plural',
          description:
            "Oddiy ot: birlik va ko'plik shakllari bor (casa – casas, papel – papeles).",
        },
        {
          value: 'invariable',
          description:
            "Ko'plikda shakli o'zgarmaydi: la/las crisis, el/los lunes, el/los tórax.",
        },
        {
          value: 'solo plural',
          description:
            "Faqat ko'plikda ishlatiladi (m. pl. / f. pl.): las afueras, los víveres, las nupcias.",
        },
        {
          value: 'solo singular',
          description:
            'Odatda faqat birlikda ishlatiladi: la sed, el caos, la salud.',
        },
      ],
    },
    {
      title: 'Conjugación',
      description:
        "Fe'lning infinitiv qo'shimchasiga ko'ra tuslanish turi. Har bir fe'l bitta turga kiradi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verbo'],
      properties: [
        {
          value: 'primera (-ar)',
          description:
            'Birinchi tuslanish: -ar bilan tugaydi: hablar, cantar, amar.',
        },
        {
          value: 'segunda (-er)',
          description:
            'Ikkinchi tuslanish: -er bilan tugaydi: comer, temer, ser.',
        },
        {
          value: 'tercera (-ir)',
          description:
            'Uchinchi tuslanish: -ir bilan tugaydi: vivir, partir, ir.',
        },
      ],
    },
    {
      title: 'Regularidad',
      description:
        "Fe'l tuslanishida o'zak va qo'shimchalar muntazammi (DLE: irreg., «Conjug. c. contar» kabi namuna bilan). Kemtik (defectivo) fe'llar — abolir, soler — DLE 23 da qavs ichida izohlanadi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verbo'],
      properties: [
        {
          value: 'regular',
          description:
            "To'g'ri fe'l: namunaviy tuslanishga to'liq amal qiladi: amar, temer, partir.",
        },
        {
          value: 'irregular',
          description:
            "Noto'g'ri fe'l (irreg.): o'zak yoki qo'shimchalarda o'zgarish bor: contar (cuento), tener, ir, ser.",
        },
      ],
    },
    {
      title: 'Transitividad y construcción',
      description:
        "Fe'lning DLE dagi grammatik belgilari (tr., intr., copulat., aux., impers.). Bir ma'noda bir nechtasi bo'lishi mumkin (U. t. c. intr. — «intransitiv sifatida ham ishlatiladi»).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['verbo'],
      properties: [
        {
          value: 'transitivo',
          description:
            "O'timli (tr.): to'g'ri to'ldiruvchi oladi: escribir una carta.",
        },
        {
          value: 'intransitivo',
          description:
            "O'timsiz (intr.): to'g'ri to'ldiruvchi olmaydi: dormir, llegar.",
        },
        {
          value: 'copulativo',
          description:
            "Bog'lama fe'l (copulat.): ot yoki sifat kesim bilan: ser, estar, parecer.",
        },
        {
          value: 'auxiliar',
          description:
            "Yordamchi fe'l (aux.): murakkab zamon yoki perifrazalar yasaydi: haber (he comido), ir a + inf.",
        },
        {
          value: 'impersonal',
          description:
            'Shaxssiz (impers.): egasiz ishlatiladi: llover, nevar, haber (hay).',
        },
      ],
    },
    {
      title: 'Uso pronominal',
      description:
        "Fe'lning qaytim olmoshi (me, te, se …) bilan qo'llanishi — DLE belgilari bo'yicha.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['verbo'],
      properties: [
        {
          value: 'pronominal',
          description:
            "Pronominal fe'l (prnl.): shu ma'noda faqat olmosh bilan: arrepentirse, quejarse, atreverse.",
        },
        {
          value: 'usado también como pronominal',
          description:
            'U. t. c. prnl.: asosiy shakldan tashqari pronominal shaklda ham ishlatiladi.',
        },
        {
          value: 'usado más como pronominal',
          description:
            "U. m. c. prnl.: ko'proq pronominal shaklda ishlatiladi.",
        },
      ],
    },
    {
      title: 'Tipo de determinante',
      description:
        "Determinant turi: artikllar va NGLE dagi «kesishgan» (transversal) sinflar — ko'rsatish, egalik, miqdor, so'roq, undov, nisbiy.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['determinante'],
      properties: [
        {
          value: 'artículo determinado',
          description:
            'Aniq artikl (art. deter., artículo definido): el, la, los, las, lo.',
        },
        {
          value: 'artículo indeterminado',
          description:
            'Noaniq artikl (art. indet., artículo indefinido): un, una, unos, unas.',
        },
        {
          value: 'demostrativo',
          description: "Ko'rsatish (dem.): este, ese, aquel.",
        },
        {
          value: 'posesivo',
          description: 'Egalik (poses.): mi, tu, su, nuestro.',
        },
        {
          value: 'numeral',
          description:
            "Sanoq son (miqdor ko'rsatkichi, cuantificador): dos, cien, mil.",
        },
        {
          value: 'indefinido',
          description:
            'Noaniq miqdor (indef., cuantificador): algún, ningún, varios, mucho, cada.',
        },
        {
          value: 'interrogativo',
          description: "So'roq (interrog.): ¿qué libro?, ¿cuántos días?",
        },
        {
          value: 'exclamativo',
          description: 'Undov (excl.): ¡qué suerte!, ¡cuánta gente!',
        },
        {
          value: 'relativo',
          description: 'Nisbiy (relat.): cuyo, cuya (el autor cuyo libro…).',
        },
      ],
    },
    {
      title: 'Tipo de pronombre',
      description:
        'Olmosh turi (NGLE; DLE: pron. person., pron. dem., pron. relat. …).',
      isMutuallyExclusive: true,
      partsOfSpeech: ['pronombre'],
      properties: [
        {
          value: 'personal',
          description:
            "Kishilik olmoshi (o'zlik shakllari bilan): yo, tú, él, me, se, sí.",
        },
        {
          value: 'demostrativo',
          description:
            "Ko'rsatish olmoshi: esto, eso, aquello, este (ko'rsatib).",
        },
        {
          value: 'posesivo',
          description: 'Egalik olmoshi: (el) mío, (la) tuya, (los) nuestros.',
        },
        {
          value: 'relativo',
          description: 'Nisbiy olmosh: que, quien, el cual.',
        },
        {
          value: 'interrogativo',
          description: "So'roq olmoshi: ¿qué?, ¿quién?, ¿cuál?",
        },
        { value: 'exclamativo', description: 'Undov olmoshi: ¡qué!, ¡cuánto!' },
        {
          value: 'indefinido',
          description:
            'Noaniq olmosh (cuantificador): alguien, nadie, algo, nada, todo.',
        },
      ],
    },
    {
      title: 'Tipo de conjunción',
      description:
        "Bog'lovchi turi (NGLE: coordinantes / subordinantes; UD: CCONJ / SCONJ).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['conjunción'],
      properties: [
        {
          value: 'coordinante',
          description:
            "Teng bog'lovchi: biriktiruv (copulat.: y, ni), ayiruv (disyunt.: o), zidlov (advers.: pero, sino).",
        },
        {
          value: 'subordinante',
          description:
            "Ergash bog'lovchi: que, porque, aunque (conc.), si (condic.), cuando.",
        },
      ],
    },
    {
      title: 'Registro',
      description:
        "DLE ning nutq darajasi va registr belgilari (marcas de nivel y registro). Belgilanmagan so'z — umumiy neytral til. Belgilar birga kelishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'culto',
          description:
            'Kitobiy, madaniy nutq (cult.): asosan yozma va rasmiy uslubda.',
        },
        {
          value: 'poético',
          description: "Poetik (poét.): asosan she'riyatda.",
        },
        {
          value: 'coloquial',
          description: "So'zlashuv (coloq.): kundalik norasmiy muloqotda.",
        },
        { value: 'popular', description: 'Oddiy xalq tili (pop.).' },
        {
          value: 'rural',
          description:
            'Qishloq nutqi (rur.): asosan qishloq joylarda ishlatiladi.',
        },
        {
          value: 'jergal',
          description:
            "Jargon (jerg.): ma'lum ijtimoiy yoki kasbiy guruh tili.",
        },
        {
          value: 'germanía',
          description:
            "Germaniya (germ.): XVI–XVII asrlardagi o'g'rilar va jinoyatchilar argosi.",
        },
        {
          value: 'infantil',
          description:
            'Bolalar tili (infant.): bolalar yoki ular bilan gaplashganda.',
        },
        { value: 'vulgar', description: "Behayo, qo'pol (vulg.)." },
        {
          value: 'malsonante',
          description: "Haqoratli, odobsiz eshitiladigan so'z (malson.).",
        },
      ],
    },
    {
      title: 'Valoración e intención',
      description:
        "So'zlovchining munosabati yoki niyatini ko'rsatuvchi DLE belgilari.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        { value: 'despectivo', description: 'Kamsituvchi (despect.).' },
        { value: 'peyorativo', description: 'Salbiy baho beruvchi (peyor.).' },
        { value: 'irónico', description: 'Kinoyali (irón.).' },
        { value: 'festivo', description: 'Hazil-mutoyiba tarzida (fest.).' },
        {
          value: 'eufemismo',
          description: 'Evfemizm (eufem.): noxush narsani yumshatib aytish.',
        },
        {
          value: 'afectivo',
          description: 'Mehr-muhabbat, his bilan (afect.).',
        },
      ],
    },
    {
      title: 'Vigencia',
      description:
        "So'z yoki ma'noning zamonda faolligi (DLE 23: «ant.» olib tashlangan, faqat «desus.» va «p. us.» qoldirilgan). Bir ma'noda faqat bittasi.",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'desusado',
          description:
            'Eskirgan (desus.): 1900-yildan oldin ishlatilishdan chiqqan.',
        },
        {
          value: 'poco usado',
          description:
            'Kam ishlatiladigan (p. us.): 1900-yildan keyin juda kam uchraydi.',
        },
      ],
    },
    {
      title: 'Variedad geográfica',
      description:
        'DLE ning geografik belgilari. «Am.» — kamida 14 Amerika mamlakatida qayd etilgan; «Am. Mer.», «Am. Cen.», «Ant.» — mos ravishda Janubiy Amerika (9), Markaziy Amerika (6) va Antil orollari (3) mamlakatlari.',
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'España',
          description:
            'Ispaniyada ishlatiladi (Esp.): ordenador («kompyuter»).',
        },
        {
          value: 'América',
          description:
            'Lotin Amerikasining kamida 14 mamlakatida (Am.): manejar («mashina haydamoq»).',
        },
        {
          value: 'América Central',
          description: 'Markaziy Amerika mamlakatlarida (Am. Cen.).',
        },
        {
          value: 'América Meridional',
          description: 'Janubiy Amerika mamlakatlarida (Am. Mer.).',
        },
        {
          value: 'Antillas',
          description:
            'Antil orollarida — Kuba, Dominikan Respublikasi, Puerto-Riko (Ant.).',
        },
        { value: 'México', description: 'Meksikada (Méx.).' },
        { value: 'Argentina', description: 'Argentinada (Arg.).' },
        { value: 'Uruguay', description: 'Urugvayda (Ur.).' },
        { value: 'Chile', description: 'Chilida (Chile).' },
        { value: 'Colombia', description: 'Kolumbiyada (Col.).' },
        { value: 'Cuba', description: 'Kubada (Cuba).' },
        { value: 'Perú', description: 'Peruda (Perú).' },
        { value: 'Venezuela', description: 'Venesuelada (Ven.).' },
        {
          value: 'Estados Unidos',
          description: 'AQShdagi ispan tilida (EE. UU.).',
        },
        {
          value: 'Andalucía',
          description: 'Ispaniyaning Andalusiya mintaqasida (And.).',
        },
        { value: 'Canarias', description: 'Kanar orollarida (Can.).' },
      ],
    },
  ],

  pronunciationCategories: [
    {
      title: 'España (peninsular)',
      description:
        'Ispaniyaning markaziy-shimoliy standart talaffuzi: z/c (e, i oldida) [θ] va s [s] farqlanadi (distinción): casa [ˈkasa] – caza [ˈkaθa]. Yeísmo keng tarqalgan.',
    },
    {
      title: 'América Latina',
      description:
        "Lotin Amerikasi umumiy me'yori: seseo — z/c va s bir xil [s] talaffuz qilinadi (casa = caza [ˈkasa]); yeísmo (ll = y). RAE seseo va yeísmoni madaniy me'yorga to'liq mos deb hisoblaydi. Kanar orollari va Andalusiyaning bir qismida ham seseo.",
    },
  ],
};

export default lang;
