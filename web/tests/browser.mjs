import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:4322";
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
await mkdir("screenshots", { recursive: true });
try {
  for (const width of [390, 1440])
    for (const lang of ["mn", "de"]) {
      const page = await browser.newPage({
        baseURL,
        viewport: { width, height: width === 390 ? 844 : 960 },
      });
      page.setDefaultTimeout(5000);
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      const home = lang === "mn" ? "/" : "/de/";
      const other = lang === "mn" ? "de" : "mn";
      const check = async (path) => {
        await page.waitForURL(baseURL + path);
        assert.equal(await page.locator("html").getAttribute("lang"), lang);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          path,
        );
      };
      const swap = async () => {
        const before = page.url();
        await page.click(".langs [lang=" + other + "]");
        await page.waitForURL(
          before.replace("/" + lang + "/", "/" + other + "/"),
        );
        await page.click(".langs [lang=" + lang + "]");
        await page.waitForURL(before);
      };
      await page.goto(home);
      await page.click(".langs [lang=" + other + "]");
      await page.waitForURL(baseURL + (other === "mn" ? "/" : "/de/"));
      await page.click(".langs [lang=" + lang + "]");
      await check(home);
      await page.screenshot({
        path: "screenshots/" + lang + "-" + width + ".png",
        fullPage: true,
      });
      const open = async (key) => {
        if (width === 390) {
          await page.click(".toggle");
          await page.keyboard.press("Escape");
          assert(!(await page.locator('nav a[href$="/about/"]').isVisible()));
          await page.click(".toggle");
        }
        await page.click('nav a[href="/' + lang + "/" + key + '/"]');
        await check("/" + lang + "/" + key + "/");
      };
      for (const key of ["recipes", "articles", "products"]) {
        await open(key);
        const paths = await page
          .locator(".card")
          .evaluateAll((as) => as.map((a) => a.pathname));
        for (const path of paths) {
          await page.click('a.card[href="' + path + '"]');
          await check(path);
          await page.reload();
          await check(path);
          if (process.env.EXTRA_SHOTS && path === paths[0])
            await page.screenshot({
              path: ["screenshots/view", lang, width, key].join("-") + ".png",
            });
          await swap();
          await page.click("article .back");
          await check("/" + lang + "/" + key + "/");
        }
      }

      await open("reels");
      assert.equal(await page.locator(".tile:visible").count(), 9);
      await page.click('[data-person="grandma"]');
      assert.equal(await page.locator(".tile:visible").count(), 2);
      await swap();
      assert.equal(await page.locator(".tile:visible").count(), 2);
      await page.click('[data-person="all"]');

      await open("about");
      await open("search");
      const q = page.locator("#q");
      await q.fill(lang === "mn" ? "ӨГлӨӨ" : "pORrIDge");
      assert.equal(await page.locator(".card:visible").count(), 1);
      await swap();
      await page.reload();
      assert.equal(await page.locator(".card:visible").count(), 1);
      await q.fill("AsHiTaBa");
      assert.equal(await page.locator(".card:visible").count(), 2);
      await q.fill(lang === "mn" ? "МӨСТЭЙ" : "glatten");
      assert.equal(
        await page.locator(".tile:visible").count(),
        lang === "mn" ? 2 : 1,
      );
      await q.fill(lang === "mn" ? "төмс" : "kartoffeln");
      assert.equal(await page.locator(".card:visible").count(), 1);
      await q.fill(lang === "mn" ? "ЯВГАН АЯЛАЛ" : "Familienwanderung");
      assert.equal(await page.locator(".card:visible").count(), 1);
      await q.fill("xyz000");
      assert.equal(await page.locator(".tile:visible").count(), 0);
      assert.equal(await page.locator(".card:visible").count(), 0);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      assert.equal(await q.inputValue(), "");
      assert.equal(await page.locator(".card:visible").count(), 14);
      await page.close();
      console.log(lang, width, "OK");
    }
  const plain = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await plain.goto("/mn/recipes/oats/");
  await plain.click(".langs [lang=de]");
  await plain.waitForURL(baseURL + "/de/recipes/oats/");
  await plain.click(".langs [lang=mn]");
  await plain.waitForURL(baseURL + "/mn/recipes/oats/");
  await plain.close();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
