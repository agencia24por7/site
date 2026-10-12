import { test, expect, Page } from "@playwright/test";

/* ---------- helpers ---------- */

function fotoRenderizada(viewportW: number, viewportH: number) {
  const cenaW = viewportW + 48, cenaH = viewportH + 48;
  const imgW = 2560, imgH = 1429, imgRatio = imgW / imgH;
  let escala: number, offX: number, offY: number;
  if (cenaW / cenaH > imgRatio) {
    escala = cenaW / imgW;
    offX = 0;
    offY = (cenaH - imgH * escala) * 0.5;
  } else {
    escala = cenaH / imgH;
    offX = (cenaW - imgW * escala) * 0.5;
    offY = 0;
  }
  const isMobile = viewportW <= 760;
  const isWide = viewportW >= 1440;
  if (isMobile) {
    if (cenaW / cenaH > imgRatio) {
      offY = (cenaH - imgH * escala) * 0.20;
    } else {
      offX = (cenaW - imgW * escala) * 0.68;
    }
  } else if (isWide) {
    if (cenaW / cenaH > imgRatio) {
      offY = (cenaH - imgH * escala) * 0.5;
    } else {
      offX = (cenaW - imgW * escala) * 0.55;
      offY = 0;
    }
  }
  return { escala, offX: offX - 24, offY: offY - 24 };
}

function zonaProtegidaViewport(viewportW: number, viewportH: number) {
  const foto = fotoRenderizada(viewportW, viewportH);
  const imgW = 2560, imgH = 1429;
  return {
    left:   foto.offX + 0.50 * imgW * foto.escala,
    top:    foto.offY + 0.15 * imgH * foto.escala,
    right:  foto.offX + 0.65 * imgW * foto.escala,
    bottom: foto.offY + 0.55 * imgH * foto.escala,
  };
}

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

const heroSelectors = [".par-wrap", ".pin-video", ".notif-wrap", ".notif"];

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
      await page.waitForSelector(".hero", { timeout: 5000 });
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
      // notif e dentro de notif-wrap, nao contar como sobreposicao
      const skipDesktop = new Set([".notif-wrap/.notif", ".notif/.notif-wrap"]);
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const key = `${rects[i].sel}/${rects[j].sel}`;
          const keyRev = `${rects[j].sel}/${rects[i].sel}`;
          if (skipDesktop.has(key) || skipDesktop.has(keyRev)) continue;
          if (intersects(rects[i].rect, rects[j].rect)) {
            errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
          }
        }
      }

      // 3. Zona protegida nao intersectada
      const zona = zonaProtegidaViewport(w, h);
      for (const { sel, rect } of rects) {
        if (intersects(rect, zona)) {
          errs.push(`${sel} intersecta zona protegida`);
        }
      }

      // 4. Pin-rotulo sem texto cortado
      const pinRotulo = page.locator(".pin-rotulo").first();
      if ((await pinRotulo.count()) > 0 && await pinRotulo.isVisible()) {
        const overflow = await pinRotulo.evaluate((el: HTMLElement) => el.scrollWidth - el.clientWidth);
        if (overflow > 2) {
          errs.push(`pin-rotulo texto cortado: overflow=${overflow}px`);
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
      await page.waitForSelector(".hero", { timeout: 5000 });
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
      // Em mobile (<=760px), notif-wrap e absolute e flutua sobre pin-video por design
      const isMobile = w <= 760;
      const skipPairs = new Set([".notif-wrap/.notif", ".notif/.notif-wrap"]);
      if (isMobile) {
        skipPairs.add(".pin-video/.notif-wrap");
        skipPairs.add(".notif-wrap/.pin-video");
        skipPairs.add(".pin-video/.notif");
        skipPairs.add(".notif/.pin-video");
      }
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const key = `${rects[i].sel}/${rects[j].sel}`;
          const keyRev = `${rects[j].sel}/${rects[i].sel}`;
          if (skipPairs.has(key) || skipPairs.has(keyRev)) continue;
          if (intersects(rects[i].rect, rects[j].rect)) {
            errs.push(`sobreposicao ${rects[i].sel} x ${rects[j].sel}`);
          }
        }
      }

      // 3. Zona protegida nao intersectada
      const zona = zonaProtegidaViewport(w, h);
      for (const { sel, rect } of rects) {
        if (intersects(rect, zona)) {
          errs.push(`${sel} intersecta zona protegida`);
        }
      }

      // 4. Pin-rotulo sem texto cortado
      const pinRotulo = page.locator(".pin-rotulo").first();
      if ((await pinRotulo.count()) > 0 && await pinRotulo.isVisible()) {
        const overflow = await pinRotulo.evaluate((el: HTMLElement) => el.scrollWidth - el.clientWidth);
        if (overflow > 2) {
          errs.push(`pin-rotulo texto cortado: overflow=${overflow}px`);
        }
      }

      // 5. Balao da notificacao nao toca zona protegida (already covered by check 3 for .notif)

      await ctx.close();
      expect(errs, `Falhas em ${w}x${h}: ${errs.join("; ")}`).toHaveLength(0);
    });
  }
});
