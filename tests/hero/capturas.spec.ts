import { test, Page } from "@playwright/test";
import * as path from "path";

const outDir = path.resolve(__dirname, "../../docs/qa/fase2/hero-capturas");

const viewports: [number, number, string][] = [
  [360, 640, "360x640"],
  [375, 667, "375x667"],
  [390, 844, "390x844"],
  [414, 896, "414x896"],
  [430, 932, "430x932"],
  [1440, 900, "1440x900"],
  [1680, 900, "1680x900"],
  [1920, 900, "1920x900"],
];

for (const [w, h, label] of viewports) {
  test(`captura ${label}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
    await page.waitForSelector(".s-hero", { timeout: 5000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, `hero-${label}.png`), fullPage: false });
    await ctx.close();
  });
}
