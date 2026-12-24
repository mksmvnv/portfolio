const projects = [
    {
        name: "Nakopil",
        descriptionKey: "nakopil",
        statusKey: "live",
        url: "https://nakopil.com",
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Next.js", "Docker"],
    },
    {
        name: "Astorica",
        descriptionKey: "astorica",
        statusKey: "inDevelopment",
        url: "https://astorica.ru",
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Next.js", "Docker"],
    },
];

const externalIcon = `
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M3.2 2.4h6.4v6.4M9.6 2.4 2.4 9.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
`;

function renderProjects() {
    const projectsGrid = document.getElementsByClassName("projects-grid")[0];
    const text = window.portfolioI18n.getTranslations().projects;

    projectsGrid.innerHTML = "";

    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "projects-card";
        const domain = new URL(project.url).hostname.replace(/^www\./, "");
        const stackTags = project.stack
            .map((tool) => `<span>${tool}</span>`)
            .join("");
        card.innerHTML = `
            <h3>${project.name}</h3>
            <a class="projects-domain" href="${project.url}" target="_blank" rel="noopener noreferrer">${domain}${externalIcon}</a>
            <p class="projects-status">${text[project.statusKey]}</p>
            <p>${text[project.descriptionKey]}</p>
            <div class="projects-stack">${stackTags}</div>
        `;
        projectsGrid.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", renderProjects);
document.addEventListener("languagechange", renderProjects);
