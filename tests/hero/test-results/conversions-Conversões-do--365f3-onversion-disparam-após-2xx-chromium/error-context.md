# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: conversions.spec.ts >> Conversões do formulário >> sucesso: fbq Lead e gtag conversion disparam após 2xx
- Location: conversions.spec.ts:14:7

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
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
        - status [ref=e163]: Recebemos. Uma pessoa do time responde em horário comercial.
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
  - iframe [ref=e177]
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
> 46 |     expect(fbqCalled || fbCalls.length > 0).toBeTruthy();
     |                                             ^ Error: expect(received).toBeTruthy()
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
  63 |     await expect(page.locator('#lead-msg')).toContainText('Não conseguimos enviar');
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