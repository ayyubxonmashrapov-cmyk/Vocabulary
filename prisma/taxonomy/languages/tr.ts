/**
 * Turk tili (tr) taksonomiyasi.
 *
 * Manbalar (2026-12 da tekshirilgan):
 *  - Türk Dil Kurumu, Güncel Türkçe Sözlük (GTS): https://sozluk.gov.tr/
 *    Rasmiy API orqali o'nlab maqolalar tekshirildi (https://sozluk.gov.tr/gts?ara=…):
 *    · turkum belgilari (ozelliklerListe, tur=3): isim «a.», sıfat «sf.»,
 *      zarf «zf.», zamir «zm.», edat «e.», bağlaç «bağ.», ünlem «ünl.»,
 *      yardımcı fiil «yar.», nesnesiz «nsz.», fe'l to'ldiruvchisi «-i», «-e»,
 *      «-de», «-den», «-le»;
 *    · qo'llanish belgilari (tur=4): mecaz «mec.», argo, ağızlardan «ağz.»,
 *      eskimiş «esk.», teklifsiz konuşmada «tkz.», kaba konuşmada «kaba»,
 *      alay yollu «alay», hakaret yollu «hkr.», şaka yollu «şaka»;
 *    · kelib chiqish (lisan): Arapça «Ar.», Farsça «Far.», Fransızca «Fr.»,
 *      İngilizce «İng.», İtalyanca «İt.», Rumca «Rum.», Almanca, Yunanca,
 *      Rusça, İspanyolca, Ermenice, Moğolca, Sırpça;
 *    · atamalar ta'riflari (dil bilgisi): isim/ad, sıfat/ön ad, zamir/adıl,
 *      zarf/belirteç, fiil/eylem, edat/ilgeç, bağlaç, ünlem; özel ad, cins adı,
 *      somut ad, soyut ad, topluluk adı; niteleme/belirtme/işaret/sayı/soru/
 *      belirsizlik sıfatı; kişi/dönüşlülük/işaret/soru/belirsizlik zamiri;
 *      zaman/yer/yön/soru zarfı; etken/edilgen/dönüşlü/işteş/ettirgen fiil,
 *      geçişli, geçişsiz, oldurgan; kök (basit), türemiş, birleşik kelime;
 *      ölçünlü dil.
 *  - MEB (Ordu İl Millî Eğitim Müdürlüğü ölçme-değerlendirme), «Fiilde Çatı»
 *    konu anlatımı (Nesnesine göre: geçişli, geçişsiz, oldurgan, ettirgen;
 *    Öznesine göre: etken, edilgen, dönüşlü, işteş):
 *    https://orduodm.meb.gov.tr/meb_iys_dosyalar/2022_01/31110043_FYYLDE_CATI-konu.pdf
 *  - Ankara Üniversitesi açık ders, sözlükbilim (sözcük türü kısaltmaları:
 *    a./is. ad, zm. adıl/zamir, zf. belirteç/zarf, e. ilgeç/edat, bağ., ünl.):
 *    https://acikders.ankara.edu.tr/mod/resource/view.php?id=12663
 *  - Universal Dependencies, UPOS: https://universaldependencies.org/u/pos/
 *
 * Qarorlar (bahsli joylar):
 *  - 8 ta an'anaviy sözcük türü (TDK/MEB). Sonlar alohida turkum emas —
 *    turk an'anasida «sayı sıfatı» (sıfat ichida).
 *  - Turkum nomlari TDK GTS dagidek (isim, sıfat, zamir, zarf, fiil, edat …);
 *    sof turkcha muqobillari (ad, ön ad, adıl, belirteç, eylem, ilgeç) izohda.
 *  - fiil uchun TDK GTS alohida turkum belgisini qo'ymaydi (fe'l -mak/-mek
 *    masdaridan va «-i», «nsz.» belgilaridan taniladi); «f.» — odatiy qisqartma.
 *  - «halk ağzında (hlk.)» o'rniga GTS hozir «ağızlardan (ağz.)» ishlatadi.
 *  - «ilgi zamiri (-ki)» va zarfning «durum», «miktar» turlari — MEB maktab
 *    grammatikasi (TDK «zarf» ta'rifida: zaman, durum, yer, ölçü, soru).
 */
import type { LanguageSeed } from '../types';

const ALL_POS = [
  'isim',
  'sıfat',
  'zamir',
  'zarf',
  'fiil',
  'edat',
  'bağlaç',
  'ünlem',
];

const lang: LanguageSeed = {
  shortCode: 'tr',
  title: 'Turkish',
  nativeTitle: 'Türkçe',
  isRtl: false,

  partsOfSpeech: [
    {
      title: 'isim',
      shortTitle: 'a.',
      description:
        "Ot (ad). Narsa, shaxs, tushuncha nomi; kelishik, son va egalik qo'shimchalarini oladi: kitap, Ankara, sevgi. TDK lug'atida «a.» (ad) deb belgilanadi.",
    },
    {
      title: 'sıfat',
      shortTitle: 'sf.',
      description:
        "Sifat (ön ad). Ot oldida kelib, uni belgi, miqdor, o'rin, tartib jihatdan aniqlaydi: beyaz (ev), güzel (çocuk), beş (gün), bu (kitap). Turk an'anasida sonlar ham shu turkumda (sayı sıfatı).",
    },
    {
      title: 'zamir',
      shortTitle: 'zm.',
      description:
        "Olmosh (adıl). Kishi, o'zlik, ko'rsatish, so'roq va noaniqlik ma'nosi bilan otning o'rnida keladi: ben, sen, kendim, bu, kim, herkes.",
    },
    {
      title: 'zarf',
      shortTitle: 'zf.',
      description:
        "Ravish (belirteç). Fe'l, sifat yoki boshqa ravishning ma'nosini zamon, holat, o'rin, miqdor va so'roq jihatidan aniqlaydi: yarın, hızlı, içeri, çok, nasıl.",
    },
    {
      title: 'fiil',
      shortTitle: 'f.',
      description:
        "Fe'l (eylem). Harakat, jarayon yoki holatni bildiradi; zamon va mayl bo'yicha tuslanadi, -ma-/-me- bilan inkor shakli yasaladi. Lug'atda masdar shaklida: gelmek, okumak, sevmek.",
    },
    {
      title: 'edat',
      shortTitle: 'e.',
      description:
        "Ko'makchi (ilgeç). O'zi bilan kelgan so'zlar orasida munosabat o'rnatadi, ma'nosi faqat birikmada aniqlanadi: gibi, için, ile, göre, kadar.",
    },
    {
      title: 'bağlaç',
      shortTitle: 'bağ.',
      description:
        "Bog'lovchi. Teng vazifadagi so'z yoki gaplarni bir-biriga bog'laydi: ve, veya, ama, çünkü, ki, de/da.",
    },
    {
      title: 'ünlem',
      shortTitle: 'ünl.',
      description:
        "Undov. Quvonch, og'riq, qo'rquv, hayrat kabi his-tuyg'ularni yoki chaqiriqni ifodalaydi: ah, oh, eyvah, hey.",
    },
  ],

  propertyCategories: [
    {
      title: 'İsim türü (verilişine göre)',
      description:
        "Otning narsalarga berilishiga ko'ra turi: atoqli yoki turdosh ot.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['isim'],
      properties: [
        {
          value: 'özel isim',
          description:
            'Atoqli ot (özel ad): yagona shaxs, joy yoki narsa nomi, bosh harf bilan yoziladi: Ahmet, Ankara, Kızılırmak.',
        },
        {
          value: 'cins isim',
          description:
            'Turdosh ot (cins adı): bir turdagi barcha narsalarning umumiy nomi: kedi, nehir, düşünce.',
        },
      ],
    },
    {
      title: 'İsim türü (niteliğine göre)',
      description:
        "Otning ifodalagan narsaning tabiatiga ko'ra turi: aniq yoki mavhum.",
      isMutuallyExclusive: true,
      partsOfSpeech: ['isim'],
      properties: [
        {
          value: 'somut isim',
          description:
            'Aniq ot (somut ad): besh sezgidan biri bilan idrok qilinadigan narsa nomi: ev, deniz, ışık, ses.',
        },
        {
          value: 'soyut isim',
          description:
            'Mavhum ot (soyut ad): faqat aql bilan idrok qilinadigan narsa nomi: akıl, hayal, sevgi, ülkü.',
        },
      ],
    },
    {
      title: 'İsim türü (sayısına göre)',
      description:
        'Otning son jihatdan turi (MEB maktab grammatikasi; TDK: teklik, çokluk, topluluk adı).',
      isMutuallyExclusive: true,
      partsOfSpeech: ['isim'],
      properties: [
        {
          value: 'tekil',
          description: 'Birlik (teklik): bitta narsani bildiradi: öğrenci, ev.',
        },
        {
          value: 'çoğul',
          description:
            "Ko'plik (çokluk): ko'plik shaklidagi lug'at birligi (TDK «çoğul» belgisi): baklagiller.",
        },
        {
          value: 'topluluk ismi',
          description:
            "Jamlovchi ot (topluluk adı): ko'p narsadan iborat birlikni bildiradi: ordu, orman, sınıf, sürü.",
        },
      ],
    },
    {
      title: 'Sıfat türü',
      description:
        'Sifat turi: niteleme sıfatı yoki belirtme sıfatlari (işaret, sayı, belgisiz, soru).',
      isMutuallyExclusive: true,
      partsOfSpeech: ['sıfat'],
      properties: [
        {
          value: 'niteleme sıfatı',
          description:
            'Sifatlovchi sifat: otni holat, shakl, rang jihatidan tavsiflaydi: güzel, kırmızı, büyük.',
        },
        {
          value: 'işaret sıfatı',
          description:
            "Ko'rsatish sifati (gösterme sıfatı): bu kitap, şu adam, o çocuk.",
        },
        {
          value: 'sayı sıfatı',
          description:
            'Son sifati: miqdor, tartib, taqsim jihatdan aniqlaydi: üç, üçüncü, üçer, yarım.',
        },
        {
          value: 'belgisiz sıfat (belirsizlik sıfatı)',
          description:
            'Noaniqlik sifati: otni taxminiy aniqlaydi: bazı, birkaç, her, birçok.',
        },
        {
          value: 'soru sıfatı',
          description: "So'roq sifati: hangi ev?, kaç gün?, nasıl bir adam?",
        },
      ],
    },
    {
      title: 'Zamir türü',
      description:
        "Olmosh turi (TDK «zamir» ta'rifi va MEB maktab grammatikasi).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['zamir'],
      properties: [
        {
          value: 'kişi zamiri',
          description:
            'Kishilik olmoshi (şahıs zamiri): ben, sen, o, biz, siz, onlar.',
        },
        {
          value: 'dönüşlülük zamiri',
          description:
            "O'zlik olmoshi: ishning bajaruvchiga qaytishini bildiradi: kendi, kendim, kendisi.",
        },
        {
          value: 'işaret zamiri',
          description:
            "Ko'rsatish olmoshi (gösterme zamiri): bu, şu, o, bunlar, öyleleri.",
        },
        {
          value: 'belgisiz zamir (belirsizlik zamiri)',
          description:
            'Noaniqlik olmoshi: bazısı, birkaçı, herkes, biri, hiçbiri.',
        },
        {
          value: 'soru zamiri',
          description: "So'roq olmoshi: kim?, ne?, hangisi?, kaçı?",
        },
        {
          value: 'ilgi zamiri (-ki)',
          description:
            "Nisbiy olmosh -ki qo'shimchasi (MEB): benimki, seninki, bizimki.",
        },
      ],
    },
    {
      title: 'Zarf türü',
      description:
        "Ravish turi (TDK «zarf» ta'rifi: zamon, holat, o'rin, o'lchov, so'roq).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['zarf'],
      properties: [
        {
          value: 'durum zarfı',
          description:
            'Holat (tarz) ravishi: hızlı, yavaş, güzel, böyle (nasıl?).',
        },
        {
          value: 'zaman zarfı',
          description:
            'Payt ravishi: yarın, şimdi, sabahleyin, hâlâ (ne zaman?).',
        },
        {
          value: 'yer-yön zarfı',
          description:
            "O'rin-yo'nalish ravishi: içeri, dışarı, yukarı, aşağı, geri (nereye?).",
        },
        {
          value: 'miktar zarfı',
          description:
            'Miqdor-daraja ravishi (azlık-çokluk): çok, az, en, daha, pek (ne kadar?).',
        },
        {
          value: 'soru zarfı',
          description: "So'roq ravishi: nasıl?, niçin?, ne zaman?, ne kadar?",
        },
      ],
    },
    {
      title: 'Çatı (öznesine göre)',
      description:
        "Fe'l nisbati — egaga munosabati bo'yicha (MEB «Fiilde Çatı»). Bitta fe'l turli ma'nolarda turli nisbatda bo'lishi mumkin (yıkanmak: 1. edilgen, 2. dönüşlü).",
      isMutuallyExclusive: true,
      partsOfSpeech: ['fiil'],
      properties: [
        {
          value: 'etken',
          description:
            "Aniq nisbat: ishni haqiqiy ega bajaradi, nisbat qo'shimchasi olmaydi: kurmak, bilmek.",
        },
        {
          value: 'edilgen',
          description:
            "Majhul nisbat: o'timli fe'lga -l-/-n- qo'shiladi, haqiqiy ega noma'lum: yazılmak, okunmak, tanınmak.",
        },
        {
          value: 'dönüşlü',
          description:
            "O'zlik nisbati: ish egasining o'ziga qaytadi, ko'pincha -n- (ba'zan -l-, -ş-): sevinmek, yıkanmak, giyinmek.",
        },
        {
          value: 'işteş',
          description:
            "Birgalik nisbati: ishni bir necha ega birga yoki o'zaro qiladi, -ş- bilan: gülüşmek, öpüşmek, uçuşmak.",
        },
      ],
    },
    {
      title: 'Çatı (nesnesine göre)',
      description:
        "Fe'lning to'ldiruvchiga munosabati (MEB «Fiilde Çatı»). Oldurgan va ettirgen fe'llar bir vaqtda geçişli ham, shuning uchun bir nechta qiymat tanlash mumkin. TDK lug'atida o'timsiz fe'llar «nsz.» (nesnesiz) deb belgilanadi.",
      isMutuallyExclusive: false,
      partsOfSpeech: ['fiil'],
      properties: [
        {
          value: 'geçişli',
          description:
            "O'timli: vositasiz to'ldiruvchi oladi: sevmek, görmek, içmek.",
        },
        {
          value: 'geçişsiz',
          description:
            "O'timsiz (nsz.): to'ldiruvchi olmaydi: gülmek, ağlamak, düşmek, gitmek.",
        },
        {
          value: 'oldurgan',
          description:
            "O'timsiz fe'l -t, -dır, -r kabi qo'shimcha bilan o'timliga aylangan: ölmek → öldürmek, uçmak → uçurmak.",
        },
        {
          value: 'ettirgen',
          description:
            "Orttirma: o'timli fe'l -dır-, -t-, -r- bilan ishni boshqaga bajartirishni bildiradi: yazdırmak, içirmek, söyletmek.",
        },
      ],
    },
    {
      title: 'İstediği hâl eki',
      description:
        "Fe'l (va ko'makchi) o'zidan oldingi otning qaysi kelishikda bo'lishini talab qiladi. TDK lug'atida fe'l ma'nolari «-i», «-e», «-de», «-den», «-le» bilan belgilanadi; bitta ma'noda bir nechtasi bo'lishi mumkin (gelmek: -e, -den).",
      isMutuallyExclusive: false,
      partsOfSpeech: ['fiil', 'edat'],
      properties: [
        {
          value: '-i (belirtme hâli)',
          description: 'Tushum kelishigi: (bir şeyi) görmek, anlamak.',
        },
        {
          value: '-e (yönelme hâli)',
          description:
            "Jo'nalish kelishigi: (bir yere) gelmek, (bir şeye) göre, (bir yere) kadar.",
        },
        {
          value: '-de (bulunma hâli)',
          description: "O'rin-payt kelishigi: (bir yerde) bulunmak.",
        },
        {
          value: '-den (ayrılma hâli)',
          description:
            'Chiqish kelishigi: (bir yerden) gelmek, (bir şeyden) dolayı.',
        },
        {
          value: '-le (vasıta hâli)',
          description:
            'Birgalik-vosita: (biriyle) görüşmek, konuşmak, sevişmek.',
        },
      ],
    },
    {
      title: 'Yapı',
      description:
        "So'zning tuzilishi (TDK: kök kelime, türemiş kelime, birleşik kelime).",
      isMutuallyExclusive: true,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'basit (kök)',
          description:
            "Sodda so'z (kök kelime): kichikroq ma'noli qismga bo'linmaydi: baş, ev, gel-, inek.",
        },
        {
          value: 'türemiş',
          description:
            "Yasama so'z: o'zakka so'z yasovchi qo'shimcha qo'shilgan: gezi, görgü, gözlük, verim.",
        },
        {
          value: 'birleşik',
          description:
            "Qo'shma so'z: bir necha so'zdan yangi tushuncha: hanımeli, ateşkes, yer çekimi, hasta olmak.",
        },
      ],
    },
    {
      title: 'Kullanım',
      description:
        "TDK Güncel Türkçe Sözlük qo'llanish belgilari (ma'no qaysi nutqda yoki qanday munosabat bilan ishlatiladi). Bir ma'noda bir nechta belgi bo'lishi mumkin (haspa: alay yollu, şaka yollu).",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'mecaz',
          description:
            "Ko'chma ma'no (mec.): o'xshatish yoki aloqadorlik asosida asl ma'nodan boshqa ma'noda: cadı («yovuz ayol»).",
        },
        {
          value: 'argo',
          description:
            "Argo: hamma joyda ishlatilmaydigan yoki ishlatilmasligi kerak bo'lgan ko'cha nutqi so'zi: hıyar («tarbiyasiz»).",
        },
        {
          value: 'ağızlardan',
          description:
            'Sheva (ağz.): yozma tilga kirmagan mahalliy shevalardan olingan (eski nashrlarda «hlk.»): okumak («taklif qilmoq»).',
        },
        {
          value: 'eskimiş',
          description:
            'Eskirgan (esk.): hozirgi tilda deyarli ishlatilmaydi: abdal («darvesh»), efendi (ism ortidan unvon).',
        },
        {
          value: 'teklifsiz konuşmada',
          description:
            'Samimiy-norasmiy nutqda (tkz.): yaqinlar orasida: ayol, çakmak («fahmlamoq»).',
        },
        { value: 'kaba konuşmada', description: "Qo'pol nutqda (kaba): lan." },
        {
          value: 'alay yollu',
          description:
            'Masxara tarzida (alay): kodaman («katta amaldor, boy»).',
        },
        { value: 'hakaret yollu', description: 'Haqorat tarzida (hkr.).' },
        { value: 'şaka yollu', description: 'Hazil tarzida (şaka): haspa.' },
      ],
    },
    {
      title: 'Köken',
      description:
        "So'zning kelib chiqishi — TDK lug'atidagi til ko'rsatkichi (bevosita o'zlashtirilgan manba til). Duragay (melez) so'zlarda bir nechta til bo'lishi mumkin.",
      isMutuallyExclusive: false,
      partsOfSpeech: ALL_POS,
      properties: [
        {
          value: 'Türkçe',
          description:
            "Turkiy (o'z) so'z; TDK lug'atida til ko'rsatilmaydi: ekmek, okul, ışık.",
        },
        { value: 'Arapça', description: 'Arabcha (Ar.): kitap, kalem, hayat.' },
        {
          value: 'Farsça',
          description: 'Forscha (Far.): bahçe, pencere, dert.',
        },
        {
          value: 'Fransızca',
          description: 'Fransuzcha (Fr.): otobüs, telefon, istasyon.',
        },
        {
          value: 'İtalyanca',
          description: 'Italyancha (İt.): tiyatro, iskele, salam.',
        },
        { value: 'İngilizce', description: 'Inglizcha (İng.): futbol.' },
        { value: 'Almanca', description: 'Nemischa: şalter.' },
        {
          value: 'Rumca',
          description:
            'Rumcha (Rum.) — Anatoliya va Istanbul yunonlari tili: domates, kilise, papaz.',
        },
        { value: 'Yunanca', description: 'Yunoncha: idea.' },
        { value: 'Rusça', description: 'Ruscha: semaver.' },
        { value: 'İspanyolca', description: 'Ispancha: palavra.' },
        { value: 'Ermenice', description: 'Armancha: avanak.' },
        { value: 'Moğolca', description: "Mo'g'ulcha: kurultay." },
        { value: 'Sırpça', description: 'Serbcha: kral.' },
      ],
    },
  ],

  pronunciationCategories: [
    {
      title: 'İstanbul Türkçesi (standart)',
      description:
        "Turk tilining standart talaffuzi — Istanbul madaniy nutqiga asoslangan ölçünlü dil (TDK: hudud va ijtimoiy qatlam izi bo'lmagan umumiy me'yor). TDK lug'atidagi talaffuz izohlari (masalan, ah [a:h]) shu me'yorda.",
    },
  ],
};

export default lang;
