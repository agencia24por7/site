# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: varredura.spec.ts >> varredura desktop >> 2520x900
- Location: varredura.spec.ts:33:9

# Error details

```
Error: Falhas em 2520x900: sobreposicao .s-hero__3d x .s-hero__card-validacao

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 1
Received array:  ["sobreposicao .s-hero__3d x .s-hero__card-validacao"]
```

# Test source

```ts
  1   | import { test, expect, Page } from "@playwright/test";
  2   | 
  3   | /* ---------- helpers ---------- */
  4   | 
  5   | interface Rect { left: number; top: number; right: number; bottom: number }
  6   | 
  7   | function intersects(a: Rect, b: Rect): boolean {
  8   |   return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  9   | }
  10  | 
  11  | async function getRect(page: Page, selector: string): Promise<Rect | null> {
  12  |   const el = page.locator(selector).first();
  13  |   if ((await el.count()) === 0) return null;
  14  |   const visible = await el.isVisible().catch(() => false);
  15  |   if (!visible) return null;
  16  |   const box = await el.boundingBox();
  17  |   if (!box || box.width === 0 || box.height === 0) return null;
  18  |   return { left: box.x, top: box.y, right: box.x + box.width, bottom: box.y + box.height };
  19  | }
  20  | 
  21  | const heroSelectors = [".s-hero__texto", ".s-hero__3d", ".s-hero__card-validacao"];
  22  | 
  23  | /* ---------- Desktop sweep: 1000-2560, step 20, height 900 ---------- */
  24  | 
  25  | const desktopWidths: number[] = [];
  26  | for (let w = 1000; w <= 2560; w += 20) desktopWidths.push(w);
  27  | 
  28  | const failures: string[] = [];
  29  | 
  30  | test.describe("varredura desktop", () => {
  31  |   for (const w of desktopWidths) {
  32  |     const h = 900;
  33  |     test(`${w}x${h}`, async ({ browser }) => {
  34  |       const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  35  |       const page = await ctx.newPage();
  36  |       await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
  37  |       await page.waitForSelector(".s-hero", { timeout: 5000 });
  38  |       await page.waitForTimeout(1200);
  39  | 
  40  |       const errs: string[] = [];
  41  | 
  42  |       // 1. Sem scroll horizontal
  43  |       const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
  44  |       const innerW = await page.evaluate(() => window.innerWidth);
  45  |       if (scrollW > innerW) {
  46  |         errs.push(`scroll horizontal: scrollWidth=${scrollW} > innerWidth=${innerW}`);
  47  |       }
  48  | 
  49  |       // 2. Sem sobreposicao entre blocos
  50  |       const rects: { sel: string; rect: Rect }[] = [];
  51  |       for (const sel of heroSelectors) {
  52  |         const r = await getRect(page, sel);
  53  |         if (r) rects.push({ sel, rect: r });
  54  |       }
  55  |       for (let i = 0; i < rects.length; i++) {
  56  |         for (let j = i + 1; j < rects.length; j++) {
  57  |           if (intersects(rects[i].rect, rects[j].rect)) {
  58  |             errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
  59  |           }
  60  |         }
  61  |       }
  62  | 
  63  |       await ctx.close();
> 64  |       expect(errs, `Falhas em ${w}x${h}: ${errs.join("; ")}`).toHaveLength(0);
      |                                                               ^ Error: Falhas em 2520x900: sobreposicao .s-hero__3d x .s-hero__card-validacao
  65  |     });
  66  |   }
  67  | });
  68  | 
  69  | /* ---------- Mobile sweep: 360-430, step 10, height 844 ---------- */
  70  | 
  71  | const mobileWidths: number[] = [];
  72  | for (let w = 360; w <= 430; w += 10) mobileWidths.push(w);
  73  | 
  74  | test.describe("varredura mobile", () => {
  75  |   for (const w of mobileWidths) {
  76  |     const h = 844;
  77  |     test(`${w}x${h}`, async ({ browser }) => {
  78  |       const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  79  |       const page = await ctx.newPage();
  80  |       await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
  81  |       await page.waitForSelector(".s-hero", { timeout: 5000 });
  82  |       await page.waitForTimeout(1200);
  83  | 
  84  |       const errs: string[] = [];
  85  | 
  86  |       // 1. Sem scroll horizontal
  87  |       const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
  88  |       const innerW = await page.evaluate(() => window.innerWidth);
  89  |       if (scrollW > innerW) {
  90  |         errs.push(`scroll horizontal: scrollWidth=${scrollW} > innerWidth=${innerW}`);
  91  |       }
  92  | 
  93  |       // 2. Sem sobreposicao entre blocos
  94  |       const rects: { sel: string; rect: Rect }[] = [];
  95  |       for (const sel of heroSelectors) {
  96  |         const r = await getRect(page, sel);
  97  |         if (r) rects.push({ sel, rect: r });
  98  |       }
  99  |       for (let i = 0; i < rects.length; i++) {
  100 |         for (let j = i + 1; j < rects.length; j++) {
  101 |           if (intersects(rects[i].rect, rects[j].rect)) {
  102 |             errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
  103 |           }
  104 |         }
  105 |       }
  106 | 
  107 |       await ctx.close();
  108 |       expect(errs, `Falhas em ${w}x${h}: ${errs.join("; ")}`).toHaveLength(0);
  109 |     });
  110 |   }
  111 | });
  112 | 
```