# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: conversions.spec.ts >> Conversões do formulário >> erro: NENHUMA conversão dispara
- Location: conversions.spec.ts:49:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#lead-msg')
Expected substring: "Não conseguimos enviar"
Received string:    "Não deu para enviar agora. Fale com uma pessoa no WhatsApp"
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('#lead-msg') with timeout 5000ms
  - waiting for locator('#lead-msg')
    13 × locator resolved to <p id="lead-msg" role="status" aria-live="polite" class="s-campo__erro">…</p>
       - unexpected value "Não deu para enviar agora. Fale com uma pessoa no WhatsApp"

```

```yaml
- status:
  - text: Não deu para enviar agora.
  - link "Fale com uma pessoa no WhatsApp":
    - /url: https://wa.me/5581992944339?text=Oi!%20Vim%20pelo%20site%20da%2024por7%20e%20quero%20entender%20como%20voc%C3%AAs%20podem%20ajudar%20a%20minha%20empresa.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const BASE = 'http://localhost:8080';
  4  | 
  5  | async function fillForm(page: any) {
  6  |   await page.locator('#contato').scrollIntoViewIfNeeded();
  7  |   await page.waitForTimeout(300);
  8  |   await page.fill('#lead-nome', 'TESTE QA');
  9  |   await page.fill('#lead-email', 'teste@qa.com');
  10 |   await page.fill('#lead-telefone', '81999999999');
  11 | }
  12 | 
  13 | test.describe('Conversões do formulário', () => {
  14 |   test('sucesso: fbq Lead e gtag conversion disparam após 2xx', async ({ page }) => {
  15 |     const fbCalls: string[] = [];
  16 |     const gaCalls: string[] = [];
  17 | 
  18 |     // Intercepta chamadas de conversão
  19 |     await page.route('**/facebook.com/tr**', route => {
  20 |       fbCalls.push(route.request().url());
  21 |       route.fulfill({ status: 200, body: '' });
  22 |     });
  23 |     await page.route('**/google-analytics.com/**', route => {
  24 |       gaCalls.push(route.request().url());
  25 |       route.fulfill({ status: 200, body: '' });
  26 |     });
  27 |     // Mock submitLead com sucesso
  28 |     await page.route('**/submitLead**', route =>
  29 |       route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"eventId":"test-ok"}' })
  30 |     );
  31 | 
  32 |     await page.goto(BASE, { waitUntil: 'networkidle' });
  33 |     // Limpa chamadas do PageView
  34 |     fbCalls.length = 0;
  35 |     gaCalls.length = 0;
  36 | 
  37 |     await fillForm(page);
  38 |     await page.click('button[type="submit"]');
  39 |     await page.waitForTimeout(1000);
  40 | 
  41 |     // Verifica que conversões foram enviadas
  42 |     await expect(page.locator('#lead-msg')).toContainText('Uma pessoa do time');
  43 |     // fbq enfileira mesmo sem lib carregada; verificamos que o stub foi chamado
  44 |     const fbqCalled = await page.evaluate(() => (window as any).fbq?.queue?.length > 0 || false);
  45 |     // O evento deve ter sido chamado (enfileirado no stub)
  46 |     expect(fbqCalled || fbCalls.length > 0).toBeTruthy();
  47 |   });
  48 | 
  49 |   test('erro: NENHUMA conversão dispara', async ({ page }) => {
  50 |     await page.route('**/submitLead**', route =>
  51 |       route.fulfill({ status: 500, body: 'error' })
  52 |     );
  53 | 
  54 |     await page.goto(BASE, { waitUntil: 'networkidle' });
  55 | 
  56 |     // Conta chamadas fbq antes
  57 |     const queueBefore = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
  58 | 
  59 |     await fillForm(page);
  60 |     await page.click('button[type="submit"]');
  61 |     await page.waitForTimeout(1000);
  62 | 
> 63 |     await expect(page.locator('#lead-msg')).toContainText('Não conseguimos enviar');
     |                                             ^ Error: expect(locator).toContainText(expected) failed
  64 | 
  65 |     // Verifica que nenhuma conversão nova foi enfileirada
  66 |     const queueAfter = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
  67 |     // A diferença deve ser 0 (nenhum Lead adicionado)
  68 |     // Nota: PageView já está na queue, então comparamos a diferença
  69 |     expect(queueAfter - queueBefore).toBe(0);
  70 |   });
  71 | 
  72 |   test('clique duplo: apenas 1 requisição e 1 conversão', async ({ page }) => {
  73 |     let reqCount = 0;
  74 |     await page.route('**/submitLead**', route => {
  75 |       reqCount++;
  76 |       return new Promise(r => setTimeout(r, 800)).then(() =>
  77 |         route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  78 |       );
  79 |     });
  80 | 
  81 |     await page.goto(BASE, { waitUntil: 'networkidle' });
  82 |     const queueBefore = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
  83 | 
  84 |     await fillForm(page);
  85 |     await page.click('button[type="submit"]');
  86 |     await page.click('button[type="submit"]'); // segundo clique
  87 |     await page.waitForTimeout(1500);
  88 | 
  89 |     expect(reqCount).toBe(1);
  90 |     // Apenas 1 conversão (Lead) adicionada
  91 |     const queueAfter = await page.evaluate(() => (window as any).fbq?.queue?.length || 0);
  92 |     expect(queueAfter - queueBefore).toBeLessThanOrEqual(1);
  93 |   });
  94 | });
  95 | 
```