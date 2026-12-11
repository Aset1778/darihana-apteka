/* ==================== 1. ДӘРІЛІК ПРЕПАРАТТАР МЕН ДӘРІХАНАЛАР БАЗАСЫ ==================== */
const DEFAULT_DRUGS = [
    {
        id: 1,
        name: "Но-шпа 40 мг",
        inn: "Дротаверин",
        category: "Асқазан және ішек",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Хиноин, Венгрия",
        price: 1650,
        stock: 34,
        symptoms: "іш ауруы, іш түйілуі, спазм, бүйрек шаншуы, асқазан ауруы, боль в животе, спазмы",
        contra: "бүйрек және бауыр жеткіліксіздігі, 6 жасқа дейінгі балалар",
        dosage: "Ересектерге 40-80 мг (1-2 таблетка) күніне 2-3 рет."
    },
    {
        id: 2,
        name: "Дротаверин 40 мг",
        inn: "Дротаверин",
        category: "Асқазан және ішек",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Химфарм (SANTO), Қазақстан",
        price: 540,
        stock: 52,
        symptoms: "іш ауруы, іш түйілуі, спазм, тегіс бұлшықет спазмы, боль в животе",
        contra: "ауыр жүрек жеткіліксіздігі, компоненттерге сезімталдық",
        dosage: "Ересектерге 1-2 таблеткадан тәулігіне 2-3 рет."
    },
    {
        id: 3,
        name: "Парацетамол 500 мг",
        inn: "Парацетамол",
        category: "Ауырсыну мен қызуға",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Химфарм (SANTO), Қазақстан",
        price: 420,
        stock: 68,
        symptoms: "қызу көтерілу, бас ауруы, тіс ауруы, суық тию, ЖРВИ, температура, головная боль, жар, простуда",
        contra: "бауыр функциясының ауыр бұзылулары, алкоголизм",
        dosage: "500 мг-ден күніне 3-4 рет, тәуліктік ең жоғары доза 4 г."
    },
    {
        id: 4,
        name: "Панадол Бэби суспензия 120 мг/5 мл",
        inn: "Парацетамол",
        category: "Ауырсыну мен қызуға",
        form: "суспензия",
        rx: "otc",
        manufacturer: "Farmaclair, Франция",
        price: 1890,
        stock: 19,
        symptoms: "қызу көтерілу, балалардағы қызу, тіс шығу, суық тию, температура у детей",
        contra: "3 айға дейінгі нәрестелер, парацетамолға аллергия",
        dosage: "Баланың салмағына қарай 10-15 мг/кг бір реттік доза."
    },
    {
        id: 5,
        name: "Нурофен балаларға арналған суспензия 100 мг/5 мл",
        inn: "Ибупрофен",
        category: "Ауырсыну мен қызуға",
        form: "суспензия",
        rx: "otc",
        manufacturer: "Рекитт Бенкизер, Ұлыбритания",
        price: 2350,
        stock: 22,
        symptoms: "қызу көтерілу, суық тию, ЖРВИ, құлақ ауруы, тамақ ауруы, бас ауруы, жар, простуда",
        contra: "асқазан жарасы, бронх демікпесі, 3 айға дейінгі балалар",
        dosage: "Бала салмағына қарай 5-10 мг/кг күніне 3 рет."
    },
    {
        id: 6,
        name: "Ибупрофен 400 мг",
        inn: "Ибупрофен",
        category: "Ауырсыну мен қызуға",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Борисов медпрепараттар зауыты, Беларусь",
        price: 760,
        stock: 41,
        symptoms: "бас ауруы, буын ауруы, қабыну, қызу көтерілу, арқа ауруы, головная боль, суставы, спина",
        contra: "асқазан-ішек жолдарының эрозиялық-жаралы зақымдануы",
        dosage: "400 мг-ден күніне 2-3 рет тамақтан кейін."
    },
    {
        id: 7,
        name: "Мезим Форте",
        inn: "Панкреатин",
        category: "Асқазан және ішек",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Берлин-Хеми, Германия",
        price: 1580,
        stock: 29,
        symptoms: "ас қорыту бұзылуы, іш кебу, ауырлық сезімі, пищеварение, тяжесть в желудке, вздутие",
        contra: "жедел панкреатит, созылмалы панкреатиттің өршуі",
        dosage: "Тамақтану кезінде 1-2 таблеткадан сумен ішу."
    },
    {
        id: 8,
        name: "Панкреатин 25 ЕД",
        inn: "Панкреатин",
        category: "Асқазан және ішек",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Химфарм (SANTO), Қазақстан",
        price: 610,
        stock: 47,
        symptoms: "ас қорыту, фермент жетіспеушілігі, іш кебу, қыжыл, изжога, пищеварение",
        contra: "жедел панкреатит, компоненттерге жоғары сезімталдық",
        dosage: "Тамақпен бірге 1-2 таблеткадан."
    },
    {
        id: 9,
        name: "Смекта 3 г ұнтақ",
        inn: "Диосмектит",
        category: "Асқазан және ішек",
        form: "ұнтақ",
        rx: "otc",
        manufacturer: "Бофур Ипсен, Франция",
        price: 2150,
        stock: 16,
        symptoms: "іш өту, диарея, улану, қыжыл, іш ауруы, іш кебу, отравление, понос",
        contra: "ішек өтімсіздігі, фруктозаға төзімсіздік",
        dosage: "1 пакетті жарты стақан суға ерітіп, күніне 3 рет."
    },
    {
        id: 10,
        name: "Амбробене сироп 15 мг/5 мл",
        inn: "Амброксол",
        category: "Жөтел және суық тию",
        form: "сироп",
        rx: "otc",
        manufacturer: "Меркле, Германия",
        price: 1920,
        stock: 27,
        symptoms: "жөтел, қақырық түсіру, бронхит, суық тию, ЖРВИ, кашель, мокрота",
        contra: "жүктіліктің I триместрі, амброксолға сезімталдық",
        dosage: "Ересектерге алғашқы 2-3 күнде 10 мл-ден күніне 3 рет."
    },
    {
        id: 11,
        name: "Амброксол 30 мг",
        inn: "Амброксол",
        category: "Жөтел және суық тию",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Химфарм (SANTO), Қазақстан",
        price: 590,
        stock: 8,
        symptoms: "жөтел, ылғалды жөтел, қақырық, трахеит, бронхит, кашель",
        contra: "асқазан жарасы, 6 жасқа дейінгі балалар",
        dosage: "1 таблеткадан күніне 3 рет тамақтан кейін."
    },
    {
        id: 12,
        name: "Супрастин 25 мг",
        inn: "Хлоропирамин",
        category: "Аллергияға қарсы",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Эгис, Венгрия",
        price: 1740,
        stock: 21,
        symptoms: "аллергия, қышу, есекжем, аллергиялық ринит, ісіну, зуд, крапивница",
        contra: "бронх демікпесінің жедел ұстамасы, жүктілік, лактация",
        dosage: "Ересектерге 25 мг-ден күніне 3-4 рет тамақ кезінде."
    },
    {
        id: 13,
        name: "Цетиризин 10 мг",
        inn: "Цетиризин",
        category: "Аллергияға қарсы",
        form: "таблетка",
        rx: "otc",
        manufacturer: "Нобел АФФ, Қазақстан",
        price: 980,
        stock: 38,
        symptoms: "аллергия, түшкіру, маусымдық аллергия, көз жасаурау, тері бөртпесі, насморк, чихание",
        contra: "бүйрек жеткіліксіздігінің терминалды сатысы, 6 жасқа дейін",
        dosage: "Ересектерге тәулігіне 1 рет 10 мг (1 таблетка)."
    },
    {
        id: 14,
        name: "Амоксиклав 875 мг + 125 мг",
        inn: "Амоксициллин + Клавулан қышқылы",
        category: "Дәрілік заттар",
        form: "таблетка",
        rx: "rx",
        manufacturer: "Сандоз, Словения",
        price: 4650,
        stock: 14,
        symptoms: "бактериялық инфекция, ангина, синусит, пневмония, отит, антибиотик",
        contra: "пенициллиндерге аллергия, сарғаю тарихы",
        dosage: "Тек дәрігердің тағайындауымен! Әдетте 1 таблеткадан әр 12 сағат сайын."
    },
    {
        id: 15,
        name: "Азитромицин 500 мг №3",
        inn: "Азитромицин",
        category: "Дәрілік заттар",
        form: "капсула",
        rx: "rx",
        manufacturer: "Химфарм (SANTO), Қазақстан",
        price: 2100,
        stock: 7,
        symptoms: "тыныс жолдарының инфекциясы, бронхит, тонзиллит, қабыну, антибиотик, ангина",
        contra: "макролидтерге жоғары сезімталдық, бауыр жеткіліксіздігі",
        dosage: "Тек дәрігер рецептісі бойынша! Күніне 1 рет 500 мг 3 күн."
    },
    {
        id: 16,
        name: "Хлоргексидин 0.05% ерітінді",
        inn: "Хлоргексидин",
        category: "Антисептиктер",
        form: "ерітінді",
        rx: "otc",
        manufacturer: "Шаншаров-Фарм, Қазақстан",
        price: 350,
        stock: 64,
        symptoms: "антисептик, жараны өңдеу, тамақ шаю, дезинфекция, горло, рана",
        contra: "дерматит, хлоргексидинге сезімталдық",
        dosage: "Сыртқы қолдануға және тамақ шаюға арналған."
    },
    {
        id: 17,
        name: "Диклофенак гель 5%",
        inn: "Диклофенак",
        category: "Ауырсыну мен қызуға",
        form: "гель",
        rx: "otc",
        manufacturer: "Хемофарм, Сербия",
        price: 1490,
        stock: 23,
        symptoms: "буын ауруы, арқа ауруы, созылу, бұлшықет қабынуы, остеохондроз, мазь, суставы, спина",
        contra: "терінің зақымдануы, жүктіліктің III триместрі",
        dosage: "Ауыратын жерге жұқа қабатпен күніне 3-4 рет жағу."
    },
    {
        id: 18,
        name: "Аквадетрим D3 тамшы 15000 ХБ/мл",
        inn: "Колекальциферол",
        category: "Дәрумендер мен ББҚ",
        form: "тамшы",
        rx: "otc",
        manufacturer: "Медана Фарма, Польша",
        price: 2680,
        stock: 9,
        symptoms: "D дәрумені тапшылығы, иммунитетті нығайту, сүйек саулығы, витамин д, иммунитет",
        contra: "гипервитаминоз D, гиперкальциемия",
        dosage: "Алдын алу үшін күніне 1-2 тамшыдан суда ерітіп ішу."
    }
];

const PHARMACIES_DATA = [
    {
        id: "ph1",
        city: "Қарағанды",
        name: "Дәріхана №1 (Орталық филиал)",
        address: "Қарағанды, Бұқар жырау даңғылы, 54",
        hours: "Тәулік бойы (24/7)",
        is24h: true,
        phone: "+7 (7212) 41-22-10",
        services: "Рецептурлық бөлім, Kaspi QR, жеткізу қоймасы, кезекші провизор"
    },
    {
        id: "ph2",
        city: "Қарағанды",
        name: "Дәріхана №2 (Оңтүстік-Шығыс)",
        address: "Қарағанды, Нұркен Әбдіров даңғылы, 19",
        hours: "08:00 – 23:00 (үзіліссіз)",
        is24h: false,
        phone: "+7 (7212) 50-18-44",
        services: "Алып кету пункті, қан қысымын тегін өлшеу, балалар тауарлары"
    },
    {
        id: "ph3",
        city: "Шахтинск",
        name: "Дәріхана №3 (Шахтинск кезекші нүктесі)",
        address: "Шахтинск, Қазақстан көшесі, 102",
        hours: "Тәулік бойы (24/7)",
        is24h: true,
        phone: "+7 (72156) 5-34-19",
        services: "Рецепт бойынша босату, жедел тапсырыстарды қабылдау, GPP стандарты"
    }
];

/* ==================== 2. ҚОЛДАНБА КҮЙІ (STATE) ==================== */
const STORAGE_KEYS = {
    DRUGS: "darihana_drugs_v2",
    CART: "darihana_cart_v1",
    ORDERS: "darihana_orders_v1",
    USER: "darihana_current_user_v1",
    SAVED_CREDS: "darihana_saved_creds_v1",
    USERS_DB: "darihana_users_db_v1",
    MEDKIT: "darihana_medkit_v1",
    CUSTOM_REQS: "darihana_custom_reqs_v1"
};

let drugs = loadJSON(STORAGE_KEYS.DRUGS, DEFAULT_DRUGS);
let cart = loadJSON(STORAGE_KEYS.CART, []);
let orders = loadJSON(STORAGE_KEYS.ORDERS, []);
let currentUser = loadJSON(STORAGE_KEYS.USER, null);
let medkitItems = loadJSON(STORAGE_KEYS.MEDKIT, [
    {
        id: "mk1",
        name: "Но-шпа 40 мг",
        schedule: "Қажет болған жағдайда",
        expiry: "2028-06",
        notes: "Іш түйілгенде 1 таблетка",
        takenToday: false
    }
]);
let customRequests = loadJSON(STORAGE_KEYS.CUSTOM_REQS, []);
let currentRoute = "home";
let activeSearchQuery = "";
let activeSuggestionIndex = -1;

function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn("Storage error:", e);
    }
}

function escapeHTML(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatPrice(num) {
    return Number(num || 0).toLocaleString("ru-RU") + " ₸";
}

/* ==================== 3. БЕТТЕР (ROUTING) БАСҚАРУ ==================== */
function setRoute(routeName) {
    if (!routeName) return;
    const target = document.getElementById(`view-${routeName}`);
    if (!target) return;

    currentRoute = routeName;
    document.querySelectorAll(".page-view").forEach((el) => el.classList.add("hidden"));
    target.classList.remove("hidden");

    document.querySelectorAll(".route-tab").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-route") === routeName);
    });

    if (routeName === "catalog") renderCatalog();
    if (routeName === "cart") renderCart();
    if (routeName === "auth") renderAuthView();
    if (routeName === "pharmacies") renderPharmacies();
    if (routeName === "medkit") renderMedkit();
    if (routeName === "dosage") renderDosageMatchingDrugs();
    if (routeName === "customorder") renderCustomRequests();
    if (routeName === "admin") renderAdminView();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== 4. УМНЫЙ ПОИСК (РАСКЛАДКА, ОПЕЧАТКИ, СИНОНИМЫ КАЗ/РУС) ==================== */
const KEYBOARD_EN_TO_RU = {
    q: "й", w: "ц", e: "у", r: "к", t: "е", y: "н", u: "г", i: "ш", o: "щ", p: "з",
    "[": "х", "]": "ъ", a: "ф", s: "ы", d: "в", f: "а", g: "п", h: "р", j: "о",
    k: "л", l: "д", ";": "ж", "'": "э", z: "я", x: "ч", c: "с", v: "м", b: "и",
    n: "т", m: "ь", ",": "б", ".": "ю"
};

const SYMPTOM_SYNONYMS = {
    голова: ["бас ауруы", "парацетамол", "ибупрофен"],
    головная: ["бас ауруы", "парацетамол", "ибупрофен"],
    температура: ["кызу", "жар", "парацетамол", "ибупрофен", "нурофен", "панадол"],
    жар: ["кызу", "температура", "парацетамол", "нурофен"],
    кашель: ["жотел", "какырык", "амброксол", "амбробене", "бронхит"],
    жотел: ["кашель", "амброксол", "амбробене"],
    живот: ["иш ауруы", "спазм", "но-шпа", "дротаверин", "смекта"],
    спазм: ["иш туйилуи", "но-шпа", "дротаверин"],
    отравление: ["улану", "диарея", "смекта", "иш оту"],
    понос: ["диарея", "иш оту", "смекта"],
    желудок: ["асказан", "ас корыту", "мезим", "панкреатин", "кыжыл"],
    изжога: ["кыжыл", "смекта", "панкреатин"],
    простуда: ["суык тию", "жрви", "орви", "парацетамол", "нурофен", "амбробене"],
    орви: ["жрви", "суык тию", "парацетамол", "нурофен"],
    горло: ["тамак", "ангина", "хлоргексидин", "амоксиклав"],
    спина: ["арка", "буын", "диклофенак", "ибупрофен"],
    суставы: ["буын", "диклофенак", "ибупрофен"],
    аллергия: ["кышу", "супрастин", "цетиризин", "ринит"],
    антибиотик: ["амоксиклав", "азитромицин", "инфекция"],
    витамин: ["дарумен", "аквадетрим", "d3"]
};

function convertLayoutEnToRu(text) {
    if (!/[a-zA-Z]/.test(text)) return text;
    return text
        .toLowerCase()
        .split("")
        .map((ch) => KEYBOARD_EN_TO_RU[ch] || ch)
        .join("");
}

function normalizeText(s) {
    return String(s || "")
        .toLowerCase()
        .replace(/ё/g, "е")
        .replace(/ә/g, "а")
        .replace(/і/g, "и")
        .replace(/ң/g, "н")
        .replace(/ғ/g, "г")
        .replace(/ү|ұ/g, "у")
        .replace(/қ/g, "к")
        .replace(/ө/g, "о")
        .replace(/һ/g, "х")
        .trim();
}

function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[a.length][b.length];
}

function expandQueryTokens(rawQuery) {
    const converted = convertLayoutEnToRu(rawQuery);
    const base = normalizeText(converted);
    const words = base.split(/[\s,.-]+/).filter((w) => w.length >= 2);
    const expanded = new Set(words);

    for (const w of words) {
        if (SYMPTOM_SYNONYMS[w]) {
            SYMPTOM_SYNONYMS[w].forEach((syn) => expanded.add(normalizeText(syn)));
        }
    }
    return { base, converted, tokens: Array.from(expanded) };
}

function findFuzzySuggestion(rawQuery) {
    const { base } = expandQueryTokens(rawQuery);
    if (base.length < 3) return null;

    const candidates = new Set();
    drugs.forEach((d) => {
        candidates.add(d.inn);
        d.name.split(/\s+/).forEach((part) => {
            if (part.length >= 4 && !/^\d/.test(part)) candidates.add(part);
        });
    });

    let bestCandidate = null;
    let bestDist = Infinity;

    for (const cand of candidates) {
        const normCand = normalizeText(cand);
        if (normCand === base) return null;
        const dist = levenshtein(base, normCand);
        const maxAllowed = normCand.length <= 5 ? 1 : 2;
        if (dist <= maxAllowed && dist < bestDist) {
            bestDist = dist;
            bestCandidate = cand;
        }
    }
    return bestCandidate;
}

function scoreDrug(drug, query) {
    if (!query) return 10;
    const { base, tokens } = expandQueryTokens(query);
    const name = normalizeText(drug.name);
    const inn = normalizeText(drug.inn);
    const symptoms = normalizeText(drug.symptoms);
    const category = normalizeText(drug.category);
    const form = normalizeText(drug.form);
    const manufacturer = normalizeText(drug.manufacturer);

    let score = 0;
    if (name === base || inn === base) score += 120;
    if (name.startsWith(base) || inn.startsWith(base)) score += 75;
    if (name.includes(base)) score += 60;
    if (inn.includes(base)) score += 52;
    if (symptoms.includes(base)) score += 45;

    const searchableWords = `${name} ${inn} ${symptoms} ${category} ${form}`.split(/[\s,().+-]+/).filter((x) => x.length >= 3);

    for (const w of tokens) {
        if (name.includes(w)) score += 28;
        if (inn.includes(w)) score += 24;
        if (symptoms.includes(w)) score += 20;
        if (category.includes(w)) score += 12;
        if (form.includes(w)) score += 12;
        if (manufacturer.includes(w)) score += 8;

        // Нечёткое совпадение по словам (опечатка 1-2 буквы)
        if (w.length >= 4) {
            for (const sw of searchableWords) {
                const maxDist = sw.length <= 5 ? 1 : 2;
                if (Math.abs(sw.length - w.length) <= maxDist && levenshtein(w, sw) <= maxDist) {
                    score += 18;
                    break;
                }
            }
        }
    }
    return score;
}

function searchDrugs(query) {
    const clean = (query || "").trim();
    if (!clean) {
        return drugs.map((d) => ({ drug: d, score: 10 }));
    }
    return drugs
        .map((d) => ({ drug: d, score: scoreDrug(d, clean) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score);
}

function highlightMatch(text, query) {
    const safe = escapeHTML(text);
    const q = (query || "").trim();
    if (!q || q.length < 2) return safe;
    const converted = convertLayoutEnToRu(q);
    const words = Array.from(new Set([q, converted]))
        .flatMap((s) => s.split(/\s+/))
        .filter((w) => w.length >= 2)
        .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return safe;
    const regex = new RegExp(`(${words.join("|")})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
}

function getAnalogs(drug) {
    return drugs.filter((d) => d.id !== drug.id && normalizeText(d.inn) === normalizeText(drug.inn));
}

function createDrugCardHTML(drug, score = null) {
    const analogs = getAnalogs(drug);
    const rxBadge =
        drug.rx === "rx"
            ? `<span class="rx-pill rx-pill-rx">Рецепт бойынша</span>`
            : `<span class="rx-pill rx-pill-otc">Рецептсіз</span>`;

    const scoreHtml =
        score && activeSearchQuery
            ? `<span class="score-pill">${Math.min(99, Math.max(65, score))}% сәйкестік</span>`
            : "";

    const analogsHtml = analogs.length
        ? `<div class="analogs-box">
            <strong>💡 ХПА бойынша баламалар (${escapeHTML(drug.inn)}):</strong>
            <ul>
                ${analogs
                    .map(
                        (a) =>
                            `<li>${escapeHTML(a.name)} — <strong>${formatPrice(a.price)}</strong> (${escapeHTML(a.manufacturer)})</li>`
                    )
                    .join("")}
            </ul>
        </div>`
        : "";

    const buyBtn =
        drug.stock <= 0
            ? `<button type="button" class="add-cart-btn" disabled>Қоймада жоқ</button>`
            : drug.rx === "rx"
            ? `<button type="button" class="add-cart-btn rx-book-btn" data-add-cart="${drug.id}">🏥 Дәріханада брондау</button>`
            : `<button type="button" class="add-cart-btn" data-add-cart="${drug.id}">🛒 Себетке салу</button>`;

    return `
        <article class="drug-card">
            <div class="drug-top">
                <div>
                    <span class="drug-title">${highlightMatch(drug.name, activeSearchQuery)}</span>
                    ${rxBadge}
                    ${scoreHtml}
                </div>
                <div class="drug-price">${formatPrice(drug.price)}</div>
            </div>
            <div class="drug-meta">
                ХПА: <strong>${highlightMatch(drug.inn, activeSearchQuery)}</strong> • Санаты: ${escapeHTML(drug.category)} • Түрі: ${escapeHTML(drug.form)} • Өндіруші: ${escapeHTML(drug.manufacturer)}
            </div>
            <div class="branch-stock-line">📦 Қоймада бар: <strong>${drug.stock} дана</strong> (Қарағанды / Шахтинск)</div>
            <p class="drug-desc"><strong>Көрсеткіштері:</strong> ${highlightMatch(drug.symptoms, activeSearchQuery)}</p>
            ${analogsHtml}
            <div class="card-actions-row">
                ${buyBtn}
                <button type="button" class="info-btn" data-open-instruction="${drug.id}">📄 Нұсқаулық</button>
            </div>
        </article>
    `;
}

function updateAutocorrectBanner(bannerId, query) {
    const banner = document.getElementById(bannerId);
    if (!banner) return;

    if (!query) {
        banner.classList.add("hidden");
        return;
    }

    const converted = convertLayoutEnToRu(query);
    if (converted !== query.toLowerCase()) {
        banner.innerHTML = `
            <span>⌨️ Пернетақта раскладкасы автоматты түрде ауыстырылды: <strong>«${escapeHTML(converted)}»</strong></span>
            <button type="button" class="autocorrect-link" data-apply-correction="${escapeHTML(converted)}">Осы сөзбен бекіту</button>
        `;
        banner.classList.remove("hidden");
        return;
    }

    const fuzzy = findFuzzySuggestion(query);
    if (fuzzy) {
        banner.innerHTML = `
            <span>🔎 Мүмкін сіз іздегеніңіз: <strong>«${escapeHTML(fuzzy)}»</strong>?</span>
            <button type="button" class="autocorrect-link" data-apply-correction="${escapeHTML(fuzzy)}">«${escapeHTML(fuzzy)}» бойынша іздеу</button>
        `;
        banner.classList.remove("hidden");
    } else {
        banner.classList.add("hidden");
    }
}

function renderHomeResults() {
    const container = document.getElementById("resultsContainer");
    const titleEl = document.getElementById("resultsTitle");
    const badgeEl = document.getElementById("activeQueryBadge");
    const totalEl = document.getElementById("totalDrugsCount");
    const countEl = document.getElementById("resultsCount");

    if (totalEl) totalEl.textContent = String(drugs.length);

    const matches = searchDrugs(activeSearchQuery);
    if (countEl) countEl.textContent = String(matches.length);

    updateAutocorrectBanner("autocorrectBanner", activeSearchQuery);

    if (activeSearchQuery) {
        if (titleEl) titleEl.textContent = "Іздеу нәтижелері";
        if (badgeEl) {
            badgeEl.textContent = `Сұрау: «${activeSearchQuery}» (${matches.length})`;
            badgeEl.classList.remove("hidden");
        }
    } else {
        if (titleEl) titleEl.textContent = "Танымал және қолжетімді препараттар";
        if (badgeEl) badgeEl.classList.add("hidden");
    }

    if (!container) return;

    if (!matches.length) {
        container.innerHTML = `
            <div class="empty-state">
                «<strong>${escapeHTML(activeSearchQuery)}</strong>» сұрауы бойынша препарат табылмады. Басқа симптомды немесе ХПА атауын енгізіп көріңіз не «Тапсырыспен дәрі» бөлімінде өтінім қалдырыңыз.
            </div>
        `;
        return;
    }

    const listToShow = activeSearchQuery ? matches : matches.slice(0, 6);
    container.innerHTML = listToShow.map((m) => createDrugCardHTML(m.drug, m.score)).join("");
}

function renderRecommendations() {
    const container = document.getElementById("recommendationsContainer");
    if (!container) return;

    const topRecs = drugs.filter((d) => d.rx === "otc" && d.stock > 0).slice(0, 3);
    container.innerHTML = topRecs
        .map(
            (d) => `
            <article class="drug-card">
                <div class="drug-top">
                    <span class="drug-title">${escapeHTML(d.name)}</span>
                    <span class="drug-price">${formatPrice(d.price)}</span>
                </div>
                <div class="drug-meta">ХПА: ${escapeHTML(d.inn)} • ${escapeHTML(d.category)}</div>
                <p class="drug-desc">${escapeHTML(d.symptoms)}</p>
                <div class="card-actions-row">
                    <button type="button" class="add-cart-btn" data-add-cart="${d.id}">🛒 Себетке салу</button>
                    <button type="button" class="info-btn" data-open-instruction="${d.id}">📄 Нұсқаулық</button>
                </div>
            </article>
        `
        )
        .join("");
}

function renderSuggestions(query) {
    const box = document.getElementById("searchSuggestions");
    if (!box) return;
    activeSuggestionIndex = -1;
    const q = (query || "").trim();
    if (!q) {
        box.classList.add("hidden");
        box.innerHTML = "";
        return;
    }

    const matches = searchDrugs(q).slice(0, 7);
    const fuzzy = findFuzzySuggestion(q);
    const converted = convertLayoutEnToRu(q);

    if (!matches.length && !fuzzy) {
        box.classList.add("hidden");
        return;
    }

    let headerHtml = "";
    if (converted !== q.toLowerCase()) {
        headerHtml = `<div class="suggestion-correction" data-apply-correction="${escapeHTML(converted)}">
            <span>⌨️ Раскладка ауыстырылды: <strong>${escapeHTML(converted)}</strong></span>
            <span>Таңдау ↵</span>
        </div>`;
    } else if (fuzzy) {
        headerHtml = `<div class="suggestion-correction" data-apply-correction="${escapeHTML(fuzzy)}">
            <span>🔎 Мүмкін сіз іздегеніңіз: <strong>${escapeHTML(fuzzy)}</strong>?</span>
            <span>Таңдау ↵</span>
        </div>`;
    }

    box.innerHTML =
        headerHtml +
        matches
            .map(
                ({ drug }) => `
            <div class="suggestion-item" data-pick-suggestion="${escapeHTML(drug.name)}">
                <div class="suggestion-main">
                    <span class="suggestion-title">${highlightMatch(drug.name, q)}</span>
                    <span class="suggestion-sub">ХПА: ${highlightMatch(drug.inn, q)} • ${highlightMatch(drug.symptoms, q)}</span>
                </div>
                <div class="suggestion-right">
                    <span class="suggestion-price">${formatPrice(drug.price)}</span>
                    <span class="suggestion-type">${drug.rx === "rx" ? "Рецепт бойынша" : "Рецептсіз"}</span>
                </div>
            </div>
        `
            )
            .join("");
    box.classList.remove("hidden");
}

/* ==================== 5. КАТАЛОГ ==================== */
function renderCatalog() {
    const catVal = document.getElementById("catalogCategoryFilter")?.value || "ALL";
    const formVal = document.getElementById("catalogFormFilter")?.value || "ALL";
    const rxVal = document.getElementById("catalogRxFilter")?.value || "ALL";
    const sortVal = document.getElementById("catalogSortSelect")?.value || "relevance";

    updateAutocorrectBanner("catalogAutocorrectBanner", activeSearchQuery);

    let list = [...drugs];

    if (activeSearchQuery) {
        list = list
            .map((d) => ({ drug: d, score: scoreDrug(d, activeSearchQuery) }))
            .filter((x) => x.score > 0)
            .sort((a, b) => b.score - a.score)
            .map((x) => x.drug);
    }
    if (catVal !== "ALL") {
        list = list.filter((d) => d.category === catVal);
    }
    if (formVal !== "ALL") {
        list = list.filter((d) => normalizeText(d.form) === normalizeText(formVal));
    }
    if (rxVal !== "ALL") {
        list = list.filter((d) => d.rx === rxVal);
    }

    if (sortVal === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sortVal === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sortVal === "stock_desc") list.sort((a, b) => b.stock - a.stock);

    const badge = document.getElementById("catalogCountBadge");
    if (badge) badge.textContent = `${list.length} позиция`;

    const container = document.getElementById("catalogListContainer");
    if (!container) return;

    if (!list.length) {
        container.innerHTML = `<div class="empty-state">Таңдалған сүзгілер бойынша препараттар табылмады.</div>`;
        return;
    }

    container.innerHTML = list.map((d) => createDrugCardHTML(d)).join("");
}

/* ==================== 6. СЕБЕТ ЖӘНЕ ФИСКАЛДЫ ЧЕК ==================== */
function updateCartBadge() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const badge = document.getElementById("cartBadge");
    const tabCount = document.getElementById("tabCartCount");
    if (badge) badge.textContent = String(totalQty);
    if (tabCount) tabCount.textContent = String(totalQty);
}

function addToCart(drugId) {
    const drug = drugs.find((d) => d.id === Number(drugId));
    if (!drug || drug.stock <= 0) return;

    const existing = cart.find((c) => c.id === drug.id);
    if (existing) {
        if (existing.qty < drug.stock) {
            existing.qty += 1;
        }
    } else {
        cart.push({ id: drug.id, qty: 1 });
    }

    saveJSON(STORAGE_KEYS.CART, cart);
    updateCartBadge();
    if (currentRoute === "cart") renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartFooter");
    const optionsBox = document.getElementById("checkoutOptionsBox");
    const innWarn = document.getElementById("duplicateInnWarning");
    const rxWarn = document.getElementById("rxCheckoutWarning");
    const rxNumGroup = document.getElementById("rxNumberGroup");
    const deliverySelect = document.getElementById("deliveryMethodSelect");
    const buyerInput = document.getElementById("buyerNameInput");

    if (!container) return;

    if (currentUser && buyerInput && !buyerInput.value) {
        buyerInput.value = currentUser.fullName || "";
    }

    const detailed = cart
        .map((item) => {
            const drug = drugs.find((d) => d.id === item.id);
            return drug ? { drug, qty: item.qty } : null;
        })
        .filter(Boolean);

    if (!detailed.length) {
        container.innerHTML = `<div class="empty-state">Себет бос. Каталогтан немесе басты беттен препараттарды таңдаңыз.</div>`;
        if (footer) footer.classList.add("hidden");
        if (optionsBox) optionsBox.classList.add("hidden");
        if (innWarn) innWarn.classList.add("hidden");
        renderCartRecommendations();
        return;
    }

    if (footer) footer.classList.remove("hidden");
    if (optionsBox) optionsBox.classList.remove("hidden");

    const innCounts = {};
    detailed.forEach(({ drug }) => {
        const key = normalizeText(drug.inn);
        innCounts[key] = (innCounts[key] || 0) + 1;
    });
    const duplicatedInns = Object.keys(innCounts).filter((k) => innCounts[k] > 1);
    if (innWarn) {
        if (duplicatedInns.length) {
            innWarn.innerHTML = `⚠️ <strong>Фармацевтикалық ескерту:</strong> Себетте әсер етуші заты (ХПА) бірдей бірнеше препарат бар (<strong>${escapeHTML(duplicatedInns.join(", "))}</strong>). Артық дозаланудан сақ болыңыз!`;
            innWarn.classList.remove("hidden");
        } else {
            innWarn.classList.add("hidden");
        }
    }

    const otcItems = detailed.filter((x) => x.drug.rx !== "rx");
    const rxItems = detailed.filter((x) => x.drug.rx === "rx");

    const renderGroup = (title, cssClass, items) => {
        if (!items.length) return "";
        return `
            <div class="cart-group-block">
                <div class="cart-group-title ${cssClass}">${title}</div>
                ${items
                    .map(
                        ({ drug, qty }) => `
                    <div class="cart-row">
                        <div class="cart-row-info">
                            <strong>${escapeHTML(drug.name)}</strong>
                            <span>ХПА: ${escapeHTML(drug.inn)} • Бағасы: ${formatPrice(drug.price)}</span>
                        </div>
                        <div class="cart-row-controls">
                            <div class="qty-box">
                                <button type="button" class="qty-btn" data-qty-delta="-1" data-drug-id="${drug.id}">−</button>
                                <span class="qty-val">${qty}</span>
                                <button type="button" class="qty-btn" data-qty-delta="1" data-drug-id="${drug.id}">+</button>
                            </div>
                            <div class="cart-row-sum">${formatPrice(drug.price * qty)}</div>
                            <button type="button" class="remove-item-btn" data-remove-cart="${drug.id}">Жою</button>
                        </div>
                    </div>
                `
                    )
                    .join("")}
            </div>
        `;
    };

    container.innerHTML =
        renderGroup("✅ Рецептсіз босатылатын препараттар", "cart-group-otc", otcItems) +
        renderGroup("🏥 Рецепт бойынша брондалатын препараттар", "cart-group-rx", rxItems);

    if (rxItems.length > 0) {
        if (rxWarn) rxWarn.classList.remove("hidden");
        if (rxNumGroup) rxNumGroup.classList.remove("hidden");
        if (deliverySelect) {
            deliverySelect.value = "pickup";
            deliverySelect.disabled = true;
        }
    } else {
        if (rxWarn) rxWarn.classList.add("hidden");
        if (rxNumGroup) rxNumGroup.classList.add("hidden");
        if (deliverySelect) {
            deliverySelect.disabled = false;
        }
    }

    const totalQty = detailed.reduce((sum, x) => sum + x.qty, 0);
    const totalPrice = detailed.reduce((sum, x) => sum + x.drug.price * x.qty, 0);

    const qtyEl = document.getElementById("cartTotalQty");
    const priceEl = document.getElementById("cartTotalPrice");
    if (qtyEl) qtyEl.textContent = String(totalQty);
    if (priceEl) priceEl.textContent = formatPrice(totalPrice);

    renderCartRecommendations();
}

function renderCartRecommendations() {
    const box = document.getElementById("cartRecommendationsContainer");
    if (!box) return;
    const inCartIds = new Set(cart.map((c) => c.id));
    const list = drugs.filter((d) => !inCartIds.has(d.id) && d.rx === "otc" && d.stock > 0).slice(0, 3);
    box.innerHTML = list
        .map(
            (d) => `
            <article class="drug-card">
                <div class="drug-top">
                    <span class="drug-title">${escapeHTML(d.name)}</span>
                    <span class="drug-price">${formatPrice(d.price)}</span>
                </div>
                <div class="drug-meta">ХПА: ${escapeHTML(d.inn)}</div>
                <div class="card-actions-row">
                    <button type="button" class="add-cart-btn" data-add-cart="${d.id}">+ Себетке қосу</button>
                </div>
            </article>
        `
        )
        .join("");
}

function handleCheckout() {
    if (!cart.length) return;
    const buyerName = (document.getElementById("buyerNameInput")?.value || "").trim() || "Сатып алушы";
    const payment = document.getElementById("paymentMethodSelect")?.value || "Банк картасы / Kaspi QR";
    const delivery = document.getElementById("deliveryMethodSelect")?.value || "pickup";
    const branch = document.getElementById("pharmacyBranchSelect")?.value || "Қарағанды, Бұқар жырау даңғылы, 54";
    const rxNumber = (document.getElementById("rxNumberInput")?.value || "").trim();

    const orderItems = [];
    let total = 0;

    cart.forEach((c) => {
        const drug = drugs.find((d) => d.id === c.id);
        if (!drug) return;
        const qty = Math.min(c.qty, drug.stock);
        if (qty <= 0) return;
        drug.stock -= qty;
        const lineSum = drug.price * qty;
        total += lineSum;
        orderItems.push({
            name: drug.name,
            inn: drug.inn,
            rx: drug.rx,
            qty,
            price: drug.price,
            sum: lineSum
        });
    });

    const receipt = {
        id: "CHK-" + Date.now().toString().slice(-6),
        date: new Date().toLocaleString("kk-KZ"),
        buyerName,
        username: currentUser ? currentUser.username : "guest",
        payment,
        delivery: delivery === "courier" ? "Курьерлік жеткізу" : "Дәріханадан алып кету / Бронь",
        branch,
        rxNumber,
        items: orderItems,
        total
    };

    orders.unshift(receipt);
    cart = [];
    saveJSON(STORAGE_KEYS.DRUGS, drugs);
    saveJSON(STORAGE_KEYS.CART, cart);
    saveJSON(STORAGE_KEYS.ORDERS, orders);

    updateCartBadge();
    renderHomeResults();
    renderCart();

    const receiptBox = document.getElementById("receiptBox");
    if (receiptBox) {
        receiptBox.innerHTML = `
            <div class="receipt-paper">
                <div class="receipt-header">
                    <h3>«Дәріхана-Қарағанды» ЖШС</h3>
                    <p>ФИСКАЛДЫ ЧЕК № ${receipt.id}</p>
                    <p>${receipt.date}</p>
                </div>
                <div class="receipt-meta">
                    <div>Сатып алушы: <strong>${escapeHTML(receipt.buyerName)}</strong></div>
                    <div>Бөлімше: ${escapeHTML(receipt.branch)}</div>
                    <div>Тәсілі: ${escapeHTML(receipt.delivery)}</div>
                    <div>Төлем: ${escapeHTML(receipt.payment)}</div>
                    ${receipt.rxNumber ? `<div>Рецепт №: <strong>${escapeHTML(receipt.rxNumber)}</strong></div>` : ""}
                </div>
                <div class="receipt-items">
                    ${receipt.items
                        .map(
                            (it) => `
                        <div class="receipt-item-row">
                            <span>${escapeHTML(it.name)} × ${it.qty}</span>
                            <strong>${formatPrice(it.sum)}</strong>
                        </div>
                    `
                        )
                        .join("")}
                </div>
                <div class="receipt-total-row">
                    <span>БАРЛЫҒЫ:</span>
                    <span>${formatPrice(receipt.total)}</span>
                </div>
                <div class="receipt-footer">
                    ҚР МКК ФДО • Сау болыңыз!<br>
                    Дәрілік заттар айырбастауға және қайтаруға жатпайды.
                </div>
                <div class="receipt-actions">
                    <button type="button" class="btn-accent" onclick="window.print()">🖨️ Чекті басып шығару</button>
                </div>
            </div>
        `;
        receiptBox.classList.remove("hidden");
    }
}

/* ==================== 7. АВТОРИЗАЦИЯ ЖӘНЕ ПРОВИЗОР РӨЛІ ==================== */
function updateAuthUI() {
    const authBtn = document.getElementById("authHeaderBtn");
    const adminReportBtn = document.getElementById("adminReportBtn");
    const toggleFormBtn = document.getElementById("toggleFormBtn");

    if (currentUser) {
        if (authBtn) authBtn.textContent = `👤 ${currentUser.fullName}`;
        const isAdmin = currentUser.role === "admin";
        if (adminReportBtn) adminReportBtn.classList.toggle("hidden", !isAdmin);
        if (toggleFormBtn) toggleFormBtn.classList.toggle("hidden", !isAdmin);
    } else {
        if (authBtn) authBtn.textContent = "👤 Кіру / Тіркелу";
        if (adminReportBtn) adminReportBtn.classList.add("hidden");
        if (toggleFormBtn) toggleFormBtn.classList.add("hidden");
        document.getElementById("addDrugSection")?.classList.add("hidden");
    }
}

function renderAuthView() {
    const formsGrid = document.getElementById("authFormsGrid");
    const profileBox = document.getElementById("userProfileBox");

    const saved = loadJSON(STORAGE_KEYS.SAVED_CREDS, null);
    if (saved) {
        const uIn = document.getElementById("loginUsername");
        const pIn = document.getElementById("loginPassword");
        if (uIn && !uIn.value) uIn.value = saved.username || "";
        if (pIn && !pIn.value) pIn.value = saved.password || "";
    }

    if (!currentUser) {
        formsGrid?.classList.remove("hidden");
        profileBox?.classList.add("hidden");
        return;
    }

    formsGrid?.classList.add("hidden");
    profileBox?.classList.remove("hidden");

    const nameEl = document.getElementById("profileUserName");
    const metaEl = document.getElementById("profileUserMeta");
    const adminBtn = document.getElementById("profileAdminPanelBtn");
    const noticeEl = document.getElementById("savedCredsNotice");
    const historyEl = document.getElementById("orderHistoryContainer");

    if (nameEl) nameEl.textContent = currentUser.fullName;
    if (metaEl) {
        metaEl.textContent = `Логин: ${currentUser.username} • Рөлі: ${
            currentUser.role === "admin" ? "Провизор / Әкімші" : "Сатып алушы"
        }`;
    }
    if (adminBtn) adminBtn.classList.toggle("hidden", currentUser.role !== "admin");
    if (noticeEl) {
        noticeEl.textContent = saved
            ? `🔐 Есте сақталған логин: «${saved.username}»`
            : "ℹ️ Автотолтыру өшірулі.";
    }

    if (historyEl) {
        const myOrders =
            currentUser.role === "admin"
                ? orders
                : orders.filter((o) => o.username === currentUser.username || o.buyerName === currentUser.fullName);

        if (!myOrders.length) {
            historyEl.innerHTML = `<div class="empty-state">Әзірге ресімделген чектер жоқ.</div>`;
        } else {
            historyEl.innerHTML = myOrders
                .map(
                    (o) => `
                <article class="drug-card">
                    <div class="drug-top">
                        <span class="drug-title">Чек № ${escapeHTML(o.id)} (${escapeHTML(o.date)})</span>
                        <span class="drug-price">${formatPrice(o.total)}</span>
                    </div>
                    <div class="drug-meta">${escapeHTML(o.branch)} • ${escapeHTML(o.delivery)} • ${escapeHTML(o.payment)}</div>
                    <p class="drug-desc">${o.items.map((i) => `${escapeHTML(i.name)} (${i.qty} дана)`).join(", ")}</p>
                </article>
            `
                )
                .join("");
        }
    }
}

/* ==================== 8. ДӘРІХАНАЛАР, ҚОБДИША, ДОЗАЛАУ, ЖЕКЕ ТАПСЫРЫС, ADMIN ==================== */
function renderPharmacies() {
    const container = document.getElementById("pharmaciesListContainer");
    const only24 = document.getElementById("only24hCheckbox")?.checked || false;
    if (!container) return;

    const list = only24 ? PHARMACIES_DATA.filter((p) => p.is24h) : PHARMACIES_DATA;
    container.innerHTML = list
        .map(
            (p) => `
        <article class="drug-card">
            <div class="drug-top">
                <div>
                    <span class="drug-title">${escapeHTML(p.name)}</span>
                    <span class="rx-pill ${p.is24h ? "rx-pill-otc" : "rx-pill-rx"}">${escapeHTML(p.hours)}</span>
                </div>
                <div class="drug-price" style="font-size:15px;">📍 ${escapeHTML(p.city)}</div>
            </div>
            <div class="drug-meta">Мекенжайы: <strong>${escapeHTML(p.address)}</strong> • Телефон: ${escapeHTML(p.phone)}</div>
            <p class="drug-desc">Қызметтер: ${escapeHTML(p.services)}</p>
        </article>
    `
        )
        .join("");
}

function renderMedkit() {
    const container = document.getElementById("medkitListContainer");
    if (!container) return;

    if (!medkitItems.length) {
        container.innerHTML = `<div class="empty-state">Дәрі қобдишасы бос. Жоғарыдағы форма арқылы препарат қосыңыз.</div>`;
        return;
    }

    container.innerHTML = medkitItems
        .map(
            (item) => `
        <article class="drug-card ${item.takenToday ? "medkit-taken" : ""}">
            <div class="drug-top">
                <div>
                    <span class="drug-title">${escapeHTML(item.name)}</span>
                    <span class="rx-pill ${item.takenToday ? "rx-pill-otc" : "rx-pill-rx"}">
                        ${item.takenToday ? "✅ Бүгін қабылданды" : "⏰ Қабылдау күтілуде"}
                    </span>
                </div>
                <div class="drug-meta">Жарамдылық мерзімі: <strong>${escapeHTML(item.expiry)}</strong></div>
            </div>
            <div class="drug-meta">Кестесі: <strong>${escapeHTML(item.schedule)}</strong></div>
            ${item.notes ? `<p class="drug-desc">${escapeHTML(item.notes)}</p>` : ""}
            <div class="card-actions-row">
                <button type="button" class="add-cart-btn" data-toggle-medkit="${item.id}">
                    ${item.takenToday ? "Қайта белгілеу" : "✓ Қабылдадым деп белгілеу"}
                </button>
                <button type="button" class="remove-item-btn" data-del-medkit="${item.id}">Жою</button>
            </div>
        </article>
    `
        )
        .join("");
}

function renderDosageMatchingDrugs() {
    const box = document.getElementById("dosageMatchingDrugs");
    if (!box) return;
    const sub = document.getElementById("calcSubstance")?.value || "paracetamol";
    const targetInn = sub === "paracetamol" ? "Парацетамол" : "Ибупрофен";

    const list = drugs.filter((d) => normalizeText(d.inn) === normalizeText(targetInn));
    box.innerHTML = list
        .map(
            (d) => `
        <article class="drug-card">
            <div class="drug-top">
                <span class="drug-title">${escapeHTML(d.name)}</span>
                <span class="drug-price">${formatPrice(d.price)}</span>
            </div>
            <div class="drug-meta">${escapeHTML(d.form)} • Қоймада: ${d.stock} дана</div>
            <div class="card-actions-row">
                <button type="button" class="add-cart-btn" data-add-cart="${d.id}">🛒 Себетке салу</button>
            </div>
        </article>
    `
        )
        .join("");
}

function renderCustomRequests() {
    const box = document.getElementById("customRequestsList");
    if (!box) return;
    if (!customRequests.length) {
        box.innerHTML = `<div class="empty-state">Жеке тапсырыстар әзірге жоқ.</div>`;
        return;
    }
    box.innerHTML = customRequests
        .map(
            (r) => `
        <article class="drug-card">
            <div class="drug-top">
                <span class="drug-title">${escapeHTML(r.drugName)} (${r.qty} қаптама)</span>
                <span class="rx-pill rx-pill-otc">Қабылданды • ${escapeHTML(r.date)}</span>
            </div>
            <div class="drug-meta">Филиал: ${escapeHTML(r.branch)} • Тел: ${escapeHTML(r.phone)}</div>
            ${r.comment ? `<p class="drug-desc">${escapeHTML(r.comment)}</p>` : ""}
        </article>
    `
        )
        .join("");
}

function renderAdminView() {
    const kpiGrid = document.getElementById("adminKpiGrid");
    const lowStockBox = document.getElementById("lowStockContainer");
    const allOrdersBox = document.getElementById("allOrdersAdminContainer");

    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const totalStock = drugs.reduce((s, d) => s + (d.stock || 0), 0);
    const lowStock = drugs.filter((d) => d.stock < 10);

    if (kpiGrid) {
        kpiGrid.innerHTML = `
            <div class="kpi-card"><span>Препарат түрлері</span><strong>${drugs.length} атау</strong></div>
            <div class="kpi-card"><span>Қоймадағы жалпы қор</span><strong>${totalStock} дана</strong></div>
            <div class="kpi-card"><span>Ресімделген чектер</span><strong>${orders.length} чек</strong></div>
            <div class="kpi-card"><span>Жалпы түсім</span><strong>${formatPrice(totalRevenue)}</strong></div>
        `;
    }

    if (lowStockBox) {
        lowStockBox.innerHTML = lowStock.length
            ? lowStock
                  .map(
                      (d) => `
                <div class="cart-row">
                    <div>
                        <strong>${escapeHTML(d.name)}</strong>
                        <span>ХПА: ${escapeHTML(d.inn)} • Қалдық: <strong>${d.stock} дана</strong></span>
                    </div>
                    <button type="button" class="btn-accent" data-restock-drug="${d.id}">+20 дана толықтыру</button>
                </div>
            `
                  )
                  .join("")
            : `<div class="empty-state">Барлық препараттар жеткілікті мөлшерде бар.</div>`;
    }

    if (allOrdersBox) {
        allOrdersBox.innerHTML = orders.length
            ? orders
                  .map(
                      (o) => `
                <article class="drug-card">
                    <div class="drug-top">
                        <span class="drug-title">Чек № ${escapeHTML(o.id)} • ${escapeHTML(o.buyerName)}</span>
                        <span class="drug-price">${formatPrice(o.total)}</span>
                    </div>
                    <div class="drug-meta">${escapeHTML(o.date)} • ${escapeHTML(o.branch)}</div>
                </article>
            `
                  )
                  .join("")
            : `<div class="empty-state">Сатылымдар журналы бос.</div>`;
    }
}

/* ==================== 9. МОДАЛДЫ НҰСҚАУЛЫҚ ==================== */
function openInstructionModal(drugId) {
    const drug = drugs.find((d) => d.id === Number(drugId));
    const modal = document.getElementById("instructionModal");
    const title = document.getElementById("modalDrugTitle");
    const body = document.getElementById("modalDrugBody");
    if (!drug || !modal || !title || !body) return;

    title.textContent = `Нұсқаулық: ${drug.name}`;
    body.innerHTML = `
        <div class="modal-specs">
            <div><strong>ХПА:</strong> ${escapeHTML(drug.inn)}</div>
            <div><strong>Шығарылу түрі:</strong> ${escapeHTML(drug.form)}</div>
            <div><strong>Босату тәртібі:</strong> ${drug.rx === "rx" ? "Рецепт бойынша" : "Рецептсіз"}</div>
            <div><strong>Өндіруші:</strong> ${escapeHTML(drug.manufacturer)}</div>
        </div>
        <p><strong>Қолдану көрсеткіштері:</strong> ${escapeHTML(drug.symptoms)}</p>
        <p><strong>Қолдану тәсілі және дозалары:</strong> ${escapeHTML(drug.dosage || "Дәрігердің тағайындауы бойынша.")}</p>
        <p><strong>Қарсы көрсетілімдер:</strong> ${escapeHTML(drug.contra || "Жеке төзімсіздік.")}</p>
        <p style="color:#991b1b;font-size:12px;">⚠️ Қолданар алдында ресми қосымша парақпен танысыңыз және дәрігермен кеңесіңіз.</p>
    `;
    modal.classList.remove("hidden");
}

/* ==================== 10. ОҚИҒАЛАРДЫ ІСКЕ ҚОСУ (INIT) ==================== */
document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", (e) => {
        const routeBtn = e.target.closest("[data-route]");
        if (routeBtn) {
            e.preventDefault();
            setRoute(routeBtn.getAttribute("data-route"));
            return;
        }

        const addBtn = e.target.closest("[data-add-cart]");
        if (addBtn) {
            addToCart(addBtn.getAttribute("data-add-cart"));
            return;
        }

        const infoBtn = e.target.closest("[data-open-instruction]");
        if (infoBtn) {
            openInstructionModal(infoBtn.getAttribute("data-open-instruction"));
            return;
        }

        const qtyBtn = e.target.closest("[data-qty-delta]");
        if (qtyBtn) {
            const id = Number(qtyBtn.getAttribute("data-drug-id"));
            const delta = Number(qtyBtn.getAttribute("data-qty-delta"));
            const item = cart.find((c) => c.id === id);
            const drug = drugs.find((d) => d.id === id);
            if (item && drug) {
                item.qty += delta;
                if (item.qty <= 0) {
                    cart = cart.filter((c) => c.id !== id);
                } else if (item.qty > drug.stock) {
                    item.qty = drug.stock;
                }
                saveJSON(STORAGE_KEYS.CART, cart);
                updateCartBadge();
                renderCart();
            }
            return;
        }

        const remBtn = e.target.closest("[data-remove-cart]");
        if (remBtn) {
            const id = Number(remBtn.getAttribute("data-remove-cart"));
            cart = cart.filter((c) => c.id !== id);
            saveJSON(STORAGE_KEYS.CART, cart);
            updateCartBadge();
            renderCart();
            return;
        }

        const tagBtn = e.target.closest("[data-query]");
        if (tagBtn) {
            const q = tagBtn.getAttribute("data-query") || "";
            const searchInput = document.getElementById("searchInput");
            if (searchInput) searchInput.value = q;
            activeSearchQuery = q;
            setRoute("home");
            renderHomeResults();
            document.getElementById("resultsSection")?.scrollIntoView({ behavior: "smooth" });
            return;
        }

        const corrBtn = e.target.closest("[data-apply-correction]");
        if (corrBtn) {
            const corrected = corrBtn.getAttribute("data-apply-correction") || "";
            const searchInput = document.getElementById("searchInput");
            if (searchInput) searchInput.value = corrected;
            activeSearchQuery = corrected;
            document.getElementById("searchSuggestions")?.classList.add("hidden");
            renderHomeResults();
            if (currentRoute === "catalog") renderCatalog();
            return;
        }

        const suggItem = e.target.closest("[data-pick-suggestion]");
        if (suggItem) {
            const q = suggItem.getAttribute("data-pick-suggestion") || "";
            const searchInput = document.getElementById("searchInput");
            if (searchInput) searchInput.value = q;
            activeSearchQuery = q;
            document.getElementById("searchSuggestions")?.classList.add("hidden");
            renderHomeResults();
            if (currentRoute === "catalog") renderCatalog();
            return;
        }

        const toggleMk = e.target.closest("[data-toggle-medkit]");
        if (toggleMk) {
            const id = toggleMk.getAttribute("data-toggle-medkit");
            const found = medkitItems.find((m) => m.id === id);
            if (found) {
                found.takenToday = !found.takenToday;
                saveJSON(STORAGE_KEYS.MEDKIT, medkitItems);
                renderMedkit();
            }
            return;
        }

        const delMk = e.target.closest("[data-del-medkit]");
        if (delMk) {
            const id = delMk.getAttribute("data-del-medkit");
            medkitItems = medkitItems.filter((m) => m.id !== id);
            saveJSON(STORAGE_KEYS.MEDKIT, medkitItems);
            renderMedkit();
            return;
        }

        const restockBtn = e.target.closest("[data-restock-drug]");
        if (restockBtn) {
            const id = Number(restockBtn.getAttribute("data-restock-drug"));
            const d = drugs.find((x) => x.id === id);
            if (d) {
                d.stock += 20;
                saveJSON(STORAGE_KEYS.DRUGS, drugs);
                renderAdminView();
                renderHomeResults();
            }
        }
    });

    // Іздеу формасы және пернетақтамен (↑ ↓ Enter Esc) басқару
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const suggestionsBox = document.getElementById("searchSuggestions");

    searchForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        activeSearchQuery = (searchInput?.value || "").trim();
        suggestionsBox?.classList.add("hidden");
        renderHomeResults();
        if (currentRoute === "catalog") renderCatalog();
    });

    searchInput?.addEventListener("input", (e) => {
        const val = e.target.value;
        activeSearchQuery = val.trim();
        renderSuggestions(val);
        renderHomeResults();
        if (currentRoute === "catalog") renderCatalog();
    });

    searchInput?.addEventListener("keydown", (e) => {
        if (!suggestionsBox || suggestionsBox.classList.contains("hidden")) return;
        const items = Array.from(suggestionsBox.querySelectorAll(".suggestion-item, .suggestion-correction"));
        if (!items.length) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
            items.forEach((el, idx) => el.classList.toggle("active", idx === activeSuggestionIndex));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
            items.forEach((el, idx) => el.classList.toggle("active", idx === activeSuggestionIndex));
        } else if (e.key === "Enter" && activeSuggestionIndex >= 0) {
            e.preventDefault();
            items[activeSuggestionIndex].click();
        } else if (e.key === "Escape") {
            suggestionsBox.classList.add("hidden");
        }
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-wrapper")) {
            suggestionsBox?.classList.add("hidden");
        }
    });

    clearSearchBtn?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        activeSearchQuery = "";
        suggestionsBox?.classList.add("hidden");
        renderHomeResults();
        if (currentRoute === "catalog") renderCatalog();
    });

    document.getElementById("heroSearchBtn")?.addEventListener("click", () => {
        searchInput?.focus();
    });

    // Нашар көретіндерге арналған А+ нұсқасы
    document.getElementById("a11yToggleBtn")?.addEventListener("click", (e) => {
        document.documentElement.classList.toggle("a11y-large");
        e.currentTarget.classList.toggle("active");
    });

    // Каталог сүзгілері
    ["catalogCategoryFilter", "catalogFormFilter", "catalogRxFilter", "catalogSortSelect"].forEach((id) => {
        document.getElementById(id)?.addEventListener("change", renderCatalog);
    });

    // Себет батырмалары
    document.getElementById("checkoutBtn")?.addEventListener("click", handleCheckout);
    document.getElementById("clearCartBtn")?.addEventListener("click", () => {
        cart = [];
        saveJSON(STORAGE_KEYS.CART, cart);
        updateCartBadge();
        renderCart();
    });

    // Дәріханалар 24/7 сүзгісі
    document.getElementById("only24hCheckbox")?.addEventListener("change", renderPharmacies);

    // Қобдиша формасы және чектерден импорт
    document.getElementById("medkitForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("mkDrugName").value.trim();
        const schedule = document.getElementById("mkSchedule").value;
        const expiry = document.getElementById("mkExpiry").value;
        const notes = document.getElementById("mkNotes").value.trim();
        if (!name) return;

        medkitItems.unshift({
            id: "mk-" + Date.now(),
            name,
            schedule,
            expiry,
            notes,
            takenToday: false
        });
        saveJSON(STORAGE_KEYS.MEDKIT, medkitItems);
        e.target.reset();
        renderMedkit();
    });

    document.getElementById("importFromOrdersBtn")?.addEventListener("click", () => {
        const notice = document.getElementById("medkitNotice");
        if (!orders.length) {
            if (notice) {
                notice.textContent = "Алдымен себет арқылы кемінде бір тапсырыс рәсімдеңіз.";
                notice.classList.remove("hidden");
            }
            return;
        }
        let added = 0;
        orders[0].items.forEach((it) => {
            if (!medkitItems.some((m) => m.name === it.name)) {
                medkitItems.unshift({
                    id: "mk-" + Date.now() + "-" + added,
                    name: it.name,
                    schedule: "Күніне 2 рет (Таңертең / Кешке)",
                    expiry: "2028-10",
                    notes: `Чек № ${orders[0].id} бойынша қосылды`,
                    takenToday: false
                });
                added++;
            }
        });
        saveJSON(STORAGE_KEYS.MEDKIT, medkitItems);
        renderMedkit();
        if (notice) {
            notice.textContent = `✅ Соңғы чектен ${added} препарат қобдишаға қосылды!`;
            notice.classList.remove("hidden");
        }
    });

    // Дозалау калькуляторы
    document.getElementById("dosageCalcForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sub = document.getElementById("calcSubstance").value;
        const weight = parseFloat(document.getElementById("calcWeight").value) || 15;
        const age = document.getElementById("calcAge").value;
        const box = document.getElementById("dosageResultBox");
        if (!box) return;

        if (sub === "paracetamol") {
            const singleMg = Math.round(weight * 15);
            const singleMl = ((singleMg * 5) / 120).toFixed(1);
            const maxDayMg = Math.round(weight * 60);
            box.innerHTML = `
                <h3>Парацетамол есебі (${weight} кг • ${escapeHTML(age)})</h3>
                <div class="dosage-grid">
                    <div class="dosage-metric"><span>Бір реттік доза (15 мг/кг)</span><strong>${singleMg} мг (${singleMl} мл)</strong></div>
                    <div class="dosage-metric"><span>Тәуліктік максимум (60 мг/кг)</span><strong>${maxDayMg} мг</strong></div>
                    <div class="dosage-metric"><span>Қабылдау жиілігі</span><strong>Әр 6 сағат сайын</strong></div>
                </div>
                <small>⚠️ Суспензия 120 мг / 5 мл концентрациясына есептелген. Қолданар алдында педиатрмен кеңесіңіз.</small>
            `;
        } else {
            const singleMg = Math.round(weight * 10);
            const singleMl = ((singleMg * 5) / 100).toFixed(1);
            const maxDayMg = Math.round(weight * 30);
            box.innerHTML = `
                <h3>Ибупрофен есебі (${weight} кг • ${escapeHTML(age)})</h3>
                <div class="dosage-grid">
                    <div class="dosage-metric"><span>Бір реттік доза (10 мг/кг)</span><strong>${singleMg} мг (${singleMl} мл)</strong></div>
                    <div class="dosage-metric"><span>Тәуліктік максимум (30 мг/кг)</span><strong>${maxDayMg} мг</strong></div>
                    <div class="dosage-metric"><span>Қабылдау жиілігі</span><strong>Әр 6-8 сағат сайын</strong></div>
                </div>
                <small>⚠️ Суспензия 100 мг / 5 мл концентрациясына есептелген. Қолданар алдында педиатрмен кеңесіңіз.</small>
            `;
        }
        box.classList.remove("hidden");
        renderDosageMatchingDrugs();
    });

    document.getElementById("calcSubstance")?.addEventListener("change", renderDosageMatchingDrugs);

    // Тапсырыспен дәрі өтінімі
    document.getElementById("customDrugRequestForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        customRequests.unshift({
            drugName: document.getElementById("reqDrugName").value.trim(),
            qty: Number(document.getElementById("reqDrugQty").value) || 1,
            phone: document.getElementById("reqPhone").value.trim(),
            branch: document.getElementById("reqBranch").value,
            comment: document.getElementById("reqComment").value.trim(),
            date: new Date().toLocaleDateString("kk-KZ")
        });
        saveJSON(STORAGE_KEYS.CUSTOM_REQS, customRequests);
        e.target.reset();
        renderCustomRequests();
    });

    // Фармакоқадағалау
    document.getElementById("pvForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        e.target.reset();
        document.getElementById("pvSuccessNotice")?.classList.remove("hidden");
    });

    // Авторизация және Тіркелу
    document.querySelectorAll(".toggle-pass-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = document.getElementById(btn.getAttribute("data-target"));
            if (target) target.type = target.type === "password" ? "text" : "password";
        });
    });

    document.getElementById("fillAdminDemoBtn")?.addEventListener("click", () => {
        document.getElementById("loginUsername").value = "admin";
        document.getElementById("loginPassword").value = "admin123";
    });

    document.getElementById("loginForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value;
        const remember = document.getElementById("rememberMeCheckbox").checked;
        const errBox = document.getElementById("loginErrorMsg");

        if (username === "admin" && password === "admin123") {
            currentUser = { fullName: "Айгүл Сәрсенова (Провизор)", username: "admin", role: "admin" };
        } else {
            const usersDb = loadJSON(STORAGE_KEYS.USERS_DB, []);
            const found = usersDb.find((u) => u.username === username && u.password === password);
            if (!found) {
                if (errBox) {
                    errBox.textContent = "Қате логин немесе құпиясөз. Провизор үшін: admin / admin123";
                    errBox.classList.remove("hidden");
                }
                return;
            }
            currentUser = { fullName: found.fullName, username: found.username, role: "user" };
        }

        errBox?.classList.add("hidden");
        saveJSON(STORAGE_KEYS.USER, currentUser);
        if (remember) {
            saveJSON(STORAGE_KEYS.SAVED_CREDS, { username, password });
        } else {
            localStorage.removeItem(STORAGE_KEYS.SAVED_CREDS);
        }
        updateAuthUI();
        renderAuthView();
    });

    document.getElementById("registerForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const fullName = document.getElementById("regFullName").value.trim();
        const username = document.getElementById("regUsername").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const password = document.getElementById("regPassword").value;
        const remember = document.getElementById("regRememberCheckbox").checked;

        const usersDb = loadJSON(STORAGE_KEYS.USERS_DB, []);
        usersDb.push({ fullName, username, phone, password });
        saveJSON(STORAGE_KEYS.USERS_DB, usersDb);

        currentUser = { fullName, username, role: "user" };
        saveJSON(STORAGE_KEYS.USER, currentUser);
        if (remember) {
            saveJSON(STORAGE_KEYS.SAVED_CREDS, { username, password });
        }
        updateAuthUI();
        renderAuthView();
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.USER);
        updateAuthUI();
        renderAuthView();
    });

    // Провизор: жаңа препарат қосу
    const toggleAddForm = () => document.getElementById("addDrugSection")?.classList.toggle("hidden");
    document.getElementById("toggleFormBtn")?.addEventListener("click", toggleAddForm);
    document.getElementById("adminQuickAddDrugBtn")?.addEventListener("click", () => {
        document.getElementById("addDrugSection")?.classList.remove("hidden");
        document.getElementById("addDrugSection")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("closeFormIconBtn")?.addEventListener("click", () => {
        document.getElementById("addDrugSection")?.classList.add("hidden");
    });
    document.getElementById("cancelFormBtn")?.addEventListener("click", () => {
        document.getElementById("addDrugSection")?.classList.add("hidden");
    });

    document.getElementById("addDrugForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const newDrug = {
            id: Date.now(),
            name: document.getElementById("drugName").value.trim(),
            inn: document.getElementById("activeIngredient").value.trim(),
            category: document.getElementById("drugCategory").value,
            form: "таблетка",
            rx: document.getElementById("drugRxStatus").value,
            manufacturer: document.getElementById("drugManufacturer").value.trim(),
            price: Number(document.getElementById("drugPrice").value),
            stock: Number(document.getElementById("drugStock").value),
            symptoms: document.getElementById("drugSymptoms").value.trim(),
            contra: document.getElementById("drugContra").value.trim() || "Жеке төзімсіздік",
            dosage: "Дәрігердің тағайындауы бойынша."
        };
        drugs.unshift(newDrug);
        saveJSON(STORAGE_KEYS.DRUGS, drugs);
        e.target.reset();
        document.getElementById("addDrugSection")?.classList.add("hidden");
        renderHomeResults();
        if (currentRoute === "admin") renderAdminView();
    });

    // Модалды терезелер
    document.getElementById("closeModalBtn")?.addEventListener("click", () => {
        document.getElementById("instructionModal")?.classList.add("hidden");
    });

    document.getElementById("openLicenseModalBtn")?.addEventListener("click", () => {
        const modal = document.getElementById("instructionModal");
        const title = document.getElementById("modalDrugTitle");
        const body = document.getElementById("modalDrugBody");
        if (!modal || !title || !body) return;
        title.textContent = "Лицензия және GPP / GDP сертификаттары";
        body.innerHTML = `
            <p><strong>Ұйым:</strong> «Дәріхана-Қарағанды» ЖШС (БСН 190840012345)</p>
            <p><strong>Мемлекеттік лицензия:</strong> № KZ42LAA00018921 (ҚР ДСМ Медициналық және фармацевтикалық бақылау комитеті берген)</p>
            <p><strong>Стандарттар:</strong> Тиісті дәріханалық практика (GPP) және Тиісті дистрибьюторлық практика (GDP) талаптарына толық сәйкес келеді.</p>
        `;
        modal.classList.remove("hidden");
    });

    // Кезекші провизор чаты
    const chatToggle = document.getElementById("pharmacistChatToggle");
    const chatBox = document.getElementById("pharmacistChatBox");
    const closeChatBtn = document.getElementById("closeChatBtn");
    const chatForm = document.getElementById("chatForm");

    chatToggle?.addEventListener("click", () => chatBox?.classList.toggle("hidden"));
    closeChatBtn?.addEventListener("click", () => chatBox?.classList.add("hidden"));

    chatForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("chatInput");
        const msgs = document.getElementById("chatMessages");
        const text = (inp?.value || "").trim();
        if (!text || !msgs) return;

        msgs.innerHTML += `<div class="chat-msg user">${escapeHTML(text)}</div>`;
        inp.value = "";

        const found = searchDrugs(text)[0]?.drug;
        const reply = found
            ? `«${found.name}» (ХПА: ${found.inn}) қоймада бар (${found.stock} дана), бағасы ${formatPrice(found.price)}. ${
                  found.rx === "rx" ? "Бұл препарат тек дәрігер рецептісімен беріледі." : "Рецептсіз босатылады."
              }`
            : "Сұрағыңыз қабылданды. Нақты препарат атауын немесе ХПА жазсаңыз, филиалдағы қалдығы мен баламаларын тексеріп беремін.";

        setTimeout(() => {
            msgs.innerHTML += `<div class="chat-msg bot">${escapeHTML(reply)}</div>`;
            msgs.scrollTop = msgs.scrollHeight;
        }, 250);
    });

    // Бастапқы рендер
    updateAuthUI();
    updateCartBadge();
    renderHomeResults();
    renderRecommendations();
});