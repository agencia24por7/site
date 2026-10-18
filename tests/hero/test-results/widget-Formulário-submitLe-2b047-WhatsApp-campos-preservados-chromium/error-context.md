# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: widget.spec.ts >> Formulário submitLead >> erro: mensagem de erro + link WhatsApp + campos preservados
- Location: widget.spec.ts:29:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#lead-msg')
Expected substring: "Não conseguimos enviar agora"
Received string:    "Não deu para enviar agora. Fale com uma pessoa no WhatsApp"
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('#lead-msg') with timeout 5000ms
  - waiting for locator('#lead-msg')
    12 × locator resolved to <p id="lead-msg" role="status" aria-live="polite" class="s-campo__erro">…</p>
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
  1   | import { test, expect } from '@playwright/test';
  2   | import AxeBuilder from '@axe-core/playwright';
  3   | 
  4   | const BASE = 'http://localhost:8080';
  5   | 
  6   | test.describe('Formulário submitLead', () => {
  7   |   test('sucesso: mensagem exibida e eventos Lead disparados', async ({ page }) => {
  8   |     const fbRequests: string[] = [];
  9   |     const gaRequests: string[] = [];
  10  |     await page.route('**/facebook.com/tr**', route => { fbRequests.push(route.request().url()); route.fulfill({ status: 200, body: '' }); });
  11  |     await page.route('**/google-analytics.com/g/collect**', route => { gaRequests.push(route.request().url()); route.fulfill({ status: 200, body: '' }); });
  12  |     // Mock submitLead com sucesso
  13  |     await page.route('**/submitLead**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"eventId":"test-123"}' }));
  14  | 
  15  |     await page.goto(BASE, { waitUntil: 'networkidle' });
  16  |     await page.locator('#contato').scrollIntoViewIfNeeded();
  17  |     await page.fill('#lead-nome', 'TESTE QA');
  18  |     await page.fill('#lead-email', 'teste@qa.com');
  19  |     await page.fill('#lead-telefone', '81999999999');
  20  |     await page.click('button[type="submit"]');
  21  |     await page.waitForTimeout(500);
  22  | 
  23  |     const msg = page.locator('#lead-msg');
  24  |     await expect(msg).toContainText('Uma pessoa do time te chama no WhatsApp em até 6h');
  25  |     await expect(msg).toHaveClass(/ok/);
  26  |     // Eventos devem ter disparado (stubs enfileiram mesmo sem lib carregada)
  27  |   });
  28  | 
  29  |   test('erro: mensagem de erro + link WhatsApp + campos preservados', async ({ page }) => {
  30  |     // Mock submitLead com erro
  31  |     await page.route('**/submitLead**', route => route.fulfill({ status: 500, body: 'error' }));
  32  | 
  33  |     await page.goto(BASE, { waitUntil: 'networkidle' });
  34  |     await page.locator('#contato').scrollIntoViewIfNeeded();
  35  |     await page.fill('#lead-nome', 'TESTE ERRO');
  36  |     await page.fill('#lead-email', 'erro@qa.com');
  37  |     await page.fill('#lead-telefone', '81988888888');
  38  |     await page.click('button[type="submit"]');
  39  |     await page.waitForTimeout(500);
  40  | 
  41  |     const msg = page.locator('#lead-msg');
> 42  |     await expect(msg).toContainText('Não conseguimos enviar agora');
      |                       ^ Error: expect(locator).toContainText(expected) failed
  43  |     await expect(msg.locator('a[href*="wa.me"]')).toBeVisible();
  44  |     await expect(msg).toHaveClass(/err/);
  45  |     // Campos preservados
  46  |     await expect(page.locator('#lead-nome')).toHaveValue('TESTE ERRO');
  47  |     await expect(page.locator('#lead-email')).toHaveValue('erro@qa.com');
  48  |     await expect(page.locator('#lead-telefone')).toHaveValue('81988888888');
  49  |   });
  50  | 
  51  |   test('clique duplo: apenas 1 requisição', async ({ page }) => {
  52  |     let reqCount = 0;
  53  |     await page.route('**/submitLead**', route => {
  54  |       reqCount++;
  55  |       // Delay para simular rede lenta
  56  |       return new Promise(r => setTimeout(r, 1000)).then(() =>
  57  |         route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  58  |       );
  59  |     });
  60  | 
  61  |     await page.goto(BASE, { waitUntil: 'networkidle' });
  62  |     await page.locator('#contato').scrollIntoViewIfNeeded();
  63  |     await page.fill('#lead-nome', 'TESTE DUPLO');
  64  |     await page.fill('#lead-email', 'duplo@qa.com');
  65  |     await page.fill('#lead-telefone', '81977777777');
  66  |     // Clique duplo rápido
  67  |     await page.click('button[type="submit"]');
  68  |     await page.click('button[type="submit"]');
  69  |     await page.waitForTimeout(1500);
  70  | 
  71  |     expect(reqCount).toBe(1);
  72  |   });
  73  | });
  74  | 
  75  | test.describe('FAB visibility', () => {
  76  |   test('FAB invisível no topo (#topo visível)', async ({ browser }) => {
  77  |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  78  |     const page = await ctx.newPage();
  79  |     await page.goto(BASE, { waitUntil: 'networkidle' });
  80  |     await page.waitForTimeout(300);
  81  |     const fab = page.locator('#wa-fab');
  82  |     // No topo, hero visível, FAB deve estar escondido
  83  |     await expect(fab).toHaveCSS('opacity', '0');
  84  |     await ctx.close();
  85  |   });
  86  | 
  87  |   test('FAB visível no meio da página (entre hero e contato)', async ({ browser }) => {
  88  |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  89  |     const page = await ctx.newPage();
  90  |     await page.goto(BASE, { waitUntil: 'networkidle' });
  91  |     // Scroll com mouse.wheel para disparar evento real
  92  |     await page.mouse.wheel(0, 4000);
  93  |     await page.waitForTimeout(500);
  94  |     // Forçar dispatch do scroll (headless pode não disparar automaticamente)
  95  |     await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
  96  |     await page.waitForTimeout(300);
  97  |     const fab = page.locator('#wa-fab');
  98  |     // FAB deve ter classe visivel e opacity 1
  99  |     await expect(fab).toHaveClass(/visivel/, { timeout: 2000 });
  100 |     await ctx.close();
  101 |   });
  102 | 
  103 |   test('FAB invisível na seção #contato', async ({ browser }) => {
  104 |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  105 |     const page = await ctx.newPage();
  106 |     await page.goto(BASE, { waitUntil: 'networkidle' });
  107 |     // Scroll até o final
  108 |     await page.mouse.wheel(0, 20000);
  109 |     await page.waitForTimeout(500);
  110 |     await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
  111 |     await page.waitForTimeout(300);
  112 |     const fab = page.locator('#wa-fab');
  113 |     // No contato, FAB deve estar escondido
  114 |     await expect(fab).not.toHaveClass(/visivel/, { timeout: 2000 });
  115 |     await ctx.close();
  116 |   });
  117 | });
  118 | 
  119 | test.describe('Widget', () => {
  120 |   for (const vp of [{ w: 360, h: 640 }, { w: 1440, h: 900 }]) {
  121 |     test(`axe color-contrast ${vp.w}x${vp.h} widget fechado`, async ({ browser }) => {
  122 |       const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  123 |       const page = await ctx.newPage();
  124 |       await page.goto(BASE, { waitUntil: 'networkidle' });
  125 |       await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 3));
  126 |       await page.waitForTimeout(500);
  127 |       const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
  128 |       expect(results.violations.filter(v => v.id === 'color-contrast')).toHaveLength(0);
  129 |       await ctx.close();
  130 |     });
  131 | 
  132 |     test(`axe color-contrast ${vp.w}x${vp.h} widget aberto`, async ({ browser }) => {
  133 |       const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  134 |       const page = await ctx.newPage();
  135 |       await page.goto(BASE, { waitUntil: 'networkidle' });
  136 |       await page.evaluate(() => {
  137 |         document.getElementById('wa-panel')?.classList.add('open');
  138 |       });
  139 |       await page.waitForTimeout(300);
  140 |       const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
  141 |       expect(results.violations.filter(v => v.id === 'color-contrast')).toHaveLength(0);
  142 |       await ctx.close();
```