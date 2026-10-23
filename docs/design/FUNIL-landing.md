# FUNIL-landing.md · 24por7 · funil no card "Sites e landing pages"

Prévia aprovada pelo dono: https://claude.ai/artifact/QbKc5Z4fHZCZPggfc7T1Lp
Depende da 24K-90 (transições v5) estar na `main`: usa o mesmo GSAP + ScrollTrigger.

## O que muda
O mini-UI do card 02 de Soluções ("Sites e landing pages") deixa de ser "landing page · hoje / barra vazia / formulários +38%"
e vira uma landing page em miniatura com um funil dentro:
- moldura de navegador (três pontos, barra "sua página", selo exemplo);
- funil: visitas 1.240 → WhatsApp 186 → conversas 92 → agendados 38 (a última faixa em verde cheio);
- rodapé: conversão da página 3,1% (38 ÷ 1.240).
Desenhado em HTML/CSS (sem imagem). Ao entrar na tela, descendo ou subindo, as faixas crescem e os números contam.
Sem JS ou com "reduzir movimento": aparece pronto, com os números finais.

## Mudanças no index.html (uma a uma, sem reescrever o arquivo)
1. Carregar `assets/css/funil.css` **depois** de `assets/css/cenas-v5.css`.
2. Carregar `assets/js/funil.js` **depois** de `assets/js/transicoes-v5.js`.
3. No card 02 de Soluções, trocar o bloco `<div class="mini">…</div>` inteiro (o que tem "landing page", "hoje", `mini__campo`, "formulários", "+ 38%")
   pelo conteúdo de `docs/design/funil-card.html`. O resto do card (selo, "02 · converter", título, texto, link) não muda.

## Não mexer
Os outros três cards, os links, fotos, formulário, GA4 e Pixel.

## Teste
`node tests/rolagem/teste-funil.mjs <url>` no servidor local e no preview (36 verificações: desktop 1440, notebook 1280, celular 390;
normal, reduzir movimento e sem JS; descendo e subindo). E o `teste-rolagem.mjs` da 24K-90 de novo, para garantir que nada regrediu.
