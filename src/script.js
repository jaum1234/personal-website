const translations = {
  pt: {
    webMode: "Modo web",
    terminalMode: "Modo terminal",
    portfolioLabel: "PORTFÓLIO PESSOAL",
    profileIndex: "01 / PERFIL",
    stackIndex: "02 / STACK",
    trajectoryIndex: "03 / TRAJETÓRIA",
    studiesIndex: "04 / ESTUDOS",
    connectionsIndex: "05 / CONEXÕES",
    navLabel: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    navAbout: "Sobre",
    navSkills: "Habilidades",
    navExperience: "Experiência",
    navEducation: "Formação",
    navContact: "Contato",
    role: "Desenvolvedor Backend",
    introCopy: "Construindo sistemas confiáveis, uma solução de cada vez.",
    introLink: "Conheça meu trabalho",
    commandGuidance: "Dica: digite help no terminal interativo para ver os comandos disponíveis.",
    commandLabel: "Comando",
    runCommand: "Executar",
    commandInitial: "Digite help para ver os comandos disponíveis.",
    commandCompletionHint: "Pressione Tab para completar comandos e ver opções.",
    commandHelp: "Comandos disponíveis: help, about, skills, experience, education, contact, clear",
    commandUnknown: "Comando não reconhecido. Digite help para ver os comandos disponíveis.",
    commandOpened: "Abrindo seção:",
    aboutTitle: "Sobre",
    aboutCopy:
      "Sou João, desenvolvedor backend com experiência na construção e evolução de sistemas. Trabalho com APIs, processamento de tarefas e ferramentas que ajudam equipes a entregar software com confiança.",
    skillsTitle: "Habilidades",
    skillsCopy: "Tecnologias e áreas de atuação",
    contractTests: "Testes de contrato",
    experienceTitle: "Experiência",
    backendDeveloper: "Backend developer",
    currentDate: "out. de 2025 – atual",
    trustQueue:
      "Reorganizei o processamento de cerca de 400 tarefas enfileiradas: 34 filas passaram a 3 filas prioritárias e 1 fila FIFO.",
    trustDocuments: "Desenvolvi o processamento de documentos para mais de 300 fundos.",
    trustMigration:
      "Atuei na migração de Lumen para Laravel 13 com PHP 8.5 e na criação de testes de contrato para APIs.",
    trustSdd: "Adoto desenvolvimento orientado a especificações com apoio de IA.",
    studioDate: "fev. de 2023 – set. de 2025",
    studioExperience: "Atuei no desenvolvimento backend ao longo da minha trajetória na empresa.",
    sqlReports: "Criei relatórios SQL que ficaram 10 vezes mais rápidos.",
    setupTime: "Reduzi em cerca de 99% o tempo de configuração de ambientes.",
    salesforce: "Trabalhei com integração à API do Salesforce.",
    educationTitle: "Formação",
    degree: "Bacharelado em Sistemas de Informação",
    degreeDate: "jun. de 2021 – ago. de 2026",
    capstone: "TCC: Siscollab",
    capstoneCopy:
      "Aplicação web completa no formato de rede social, desenvolvida como projeto de conclusão de curso. Atuei no frontend, backend e deployment.",
    capstoneTesting:
      "Desenvolvi testes de integração para frontend e backend usando Docker para simular o banco de dados e serviços externos.",
    capstoneCi:
      "Os pipelines do GitLab CI executam testes, builds, versionamento, migrações e scripts personalizados antes da publicação ou atualização.",
    contactTitle: "Contato",
    contactCopy: "Fale comigo ou encontre meu trabalho:",
    linkedin: "LinkedIn",
    github: "GitHub",
    gitlab: "GitLab",
  },
  en: {
    webMode: "Web mode",
    terminalMode: "Terminal mode",
    portfolioLabel: "PERSONAL PORTFOLIO",
    profileIndex: "01 / PROFILE",
    stackIndex: "02 / STACK",
    trajectoryIndex: "03 / EXPERIENCE",
    studiesIndex: "04 / EDUCATION",
    connectionsIndex: "05 / CONTACT",
    navLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navAbout: "About",
    navSkills: "Skills",
    navExperience: "Experience",
    navEducation: "Education",
    navContact: "Contact",
    role: "Backend Developer",
    introCopy: "Building reliable systems, one solution at a time.",
    introLink: "Explore my work",
    commandGuidance: "Tip: type help in the interactive terminal to see available commands.",
    commandLabel: "Command",
    runCommand: "Run",
    commandInitial: "Type help to see the available commands.",
    commandCompletionHint: "Press Tab to complete commands and see options.",
    commandHelp: "Available commands: help, about, skills, experience, education, contact, clear",
    commandUnknown: "Command not recognized. Type help to see the available commands.",
    commandOpened: "Opening section:",
    aboutTitle: "About",
    aboutCopy:
      "I'm João, a backend developer experienced in building and evolving systems. I work with APIs, job processing, and tools that help teams deliver software with confidence.",
    skillsTitle: "Skills",
    skillsCopy: "Technologies and areas of practice",
    contractTests: "Contract testing",
    experienceTitle: "Experience",
    backendDeveloper: "Backend developer",
    currentDate: "Oct 2025 – present",
    trustQueue:
      "Reorganized processing for about 400 queued jobs: 34 queues became 3 priority queues and 1 FIFO queue.",
    trustDocuments: "Developed document processing for more than 300 funds.",
    trustMigration:
      "Worked on the migration from Lumen to Laravel 13 with PHP 8.5 and on API contract tests.",
    trustSdd: "Use AI-assisted, specification-driven development.",
    studioDate: "Feb 2023 – Sep 2025",
    studioExperience: "Worked in backend development throughout my time at the company.",
    sqlReports: "Created SQL reports that ran 10 times faster.",
    setupTime: "Reduced environment setup time by about 99%.",
    salesforce: "Worked with the Salesforce API integration.",
    educationTitle: "Education",
    degree: "Bachelor's degree in Information Systems",
    degreeDate: "Jun 2021 – Aug 2026",
    capstone: "Capstone: Siscollab",
    capstoneCopy:
      "A complete social-network web application built as my capstone project. I worked on frontend, backend, and deployment.",
    capstoneTesting:
      "I developed frontend and backend integration tests using Docker to simulate the database and external services.",
    capstoneCi:
      "GitLab CI pipelines run tests, builds, versioning, migrations, and custom scripts before publishing or updating the application.",
    contactTitle: "Contact",
    contactCopy: "Get in touch or find my work:",
    linkedin: "LinkedIn",
    github: "GitHub",
    gitlab: "GitLab",
  },
};

function setLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = copy[element.dataset.i18n];
  }
  for (const element of document.querySelectorAll("[data-i18n-aria]")) {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  }
  updateMenuLabel();

  document.title =
    language === "pt"
      ? "João Vítor de Souza Coura | Desenvolvedor Backend"
      : "João Vítor de Souza Coura | Backend Developer";

  for (const button of document.querySelectorAll("[data-language]")) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  renderTerminalTranscript();
}

for (const button of document.querySelectorAll("[data-language]")) {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
}

const terminalView = document.querySelector(".terminal-view");
const webHeader = document.querySelector(".site-header");
const webMain = document.querySelector("main");
const webModeSwitch = document.querySelector(".web-mode-switch");
const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");
const desktopNavigation = window.matchMedia("(min-width: 1025px)");

webHeader.classList.add("menu-enhanced");

function updateMenuViewportHeight() {
  webHeader.style.setProperty(
    "--menu-header-height",
    `${webHeader.getBoundingClientRect().height}px`,
  );
}

updateMenuViewportHeight();
new ResizeObserver(updateMenuViewportHeight).observe(webHeader);
window.addEventListener("resize", updateMenuViewportHeight);

function updateMenuLabel() {
  const language = document.documentElement.lang === "pt-BR" ? "pt" : "en";
  const label = menuToggle.getAttribute("aria-expanded") === "true" ? "closeMenu" : "openMenu";
  menuToggle.setAttribute("aria-label", translations[language][label]);
}

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  siteNavigation.hidden = !open && !desktopNavigation.matches;
  updateMenuLabel();
}

menuToggle.hidden = false;
siteNavigation.hidden = !desktopNavigation.matches;
menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") !== "true") return;
  if (
    siteNavigation.contains(event.target) ||
    menuToggle.contains(event.target) ||
    webHeader.querySelector(".terminal-controls").contains(event.target)
  ) return;
  setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;
  setMenuOpen(false);
  menuToggle.focus();
});
siteNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
desktopNavigation.addEventListener("change", () => setMenuOpen(false));

function setMode(mode, moveFocus = false) {
  const terminal = mode === "terminal";
  setMenuOpen(false);
  document.body.classList.toggle("web-mode", !terminal);
  terminalView.hidden = !terminal;
  webHeader.hidden = terminal;
  webMain.hidden = terminal;
  webModeSwitch.hidden = terminal;
  if (moveFocus) {
    try {
      localStorage.setItem("portfolio-mode", mode);
    } catch {
      // The current visit still works when storage is unavailable.
    }
    (terminal ? document.querySelector("#terminal-input") : webModeSwitch).focus();
  }
}

for (const button of document.querySelectorAll("[data-mode]")) {
  button.addEventListener("click", () => setMode(button.dataset.mode, true));
}
let initialMode = window.matchMedia("(max-width: 1024px)").matches ? "web" : "terminal";
try {
  const savedMode = localStorage.getItem("portfolio-mode");
  if (savedMode === "web" || savedMode === "terminal") initialMode = savedMode;
} catch {
  // Use the viewport default when storage is unavailable.
}
setMode(initialMode);

const commandInput = document.querySelector("#command-input");
const commandOutput = document.querySelector("#command-output");
const commandSections = new Map([
  ["about", "sobre"],
  ["skills", "habilidades"],
  ["experience", "experiencia"],
  ["education", "formacao"],
  ["contact", "contato"],
]);

const terminalTranscript = document.querySelector("#terminal-transcript");
const terminalInput = document.querySelector("#terminal-input");
const terminalEntries = [];
const terminalCommands = ["help", ...commandSections.keys(), "clear"];
const terminalCompletions = document.querySelector("#terminal-completions");

terminalInput.addEventListener("input", () => {
  terminalCompletions.textContent = "";
});

terminalInput.addEventListener("keydown", (event) => {
  if (event.key !== "Tab" || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;
  const prefix = terminalInput.value.trim().toLowerCase();
  const matches = terminalCommands.filter((command) => command.startsWith(prefix));
  if (!matches.length) return;
  let completion = matches[0];
  while (!matches.every((command) => command.startsWith(completion))) {
    completion = completion.slice(0, -1);
  }
  const suggestions = matches.length > 1 ? matches.join("  ") : "";
  if (terminalInput.value !== completion || terminalCompletions.textContent !== suggestions) {
    event.preventDefault();
    terminalInput.value = completion;
    terminalCompletions.textContent = suggestions;
  }
});

function renderTerminalTranscript() {
  const language = document.documentElement.lang === "pt-BR" ? "pt" : "en";
  terminalTranscript.replaceChildren();
  for (const command of terminalEntries) {
    const entry = document.createElement("div");
    entry.className = "terminal-entry";
    const prompt = document.createElement("p");
    prompt.className = "terminal-entry-command";
    prompt.textContent = `joão@portfolio:~$ ${command}`;
    entry.append(prompt);
    const sectionId = commandSections.get(command);
    if (sectionId) {
      const section = document.getElementById(sectionId).cloneNode(true);
      section.removeAttribute("id");
      for (const node of section.querySelectorAll("[id]")) node.removeAttribute("id");
      for (const node of section.querySelectorAll("[data-i18n], [data-i18n-aria]")) {
        node.removeAttribute("data-i18n");
        node.removeAttribute("data-i18n-aria");
      }
      entry.append(section);
    } else {
      const response = document.createElement("p");
      response.textContent = command === "help"
        ? translations[language].commandHelp
        : translations[language].commandUnknown;
      entry.append(response);
    }
    terminalTranscript.append(entry);
  }
}

document.querySelector("#terminal-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  terminalTranscript.replaceChildren();
  terminalEntries.splice(0, terminalEntries.length, ...(command === "clear" ? [] : [command]));
  terminalInput.value = "";
  terminalCompletions.textContent = "";
  renderTerminalTranscript();
});

function runCommand() {
  const command = commandInput.value.trim().toLowerCase();
  if (!command) return;

  const language = document.documentElement.lang === "pt-BR" ? "pt" : "en";
  const copy = translations[language];
  if (command === "help") {
    commandOutput.textContent = copy.commandHelp;
    return;
  }

  const section = commandSections.get(command);
  if (section) {
    window.location.hash = section;
    commandOutput.textContent = `${copy.commandOpened} ${command}.`;
    return;
  }

  commandOutput.textContent = copy.commandUnknown;
}

document.querySelector("#command-form button").addEventListener("click", runCommand);
commandInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    runCommand();
  }
});
