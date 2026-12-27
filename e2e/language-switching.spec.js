const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

test("SITE-09 initially displays Portuguese content", async ({ page }) => {
  await openWeb(page);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("navigation").getByRole("link", { name: "Sobre" })).toBeVisible();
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

test("contract testing skill follows language changes in web and terminal", async ({ page }) => {
  await page.goto("/");
  const terminal = page.getByLabel("Terminal");
  const input = terminal.getByRole("textbox", { name: "Comando" });
  const transcript = page.locator("#terminal-transcript");
  await input.fill("skills");
  await input.press("Enter");
  await expect(transcript.getByText("Testes de contrato", { exact: true })).toBeVisible();
  await terminal.getByRole("button", { name: "EN" }).click();
  await expect(transcript.getByText("Contract testing", { exact: true })).toBeVisible();
  await expect(transcript.getByText("Testes de contrato", { exact: true })).toHaveCount(0);
  await terminal.getByRole("button", { name: "Web mode" }).click();
  const skills = page.locator("#habilidades");
  await expect(skills.getByText("Contract testing", { exact: true })).toBeVisible();
  await page.locator(".site-header").getByRole("button", { name: "PT" }).click();
  await expect(skills.getByText("Testes de contrato", { exact: true })).toBeVisible();
});
