# Raio-X e Perguntas · 24K-95 · mudanças no index.html (uma a uma)

O instalador criou quatro arquivos e **não tocou** no `index.html`:

| Arquivo | O que é |
|---|---|
| `assets/css/complemento-v5.css` | estilos das duas seções (só acrescenta; carregar depois de `cenas-v5.css` e `funil.css`) |
| `assets/js/complemento-v5.js` | envio real do Raio-X + cenas de rolagem das duas seções (carregar depois de `transicoes-v5.js`) |
| `docs/design/raiox-perguntas.fragment.html` | o HTML das duas seções, com a fenda de entrada, textos finais (sem `[X]`) |
| `docs/design/raiox-faq.jsonld.html` | o `FAQPage` para o `<head>`, espelho exato das 4 respostas |

As quatro mudanças abaixo são feitas à mão, com `localhost:8080` aberto, nesta ordem. Depois de cada uma, recarregue e olhe.

## 1 · O fragmento entra entre Soluções e Contato

Abra `docs/design/raiox-perguntas.fragment.html` e cole o conteúdo inteiro **imediatamente antes** do comentário `<!-- 6 · Contato` (ou, se o comentário não existir na `main`, imediatamente antes de `<section data-cena="cor" id="contato"` e de qualquer elemento de passagem que o preceda). O fragmento começa com a `div.fenda--raiox` e termina no `</section>` de `#perguntas`.

Confira: `grep -c 'id="raio-x"' index.html` → 1; `grep -c 'id="perguntas"' index.html` → 1; a ordem de seções no arquivo é `#solucoes` → `#raio-x` → `#perguntas` → `#contato`.

## 2 · CSS

No `<head>`, logo **depois** da última folha de estilo do site (depois de `cenas-v5.css` e de `funil.css`, e depois do CSS do menu do celular se ele for arquivo):

```html
<link rel="stylesheet" href="assets/css/complemento-v5.css">
```

## 3 · JS

Logo **depois** do `<script src="assets/js/transicoes-v5.js" ...>` (mesmo atributo `defer` que ele usar):

```html
<script src="assets/js/complemento-v5.js" defer></script>
```

Se o `transicoes-v5.js` tiver uma lista fixa de cenas ou de seções (um array com `#solucoes`, `#contato`, …), **não** acrescente as seções novas nele: o `complemento-v5.js` cuida das próprias cenas. Só avise na issue se a rolagem entre Soluções e Contato parar de assentar.

## 4 · FAQPage no head

Cole o conteúdo de `docs/design/raiox-faq.jsonld.html` no `<head>`, depois dos `<meta>`. Se já existir um `<script type="application/ld+json">` com `FAQPage` (não deve), substitua. Aceite: as 4 respostas do JSON-LD são idênticas às 4 do HTML (`diff` das strings).

## 5 · Endpoint do formulário (a única configuração)

O `#raiox-form` tem `data-endpoint`. Preenchido com a mesma URL do `#lead-form`: `https://us-central1-agencia-24-7.cloudfunctions.net/submitLead`. O JS manda um `POST` JSON:

```json
{ "origem": "raio-x", "nome": "…", "telefone": "81999999999", "whatsapp": "81999999999",
  "mensagem": "Raio-X · verba: De R$ 5 a 15 mil · canais: Google, Meta · custo por contato: não sei · meta: Mais contatos · página: https://…" }
```

A function aceita `telefone` (obrigatório, ao menos 1 dos 2 com `email`) e `mensagem` (texto livre, vai no e-mail de notificação). As 4 respostas do formulário vão concatenadas dentro de `mensagem`. O campo `whatsapp` é mantido para compatibilidade futura.

Sem endpoint, o formulário mostra "Não consegui enviar agora. Chame no WhatsApp que a gente resolve." e registra `console.error`. Isso é de propósito: nunca confirmar um envio que não aconteceu.

Eventos: no sucesso o JS dispara `gtag('event','raiox_enviado')` e `fbq('trackCustom','RaioXEnviado')` se GA4 e Pixel estiverem na página. Nomes propostos; o dono pode trocar na issue.

## 5b · Agenda cheia (chave do dono, sem deploy de código)

O `#raiox-form` tem `data-agenda="normal"`. Quando a agenda estiver cheia, o dono (ou o Orca, por pedido do dono) troca para `data-agenda="cheia"`: o aviso "Agenda cheia esta semana: o prazo passa para 72 horas úteis." aparece abaixo do botão e a mensagem de confirmação passa a dizer 72 horas. Voltar para `normal` desliga. É uma troca de uma palavra no `index.html`, commit, merge, deploy; não precisa de issue nova, só de registro no PR.

## 5c · Anti-spam

Campo invisível `name="site"` (honeypot). Se um robô preencher, o JS finge sucesso e não envia nada. Pessoas nunca veem o campo (fora da tela, `tabindex=-1`, `aria-hidden`).

## 6 · O que ficou de fora de propósito

- `.rodape__legal` (razão social, CNPJ, cidade) está no CSS mas **não** no fragmento: espera os dados reais (24K-80).
- Link para Política de Privacidade: a linha de consentimento do Raio-X não linka para nada até a página existir (24K-80).
- Prazos, como o dono fechou em 26/10: resposta do Raio-X em até 48 horas úteis (72 com agenda cheia); primeiros anúncios no ar em uma semana "com tudo em dia", prazo combinado com o cliente; relatório completo no fim de cada mês.

## Checagem final antes do PR

- [ ] `[X]` não existe no `index.html` (`grep -c '\[X\]' index.html` → 0).
- [ ] Em 390, 820 e 1440, nos dois temas: fenda abre o Raio-X; folha de areia sobe nas Perguntas; links do menu `#raio-x` e `#perguntas` caem com o título visível.
- [ ] Enviar o formulário de teste: lead chega com `origem=raio-x`; `.raiox__ok` mostra "Recebido, Nome…"; "Não sei, e tudo bem" desabilita o campo de custo.
- [ ] `<details>`: o primeiro vem aberto; abre e fecha com Enter/Espaço.
- [ ] `design-check --strict` "TUDO DENTRO DO TETO" com os tetos da `main`; `npx playwright test` verde; `teste-rolagem.mjs` Falharam 0; 0 erros de JS no console (o `console.error` do endpoint vazio **não** pode aparecer em produção).
