import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:8080';

async function fillForm(page: any) {
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.fill('#lead-nome', 'TESTE QA');
  await page.fill('#lead-telefone', '81999999999');
  await page.fill('#lead-email', 'teste@qa.com');
}

test.describe('Conversões do formulário v4.3', () => {
  test('sucesso: mensagem em verde (s-campo__sucesso)', async ({ page }) => {
    await page.route('**/submitLead**', route =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"eventId":"test-ok"}' })
    );
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await fillForm(page);
    await page.click('#lead-form button[type="submit"]');
    await page.waitForTimeout(1000);
    const msg = page.locator('#lead-msg');
    await expect(msg).toContainText('Uma pessoa do time responde');
    await expect(msg).toHaveClass(/s-campo__sucesso/);
  });

  test('erro: mensagem + link WhatsApp + campos preservados', async ({ page }) => {
    await page.route('**/submitLead**', route =>
      route.fulfill({ status: 500, body: 'error' })
    );
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await fillForm(page);
    await page.click('#lead-form button[type="submit"]');
    await page.waitForTimeout(1000);
    const msg = page.locator('#lead-msg');
    await expect(msg).toContainText('Não deu para enviar');
    await expect(msg.locator('a[href*="wa.me"]')).toBeVisible();
    await expect(msg).toHaveClass(/s-campo__erro/);
    await expect(page.locator('#lead-nome')).toHaveValue('TESTE QA');
  });

  test('clique duplo: apenas 1 requisição', async ({ page }) => {
    let reqCount = 0;
    await page.route('**/submitLead**', route => {
      reqCount++;
      return new Promise(r => setTimeout(r, 800)).then(() =>
        route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
      );
    });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await fillForm(page);
    await page.click('#lead-form button[type="submit"]');
    await page.click('#lead-form button[type="submit"]');
    await page.waitForTimeout(1500);
    expect(reqCount).toBe(1);
  });
});
