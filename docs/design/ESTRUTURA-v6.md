# Estrutura v6 · diagramação inspirada na Insany

Camada `assets/css/estrutura-v6.css`, carregada por último. Só muda a estrutura
(largura, ritmo vertical, tipografia de títulos, diagramação). Cores, cenas e
fonte continuam as da v5.

Referência medida em www.insany.com.br a 1440px (dez/2026): conteúdo até 1600px
com 40px de margem, seções de 80 a 180px de respiro, títulos de 144px com
tracking −6%, grade de 4 colunas assimétrica, moldura de 4px com cartão
arredondado.

## Tokens novos ou alterados

| Token | Antes | Agora |
|---|---|---|
| `--largura-max` | 1200px | 1360px |
| `--margem` (≥1024px) | 48px | 40px |
| `--respiro-m` | — | 56 / 96 / 128px (celular / tablet / desktop), por lado |
| `--respiro-g` | — | 72 / 128 / 180px, por lado |
| `--t-rotulo` | — | 48 → 120px |
| `--tracking-titulo` | −0.025em | −0.035em |
| `--tracking-sub` / `--tracking-texto` | normal | −0.02em / −0.01em |
| `--peso-titulo` | 800 | 700 (o rótulo gigante mantém 800) |

## Componentes

- `.s-secao--ritmo-m` / `--ritmo-g`: respiro médio e grande. Define `--respiro`,
  que o `#raio-x` usa para somar a sobreposição de 56px das Perguntas.
- `.s-rotulo`: palavra gigante com ponto no acento (`.s-rotulo__ponto`).
  É `aria-hidden`; o `h2` ao lado continua sendo o título acessível.
- `.s-cabecalho--split`: a partir de 1024px, rótulo nas colunas 1–2 e
  título + apoio nas colunas 3–4. Abaixo disso, empilhado.
- `.s-moldura`: seção recuada 4px das bordas, com cantos `--raio-m`.
  Usada só nas seções escuras: topo e Contato (e a chamada final das páginas).

## Paleta neutra (rodada 2)

Fundo da página `rgb(245,245,245)`, texto `rgb(10,10,10)`, cartões brancos.
Só o **topo** e o **Contato** são escuros (preto `rgb(10,10,10)` dentro da
moldura de 4px). Todas as outras seções e o rodapé usam a cena `areia`, que
agora é o cinza neutro. A atmosfera animada, as fendas entre seções, as
sombras dos cartões e o efeito de "folha que sobe" de Soluções e Perguntas
saíram. O verde fica só como acento.

## Fonte

IBM Plex Sans (400/500/600), a fonte do manual de marca, no lugar da Nunito.
A Space Mono saiu do projeto: `--fonte-mono` aponta para a Plex, o `legal.css`
usa a Plex e o link do Google Fonts das oito páginas não baixa mais a Space Mono.

## Barra de navegação

Faixa clara de 80px no topo, logo escuro à esquerda, três links no centro e
botão preto "Fale com a gente" à direita. O botão de tema saiu da barra e do
menu do celular: com a paleta neutra, dia e noite ficam iguais.

## Topo

Sem o vídeo 3D. Título grande, linha divisória e, na base, o texto de apoio à
esquerda e os botões à direita. No fundo, três brilhos verdes suaves que se
movem devagar (só `transform`; parados com `prefers-reduced-motion`).

## Como funciona

O roteiro de 9 etapas com câmera e trava de rolagem saiu (HTML, script embutido
e o bloco de câmera de `transicoes-v5.js`). No lugar, `.fluxo`: quatro passos
(Onboarding → Go-to-market → Medição → Otimização) com setas entre eles. No celular, os passos
empilham e a seta aponta para baixo.

## Para quem

Segmentos amplos em abas de texto (sem ícones): Saúde, Serviços profissionais,
Imobiliário e Comércio e serviços locais. As abas ficam numa pílula branca e um
fundo preto desliza até a aba ativa (`assets/js/abas.js`, que mede a posição
com `getBoundingClientRect` e escuta o evento `pq:troca`). A troca automática e
a barra de progresso dentro da aba ativa continuam. O cartão de exemplo é
branco, com rótulo discreto, etiqueta "exemplo" em cinza e o valor em destaque. A foto ocupa a largura toda (21:9 no
desktop, 16:9 no tablet, 4:5 no celular) com um degradê escuro embaixo; o nome
do segmento, a linha de valor e o link ficam sobre ela, embaixo à esquerda, e o
cartão de exemplo embaixo à direita. Os valores `data-alvo`/`data-perfil`
antigos foram mantidos porque o JS troca os painéis pela posição.

## Cabeçalhos divididos

Título e apoio ficam num bloco `.s-cabecalho__texto`, nas colunas 3–4,
centralizado na altura do rótulo gigante. O título desse bloco é menor
(24 → 36px) para o rótulo ser o único elemento grande da seção.

## Resultados (antiga Operação)

Painel de exemplo (`.painel`), últimos 30 dias contra os 30 anteriores. O funil
tem forma de gravata-borboleta: Alcance → Impressões → Cliques → Contatos →
Conversões afunila, e depois da venda abre de novo em Recompra e upsell e
Indicações. Todo indicador mostra a variação (▲/▼ com texto oculto para leitor
de tela); a queda do custo por conversão aparece em verde porque é boa.
Resumo: Investimento, Valor em conversões, Custo por conversão (em destaque) e
Retorno. Embaixo, "Conversando com" Google Ads, Meta Ads, RD Station CRM e
WhatsApp, com pontos verdes trafegando entre eles, e a otimização contínua
(ajustes da semana, variação e horário do último). Os números são ilustrativos
e fecham entre si (R$ 9.800 ÷ 58 = R$ 169; R$ 74.500 ÷ R$ 9.800 = 7,6x; as
variações batem com o período anterior).

## Soluções e O ciclo

Ordem na home: O ciclo vem antes de Soluções (primeiro a crença, depois as
frentes).

Soluções: lista em sanfona (`.solucoes`), sem números: objetivo grande,
produto e uma linha curta, e um botão "+". Ao abrir (uma por vez), a linha vira
um cartão branco e o conteúdo entra em cascata: descrição maior, pílulas e
"Saber mais" para a página da solução.

O ciclo (seção própria logo depois): "Nossa crença é o marketing de fluxos." /
"Onde comunidades, agentes e contextos criam pensando em pessoas, não em
públicos." Abaixo, o gráfico animado (`.crescimento`, `assets/js/crescimento.js`):
uma bolinha quicando deixa o rastro dos arcos, com linha tracejada de meta e
marcas "+ R$" onde entra verba. Cada faixa tem título e descrição, e o desenho
segue a descrição:
- Marketing de anúncios: pico no início e depois esgotamento; não bate a meta
  (um "+ R$" no começo; máximo 56 para meta 60; estabiliza perto de 10, sem zerar).
- Marketing de comunidade: cadência contínua de crescimento, mas não escala
  (sobe devagar e só encosta na meta, 60, no último arco; mais lenta: 9,5 s).
- Comunidade + anúncios: cadência contínua e progressiva, que escala (passa da
  meta no oitavo arco; o último trecho é uma subida que termina no alto, sem
  voltar à base).
Desenhado em SVG 1000×120, roda só com o gráfico na tela, em loop de 7 s com
pausa; com "reduzir movimento" aparece pronto. Conceito inspirado num vídeo do
Instagram, com traço, cor e texto próprios.

## Como funciona: detalhes

Cada cartão inteiro é um botão (sem número nem "+/−"). O painel começa fechado;
clicar abre (deslizando, sem espaço vazio quando fechado), clicar em outra etapa
troca e clicar de novo fecha. O painel mostra só o nome e a explicação. Sem JS,
os quatro painéis aparecem empilhados.

## Raio-X

Removido da home (seção, formulário em etapas, `raiox-wizard.js` e o CSS
dele). Os botões "Solicitar diagnóstico" da home e das páginas de solução levam
ao Contato (`#contato` / `/#contato`). A resposta da dúvida sobre acesso às
contas deixou de citar o Raio-X.

## Botões

Primário sólido, sem degradê nem brilho: preto nas seções claras, branco nas
escuras (`noite`, `cor`), com seta que desliza no hover. Secundário
`.s-btn--contorno` (pílula de contorno). Rótulos: "Solicitar diagnóstico" e
"Falar com um especialista".

## Menu "Soluções"

Na barra (home e páginas de solução), "Soluções" abre um painel com a pergunta
"Qual seu problema hoje?", as quatro soluções (objetivo e produto, sem número)
e "Ver todas as soluções". Abre ao passar
o mouse ou clicar; fecha ao sair, clicar fora ou com Esc (`assets/js/nav.js`).
A barra precisa de `overflow: visible` porque herda `overflow: hidden` do
`.s-painel` na home.

## Tons das páginas de solução

O hero e a chamada final de cada página de solução têm um tom próprio da paleta,
no mesmo estilo (fundo escuro em degradê sutil + brilhos em movimento):
`.tom-atrair` verde floresta com brilho verde da marca; `.tom-converter`
petróleo com brilho verde-água; `.tom-atender` azul-noite com brilho azul;
`.tom-medir` azul profundo com o azul do funil. Os brilhos usam `--brilho` e
`--brilho-2` (padrão: o verde da marca e o verde-água, como na home).

## Altura das seções

A partir de 1024px, toda seção do `<main>` (home, páginas de solução e mapa do
site) tem no mínimo a altura do hero: `--altura-secao` = altura da tela menos a
barra (80px) e a moldura (4px), com o conteúdo centralizado na vertical e
respiro de 64px (48px em telas com até 900px de altura). As seções com mais
conteúdo foram ajustadas para caber nessa altura: foto do "Para quem" com altura
calculada, lista de soluções compacta, gráfico de crescimento em seção própria
("O ciclo", desenhado em 1000×120 para ocupar a largura), foto do contato e
passos das páginas de solução mais justos. Em telas baixas a legenda do gráfico
some. Medido em janelas de 873px e 929px de altura: todas as seções com a mesma
altura do hero. No celular a regra fica desligada.

## Logo

Versões novas do logo só com o nome, mais fortes e mais grossas (contorno da
mesma cor em cada letra, sem mudar o desenho):
`logo-24por7-palavra-forte.svg` ("24" e "7" em #0a0a0a, "por" no verde da marca
#0a7148) para fundos claros e `logo-24por7-palavra-forte-branco.svg` ("24" e
"7" em branco, "por" no verde-neon #00ff9d) para fundos escuros. Usos: barra
(30px de altura), rodapé (40px, junto da apresentação) e chamada final das
páginas de solução (versão branca). O logo gigante no rodapé foi testado e
removido. A versão `palavra-mono-escuro` antiga continua no repositório,
mas não é mais usada.

## Favicon e preview de compartilhamento

Favicon (`assets/brand/favicon.svg`): quadrado preto arredondado com o "24" do
logo forte em branco e um ponto verde-neon, como o ponto final dos títulos.
PNGs gerados a partir dele: `favicon-32.png`, `favicon-64.png`,
`apple-touch-icon.png` (180, fundo preto) e `icone-512.png`. Também nas páginas
de privacidade e exclusão de dados, que não tinham favicon.

Preview (`assets/og-24por7.jpg`, 1200×630): fundo #f5f5f5, logo forte, a frase
do hero com o ponto verde e uma faixa com "agencia24por7.com" e as quatro
frentes. Usado em `og:image` e `twitter:image` das seis páginas, com
`og:image:alt`. A imagem antiga (`og-image-v43.jpg`) continua no repositório,
sem uso. Os PNG e o JPG foram renderizados com o Chrome via Playwright, com a
IBM Plex carregada.

## Texto de apoio em dois tons

Os parágrafos de apoio dos heros e dos cabeçalhos (`.s-apoio`) seguem o padrão
da Insany: 18 → 24px, peso 500, espaçamento justo (sem recuo na primeira
linha, que parecia erro sem um ícone ocupando o espaço); a
primeira frase (até o primeiro ponto ou dois-pontos) em `.s-apoio__forte`, na
cor forte, e o resto esmaecido.

## Contato

Saiu do preto: cartão com moldura em azul-claro platinado (`.tom-platina`,
degradê de rgb(238,243,250) a rgb(212,224,239) com brilho branco e um toque
azul), textos escuros, cartões internos brancos translúcidos e campos com fundo
azulado. Saíram "time online" e "Resposta em horário comercial".

## Celular

Revisão feita com o Chrome via Playwright em 390×844 (iPhone) e 440×956, home e
páginas de solução: sem rolagem lateral, sem erros de JS e **uma seção por
tela** (toda seção do `<main>` com a altura da tela menos a barra, conteúdo
centralizado). Para caber, no celular:
- textos de apoio dos cabeçalhos de seção ficam ocultos (o do hero fica, sem o
  recuo da primeira linha); rótulo gigante a 44px e título a 22px;
- Para quem: foto com altura calculada, sem o cartão de exemplo;
- Como funciona: passos em grade 2×2, sem setas;
- Resultados: grade de 2 colunas sem "Impressões" nem linhas de apoio, variação
  ao lado do número;
- Soluções: linhas mais baixas, sem a linha curta;
- O ciclo: gráfico redesenhado pela largura (mais baixo no celular);
- Dúvidas: todas fechadas, perguntas a 15px;
- Contato: sem foto e sem o título do cartão (o botão de WhatsApp fica sozinho,
  em largura total), campos mais baixos, sem a nota "Só usamos para
  responder você"; o aviso de consentimento fica (LGPD);
- páginas de solução: "Como fazemos" só com número e nome dos passos e as
  pílulas, sem o cartão de dado.
Menu novo e igual nas seis páginas (`.nav__menu-movel` + `#menu-movel`,
`assets/js/nav.js`): painel claro em tela cheia com "Qual seu problema hoje?",
as quatro soluções, os links da home e "Fale com a gente". O menu antigo
(`#menu-cel`) e o script dele saíram. Abaixo de 640px o botão "Fale com a gente"
sai da barra. O mapa do site continua com rolagem, por ser uma lista.

## Para quem (atualização)

Sobre a foto, só dois níveis: nome do segmento e uma linha. Segmentos: Negócios
Locais, Growth B2B, Imobiliário, Varejo e E-commerce e Tech e Digital (foto do
time no notebook; exemplo "34 demonstrações agendadas").

## Rodapé e mapa do site

Rodapé em colunas nas cinco páginas: marca, frase e apresentação da agência;
Soluções (as quatro páginas); Agência (âncoras da home); Contato (WhatsApp,
e-mail, Instagram). Títulos das colunas em Plex 600. Faixa final com © (o script da home
recalcula o ano e mantém "Todos os direitos reservados"), Política de
privacidade, Exclusão de dados e Mapa do site. Razão social e CNPJ ainda não
existem (ver README) e não aparecem. `/mapa-do-site` é a versão para pessoas: três grupos
(Início com as seções da home, Soluções, Institucional), cada link com uma
linha de descrição; o "Mapa do site" do rodapé aponta para ela. `sitemap.xml`
lista as oito páginas para os buscadores; `robots.txt` libera tudo e aponta
para o sitemap.

## Páginas de solução

`/trafego-pago`, `/sites-e-landing-pages`, `/agentes-de-atendimento` e `/crm`,
geradas de um mesmo modelo, com as mesmas folhas de estilo, a barra, o rodapé e
a medição da home (GA4, Google Ads, Pixel e RD Station com carga adiada; o
`noscript` do Pixel fica no `<body>`). Cada uma tem título, descrição, canônica
e Open Graph próprios, JSON-LD `Service` + `FAQPage`, e as seções: hero escuro
(promessa e botões), O que muda (três ganhos), Como fazemos (quatro
passos + incluso + dado de exemplo), No ciclo (régua com as quatro páginas, a
atual marcada com `aria-current`), Dúvidas e chamada final. Sem GSAP. Na home,
cada frente ganhou "Ver a solução". As páginas entram no `lint:html`.

## Dúvidas

Oito perguntas. As quatro novas (acesso às contas, quem decide o que muda,
como acompanhar os resultados, se o agente conversa com os clientes) usam só
fatos que já estavam no site. O JSON-LD `FAQPage` do `<head>` acompanha as oito.

## Transições entre seções

As transições presas à rolagem da v5 saíram, porque escondiam conteúdo quando a
rolagem parava no meio ou pulava (âncora, recarregar no meio, rolagem rápida):

- cortinas: `cortina()` não insere mais a placa na página (e `.cortina` está oculta);
- grade de quadrados do Contato (`.grade-cena`) e fendas: ocultas;
- recuo da seção anterior (`recuar()` e os `scale: 0.95 / opacity: 0.5` de
  Operação e Raio-X): removidos;
- `cena()`: toca uma vez e não zera mais ao sair da tela;
- rede de segurança (`conferirCenas` / `conferir`): além de tocar a cena que
  está na tela, mostra pronta qualquer cena que já ficou para trás sem tocar.

A passagem entre seções agora é só a rolagem natural; as entradas de conteúdo
(título por palavra, cartões subindo, números contando) continuam. Teste: 12
saltos de rolagem aleatórios, nenhum bloco de conteúdo com opacidade abaixo de
0,3 na tela.

## Textos

Um título curto e no máximo uma linha de apoio por seção, falando do valor
para o cliente. Nenhum número novo foi inventado: os fatos são os mesmos da v5
(resposta em 48 horas úteis, anúncios no ar em uma semana, verba só com o ok
do cliente).

## Onde está aplicado

| Seção | Rótulo | Cabeçalho dividido | Ritmo | Moldura |
|---|---|---|---|---|
| Topo | — | — | — | sim (escuro) |
| Para quem | Para quem. | sim | m | — |
| Como funciona | Como funciona. | sim | m | — |
| Operação | Operação. | sim | — | — |
| Soluções | Soluções. | sim | m | — |
| Raio-X | — | — | g | — |
| Perguntas | Dúvidas. | — (já é 2 colunas) | — | — |
| Contato | Contato. | sim | g | sim (escuro) |
