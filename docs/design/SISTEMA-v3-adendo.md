# SISTEMA.md · adendo v3 (anexar ao fim do SISTEMA.md)

## 11. Composição v3: o que mudou e por quê

A v2 tinha sistema sem direção de arte: 3D preso num painel, colunas de alturas diferentes, fotos tratadas para o feed, menu genérico. A v3 corrige com cinco princípios:

1. **O 3D é protagonista.** O topo ocupa uma tela: texto à esquerda, 3D à direita na altura da tela (v4.3; antes, tríptico). Nada sobrepõe o vídeo.
2. **Toda linha de colunas termina na mesma altura.** Soluções: quatro painéis iguais. Para quem: quatro cards iguais. Como funciona: roteiro de 9 etapas em volta de "Seu negócio". Contato: dois painéis esticados (align-items: stretch).
3. **Pessoas reais, na luz da página.** Pele intacta; só as sombras esfriam para petróleo (12 a 14%). Nunca dessaturar rosto. Toda foto nova é gerada com uma foto original como referência de estilo e com pessoa diferente. Recorte 16:10 com o rosto no terço superior. **Um gesto só entra no quadro com o objeto do gesto** (quem aponta, aponta para algo visível). **Legenda nunca sobre rosto; foto nunca atrás de texto.**
4. **Ícones em selo de vidro, sem cor.** Componentes "selo / *" no Figma; no site, `.s-selo` + SVG de `assets/brand/selos/` com stroke currentColor. O verde fica nos acentos (status, tags, anel da marca), não nos ícones.
5. **Atmosfera com ar.** Gradiente verde-água → petróleo (nunca uma cor chapada), três luzes (menta, areia quente, água), névoas brancas entre os tons, três formas orgânicas de vidro girando devagar, grão reduzido. Contraponto ao verde vem de três fontes: quente (areia), branco (névoa) e vazio (160 px entre seções no desktop: `--secao-y` é o vão entre duas seções e cada `.s-secao` leva metade de cada lado; 112 no tablet, 80 no celular). Decisão de marca: **verde contínuo**, sem faixas azuis no tema dia.

## 12. Componentes novos (v3)

| Classe | Uso |
|---|---|
| `.s-atmosfera__forma--1/2/3` | as três formas de vidro, filhas de `.s-atmosfera` |
| `.s-secao--respiro` | faixa clara e quente; UMA por página (hoje: Para quem) |
| `.s-selo` | tile de vidro 48×48 com placa deslocada; SVG dentro |
| `.s-foto-card` / `__img` | foto 16:10 em card com selo sobrepondo o canto, fora do recorte |
| `.s-atalhos` | pílulas de produto; fora da página desde a v4.3 (o menu cobre o celular) |
| `.s-marca` / `__img` | logotipo; 46 px desktop, 40 mobile |
| `composicao.css` | layout da página (nav, topo, roteiro, feed, quatro + mini, pq2, quem, rodape) |

## 13. Tetos (atualização)

clicaveisNav: 9 (logo, 6 links, tema, WhatsApp). clicaveisCorpo: 12 (topo 2, soluções 5, contato 2; o roteiro não tem clicáveis). Fundos: 10. Os demais tetos continuam.


## 14. Composição v4.3 (19/10/2026)

| Classe | Uso |
|---|---|
| `.topo` / `__grade` / `__texto` / `__acoes` / `__video` | topo de uma tela; o vídeo calcula a altura pela tela no desktop |
| `.roteiro` / `__palco` / `__tela` / `__painel` / `__fios` / `__centro` / `__lista` / `__etapa` / `__cartao` / `__num` | Como funciona; `.roteiro--radial` liga o palco só com escala ≥ 0,9 |
| tokens `--roteiro-largura`, `--roteiro-altura`, `--roteiro-cartao`, `--unidade-palco` | o palco e as coordenadas (números sem unidade × `--unidade-palco`, para não haver px fora de tokens.css) |
| selos `diagnostico`, `conversa`, `crescer`, `negocio` | novos, para o roteiro; entram na prancha "Selos de vidro" do Figma |

**Regra aprendida:** seletor de card sempre com filho direto (`.quatro > .s-painel`). O mini-UI também é `.s-painel`; com seletor descendente ele virava coluna flex e o conteúdo encolhia (barra com 0 px, campo com 2 px, CRM fora da moldura).
