const translations = {
    en: {
        title: "Maksim Ivanov, Python Backend Developer",
        description:
            "Maksim Ivanov, Python Backend Developer. Asynchronous microservices, API integrations, and distributed systems.",
        langLabel: "Switch language",
        navAbout: "About",
        navExperience: "Experience",
        navProjects: "Projects",
        navResume: "Resume",
        resumeHref: "assets/profile/resume-en.pdf",
        name: "Maksim Ivanov",
        role: "Python Backend Developer",
        aboutText:
            "Building asynchronous microservices, reliable API integrations, and distributed systems.",
        experienceTitle: "Experience",
        experienceText: "Backend development and infrastructure.",
        experienceNote: "* See my resume for the full employment history.",
        comagicRole: "Python Backend Developer",
        comagicPeriod: "February 2025 - Present",
        comagicText:
            "Development and support of asynchronous microservices and international CRM integrations, migration of legacy systems.",
        sprinthostRole: "Technical Support Engineer",
        sprinthostPeriod: "October 2022 - February 2025",
        sprinthostText:
            "Linux server administration, web application troubleshooting, infrastructure monitoring, and automation with Python and Bash.",
        projectsTitle: "Projects",
        projectsText: "Personal products.",
        backToTop: "↑ Back to top",
        projects: {
            nakopil:
                "A service for managing personal and business finances, savings, income, expenses, and recurring payments.",
            astorica:
                "An online store offering original products for travel, creativity, and preserving memories.",
            live: "Live",
            inDevelopment: "In Development",
        },
    },
    ru: {
        title: "Максим Иванов, Python Backend Разработчик",
        description:
            "Максим Иванов, Python Backend Разработчик. Асинхронные микросервисы, интеграции API и распределенные системы.",
        langLabel: "Сменить язык",
        navAbout: "Обо мне",
        navExperience: "Опыт",
        navProjects: "Проекты",
        navResume: "Резюме",
        resumeHref: "assets/profile/resume-ru.pdf",
        name: "Максим Иванов",
        role: "Python Backend Разработчик",
        aboutText:
            "Разрабатываю асинхронные микросервисы, надежные API-интеграции и распределенные системы.",
        experienceTitle: "Опыт",
        experienceText: "Серверная разработка и инфраструктура.",
        experienceNote: "* Полный профессиональный опыт представлен в резюме.",
        comagicRole: "Python Backend Разработчик",
        comagicPeriod: "Февраль 2025 - настоящее время",
        comagicText:
            "Разработка и поддержка асинхронных микросервисов и международных CRM-интеграций, миграция legacy-систем.",
        sprinthostRole: "Инженер технической поддержки",
        sprinthostPeriod: "Октябрь 2022 - Февраль 2025",
        sprinthostText:
            "Администрирование Linux-серверов, диагностика веб-приложений, мониторинг инфраструктуры и автоматизация на Python и Bash.",
        projectsTitle: "Проекты",
        projectsText: "Личные продукты.",
        backToTop: "↑ Наверх",
        projects: {
            nakopil:
                "Сервис управления личными финансами и финансами бизнеса, учета доходов, расходов, накоплений и регулярных платежей.",
            astorica:
                "Интернет-магазин авторских товаров для путешествий, творчества и сохранения воспоминаний.",
            live: "Запущен",
            inDevelopment: "В разработке",
        },
    },
};

function getLanguage() {
    return document.documentElement.lang === "ru" ? "ru" : "en";
}

function getTranslations(lang = getLanguage()) {
    return translations[lang] || translations.en;
}

function applyLanguage(lang) {
    const nextLang = lang === "ru" ? "ru" : "en";
    const text = getTranslations(nextLang);

    document.documentElement.lang = nextLang;
    document.title = "Portfolio";

    const description = document.querySelector('meta[name="description"]');
    if (description) {
        description.setAttribute("content", text.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
        ogTitle.setAttribute("content", text.title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
        ogDescription.setAttribute("content", text.description);
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        if (text[key]) {
            element.textContent = text[key];
        }
    });

    const langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) {
        langSwitch.setAttribute("aria-label", text.langLabel);
        langSwitch.dataset.lang = nextLang;
        langSwitch.querySelectorAll("[data-lang]").forEach((button) => {
            const isActive = button.getAttribute("data-lang") === nextLang;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
    }

    const resumeLink = document.querySelector(".resume-link");
    if (resumeLink) {
        resumeLink.setAttribute("href", text.resumeHref);
    }

    try {
        localStorage.setItem("lang", nextLang);
    } catch {
        // Ignore storage errors in private mode.
    }

    document.dispatchEvent(new Event("languagechange"));
}

document.addEventListener("DOMContentLoaded", () => {
    let savedLang = "en";

    try {
        savedLang = localStorage.getItem("lang") === "ru" ? "ru" : "en";
    } catch {
        savedLang = "en";
    }

    const langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) {
        langSwitch.querySelectorAll("[data-lang]").forEach((button) => {
            button.addEventListener("click", () => {
                applyLanguage(button.getAttribute("data-lang"));
            });
        });
    }

    applyLanguage(savedLang);
});

window.portfolioI18n = {
    getLanguage,
    getTranslations,
};
