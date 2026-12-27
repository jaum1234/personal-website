async function openWeb(page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Modo web" }).click();
  await page.evaluate(() => {
    document.body.tabIndex = -1;
    document.body.focus();
    document.body.removeAttribute("tabindex");
    window.scrollTo(0, 0);
  });
}

module.exports = { openWeb };
