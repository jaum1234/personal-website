const { test, expect } = require("@playwright/test");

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

test("MODE-05 retains web layout and section navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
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
