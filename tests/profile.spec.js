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
