const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

test("SITE-01 displays João's name and backend developer role", async ({ page }) => {
  await openWeb(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "João Vítor de Souza Coura",
  );
  await expect(page.locator("main").getByText("Desenvolvedor Backend", { exact: true })).toBeVisible();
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
