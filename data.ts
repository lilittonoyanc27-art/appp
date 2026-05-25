import { WordItem, PronunciationRule } from './types';

export const PRONUNCIATION_RULES: PronunciationRule[] = [
  {
    id: 'rule_c_soft',
    letter: 'C (+ E, I)',
    title: {
      ru: 'Буква C перед E и I',
      hy: 'C տառը E և I-ից առաջ'
    },
    explanation: {
      ru: 'Перед гласными E и I читается как русский звук [С] (в Латинской Америке) или межзубный [Th] (в Испании, как в английском think).',
      hy: 'E և I ձայնավորներից առաջ արտասանվում է որպես հայերեն [Ս] (Լատինական Ամերիկայում) կամ միջատամնային [Th] (Իսպանիայում, ինչպես անգլերեն think-ում):'
    },
    exampleWord: 'cielo',
    exampleTranslation: {
      ru: 'небо [сьело]',
      hy: 'երկինք [սյելո]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_c_hard',
    letter: 'C (+ A, O, U)',
    title: {
      ru: 'Буква C перед A, O, U',
      hy: 'C տառը A, O, U-ից առաջ'
    },
    explanation: {
      ru: 'Перед гласными A, O, U и согласными читается твердо как русский звук [К].',
      hy: 'A, O, U ձայնավորներից և բաղաձայններից առաջ արտասանվում է որպես հայերեն կոշտ [Կ]:'
    },
    exampleWord: 'casa',
    exampleTranslation: {
      ru: 'дом [каса]',
      hy: 'տուն [կասա]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_ch',
    letter: 'CH',
    title: {
      ru: 'Буквосочетание CH',
      hy: 'CH տառակապակցությունը'
    },
    explanation: {
      ru: 'Всегда произносится мягко, близко к русскому звуку [Ч] или армянскому [Չ].',
      hy: 'Միշտ արտասանվում է փափուկ՝ հայերեն [Չ] կամ [Ճ] հնչյունին մոտ:'
    },
    exampleWord: 'chocolate',
    exampleTranslation: {
      ru: 'шоколад [чоколатэ]',
      hy: 'շոկոլադ [չոկոլատե]'
    },
    soundCategory: 'combination'
  },
  {
    id: 'rule_g_soft',
    letter: 'G (+ E, I)',
    title: {
      ru: 'Буква G перед E и I',
      hy: 'G տառը E և I-ից առաջ'
    },
    explanation: {
      ru: 'Перед гласными E и I читается как хриплый звук [Х] (похож на армянский [Խ] или русский [Х] в слове "хорошо").',
      hy: 'E և I ձայնավորներից առաջ արտասանվում է որպես խռպոտ [Խ] (ինչպես հայերեն "խնձոր" բառում):'
    },
    exampleWord: 'gente',
    exampleTranslation: {
      ru: 'люди [хэнтэ]',
      hy: 'մարդիկ [խենտե]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_g_hard',
    letter: 'G (+ A, O, U)',
    title: {
      ru: 'Буква G перед A, O, U',
      hy: 'G տառը A, O, U-ից առաջ'
    },
    explanation: {
      ru: 'Перед A, O, U и согласными произносится твердо как русский [Г] или армянский [Գ].',
      hy: 'A, O, U ձայնավորներից և բաղաձայններից առաջ արտասանվում է որպես հայերեն [Գ]:'
    },
    exampleWord: 'gato',
    exampleTranslation: {
      ru: 'кот [гато]',
      hy: 'կատու [գատո]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_gu',
    letter: 'GU (+ E, I)',
    title: {
      ru: 'Буквосочетания GUE / GUI',
      hy: 'GUE / GUI տառակապակցությունները'
    },
    explanation: {
      ru: 'Буква U в этих сочетаниях не читается, они произносятся как твердые [ГЕ] и [ГИ]. Но если над U стоят точки (GÜE), то U читается как [В/У].',
      hy: 'Այս կապակցություններում U տառը չի կարդացվում. արտասանվում են [ԳԵ] և [ԳԻ]: Բայց եթե U-ի վրա կետեր կան (GÜE), ապա U-ն կարդացվում է որպես [Վ/Ու]:'
    },
    exampleWord: 'guitarra',
    exampleTranslation: {
      ru: 'гитара [гитарра]',
      hy: 'կիթառ [գիտառռա]'
    },
    soundCategory: 'combination'
  },
  {
    id: 'rule_h',
    letter: 'H',
    title: {
      ru: 'Немая буква H',
      hy: 'Համր H տառը'
    },
    explanation: {
      ru: 'Буква H в испанском языке абсолютно ВСЕГДА немая и никогда не произносится.',
      hy: 'Իսպաներենում H տառը ԲԱՑԱՐՁԱԿԱՊԵՍ միշտ համր է և երբեք չի արտասանվում:'
    },
    exampleWord: 'hola',
    exampleTranslation: {
      ru: 'привет [ола]',
      hy: 'ողջույն [ոլա]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_j',
    letter: 'J',
    title: {
      ru: 'Буква J (jota)',
      hy: 'J տառը (Խոտա)'
    },
    explanation: {
      ru: 'Всегда произносится как отчетливый хриплый звук [Х], глубокий как армянский [Խ].',
      hy: 'Միշտ արտասանվում է որպես հստակ խռպոտ [Խ] հնչյուն, ինչպես հայերեն [Խ]-ն:'
    },
    exampleWord: 'jardín',
    exampleTranslation: {
      ru: 'сад [хардин]',
      hy: 'այգի [խարդին]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_ll',
    letter: 'LL',
    title: {
      ru: 'Двойная буква LL',
      hy: 'Կրկնակի LL տառը'
    },
    explanation: {
      ru: 'Произносится как мягкий согласный [Й] (в некоторых странах Латинской Америки — как мягкий [Ж] или [Ш]).',
      hy: 'Արտասանվում է որպես փափուկ [Յ] հնչյուն (կամ որոշ երկրներում՝ փափուկ [Ժ] կամ [Շ]):'
    },
    exampleWord: 'llave',
    exampleTranslation: {
      ru: 'ключ [йавэ]',
      hy: 'բանալի [յավե]'
    },
    soundCategory: 'combination'
  },
  {
    id: 'rule_n_tilde',
    letter: 'Ñ',
    title: {
      ru: 'Буква Ñ',
      hy: 'Ñ տառը (նյո)'
    },
    explanation: {
      ru: 'Мягкий носовой звук, похожий на русский [НЬ] в слове "конь" или сочетание [нье/нья].',
      hy: 'Փափուկ քթային հնչյուն, որը նման է հայերեն [ՆՅ] հնչյունին (ինչպես "կանյոն" բառում):'
    },
    exampleWord: 'niño',
    exampleTranslation: {
      ru: 'мальчик, ребенок [ниньо]',
      hy: 'տղա, երեխա [նինյո]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_q',
    letter: 'Q',
    title: {
      ru: 'Буква Q (+ U)',
      hy: 'Q տառը (+ U)'
    },
    explanation: {
      ru: 'Используется только в сочетаниях QUE [кэ] и QUI [ки]. Буква U после Q никогда не читается.',
      hy: 'Օգտագործվում է միայն QUE [կե] և QUI [կի] կապակցություններում: Q-ից հետո U տառն երբեք չի կարդացվում:'
    },
    exampleWord: 'queso',
    exampleTranslation: {
      ru: 'сыр [кэсо]',
      hy: 'պանիր [կեսո]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_r_rr',
    letter: 'R / RR',
    title: {
      ru: 'Звук R и RR',
      hy: 'R և RR հնչյունները'
    },
    explanation: {
      ru: 'Одиночная R в середине слова — мягкий [Р]. Двойная RR (а также одиночная R в начале слова) произносится раскатисто и твердо — [РРР].',
      hy: 'Բառամիջում մեկ R տառը փափուկ [Ր] է: Կրկնակի RR-ն (և մեկ R-ը բառասկզբում) արտասանվում է կոպիտ, թրթռացող [Ռ] (ինչպես հայերեն [Ռ]):'
    },
    exampleWord: 'perro',
    exampleTranslation: {
      ru: 'собака [пэрро]',
      hy: 'շուն [պեռռո]'
    },
    soundCategory: 'combination'
  },
  {
    id: 'rule_v',
    letter: 'V',
    title: {
      ru: 'Буква V',
      hy: 'V տառը'
    },
    explanation: {
      ru: 'В испанском языке звуки [B] и [V] практически не различаются. Буква V произносится близко к русскому/армянскому губному [Б].',
      hy: 'Իսպաներենում [B] և [V] տառերը արտասանվում են գրեթե նույն կերպ. V տառը արտասանվում է հայերեն [Բ] հնչյունին շատ մոտ:'
    },
    exampleWord: 'vaca',
    exampleTranslation: {
      ru: 'корова [бака]',
      hy: 'կով [բակա]'
    },
    soundCategory: 'consonant'
  },
  {
    id: 'rule_z',
    letter: 'Z',
    title: {
      ru: 'Буква Z',
      hy: 'Z տառը'
    },
    explanation: {
      ru: 'В Испании произносится как межзубный согласный [Th] (как в английском "think"), в Латинской Америке — абсолютно так же, как русский [С].',
      hy: 'Իսպանայում արտասանվում է որպես միջատամնային [Th] (անգլերեն "think"), իսկ Լատինական Ամերիկայում՝ սովորական հայերեն [Ս] հնչյունի պես:'
    },
    exampleWord: 'zapato',
    exampleTranslation: {
      ru: 'обувь, ботинок [сапато]',
      hy: 'կոշիկ [սապատո]'
    },
    soundCategory: 'consonant'
  }
];

export const VOCABULARY_ITEMS: WordItem[] = [
  // --- FAMILY (Семья / Ընտանիք) ---
  {
    id: 'fam_padre',
    spanish: 'padre',
    phonetics: '[па́дрэ]',
    translation: {
      ru: 'отец / папа',
      hy: 'հայր / հայրիկ'
    },
    example: 'Mi padre es una persona muy trabajadora.',
    exampleTranslation: {
      ru: 'Мой отец — очень трудолюбивый человек.',
      hy: 'Հայրս շատ աշխատասեր մարդ է:'
    },
    category: 'family'
  },
  {
    id: 'fam_madre',
    spanish: 'madre',
    phonetics: '[ма́дрэ]',
    translation: {
      ru: 'мать / мама',
      hy: 'մայր / մայրիկ'
    },
    example: 'Mi madre cocina deliciosa comida española.',
    exampleTranslation: {
      ru: 'Моя мама готовит вкусную испанскую еду.',
      hy: 'Մայրս համեղ իսպանական ուտելիք է պատրաստում:'
    },
    category: 'family'
  },
  {
    id: 'fam_hijo',
    spanish: 'hijo',
    phonetics: '[и́хо]',
    translation: {
      ru: 'сын',
      hy: 'որդի / տղա'
    },
    example: 'El hijo de Pedro tiene cinco años.',
    exampleTranslation: {
      ru: 'Сыну Педро пять лет.',
      hy: 'Պեդրոյի որդին հինգ տարեկան է:'
    },
    category: 'family'
  },
  {
    id: 'fam_hija',
    spanish: 'hija',
    phonetics: '[и́ха]',
    translation: {
      ru: 'дочь',
      hy: 'դուստր / աղջիկ'
    },
    example: 'Su hija toca la guitarra muy bien.',
    exampleTranslation: {
      ru: 'Его дочь очень хорошо играет на гитаре.',
      hy: 'Նրա դուստրը շատ լավ կիթառ է նվագում:'
    },
    category: 'family'
  },
  {
    id: 'fam_hermano',
    spanish: 'hermano',
    phonetics: '[эрма́но]',
    translation: {
      ru: 'брат',
      hy: 'եղբայր'
    },
    example: 'Mi hermano vive en Barcelona.',
    exampleTranslation: {
      ru: 'Мой брат живет в Барселоне.',
      hy: 'Եղբայրս ապրում է Բարսելոնայում:'
    },
    category: 'family'
  },
  {
    id: 'fam_hermana',
    spanish: 'hermana',
    phonetics: '[эрма́на]',
    translation: {
      ru: 'сестра',
      hy: 'քույր'
    },
    example: 'Tengo una hermana mayor.',
    exampleTranslation: {
      ru: 'У меня есть старшая сестра.',
      hy: 'Ես ունեմ ավագ քույր:'
    },
    category: 'family'
  },
  {
    id: 'fam_abuelo',
    spanish: 'abuelo',
    phonetics: '[аβуэ́ло]',
    translation: {
      ru: 'дедушка',
      hy: 'պապիկ'
    },
    example: 'Mi abuelo me cuenta historias increíbles.',
    exampleTranslation: {
      ru: 'Мой дедушка рассказывает мне невероятные истории.',
      hy: 'Պապիկս ինձ անհավանական պատմություններ է պատմում:'
    },
    category: 'family'
  },
  {
    id: 'fam_abuela',
    spanish: 'abuela',
    phonetics: '[аβуэ́ла]',
    translation: {
      ru: 'бабушка',
      hy: 'տատիկ'
    },
    example: 'Mi abuela hace los mejores postres.',
    exampleTranslation: {
      ru: 'Моя бабушка делает лучшие десерты.',
      hy: 'Տատիկս պատրաստում է լավագույն աղանդերը:'
    },
    category: 'family'
  },

  // --- SHOPPING (Покупки / Գնումներ) ---
  {
    id: 'shop_tienda',
    spanish: 'tienda',
    phonetics: '[тье́нда]',
    translation: {
      ru: 'магазин',
      hy: 'խանութ'
    },
    example: 'La tienda de ropa cierra los domingos.',
    exampleTranslation: {
      ru: 'Магазин одежды закрыт по воскресеньям.',
      hy: 'Հագուստի խանութը կիրակի օրերին փակ է:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_dinero',
    spanish: 'dinero',
    phonetics: '[динэ́ро]',
    translation: {
      ru: 'деньги',
      hy: 'փող'
    },
    example: 'No tengo mucho dinero hoy.',
    exampleTranslation: {
      ru: 'У меня сегодня немного денег.',
      hy: 'Այսօր շատ փող չունեմ:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_comprar',
    spanish: 'comprar',
    phonetics: '[компра́р]',
    translation: {
      ru: 'покупать',
      hy: 'գնել'
    },
    example: 'Quiero comprar un coche nuevo.',
    exampleTranslation: {
      ru: 'Я хочу купить новую машину.',
      hy: 'Ես ուզում եմ նոր մեքենա գնել:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_precio',
    spanish: 'precio',
    phonetics: '[прэ́сьо]',
    translation: {
      ru: 'цена',
      hy: 'գին'
    },
    example: '¿Cuál es el precio de este libro?',
    exampleTranslation: {
      ru: 'Какова цена этой книги?',
      hy: 'Ո՞րն է այս գրքի գինը:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_pagar',
    spanish: 'pagar',
    phonetics: '[пага́р]',
    translation: {
      ru: 'платить / оплачивать',
      hy: 'վճարել'
    },
    example: '¿Puedo pagar con tarjeta de crédito?',
    exampleTranslation: {
      ru: 'Могу я оплатить кредитной картой?',
      hy: 'Կարո՞ղ եմ վճարել վարկային քարտով:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_bolsa',
    spanish: 'bolsa',
    phonetics: '[бо́лса]',
    translation: {
      ru: 'сумка / пакет',
      hy: 'պայուսակ / տոպրակ'
    },
    example: '¿Necesita una bolsa para sus compras?',
    exampleTranslation: {
      ru: 'Вам нужен пакет для ваших покупок?',
      hy: 'Ձեզ տոպրակ պե՞տք է ձեր գնումների համար:'
    },
    category: 'shopping'
  },
  {
    id: 'shop_mercado',
    spanish: 'mercado',
    phonetics: '[мэрка́до]',
    translation: {
      ru: 'рынок',
      hy: 'շուկա'
    },
    example: 'Compramos verduras frescas en el mercado.',
    exampleTranslation: {
      ru: 'Мы покупаем свежие овощи на рынке.',
      hy: 'Մենք թարմ բանջարեղեն ենք գնում շուկայից:'
    },
    category: 'shopping'
  },

  // --- FRUITS (Фрукты / Մրգեր) ---
  {
    id: 'fr_manzana',
    spanish: 'manzana',
    phonetics: '[манса́на]',
    translation: {
      ru: 'яблоко',
      hy: 'խնձոր'
    },
    example: 'Me gusta comer una manzana verde cada mañana.',
    exampleTranslation: {
      ru: 'Мне нравится есть зеленое яблоко каждое утро.',
      hy: 'Ինձ դուր է գալիս ամեն առավոտ ուտել կանաչ խնձոր:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_platano',
    spanish: 'plátano',
    phonetics: '[пла́тано]',
    translation: {
      ru: 'банан',
      hy: 'բանան'
    },
    example: 'El plátano tiene mucho potasio.',
    exampleTranslation: {
      ru: 'Банан содержит много калия.',
      hy: 'Բանանը պարունակում է շատ կալիում:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_naranja',
    spanish: 'naranja',
    phonetics: '[нара́нха]',
    translation: {
      ru: 'апельсин',
      hy: 'նարինջ'
    },
    example: 'El zumo de naranja fresca es muy saludable.',
    exampleTranslation: {
      ru: 'Свежевыжатый апельсиновый сок очень полезен.',
      hy: 'Թարմ նարնջի հյութը շատ օգտակար է:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_limon',
    spanish: 'limón',
    phonetics: '[лимо́н]',
    translation: {
      ru: 'лимон',
      hy: 'կիտրոն'
    },
    example: 'El té con limón es bueno para el resfriado.',
    exampleTranslation: {
      ru: 'Чай с лимоном полезен при простуде.',
      hy: 'Կիտրոնով թեյը լավ է մրսածության դեպքում:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_fresa',
    spanish: 'fresa',
    phonetics: '[фрэ́са]',
    translation: {
      ru: 'клубника',
      hy: 'ելակ'
    },
    example: 'Hice un pastel de fresa delicioso.',
    exampleTranslation: {
      ru: 'Я приготовил вкусный клубничный пирог.',
      hy: 'Ես համեղ ելակի թխվածք պատրաստեցի:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_uva',
    spanish: 'uva',
    phonetics: '[у́βа]',
    translation: {
      ru: 'виноград',
      hy: 'խաղող'
    },
    example: 'Comemos uvas rojas en la Nochevieja.',
    exampleTranslation: {
      ru: 'Мы едим красный виноград в новогоднюю ночь.',
      hy: 'Ամանորի գիշերը մենք կարմիր խաղող ենք ուտում:'
    },
    category: 'fruits'
  },
  {
    id: 'fr_sandia',
    spanish: 'sandía',
    phonetics: '[санди́а]',
    translation: {
      ru: 'арбуз',
      hy: 'ձմերուկ'
    },
    example: 'La sandía fría es perfecta para el verano.',
    exampleTranslation: {
      ru: 'Холодный арбуз идеален для лета.',
      hy: 'Սառը ձմերուկը կատարյալ է ամռան համար:'
    },
    category: 'fruits'
  },

  // --- GREETINGS / GREETINGS (Разговорные фразы / Ողջույններ) ---
  {
    id: 'gr_hola',
    spanish: 'hola',
    phonetics: '[о́ла]',
    translation: {
      ru: 'привет',
      hy: 'ողջույն / բարև'
    },
    example: 'Hola, ¿cómo estás hoy?',
    exampleTranslation: {
      ru: 'Привет, как ты сегодня?',
      hy: 'Ողջույն, ինչպե՞ս ես այսօր:'
    },
    category: 'greetings'
  },
  {
    id: 'gr_gracias',
    spanish: 'gracias',
    phonetics: '[гра́сьяс]',
    translation: {
      ru: 'спасибо',
      hy: 'շնորհակալություն'
    },
    example: 'Muchas gracias por la hermosa cena.',
    exampleTranslation: {
      ru: 'Большое спасибо за прекрасный ужин.',
      hy: 'Շատ շնորհակալություն գեղեցիկ ընթրիքի համար:'
    },
    category: 'greetings'
  },
  {
    id: 'gr_buenos_dias',
    spanish: 'buenos días',
    phonetics: '[буэ́нос ди́ас]',
    translation: {
      ru: 'доброе утро',
      hy: 'բարի լույս'
    },
    example: 'Buenos días, mi querida familia.',
    exampleTranslation: {
      ru: 'Доброе утро, моя любимая семья.',
      hy: 'Բարի լույս, իմ սիրելի ընտանիք:'
    },
    category: 'greetings'
  },
  {
    id: 'gr_por_favor',
    spanish: 'por favor',
    phonetics: '[пор фаβо́р]',
    translation: {
      ru: 'пожалуйста (просьба)',
      hy: 'խնդրում եմ / հաճիս'
    },
    example: 'Un café con leche, por favor.',
    exampleTranslation: {
      ru: 'Один кофе с молоком, пожалуйста.',
      hy: 'Մեկ սուրճ կաթով, խնդրում եմ:'
    },
    category: 'greetings'
  }
];

export const UI_TEXTS = {
  ru: {
    appName: 'Испанский Тренажер Произношения',
    tagline: 'Учите произношение и слова: с армянского / русского на испанский!',
    theoryTab: '📚 Теория & Звуки',
    vocabTab: '📇 Словарь',
    pronounceTab: '🎤 Говорение (Игра)',
    listenTab: '🎧 На слух (Игра)',
    puzzleTab: '🧩 Пазл (Игра)',
    score: 'Очки',
    streak: 'Дни',
    streakTooltip: 'Серия верных ответов!',
    selectLanguage: 'Выберите язык обучения:',
    playPronunciation: 'Прослушать',
    startChallenge: 'Начать раунд',
    speakBtn: 'Нажмите и говорите',
    listeningActive: 'Слушаю...',
    speechNotSupported: 'Голосовое распознавание не поддерживается в этом браузере. Вы можете использовать ручную проверку!',
    correctPronunciation: 'Великолепное произношение!',
    wrongPronunciation: 'Почти получилось! Похоже, вы сказали:',
    expected: 'Ожидалось:',
    perfect: 'Идеально!',
    tryAgain: 'Попробовать снова',
    checkBtn: 'Проверить',
    nextBtn: 'Дальше',
    earnedPoints: 'Потрясающе! +10 очков!',
    categories: {
      all: 'Все',
      family: '👨‍👩‍👧‍👦 Семья (Familia)',
      shopping: '🛒 Покупки (Compras)',
      fruits: '🍎 Фрукты (Frutas)',
      greetings: '💬 Разговорник (Frases)',
    },
    theoryIntro: 'Нажимайте на карточки согласных и гласных испанского языка, чтобы узнать правила их произношения, примеры транскрипции и прослушать правильный звук!',
    listenIntro: 'Прослушайте испанское слово с помощью озвучки и выберите его верный перевод!',
    speakIntro: 'Включите микрофон, прочитайте вслух испанское слово на карточке и проверьте точность своего произношения с помощью голосового ИИ!',
    puzzleIntro: 'Разгадайте весёлый пазл-конструктор словосочетаний! Перетащите слоги или слова в верном порядке, чтобы собрать испанское слово.',
    puzzleSuccess: 'Вы успешно собрали слово: ',
    congratsTitle: 'Прекрасная работа!',
    manualMatchText: 'Напишите слово по буквам:',
    levelStatus: 'Ваш уровень владения:',
    levels: ['Новичок 🇪🇸', 'Любитель Амиго 🌮', 'Продвинутый Кабальеро 💃', 'Мастер Испанского 👑'],
  },
  hy: {
    appName: 'Իսպաներենի Արտասանության Մարզիչ',
    tagline: 'Սովորեք արտասանություն և բառեր՝ հայերենից իսպաներեն:',
    theoryTab: '📚 Տեսություն և Տառեր',
    vocabTab: '📇 Բառարան',
    pronounceTab: '🎤 Խոսել (Խաղ)',
    listenTab: '🎧 Լսողություն (Խաղ)',
    puzzleTab: '🧩 Փազլ (Խաղ)',
    score: 'Միավորներ',
    streak: 'Օրեր',
    streakTooltip: 'Անընդմեջ ճիշտ պատասխաններ:',
    selectLanguage: 'Ընտրեք ուսուցման լեզուն՝',
    playPronunciation: 'Լսել',
    startChallenge: 'Սկսել խաղը',
    speakBtn: 'Սեղմեք և խոսեք',
    listeningActive: 'Լսում եմ...',
    speechNotSupported: 'Ձեր բրաուզերը չի աջակցում ձայնի ճանաչումը: Կարող եք օգտագործել ձեռքով ստուգումը!',
    correctPronunciation: 'Հիանալի արտասանություն է:',
    wrongPronunciation: 'Գրեթե ստացվեց: Ասես ասացիք՝',
    expected: 'Սպասվում էր՝',
    perfect: 'Կատարյալ է՛',
    tryAgain: 'Փորձել նորից',
    checkBtn: 'Ստուգել',
    nextBtn: 'Հաջորդը',
    earnedPoints: 'Անհավանական է: +10 միավոր!',
    categories: {
      all: 'Բոլորը',
      family: '👨‍👩‍👧‍👦 Ընտանիք (Familia)',
      shopping: '🛒 Գնումներ (Compras)',
      fruits: '🍎 Մրգեր (Frutas)',
      greetings: '💬 Ողջույններ (Frases)',
    },
    theoryIntro: 'Սեղմեք իսպաներենի տառերի և հնչյունների քարտերի վրա, որպեսզի սովորեք արտասանության կանոնները, տառադարձումը և լսեք ճիշտ տարբերակը:',
    listenIntro: 'Լսեք իսպաներեն բառի արտասանությունը և ընտրեք դրա ճիշտ հայերեն թարգմանությունը:',
    speakIntro: 'Միացրեք միկրոֆոնը, բարձրաձայն կարդացեք քարտի վրայի իսպաներեն բառը և ստուգեք Ձեր արտասանությունը ձայնային AI-ով:',
    puzzleIntro: 'Հավաքեք զվարճալի բառային փազլը: Դասավորեք տառերը կամ վանկերը ճիշտ հերթականությամբ՝ իսպաներեն բառը ստանալու համար:',
    puzzleSuccess: 'Դուք հաջողությամբ հավաքեցիք բառը՝ ',
    congratsTitle: 'Հիանալի աշխատանք է՛',
    manualMatchText: 'Մուտքագրեք բառի տառերը՝',
    levelStatus: 'Ձեր մակարդակը՝',
    levels: ['Սկսնակ 🇪🇸', 'Սիրողական Ամիգո 🌮', 'Առաջադեմ Կաբալյերո 💃', 'Իսպաներենի Վարպետ 👑'],
  }
};
