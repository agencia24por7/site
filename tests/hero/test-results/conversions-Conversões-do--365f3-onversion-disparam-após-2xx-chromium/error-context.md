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
            - generic [ref=e48]: Sites e Landing Pages
          - paragraph [ref=e49]: Agente 24/7 terminou um teste
          - paragraph [ref=e50]: A versão B da página converteu mais
          - generic [ref=e51]:
            - generic [ref=e52]: Teste A/B
            - generic [ref=e53]: Landing page
          - generic [ref=e54]:
            - generic [ref=e55]:
              - generic [ref=e56]: + 38% contatos
              - generic [ref=e57]: exemplo
            - button "Publicar a B" [ref=e58] [cursor=pointer]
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
              - generic [ref=e127]: 07:03
              - generic [ref=e128]: Meta · criativo 4 saturado, frequência 4,8 · pausado
            - generic [ref=e129]:
              - generic [ref=e130]: 09:30
              - generic [ref=e131]: CRM · 3% dos leads sem origem · alerta aberto
            - generic [ref=e132]:
              - generic [ref=e133]: 11:47
              - generic [ref=e134]: Google Ads · Conquista bate a meta pelo 3º dia · e-mail de verba enviado
            - generic [ref=e135]:
              - generic [ref=e136]: 16:20
              - generic [ref=e137]: Meta · público frio abaixo do piso · congelado
            - generic [ref=e138]:
              - generic [ref=e139]: 23:58
              - generic [ref=e140]: Fechamento · leitura do dia concluída · 2 reports enviados
            - generic [ref=e141]:
              - generic [ref=e142]: 04:12
              - generic [ref=e143]: Google Ads · custo por lead qualificado 312 → 268 · verba realocada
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
          - status [ref=e222]: Recebemos seu contato. Uma pessoa do time te chama no WhatsApp em até 6h.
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
  - iframe [ref=e256]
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