# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: widget.spec.ts >> Widget >> axe color-contrast 360x640 widget aberto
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
      - button "Abrir menu" [ref=e11] [cursor=pointer]
      - link "WhatsApp" [ref=e12] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
  - main [ref=e13]:
    - generic [ref=e15]:
      - generic [ref=e16]:
        - paragraph [ref=e17]: agente online
        - heading "A agência de mídia AI-native que te ajuda a crescer." [level=1] [ref=e18]
        - paragraph [ref=e19]: Agentes de IA acompanham seus anúncios 24 horas por dia e otimizam as campanhas. Nossos especialistas validam cada mudança de estratégia.
        - generic [ref=e20]:
          - link "Falar com um humano no WhatsApp" [ref=e21] [cursor=pointer]:
            - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
            - text: Falar com um humano
          - link "Conhecer as soluções" [ref=e25] [cursor=pointer]:
            - /url: "#solucoes"
      - generic [ref=e26]:
        - img "Prédio em 3D sobre um mapa, com um pin marcando a clínica" [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]: Tráfego pago
            - generic [ref=e33]: exemplo
          - paragraph [ref=e34]: Agente 24por7 enviou para validação
          - heading "Mais verba para a campanha Conquista" [level=3] [ref=e35]
          - paragraph [ref=e36]: Custo por contato caiu abaixo do limite combinado. A projeção é dobrar a meta sem sair do teto de verba.
          - separator
          - generic [ref=e37]:
            - generic [ref=e38]: + R$ 5.000
            - generic [ref=e39]: aguardando o especialista
    - generic [ref=e41]:
      - generic [ref=e42]:
        - heading "A estratégia é lida, calculada e decidida todos os dias." [level=2] [ref=e43]
        - paragraph [ref=e44]: O agente lê o relatório, ajusta o que cabe na estratégia combinada e manda para um especialista validar antes de entrar no ar.
      - generic [ref=e45]:
        - generic [ref=e46]:
          - generic [ref=e47]: operação de hoje
          - generic [ref=e48]: exemplo
        - list [ref=e49]:
          - listitem [ref=e50]:
            - generic [ref=e51]: 04:12
            - generic [ref=e52]:
              - generic [ref=e53]: Google Ads
              - generic [ref=e54]: custo por lead qualificado 312 → 208
              - generic [ref=e55]: verba realocada
          - listitem [ref=e56]:
            - generic [ref=e57]: 07:03
            - generic [ref=e58]:
              - generic [ref=e59]: Meta
              - generic [ref=e60]: criativo 4 saturado, frequência 4,8
              - generic [ref=e61]: pausado
          - listitem [ref=e62]:
            - generic [ref=e63]: 09:30
            - generic [ref=e64]:
              - generic [ref=e65]: CRM
              - generic [ref=e66]: 3% dos leads sem origem
              - generic [ref=e67]: alerta aberto
          - listitem [ref=e68]:
            - generic [ref=e69]: 11:47
            - generic [ref=e70]:
              - generic [ref=e71]: Google Ads
              - generic [ref=e72]: Conquista bate a meta pelo 3º dia
              - generic [ref=e73]: pedido de verba enviado
          - listitem [ref=e74]:
            - generic [ref=e75]: 23:58
            - generic [ref=e76]:
              - generic [ref=e77]: Fechamento
              - generic [ref=e78]: leitura do dia concluída
              - generic [ref=e79]: 2 reports enviados
    - generic [ref=e81]:
      - generic [ref=e82]:
        - heading "Uma operação inteira, do anúncio ao CRM." [level=2] [ref=e83]
        - paragraph [ref=e84]: Quatro frentes que se conversam. Comece por etapas ou monte toda sua estrutura de uma vez.
      - generic [ref=e85]:
        - generic [ref=e86]:
          - img "Recepcionista sorrindo em uma clínica movimentada" [ref=e87]
          - generic [ref=e88]:
            - generic [ref=e89]: clínica, segunda-feira
            - paragraph [ref=e90]: Agenda cheia vinda do anúncio certo.
            - generic [ref=e91]: exemplo
        - generic [ref=e92]:
          - generic [ref=e93]:
            - heading "Tráfego pago" [level=3] [ref=e94]
            - paragraph [ref=e95]: Anúncios que melhoram sozinhos, todos os dias, dentro dos limites combinados.
            - link "Conversar sobre Ads" [ref=e96] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Tr%C3%A1fego%20Pago%20(Ads).
          - generic [ref=e97]:
            - heading "Sites e landing pages" [level=3] [ref=e98]
            - paragraph [ref=e99]: Página pensada para o anúncio que chega nela.
            - link "Conversar sobre sites" [ref=e100] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Sites%20e%20Landing%20Pages.
          - generic [ref=e101]:
            - heading "Agentes de atendimento" [level=3] [ref=e102]
            - paragraph [ref=e103]: Respondem, qualificam e agendam, dia e noite.
            - link "Conversar sobre agentes" [ref=e104] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Agentes%20de%20Atendimento%20no%20site%20e%20no%20WhatsApp.
          - generic [ref=e105]:
            - heading "CRM · RD Station" [level=3] [ref=e106]
            - paragraph [ref=e107]: Os dados voltam para os anúncios e o ciclo recomeça.
            - link "Conversar sobre CRM" [ref=e108] [cursor=pointer]:
              - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20a%20implanta%C3%A7%C3%A3o%20do%20RD%20Station%20CRM.
      - link "Quer as quatro frentes juntas? Montar minha operação" [ref=e109] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20montar%20a%20opera%C3%A7%C3%A3o%20completa%3A%20Ads%2C%20site%2C%20agentes%20de%20atendimento%20e%20CRM.
    - generic [ref=e111]:
      - heading "Como funciona" [level=2] [ref=e113]
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - generic [ref=e117]: "01"
            - heading "O agente lê" [level=3] [ref=e118]
            - paragraph [ref=e119]: Todo dia ele lê os números de cada anúncio e compara com a estratégia combinada.
          - generic [ref=e120]:
            - generic [ref=e121]: "02"
            - heading "O agente decide" [level=3] [ref=e122]
            - paragraph [ref=e123]: O que não traz retorno é pausado, o que funciona ganha espaço, dentro dos limites de verba.
          - generic [ref=e124]:
            - generic [ref=e125]: "03"
            - heading "Um especialista valida" [level=3] [ref=e126]
            - paragraph [ref=e127]: Nada fora da estratégia entra no ar sem uma pessoa do time aprovar.
        - generic [ref=e128]:
          - img "Cliente lendo o relatório da semana no celular" [ref=e129]
          - generic [ref=e130]:
            - generic [ref=e131]: relatório da semana
            - paragraph [ref=e132]: "Chegou no seu WhatsApp, em linguagem simples: o que foi feito e por quê."
    - generic [ref=e135]:
      - generic [ref=e136]:
        - generic [ref=e137]:
          - heading "Quer ver o que os agentes têm a dizer sobre a sua conta?" [level=2] [ref=e138]
          - paragraph [ref=e139]: Uma pessoa do nosso time responde. Sem robô na primeira conversa.
        - generic [ref=e140]:
          - img "Especialista do time 24por7 trabalhando no notebook" [ref=e141]
          - generic [ref=e142]:
            - generic [ref=e143]: especialista online
            - paragraph [ref=e144]: Quem valida a estratégia é quem responde você.
        - link "Falar com um humano no WhatsApp" [ref=e145] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
          - text: Falar com um humano
      - generic [ref=e150]:
        - generic [ref=e151]:
          - generic [ref=e152]: Nome
          - textbox "Nome" [ref=e153]
        - generic [ref=e154]:
          - generic [ref=e155]: WhatsApp
          - textbox "WhatsApp" [ref=e156]:
            - /placeholder: (81) 9 9999-9999
        - generic [ref=e157]:
          - generic [ref=e158]: E-mail
          - textbox "E-mail" [ref=e159]
          - generic [ref=e160]: Só usamos para responder você.
        - button "Deixar meu contato" [ref=e161] [cursor=pointer]
        - paragraph [ref=e162]:
          - text: Ao enviar, você concorda com a nossa
          - link "Política de Privacidade" [ref=e163] [cursor=pointer]:
            - /url: /privacidade
          - text: e autoriza o contato pelo e-mail e WhatsApp informados.
        - status
  - contentinfo [ref=e164]:
    - generic [ref=e165]:
      - generic [ref=e166]:
        - link "24por7, voltar ao topo" [ref=e167] [cursor=pointer]:
          - /url: "#topo"
          - img "24por7" [ref=e168]
        - paragraph [ref=e169]: Sua mídia paga trabalhando enquanto você dorme.
      - navigation "Rodapé" [ref=e170]:
        - link "WhatsApp" [ref=e171] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
        - link "contato@agencia24por7.com" [ref=e172] [cursor=pointer]:
          - /url: mailto:contato@agencia24por7.com
        - link "@sou24por7" [ref=e173] [cursor=pointer]:
          - /url: https://www.instagram.com/sou24por7
        - link "Política de privacidade" [ref=e174] [cursor=pointer]:
          - /url: /privacidade
        - link "Exclusão de dados" [ref=e175] [cursor=pointer]:
          - /url: /exclusao-de-dados
      - paragraph [ref=e176]: © 2026 Agência 24por7
  - button "Falar com a Agência 24por7"
  - dialog "Contato com a Agência 24por7" [ref=e177]:
    - generic [ref=e178]:
      - generic [ref=e179]:
        - text: Agência 24por7
        - generic [ref=e180]: Nossos agentes estão trabalhando agora
        - generic [ref=e182]: Uma pessoa do time te responde em até 6h
      - button "Fechar" [ref=e183] [cursor=pointer]: ×
    - link "Falar com uma pessoa no WhatsApp" [ref=e185] [cursor=pointer]:
      - /url: https://wa.me/5581992944339?text=Oi!%20Vim%20pelo%20site%20da%2024por7%20e%20quero%20entender%20como%20voc%C3%AAs%20podem%20ajudar%20a%20minha%20empresa.
  - iframe [ref=e186]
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