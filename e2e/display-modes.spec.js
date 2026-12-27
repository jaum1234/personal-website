const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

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

test("MODE-01 opens terminal mode for a first visit", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
  await expect(page.getByRole("navigation")).toBeHidden();
});

test("MODE-02 switches explicitly between terminal and web modes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});

test("MODE-03 restores the chosen mode on a later visit", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await page.reload();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.reload();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});

test("MODE-04 switches modes when browser storage is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new Error("Storage unavailable"); },
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});
