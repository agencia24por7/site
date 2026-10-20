import { test, expect } from "@playwright/test";

const BASE = "http://localhost:8080";

const desktopWidths = Array.from({ length: 79 }, (_, i) => 1000 + i * 20);
const mobileWidths = [360, 370, 380, 390, 400, 410, 420, 430];

test.describe("varredura desktop v4.3", () => {
  for (const w of desktopWidths) {
    test(`${w}x900`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForTimeout(400);
      const r = await page.evaluate(() => {
        const scrollH = document.documentElement.scrollWidth > window.innerWidth;
        return { scrollH };
      });
      expect(r.scrollH).toBe(false);
      await ctx.close();
    });
  }
});

test.describe("varredura mobile v4.3", () => {
  for (const w of mobileWidths) {
    test(`${w}x844`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: 844 } });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForTimeout(400);
      const r = await page.evaluate(() => {
        const scrollH = document.documentElement.scrollWidth > window.innerWidth;
        return { scrollH };
      });
      expect(r.scrollH).toBe(false);
      await ctx.close();
    });
  }
});
