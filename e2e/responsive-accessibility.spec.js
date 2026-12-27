const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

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

test("terminal top bar stays visible while scrolling command output", async ({ page }) => {
  await page.goto("/");
  const terminal = page.getByLabel("Terminal");
  await terminal.getByRole("textbox", { name: "Comando" }).fill("experience");
  await page.keyboard.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText("Oliveira Trust");
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await expect.poll(async () => (await page.locator(".terminal-topbar").boundingBox()).y).toBe(0);
  await expect(terminal.getByRole("button", { name: "Modo web" })).toBeInViewport();
});

test("terminal prompt stays in place beside scrolling output on wide screens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const terminal = page.getByLabel("Terminal");
  await terminal.getByRole("textbox", { name: "Comando" }).fill("experience");
  await page.keyboard.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText("Oliveira Trust");
  await page.evaluate(() => window.scrollTo(0, 400));
  const shell = page.locator(".terminal-shell");
  const firstPosition = (await shell.boundingBox()).y;
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(async () => (await shell.boundingBox()).y).toBe(firstPosition);
  await expect(terminal.getByRole("textbox", { name: "Comando" })).toBeInViewport();
});

test("MODE-09 supports both languages, keyboard focus, motion preference, and responsive widths", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const terminal = page.getByLabel("Terminal");
  const webButton = terminal.getByRole("button", { name: "Modo web" });
  await webButton.focus();
  await expect(webButton).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Modo terminal" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(terminal.getByRole("textbox", { name: "Comando" })).toBeFocused();
  await terminal.getByRole("button", { name: "EN" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(terminal.getByRole("textbox", { name: "Command" })).toBeVisible();
  await terminal.getByRole("button", { name: "PT" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const mode of ["terminal", "web"]) {
      if (mode === "web") await terminal.getByRole("button", { name: "Modo web" }).click();
      const dimensions = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      expect(dimensions[0], `${mode} at ${width}px`).toBeLessThanOrEqual(dimensions[1]);
      await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    }
    await page.getByRole("button", { name: "Modo terminal" }).click();
  }
});
