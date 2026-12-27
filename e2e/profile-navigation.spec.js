const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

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

test("MODE-05 retains web layout and section navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await expect(page.locator(".command-guidance")).toBeHidden();
  await expect(page.locator("#command-form")).toBeHidden();
  await page.getByRole("navigation").getByRole("link", { name: "Experiência" }).click();
  await expect(page.locator("#experiencia")).toBeInViewport();
  await expect(page).toHaveURL(/#experiencia$/);
});

test("MODE-10 preserves the Portuguese web portfolio without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Formação" }).click();
  await expect(page.locator("#formacao")).toBeInViewport();
  await expect(page.locator("#contato").getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href", "https://github.com/jaum1234",
  );
  await page.close();
});
