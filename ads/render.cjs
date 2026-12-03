// Renders every ad in ads.html to PNG in ./export
// Run:  node ads/render.cjs   (uses the pre-installed Playwright)
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(__dirname, "ads.html"));
  await page.evaluate(() => document.fonts.ready);
  const ids = await page.$$eval("section.ad", (els) => els.map((e) => e.id));
  for (const id of ids) {
    await page.locator("#" + id).screenshot({ path: path.join(__dirname, "export", `acd-${id}.png`) });
    console.log("ok", id);
  }
  await browser.close();
})();
