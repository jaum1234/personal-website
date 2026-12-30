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

test("MODE-10 selects the initial mode at each viewport and preference boundary", async ({ page }) => {
  for (const [width, expected] of [
    [320, "web"],
    [768, "web"],
    [1024, "web"],
    [1025, "terminal"],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("navigation"))[
      expected === "web" && width > 1024 ? "toBeVisible" : "toBeHidden"
    ]();
    await expect(page.getByRole("button", { name: /menu/i }))[
      expected === "web" && width <= 1024 ? "toBeVisible" : "toBeHidden"
    ]();
    await expect(page.getByRole("region", { name: "Terminal" }))[expected === "terminal" ? "toBeVisible" : "toBeHidden"]();
  }

  for (const [width, mode] of [[320, "terminal"], [1024, "terminal"], [1025, "web"]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate((savedMode) => localStorage.setItem("portfolio-mode", savedMode), mode);
    await page.reload();
    await expect(page.getByRole("region", { name: "Terminal" }))[mode === "terminal" ? "toBeVisible" : "toBeHidden"]();
    await expect(page.getByRole("navigation"))[
      mode === "web" && width > 1024 ? "toBeVisible" : "toBeHidden"
    ]();
    await expect(page.getByRole("button", { name: /menu/i }))[
      mode === "web" && width <= 1024 ? "toBeVisible" : "toBeHidden"
    ]();
  }
});

test("MODE-11 switches and restores either mode at a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
  await page.getByRole("button", { name: "Modo web" }).click();
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.reload();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});

test("MODE-12 stacks narrow terminal controls and keeps the page within the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Modo terminal" }).click();
  const terminal = page.getByRole("region", { name: "Terminal" });
  const input = terminal.getByRole("textbox", { name: "Comando" });
  const execute = terminal.getByRole("button", { name: "Executar" });
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const inputBox = await input.boundingBox();
    const executeBox = await execute.boundingBox();
    expect(executeBox.y).toBeGreaterThanOrEqual(inputBox.y + inputBox.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await input.fill("help");
  await execute.click();
  await expect(page.locator("#terminal-transcript")).toContainText(
    "Comandos disponíveis: help, about, skills, experience, education, contact, clear",
  );
});

test("MODE-13 changes language in either mode at a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation").getByRole("link", { name: "About" })).toBeVisible();
  await page.getByRole("button", { name: "Terminal mode" }).click();
  await page.getByRole("button", { name: "PT" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("textbox", { name: "Comando" })).toBeVisible();
  await expect(page.locator(".terminal-shell")).toContainText(
    "Digite help para ver os comandos disponíveis.",
  );
});

test("MODE-14 uses the narrow default when storage is unavailable and permits switching", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new Error("Storage unavailable"); },
    });
  });
  await page.goto("/");
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});

test("MODE-15 retains the selected mode while resizing", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await page.setViewportSize({ width: 1025, height: 900 });
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.setViewportSize({ width: 320, height: 900 });
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
});
