import { test, expect } from "@playwright/test";

/**
 * La zone protégée était liée à la photo de fond (cena-dia.webp), remplacée
 * par l'atmosphère dans le hero v2. Ce fichier vérifie désormais que les
 * 3 blocs principaux du hero sont visibles et dans la viewport.
 */

const viewports: [number, number][] = [
  [360, 640], [375, 667], [390, 844], [414, 896], [430, 932],
  [1092, 900], [1288, 900], [1440, 900], [1680, 900], [1920, 900], [2560, 1080],
];

const heroBlocs = [".s-hero__texto", ".s-hero__3d", ".s-hero__card-validacao"];

for (const [w, h] of viewports) {
  test(`blocos do hero visíveis em ${w}x${h}`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: w, height: h },
    });
    const page = await context.newPage();
    await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
    await page.waitForSelector(".s-hero", { timeout: 5000 });
    await page.waitForTimeout(1500);

    for (const sel of heroBlocs) {
      const el = page.locator(sel).first();
      await expect(el, `${sel} devrait être visible en ${w}x${h}`).toBeVisible();

      const box = await el.boundingBox();
      expect(box, `${sel} devrait avoir un boundingBox en ${w}x${h}`).toBeTruthy();
      // Vérifie que l'élément est au moins partiellement dans la viewport
      expect(box!.x + box!.width).toBeGreaterThan(0);
      expect(box!.y + box!.height).toBeGreaterThan(0);
      expect(box!.x).toBeLessThan(w);
      expect(box!.y).toBeLessThan(h);
    }

    await context.close();
  });
}
