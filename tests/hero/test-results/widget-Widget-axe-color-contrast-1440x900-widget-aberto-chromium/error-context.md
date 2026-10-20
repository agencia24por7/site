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
  - navigation "Principal" [ref=e4]:
    - link "Agência 24/7" [ref=e5] [cursor=pointer]:
      - /url: "#topo"
      - text: 24/7
    - generic [ref=e6]:
      - link "Soluções" [ref=e7] [cursor=pointer]:
        - /url: "#solucoes"
        - generic [aria-hidden] [ref=e9]: Soluções
      - link "Como funciona" [ref=e10] [cursor=pointer]:
        - /url: "#operacao"
        - generic [aria-hidden] [ref=e12]: Como funciona
      - link "Contato" [ref=e13] [cursor=pointer]:
        - /url: "#contato"
        - generic [aria-hidden] [ref=e15]: Contato
    - generic [ref=e16]:
      - button "Mudar para o tema dia" [ref=e17] [cursor=pointer]:
        - text: ☀
        - generic [ref=e18]: Dia
      - link "WhatsApp" [ref=e19] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
  - main [ref=e20]:
    - generic [ref=e21]:
      - generic [ref=e23]:
        - heading [level=1] [ref=e24]:
          - text: A agência de mídia AI-native que te ajuda a
          - strong [ref=e25]: crescer
          - text: .
        - paragraph [ref=e26]: Agentes de IA acompanham seus anúncios 24 horas por dia e otimizam as campanhas. Nossos especialistas validam cada mudança de estratégia.
        - generic [ref=e27]:
          - link "Falar com um humano no WhatsApp" [ref=e28] [cursor=pointer]:
            - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
            - text: Falar com um humano
          - link "Conhecer as soluções" [ref=e32] [cursor=pointer]:
            - /url: "#solucoes"
      - 'figure "Vídeo: uma mão finca um alfinete no mapa e a sua empresa surge no ponto marcado, com o alcance se espalhando em volta." [ref=e33]':
        - generic [ref=e38]:
          - generic [ref=e39]: Sua empresa
          - generic [ref=e40]: 12 contatos esta semana · exemplo
        - generic [ref=e41]: Seu negócio no mapa de quem procura.
      - article "Exemplos de avisos do agente" [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e45]:
            - generic [ref=e46]: 24/7
            - generic [ref=e48]: Tráfego Pago
          - paragraph [ref=e49]: Agente 24/7 enviou para validação
          - paragraph [ref=e50]: Mais verba para a campanha Conquista
          - generic [ref=e51]:
            - generic [ref=e52]: 2x a meta
            - generic [ref=e53]: Conquista + Preço
          - generic [ref=e54]:
            - generic [ref=e55]:
              - generic [ref=e56]: + R$ 5.000
              - generic [ref=e57]: exemplo
            - button "Validar" [ref=e58] [cursor=pointer]
    - region [ref=e59]:
      - generic [ref=e60]:
        - generic [ref=e61]:
          - heading [level=2] [ref=e62]:
            - text: Uma operação inteira, do anúncio ao
            - strong [ref=e63]: fechamento
            - text: .
          - paragraph [ref=e64]: Quatro frentes que conversam entre si. O que acontece no atendimento e no CRM volta para os agentes de mídia, e o investimento melhora a cada semana.
        - generic [ref=e65]:
          - generic [ref=e66]:
            - button "Atrair Tráfego Pago (Ads)" [expanded] [ref=e67] [cursor=pointer]:
              - generic [ref=e68]: Atrair
              - generic [ref=e70]: Tráfego Pago (Ads)
            - region "Atrair Tráfego Pago (Ads)" [ref=e71]:
              - generic [ref=e72]:
                - heading "Anúncios que melhoram sozinhos, todos os dias" [level=3] [ref=e73]
                - paragraph [ref=e74]: Gestão de Meta Ads e Google Ads com agentes lendo os números diariamente, dentro de uma estratégia e de limites de verba combinados com você antes.
                - list [ref=e75]:
                  - listitem [ref=e76]: Estratégia, verba e limites de risco definidos juntos no início
                  - listitem [ref=e77]: "Otimização diária: o que não traz retorno é pausado, o que funciona ganha espaço"
                  - listitem [ref=e78]: Relatório semanal em linguagem simples, com o que foi feito e por quê
                - link "Conversar sobre Ads" [ref=e79] [cursor=pointer]:
                  - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20conversar%20sobre%20Tr%C3%A1fego%20Pago%20(Ads).
              - generic [ref=e80]:
                - paragraph [ref=e81]: O agente de mídia
                - paragraph [ref=e82]: Lê o custo por contato de cada anúncio e realoca a verba dentro do combinado. Qualquer mudança de estratégia vai para os especialistas validarem antes de entrar no ar.
                - generic [ref=e83]:
                  - generic [ref=e85]: 24/7
                  - generic [ref=e86]:
                    - generic [ref=e87]: Anúncio pausado
                    - generic [ref=e88]: Custo por contato acima do limite combinado
                  - generic [ref=e89]: exemplo
          - button "Converter Sites e Landing Pages" [ref=e91] [cursor=pointer]:
            - generic [ref=e92]: Converter
            - generic [ref=e94]: Sites e Landing Pages
          - button "Atender Agentes de Atendimento" [ref=e96] [cursor=pointer]:
            - generic [ref=e97]: Atender
            - generic [ref=e99]: Agentes de Atendimento
          - button "Organizar CRM · RD Station" [ref=e101] [cursor=pointer]:
            - generic [ref=e102]: Organizar
            - generic [ref=e104]: CRM · RD Station
        - paragraph [ref=e105]: ↺ Os dados do CRM voltam para os anúncios e o ciclo recomeça, mais afiado a cada volta.
        - generic [ref=e106]:
          - generic [ref=e107]:
            - heading "Quer o ciclo completo?" [level=3] [ref=e108]
            - paragraph [ref=e109]: Montamos as quatro frentes juntas, já conectadas desde o primeiro dia.
          - link "Montar minha operação" [ref=e110] [cursor=pointer]:
            - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20montar%20a%20opera%C3%A7%C3%A3o%20completa%3A%20Ads%2C%20site%2C%20agentes%20de%20atendimento%20e%20CRM.
    - generic [ref=e112]:
      - generic [ref=e113]:
        - generic [ref=e114]:
          - heading [level=2] [ref=e115]:
            - text: A estratégia é lida, calculada e
            - strong [ref=e116]: decidida todos os dias
            - text: .
          - paragraph [ref=e117]: Toda semana o agente lê o relatório e ajusta o que cabe na estratégia combinada. Qualquer mudança de estratégia vai para os especialistas validarem antes de entrar no ar.
        - generic [ref=e118]:
          - generic [aria-hidden]:
            - generic:
              - generic: 24por7 · Relatório semanal · 26/10 a 01/11
              - generic: exemplo
            - generic:
              - generic: Contatos recebidos no WhatsApp
              - generic: Custo por contato
              - generic: Investimento no período
            - paragraph: "Ajuste: anúncio sem retorno pausado; investimento realocado para o anúncio com maior geração de contato."
          - paragraph [ref=e119]: "24por7 · Relatório semanal · 26/10 a 01/11 (exemplo). Contatos recebidos no WhatsApp: 41; Custo por contato: R$ 31; Investimento no período: R$ 1.271. Ajuste: anúncio sem retorno pausado; investimento realocado para o anúncio com maior geração de contato."
      - generic [ref=e120]:
        - generic [ref=e121]:
          - generic [ref=e122]:
            - text: operação de hoje
            - generic [ref=e124]: exemplo
          - generic [ref=e125]:
            - generic [ref=e126]:
              - generic [ref=e127]: 04:12
              - generic [ref=e128]: Google Ads · custo por lead qualificado 312 → 268 · verba realocada
            - generic [ref=e129]:
              - generic [ref=e130]: 07:03
              - generic [ref=e131]: Meta · criativo 4 saturado, frequência 4,8 · pausado
            - generic [ref=e132]:
              - generic [ref=e133]: 09:30
              - generic [ref=e134]: CRM · 3% dos leads sem origem · alerta aberto
            - generic [ref=e135]:
              - generic [ref=e136]: 11:47
              - generic [ref=e137]: Google Ads · Conquista bate a meta pelo 3º dia · e-mail de verba enviado
            - generic [ref=e138]:
              - generic [ref=e139]: 16:20
              - generic [ref=e140]: Meta · público frio abaixo do piso · congelado
            - generic [ref=e141]:
              - generic [ref=e142]: 23:58
              - generic [ref=e143]: Fechamento · leitura do dia concluída · 2 reports enviados
        - generic [ref=e144]:
          - generic [ref=e145]:
            - generic [ref=e146]:
              - text: e-mail do agente
              - generic [ref=e147]: exemplo
            - generic [ref=e148]: Pedido de verba · Conquista + Preço
          - generic [ref=e149]:
            - paragraph [ref=e150]: Posso aumentar a verba em R$ 5.000 na campanha Conquista? Ela trouxe o dobro da meta esperada.
            - paragraph [ref=e151]: A projeção é trazer novas vendas ainda nesta quinzena.
          - generic [ref=e152]:
            - generic [ref=e153]: Validar
            - generic [ref=e154]: Ver os números
      - generic [ref=e155]:
        - generic [ref=e156]:
          - generic [ref=e157]: "01"
          - heading "O agente lê, calcula e otimiza" [level=3] [ref=e158]
          - paragraph [ref=e159]: Sozinho, todos os dias, dentro da estratégia combinada.
        - generic [ref=e160]:
          - generic [ref=e161]: "02"
          - heading "Nada muda fora da estratégia sem validação dos especialistas" [level=3] [ref=e162]
          - generic [ref=e163]:
            - switch "Validação dos especialistas" [checked] [ref=e164] [cursor=pointer]
            - generic [ref=e165]:
              - generic [ref=e166]: Validação dos especialistas
              - generic [ref=e167]: "Ligada: o agente segue a estratégia"
        - generic [ref=e168]:
          - generic [ref=e169]: "03"
          - heading "Limites combinados antes" [level=3] [ref=e170]
          - paragraph [ref=e171]: Os limites de verba e de risco são definidos com você e ficam registrados.
    - region [ref=e172]:
      - generic [ref=e173]:
        - heading [level=2] [ref=e174]:
          - text: Como
          - strong [ref=e175]: começamos
        - paragraph [ref=e176]: Do primeiro contato à operação rodando, sem surpresa no caminho.
      - list [ref=e177]:
        - listitem [ref=e178]:
          - generic [ref=e179]: "01"
          - heading "Conversa" [level=3] [ref=e180]
          - paragraph [ref=e181]: Você fala com uma pessoa do nosso time no WhatsApp e conta onde quer chegar.
        - listitem [ref=e182]:
          - generic [ref=e183]: "02"
          - heading "Diagnóstico" [level=3] [ref=e184]
          - paragraph [ref=e185]: Olhamos anúncios, site, atendimento e funil para entender o que já funciona e o que está travando.
        - listitem [ref=e186]:
          - generic [ref=e187]: "03"
          - heading "Estratégia e limites" [level=3] [ref=e188]
          - paragraph [ref=e189]: Combinamos juntos a estratégia, a verba e os limites de risco. Fica tudo registrado.
        - listitem [ref=e190]:
          - generic [ref=e191]: "04"
          - heading "Operação 24/7" [level=3] [ref=e192]
          - paragraph [ref=e193]: Os agentes começam a trabalhar e você recebe o relatório toda semana. O que sai do combinado é validado pelos nossos especialistas.
    - generic [ref=e195]:
      - generic [ref=e196]:
        - heading [level=2] [ref=e197]:
          - text: Quer ver o que os nossos agentes têm a dizer sobre a
          - strong [ref=e198]: sua conta
          - text: "?"
        - paragraph [ref=e199]: Uma pessoa do nosso time responde. Sem robô na primeira conversa.
        - generic [ref=e200]:
          - link "Falar com um humano no WhatsApp" [ref=e201] [cursor=pointer]:
            - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
            - text: Falar com um humano
          - link "Deixar meu contato" [ref=e205] [cursor=pointer]:
            - /url: "#lead-form"
        - generic [ref=e206]:
          - generic [ref=e207]:
            - generic [ref=e208]: Nome
            - textbox "Nome" [ref=e209]
          - generic [ref=e210]:
            - generic [ref=e211]: E-mail
            - textbox "E-mail" [ref=e212]
          - generic [ref=e213]:
            - generic [ref=e214]: WhatsApp
            - textbox "WhatsApp" [ref=e215]:
              - /placeholder: (81) 9 9999-9999
          - generic [ref=e216]:
            - generic [ref=e217]: Mensagem (opcional)
            - textbox "Mensagem (opcional)" [ref=e218]
          - button "Deixar meu contato" [ref=e219] [cursor=pointer]
          - paragraph [ref=e220]:
            - text: Ao enviar, você concorda com a nossa
            - link "Política de Privacidade" [ref=e221] [cursor=pointer]:
              - /url: /privacidade
            - text: e autoriza o contato pelo e-mail e WhatsApp informados.
          - status [ref=e222]
      - generic [ref=e223]:
        - paragraph [ref=e224]: Por onde você quer começar?
        - link "Tráfego Pago (Ads)" [ref=e225] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20come%C3%A7ar%20pelo%20Tr%C3%A1fego%20Pago%20(Ads).
          - generic [aria-hidden] [ref=e227]: →
        - link "Sites e Landing Pages" [ref=e228] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20come%C3%A7ar%20por%20um%20site%20ou%20landing%20page.
          - generic [aria-hidden] [ref=e230]: →
        - link "Agentes de Atendimento" [ref=e231] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20come%C3%A7ar%20pelos%20Agentes%20de%20Atendimento%20no%20site%20e%20no%20WhatsApp.
          - generic [aria-hidden] [ref=e233]: →
        - link "CRM · RD Station" [ref=e234] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20come%C3%A7ar%20pela%20implanta%C3%A7%C3%A3o%20do%20RD%20Station%20CRM.
          - generic [aria-hidden] [ref=e236]: →
        - link "O ciclo completo" [ref=e237] [cursor=pointer]:
          - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20montar%20a%20opera%C3%A7%C3%A3o%20completa%3A%20Ads%2C%20site%2C%20agentes%20de%20atendimento%20e%20CRM.
          - generic [aria-hidden] [ref=e239]: →
  - contentinfo [ref=e240]:
    - generic [ref=e241]:
      - link "Agência 24/7, voltar ao topo" [ref=e242] [cursor=pointer]:
        - /url: "#topo"
        - text: 24/7
      - generic [ref=e243]: Sua mídia paga trabalhando enquanto você dorme.
    - generic [ref=e244]:
      - link "WhatsApp" [ref=e245] [cursor=pointer]:
        - /url: https://wa.me/5581992944339?text=Oi!%20Quero%20falar%20sobre%20a%20gest%C3%A3o%20da%20minha%20m%C3%ADdia.
      - link "contato@agencia24por7.com" [ref=e246] [cursor=pointer]:
        - /url: mailto:contato@agencia24por7.com
      - link "@sou24por7" [ref=e247] [cursor=pointer]:
        - /url: https://www.instagram.com/sou24por7
    - navigation "Rodapé" [ref=e248]:
      - link "Soluções" [ref=e249] [cursor=pointer]:
        - /url: "#solucoes"
      - link "Como funciona" [ref=e250] [cursor=pointer]:
        - /url: "#operacao"
      - link "Contato" [ref=e251] [cursor=pointer]:
        - /url: "#contato"
    - generic [ref=e252]:
      - generic [ref=e253]: © 2026 Agência 24/7
      - link "Política de Privacidade" [ref=e254] [cursor=pointer]:
        - /url: /privacidade
      - link "Exclusão de dados" [ref=e255] [cursor=pointer]:
        - /url: /exclusao-de-dados
  - button "Falar com a Agência 24/7"
  - dialog "Contato com a Agência 24/7" [ref=e256]:
    - generic [ref=e257]:
      - generic [ref=e258]:
        - text: Agência 24/7
        - generic [ref=e259]: Nossos agentes estão trabalhando agora
        - generic [ref=e261]: Uma pessoa do time te responde em até 6h
      - button "Fechar" [ref=e262] [cursor=pointer]: ×
    - link "Falar com uma pessoa no WhatsApp" [ref=e264] [cursor=pointer]:
      - /url: https://wa.me/5581992944339?text=Oi!%20Vim%20pelo%20site%20da%2024%2F7%20e%20quero%20entender%20como%20voc%C3%AAs%20podem%20ajudar%20a%20minha%20empresa.
  - iframe [ref=e265]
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