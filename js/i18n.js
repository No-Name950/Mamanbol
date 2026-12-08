/* ============================================================
   MamanBol — көптілділік (i18n.js)  ·  kk / ru / en
   ============================================================ */
(function (global) {
  "use strict";
  const KEY = "mamanbol_lang";
  const LANGS = ["kk", "ru", "en"];
  const listeners = [];

  const DICT = {
    kk: {
      "nav.problem": "Мәселе", "nav.how": "Қалай", "nav.cats": "Бағыттар", "nav.riasec": "RIASEC",
      "auth.signin": "Кіру",
      "hero.eyebrow": "БОЛАШАҚ · МАМАНДЫҚ · ТАҢДАУ",
      "hero.sub": "Қызығушылығың мен қабілетіңді 3 минутта оқып,<br>саған лайық мамандықты ашатын интерактивті жүйе.",
      "hero.cta": "Тестті бастау →", "hero.cta2": "Қалай жұмыс істейді",
      "hero.scroll": "айналдырыңыз",
      "problem.label": "01 — МӘСЕЛЕ", "problem.title": "Мыңдаған мамандық. Бір ғана сен.",
      "problem.lead": "Оқушылар мен студенттердің көбі мамандықты кездейсоқ, достың кеңесімен немесе модаға қарап таңдайды. Нәтижесінде — қызығы жоқ жұмыс пен қайта оқу.",
      "problem.c1": "студент таңдаған мамандығына күмәнмен қарайды",
      "problem.c2n": "1-ші", "problem.c2": "курста ауысу — ең жиі кездесетін өкініш",
      "problem.c3": "нұсқа бар, бірақ бағыт көрсететін жүйе жоқ",
      "how.label": "02 — ҚАЛАЙ ЖҰМЫС ІСТЕЙДІ", "how.title": "Үш қадам — нақты бағыт",
      "how.s1t": "Тест", "how.s1d": "RIASEC (Holland) моделіне негізделген 10 сұрақ. Әр жауап сенің бейіміңді өлшейді.",
      "how.s2t": "Талдау", "how.s2d": "Жүйе жеке RIASEC кодыңды есептеп, 7 бағыт бойынша сәйкестігіңді шығарады.",
      "how.s3t": "Бағыт", "how.s3d": "Саған лайық ТОП-3 мамандық: жалақы, сұраныс, ЖОО және «қалай болуға болады» картасы.",
      "cats.label": "03 — БАҒЫТТАР", "cats.title": "7 әлем.<br>Біреуі — сенікі.", "cats.lead": "Оңға айналдыр →",
      "riasec.label": "04 — ҒЫЛЫМИ НЕГІЗ", "riasec.title": "RIASEC — сенің кодың",
      "riasec.lead": "Джон Холландтың моделі адам бейімділігін алты типке бөледі. Жауаптарың осы типтерге балл жинайды, ал нәтиже — үш әріптен тұратын жеке кодың.",
      "riasec.r": "Реалист — практика, техника", "riasec.i": "Зерттеуші — талдау, ғылым",
      "riasec.a": "Шығармашыл — өнер, дизайн", "riasec.s": "Әлеуметтік — адамдар, көмек",
      "riasec.e": "Кәсіпкер — көшбасшылық", "riasec.c": "Жүйелі — тәртіп, нақтылық",
      "stats.l1": "мамандық каталогта", "stats.l2": "бағыт / әлем", "stats.l3": "сұрақтық тест", "stats.l4": "минут уақыт",
      "cta.title": "Дайынсың ба?", "cta.lead": "Тіркел, тесттен өт және өз жолыңды тап.", "cta.btn": "Қазір бастау →",
      "foot": "MamanBol · мамандық таңдауға көмектесетін жүйе · класс жобасы<br>Жалақы мен деректер — 2025–2026 жж. шамамен бағалау.",
      "auth.login": "Кіру", "auth.register": "Тіркелу",
      "auth.title.login": "Қайта оралуыңмен!", "auth.title.register": "Жаңа есептік жазба",
      "auth.name": "Атыңыз", "auth.email": "Email", "auth.password": "Құпиясөз",
      "auth.note": "Демо-авторизация: деректер тек осы браузерде (localStorage) сақталады.",
      "auth.toTest": "Тестке өту", "auth.logout": "Шығу",
      "auth.gate": "Бастау үшін алдымен тіркел", "auth.welcome": "Қош келдің",
      "auth.err.name": "Атыңызды енгізіңіз (кемінде 2 таңба).", "auth.err.email": "Жарамды email енгізіңіз.",
      "auth.err.pw": "Құпиясөз кемінде 6 таңба болуы тиіс.", "auth.err.exists": "Бұл email бұрыннан тіркелген. Кіруді таңдаңыз.",
      "auth.err.nouser": "Мұндай қолданушы табылмады. Алдымен тіркеліңіз.", "auth.err.wrongpw": "Құпиясөз қате.", "auth.err.generic": "Қате: серверге қосыла алмадым.",
      /* app */
      "app.home": "← Басты", "app.quiz": "Тест", "app.catalog": "Каталог", "app.compare": "Салыстыру",
      "app.favs": "Таңдаулылар", "app.faq": "FAQ",
      "app.q.counter": "сұрақ", "app.q.back": "← Артқа", "app.q.next": "Келесі →", "app.q.see": "Нәтижені көру",
      "app.res.code": "Сенің жеке кодың (RIASEC)", "app.res.match": "Бағыттар бойынша сәйкестік",
      "app.res.top": "Саған ұсынылатын ТОП-3 мамандық", "app.res.more": "Толығырақ",
      "app.res.copy": "Нәтижені көшіру", "app.res.copied": "Нәтиже көшірілді ✓", "app.res.retake": "Қайта тапсыру",
      "app.res.all": "Барлық мамандық каталогы", "app.res.prev": "Алдыңғы нәтиже",
      "app.res.disc": "* Жалақы деректері — шамамен бағалау. Нәтиже — кеңес, түпкілікті шешім емес.",
      "app.res.none": "Әзірге нәтиже жоқ. Алдымен тесттен өт.",
      "app.cat.title": "Мамандықтар каталогы", "app.cat.sub": "Барлығы {n} мамандық. Санат бойынша сүзіп, іздеуге болады.",
      "app.cat.search": "Мамандықты іздеу...", "app.cat.all": "Барлығы", "app.cat.empty": "Ештеңе табылмады 🔍",
      "app.prof.back": "← Каталогқа", "app.prof.skills": "Қажетті дағдылар", "app.prof.where": "Қай жерде оқуға болады",
      "app.prof.road": "Қалай болуға болады?", "app.prof.res": "Тегін оқу ресурстары",
      "app.prof.cmp": "Басқа мамандықпен салыстыру", "app.prof.toCat": "Каталогқа оралу",
      "app.prof.salary": "Жалақы (шамамен, ₸/ай)", "app.prof.demand": "Сұраныс", "app.prof.unt": "ЕНТ пәндері",
      "app.favs.title": "Таңдаулы мамандықтар", "app.favs.count": "Сен {n} мамандықты сақтадың.",
      "app.favs.empty": "Әзірге таңдаулы мамандық жоқ. Каталогтан ♥ басып сақта.", "app.favs.go": "Каталогқа өту",
      "app.cmp.title": "Мамандықтарды салыстыру", "app.cmp.sub": "Екі мамандықты таңдап, қатар салыстыр.",
      "app.cmp.param": "Параметр", "app.cmp.cat": "Санат", "app.cmp.uni": "ЖОО", "app.cmp.skills": "Негізгі дағдылар",
      "app.faq.title": "Жиі қойылатын сұрақтар",
      "app.fav.added": "Таңдаулыға қосылды ♥", "app.fav.removed": "Таңдаулыдан алынды",
      "app.ach": "🏆 Жаңа жетістік: ",
      "demand.high": "Жоғары сұраныс", "demand.mid": "Орташа сұраныс", "demand.low": "Төмен сұраныс",
      "subj.math": "Математика", "subj.phys": "Физика", "subj.chem": "Химия", "subj.bio": "Биология",
      "subj.geo": "География", "subj.hist": "Дүниежүзі тарихы", "subj.law": "Құқық негіздері",
      "subj.creative": "Шығармашылық емтихан", "subj.foreign": "Шет тілі", "subj.elective": "Таңдаған пәні", "subj.dash": "—",
    },
    ru: {
      "nav.problem": "Проблема", "nav.how": "Как", "nav.cats": "Направления", "nav.riasec": "RIASEC",
      "auth.signin": "Войти",
      "hero.eyebrow": "БУДУЩЕЕ · ПРОФЕССИЯ · ВЫБОР",
      "hero.sub": "Интерактивная система, которая за 3 минуты считывает твои интересы<br>и способности и подбирает подходящую профессию.",
      "hero.cta": "Пройти тест →", "hero.cta2": "Как это работает",
      "hero.scroll": "листайте",
      "problem.label": "01 — ПРОБЛЕМА", "problem.title": "Тысячи профессий. И только один ты.",
      "problem.lead": "Многие школьники и студенты выбирают профессию случайно, по совету друзей или по моде. В итоге — нелюбимая работа и переучивание.",
      "problem.c1": "студентов сомневаются в выбранной профессии",
      "problem.c2n": "1-й", "problem.c2": "курс — самое частое время разочарования и перевода",
      "problem.c3": "вариантов есть, но системы-навигатора нет",
      "how.label": "02 — КАК ЭТО РАБОТАЕТ", "how.title": "Три шага — ясное направление",
      "how.s1t": "Тест", "how.s1d": "10 вопросов на основе модели RIASEC (Холланда). Каждый ответ измеряет твою склонность.",
      "how.s2t": "Анализ", "how.s2d": "Система считает твой личный код RIASEC и показывает совпадение по 7 направлениям.",
      "how.s3t": "Направление", "how.s3d": "Твои ТОП-3 профессии: зарплата, спрос, вузы и карта «как стать».",
      "cats.label": "03 — НАПРАВЛЕНИЯ", "cats.title": "7 миров.<br>Один — твой.", "cats.lead": "Листай вправо →",
      "riasec.label": "04 — НАУЧНАЯ ОСНОВА", "riasec.title": "RIASEC — твой код",
      "riasec.lead": "Модель Джона Холланда делит склонности человека на шесть типов. Ответы набирают баллы по ним, а результат — твой личный трёхбуквенный код.",
      "riasec.r": "Реалист — практика, техника", "riasec.i": "Исследователь — анализ, наука",
      "riasec.a": "Творец — искусство, дизайн", "riasec.s": "Социальный — люди, помощь",
      "riasec.e": "Предприниматель — лидерство", "riasec.c": "Систематик — порядок, точность",
      "stats.l1": "профессий в каталоге", "stats.l2": "направлений / миров", "stats.l3": "вопросов в тесте", "stats.l4": "минуты времени",
      "cta.title": "Готов?", "cta.lead": "Зарегистрируйся, пройди тест и найди свой путь.", "cta.btn": "Начать сейчас →",
      "foot": "MamanBol · система помощи в выборе профессии · учебный проект<br>Зарплаты и данные — приблизительная оценка 2025–2026 гг.",
      "auth.login": "Вход", "auth.register": "Регистрация",
      "auth.title.login": "С возвращением!", "auth.title.register": "Новый аккаунт",
      "auth.name": "Имя", "auth.email": "Email", "auth.password": "Пароль",
      "auth.note": "Демо-авторизация: данные хранятся только в этом браузере (localStorage).",
      "auth.toTest": "Перейти к тесту", "auth.logout": "Выйти",
      "auth.gate": "Чтобы начать, сначала зарегистрируйся", "auth.welcome": "Добро пожаловать",
      "auth.err.name": "Введите имя (минимум 2 символа).", "auth.err.email": "Введите корректный email.",
      "auth.err.pw": "Пароль должен быть не короче 6 символов.", "auth.err.exists": "Этот email уже зарегистрирован. Выберите вход.",
      "auth.err.nouser": "Пользователь не найден. Сначала зарегистрируйтесь.", "auth.err.wrongpw": "Неверный пароль.", "auth.err.generic": "Ошибка: не удалось подключиться к серверу.",
      "app.home": "← Главная", "app.quiz": "Тест", "app.catalog": "Каталог", "app.compare": "Сравнение",
      "app.favs": "Избранное", "app.faq": "FAQ",
      "app.q.counter": "вопрос", "app.q.back": "← Назад", "app.q.next": "Далее →", "app.q.see": "Смотреть результат",
      "app.res.code": "Твой личный код (RIASEC)", "app.res.match": "Совпадение по направлениям",
      "app.res.top": "Рекомендуемые ТОП-3 профессии", "app.res.more": "Подробнее",
      "app.res.copy": "Скопировать результат", "app.res.copied": "Результат скопирован ✓", "app.res.retake": "Пройти заново",
      "app.res.all": "Весь каталог профессий", "app.res.prev": "Прошлый результат",
      "app.res.disc": "* Данные о зарплате — приблизительная оценка. Результат — совет, а не окончательное решение.",
      "app.res.none": "Результата пока нет. Сначала пройди тест.",
      "app.cat.title": "Каталог профессий", "app.cat.sub": "Всего {n} профессий. Можно фильтровать по категориям и искать.",
      "app.cat.search": "Поиск профессии...", "app.cat.all": "Все", "app.cat.empty": "Ничего не найдено 🔍",
      "app.prof.back": "← В каталог", "app.prof.skills": "Необходимые навыки", "app.prof.where": "Где учиться",
      "app.prof.road": "Как стать?", "app.prof.res": "Бесплатные ресурсы",
      "app.prof.cmp": "Сравнить с другой профессией", "app.prof.toCat": "Вернуться в каталог",
      "app.prof.salary": "Зарплата (примерно, ₸/мес)", "app.prof.demand": "Спрос", "app.prof.unt": "Предметы ЕНТ",
      "app.favs.title": "Избранные профессии", "app.favs.count": "Ты сохранил {n} профессий.",
      "app.favs.empty": "Избранных профессий пока нет. Жми ♥ в каталоге.", "app.favs.go": "Перейти в каталог",
      "app.cmp.title": "Сравнение профессий", "app.cmp.sub": "Выбери две профессии и сравни рядом.",
      "app.cmp.param": "Параметр", "app.cmp.cat": "Категория", "app.cmp.uni": "Вузы", "app.cmp.skills": "Ключевые навыки",
      "app.faq.title": "Частые вопросы",
      "app.fav.added": "Добавлено в избранное ♥", "app.fav.removed": "Убрано из избранного",
      "app.ach": "🏆 Новое достижение: ",
      "demand.high": "Высокий спрос", "demand.mid": "Средний спрос", "demand.low": "Низкий спрос",
      "subj.math": "Математика", "subj.phys": "Физика", "subj.chem": "Химия", "subj.bio": "Биология",
      "subj.geo": "География", "subj.hist": "Всемирная история", "subj.law": "Основы права",
      "subj.creative": "Творческий экзамен", "subj.foreign": "Иностранный язык", "subj.elective": "Профильный предмет", "subj.dash": "—",
    },
    en: {
      "nav.problem": "Problem", "nav.how": "How", "nav.cats": "Paths", "nav.riasec": "RIASEC",
      "auth.signin": "Sign in",
      "hero.eyebrow": "FUTURE · CAREER · CHOICE",
      "hero.sub": "An interactive system that reads your interests and abilities<br>in 3 minutes and reveals the career that fits you.",
      "hero.cta": "Start the test →", "hero.cta2": "How it works",
      "hero.scroll": "scroll",
      "problem.label": "01 — THE PROBLEM", "problem.title": "Thousands of careers. Only one you.",
      "problem.lead": "Most pupils and students pick a career at random, on a friend's advice, or by what's trendy. The result — a job they dislike and having to retrain.",
      "problem.c1": "of students doubt the career they chose",
      "problem.c2n": "1st", "problem.c2": "year — the most common time for regret and transfer",
      "problem.c3": "options exist, but no system to guide you",
      "how.label": "02 — HOW IT WORKS", "how.title": "Three steps — a clear direction",
      "how.s1t": "Test", "how.s1d": "10 questions based on the RIASEC (Holland) model. Each answer measures your inclination.",
      "how.s2t": "Analysis", "how.s2d": "The system computes your personal RIASEC code and your match across 7 directions.",
      "how.s3t": "Direction", "how.s3d": "Your TOP-3 careers: salary, demand, universities and a 'how to become' roadmap.",
      "cats.label": "03 — PATHS", "cats.title": "7 worlds.<br>One is yours.", "cats.lead": "Scroll right →",
      "riasec.label": "04 — SCIENTIFIC BASIS", "riasec.title": "RIASEC — your code",
      "riasec.lead": "John Holland's model splits a person's inclinations into six types. Your answers score points across them, and the result is your personal three-letter code.",
      "riasec.r": "Realistic — hands-on, technical", "riasec.i": "Investigative — analysis, science",
      "riasec.a": "Artistic — art, design", "riasec.s": "Social — people, helping",
      "riasec.e": "Enterprising — leadership", "riasec.c": "Conventional — order, precision",
      "stats.l1": "careers in the catalog", "stats.l2": "directions / worlds", "stats.l3": "questions in the test", "stats.l4": "minutes of your time",
      "cta.title": "Ready?", "cta.lead": "Sign up, take the test and find your path.", "cta.btn": "Start now →",
      "foot": "MamanBol · a career-choice helper · class project<br>Salaries and data are approximate 2025–2026 estimates.",
      "auth.login": "Sign in", "auth.register": "Sign up",
      "auth.title.login": "Welcome back!", "auth.title.register": "New account",
      "auth.name": "Name", "auth.email": "Email", "auth.password": "Password",
      "auth.note": "Demo auth: data is stored only in this browser (localStorage).",
      "auth.toTest": "Go to the test", "auth.logout": "Log out",
      "auth.gate": "Sign up first to begin", "auth.welcome": "Welcome",
      "auth.err.name": "Enter your name (at least 2 characters).", "auth.err.email": "Enter a valid email.",
      "auth.err.pw": "Password must be at least 6 characters.", "auth.err.exists": "This email is already registered. Choose sign in.",
      "auth.err.nouser": "No such user. Please sign up first.", "auth.err.wrongpw": "Wrong password.", "auth.err.generic": "Error: could not reach the server.",
      "app.home": "← Home", "app.quiz": "Test", "app.catalog": "Catalog", "app.compare": "Compare",
      "app.favs": "Favorites", "app.faq": "FAQ",
      "app.q.counter": "question", "app.q.back": "← Back", "app.q.next": "Next →", "app.q.see": "See result",
      "app.res.code": "Your personal code (RIASEC)", "app.res.match": "Match by direction",
      "app.res.top": "Your recommended TOP-3 careers", "app.res.more": "Details",
      "app.res.copy": "Copy result", "app.res.copied": "Result copied ✓", "app.res.retake": "Retake",
      "app.res.all": "Full career catalog", "app.res.prev": "Previous result",
      "app.res.disc": "* Salary data are approximate estimates. The result is advice, not a final decision.",
      "app.res.none": "No result yet. Take the test first.",
      "app.cat.title": "Career catalog", "app.cat.sub": "{n} careers in total. Filter by category and search.",
      "app.cat.search": "Search a career...", "app.cat.all": "All", "app.cat.empty": "Nothing found 🔍",
      "app.prof.back": "← To catalog", "app.prof.skills": "Required skills", "app.prof.where": "Where to study",
      "app.prof.road": "How to become one?", "app.prof.res": "Free learning resources",
      "app.prof.cmp": "Compare with another career", "app.prof.toCat": "Back to catalog",
      "app.prof.salary": "Salary (approx., ₸/mo)", "app.prof.demand": "Demand", "app.prof.unt": "UNT subjects",
      "app.favs.title": "Favorite careers", "app.favs.count": "You saved {n} careers.",
      "app.favs.empty": "No favorites yet. Tap ♥ in the catalog.", "app.favs.go": "Go to catalog",
      "app.cmp.title": "Compare careers", "app.cmp.sub": "Pick two careers and compare side by side.",
      "app.cmp.param": "Parameter", "app.cmp.cat": "Category", "app.cmp.uni": "Universities", "app.cmp.skills": "Key skills",
      "app.faq.title": "Frequently asked questions",
      "app.fav.added": "Added to favorites ♥", "app.fav.removed": "Removed from favorites",
      "app.ach": "🏆 New achievement: ",
      "demand.high": "High demand", "demand.mid": "Medium demand", "demand.low": "Low demand",
      "subj.math": "Mathematics", "subj.phys": "Physics", "subj.chem": "Chemistry", "subj.bio": "Biology",
      "subj.geo": "Geography", "subj.hist": "World History", "subj.law": "Basics of Law",
      "subj.creative": "Creative exam", "subj.foreign": "Foreign language", "subj.elective": "Elective subject", "subj.dash": "—",
    },
  };

  function getLang() { let l = localStorage.getItem(KEY); return LANGS.includes(l) ? l : "kk"; }
  function t(key, lang) { const l = lang || getLang(); return (DICT[l] && DICT[l][key]) || DICT.kk[key] || key; }

  function apply(root) {
    root = root || document;
    const l = getLang();
    document.documentElement.setAttribute("lang", l);
    root.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.getAttribute("data-i18n")));
    root.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.getAttribute("data-i18n-html")));
    root.querySelectorAll("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))));
    root.querySelectorAll("[data-lang-btn]").forEach(b => b.classList.toggle("active", b.getAttribute("data-lang-btn") === l));
  }

  function setLang(l) {
    if (!LANGS.includes(l)) return;
    localStorage.setItem(KEY, l);
    apply(document);
    listeners.forEach(fn => { try { fn(l); } catch {} });
  }

  function onChange(fn) { listeners.push(fn); return () => { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); }; }

  /* Тіл ауыстырғыш UI құру (сегментті бақылау) */
  function buildSwitcher(mount) {
    if (!mount) return;
    mount.innerHTML = LANGS.map(l => `<button data-lang-btn="${l}">${l.toUpperCase()}</button>`).join("");
    mount.querySelectorAll("[data-lang-btn]").forEach(b => b.onclick = () => setLang(b.getAttribute("data-lang-btn")));
    apply(mount);
  }

  global.I18n = { LANGS, getLang, setLang, t, apply, onChange, buildSwitcher };
})(window);
