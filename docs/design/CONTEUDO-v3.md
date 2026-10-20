# Conteúdo aprovado · site 24por7 · v4.3 (composição final)

Fonte da verdade dos textos. Nenhum texto entra no site que não esteja aqui, com esta grafia. Substitui a v2 por inteiro. Aprovado com a composição v3 em 18/10/2026; ordem, topo e Como funciona revistos na v4.3 em 19/10/2026.

Regras: marca escrita **24por7**; sem travessão; tom de parceiro; todo número é fictício e leva a tag "exemplo"; H2 até 8 palavras; parágrafo até 22; até 3 bullets.

## Nav (desktop ≥ 1024: seis links na ordem da página; abaixo disso: marca, tema, WhatsApp e o menu)

| Elemento | Texto / destino |
|---|---|
| Marca | `assets/brand/logo-24por7-horizontal.svg` (tema dia: `-dia.svg`), alt "24por7", 46 px (40 no mobile) |
| Links | Como funciona (#como-funciona) · Tráfego pago (#solucoes) · Sites (#solucoes) · Agentes (#solucoes) · CRM (#solucoes) · Contato (#contato) |
| Botão tema | aria-label "Trocar para o tema noite" / "Trocar para o tema dia" |
| CTA | WhatsApp (href wa.me, mensagem padrão) |

## 1 · Topo (id="topo", uma tela: texto à esquerda, 3D à direita; no celular, texto em cima)

| Elemento | Texto |
|---|---|
| Tag acento | Agência de mídia AI‑native |
| H1 (tamanho display) | Seu negócio no mapa de quem procura. |
| Parágrafo | Agentes de IA acompanham seus anúncios 24 horas por dia e otimizam as campanhas. Nossos especialistas validam cada mudança de estratégia. |
| Primário | Falar com um humano (wa.me, mensagem padrão) · aria-label "Falar com um humano no WhatsApp" |
| Link | Ver como funciona (#como-funciona) |
| Vídeo | pin-loop.webm + pin-loop.mp4, poster pin-capa.webp, muted loop playsinline, 3:4, object-position 50% 40%; aria-label "Miniatura 3D de uma clínica surgindo sobre o mapa". No desktop a altura acompanha a tela para a seção caber na primeira dobra. |

## 2 · Como funciona (id="como-funciona", roteiro de 9 etapas em volta do negócio)

H2 "Como funciona" · parágrafo "Do diagnóstico ao crescimento, cada etapa gira em torno do seu negócio." (cabeçalho centralizado). Centro do roteiro: selo `negocio` + "Seu negócio" (decorativo, aria-hidden). Cada etapa: selo, número mono, H3, texto. As etapas são um `<ol>` no HTML. Radial a partir de escala 0,9 (container ≥ 1080 px), lista vertical abaixo disso. Os selos das frentes repetem os de Soluções, para a mesma frente ter o mesmo ícone.

| # | Selo | H3 | Texto |
|---|---|---|---|
| 01 | diagnostico | Diagnóstico | Entendemos seu negócio, seu público e de onde você parte. |
| 02 | decide | Estratégia combinada | Definimos para quem falar, a mensagem e os limites de verba. |
| 03 | atrair | Anúncios | Campanhas no Google e no Instagram para quem já está procurando. |
| 04 | converter | Página certa | Quem clica chega numa página feita para a sua empresa, com as informações que o cliente procura. |
| 05 | conversa | Direto no WhatsApp | Cada clique cai na sua conversa, testado antes de ir ao ar. |
| 06 | atender | Agente de atendimento | Responde na hora e marca o horário, até de madrugada. |
| 07 | organizar | CRM | Cada contato com origem, situação e próximo passo no RD Station. |
| 08 | le | Leitura diária | O agente lê os números todo dia e um especialista valida cada ajuste. |
| 09 | crescer | Crescimento | Mais verba no que funciona, no ritmo que sua equipe consegue atender. |

## 3 · Operação (id="operacao", seção com véu)

Igual à v2: H2 "A estratégia é lida, calculada e decidida todos os dias.", parágrafo, feed de 5 linhas em Space Mono, linha 4 viva.

## 4 · Soluções (id="solucoes", quatro cards de feature com mini-UI, mesma estrutura)

Cada card: selo · moldura do mini-UI (altura fixa) · rótulo mono · H3 · texto · link. O mini-UI é um painel forte com 3 linhas: status + horário, uma linha de conteúdo, uma linha de resultado. Nada quebra linha e nada sai da moldura; a barra e o campo ocupam a largura toda. 4 colunas a partir de 1280, 2 colunas entre 768 e 1279.

| Card | Selo | Mini-UI (linha 1 · 2 · 3) | Rótulo | H3 | Texto | Link |
|---|---|---|---|---|---|---|
| 1 | atrair | status "google ads" + "04:12" · "custo por lead" + "312 → 208" (acento) · barra de progresso 62% | 01 · atrair | Tráfego pago | Anúncios que melhoram sozinhos, todos os dias, dentro dos limites combinados. | Conversar sobre Ads |
| 2 | converter | status "landing page" + "hoje" · campo de formulário vazio · "formulários" + "+ 38%" (acento) | 02 · converter | Sites e landing pages | Página pensada para o anúncio que chega nela. | Conversar sobre sites |
| 3 | atender | status "atendimento" + "22:40" · bolha "Tem horário amanhã?" · bolha do agente "Tem: 9h ou 10h30." | 03 · atender | Agentes de atendimento | Respondem, qualificam e agendam, dia e noite. | Conversar sobre agentes |
| 4 | organizar | status "crm" + "pipeline" · "Clínica Horizonte" + tag acento "proposta" · "Oficina do Paulo" + tag "contato" | 04 · organizar | CRM · RD Station | Os dados voltam para os anúncios e o ciclo recomeça. | Conversar sobre CRM |

Abaixo da grade, centralizado: "Quer as quatro frentes juntas? Montar minha operação". H2 e parágrafo iguais.

## 5 · Para quem (id="para-quem", faixa de respiro, seletor com rotação)

H2 "Para quem vive de agenda, balcão e WhatsApp." · parágrafo "Como é o seu negócio?". Lista à esquerda (botões role="tab", um ativo), à direita a foto 4:5 do perfil com a **notificação pequena no pé, dentro da foto** (status + tag "exemplo" na mesma linha; uma frase em --t-pequeno; fundo 72% do --fundo com blur) e o texto. Rotação automática a cada 6 s com linha de progresso; clique vai para o perfil e reinicia; hover/foco pausa; reduzir-movimento desliga. Transição 280 ms, cubic-bezier(.25, 1, .5, 1).

| Perfil | Foto (assets/fotos/v3/) | Status | Notificação | H3 | Texto | Link |
|---|---|---|---|---|---|---|
| clinica | 03-clinica-recepcao.webp | agenda desta semana | 18 consultas confirmadas pelo agente | Clínicas e consultórios | Agenda cheia vinda do anúncio certo, com atendimento que confirma sozinho. | Conversar sobre clínicas |
| escritorio | 01-escritorio-fim-de-dia.webp | leads qualificados | 7 reuniões marcadas, 0 curiosos | Escritórios e serviços | Leads qualificados antes de chegar na sua mesa. O agente filtra, o especialista valida. | Conversar sobre escritórios |
| liberal | 06-cliente-lendo-relatorio.webp | relatório da semana | custo por contato caiu 23% | Profissionais liberais | O relatório chega no WhatsApp, em linguagem simples: o que foi feito e por quê. | Conversar sobre profissionais |
| local | 09-grafica.webp | no mapa de quem procura | 12 contatos a menos de 3 km | Negócios locais | No mapa de quem está perto e procurando agora. Anúncio no raio certo, na hora certa. | Conversar sobre negócios |

## 6 · Contato (id="contato", dois painéis da mesma altura)

| Elemento | Texto |
|---|---|
| H2 | Quer ver o que os agentes têm a dizer sobre a sua conta? |
| Parágrafo | Uma pessoa do nosso time responde. Sem robô na primeira conversa. |
| Painel "quem" | foto `assets/fotos/v3/cards/08-time-mesa.webp` em cima · alt "Duas pessoas do time 24por7 analisando uma campanha no notebook" · status "time online" · H3 "Quem valida a estratégia é quem responde você." · "Uma pessoa do time lê sua mensagem e responde em horário comercial. Sem robô na primeira conversa." · primário "Falar com um humano" |
| Formulário | igual à v2 (Nome, WhatsApp, E-mail, ajuda, submit secundário "Deixar meu contato", aviso com link da Política) |

## Rodapé

Marca `logo-24por7-horizontal-mono-branco.svg` (32 px), tagline "Sua mídia paga trabalhando enquanto você dorme.", links WhatsApp · contato@agencia24por7.com · @sou24por7 · Política de privacidade · Exclusão de dados, "© 2026 Agência 24por7".

## O que sai em relação à v4.2

- O tríptico do topo (os dois cartões laterais, inclusive o avatar "Bruno valida hoje"), o status "agente online" e os atalhos de produto.
- A seção Promessa separada: o texto e o CTA dela entraram no topo; o H2 virou a tag "Agência de mídia AI‑native".
- O Como funciona em três colunas (le, decide, valida): o roteiro de 9 etapas ocupa o lugar e o nome.
- O H2 "Feito para quem atende gente." (frase genérica, sem identidade). Entra "Para quem vive de agenda, balcão e WhatsApp."

## O que sai em relação à v2

- O hero de duas colunas (texto + painel 3D com card). Vira hero do 3D (tríptico) + seção Promessa.
- O painel do 3D com legenda sobreposta. Nada sobrepõe o vídeo.
- A foto da clínica em Soluções (vai para "Para quem"). Soluções fica com quatro painéis iguais.
- A foto da cliente em Como funciona (vai para "Para quem"). Como funciona fica em três colunas.
- A foto do especialista em paisagem no Contato (vira avatar no card de validação; o Contato usa a foto do time).

