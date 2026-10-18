# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: widget.spec.ts >> Widget >> axe color-contrast 1440x900 widget aberto
- Location: widget.spec.ts:132:9

# Error details

```
Error: expect(received).toHaveLength(expected)

Expected length: 0
Received length: 1
Received array:  [{"description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds", "help": "Elements must meet minimum color contrast ratio thresholds", "helpUrl": "https://dequeuniversity.com/rules/axe/4.13/color-contrast?application=playwright", "id": "color-contrast", "impact": "serious", "nodes": [{"all": [], "any": [{"data": {"bgColor": "#0a3d2e", "contrastRatio": 2.31, "expectedContrastRatio": "4.5:1", "fgColor": "#646b86", "fontSize": "8.3pt (11px)", "fontWeight": "normal", "messageKey": null}, "id": "color-contrast", "impact": "serious", "message": "Element has insufficient color contrast of 2.31 (foreground color: #646b86, background color: #0a3d2e, font size: 8.3pt (11px), font weight: normal). Expected contrast ratio of 4.5:1", "relatedNodes": [{"html": "<div class=\"wa-head\">", "target": [".wa-head"]}]}], "failureSummary": "Fix any of the following:
  Element has insufficient color contrast of 2.31 (foreground color: #646b86, background color: #0a3d2e, font size: 8.3pt (11px), font weight: normal). Expected contrast ratio of 4.5:1", "html": "<span class=\"wa-resposta\">Uma pessoa do time te responde em até 6h</span>", "impact": "serious", "none": [], "target": [".wa-resposta"]}], "tags": ["cat.color", "wcag2aa", "wcag143", "TTv5", "TT13.c", "EN-301-549", "EN-9.1.4.3", "ACT", "RGAAv4", "RGAA-3.2.1"]}]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation "Principal" [ref=e2]:
    - link "24por7" [ref=e3] [cursor=pointer]:
      - /url: "#topo"
      - img "24por7" [ref=e4]
    - generic [ref=e5]:
      - link "Soluções" [ref=e6] [cursor=pointer]:
        - /url: "#solucoes"
      - link "Como funciona" [ref=e7] [cursor=pointer]:
        - /url: "#como-funciona"
      - link "Contato" [ref=e8] [cursor=pointer]:
        - /url: "#contato"
    - generic [ref=e9]:
      - button "Trocar para o tema dia" [ref=e10] [cursor=pointer]: ☀
      - link "WhatsApp" [ref=e11] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
  - main [ref=e12]:
    - generic [ref=e14]:
      - generic [ref=e15]:
        - paragraph [ref=e16]: agente online
        - heading "A agência de mídia AI-native que te ajuda a crescer." [level=1] [ref=e17]
        - paragraph [ref=e18]: Agentes de IA acompanham seus anúncios 24 horas por dia e otimizam as campanhas. Nossos especialistas validam cada mudança de estratégia.
        - generic [ref=e19]:
          - link "Falar com um humano no WhatsApp" [ref=e20] [cursor=pointer]:
            - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
            - text: Falar com um humano
          - link "Conhecer as soluções" [ref=e24] [cursor=pointer]:
            - /url: "#solucoes"
      - generic [ref=e25]:
        - img "Prédio em 3D sobre um mapa, com um pin marcando a clínica" [ref=e28]
        - generic [ref=e29]:
          - generic [ref=e30]:
            - generic [ref=e31]: Tráfego pago
            - generic [ref=e32]: exemplo
          - paragraph [ref=e33]: Agente 24por7 enviou para validação
          - heading "Mais verba para a campanha Conquista" [level=3] [ref=e34]
          - paragraph [ref=e35]: Custo por contato caiu abaixo do limite combinado. A projeção é dobrar a meta sem sair do teto de verba.
          - separator
          - generic [ref=e36]:
            - generic [ref=e37]: + R$ 5.000
            - generic [ref=e38]: aguardando o especialista
    - generic [ref=e40]:
      - generic [ref=e41]:
        - heading "A estratégia é lida, calculada e decidida todos os dias." [level=2] [ref=e42]
        - paragraph [ref=e43]: O agente lê o relatório, ajusta o que cabe na estratégia combinada e manda para um especialista validar antes de entrar no ar.
      - generic [ref=e44]:
        - generic [ref=e45]:
          - generic [ref=e46]: operação de hoje
          - generic [ref=e47]: exemplo
        - list [ref=e48]:
          - listitem [ref=e49]:
            - generic [ref=e50]: 04:12
            - generic [ref=e51]:
              - generic [ref=e52]: Google Ads
              - generic [ref=e53]: custo por lead qualificado 312 → 208
              - generic [ref=e54]: verba realocada
          - listitem [ref=e55]:
            - generic [ref=e56]: 07:03
            - generic [ref=e57]:
              - generic [ref=e58]: Meta
              - generic [ref=e59]: criativo 4 saturado, frequência 4,8
              - generic [ref=e60]: pausado
          - listitem [ref=e61]:
            - generic [ref=e62]: 09:30
            - generic [ref=e63]:
              - generic [ref=e64]: CRM
              - generic [ref=e65]: 3% dos leads sem origem
              - generic [ref=e66]: alerta aberto
          - listitem [ref=e67]:
            - generic [ref=e68]: 11:47
            - generic [ref=e69]:
              - generic [ref=e70]: Google Ads
              - generic [ref=e71]: Conquista bate a meta pelo 3º dia
              - generic [ref=e72]: pedido de verba enviado
          - listitem [ref=e73]:
            - generic [ref=e74]: 23:58
            - generic [ref=e75]:
              - generic [ref=e76]: Fechamento
              - generic [ref=e77]: leitura do dia concluída
              - generic [ref=e78]: 2 reports enviados
    - generic [ref=e80]:
      - generic [ref=e81]:
        - heading "Uma operação inteira, do anúncio ao CRM." [level=2] [ref=e82]
        - paragraph [ref=e83]: Quatro frentes que se conversam. Comece por etapas ou monte toda sua estrutura de uma vez.
      - generic [ref=e84]:
        - generic [ref=e85]:
          - img "Recepcionista sorrindo em uma clínica movimentada" [ref=e86]
          - generic [ref=e87]:
            - generic [ref=e88]: clínica, segunda-feira
            - paragraph [ref=e89]: Agenda cheia vinda do anúncio certo.
            - generic [ref=e90]: exemplo
        - generic [ref=e91]:
          - generic [ref=e92]:
            - heading "Tráfego pago" [level=3] [ref=e93]
            - paragraph [ref=e94]: Anúncios que melhoram sozinhos, todos os dias, dentro dos limites combinados.
            - link "Conversar sobre Ads" [ref=e95] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Tr%C3%A1fego%20Pago%20(Ads).
          - generic [ref=e96]:
            - heading "Sites e landing pages" [level=3] [ref=e97]
            - paragraph [ref=e98]: Página pensada para o anúncio que chega nela.
            - link "Conversar sobre sites" [ref=e99] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Sites%20e%20Landing%20Pages.
          - generic [ref=e100]:
            - heading "Agentes de atendimento" [level=3] [ref=e101]
            - paragraph [ref=e102]: Respondem, qualificam e agendam, dia e noite.
            - link "Conversar sobre agentes" [ref=e103] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Agentes%20de%20Atendimento%20no%20site%20e%20no%20WhatsApp.
          - generic [ref=e104]:
            - heading "CRM · RD Station" [level=3] [ref=e105]
            - paragraph [ref=e106]: Os dados voltam para os anúncios e o ciclo recomeça.
            - link "Conversar sobre CRM" [ref=e107] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20a%20implanta%C3%A7%C3%A3o%20do%20RD%20Station%20CRM.
      - link "Quer as quatro frentes juntas? Montar minha operação" [ref=e108] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20montar%20a%20opera%C3%A7%C3%A3o%20completa%3A%20Ads%2C%20site%2C%20agentes%20de%20atendimento%20e%20CRM.
    - generic [ref=e110]:
      - heading "Como funciona" [level=2] [ref=e112]
      - generic [ref=e113]:
        - generic [ref=e114]:
          - generic [ref=e115]:
            - generic [ref=e116]: "01"
            - heading "O agente lê" [level=3] [ref=e117]
            - paragraph [ref=e118]: Todo dia ele lê os números de cada anúncio e compara com a estratégia combinada.
          - generic [ref=e119]:
            - generic [ref=e120]: "02"
            - heading "O agente decide" [level=3] [ref=e121]
            - paragraph [ref=e122]: O que não traz retorno é pausado, o que funciona ganha espaço, dentro dos limites de verba.
          - generic [ref=e123]:
            - generic [ref=e124]: "03"
            - heading "Um especialista valida" [level=3] [ref=e125]
            - paragraph [ref=e126]: Nada fora da estratégia entra no ar sem uma pessoa do time aprovar.
        - generic [ref=e127]:
          - img "Cliente lendo o relatório da semana no celular" [ref=e128]
          - generic [ref=e129]:
            - generic [ref=e130]: relatório da semana
            - paragraph [ref=e131]: "Chegou no seu WhatsApp, em linguagem simples: o que foi feito e por quê."
    - generic [ref=e134]:
      - generic [ref=e135]:
        - generic [ref=e136]:
          - heading "Quer ver o que os agentes têm a dizer sobre a sua conta?" [level=2] [ref=e137]
          - paragraph [ref=e138]: Uma pessoa do nosso time responde. Sem robô na primeira conversa.
        - generic [ref=e139]:
          - img "Especialista do time 24por7 trabalhando no notebook" [ref=e140]
          - generic [ref=e141]:
            - generic [ref=e142]: especialista online
            - paragraph [ref=e143]: Quem valida a estratégia é quem responde você.
        - link "Falar com um humano no WhatsApp" [ref=e144] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
          - text: Falar com um humano
      - generic [ref=e149]:
        - generic [ref=e150]:
          - generic [ref=e151]: Nome
          - textbox "Nome" [ref=e152]
        - generic [ref=e153]:
          - generic [ref=e154]: WhatsApp
          - textbox "WhatsApp" [ref=e155]:
            - /placeholder: (81) 9 9999-9999
        - generic [ref=e156]:
          - generic [ref=e157]: E-mail
          - textbox "E-mail" [ref=e158]
          - generic [ref=e159]: Só usamos para responder você.
        - button "Deixar meu contato" [ref=e160] [cursor=pointer]
        - paragraph [ref=e161]:
          - text: Ao enviar, você concorda com a nossa
          - link "Política de Privacidade" [ref=e162] [cursor=pointer]:
            - /url: /privacidade
          - text: e autoriza o contato pelo e-mail e WhatsApp informados.
        - status
  - contentinfo [ref=e163]:
    - generic [ref=e164]:
      - generic [ref=e165]:
        - link "24por7, voltar ao topo" [ref=e166] [cursor=pointer]:
          - /url: "#topo"
          - img "24por7" [ref=e167]
        - paragraph [ref=e168]: Sua mídia paga trabalhando enquanto você dorme.
      - navigation "Rodapé" [ref=e169]:
        - link "WhatsApp" [ref=e170] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
        - link "contato@agencia24por7.com" [ref=e171] [cursor=pointer]:
          - /url: mailto:contato@agencia24por7.com
        - link "@sou24por7" [ref=e172] [cursor=pointer]:
          - /url: https://www.instagram.com/sou24por7
        - link "Política de privacidade" [ref=e173] [cursor=pointer]:
          - /url: /privacidade
        - link "Exclusão de dados" [ref=e174] [cursor=pointer]:
          - /url: /exclusao-de-dados
      - paragraph [ref=e175]: © 2026 Agência 24por7
  - button "Falar com a Agência 24por7"
  - dialog "Contato com a Agência 24por7" [ref=e176]:
    - generic [ref=e177]:
      - generic [ref=e178]:
        - text: Agência 24por7
        - generic [ref=e179]: Nossos agentes estão trabalhando agora
        - generic [ref=e181]: Uma pessoa do time te responde em até 6h
      - button "Fechar" [ref=e182] [cursor=pointer]: ×
    - link "Falar com uma pessoa no WhatsApp" [ref=e184] [cursor=pointer]:
      - /url: https://wa.me/5581992944339?text=Oi!%20Vim%20pelo%20site%20da%2024por7%20e%20quero%20entender%20como%20voc%C3%AAs%20podem%20ajudar%20a%20minha%20empresa.
  - iframe [ref=e185]
```

# Test source

```ts
  41  |     const msg = page.locator('#lead-msg');
  42  |     await expect(msg).toContainText('Não conseguimos enviar agora');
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
> 141 |       expect(results.violations.filter(v => v.id === 'color-contrast')).toHaveLength(0);
      |                                                                         ^ Error: expect(received).toHaveLength(expected)
  142 |       await ctx.close();
  143 |     });
  144 |   }
  145 | });
  146 | 
```