const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

test("responsive menu preserves the requested header at 320, 768, and 1024px", async ({ page }) => {
  await openWeb(page);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const header = page.locator(".site-header");
    const toggle = page.getByRole("button", { name: /menu/i });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation")).toBeHidden();
    await expect(header.locator(".language-switch")).toBeVisible();
    await expect(header.getByRole("button", { name: "Modo terminal" })).toBeVisible();
    const headerBounds = await header.boundingBox();
    const controlsBounds = await header.locator(".terminal-controls").boundingBox();
    const headerPaddingRight = Number.parseFloat(await header.evaluate((element) => getComputedStyle(element).paddingRight));
    expect(Math.abs(controlsBounds.x + controlsBounds.width - (headerBounds.x + headerBounds.width - headerPaddingRight))).toBeLessThanOrEqual(1);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("navigation")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  }
});

test("menu toggle opens the ordered Portuguese links and closes on a second activation", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.click();
  const navigation = page.getByRole("navigation");
  await expect(navigation.getByRole("link")).toHaveText([
    "Sobre", "Habilidades", "Experiência", "Formação", "Contato",
  ]);
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Fechar menu" }).click();
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
});

test("selecting a section navigates and closes the menu", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.getByRole("navigation").getByRole("link", { name: "Experiência" }).click();
  await expect(page).toHaveURL(/#experiencia$/);
  await expect(page.locator("#experiencia")).toBeInViewport();
  await expect(page.getByRole("navigation")).toBeHidden();
});

test("outside click closes the menu", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.locator("#intro-title").click();
  await expect(page.getByRole("navigation")).toBeHidden();
});

test("Escape closes the menu and returns focus to its toggle", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.click();
  await page.getByRole("navigation").getByRole("link", { name: "Sobre" }).focus();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();
});

test("mode switching closes the menu and terminal retains separate controls", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.locator(".site-header")).toBeHidden();
  const terminal = page.getByLabel("Terminal");
  await expect(terminal.getByRole("button", { name: "PT" })).toBeVisible();
  await expect(terminal.getByRole("button", { name: "Modo web" })).toBeVisible();
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await terminal.getByRole("button", { name: "Modo web" }).click();
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
});

test("crossing the desktop breakpoint resets the menu and restores desktop navigation", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 768, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.setViewportSize({ width: 1100, height: 900 });
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sobre" })).toBeVisible();
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
});

test("responsive header controls remain visible without horizontal overflow", async ({ page }) => {
  await openWeb(page);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const header = page.locator(".site-header");
    const toggle = page.getByRole("button", { name: "Abrir menu" });
    await expect(header.locator(".brand")).toBeVisible();
    await expect(header.locator(".language-switch")).toBeVisible();
    await expect(header.getByRole("button", { name: "Modo terminal" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const headerBounds = await header.boundingBox();
    const controlsBounds = await header.locator(".terminal-controls").boundingBox();
    const rightPadding = Number.parseFloat(await header.evaluate((element) => getComputedStyle(element).paddingRight));
    const paddedRightEdge = headerBounds.x + headerBounds.width - rightPadding;
    expect(Math.abs(controlsBounds.x + controlsBounds.width - paddedRightEdge)).toBeLessThanOrEqual(1);
    await toggle.click();
    await expect(page.getByRole("navigation")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const openHeaderBounds = await header.boundingBox();
    const openControlsBounds = await header.locator(".terminal-controls").boundingBox();
    const openRightPadding = Number.parseFloat(await header.evaluate((element) => getComputedStyle(element).paddingRight));
    const openPaddedRightEdge = openHeaderBounds.x + openHeaderBounds.width - openRightPadding;
    expect(Math.abs(openControlsBounds.x + openControlsBounds.width - openPaddedRightEdge)).toBeLessThanOrEqual(1);
    await page.getByRole("button", { name: "Fechar menu" }).click();
  }
});

test("section navigation remains visible and works without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  await page.goto("/");
  const header = page.locator(".site-header");
  const navigation = page.getByRole("navigation");
  await expect(page.locator("button[aria-controls='site-navigation']")).toBeHidden();
  await expect(navigation.getByRole("link")).toHaveText([
    "Sobre", "Habilidades", "Experiência", "Formação", "Contato",
  ]);
  const headerBounds = await header.boundingBox();
  const navigationBounds = await navigation.boundingBox();
  const mainBounds = await page.locator("main").boundingBox();
  expect(navigationBounds.y + navigationBounds.height).toBeLessThanOrEqual(headerBounds.y + headerBounds.height + 1);
  expect(mainBounds.y).toBeGreaterThanOrEqual(headerBounds.y + headerBounds.height);
  await navigation.getByRole("link", { name: "Formação" }).click();
  await expect(page).toHaveURL(/#formacao$/);
  await expect(page.locator("#formacao")).toBeInViewport();
  await page.close();
});

test("language changes update open and closed responsive navigation", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.locator(".site-header").getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("navigation").getByRole("link")).toHaveText([
    "About", "Skills", "Experience", "Education", "Contact",
  ]);
  await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(page.locator(".site-header").getByRole("button", { name: "EN", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("navigation")).toBeHidden();
  await page.locator(".site-header").getByRole("button", { name: "PT", exact: true }).click();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.locator(".site-header").getByRole("button", { name: "PT", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.getByRole("navigation").getByRole("link")).toHaveText([
    "Sobre", "Habilidades", "Experiência", "Formação", "Contato",
  ]);
});

test("keyboard activation toggles the menu with a localized accessible name", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  await page.locator(".site-header").getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

test("narrow mode switching preserves the selected mode preference", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await expect(page.getByLabel("Terminal")).toBeVisible();
  await expect(page.getByRole("button", { name: "Modo web" })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("portfolio-mode"))).toBe("terminal");
  await page.reload();
  await expect(page.getByLabel("Terminal")).toBeVisible();
  await page.getByRole("button", { name: "Modo web" }).click();
  await expect(page.locator(".site-header")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("portfolio-mode"))).toBe("web");
});

test("all five open-menu links fit at 320px without horizontal overflow", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const links = page.getByRole("navigation").getByRole("link");
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) {
    const bounds = await link.boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("dropdown opens below header without expanding the header at 320, 768, and 1024px", async ({ page }) => {
  await openWeb(page);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const header = page.locator(".site-header");
    const main = page.locator("main");
    const closedHeader = await header.boundingBox();
    const closedMain = await main.boundingBox();

    await page.getByRole("button", { name: "Abrir menu" }).click();

    const openHeader = await header.boundingBox();
    const openMain = await main.boundingBox();
    const dropdown = await page.getByRole("navigation").boundingBox();
    expect(dropdown.y).toBeGreaterThanOrEqual(openHeader.y + openHeader.height - 1);
    expect(Math.abs(openHeader.height - closedHeader.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(openMain.y - closedMain.y)).toBeLessThanOrEqual(1);
    await page.getByRole("button", { name: "Fechar menu" }).click();
  }
});

test("last section link is reachable in the internally scrolling dropdown at 768x200", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 768, height: 200 });
  await page.getByRole("button", { name: "Abrir menu" }).click();

  const dropdown = page.getByRole("navigation");
  const lastLink = dropdown.getByRole("link", { name: "Contato" });
  const headerBounds = await page.locator(".site-header").boundingBox();
  const dropdownBounds = await dropdown.boundingBox();
  expect(dropdownBounds.y).toBeGreaterThanOrEqual(headerBounds.y + headerBounds.height - 1);
  expect(dropdownBounds.y + dropdownBounds.height).toBeLessThanOrEqual(200);
  const scrollability = await dropdown.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
  }));
  expect(scrollability.scrollHeight).toBeGreaterThan(scrollability.clientHeight);

  await lastLink.scrollIntoViewIfNeeded();
  await expect(lastLink).toBeInViewport();
  await expect.poll(() => dropdown.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await lastLink.click();
  await expect(page).toHaveURL(/#contato$/);
});

test("last section link remains reachable with enlarged text in a short viewport", async ({ page }) => {
  await openWeb(page);
  await page.setViewportSize({ width: 768, height: 200 });
  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  await page.getByRole("button", { name: "Abrir menu" }).click();

  const dropdown = page.getByRole("navigation");
  const lastLink = dropdown.getByRole("link", { name: "Contato" });
  const headerBounds = await page.locator(".site-header").boundingBox();
  const dropdownBounds = await dropdown.boundingBox();
  expect(dropdownBounds.y).toBeGreaterThanOrEqual(headerBounds.y + headerBounds.height - 1);
  expect(dropdownBounds.y + dropdownBounds.height).toBeLessThanOrEqual(200);
  const scrollability = await dropdown.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
  }));
  expect(scrollability.scrollHeight).toBeGreaterThan(scrollability.clientHeight);

  await lastLink.scrollIntoViewIfNeeded();
  await expect(lastLink).toBeInViewport();
  await expect.poll(() => dropdown.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await lastLink.click();
  await expect(page).toHaveURL(/#contato$/);
});
