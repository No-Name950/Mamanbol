/* ============================================================
   MamanBol — деректер моделі (data.js)  ·  kk / ru / en
   Мәтіндік өрістер {kk,ru,en} түрінде. Жалақы — ШАМАМЕН (2025–2026).
   ============================================================ */

/* 7 санат */
const CATEGORIES = [
  { id: "it",          icon: "💻", name: { kk: "IT (ақпараттық технологиялар)", ru: "IT (информационные технологии)", en: "IT (information technology)" } },
  { id: "med",         icon: "🩺", name: { kk: "Медицина", ru: "Медицина", en: "Medicine" } },
  { id: "business",    icon: "📈", name: { kk: "Бизнес", ru: "Бизнес", en: "Business" } },
  { id: "art",         icon: "🎨", name: { kk: "Өнер / Дизайн", ru: "Искусство / Дизайн", en: "Art / Design" } },
  { id: "engineering", icon: "⚙️", name: { kk: "Инженерия", ru: "Инженерия", en: "Engineering" } },
  { id: "humanities",  icon: "📚", name: { kk: "Гуманитарлық", ru: "Гуманитарное", en: "Humanities" } },
  { id: "education",   icon: "🎓", name: { kk: "Педагогика", ru: "Педагогика", en: "Education" } },
];

const RIASEC_TRAITS = {
  R: { kk: "практикалық әрі техникалық жұмыс", ru: "практическая и техническая работа", en: "hands-on, technical work" },
  I: { kk: "талдау мен зерттеу", ru: "анализ и исследование", en: "analysis and research" },
  A: { kk: "шығармашылық пен дизайн", ru: "творчество и дизайн", en: "creativity and design" },
  S: { kk: "адамдармен жұмыс және көмектесу", ru: "работа с людьми и помощь", en: "working with and helping people" },
  E: { kk: "көшбасшылық пен кәсіпкерлік", ru: "лидерство и предпринимательство", en: "leadership and enterprise" },
  C: { kk: "ұқыптылық пен жүйелілік", ru: "аккуратность и систематичность", en: "order and precision" },
};
const RIASEC_NAMES = {
  R: { kk: "Реалист (R)", ru: "Реалист (R)", en: "Realistic (R)" },
  I: { kk: "Зерттеуші (I)", ru: "Исследователь (I)", en: "Investigative (I)" },
  A: { kk: "Шығармашыл (A)", ru: "Творец (A)", en: "Artistic (A)" },
  S: { kk: "Әлеуметтік (S)", ru: "Социальный (S)", en: "Social (S)" },
  E: { kk: "Кәсіпкер (E)", ru: "Предприниматель (E)", en: "Enterprising (E)" },
  C: { kk: "Жүйелі (C)", ru: "Систематик (C)", en: "Conventional (C)" },
};

const PROFESSIONS = [
  /* ---------- IT ---------- */
  {
    id: "programmer", category: "it", riasec: { I: 3, C: 2, R: 1 }, demand: "high",
    salary: { junior: "250 000", middle: "600 000", senior: "1 500 000" },
    universities: ["Astana IT University", "IITU / МУИТ (Алматы)"], unt: ["math", "phys"],
    name: { kk: "Бағдарламашы", ru: "Программист", en: "Programmer" },
    desc: {
      kk: "Қолданбалар мен сайттарды, мобильді және веб-өнімдерді код арқылы жасайды әрі қолдайды. Бүгінде Қазақстандағы ең сұранысқа ие әрі жоғары жалақылы бағыттардың бірі.",
      ru: "Создаёт и поддерживает приложения, сайты, мобильные и веб-продукты с помощью кода. Сегодня — одно из самых востребованных и высокооплачиваемых направлений в Казахстане.",
      en: "Builds and maintains apps, websites, mobile and web products through code. Today one of the most in-demand and highest-paid fields in Kazakhstan.",
    },
    skills: {
      kk: ["Python / JavaScript / Java", "Алгоритмдер мен логика", "Дерекқор (SQL)", "Git, командалық жұмыс", "Техникалық ағылшын тілі"],
      ru: ["Python / JavaScript / Java", "Алгоритмы и логика", "Базы данных (SQL)", "Git, командная работа", "Технический английский"],
      en: ["Python / JavaScript / Java", "Algorithms & logic", "Databases (SQL)", "Git, teamwork", "Technical English"],
    },
    roadmap: {
      kk: ["Мектепте математика мен информатиканы жақсы меңгеру, ЕНТ-ға дайындалу.", "«Бағдарламалық инженерия» мамандығына түсу немесе IT-мектепте (bootcamp) оқу.", "Бір бағытты таңдап (web, mobile, data) пет-жобалар жасап, портфолио жинау.", "Тәжірибеден өтіп (internship), junior developer ретінде жұмысқа орналасу."],
      ru: ["В школе хорошо освоить математику и информатику, подготовиться к ЕНТ.", "Поступить на «Программную инженерию» или пройти IT-школу (bootcamp).", "Выбрать направление (web, mobile, data), делать пет-проекты и собрать портфолио.", "Пройти стажировку и устроиться junior-разработчиком."],
      en: ["Master maths and CS at school, prepare for the UNT exam.", "Enrol in 'Software Engineering' or take an IT bootcamp.", "Pick a track (web, mobile, data), build pet projects and a portfolio.", "Do an internship and get hired as a junior developer."],
    },
    resources: [
      { url: "https://stepik.org", lang: "ru", title: { kk: "Stepik — Python / JS тегін курстар", ru: "Stepik — бесплатные курсы Python / JS", en: "Stepik — free Python / JS courses" } },
      { url: "https://www.freecodecamp.org", lang: "en", title: { kk: "freeCodeCamp — веб-әзірлеу", ru: "freeCodeCamp — веб-разработка", en: "freeCodeCamp — web development" } },
    ],
  },
  {
    id: "cybersec", category: "it", riasec: { I: 3, C: 2, R: 1 }, demand: "high",
    salary: { junior: "300 000", middle: "700 000", senior: "1 400 000" },
    universities: ["Astana IT University", "IITU (Алматы)", "Сәтбаев университеті"], unt: ["math", "phys"],
    name: { kk: "Киберқауіпсіздік маманы", ru: "Специалист по кибербезопасности", en: "Cybersecurity specialist" },
    desc: {
      kk: "Жүйелер мен деректерді хакерлік шабуылдардан қорғайды, осалдықтарды іздеп, қорғаныс құрады.",
      ru: "Защищает системы и данные от хакерских атак, ищет уязвимости и выстраивает защиту.",
      en: "Protects systems and data from attacks, finds vulnerabilities and builds defences.",
    },
    skills: {
      kk: ["Желілер мен ОЖ негіздері", "Логика мен мұқияттылық", "Linux", "Техникалық ағылшын тілі"],
      ru: ["Основы сетей и ОС", "Логика и внимательность", "Linux", "Технический английский"],
      en: ["Networks & OS basics", "Logic and attention", "Linux", "Technical English"],
    },
  },
  {
    id: "data_analyst", category: "it", riasec: { I: 3, C: 2, E: 1 }, demand: "high",
    salary: { junior: "250 000", middle: "550 000", senior: "1 100 000" },
    universities: ["Astana IT University", "SDU University"], unt: ["math", "phys"],
    name: { kk: "Деректерді талдаушы (Data Analyst)", ru: "Аналитик данных (Data Analyst)", en: "Data Analyst" },
    desc: {
      kk: "Үлкен деректерді жинап, талдап, бизнеске пайдалы қорытынды мен графиктер шығарады.",
      ru: "Собирает и анализирует большие данные, делает полезные для бизнеса выводы и графики.",
      en: "Collects and analyses large data, producing business-useful insights and charts.",
    },
    skills: {
      kk: ["Excel / SQL", "Статистика негіздері", "Python немесе BI құралдары", "Сыни ойлау"],
      ru: ["Excel / SQL", "Основы статистики", "Python или BI-инструменты", "Критическое мышление"],
      en: ["Excel / SQL", "Statistics basics", "Python or BI tools", "Critical thinking"],
    },
  },

  /* ---------- Медицина ---------- */
  {
    id: "doctor", category: "med", riasec: { I: 3, S: 2, R: 1 }, demand: "high",
    salary: { junior: "200 000", middle: "400 000", senior: "700 000" },
    universities: ["Асфендияров ат. ҚазҰМУ (Алматы)", "Астана медицина университеті"], unt: ["chem", "bio"],
    name: { kk: "Дәрігер", ru: "Врач", en: "Doctor" },
    desc: {
      kk: "Адамдардың денсаулығын сақтайды: науқасты тексереді, диагноз қойып, ем тағайындайды. Үлкен жауапкершілік пен үздіксіз білім алуды талап етеді.",
      ru: "Сохраняет здоровье людей: обследует пациента, ставит диагноз и назначает лечение. Требует большой ответственности и непрерывного обучения.",
      en: "Protects people's health: examines patients, diagnoses and prescribes treatment. Demands great responsibility and lifelong learning.",
    },
    skills: {
      kk: ["Биология мен химия", "Ұқыптылық пен зейін", "Эмпатия, коммуникация", "Стресске төзімділік", "Латын тілі / терминология"],
      ru: ["Биология и химия", "Аккуратность и внимание", "Эмпатия, коммуникация", "Стрессоустойчивость", "Латынь / терминология"],
      en: ["Biology and chemistry", "Care and attention", "Empathy, communication", "Stress resilience", "Latin / terminology"],
    },
    roadmap: {
      kk: ["Мектепте биология мен химияны тереңдетіп оқу, ЕНТ-да осы пәндерді тапсыру.", "Медициналық университетке түсіп, 5–7 жыл базалық білім алу.", "Интернатура мен резидентурадан өтіп, нақты мамандану таңдау (терапевт, хирург, т.б.).", "Дәрігерлік сертификат/лицензия алып, емханада немесе ауруханада жұмысқа орналасу."],
      ru: ["В школе углублённо изучать биологию и химию, сдать их на ЕНТ.", "Поступить в медуниверситет, получить 5–7 лет базового образования.", "Пройти интернатуру и резидентуру, выбрать специализацию (терапевт, хирург и т.д.).", "Получить сертификат/лицензию врача и устроиться в поликлинику или больницу."],
      en: ["Study biology and chemistry deeply at school and take them in the UNT.", "Enter a medical university, complete 5–7 years of core study.", "Do internship and residency, choose a specialisation (therapist, surgeon, etc.).", "Get a medical licence and start work at a clinic or hospital."],
    },
    resources: [
      { url: "https://www.coursera.org", lang: "en", title: { kk: "Coursera — Анатомия және физиология", ru: "Coursera — Анатомия и физиология", en: "Coursera — Anatomy and physiology" } },
      { url: "https://www.khanacademy.org", lang: "en", title: { kk: "Khan Academy — биология, адам ағзасы", ru: "Khan Academy — биология, организм человека", en: "Khan Academy — biology, human body" } },
    ],
  },
  {
    id: "nurse", category: "med", riasec: { S: 3, I: 1, R: 1 }, demand: "high",
    salary: { junior: "150 000", middle: "280 000", senior: "400 000" },
    universities: ["Астана медицина университеті", "Қарағанды медицина университеті"], unt: ["chem", "bio"],
    name: { kk: "Мейіргер", ru: "Медсестра / медбрат", en: "Nurse" },
    desc: {
      kk: "Науқастарға күтім жасап, дәрігерге ем барысында көмектеседі, дәрі мен процедураларды бақылайды.",
      ru: "Ухаживает за пациентами, помогает врачу в процессе лечения, контролирует приём лекарств и процедуры.",
      en: "Cares for patients, assists the doctor during treatment, manages medication and procedures.",
    },
    skills: {
      kk: ["Мейірімділік пен шыдамдылық", "Биология негіздері", "Ұқыптылық", "Жылдам шешім"],
      ru: ["Доброта и терпение", "Основы биологии", "Аккуратность", "Быстрые решения"],
      en: ["Kindness and patience", "Biology basics", "Accuracy", "Quick decisions"],
    },
  },
  {
    id: "pharmacist", category: "med", riasec: { C: 2, I: 2, S: 1 }, demand: "mid",
    salary: { junior: "180 000", middle: "350 000", senior: "600 000" },
    universities: ["Асфендияров ат. ҚазҰМУ", "ОҚМФА (Шымкент)"], unt: ["chem", "bio"],
    name: { kk: "Фармацевт", ru: "Фармацевт", en: "Pharmacist" },
    desc: {
      kk: "Дәрі-дәрмектерді дайындап, сақтап, таңдауға кеңес береді; дозалау мен үйлесімділікті біледі.",
      ru: "Готовит и хранит лекарства, консультирует по выбору; знает дозировку и совместимость.",
      en: "Prepares and stores medicines, advises on choice; knows dosage and interactions.",
    },
    skills: {
      kk: ["Химия", "Ұқыптылық", "Кеңес беру дағдысы"],
      ru: ["Химия", "Аккуратность", "Навык консультирования"],
      en: ["Chemistry", "Accuracy", "Advising skills"],
    },
  },

  /* ---------- Бизнес ---------- */
  {
    id: "marketer", category: "business", riasec: { E: 3, A: 2, S: 1 }, demand: "mid",
    salary: { junior: "180 000", middle: "400 000", senior: "700 000" },
    universities: ["AlmaU (Алматы)", "KIMEP University (Алматы)"], unt: ["math", "geo"],
    name: { kk: "Маркетолог / SMM-маман", ru: "Маркетолог / SMM-специалист", en: "Marketer / SMM specialist" },
    desc: {
      kk: "Нарықты талдап, өнім мен брендті жарнамалайды, тұтынушыға тиімді жеткізу стратегиясын құрады. Цифрлық маркетинг дамыған сайын сұраныс артуда.",
      ru: "Анализирует рынок, продвигает продукт и бренд, строит стратегию донесения до клиента. Спрос растёт вместе с цифровым маркетингом.",
      en: "Analyses the market, promotes product and brand, builds a strategy to reach customers. Demand grows with digital marketing.",
    },
    skills: {
      kk: ["Нарық пен тұтынушыны талдау", "SMM, таргет жарнама", "Креатив, контент жасау", "Сандармен жұмыс", "Коммуникация, сендіру"],
      ru: ["Анализ рынка и клиента", "SMM, таргетированная реклама", "Креатив, создание контента", "Работа с цифрами", "Коммуникация, убеждение"],
      en: ["Market & customer analysis", "SMM, targeted ads", "Creativity, content", "Working with numbers", "Communication, persuasion"],
    },
    roadmap: {
      kk: ["Мектепте математика, география/қоғамтану пәндеріне көңіл бөліп, ЕНТ тапсыру.", "«Маркетинг» немесе «Менеджмент» мамандығына түсу не онлайн-курстан бастау.", "Шағын жоба жүргізу: өз блогың не достарың бизнесіне жарнама жасап тәжірибе жинау.", "Junior маркетолог / SMM-маман ретінде компанияда немесе агенттікте жұмыс бастау."],
      ru: ["В школе уделять внимание математике, географии/обществознанию, сдать ЕНТ.", "Поступить на «Маркетинг» или «Менеджмент», либо начать с онлайн-курса.", "Вести небольшой проект: реклама своего блога или бизнеса друзей — набрать опыт.", "Начать junior-маркетологом / SMM-специалистом в компании или агентстве."],
      en: ["Focus on maths, geography/social studies at school and take the UNT.", "Enter 'Marketing' or 'Management', or start with an online course.", "Run a small project: promote your blog or a friend's business to gain experience.", "Start as a junior marketer / SMM specialist at a company or agency."],
    },
    resources: [
      { url: "https://learndigital.withgoogle.com", lang: "en", title: { kk: "Google Digital Garage — цифрлық маркетинг", ru: "Google Digital Garage — цифровой маркетинг", en: "Google Digital Garage — digital marketing" } },
      { url: "https://stepik.org", lang: "ru", title: { kk: "Stepik — интернет-маркетинг негіздері", ru: "Stepik — основы интернет-маркетинга", en: "Stepik — internet marketing basics" } },
    ],
  },
  {
    id: "accountant", category: "business", riasec: { C: 3, E: 2, I: 1 }, demand: "mid",
    salary: { junior: "200 000", middle: "400 000", senior: "600 000" },
    universities: ["Әл-Фараби ат. ҚазҰУ (Алматы)", "KIMEP University"], unt: ["math", "geo"],
    name: { kk: "Бухгалтер", ru: "Бухгалтер", en: "Accountant" },
    desc: {
      kk: "Компанияның кірісі мен шығысын есептеп, есеп-қисап жүргізеді, салық пен есептерді дайындайды.",
      ru: "Ведёт учёт доходов и расходов компании, готовит налоги и отчётность.",
      en: "Tracks a company's income and expenses, prepares taxes and reports.",
    },
    skills: {
      kk: ["Математика, ұқыптылық", "1С / Excel", "Салық негіздері", "Жауапкершілік"],
      ru: ["Математика, аккуратность", "1С / Excel", "Основы налогов", "Ответственность"],
      en: ["Maths, accuracy", "1C / Excel", "Tax basics", "Responsibility"],
    },
  },
  {
    id: "entrepreneur", category: "business", riasec: { E: 3, C: 1, S: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "500 000", senior: "2 000 000+" },
    universities: ["AlmaU (Алматы)", "Нархоз университеті"], unt: ["math", "geo"],
    name: { kk: "Кәсіпкер", ru: "Предприниматель", en: "Entrepreneur" },
    desc: {
      kk: "Өз ісін ашып, тауар мен қызметті нарыққа ұсынады, тәуекелді басқарып, команда құрады. Табыс өзгермелі — нәтижеге байланысты.",
      ru: "Открывает своё дело, выводит товар и услугу на рынок, управляет рисками и собирает команду. Доход переменный — зависит от результата.",
      en: "Starts their own business, brings products/services to market, manages risk and builds a team. Income varies with results.",
    },
    skills: {
      kk: ["Көшбасшылық", "Қаржылық сауаттылық", "Тәуекелге дайындық", "Коммуникация"],
      ru: ["Лидерство", "Финансовая грамотность", "Готовность к риску", "Коммуникация"],
      en: ["Leadership", "Financial literacy", "Risk tolerance", "Communication"],
    },
  },

  /* ---------- Өнер / Дизайн ---------- */
  {
    id: "graphic_designer", category: "art", riasec: { A: 3, I: 1, E: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "350 000", senior: "700 000" },
    universities: ["ҚазҰ өнер академиясы", "AlmaU (дизайн)"], unt: ["creative", "dash"],
    name: { kk: "График дизайнер", ru: "Графический дизайнер", en: "Graphic designer" },
    desc: {
      kk: "Логотип, баннер, постер мен визуалды бейнелерді жасайды, брендтің көрнекі стилін ойлап табады.",
      ru: "Создаёт логотипы, баннеры, постеры и визуальные образы, придумывает фирменный стиль бренда.",
      en: "Creates logos, banners, posters and visuals, invents a brand's visual style.",
    },
    skills: {
      kk: ["Композиция, түс сезімі", "Figma / Photoshop / Illustrator", "Креатив ойлау", "Деталь мен ұқыптылық"],
      ru: ["Композиция, чувство цвета", "Figma / Photoshop / Illustrator", "Креативное мышление", "Внимание к деталям"],
      en: ["Composition, colour sense", "Figma / Photoshop / Illustrator", "Creative thinking", "Attention to detail"],
    },
  },
  {
    id: "ux_designer", category: "art", riasec: { A: 3, I: 2, E: 1 }, demand: "high",
    salary: { junior: "200 000", middle: "500 000", senior: "1 000 000" },
    universities: ["Astana IT University", "AlmaU"], unt: ["creative", "dash"],
    name: { kk: "UX/UI дизайнер", ru: "UX/UI дизайнер", en: "UX/UI designer" },
    desc: {
      kk: "Қосымша мен сайттың ыңғайлы әрі әдемі интерфейсін жобалайды, қолданушы тәжірибесін зерттейді.",
      ru: "Проектирует удобный и красивый интерфейс приложений и сайтов, исследует опыт пользователя.",
      en: "Designs convenient, beautiful interfaces for apps and sites, researches user experience.",
    },
    skills: {
      kk: ["Figma", "Қолданушыны зерттеу", "Прототиптеу", "Эстетика + логика"],
      ru: ["Figma", "Исследование пользователей", "Прототипирование", "Эстетика + логика"],
      en: ["Figma", "User research", "Prototyping", "Aesthetics + logic"],
    },
  },

  /* ---------- Инженерия ---------- */
  {
    id: "engineer", category: "engineering", riasec: { R: 3, I: 2, C: 1 }, demand: "high",
    salary: { junior: "250 000", middle: "600 000", senior: "1 200 000" },
    universities: ["Сәтбаев университеті (Алматы)", "Л.Н. Гумилев ат. ЕҰУ (Астана)"], unt: ["math", "phys"],
    name: { kk: "Инженер (мұнай-газ / энергетика)", ru: "Инженер (нефтегаз / энергетика)", en: "Engineer (oil & gas / energy)" },
    desc: {
      kk: "Нысандар мен жүйелерді жобалап, құрастырып, өндіріс пен құрылысты техникалық жағынан басқарады.",
      ru: "Проектирует объекты и системы, управляет производством и строительством с технической стороны.",
      en: "Designs facilities and systems, technically manages production and construction.",
    },
    skills: {
      kk: ["Физика мен математика", "Сызба оқу", "Техникалық ойлау", "Қауіпсіздік ережелері"],
      ru: ["Физика и математика", "Чтение чертежей", "Техническое мышление", "Правила безопасности"],
      en: ["Physics and maths", "Reading drawings", "Technical thinking", "Safety rules"],
    },
  },
  {
    id: "builder", category: "engineering", riasec: { R: 3, C: 2, E: 1 }, demand: "high",
    salary: { junior: "200 000", middle: "450 000", senior: "800 000" },
    universities: ["Сәтбаев университеті", "КазГАСА (Алматы)"], unt: ["math", "phys"],
    name: { kk: "Құрылыс инженері / прораб", ru: "Инженер-строитель / прораб", en: "Civil engineer / foreman" },
    desc: {
      kk: "Ғимараттар мен нысандарды жобалап, құрылыс барысын қадағалап, бригаданы басқарады.",
      ru: "Проектирует здания и объекты, контролирует ход строительства, руководит бригадой.",
      en: "Designs buildings, oversees construction progress and leads the crew.",
    },
    skills: {
      kk: ["Құрылыс нормалары", "Сызба оқу", "Ұйымдастыру", "Физика"],
      ru: ["Строительные нормы", "Чтение чертежей", "Организация", "Физика"],
      en: ["Building codes", "Reading drawings", "Organisation", "Physics"],
    },
  },
  {
    id: "logist", category: "engineering", riasec: { C: 3, E: 2, R: 1 }, demand: "mid",
    salary: { junior: "200 000", middle: "400 000", senior: "650 000" },
    universities: ["Көлік және логистика академиясы (ALT, Алматы)", "Л.Н. Гумилев ат. ЕҰУ"], unt: ["math", "geo"],
    name: { kk: "Логистика маманы", ru: "Специалист по логистике", en: "Logistics specialist" },
    desc: {
      kk: "Тауар мен жүктің жеткізілу жолын жоспарлап, қойма мен көлікті тиімді басқарады.",
      ru: "Планирует маршруты доставки товаров и грузов, эффективно управляет складом и транспортом.",
      en: "Plans delivery routes for goods and cargo, manages warehouse and transport efficiently.",
    },
    skills: {
      kk: ["Жоспарлау", "Математика", "Көлік пен қойма процестері", "Коммуникация"],
      ru: ["Планирование", "Математика", "Процессы транспорта и склада", "Коммуникация"],
      en: ["Planning", "Maths", "Transport & warehouse processes", "Communication"],
    },
  },

  /* ---------- Гуманитарлық ---------- */
  {
    id: "lawyer", category: "humanities", riasec: { E: 3, S: 2, I: 1 }, demand: "low",
    salary: { junior: "180 000", middle: "450 000", senior: "800 000" },
    universities: ["Әл-Фараби ат. ҚазҰУ", "KIMEP University"], unt: ["hist", "law"],
    name: { kk: "Заңгер (Юрист)", ru: "Юрист", en: "Lawyer" },
    desc: {
      kk: "Құқықтық мәселелерде кеңес беріп, келісімшарт дайындап, адамның мүддесін қорғайды. Нарық түлектерге толы — бәсеке жоғары.",
      ru: "Консультирует по правовым вопросам, готовит договоры, защищает интересы человека. Рынок перенасыщен выпускниками — конкуренция высокая.",
      en: "Advises on legal matters, drafts contracts, protects clients' interests. The market is saturated with graduates — high competition.",
    },
    skills: {
      kk: ["Заң білімі", "Логика мен дәлелдеу", "Сөйлеу мен жазу", "Мұқияттылық"],
      ru: ["Знание законов", "Логика и аргументация", "Речь и письмо", "Внимательность"],
      en: ["Knowledge of law", "Logic and argument", "Speaking and writing", "Attention to detail"],
    },
  },
  {
    id: "journalist", category: "humanities", riasec: { A: 3, S: 2, E: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "300 000", senior: "600 000" },
    universities: ["Әл-Фараби ат. ҚазҰУ (журналистика)", "Л.Н. Гумилев ат. ЕҰУ"], unt: ["creative", "dash"],
    name: { kk: "Журналист", ru: "Журналист", en: "Journalist" },
    desc: {
      kk: "Жаңалық жинап, мақала, репортаж бен сұхбат дайындайды, оқиғаны аудиторияға жеткізеді.",
      ru: "Собирает новости, готовит статьи, репортажи и интервью, доносит события до аудитории.",
      en: "Gathers news, prepares articles, reports and interviews, brings events to the audience.",
    },
    skills: {
      kk: ["Сауатты жазу", "Қызығушылық пен ізденіс", "Коммуникация", "Жылдамдық"],
      ru: ["Грамотное письмо", "Любознательность и поиск", "Коммуникация", "Скорость"],
      en: ["Clear writing", "Curiosity and research", "Communication", "Speed"],
    },
  },
  {
    id: "translator", category: "humanities", riasec: { A: 2, S: 2, I: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "350 000", senior: "700 000" },
    universities: ["Абылай хан ат. ХҚ және ӘТУ (Алматы)", "Әл-Фараби ат. ҚазҰУ"], unt: ["foreign", "dash"],
    name: { kk: "Аудармашы", ru: "Переводчик", en: "Translator / interpreter" },
    desc: {
      kk: "Мәтін мен сөзді бір тілден екінші тілге аударады, мәдениетаралық байланысты қамтамасыз етеді.",
      ru: "Переводит тексты и речь с одного языка на другой, обеспечивает межкультурную связь.",
      en: "Translates text and speech between languages, enables cross-cultural communication.",
    },
    skills: {
      kk: ["Кемінде 2–3 тіл", "Сөз байлығы", "Мұқияттылық", "Жалпы эрудиция"],
      ru: ["Минимум 2–3 языка", "Богатый словарь", "Внимательность", "Общая эрудиция"],
      en: ["At least 2–3 languages", "Rich vocabulary", "Accuracy", "Broad knowledge"],
    },
  },

  /* ---------- Педагогика ---------- */
  {
    id: "teacher", category: "education", riasec: { S: 3, A: 2, E: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "300 000", senior: "450 000" },
    universities: ["Абай ат. ҚазҰПУ (Алматы)", "Л.Н. Гумилев ат. ЕҰУ (Астана)"], unt: ["elective", "dash"],
    name: { kk: "Мұғалім", ru: "Учитель", en: "Teacher" },
    desc: {
      kk: "Оқушыларға білім беріп, пәнді түсіндіреді, дамуына бағыт-бағдар береді. Қоғамға әрдайым қажет мамандық.",
      ru: "Даёт ученикам знания, объясняет предмет, направляет их развитие. Профессия, всегда нужная обществу.",
      en: "Teaches pupils, explains the subject, guides their development. A profession society always needs.",
    },
    skills: {
      kk: ["Пәнді терең білу", "Түсіндіру дағдысы", "Шыдамдылық", "Балалармен қарым-қатынас"],
      ru: ["Глубокое знание предмета", "Навык объяснять", "Терпение", "Общение с детьми"],
      en: ["Deep subject knowledge", "Explaining skill", "Patience", "Rapport with children"],
    },
  },
  {
    id: "psychologist", category: "education", riasec: { S: 3, I: 2, A: 1 }, demand: "mid",
    salary: { junior: "150 000", middle: "350 000", senior: "700 000" },
    universities: ["Әл-Фараби ат. ҚазҰУ", "Абай ат. ҚазҰПУ"], unt: ["bio", "dash"],
    name: { kk: "Психолог", ru: "Психолог", en: "Psychologist" },
    desc: {
      kk: "Адамдарға эмоция мен ішкі мәселелерін түсінуге әрі шешуге көмектеседі, кеңес береді.",
      ru: "Помогает людям понять и решить эмоции и внутренние проблемы, консультирует.",
      en: "Helps people understand and resolve emotions and inner problems, provides counselling.",
    },
    skills: {
      kk: ["Эмпатия, тыңдай білу", "Психология теориясы", "Бақылағыштық", "Этика"],
      ru: ["Эмпатия, умение слушать", "Теория психологии", "Наблюдательность", "Этика"],
      en: ["Empathy, listening", "Psychology theory", "Observation", "Ethics"],
    },
  },
];

/* ============================================================
   Тест — 10 сұрақ. Әр жауап RIASEC салмағын береді.
   ============================================================ */
const QUESTIONS = [
  {
    id: 1, text: { kk: "Бос уақытыңда саған не көбірек ұнайды?", ru: "Что тебе больше нравится в свободное время?", en: "What do you enjoy most in your free time?" },
    options: [
      { w: { I: 2, C: 1 }, text: { kk: "Компьютерде бағдарлама немесе ойын жасап көру", ru: "Пробовать создавать программу или игру на компьютере", en: "Trying to build a program or game on the computer" } },
      { w: { A: 2, I: 1 }, text: { kk: "Суреттер, постерлер немесе бейнелер жасау", ru: "Создавать рисунки, постеры или видео", en: "Making drawings, posters or videos" } },
      { w: { S: 2, E: 1 }, text: { kk: "Достарыңа бір нәрсені түсіндіріп үйрету", ru: "Объяснять и учить чему-то друзей", en: "Explaining and teaching friends something" } },
      { w: { R: 2, I: 1 }, text: { kk: "Құрылғыларды бұзып, қайта құрастырып көру", ru: "Разбирать и собирать устройства", en: "Taking devices apart and reassembling them" } },
    ],
  },
  {
    id: 2, text: { kk: "Мектепте қай пән саған ең қызық?", ru: "Какой предмет в школе тебе интереснее всего?", en: "Which school subject interests you most?" },
    options: [
      { w: { I: 2, C: 1 }, text: { kk: "Информатика", ru: "Информатика", en: "Computer science" } },
      { w: { I: 2, S: 1 }, text: { kk: "Биология немесе химия", ru: "Биология или химия", en: "Biology or chemistry" } },
      { w: { A: 1, S: 1, I: 1 }, text: { kk: "Тарих немесе әдебиет", ru: "История или литература", en: "History or literature" } },
      { w: { E: 2, C: 1 }, text: { kk: "Экономика немесе математика", ru: "Экономика или математика", en: "Economics or mathematics" } },
    ],
  },
  {
    id: 3, text: { kk: "Топта жұмыс істегенде саған қай рөл жақын?", ru: "Какая роль тебе ближе в командной работе?", en: "Which role suits you in teamwork?" },
    options: [
      { w: { E: 2, C: 1 }, text: { kk: "Жоспар құрып, басқаларды ұйымдастыру", ru: "Составлять план и организовывать других", en: "Planning and organising others" } },
      { w: { S: 2, I: 1 }, text: { kk: "Басқаларға көмектесіп, қолдау көрсету", ru: "Помогать другим и поддерживать", en: "Helping and supporting others" } },
      { w: { A: 2, I: 1 }, text: { kk: "Идеяның көрнекі бөлігін ойлап табу", ru: "Придумывать визуальную часть идеи", en: "Inventing the visual side of an idea" } },
      { w: { R: 2, I: 1 }, text: { kk: "Техникалық мәселені шешу", ru: "Решать техническую задачу", en: "Solving the technical problem" } },
    ],
  },
  {
    id: 4, text: { kk: "Қандай тапсырма саған ең жағымды сезіледі?", ru: "Какое задание приятнее всего?", en: "Which task feels most pleasant?" },
    options: [
      { w: { I: 2, C: 1 }, text: { kk: "Логикалық есепті немесе жұмбақты шешу", ru: "Решать логическую задачу или головоломку", en: "Solving a logic problem or puzzle" } },
      { w: { S: 2, E: 1 }, text: { kk: "Адамдармен сөйлесіп, оларға кеңес беру", ru: "Общаться с людьми и давать советы", en: "Talking with people and giving advice" } },
      { w: { A: 2 }, text: { kk: "Бір нәрсені әдемі етіп безендіру", ru: "Красиво оформлять что-либо", en: "Decorating something beautifully" } },
      { w: { S: 2, A: 1 }, text: { kk: "Кіші сыныптармен немесе балалармен жұмыс", ru: "Работать с младшими классами или детьми", en: "Working with younger pupils or children" } },
    ],
  },
  {
    id: 5, text: { kk: "Болашақ жұмысыңда ең маңыздысы не болар еді?", ru: "Что было бы важнее всего в будущей работе?", en: "What would matter most in your future job?" },
    options: [
      { w: { S: 2, I: 1 }, text: { kk: "Адамдардың денсаулығына көмектесу", ru: "Помогать здоровью людей", en: "Helping people's health" } },
      { w: { E: 2, C: 1 }, text: { kk: "Көп табыс тауып, өз ісімді ашу", ru: "Зарабатывать и открыть своё дело", en: "Earning well and starting my own business" } },
      { w: { I: 2, R: 1 }, text: { kk: "Жаңа технология жасау", ru: "Создавать новые технологии", en: "Creating new technology" } },
      { w: { S: 2, A: 1 }, text: { kk: "Қоғамға пайдалы білім беру", ru: "Давать обществу полезные знания", en: "Giving society useful knowledge" } },
    ],
  },
  {
    id: 6, text: { kk: "Қай әрекет сені көбірек қызықтырады?", ru: "Какое занятие тебя больше увлекает?", en: "Which activity draws you in more?" },
    options: [
      { w: { R: 2, I: 1 }, text: { kk: "Көпір, машина немесе робот қалай істейтінін білу", ru: "Понимать, как работает мост, машина или робот", en: "Learning how a bridge, car or robot works" } },
      { w: { A: 2, S: 1 }, text: { kk: "Мәтін жазу, эссе немесе мақала дайындау", ru: "Писать текст, эссе или статью", en: "Writing text, an essay or an article" } },
      { w: { A: 2, I: 1 }, text: { kk: "Қосымша немесе сайт интерфейсін жобалау", ru: "Проектировать интерфейс приложения или сайта", en: "Designing an app or website interface" } },
      { w: { E: 2, S: 1 }, text: { kk: "Мереке немесе іс-шара ұйымдастыру", ru: "Организовывать праздник или мероприятие", en: "Organising an event or celebration" } },
    ],
  },
  {
    id: 7, text: { kk: "Қандай фильм немесе бейне саған қызық?", ru: "Какой фильм или видео тебе интересны?", en: "What kind of film or video interests you?" },
    options: [
      { w: { S: 2, I: 1 }, text: { kk: "Дәрігерлер мен ауруханалар туралы", ru: "О врачах и больницах", en: "About doctors and hospitals" } },
      { w: { A: 2 }, text: { kk: "Өнер, сән немесе дизайн туралы", ru: "Об искусстве, моде или дизайне", en: "About art, fashion or design" } },
      { w: { R: 1, I: 2 }, text: { kk: "Ғылым мен техника жаңалықтары туралы", ru: "О новостях науки и техники", en: "About science and tech news" } },
      { w: { A: 1, S: 1, I: 1 }, text: { kk: "Тарих пен мәдениет туралы", ru: "Об истории и культуре", en: "About history and culture" } },
    ],
  },
  {
    id: 8, text: { kk: "Мәселе туындағанда сен әдетте...", ru: "Когда возникает проблема, ты обычно...", en: "When a problem arises, you usually..." },
    options: [
      { w: { I: 2, C: 1 }, text: { kk: "Қадам-қадаммен логикалық түрде шешемін", ru: "Решаю логично, шаг за шагом", en: "Solve it logically, step by step" } },
      { w: { S: 2, A: 1 }, text: { kk: "Басқалардың көңіл-күйін ескеріп тыныштандырамын", ru: "Учитываю настроение других и успокаиваю", en: "Consider others' feelings and calm them" } },
      { w: { E: 2, C: 1 }, text: { kk: "Пайда мен шығынды есептеп, тиімдісін таңдаймын", ru: "Считаю выгоду и издержки, выбираю оптимальное", en: "Weigh cost and benefit, pick the best option" } },
      { w: { R: 2 }, text: { kk: "Құрылғы не механизмді өзім жөндеп көремін", ru: "Сам пробую починить устройство или механизм", en: "Try to fix the device or mechanism myself" } },
    ],
  },
  {
    id: 9, text: { kk: "Саған қай дағды оңай беріледі?", ru: "Какой навык даётся тебе легче?", en: "Which skill comes easier to you?" },
    options: [
      { w: { A: 2, I: 1 }, text: { kk: "Сурет салу немесе дизайн сезімі", ru: "Рисование или чувство дизайна", en: "Drawing or a sense of design" } },
      { w: { E: 2, S: 1 }, text: { kk: "Басқаларды сендіру және сөйлеу", ru: "Убеждать и выступать", en: "Persuading and public speaking" } },
      { w: { C: 2, I: 1 }, text: { kk: "Мұқият, ұқыптылық пен жадыны қажет ететін істер", ru: "Дела, требующие аккуратности и памяти", en: "Tasks needing care and memory" } },
      { w: { A: 1, S: 1 }, text: { kk: "Оқиға жазу, тіл мен грамматика", ru: "Писать истории, язык и грамматика", en: "Writing stories, language and grammar" } },
    ],
  },
  {
    id: 10, text: { kk: "Қай орта саған жайлы?", ru: "Какая среда тебе комфортна?", en: "Which environment suits you?" },
    options: [
      { w: { I: 2, C: 1 }, text: { kk: "Компьютер мен тыныш жұмыс үстелі", ru: "Компьютер и тихий рабочий стол", en: "A computer and a quiet desk" } },
      { w: { S: 2, E: 1 }, text: { kk: "Адамдар көп, қарым-қатынасы жанды орта", ru: "Среда с людьми и живым общением", en: "A lively place full of people" } },
      { w: { I: 2, S: 1 }, text: { kk: "Зертхана немесе аурухана", ru: "Лаборатория или больница", en: "A lab or a hospital" } },
      { w: { R: 2, C: 1 }, text: { kk: "Шеберхана, цех немесе құрылыс алаңы", ru: "Мастерская, цех или стройплощадка", en: "A workshop, plant or construction site" } },
    ],
  },
];

const BADGES = [
  { id: "firstTest", name: { kk: "Алғашқы қадам", ru: "Первый шаг", en: "First step" }, desc: { kk: "Алғашқы тестіңді толық аяқтадың. Жол басталды!", ru: "Ты полностью прошёл первый тест. Путь начат!", en: "You completed your first test. The journey has begun!" } },
  { id: "firstFav", name: { kk: "Жүрек таңбасы", ru: "Отметка сердцем", en: "Heart mark" }, desc: { kk: "Таңдаулыға алғашқы мамандықты қостың.", ru: "Ты добавил первую профессию в избранное.", en: "You added your first career to favorites." } },
  { id: "compare", name: { kk: "Таңдау шебері", ru: "Мастер выбора", en: "Choice master" }, desc: { kk: "Екі мамандықты салыстырып көрдің.", ru: "Ты сравнил две профессии.", en: "You compared two careers." } },
];

const TIPS = [
  { kk: "Табысты емес, қызықты істі тап — шабыт күнде келеді.", ru: "Ищи не прибыльное, а интересное дело — вдохновение придёт само.", en: "Look for interesting work, not just profitable — passion follows." },
  { kk: "Бір мамандыққа тоқтама: кемінде 3 жолды салыстырып көр.", ru: "Не останавливайся на одной профессии: сравни хотя бы 3 пути.", en: "Don't settle on one career: compare at least 3 paths." },
  { kk: "Бүгінгі дағды — ертеңгі мамандығың. Кішкене болса да күнде үйрен.", ru: "Сегодняшний навык — завтрашняя профессия. Учись понемногу каждый день.", en: "Today's skill is tomorrow's career. Learn a little every day." },
  { kk: "Жалғыз шешпе: ата-анаңмен, мұғаліммен ақылдас.", ru: "Не решай в одиночку: посоветуйся с родителями и учителем.", en: "Don't decide alone: talk with your parents and teacher." },
  { kk: "Қателесуден қорықпа — әр таңдау сені өз жолыңа жақындатады.", ru: "Не бойся ошибиться — каждый выбор приближает тебя к своему пути.", en: "Don't fear mistakes — every choice brings you closer to your path." },
];

const FAQ = [
  { q: { kk: "Тест қаншалықты нақты?", ru: "Насколько точен тест?", en: "How accurate is the test?" }, a: { kk: "Тест RIASEC (Holland) моделіне негізделген — қызығушылығыңа қарай бағыт көрсетеді. Бұл кеңес, түпкілікті шешім емес.", ru: "Тест основан на модели RIASEC (Холланда) и показывает направление по твоим интересам. Это совет, а не окончательное решение.", en: "The test is based on the RIASEC (Holland) model and points to a direction from your interests. It's advice, not a final decision." } },
  { q: { kk: "Деректер қайдан алынған?", ru: "Откуда данные?", en: "Where does the data come from?" }, a: { kk: "Мамандық сипаттамалары мен ЖОО тізімі ашық дереккөздерге негізделген. Жалақы — 2025–2026 жж. ШАМАМЕН бағалау, ресми статистика емес.", ru: "Описания профессий и список вузов основаны на открытых источниках. Зарплата — ПРИБЛИЗИТЕЛЬНАЯ оценка 2025–2026 гг., не официальная статистика.", en: "Career descriptions and university lists are based on open sources. Salaries are APPROXIMATE 2025–2026 estimates, not official statistics." } },
  { q: { kk: "Тіркелу керек пе?", ru: "Нужна ли регистрация?", en: "Do I need to register?" }, a: { kk: "Тестке кіру үшін тіркелу қажет. Барлық деректер тек сенің браузеріңде (localStorage) сақталады.", ru: "Для доступа к тесту нужна регистрация. Все данные хранятся только в твоём браузере (localStorage).", en: "You need to register to access the test. All data is stored only in your browser (localStorage)." } },
  { q: { kk: "Нәтижем сақтала ма?", ru: "Сохранится ли мой результат?", en: "Is my result saved?" }, a: { kk: "Иә, соңғы нәтижелерің мен таңдаулыларың осы браузерде сақталады. Басқа құрылғыда ашсаң, олар көрінбейді.", ru: "Да, последние результаты и избранное сохраняются в этом браузере. На другом устройстве их не будет.", en: "Yes, your recent results and favorites are saved in this browser. They won't appear on another device." } },
  { q: { kk: "Тестті қайта тапсыруға бола ма?", ru: "Можно ли пройти тест заново?", en: "Can I retake the test?" }, a: { kk: "Әрине. «Қайта тапсыру» арқылы жаңадан өтесің — қызығушылық уақыт өте өзгеруі мүмкін.", ru: "Конечно. Через «Пройти заново» можно пройти снова — интересы со временем меняются.", en: "Of course. Use 'Retake' to take it again — interests change over time." } },
];

/* ============================================================
   Ұқсас мамандықтар (related) — әр мамандыққа
   ============================================================ */
const RELATED = {
  programmer: ["cybersec", "data_analyst", "ux_designer"],
  cybersec: ["programmer", "data_analyst", "engineer"],
  data_analyst: ["programmer", "accountant", "marketer"],
  doctor: ["nurse", "pharmacist", "psychologist"],
  nurse: ["doctor", "pharmacist", "psychologist"],
  pharmacist: ["doctor", "nurse", "data_analyst"],
  marketer: ["data_analyst", "graphic_designer", "entrepreneur"],
  accountant: ["data_analyst", "logist", "lawyer"],
  entrepreneur: ["marketer", "logist", "accountant"],
  graphic_designer: ["ux_designer", "marketer", "journalist"],
  ux_designer: ["graphic_designer", "programmer", "marketer"],
  engineer: ["builder", "logist", "cybersec"],
  builder: ["engineer", "logist", "entrepreneur"],
  logist: ["engineer", "accountant", "entrepreneur"],
  lawyer: ["journalist", "translator", "accountant"],
  journalist: ["translator", "marketer", "lawyer"],
  translator: ["journalist", "teacher", "lawyer"],
  teacher: ["psychologist", "translator", "journalist"],
  psychologist: ["teacher", "doctor", "nurse"],
};

/* ============================================================
   Сенім блогы: "Бір күн осы мамандықта" + "Миф пен шындық"
   (егжей-тегжейлі профильденген мамандықтар үшін)
   ============================================================ */
const TRUST = {
  programmer: {
    dayInLife: {
      kk: "Таңертең команда жиналысы: кеше істегеніңді айтасың. Күндіз код жазасың, қателерді (bug) түзетесің, басқа әзірлеушілермен кодты тексересің. Көбі — компьютермен тыныш жұмыс, бірақ командамен үнемі байланыс бар.",
      ru: "Утром созвон с командой: рассказываешь, что сделал вчера. Днём пишешь код, чинишь баги, ревьюишь код коллег. В основном тихая работа за компьютером, но с постоянным общением в команде.",
      en: "Morning stand-up with the team: you share yesterday's work. During the day you write code, fix bugs, review colleagues' code. Mostly quiet work at a computer, but with constant team communication.",
    },
    myth: [
      { myth: { kk: "Бағдарламашы үйде отырып оңай ақша табады.", ru: "Программист сидит дома и легко зарабатывает.", en: "A programmer just sits at home and earns easy money." },
        reality: { kk: "Көп оқисың, дедлайн болады, ағылшын керек, үнемі жаңаны үйренесің.", ru: "Много учишься, есть дедлайны, нужен английский, постоянно осваиваешь новое.", en: "You study a lot, face deadlines, need English, and constantly learn new things." } },
      { myth: { kk: "Математиканы өте жақсы білу шарт.", ru: "Нужно отлично знать математику.", en: "You must be great at maths." },
        reality: { kk: "Логика мен тұрақтылық маңыздырақ; күрделі математика көп бағытта қажет емес.", ru: "Важнее логика и усидчивость; сложная математика нужна не везде.", en: "Logic and persistence matter more; advanced maths isn't needed everywhere." } },
    ],
  },
  doctor: {
    dayInLife: {
      kk: "Таңертең науқастарды аралау, диагноз қою, ем тағайындау. Күндіз қабылдау, құжат толтыру, кезекшілік болуы мүмкін. Жауапкершілік жоғары, эмоциялық жүктеме бар.",
      ru: "Утром обход пациентов, постановка диагнозов, назначение лечения. Днём приём, оформление документов, возможны дежурства. Высокая ответственность и эмоциональная нагрузка.",
      en: "Morning ward rounds, diagnosing, prescribing treatment. Daytime appointments, paperwork, possible on-call shifts. High responsibility and emotional load.",
    },
    myth: [
      { myth: { kk: "Дәрігер бірден көп ақша табады.", ru: "Врач сразу много зарабатывает.", en: "Doctors earn a lot right away." },
        reality: { kk: "Оқу ұзақ (6+ жыл), бастапқы жалақы орташа, тәжірибемен өседі.", ru: "Учёба долгая (6+ лет), стартовая зарплата средняя, растёт с опытом.", en: "Training is long (6+ years), starting pay is modest, grows with experience." } },
      { myth: { kk: "Қанды көтере алмасаң, медицинаға жол жоқ.", ru: "Если не переносишь кровь — медицина не для тебя.", en: "If you can't stand blood, medicine isn't for you." },
        reality: { kk: "Қансыз көп бағыт бар: терапевт, диагностика, лаборатория, психиатрия.", ru: "Есть много направлений без крови: терапевт, диагностика, лаборатория, психиатрия.", en: "Many fields involve no blood: internal medicine, diagnostics, lab, psychiatry." } },
    ],
  },
  marketer: {
    dayInLife: {
      kk: "Күн жоспарлаудан басталады: науқан идеялары, контент, жарнама. Сандарды талдайсың (қай жарнама жұмыс істеді), әлеуметтік желіні жүргізесің, дизайнермен және сатумен байланысасың.",
      ru: "День начинается с планирования: идеи кампаний, контент, реклама. Анализируешь цифры (какая реклама сработала), ведёшь соцсети, общаешься с дизайнером и продажами.",
      en: "The day starts with planning: campaign ideas, content, ads. You analyse numbers (which ad worked), run social media, and coordinate with design and sales.",
    },
    myth: [
      { myth: { kk: "Маркетинг — тек әдемі суреттер.", ru: "Маркетинг — это только красивые картинки.", en: "Marketing is just pretty pictures." },
        reality: { kk: "Негізі — сандар мен талдау: аудитория, бюджет, нәтиже.", ru: "В основе — цифры и анализ: аудитория, бюджет, результат.", en: "At its core it's numbers and analysis: audience, budget, results." } },
      { myth: { kk: "Арнайы білім қажет емес, кез келген жасай алады.", ru: "Специальных знаний не нужно, может любой.", en: "No special knowledge needed, anyone can do it." },
        reality: { kk: "Стратегия, аналитика мен құралдарды үйрену керек; бәсеке жоғары.", ru: "Нужно учить стратегию, аналитику и инструменты; конкуренция высокая.", en: "You must learn strategy, analytics and tools; competition is high." } },
    ],
  },
};
