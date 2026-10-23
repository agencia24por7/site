# TRANSICOES-v5.md · 24por7 · composição v5.6

Aprovada pelo dono em 21/10/2026. Referência viva: https://claude.ai/artifact/TwUg316HvPq3xXkDuzg3E8
(cópia em `docs/design/composicao-v5-0.html`; as fotos dessa cópia são antigas, **as do repositório valem**).

## 1. Gramática (cada tipo significa sempre a mesma coisa)

| Tipo | Sentido | Onde |
|---|---|---|
| Linha que abre | entrada numa cena nova | Topo → Para quem (pulso) · Como funciona → Operação (fenda do terminal) |
| Cortina lateral | troca de assunto | Para quem → Como funciona |
| Folha que sobe | continuação | Operação → Soluções |
| Grade que se desfaz | fechamento | Soluções → Contato |
| Título por palavra | assinatura | todos os H1/H2 |
| Texto que se decodifica | só no terminal | ações do log da Operação |

Timing único: 0,9 s · `expo.out` · 70 ms entre elementos. Fronteiras ligadas à rolagem (scrub) andam e voltam com o dedo.
Conteúdo toca ao entrar, descendo ou subindo, e só zera quando sai inteiro da tela.

## 2. Cenas

Topo `noite` (azul-noite + Sinais) → Para quem `areia` → Como funciona `petroleo` → Operação `terminal` → Soluções `areia` → Contato `cor` → rodapé `rodape`.
A `areia` (Para quem e Soluções) é clara nos dois temas, por decisão do dono. Contraste AA medido em todos os textos, nos dois temas.

### Regra de carregamento (v5.1): conteúdo primeiro
- A primeira tela aparece pronta e parada: nada some enquanto a página carrega. O título do topo toca por palavra só quando você volta ao topo vindo de baixo.
- Nenhuma animação "apaga" conteúdo que está na tela: no Como funciona travado, as 9 etapas ficam legíveis o tempo todo; a atual ganha destaque e as já vistas ganham o acento.
- As fronteiras terminam antes do meio da tela; títulos, cards e o log começam a entrar assim que aparecem na borda de baixo.
- O terminal nunca fica vazio: as linhas ficam na fila, esmaecidas, e cada uma processa e decodifica a ação.
- O menu usa vidro escuro constante, legível sobre cenas claras e escuras.
- A cena anterior só recua no desktop, e só depois que o texto dela saiu da altura de leitura. No celular as seções são altas e nada esmaece.
- Rede de segurança: quando a rolagem para ou a página se recalcula (fonte que chegou, giro de tela, voltar pelo histórico, recarregar no meio), toda cena que está na tela e ainda parada no início é tocada.

## 3. Celular × desktop (diferentes de propósito)

- Como funciona no desktop (≥ 1024 px, roteiro radial): **câmera sobre o mapa**. A seção trava inteira na tela (altura da janela, do título ao rodapé dela) e não desce mais; quem se move é a câmera, dentro dela: visão geral → etapas 01 a 09 → visão geral, guiada pela rolagem, com parada suave em cada etapa e o contador "03 / 09" ao lado do título. Nos dois sentidos. Depois da visão geral final a seção solta e a fenda do terminal abre a Operação.
- Resposta à rolagem (v5.3): as fronteiras seguem a rolagem com 0,15 s de atraso; a câmera segue o alvo em ~80 ms, sem criar animação a cada quadro; sem "ímã" nas paradas (ele puxava a rolagem de volta em quem passava rápido). As cenas sentem a velocidade: rolando rápido, o conteúdo entra mais depressa; muito rápido, já entra pronto. Depois de um quadro lento, as animações vão direto ao ponto certo (não congelam). Enquanto a página rola, os pulsos do fundo pausam; a atmosfera fixa é uma camada própria.
- Orçamento de desempenho (v5.4), medido numa tela Retina (densidade 2): o desfoque de fundo (backdrop-filter) dobrava o tempo de cada quadro na rolagem. Ele fica só no menu; os painéis das cenas ganham fundo mais denso (as cenas já são superfícies sólidas, o desfoque não aparecia). As passagens entre cenas usam cortinas movidas só por transform (antes era clip-path, que redesenha a seção inteira a cada quadro). Cada cena só repinta dentro dela (`contain: paint`). Depois do carregamento, as fotos são baixadas e decodificadas no tempo livre: rolando rápido, nenhuma aparece em branco.
- Largura que muda depois de abrir (v5.5): se a página abre estreita e a janela alarga (painel do app, janela redimensionada, tablet girando), a trava do Como funciona nasce depois das cenas de baixo. Ela tem prioridade de medição (`refreshPriority`) e as cenas são reordenadas (`ScrollTrigger.sort()`) antes de recalcular; sem isso, Operação, Soluções e Contato ficavam com posições antigas e o conteúdo escondido.
- Fechamento do Contato (v5.6): a onda verde da grade voltou. Cada quadrado acende em verde e some; o verde é uma camada própria animada só por opacidade e o quadrado só por transform (sem repintar).
- Como funciona no celular e no tablet: lista em que cada etapa acende ao entrar e apaga ao sair. Recria sozinho ao girar a tela.
- Grade do Contato: quadrados de 88 px no desktop, 64 px no celular.
- Sem GSAP, sem JS ou com "reduzir movimento": a página aparece inteira e parada.
- Fundo de Sinais: pulsos só no desktop com mouse. No celular e em telas de toque, a grade fica parada (os pulsos sob o vidro desfocado custam bateria e dão tranco).
- Links do menu: rolagem própria (não a nativa), que acompanha o alvo a cada quadro e mantém as cenas sincronizadas; cede ao dedo ou à roda.

## 4. Mudanças no index.html (o Orca aplica uma a uma, sem reescrever o arquivo)

1. `<head>`, logo após `<meta charset>`: decidir o tema antes da primeira pintura.
   `<script>(function(){var h=new Date().getHours();document.documentElement.dataset.tema=(h>=6&&h<18)?"dia":"noite";})();</script>`
2. Carregar `assets/css/cenas-v5.css` **depois** de `composicao.css`.
3. Antes de `</body>`, nesta ordem, depois do JS inline que já existe:
   `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`, `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`, `assets/js/transicoes-v5.js`.
   Conferir a CSP do `firebase.json`: `script-src` precisa aceitar `https://cdnjs.cloudflare.com`.
4. Dentro de `.s-atmosfera`, antes das formas:
   `<span class="trama trama--rede"></span><span class="trama trama--sinais"><i></i><i></i><i></i><i></i><i></i><i></i></span>`
5. Ordem das seções: `#para-quem` passa para logo depois de `#topo`. Atributos: `#topo data-cena="noite"`, `#para-quem data-cena="areia"`, `#como-funciona data-cena="petroleo"`, `#operacao data-cena="terminal"`, `#solucoes data-cena="areia"`, `#contato data-cena="cor"`, `<footer data-cena="rodape">`.
6. Fendas, irmãs das seções:
   - imediatamente antes de `#para-quem`: `<div class="fenda fenda--pulso" aria-hidden="true"><span class="fenda__linha"></span></div>`
   - imediatamente antes de `#operacao`: `<div class="fenda fenda--terminal" aria-hidden="true"><span class="fenda__linha"></span><span class="fenda__texto">carregando operação de hoje</span></div>`
7. Primeiro filho de `#contato`: `<div class="grade-cena" aria-hidden="true"></div>`.
8. Como funciona, depois do bloco do palco (`.roteiro__palco`): `<div class="roteiro__progresso" aria-hidden="true">` com 9 `<i></i>` e `</div>`.
9. Menu: novo primeiro link `<a class="s-btn s-btn--link" href="#para-quem">Para quem</a>`. Ordem: Para quem, Como funciona, Tráfego pago, Sites, Agentes, CRM, Contato.
10. JS inline do roteiro: trocar `raiz.classList.toggle('roteiro--radial', radial);` por
    `var antes = raiz.classList.contains('roteiro--radial'); raiz.classList.toggle('roteiro--radial', radial); if (antes !== radial) raiz.dispatchEvent(new CustomEvent('roteiro:mudou'));`
11. JS inline do Para quem:
    - no fim de `mostrar(n)`: `raiz.dispatchEvent(new CustomEvent('pq:troca', { detail: n }));`
    - no lugar do `ligar();` final: `if (window.IntersectionObserver) { new IntersectionObserver(function (e) { if (e[0].isIntersecting) { ligar(); } else { clearInterval(timer); } }, { threshold: 0.35 }).observe(raiz); } else { ligar(); }`
12. Primeira foto do Para quem: `loading="lazy"` vira `fetchpriority="high"` (ela agora fica logo abaixo do topo).
13. Copy do Contato ("humano / sem robô" fica só no botão do topo):
    - parágrafo do cabeçalho: "Conte como está hoje. A gente responde com o próximo passo."
    - parágrafo do painel: "Sua mensagem chega para quem cuida da estratégia. Respondemos em horário comercial."
    - botão do painel: "Chamar no WhatsApp" (mesmo `href` wa.me; `aria-label` "Chamar no WhatsApp").

14. design-check: teto `clicaveisNav` de 9 para 10 (o menu ganhou "Para quem"). Decisão padrão aceita pelo dono em 21/10; se o design-check usar outro nome para o teto, ajustar o equivalente e citar no PR.

**Não mexer:** fotos e vídeo, links wa.me, `#lead-form` e o envio em `functions/`, GA4, Pixel, og-image.

## 5. Teste obrigatório

`node tests/rolagem/teste-rolagem.mjs <url>` no servidor local e de novo no preview do PR. Cola o resumo no PR. Qualquer falha bloqueia.
