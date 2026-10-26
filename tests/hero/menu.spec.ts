import { test, expect } from "@playwright/test";

const BASE = "http://localhost:8080";
const WIDTHS = [360, 390, 820];

for (const w of WIDTHS) {
  test.describe(`menu celular ${w}px`, () => {
    test.use({ viewport: { width: w, height: 844 } });

    test("abre e cobre a viewport", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      const menu = page.locator("#menu-cel");
      await expect(menu).toBeVisible();
      const box = await menu.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(w - 1);
      expect(box!.height).toBeGreaterThanOrEqual(844 - 1);
    });

    test("1º item fora da barra", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      const barraBox = await page.locator(".nav__barra").boundingBox();
      const primeiroLink = page.locator("#menu-cel a").first();
      const linkBox = await primeiroLink.boundingBox();
      expect(linkBox!.y).toBeGreaterThanOrEqual(barraBox!.y + barraBox!.height + 8);
    });

    test("accordion Soluções abre e fecha", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      const btn = page.locator(".nav__menu-accordion");
      await expect(btn).toHaveAttribute("aria-expanded", "false");
      await expect(page.locator("#menu-solucoes")).toBeHidden();
      await btn.click();
      await expect(btn).toHaveAttribute("aria-expanded", "true");
      await expect(page.locator("#menu-solucoes")).toBeVisible();
      const subs = page.locator("#menu-solucoes a");
      await expect(subs).toHaveCount(4);
      await btn.click();
      await expect(btn).toHaveAttribute("aria-expanded", "false");
      await expect(page.locator("#menu-solucoes")).toBeHidden();
    });

    test("Esc fecha o menu", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      await expect(page.locator("#menu-cel")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator("#menu-cel")).toBeHidden();
      await expect(page.locator("#menu-bt")).toHaveAttribute("aria-expanded", "false");
    });

    test("fechar por link + seção visível", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      await page.click('#menu-cel a[href="#contato"]');
      await expect(page.locator("#menu-cel")).toBeHidden();
      await page.waitForTimeout(500);
      const titulo = page.locator("#contato h2");
      await expect(titulo).toBeInViewport();
    });

    test("rolagem travada com menu aberto", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      const overflow = await page.evaluate(() => document.body.style.overflow);
      expect(overflow).toBe("hidden");
      await page.keyboard.press("Escape");
      const overflowAfter = await page.evaluate(() => document.body.style.overflow);
      expect(overflowAfter).toBe("");
    });

    test("foco devolvido ao botão", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      await page.keyboard.press("Escape");
      const focused = await page.evaluate(() => document.activeElement?.id);
      expect(focused).toBe("menu-bt");
    });

    test("troca de tema persiste", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.click("#menu-bt");
      const btnNoite = page.locator('.nav__menu-tema-btn[data-tema-valor="noite"]');
      await btnNoite.click();
      const tema = await page.evaluate(() => document.documentElement.dataset.tema);
      expect(tema).toBe("noite");
      const saved = await page.evaluate(() => { try { return localStorage.getItem("tema-247"); } catch { return null; } });
      expect(saved).toBe("noite");
    });

    test("≡ vira X e volta", async ({ page }) => {
      await page.goto(BASE, { waitUntil: "networkidle" });
      const bt = page.locator("#menu-bt");
      await expect(bt).toHaveText("☰");
      await bt.click();
      await expect(bt).toHaveText("✕");
      await page.keyboard.press("Escape");
      await expect(bt).toHaveText("☰");
    });
  });
}

for (const w of WIDTHS) {
  test(`rodapé do menu ≥ 16px da borda inferior em ${w}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: "networkidle" });
    await page.click("#menu-bt");
    const rodape = page.locator(".nav__menu-rodape");
    const box = await rodape.boundingBox();
    const gap = 844 - (box!.y + box!.height);
    expect(gap).toBeGreaterThanOrEqual(16);
    await ctx.close();
  });
}

for (const w of WIDTHS) {
  test(`botões de tema ≥ 48px em ${w}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: "networkidle" });
    await page.click("#menu-bt");
    const btns = page.locator(".nav__menu-tema-btn");
    const count = await btns.count();
    for (let i = 0; i < count; i++) {
      const box = await btns.nth(i).boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(48);
    }
    await ctx.close();
  });
}

test.describe("menu em 820px: tema único", () => {
  test.use({ viewport: { width: 820, height: 1180 } });

  test("um único controle de tema visível, dentro do menu", async ({ page }) => {
    await page.goto(BASE, { waitUntil: "networkidle" });
    /* botão de tema da barra escondido em 820 */
    await expect(page.locator("#tema")).toBeHidden();
    /* abrir menu */
    await page.click("#menu-bt");
    const temaBtns = page.locator(".nav__menu-tema-btn");
    await expect(temaBtns.first()).toBeVisible();
    await expect(temaBtns).toHaveCount(2);
  });
});

for (const w of [1024, 1176, 1280, 1440]) {
  test(`desktop ${w}px: sem menu, sem ≡`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: "networkidle" });
    await expect(page.locator("#menu-bt")).toBeHidden();
    await expect(page.locator("#menu-cel")).toBeHidden();
    await expect(page.locator("#tema")).toBeVisible();
    await ctx.close();
  });
}
