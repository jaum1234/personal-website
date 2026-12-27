const { test, expect } = require("@playwright/test");

test("serves the site assets from the application directory", async ({ request }) => {
  for (const [url, contentType] of [
    ["/", "text/html"],
    ["/styles.css", "text/css"],
    ["/script.js", "text/javascript"],
  ]) {
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(contentType);
  }
  expect((await request.get("/package.json")).status()).toBe(404);
});
