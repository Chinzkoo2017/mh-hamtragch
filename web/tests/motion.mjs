import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const baseURL = process.env.BASE_URL || "http://127.0.0.1:4322";
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: 844 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(7500);
    await page.goto(width === 390 ? "/de/" : "/");
    await page.waitForSelector(".scene button");
    assert(
      await page.evaluate(() =>
        [...document.querySelectorAll("video")].every(
          (v) => v.paused && !v.src,
        ),
      ),
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    for (const scene of ["couple", "kitchen", "evening"]) {
      const selector = "." + scene;
      const control = page.locator(selector + " button");
      await control.scrollIntoViewIfNeeded();
      await page.waitForFunction((sel) => {
        const v = document.querySelector(sel + " video");
        return v.muted && !v.paused && v.currentTime > 0.15;
      }, selector);
      await control.click();
      assert(await page.locator(selector + " video").evaluate((v) => v.paused));
      await control.press("Enter");
      await page.waitForSelector(selector + ".playing");
    }
    assert(await page.locator(".couple video").evaluate((v) => v.paused));
    await page.close();
    console.log("Motion OK", width);
  }
} finally {
  await browser.close();
}
