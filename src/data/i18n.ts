import type { Language } from '../types';

export interface FaqItem {
  id: string;
  question: string;
  answerLead: string;
  bullets: string[];
}

export interface AdvantageCard {
  number: string;
  title: string;
  description: string;
}

export interface SiteCopy {
  nav: {
    brand: string;
    home: string;
    catalog: string;
    advantages: string;
    faq: string;
    cabinet: string;
    cart: string;
  };
  hero: {
    kicker: string;
    greeting: string;
    subgreeting: string;
    brandIntro: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappBtn: string;
    callBtn: string;
    instagramBtn: string;
    partnerLabel: string;
    partnerRole: string;
  };
  statsStrip: {
    label: string;
    value: string;
  }[];
  advantagesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: AdvantageCard[];
  };
  catalogSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      skincare: string;
      hair: string;
      health: string;
      tea: string;
      home: string;
      aime: string;
    };
    addToCart: string;
    inCart: string;
    bonusEarnPrefix: string;
    bonusUnit: string;
    detailsBtn: string;
  };
  loyaltyShowcase: {
    kicker: string;
    title: string;
    subtitle: string;
    tiersTitle: string;
    welcomeGiftTitle: string;
    welcomeGiftDesc: string;
    openCabinetCta: string;
  };
  faqSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    whatsappTitle: string;
    whatsappSub: string;
    callTitle: string;
    callSub: string;
    instagramTitle: string;
    instagramSub: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabel: string;
    cityLabel: string;
    interestLabel: string;
    interestClient: string;
    interestPartner: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
  };
  cabinet: {
    title: string;
    subtitle: string;
    loginTab: string;
    registerTab: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    passwordLabel: string;
    cityLabel: string;
    referralLabel: string;
    referralPlaceholder: string;
    loginBtn: string;
    registerBtn: string;
    logoutBtn: string;
    pointsBalance: string;
    currentTier: string;
    cashbackRate: string;
    totalSpent: string;
    nextTierProgress: string;
    maxTierReached: string;
    referralCardTitle: string;
    referralCardDesc: string;
    copyCode: string;
    copied: string;
    ordersTab: string;
    historyTab: string;
    partnerTab: string;
    noOrders: string;
    noHistory: string;
    partnerActiveBadge: string;
    partnerUpgradeTitle: string;
    partnerUpgradeDesc: string;
    partnerUpgradeBtn: string;
    partnerBenefits: string[];
  };
  cartDrawer: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseBtn: string;
    subtotal: string;
    useLoyaltyLabel: string;
    availablePoints: string;
    maxRedeemNote: string;
    discount: string;
    total: string;
    pointsToEarn: string;
    checkoutTitle: string;
    nameLabel: string;
    phoneLabel: string;
    cityLabel: string;
    addressLabel: string;
    paymentLabel: string;
    paymentKaspi: string;
    paymentCard: string;
    paymentCod: string;
    placeOrderBtn: string;
    guestNote: string;
    orderSuccessTitle: string;
    orderSuccessSub: string;
    sendToWhatsapp: string;
    continueShopping: string;
  };
  footer: {
    tagline: string;
    rights: string;
    contactsTitle: string;
    navTitle: string;
  };
}

export const SITE_COPY: Record<Language, SiteCopy> = {
  kk: {
    nav: {
      brand: 'SAAD',
      home: 'Басты бет',
      catalog: 'Өнімдер',
      advantages: 'Артықшылықтар',
      faq: 'Сұрақ-жауап',
      cabinet: 'Жеке кабинет',
      cart: 'Себет',
    },
    hero: {
      kicker: 'Қазақстандағы отандық бренд · Серіктес парақшасы',
      greeting: 'Мен Асем — SAAD компаниясының серіктесімін',
      subgreeting: 'Менің жеке парақшама қош келдіңіз!',
      brandIntro:
        'SAAD компаниясы — Қазақстандағы отандық өнімдер шығаратын бренд. Бүгінде сіз әлемдік деңгейдегі сапалы өнімдердің көмегімен өз өміріңізді, отбасыңыздың және жақындарыңыздың өмірін жақсартуға мүмкіндігіңіз бар.',
      primaryCta: 'Өнімдерді таңдау',
      secondaryCta: 'Жеке кабинет және бонустар',
      whatsappBtn: 'WhatsApp-қа жазу',
      callBtn: 'Тікелей қоңырау шалу',
      instagramBtn: 'Instagram @sholpanova_a7',
      partnerLabel: 'Асем Шолпанова',
      partnerRole: 'SAAD компаниясының ресми серіктесі',
    },
    statsStrip: [
      { label: 'Отандық өндіріс', value: 'Қазақстан' },
      { label: 'Тіркелу бонусы', value: '+500 ₸' },
      { label: 'Кэшбэк мөлшерлемесі', value: '5% – 20%' },
      { label: 'Жеткізу аймағы', value: 'Бүкіл ҚР' },
    ],
    advantagesSection: {
      kicker: 'Неге SAAD таңдайды',
      title: 'Компания артықшылықтары',
      subtitle:
        'Ғылыми жетістіктерге негізделген денсаулық өнімдері және серіктестерге арналған тұрақты табыс жүйесі.',
      items: [
        {
          number: '01',
          title: 'Ғылыми негізделген сапа',
          description:
            'Ғылыми жетістіктерге негізделген сенімді, жоғары сапалы денсаулыққа арналған отандық өнімдер.',
        },
        {
          number: '02',
          title: 'Жоғары табыс пен сапа кепілдігі',
          description:
            'Сапаны мұқият бақылаудан өтетін ең жаңа табиғи қоспалар және серіктестік табыс кепілдігі.',
        },
        {
          number: '03',
          title: 'Жылдың үздік отандық бренді',
          description:
            'Қазақстандағы алдыңғы қатарлы компания, жылдың үздік отандық өнімдерін ұсынады.',
        },
        {
          number: '04',
          title: 'Аз уақытта тұрақты табыс',
          description:
            'Аз уақыт ішінде үлкен тұрақты табысқа шығып, айлықты уақытылы картаңызға алуға мүмкіндік бар.',
        },
        {
          number: '05',
          title: 'Бүкіл отбасы өмірін жақсарту',
          description:
            'Әлемдік деңгейдегі сапалы өнімдердің көмегімен өз өміріңізді, отбасыңыз бен достарыңыздың өмірін жақсартыңыз.',
        },
        {
          number: '06',
          title: 'Оқыту және қолдау ортасы',
          description:
            'Бизнес жайлы оқыту, жұмыс чаттары және Қазақстан бойынша сервис орталықтары мен филиалдар.',
        },
      ],
    },
    catalogSection: {
      kicker: 'Отандық өнімдер дүкені',
      title: 'SAAD өнімдер каталогы',
      subtitle:
        'Әр сатып алудан жеке кабинетіңізге 5%-дан 20%-ға дейін кэшбэк-бонус жиналады.',
      filters: {
        all: 'Барлық өнім',
        skincare: 'Бет күтімі',
        hair: 'Шаш күтімі',
        health: 'ББҚ және қоспа',
        tea: 'Шай түрлері',
        home: 'Үй тұрмысы',
        aime: 'Aime гигиена',
      },
      addToCart: 'Себетке қосу',
      inCart: 'Себетте',
      bonusEarnPrefix: 'Бонус:',
      bonusUnit: 'б.',
      detailsBtn: 'Құрамы',
    },
    loyaltyShowcase: {
      kicker: 'SAAD Лояльность жүйесі',
      title: 'Сатып алу мен серіктестіктен екі есе пайда алыңыз',
      subtitle:
        'Тіркелген сәтте 500 ₸ сыйлық бонус алыңыз. Келесі тапсырыстарда жиналған баллдармен бағаның 30%-на дейін төлеуге болады.',
      tiersTitle: 'Лояльность деңгейлері',
      welcomeGiftTitle: 'Алғашқы бонус: +500 балл',
      welcomeGiftDesc:
        'Жеке кабинетке тіркелген әрбір жаңа клиент пен серіктеске бірден есептеледі.',
      openCabinetCta: 'Жеке кабинетті ашу',
    },
    faqSection: {
      kicker: 'Жиі қойылатын сұрақтар',
      title: 'Сұрақтардың жауабын + батырмасын басу арқылы алыңыз!',
      subtitle:
        'SAAD өнімдері, жеткізу, төлем және серіктестік шарттары туралы толық мәлімет.',
      items: [
        {
          id: 'products',
          question: 'Компания қандай өнімдер өндіреді?',
          answerLead:
            'SAAD өнімдері жоғары сапалы табиғи қоспалардан жасалған. Компания сапаны мұқият бақылаудан өтетін ең жаңа және ең жақсы қоспаларды ғана пайдаланады:',
          bullets: [
            'Үй тұрмысына арналған құралдар',
            'Тағамдық қоспа',
            'Шаш күтімі',
            'Бет күтімі',
            'ББҚ (биологиялық белсенді қоспа)',
            'Aime гигиеналық төсемелері',
            'Шай түрлері',
          ],
        },
        {
          id: 'advantages',
          question: 'Компанияның артықшылықтары қандай?',
          answerLead:
            'SAAD компаниясы клиенттерге де, серіктестерге де қолайлы әрі сенімді жағдай жасайды:',
          bullets: [
            'Бүкіл Қазақстан бойынша жеткізу бар',
            'Бизнес жайлы оқыту бар',
            'Жұмыс чаттары бар',
            'Сервис орталықтары, кеңселер, филиалдар бар',
            'Айлық уақытылы картаңызға түседі',
          ],
        },
        {
          id: 'who-can-join',
          question: 'SAAD компаниясына кімдер серіктес бола алады?',
          answerLead:
            'Кез келген адам SAAD желілік компаниясының клиенті де, серіктесі де бола алады.',
          bullets: [
            'Студенттер, аналар және қосымша табыс іздеушілер',
            'Өз денсаулығы мен отбасы сапасын ойлайтын клиенттер',
            'Дайын жүйе мен менторлық қолдау арқылы бизнес бастағысы келетіндер',
          ],
        },
        {
          id: 'loyalty',
          question: 'Бонустық лояльность жүйесі қалай жұмыс істейді?',
          answerLead:
            'Жеке кабинетте тіркелгеннен кейін сізге жеке промокод пен жинақтаушы бонус шоты ашылады:',
          bullets: [
            'Тіркелу кезінде бірден 500 ₸ сәлемдесу бонусы беріледі',
            'Деңгейіңізге қарай әр сатып алудан 5%-дан 20%-ға дейін кэшбэк түседі',
            'Баллдарды тапсырыс сомасының 30%-на дейін жеңілдік ретінде жұмсауға болады',
          ],
        },
      ],
    },
    contactSection: {
      kicker: 'Тікелей байланыс · Командаға қосылу',
      title: 'SAAD компаниясы жайлы толық ақпарат алып, командама қосылыңыз!',
      subtitle:
        'Сұрақтарыңыз болса маған WhatsApp-қа жазыңыз, тікелей қоңырау шалыңыз немесе Instagram парақшама өтіңіз.',
      whatsappTitle: 'WhatsApp хабарлама',
      whatsappSub: '+7 701 141 30 04 · Жылдам кеңес',
      callTitle: 'Тікелей маған телефон соғу',
      callSub: '+7 701 141 40 04 · Жеке қоңырау',
      instagramTitle: 'Instagram парақшам',
      instagramSub: '@sholpanova_a7 · Күнделікті нәтижелер',
      formTitle: 'Командаға қосылу / Кеңес алу',
      formSubtitle: 'Байланыс дерегіңізді қалдырыңыз — Асем сізбен жақын арада хабарласады.',
      nameLabel: 'Есіміңіз',
      phoneLabel: 'Телефон нөміріңіз (WhatsApp)',
      cityLabel: 'Қалаңыз',
      interestLabel: 'Мақсатыңыз',
      interestClient: 'Өнімге тапсырыс беру (Клиент)',
      interestPartner: 'Асемнің командасына серіктес болу',
      submitBtn: 'Өтінім жіберу',
      submittingBtn: 'Жіберілуде...',
      successMsg: 'Өтініміңіз қабылданды! Қосымша жылдам байланыс үшін WhatsApp-қа өтуіңізге болады.',
    },
    cabinet: {
      title: 'Клиент және Серіктес жеке кабинеті',
      subtitle: 'Бонус баллдарыңызды, деңгейіңізді, тапсырыстар тарихын және серіктестік промокодыңызды басқарыңыз.',
      loginTab: 'Кіру',
      registerTab: 'Тіркелу (+500 ₸)',
      nameLabel: 'Толық аты-жөніңіз',
      phoneLabel: 'Телефон нөмірі (мысалы +7701...)',
      emailLabel: 'Электрондық пошта',
      passwordLabel: 'Құпия сөз (кемінде 6 таңба)',
      cityLabel: 'Қала',
      referralLabel: 'Шақыру коды (бар болса)',
      referralPlaceholder: 'Мысалы: SAAD-ASEM',
      loginBtn: 'Кабинетке кіру',
      registerBtn: 'Тіркелу және 500 ₸ алу',
      logoutBtn: 'Шығу',
      pointsBalance: 'Бонус балансы',
      currentTier: 'Ағымдағы мәртебе',
      cashbackRate: 'Кэшбэк',
      totalSpent: 'Жалпы сатып алу',
      nextTierProgress: 'Келесі деңгейге дейін',
      maxTierReached: 'Сіз ең жоғары «SAAD Көшбасшы» деңгейіне жеттіңіз',
      referralCardTitle: 'Жеке серіктестік промокодыңыз',
      referralCardDesc: 'Достарыңыз бен клиенттеріңіз осы кодпен тіркелсе, екеуіңіз де бонус аласыздар.',
      copyCode: 'Көшіру',
      copied: 'Көшірілді',
      ordersTab: 'Тапсырыстар',
      historyTab: 'Бонустар тарихы',
      partnerTab: 'Серіктестік',
      noOrders: 'Әзірге тапсырыстар жоқ. Алғашқы тапсырысыңызды каталогтан жасаңыз.',
      noHistory: 'Бонустық операциялар осында көрсетіледі.',
      partnerActiveBadge: 'Белсенді SAAD серіктесі · Асем командасы',
      partnerUpgradeTitle: 'SAAD серіктесі болыңыз',
      partnerUpgradeDesc:
        'Асемнің командасына ресми серіктес ретінде қосылып, бизнес-оқытуға, жұмыс чаттарына және картаға лезде төлемдерге қол жеткізіңіз.',
      partnerUpgradeBtn: 'Серіктес мәртебесін қосу',
      partnerBenefits: [
        'Бизнес жүргізу бойынша қадамдық оқыту',
        'Асемнің белсенді жұмыс чаттарына қосылу',
        'Сервис орталықтары мен филиалдардағы қолдау',
        'Табысты банк картаңызға уақытылы шығару',
      ],
    },
    cartDrawer: {
      title: 'Сіздің себетіңіз',
      emptyTitle: 'Себетіңіз әзірге бос',
      emptySubtitle: 'SAAD каталогынан табиғи денсаулық және күтім өнімдерін таңдаңыз.',
      browseBtn: 'Каталогқа өту',
      subtotal: 'Тауарлар сомасы',
      useLoyaltyLabel: 'Бонустық баллдарды шегеру',
      availablePoints: 'Қолжетімді',
      maxRedeemNote: 'Тапсырыс сомасының 30%-на дейін төлеуге болады',
      discount: 'Бонус жеңілдігі',
      total: 'Төленетін сома',
      pointsToEarn: 'Есептелетін кэшбэк',
      checkoutTitle: 'Жеткізу және төлем деректері',
      nameLabel: 'Алушының аты-жөні',
      phoneLabel: 'Байланыс телефоны',
      cityLabel: 'Жеткізу қаласы',
      addressLabel: 'Мекенжайы (көше, үй, пәтер)',
      paymentLabel: 'Төлем тәсілі',
      paymentKaspi: 'Kaspi Pay / Аударым',
      paymentCard: 'Банк картасымен онлайн',
      paymentCod: 'Алған кезде төлеу',
      placeOrderBtn: 'Тапсырысты рәсімдеу',
      guestNote: 'Тапсырыстан кэшбэк жинау үшін жеке кабинетке кіруге болады.',
      orderSuccessTitle: 'Тапсырыс сәтті қабылданды!',
      orderSuccessSub: 'Деректер сақталды. Асем жақын арада жеткізуді растайды.',
      sendToWhatsapp: 'Тапсырысты Асемге WhatsApp-қа жіберу',
      continueShopping: 'Дүкенге оралу',
    },
    footer: {
      tagline: 'Қазақстандағы отандық денсаулық, сұлулық және тұрмыс өнімдері. Асем Шолпанованың жеке серіктестік дүкені.',
      rights: '© 2026 SAAD · Асем серіктес парақшасы',
      contactsTitle: 'Тікелей байланыс',
      navTitle: 'Бөлімдер',
    },
  },
  ru: {
    nav: {
      brand: 'SAAD',
      home: 'Главная',
      catalog: 'Каталог',
      advantages: 'Преимущества',
      faq: 'Вопросы',
      cabinet: 'Кабинет',
      cart: 'Корзина',
    },
    hero: {
      kicker: 'Казахстанский бренд · Персональная страница партнёра',
      greeting: 'Я — Асем, Партнёр компании SAAD',
      subgreeting: 'Добро пожаловать на мою личную страницу!',
      brandIntro:
        'Компания SAAD — бренд, производящий отечественную продукцию в Казахстане. Сегодня у вас появилась возможность с помощью непревзойденных по качеству продуктов мирового класса улучшить вашу жизнь, а также жизнь вашей семьи, друзей и знакомых.',
      primaryCta: 'Перейти в каталог',
      secondaryCta: 'Личный кабинет и бонусы',
      whatsappBtn: 'Написать в WhatsApp',
      callBtn: 'Позвонить напрямую',
      instagramBtn: 'Instagram @sholpanova_a7',
      partnerLabel: 'Асем Шолпанова',
      partnerRole: 'Официальный партнёр компании SAAD',
    },
    statsStrip: [
      { label: 'Отечественный бренд', value: 'Казахстан' },
      { label: 'Приветственный бонус', value: '+500 ₸' },
      { label: 'Кэшбэк лояльности', value: '5% – 20%' },
      { label: 'География доставки', value: 'Весь РК' },
    ],
    advantagesSection: {
      kicker: 'Преимущества компании',
      title: 'Почему выбирают SAAD в Казахстане',
      subtitle:
        'Высококачественные продукты для здоровья на основе надежных научных достижений и прозрачная партнёрская программа.',
      items: [
        {
          number: '01',
          title: 'Научно обоснованное здоровье',
          description:
            'Высококачественные продукты для здоровья, основанные на надежных научных достижениях и строгом контроле качества.',
        },
        {
          number: '02',
          title: 'Гарантия качества продукции',
          description:
            'Используются только новейшие и лучшие натуральные компоненты, проходящие тщательную проверку на каждом этапе.',
        },
        {
          number: '03',
          title: 'Стремительно растущий бренд РК',
          description:
            'Компания SAAD является одной из самых стремительно развивающихся казахстанских компаний в сфере сетевого бизнеса.',
        },
        {
          number: '04',
          title: 'Высокий постоянный доход',
          description:
            'Есть возможность получать большой постоянный доход за короткий промежуток времени с моментальным выводом на карту.',
        },
        {
          number: '05',
          title: 'Забота о семье и близких',
          description:
            'С помощью продуктов мирового класса вы улучшаете свое самочувствие, а также качество жизни семьи, друзей и знакомых.',
        },
        {
          number: '06',
          title: 'Обучение и сеть офисов',
          description:
            'Системное обучение бизнесу, рабочие чаты, сервис-центры, офисы и филиалы с доставкой по всему Казахстану.',
        },
      ],
    },
    catalogSection: {
      kicker: 'Фирменный каталог',
      title: 'Продукция компании SAAD',
      subtitle:
        'За каждую покупку в ваш личный кабинет начисляется от 5% до 20% кэшбэка бонусными баллами.',
      filters: {
        all: 'Все товары',
        skincare: 'Уход за лицом',
        hair: 'Уход за волосами',
        health: 'БАД и добавки',
        tea: 'Фиточай',
        home: 'Для дома',
        aime: 'Прокладки Aime',
      },
      addToCart: 'В корзину',
      inCart: 'В корзине',
      bonusEarnPrefix: 'Бонус:',
      bonusUnit: 'б.',
      detailsBtn: 'Состав',
    },
    loyaltyShowcase: {
      kicker: 'Система лояльности SAAD',
      title: 'Копите кэшбэк и оплачивайте баллами до 30% заказа',
      subtitle:
        'Создайте личный кабинет за 15 секунд — мы сразу начислим 500 приветственных баллов (500 ₸) и закрепим ваш персональный промокод.',
      tiersTitle: 'Уровни программы лояльности',
      welcomeGiftTitle: 'Стартовый подарок: +500 баллов',
      welcomeGiftDesc:
        'Начисляется автоматически каждому новому клиенту и партнёру при регистрации в личном кабинете.',
      openCabinetCta: 'Открыть личный кабинет',
    },
    faqSection: {
      kicker: 'Ответы на вопросы',
      title: 'Ответы на вопросы можете узнать нажав +',
      subtitle:
        'Все ключевые ответы об ассортименте SAAD, преимуществах бизнеса, доставке и участии в команде.',
      items: [
        {
          id: 'products',
          question: 'Какие продукты производит компания SAAD?',
          answerLead:
            'Продукция SAAD изготовлена из высококачественных натуральных компонентов, проходящих строгий контроль качества. Линейки бренда включают:',
          bullets: [
            'Средства для бытового использования',
            'Пищевые добавки',
            'Уход за волосами',
            'Фиточай',
            'Уход за кожей лица',
            'БАД (биологически активная добавка)',
            'Гигиенические прокладки Aime',
          ],
        },
        {
          id: 'advantages',
          question: 'Каковы преимущества компании?',
          answerLead:
            'SAAD сочетает отечественное производство мирового уровня и удобную инфраструктуру для клиентов и партнёров:',
          bullets: [
            'Доставка по всему Казахстану',
            'Обучение бизнесу',
            'Рабочие чаты и поддержка наставника',
            'Сервис-центры, офисы, филиалы',
            'Моментальные выплаты, вывод на карту',
          ],
        },
        {
          id: 'who-can-join',
          question: 'Кто может стать партнером компании SAAD?',
          answerLead:
            'Любой желающий может стать как клиентом, так и партнером сетевой компании SAAD.',
          bullets: [
            'Клиенты, которые хотят покупать натуральную продукцию со скидкой и кэшбэком до 20%',
            'Люди, ищущие дополнительный или основной доход с гибким графиком',
            'Будущие лидеры, готовые обучаться и развивать команду вместе с Асем',
          ],
        },
        {
          id: 'loyalty',
          question: 'Как работает система лояльности в личном кабинете?',
          answerLead:
            'После регистрации в личном кабинете каждая ваша покупка учитывается в накопительной программе:',
          bullets: [
            'Сразу после регистрации начисляется 500 ₸ бонусными баллами',
            'Кэшбэк растет с 5% до 20% по мере роста общей суммы покупок',
            'Баллами можно оплатить до 30% стоимости любого следующего заказа',
          ],
        },
      ],
    },
    contactSection: {
      kicker: 'Связаться с Асем · Присоединиться к команде',
      title: 'Хотите узнать больше о нашем бизнесе и присоединиться к команде?',
      subtitle:
        'Свяжитесь со мной удобным способом — переходите напрямую в WhatsApp, звоните по телефону или подписывайтесь в Instagram.',
      whatsappTitle: 'Написать в WhatsApp',
      whatsappSub: '+7 701 141 30 04 · Быстрая консультация',
      callTitle: 'Прямой звонок Асем',
      callSub: '+7 701 141 40 04 · Личная консультация',
      instagramTitle: 'Instagram профиль',
      instagramSub: '@sholpanova_a7 · Жизнь и команда SAAD',
      formTitle: 'Заявка в команду или подбор продукции',
      formSubtitle: 'Оставьте контактные данные — Асем свяжется с вами и поможет с регистрацией.',
      nameLabel: 'Ваше имя',
      phoneLabel: 'Номер телефона (WhatsApp)',
      cityLabel: 'Ваш город',
      interestLabel: 'Что вас интересует?',
      interestClient: 'Заказ продукции и скидки (Клиент)',
      interestPartner: 'Присоединиться к команде Асем (Партнёр)',
      submitBtn: 'Отправить заявку',
      submittingBtn: 'Отправка...',
      successMsg: 'Заявка сохранена! Вы также можете сразу написать Асем в WhatsApp для мгновенного ответа.',
    },
    cabinet: {
      title: 'Личный кабинет клиента и партнёра',
      subtitle: 'Отслеживайте баланс бонусов, уровень лояльности, заказы и персональный промокод.',
      loginTab: 'Вход',
      registerTab: 'Регистрация (+500 ₸)',
      nameLabel: 'Имя и фамилия',
      phoneLabel: 'Телефон (например +7701...)',
      emailLabel: 'Электронная почта',
      passwordLabel: 'Пароль (минимум 6 символов)',
      cityLabel: 'Город',
      referralLabel: 'Промокод пригласившего (если есть)',
      referralPlaceholder: 'Например: SAAD-ASEM',
      loginBtn: 'Войти в кабинет',
      registerBtn: 'Зарегистрироваться и получить 500 ₸',
      logoutBtn: 'Выйти',
      pointsBalance: 'Баланс бонусов',
      currentTier: 'Текущий статус',
      cashbackRate: 'Кэшбэк',
      totalSpent: 'Сумма покупок',
      nextTierProgress: 'До следующего уровня',
      maxTierReached: 'Достигнут максимальный статус «Лидер SAAD»',
      referralCardTitle: 'Ваш персональный промокод',
      referralCardDesc: 'Делитесь кодом с друзьями и клиентами для начисления бонусов в команде.',
      copyCode: 'Копировать',
      copied: 'Скопировано',
      ordersTab: 'Мои заказы',
      historyTab: 'История бонусов',
      partnerTab: 'Партнёрство',
      noOrders: 'У вас пока нет оформленных заказов. Выберите товары в каталоге SAAD.',
      noHistory: 'Начисления и списания баллов будут отображаться здесь.',
      partnerActiveBadge: 'Активный партнёр SAAD · Команда Асем',
      partnerUpgradeTitle: 'Стать партнёром компании SAAD',
      partnerUpgradeDesc:
        'Активируйте статус партнёра в команде Асем, чтобы получить доступ к бизнес-обучению, рабочим чатам и моментальным выплатам на карту.',
      partnerUpgradeBtn: 'Активировать статус партнёра',
      partnerBenefits: [
        'Пошаговое обучение сетевому бизнесу SAAD',
        'Доступ к рабочим чатам команды Асем',
        'Поддержка сервис-центров и филиалов по всему РК',
        'Моментальные выплаты дохода на банковскую карту',
      ],
    },
    cartDrawer: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle: 'Добавьте натуральные товары SAAD для здоровья, ухода и дома.',
      browseBtn: 'Перейти к товарам',
      subtotal: 'Сумма товаров',
      useLoyaltyLabel: 'Списать бонусные баллы',
      availablePoints: 'Доступно',
      maxRedeemNote: 'Можно оплатить до 30% стоимости заказа',
      discount: 'Скидка баллами',
      total: 'Итого к оплате',
      pointsToEarn: 'Будет начислено бонусов',
      checkoutTitle: 'Доставка по Казахстану и оплата',
      nameLabel: 'Имя получателя',
      phoneLabel: 'Контактный телефон',
      cityLabel: 'Город доставки',
      addressLabel: 'Адрес (улица, дом, кв.)',
      paymentLabel: 'Способ оплаты',
      paymentKaspi: 'Kaspi Pay / Перевод',
      paymentCard: 'Банковской картой',
      paymentCod: 'При получении',
      placeOrderBtn: 'Оформить заказ',
      guestNote: 'Войдите в личный кабинет, чтобы получить кэшбэк баллами на этот заказ.',
      orderSuccessTitle: 'Заказ успешно оформлен!',
      orderSuccessSub: 'Мы сохранили ваш заказ. Асем свяжется с вами для подтверждения доставки.',
      sendToWhatsapp: 'Отправить заказ Асем в WhatsApp',
      continueShopping: 'Вернуться в магазин',
    },
    footer: {
      tagline: 'Отечественная продукция SAAD для здоровья, красоты и дома в Казахстане. Персональный магазин партнёра Асем Шолпановой.',
      rights: '© 2026 SAAD · Персональная страница партнёра Асем',
      contactsTitle: 'Прямые контакты',
      navTitle: 'Навигация',
    },
  },
};
