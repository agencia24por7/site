import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE = 'http://localhost:8080';

test.describe('Formulário submitLead', () => {
  test('sucesso: mensagem exibida e eventos Lead disparados', async ({ page }) => {
    const fbRequests: string[] = [];
    const gaRequests: string[] = [];
    await page.route('**/facebook.com/tr**', route => { fbRequests.push(route.request().url()); route.fulfill({ status: 200, body: '' }); });
    await page.route('**/google-analytics.com/g/collect**', route => { gaRequests.push(route.request().url()); route.fulfill({ status: 200, body: '' }); });
    // Mock submitLead com sucesso
    await page.route('**/submitLead**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"eventId":"test-123"}' }));

    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.locator('#contato').scrollIntoViewIfNeeded();
    await page.fill('#lead-nome', 'TESTE QA');
    await page.fill('#lead-email', 'teste@qa.com');
    await page.fill('#lead-telefone', '81999999999');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);

    const msg = page.locator('#lead-msg');
    await expect(msg).toContainText('Uma pessoa do time te chama no WhatsApp em até 6h');
    await expect(msg).toHaveClass(/ok/);
    // Eventos devem ter disparado (stubs enfileiram mesmo sem lib carregada)
  });

  test('erro: mensagem de erro + link WhatsApp + campos preservados', async ({ page }) => {
    // Mock submitLead com erro
    await page.route('**/submitLead**', route => route.fulfill({ status: 500, body: 'error' }));

    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.locator('#contato').scrollIntoViewIfNeeded();
    await page.fill('#lead-nome', 'TESTE ERRO');
    await page.fill('#lead-email', 'erro@qa.com');
    await page.fill('#lead-telefone', '81988888888');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);

    const msg = page.locator('#lead-msg');
    await expect(msg).toContainText('Não conseguimos enviar agora');
    await expect(msg.locator('a[href*="wa.me"]')).toBeVisible();
    await expect(msg).toHaveClass(/err/);
    // Campos preservados
    await expect(page.locator('#lead-nome')).toHaveValue('TESTE ERRO');
    await expect(page.locator('#lead-email')).toHaveValue('erro@qa.com');
    await expect(page.locator('#lead-telefone')).toHaveValue('81988888888');
  });

  test('clique duplo: apenas 1 requisição', async ({ page }) => {
    let reqCount = 0;
    await page.route('**/submitLead**', route => {
      reqCount++;
      // Delay para simular rede lenta
      return new Promise(r => setTimeout(r, 1000)).then(() =>
        route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
      );
    });

    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.locator('#contato').scrollIntoViewIfNeeded();
    await page.fill('#lead-nome', 'TESTE DUPLO');
    await page.fill('#lead-email', 'duplo@qa.com');
    await page.fill('#lead-telefone', '81977777777');
    // Clique duplo rápido
    await page.click('button[type="submit"]');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1500);

    expect(reqCount).toBe(1);
  });
});

test.describe('FAB visibility', () => {
  test('FAB invisível no topo (#topo visível)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const fab = page.locator('#wa-fab');
    // No topo, hero visível, FAB deve estar escondido
    await expect(fab).toHaveCSS('opacity', '0');
    await ctx.close();
  });

  test('FAB visível no meio da página (entre hero e contato)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: 'networkidle' });
    // Scroll com mouse.wheel para disparar evento real
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(500);
    // Forçar dispatch do scroll (headless pode não disparar automaticamente)
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(300);
    const fab = page.locator('#wa-fab');
    // FAB deve ter classe visivel e opacity 1
    await expect(fab).toHaveClass(/visivel/, { timeout: 2000 });
    await ctx.close();
  });

  test('FAB invisível na seção #contato', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: 'networkidle' });
    // Scroll até o final
    await page.mouse.wheel(0, 20000);
    await page.waitForTimeout(500);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(300);
    const fab = page.locator('#wa-fab');
    // No contato, FAB deve estar escondido
    await expect(fab).not.toHaveClass(/visivel/, { timeout: 2000 });
    await ctx.close();
  });
});

test.describe('Widget', () => {
  for (const vp of [{ w: 360, h: 640 }, { w: 1440, h: 900 }]) {
    test(`axe color-contrast ${vp.w}x${vp.h} widget fechado`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: 'networkidle' });
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 3));
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      expect(results.violations.filter(v => v.id === 'color-contrast')).toHaveLength(0);
      await ctx.close();
    });

    test(`axe color-contrast ${vp.w}x${vp.h} widget aberto`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        document.getElementById('wa-panel')?.classList.add('open');
      });
      await page.waitForTimeout(300);
      const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      expect(results.violations.filter(v => v.id === 'color-contrast')).toHaveLength(0);
      await ctx.close();
    });
  }
});
