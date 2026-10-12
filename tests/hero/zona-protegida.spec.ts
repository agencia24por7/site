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
    // background-position: 55% center
    if (cenaW / cenaH > imgRatio) {
      // image fills horizontally, offX = 0, offY centered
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

function intersects(a: Rect, b: Rect, tolerancia = 0): boolean {
  return !(
    a.right  <= b.left + tolerancia ||
    a.left   >= b.right - tolerancia ||
    a.bottom <= b.top + tolerancia ||
    a.top    >= b.bottom - tolerancia
  );
}

async function getRect(page: Page, selector: string): Promise<Rect | null> {
  const el = page.locator(selector).first();
  if ((await el.count()) === 0) return null;
  const visible = await el.isVisible().catch(() => false);
  if (!visible) return null;
  const box = await el.boundingBox();
  if (!box) return null;
  return {
    left: box.x,
    top: box.y,
    right: box.x + box.width,
    bottom: box.y + box.height,
  };
}

/* ---------- viewports ---------- */

const viewports: [number, number][] = [
  [360, 640], [375, 667], [390, 844], [414, 896], [430, 932],
  [1092, 900], [1288, 900], [1440, 900], [1680, 900], [1920, 900], [2560, 1080],
];

const heroSelectors = [".par-wrap", ".pin-video", ".notif-wrap", ".notif"];

for (const [w, h] of viewports) {
  test(`zona protegida livre em ${w}x${h}`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: w, height: h },
    });
    const page = await context.newPage();
    await page.goto("http://localhost:8080", { waitUntil: "networkidle" });
    // Espera hero carregar
    await page.waitForSelector(".hero", { timeout: 5000 });
    // Espera um pouco para animacoes iniciais
    await page.waitForTimeout(1500);

    const zona = zonaProtegidaViewport(w, h);

    for (const sel of heroSelectors) {
      const rect = await getRect(page, sel);
      if (!rect) continue; // elemento nao visivel, ok
      const overlap = intersects(rect, zona, 0);
      expect(overlap, `${sel} intersecta zona protegida em ${w}x${h}.\nZona: L=${zona.left.toFixed(0)} T=${zona.top.toFixed(0)} R=${zona.right.toFixed(0)} B=${zona.bottom.toFixed(0)}\nElem: L=${rect.left.toFixed(0)} T=${rect.top.toFixed(0)} R=${rect.right.toFixed(0)} B=${rect.bottom.toFixed(0)}`).toBe(false);
    }

    await context.close();
  });
}
