const { test, expect } = require("@playwright/test");

test("serves the site assets from the application directory", async ({ request }) => {
  for (const [url, contentType] of [
    ["/", "text/html"],
    ["/styles.css", "text/css"],
    ["/script.js", "text/javascript"],
  ]) {
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(contentType);
  }
  expect((await request.get("/package.json")).status()).toBe(404);
});

async function openWeb(page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await page.evaluate(() => {
    document.body.tabIndex = -1;
    document.body.focus();
    document.body.removeAttribute("tabindex");
    window.scrollTo(0, 0);
  });
}

test("SITE-01 displays João's name and backend developer role", async ({ page }) => {
  await openWeb(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "João Vítor de Souza Coura",
  );
  await expect(page.locator("main").getByText("Desenvolvedor Backend", { exact: true })).toBeVisible();
});

test("SITE-04 provides visible links to every profile section", async ({ page }) => {
  await openWeb(page);
  for (const section of ["Sobre", "Habilidades", "Experiência", "Formação", "Contato"]) {
    await expect(page.getByRole("navigation").getByRole("link", { name: section })).toBeVisible();
  }
});

test("SITE-05 section links navigate to their corresponding section", async ({ page }) => {
  await openWeb(page);
  const link = page.getByRole("navigation").getByRole("link", { name: "Experiência" });
  await link.click();
  await expect(page).toHaveURL(/#experiencia$/);
  await expect(page.locator("#experiencia")).toBeInViewport();
});

test("navigation stays at the top when scrolling and does not cover section links", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openWeb(page);
  const header = page.locator(".site-header");
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect.poll(async () => (await header.boundingBox()).y).toBe(0);

  await page.getByRole("navigation").getByRole("link", { name: "Experiência" }).click();
  const headerBox = await header.boundingBox();
  const sectionBox = await page.locator("#experiencia").boundingBox();
  expect(sectionBox.y).toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
});

test("SITE-09 initially displays Portuguese content", async ({ page }) => {
  await openWeb(page);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("navigation").getByRole("link", { name: "Sobre" })).toBeVisible();
});

test("SITE-02 presents an about section and skills from the supplied biography", async ({ page }) => {
  await openWeb(page);
  await expect(page.locator("#sobre")).toContainText("desenvolvedor backend");
  for (const skill of ["PHP", "Laravel", "Node.js", "NestJS", "React", "PostgreSQL", "Docker"]) {
    await expect(page.locator("#habilidades")).toContainText(skill);
  }
});

test("SITE-03 presents supplied Oliveira Trust and STUDIO VS roles and accomplishments", async ({
  page,
}) => {
  await openWeb(page);
  const experience = page.locator("#experiencia");
  for (const detail of [
    "Oliveira Trust",
    "Backend developer",
    "out. de 2025",
    "400 tarefas",
    "34 filas",
    "3 filas prioritárias e 1 fila FIFO",
    "mais de 300 fundos",
    "Lumen para Laravel 13 com PHP 8.5",
    "testes de contrato para APIs",
    "desenvolvimento orientado a especificações com apoio de IA",
    "fev. de 2023 – set. de 2025",
    "Atuei no desenvolvimento backend",
    "10 vezes mais rápidos",
    "cerca de 99%",
    "API do Salesforce",
  ]) {
    await expect(experience).toContainText(detail);
  }
  await expect(experience.locator(".experience-entry")).toHaveCount(2);
  await expect(experience).not.toContainText(/Júnior|Trainee|Estagiário/);
});

test("SITE-18 presents the supplied Information Systems degree and dates", async ({ page }) => {
  await openWeb(page);
  const education = page.locator("#formacao");
  await expect(education).toContainText(
    "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
  );
  await expect(education).toContainText("Bacharelado em Sistemas de Informação");
  await expect(education).toContainText("jun. de 2021 – ago. de 2026");
});

test("SITE-19 presents Siscollab and its supplied technologies and delivery work", async ({
  page,
}) => {
  await openWeb(page);
  const education = page.locator("#formacao");
  await expect(education).toContainText("TCC: Siscollab");
  await expect(education).toContainText("rede social");
  await expect(education).toContainText("frontend, backend e deployment");
  for (const technology of [
    "Node.js",
    "NestJS",
    "React",
    "PostgreSQL",
    "Docker",
    "Cloud Run",
    "Artifact Registry",
    "Firebase",
    "GitLab CI",
    "Mailjet",
  ]) {
    await expect(education).toContainText(technology);
  }
  await expect(education).toContainText(
    "testes de integração para frontend e backend usando Docker para simular o banco de dados e serviços externos",
  );
  await expect(education).toContainText(
    "pipelines do GitLab CI executam testes, builds, versionamento, migrações e scripts personalizados antes da publicação ou atualização",
  );

  await page.getByRole("button", { name: "EN" }).click();
  await expect(education).toContainText(
    "frontend and backend integration tests using Docker to simulate the database and external services",
  );
  await expect(education).toContainText(
    "GitLab CI pipelines run tests, builds, versioning, migrations, and custom scripts before publishing or updating the application",
  );
});

test("SITE-11 provides the supplied LinkedIn, GitHub, GitLab, and email destinations", async ({
  page,
}) => {
  await openWeb(page);
  const contact = page.locator("#contato");
  await expect(contact.getByRole("link", { name: "joaovitorsouzacoura@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:joaovitorsouzacoura@gmail.com",
  );
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/joao-v%C3%ADtor-de-souza-coura-b435381a9/",
  );
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/jaum1234",
  );
  await expect(contact.getByRole("link", { name: "GitLab" })).toHaveAttribute(
    "href",
    "https://gitlab.com/jaum1234",
  );
});

test("SITE-17 keeps Portuguese profile and working section and contact links without JavaScript", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Formação" }).click();
  await expect(page).toHaveURL(/#formacao$/);
  await expect(page.locator("#formacao")).toBeInViewport();
  await expect(page.locator("#sobre")).toContainText("desenvolvedor backend");
  await expect(page.locator("#contato").getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/jaum1234",
  );
  await page.close();
});

test("SITE-06 lets visitors focus and activate section navigation by keyboard", async ({ page }) => {
  await openWeb(page);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const aboutLink = page.getByRole("navigation").getByRole("link", { name: "Sobre" });
  await expect(aboutLink).toBeFocused();
  await expect(aboutLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#sobre$/);
  await expect(page.locator("#sobre")).toBeInViewport();
});

test("SITE-07 fits the page within 320, 768, and 1440 pixel viewports", async ({ page }) => {
  await openWeb(page);
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(dimensions.pageWidth, `page width at ${width}px viewport`).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );
  }
});

test("SITE-08 disables nonessential smooth scrolling for reduced-motion visitors", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openWeb(page);
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("SITE-10 switches profile content, guidance, and contact labels between English and Portuguese", async ({
  page,
}) => {
  await openWeb(page);
  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  for (const section of ["About", "Skills", "Experience", "Education", "Contact"]) {
    await expect(page.getByRole("navigation").getByRole("link", { name: section })).toBeVisible();
  }
  await expect(page.locator("#sobre")).toContainText("I'm João, a backend developer");
  await expect(page.locator("#experiencia")).toContainText("Backend developer");
  await expect(page.locator("#formacao")).toContainText("Bachelor's degree in Information Systems");
  await expect(page.locator(".command-guidance")).toBeHidden();
  await expect(page.locator("#contato")).toContainText("Get in touch or find my work");
  await expect(page.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "PT" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#sobre")).toContainText("Sou João, desenvolvedor backend");
  await expect(page.locator(".command-guidance")).toBeHidden();
  await expect(page.getByRole("button", { name: "PT" })).toHaveAttribute("aria-pressed", "true");
});

test("SITE-06 lets visitors switch languages with keyboard focus and visible focus", async ({
  page,
}) => {
  await openWeb(page);
  for (let tab = 0; tab < 7; tab += 1) {
    await page.keyboard.press("Tab");
  }
  const portugueseButton = page.getByRole("button", { name: "PT" });
  await expect(portugueseButton).toBeFocused();
  await expect(portugueseButton).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  const englishButton = page.getByRole("button", { name: "EN" });
  await expect(englishButton).toBeFocused();
  await expect(englishButton).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("SITE-06 keeps the web page free of terminal command controls", async ({ page }) => {
  await openWeb(page);
  await expect(page.locator(".command-guidance")).toBeHidden();
  await expect(page.locator("#command-form")).toBeHidden();
});

test("web mode places the terminal switch next to the language selector", async ({ page }) => {
  await openWeb(page);
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const language = page.locator(".site-header .language-switch");
    const mode = page.locator(".site-header .web-mode-switch");
    await expect(mode).toBeVisible();
    const languageBox = await language.boundingBox();
    const modeBox = await mode.boundingBox();
    expect(modeBox.x - (languageBox.x + languageBox.width)).toBeGreaterThanOrEqual(0);
    expect(modeBox.x - (languageBox.x + languageBox.width)).toBeLessThanOrEqual(12);
    expect(Math.abs(modeBox.y + modeBox.height / 2 - languageBox.y - languageBox.height / 2)).toBeLessThan(1);
  }
});

test("SITE-12 displays the available local commands when help is submitted", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("help");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText(
    "Comandos disponíveis: help, about, skills, experience, education, contact",
  );
});

test("terminal completes commands and shows ambiguous matches without trapping Tab", async ({ page }) => {
  await page.goto("/");
  const input = page.locator("#terminal-input");
  const completions = page.locator("#terminal-completions");
  await input.focus();
  await input.press("Tab");
  await expect(completions).toHaveText("help  about  skills  experience  education  contact  clear");
  await expect(input).toBeFocused();
  await input.fill("  He");
  await input.press("Tab");
  await expect(input).toHaveValue("help");
  await expect(completions).toBeEmpty();
  await expect(input).toBeFocused();
  await input.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText("Comandos disponíveis");

  await input.fill("e");
  await input.press("Tab");
  await expect(input).toHaveValue("e");
  await expect(completions).toHaveText("experience  education");
  await expect(input).toBeFocused();
  await input.press("Tab");
  await expect(page.locator("#terminal-form button")).toBeFocused();
  await input.fill("unknown");
  await input.press("Tab");
  await expect(input).toHaveValue("unknown");
  await expect(page.locator("#terminal-form button")).toBeFocused();

  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.locator("#terminal-completion-hint")).toContainText("Press Tab");
});

test("clear empties terminal output and remains cleared after changing language", async ({ page }) => {
  await page.goto("/");
  const input = page.locator("#terminal-input");
  const transcript = page.locator("#terminal-transcript");
  await input.fill("help");
  await input.press("Enter");
  await expect(transcript).toContainText("clear");
  await input.fill("cl");
  await input.press("Tab");
  await expect(input).toHaveValue("clear");
  await input.press("Enter");
  await expect(transcript).toBeEmpty();
  await expect(input).toBeEmpty();
  await page.getByRole("button", { name: "EN" }).click();
  await expect(transcript).toBeEmpty();
  await input.fill("about");
  await input.press("Enter");
  await expect(transcript).toContainText("About");
});

test("terminal output appears beside the prompt on wide screens and stacks on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("help");
  await page.getByRole("button", { name: "Executar" }).click();

  const shell = page.locator(".terminal-shell");
  const transcript = page.locator("#terminal-transcript");
  const wideShell = await shell.boundingBox();
  const wideOutput = await transcript.boundingBox();
  expect(wideOutput.x).toBeGreaterThanOrEqual(wideShell.x + wideShell.width);

  await page.setViewportSize({ width: 320, height: 900 });
  const narrowShell = await shell.boundingBox();
  const narrowOutput = await transcript.boundingBox();
  expect(narrowOutput.y).toBeGreaterThanOrEqual(narrowShell.y + narrowShell.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("SITE-13 displays each corresponding section for supported terminal commands", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  const commandInput = page.getByRole("textbox", { name: "Comando" });
  for (const [command, section] of [
    ["about", "sobre"],
    ["skills", "habilidades"],
    ["experience", "experiencia"],
    ["education", "formacao"],
    ["contact", "contato"],
  ]) {
    await commandInput.fill(command);
    await page.getByRole("button", { name: "Executar" }).click();
    const title = await page.locator(`#${section} h2`).textContent();
    await expect(page.locator("#terminal-transcript")).toContainText(title);
  }
});

test("SITE-14 reports an unknown command and suggests help", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("not-a-command");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText(
    "Comando não reconhecido. Digite help para ver os comandos disponíveis.",
  );
});

test("SITE-15 handles command text locally without a server request or command execution", async ({
  page,
}) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  let requestsAfterLoad = 0;
  page.on("request", () => {
    requestsAfterLoad += 1;
  });
  await page.getByRole("textbox", { name: "Comando" }).fill("about; alert('not local')");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText("Comando não reconhecido");
  expect(requestsAfterLoad).toBe(0);
  await expect(page).toHaveURL(/\/$/);
});

test("SITE-16 leaves the current section unchanged for an empty command", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("experience");
  await page.getByRole("button", { name: "Executar" }).click();
  const transcript = page.locator("#terminal-transcript");
  await expect(transcript).toContainText("Oliveira Trust");
  const output = await transcript.textContent();
  await page.getByRole("textbox", { name: "Comando" }).fill("   ");
  await page.keyboard.press("Enter");
  await expect(transcript).toHaveText(output);
});
