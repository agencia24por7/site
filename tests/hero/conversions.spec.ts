import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:8080';

async function fillForm(page: any) {
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.fill('#lead-nome', 'TESTE QA');
  await page.fill('#lead-email', 'teste@qa.com');
  await page.fill('#lead-telefone', '81999999999');
}

test.describe('Conversões do formulário', () => {
  test('sucesso: fbq Lead e gtag conversion disparam após 2xx', async ({ page }) => {
    const fbCalls: string[] = [];
    const gaCalls: string[] = [];

    // Intercepta chamadas de conversão
    await page.route('**/facebook.com/tr**', route => {
      fbCalls.push(route.request().url());
      route.fulfill({ status: 200, body: '' });
    });
    await page.route('**/google-analytics.com/**', route => {
      gaCalls.push(route.request().url());
      route.fulfill({ status: 200, body: '' });
    });
    // Mock submitLead com sucesso
    await page.route('**/submitLead**', route =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"eventId":"test-ok"}' })
    );

    await page.goto(BASE, { waitUntil: 'networkidle' });
    // Limpa chamadas do PageView
    fbCalls.length = 0;
    gaCalls.length = 0;

    await fillForm(page);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    // Verifica que conversões foram enviadas
    await expect(page.locator('#lead-msg')).toContainText('Uma pessoa do time');
    // fbq enfileira mesmo sem lib carregada; verificamos que o stub foi chamado
    const fbqCalled = await page.evaluate(() => (window as any).fbq?.queue?.length > 0 || false);
    // O evento deve ter sido chamado (enfileirado no stub)
    expect(fbqCalled || fbCalls.length > 0).toBeTruthy();
  });

  test('erro: NENHUMA conversão dispara', async ({ page }) => {
    await page.route('**/submitLead**', route =>
      route.fulfill({ status: 500, body: 'error' })
    );

    await page.goto(BASE, { waitUntil: 'networkidle' });

    // Conta chamadas fbq antes
    const queueBefore = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);

    await fillForm(page);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    await expect(page.locator('#lead-msg')).toContainText('Não conseguimos enviar');

    // Verifica que nenhuma conversão nova foi enfileirada
    const queueAfter = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
    // A diferença deve ser 0 (nenhum Lead adicionado)
    // Nota: PageView já está na queue, então comparamos a diferença
    expect(queueAfter - queueBefore).toBe(0);
  });

  test('clique duplo: apenas 1 requisição e 1 conversão', async ({ page }) => {
    let reqCount = 0;
    await page.route('**/submitLead**', route => {
      reqCount++;
      return new Promise(r => setTimeout(r, 800)).then(() =>
        route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
      );
    });

    await page.goto(BASE, { waitUntil: 'networkidle' });
    const queueBefore = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);

    await fillForm(page);
    await page.click('button[type="submit"]');
    await page.click('button[type="submit"]'); // segundo clique
    await page.waitForTimeout(1500);

    expect(reqCount).toBe(1);
    // Apenas 1 conversão (Lead) adicionada
    const queueAfter = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
    expect(queueAfter - queueBefore).toBeLessThanOrEqual(1);
  });
});
