const { test, expect } = require("@playwright/test");
const { openWeb } = require("../test-support/web");

test("SITE-12 displays the available local commands when help is submitted", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("help");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText(
    "Comandos disponíveis: help, about, skills, experience, education, contact",
  );
});

test("terminal completes commands and shows ambiguous matches without trapping Tab", async ({ page }) => {
  await page.goto("/");
  const input = page.locator("#terminal-input");
  const completions = page.locator("#terminal-completions");
  await input.focus();
  await input.press("Tab");
  await expect(completions).toHaveText("help  about  skills  experience  education  contact  clear");
  await expect(input).toBeFocused();
  await input.fill("  He");
  await input.press("Tab");
  await expect(input).toHaveValue("help");
  await expect(completions).toBeEmpty();
  await expect(input).toBeFocused();
  await input.press("Enter");
  await expect(page.locator("#terminal-transcript")).toContainText("Comandos disponíveis");

  await input.fill("e");
  await input.press("Tab");
  await expect(input).toHaveValue("e");
  await expect(completions).toHaveText("experience  education");
  await expect(input).toBeFocused();
  await input.press("Tab");
  await expect(page.locator("#terminal-form button")).toBeFocused();
  await input.fill("unknown");
  await input.press("Tab");
  await expect(input).toHaveValue("unknown");
  await expect(page.locator("#terminal-form button")).toBeFocused();

  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.locator("#terminal-completion-hint")).toContainText("Press Tab");
});

test("clear empties terminal output and remains cleared after changing language", async ({ page }) => {
  await page.goto("/");
  const input = page.locator("#terminal-input");
  const transcript = page.locator("#terminal-transcript");
  await input.fill("help");
  await input.press("Enter");
  await expect(transcript).toContainText("clear");
  await input.fill("cl");
  await input.press("Tab");
  await expect(input).toHaveValue("clear");
  await input.press("Enter");
  await expect(transcript).toBeEmpty();
  await expect(input).toBeEmpty();
  await page.getByRole("button", { name: "EN" }).click();
  await expect(transcript).toBeEmpty();
  await input.fill("about");
  await input.press("Enter");
  await expect(transcript).toContainText("About");
});

test("SITE-13 displays each corresponding section for supported terminal commands", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  const commandInput = page.getByRole("textbox", { name: "Comando" });
  for (const [command, section] of [
    ["about", "sobre"],
    ["skills", "habilidades"],
    ["experience", "experiencia"],
    ["education", "formacao"],
    ["contact", "contato"],
  ]) {
    await commandInput.fill(command);
    await page.getByRole("button", { name: "Executar" }).click();
    const title = await page.locator(`#${section} h2`).textContent();
    await expect(page.locator("#terminal-transcript")).toContainText(title);
  }
});

test("SITE-14 reports an unknown command and suggests help", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("not-a-command");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText(
    "Comando não reconhecido. Digite help para ver os comandos disponíveis.",
  );
});

test("SITE-15 handles command text locally without a server request or command execution", async ({
  page,
}) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  let requestsAfterLoad = 0;
  page.on("request", () => {
    requestsAfterLoad += 1;
  });
  await page.getByRole("textbox", { name: "Comando" }).fill("about; alert('not local')");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.locator("#terminal-transcript")).toContainText("Comando não reconhecido");
  expect(requestsAfterLoad).toBe(0);
  await expect(page).toHaveURL(/\/$/);
});

test("SITE-16 leaves the current section unchanged for an empty command", async ({ page }) => {
  await openWeb(page);
  await page.getByRole("button", { name: "Modo terminal" }).click();
  await page.getByRole("textbox", { name: "Comando" }).fill("experience");
  await page.getByRole("button", { name: "Executar" }).click();
  const transcript = page.locator("#terminal-transcript");
  await expect(transcript).toContainText("Oliveira Trust");
  const output = await transcript.textContent();
  await page.getByRole("textbox", { name: "Comando" }).fill("   ");
  await page.keyboard.press("Enter");
  await expect(transcript).toHaveText(output);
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
