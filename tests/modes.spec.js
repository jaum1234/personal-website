const { test, expect } = require("@playwright/test");

test("MODE-01 opens terminal mode for a first visit", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Terminal" })).toBeVisible();
  await expect(page.getByRole("navigation")).toBeHidden();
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

test("MODE-06 lists the supported commands when help is submitted", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Terminal").getByRole("textbox", { name: "Comando" }).fill("help");
  await page.keyboard.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText(
    "help, about, skills, experience, education, contact",
  );
});

test("MODE-07 displays each translated profile section and working contact links", async ({ page }) => {
  await page.goto("/");
  const terminal = page.getByLabel("Terminal");
  const input = terminal.getByRole("textbox", { name: "Comando" });
  const transcript = page.locator("#terminal-transcript");
  for (const [command, detail] of [
    ["about", "Sou João"],
    ["skills", "Laravel"],
    ["experience", "Oliveira Trust"],
    ["education", "Siscollab"],
    ["contact", "joaovitorsouzacoura@gmail.com"],
  ]) {
    await input.fill(command);
    await input.press("Enter");
    await expect(transcript).toContainText(detail);
  }
  await expect(transcript.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href", "https://github.com/jaum1234",
  );
  await input.fill("about");
  await input.press("Enter");
  await terminal.getByRole("button", { name: "EN" }).click();
  await expect(transcript).toContainText("I'm João");
  const englishInput = terminal.getByRole("textbox", { name: "Command" });
  await englishInput.fill("education");
  await englishInput.press("Enter");
  await expect(transcript).toContainText("Bachelor's degree in Information Systems");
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

test("MODE-11 clears the previous terminal output before showing the next result", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Terminal").getByRole("textbox", { name: "Comando" });
  const transcript = page.locator("#terminal-transcript");
  await input.fill("about");
  await input.press("Enter");
  await expect(transcript).toContainText("Sou João");
  await input.fill("skills");
  await input.press("Enter");
  await expect(transcript).toContainText("Laravel");
  await expect(transcript).not.toContainText("Sou João");
  await expect(transcript).not.toContainText("joão@portfolio:~$ about");
});

test("MODE-08 rejects unknown input locally without execution or requests", async ({ page }) => {
  await page.goto("/");
  let requests = 0;
  page.on("request", () => { requests += 1; });
  const input = page.getByLabel("Terminal").getByRole("textbox", { name: "Comando" });
  await input.fill("about; alert('unsafe')");
  await input.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText("Comando não reconhecido");
  expect(requests).toBe(0);
  await expect(page).toHaveURL(/\/$/);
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
