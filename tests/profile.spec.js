const { test, expect } = require("@playwright/test");

test("SITE-01 displays João's name and backend developer role", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "João Vítor de Souza Coura",
  );
  await expect(page.getByText("Desenvolvedor Backend", { exact: true })).toBeVisible();
});

test("SITE-04 provides visible links to every profile section", async ({ page }) => {
  await page.goto("/");
  for (const section of ["Sobre", "Habilidades", "Experiência", "Formação", "Contato"]) {
    await expect(page.getByRole("navigation").getByRole("link", { name: section })).toBeVisible();
  }
});

test("SITE-05 section links navigate to their corresponding section", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("navigation").getByRole("link", { name: "Experiência" });
  await link.click();
  await expect(page).toHaveURL(/#experiencia$/);
  await expect(page.locator("#experiencia")).toBeInViewport();
});

test("SITE-09 initially displays Portuguese content", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("navigation").getByRole("link", { name: "Sobre" })).toBeVisible();
});

test("SITE-02 presents an about section and skills from the supplied biography", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#sobre")).toContainText("desenvolvedor backend");
  for (const skill of ["PHP", "Laravel", "Node.js", "NestJS", "React", "PostgreSQL", "Docker"]) {
    await expect(page.locator("#habilidades")).toContainText(skill);
  }
});

test("SITE-03 presents supplied Oliveira Trust and STUDIO VS roles and accomplishments", async ({
  page,
}) => {
  await page.goto("/");
  const experience = page.locator("#experiencia");
  for (const detail of [
    "Oliveira Trust",
    "Desenvolvedor Backend Júnior",
    "out. de 2025",
    "400 tarefas",
    "34 filas",
    "3 filas prioritárias e 1 fila FIFO",
    "mais de 300 fundos",
    "Lumen para Laravel 13 com PHP 8.5",
    "testes de contrato para APIs",
    "desenvolvimento orientado a especificações com apoio de IA",
    "Desenvolvedor Júnior",
    "jun. de 2025 – set. de 2025",
    "Desenvolvedor Trainee",
    "dez. de 2023 – mai. de 2025",
    "10 vezes mais rápidos",
    "cerca de 99%",
    "API do Salesforce",
    "Estagiário",
    "fev. de 2023 – nov. de 2023",
  ]) {
    await expect(experience).toContainText(detail);
  }
});

test("SITE-18 presents the supplied Information Systems degree and dates", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/");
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
});

test("SITE-11 provides the supplied LinkedIn, GitHub, GitLab, and email destinations", async ({
  page,
}) => {
  await page.goto("/");
  const contact = page.locator("#contato");
  await expect(contact.getByRole("link", { name: "joaovitorsouzacoura@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:joaovitorsouzacoura@gmail.com",
  );
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/jo%C3%A3o-v%C3%ADtor-de-souza-coura-b435381a9/",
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
  await page.goto("/");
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
  await page.goto("/");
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
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("SITE-10 switches profile content, guidance, and contact labels between English and Portuguese", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  for (const section of ["About", "Skills", "Experience", "Education", "Contact"]) {
    await expect(page.getByRole("navigation").getByRole("link", { name: section })).toBeVisible();
  }
  await expect(page.locator("#sobre")).toContainText("I'm João, a backend developer");
  await expect(page.locator("#experiencia")).toContainText("Junior Backend Developer");
  await expect(page.locator("#formacao")).toContainText("Bachelor's degree in Information Systems");
  await expect(page.locator(".command-guidance")).toContainText("type help");
  await expect(page.locator("#contato")).toContainText("Get in touch or find my work");
  await expect(page.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "PT" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#sobre")).toContainText("Sou João, desenvolvedor backend");
  await expect(page.locator(".command-guidance")).toContainText("digite help");
  await expect(page.getByRole("button", { name: "PT" })).toHaveAttribute("aria-pressed", "true");
});

test("SITE-06 lets visitors switch languages with keyboard focus and visible focus", async ({
  page,
}) => {
  await page.goto("/");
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
