import { test, expect, Page } from "@playwright/test";

/* ---------- helpers ---------- */

interface Rect { left: number; top: number; right: number; bottom: number }

function intersects(a: Rect, b: Rect): boolean {
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

async function getRect(page: Page, selector: string): Promise<Rect | null> {
  const el = page.locator(selector).first();
  if ((await el.count()) === 0) return null;
  const visible = await el.isVisible().catch(() => false);
  if (!visible) return null;
  const box = await el.boundingBox();
  if (!box || box.width === 0 || box.height === 0) return null;
  return { left: box.x, top: box.y, right: box.x + box.width, bottom: box.y + box.height };
}

const heroSelectors = [".s-hero__texto", ".s-hero__3d", ".s-hero__card-validacao"];

/* ---------- Desktop sweep: 1000-2560, step 20, height 900 ---------- */

const desktopWidths: number[] = [];
for (let w = 1000; w <= 2560; w += 20) desktopWidths.push(w);

const failures: string[] = [];

test.describe("varredura desktop", () => {
  for (const w of desktopWidths) {
    const h = 900;
    test(`${w}x${h}`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } });
      const page = await ctx.newPage();
      await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
      await page.waitForSelector(".s-hero", { timeout: 5000 });
      await page.waitForTimeout(1200);

      const errs: string[] = [];

      // 1. Sem scroll horizontal
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
      const innerW = await page.evaluate(() => window.innerWidth);
      if (scrollW > innerW) {
        errs.push(`scroll horizontal: scrollWidth=${scrollW} > innerWidth=${innerW}`);
      }

      // 2. Sem sobreposicao entre blocos
      const rects: { sel: string; rect: Rect }[] = [];
      for (const sel of heroSelectors) {
        const r = await getRect(page, sel);
        if (r) rects.push({ sel, rect: r });
      }
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          if (intersects(rects[i].rect, rects[j].rect)) {
            errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
          }
        }
      }

      await ctx.close();
      expect(errs, `Falhas em ${w}x${h}: ${errs.join("; ")}`).toHaveLength(0);
    });
  }
});

/* ---------- Mobile sweep: 360-430, step 10, height 844 ---------- */

const mobileWidths: number[] = [];
for (let w = 360; w <= 430; w += 10) mobileWidths.push(w);

test.describe("varredura mobile", () => {
  for (const w of mobileWidths) {
    const h = 844;
    test(`${w}x${h}`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } });
      const page = await ctx.newPage();
      await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
      await page.waitForSelector(".s-hero", { timeout: 5000 });
      await page.waitForTimeout(1200);

      const errs: string[] = [];

      // 1. Sem scroll horizontal
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
      const innerW = await page.evaluate(() => window.innerWidth);
      if (scrollW > innerW) {
        errs.push(`scroll horizontal: scrollWidth=${scrollW} > innerWidth=${innerW}`);
      }

      // 2. Sem sobreposicao entre blocos
      const rects: { sel: string; rect: Rect }[] = [];
      for (const sel of heroSelectors) {
        const r = await getRect(page, sel);
        if (r) rects.push({ sel, rect: r });
      }
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          if (intersects(rects[i].rect, rects[j].rect)) {
            errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
          }
        }
      }

      await ctx.close();
      expect(errs, `Falhas em ${w}x${h}: ${errs.join("; ")}`).toHaveLength(0);
    });
  }
});
