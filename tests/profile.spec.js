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
