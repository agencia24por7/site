#!/usr/bin/env bash
# =====================================================================
# instalar-copy-v3.sh · 24por7 · copy v3.1 (regra de 20/10: agente / especialista / cliente)
# v3.1 (26/10): Raio-X e Perguntas saíram daqui; essas seções já nascem com o texto final na 24K-95.
# v3.3 (26/10): CTA aceita target/rel/aria-label e os preserva no link do WhatsApp.
# v3.2 (26/10): CTA re-localizado depois das trocas (corrige corte errado do v3.1); parágrafo do topo troca 3x (p, meta description, og:description); CTA do topo aceita o zap-hero com wa.me e preserva id + link.
# Issue: 24K-88. Aplica as trocas de copy no index.html (e no CONTEUDO.md,
# se existir) SEM reescrever os arquivos: só busca-e-substitui exato.
#
# Regras:
#   - roda na raiz do repositório agencia24por7/site, numa branch nova
#   - se qualquer trecho obrigatório não for encontrado exatamente
#     o número de vezes esperado, NÃO escreve nada e lista o que faltou
#   - trava contra segunda execução (docs/copy/COPY-v3-de-para.md)
#   - não toca em CSS, JS, fotos, vídeo, links wa.me, formulário, GA4, Pixel
# =====================================================================
set -euo pipefail

if [ ! -f index.html ]; then echo "ERRO: rode na raiz do repositório (index.html não encontrado)."; exit 1; fi
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then echo "ERRO: isto não é um repositório git."; exit 1; fi
if [ "$(git branch --show-current)" = "main" ]; then echo "ERRO: você está na main. Crie a branch copy-24k-88 antes."; exit 1; fi
if [ -f docs/copy/COPY-v3-de-para.md ]; then echo "ERRO: a copy v3 já foi aplicada neste repositório (docs/copy/COPY-v3-de-para.md existe)."; exit 1; fi
command -v python3 >/dev/null || { echo "ERRO: python3 não encontrado."; exit 1; }

python3 - <<'PYEOF'
import json, re, html, sys, os, datetime

TROCAS = json.loads(r"""[
 {
  "onde": "title",
  "antes": "<title>24por7 · prévia fiel: site no ar + menu (#38) + Raio-X e Perguntas</title>",
  "depois": "<title>24por7 · Anúncios, atendimento e CRM com agentes de IA</title>",
  "vezes": 1,
  "opcional": true
 },
 {
  "onde": "nav desktop · novo link Raio-X",
  "antes": "<a class=\"s-btn s-btn--link\" href=\"#solucoes\">CRM</a>\n        <a class=\"s-btn s-btn--link\" href=\"#contato\">Contato</a>",
  "depois": "<a class=\"s-btn s-btn--link\" href=\"#solucoes\">CRM</a>\n        <a class=\"s-btn s-btn--link\" href=\"#raio-x\">Raio-X</a>\n        <a class=\"s-btn s-btn--link\" href=\"#contato\">Contato</a>",
  "vezes": 1,
  "opcional": true
 },
 {
  "onde": "menu celular · novo link Raio-X",
  "antes": "        <a class=\"menu-cel__item\" href=\"#solucoes\">CRM</a>\n      </div>\n      <a class=\"menu-cel__item\" href=\"#contato\">Contato</a>",
  "depois": "        <a class=\"menu-cel__item\" href=\"#solucoes\">CRM</a>\n      </div>\n      <a class=\"menu-cel__item\" href=\"#raio-x\">Raio-X</a>\n      <a class=\"menu-cel__item\" href=\"#contato\">Contato</a>",
  "vezes": 1,
  "opcional": true
 },
 {
  "onde": "topo · etiqueta",
  "antes": "Agência de mídia AI&#8209;native",
  "depois": "IA com supervisão humana",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "topo · parágrafo (p + meta description + og:description)",
  "antes": "Agentes de IA acompanham seus anúncios 24 horas por dia e otimizam as campanhas. Nossos especialistas validam cada mudança de estratégia.",
  "depois": "Agentes de IA olham seus anúncios 24 horas por dia, 7 dias por semana. Ajuste dentro do combinado fica com o agente, mudança de estratégia passa por um especialista e mais verba só entra com o seu ok.",
  "vezes": 3,
  "opcional": false
 },
 {
  "onde": "para quem · clínicas · texto",
  "antes": "Agenda cheia vinda do anúncio certo, com atendimento que confirma sozinho.",
  "depois": "O agente confirma a consulta na véspera e remarca quem desmarcou. Sua recepção cuida de quem está na sala.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · clínicas · botão",
  "antes": "Conversar sobre clínicas</a>",
  "depois": "Falar sobre a minha clínica</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · escritórios · rótulo do card",
  "antes": "leads qualificados<span class=\"pq2__exemplo\">",
  "depois": "contatos qualificados<span class=\"pq2__exemplo\">",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · escritórios · texto",
  "antes": "Leads qualificados antes de chegar na sua mesa. O agente filtra, o especialista valida.",
  "depois": "O agente faz as perguntas certas antes da reunião. Curioso não chega na sua agenda.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · escritórios · botão",
  "antes": "Conversar sobre escritórios</a>",
  "depois": "Falar sobre o meu escritório</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · liberais · texto",
  "antes": "O relatório chega no WhatsApp, em linguagem simples: o que foi feito e por quê.",
  "depois": "Você não abre painel nenhum. Toda semana, o relatório chega no WhatsApp dizendo o que mudou no custo por contato e por quê.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · liberais · botão",
  "antes": "Conversar sobre profissionais</a>",
  "depois": "Falar sobre a minha agenda</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · locais · rótulo do card",
  "antes": "no mapa de quem procura<span class=\"pq2__exemplo\">",
  "depois": "perto e procurando<span class=\"pq2__exemplo\">",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · locais · texto",
  "antes": "No mapa de quem está perto e procurando agora. Anúncio no raio certo, na hora certa.",
  "depois": "Seu anúncio aparece para quem está a poucos quilômetros e procurando agora.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "para quem · locais · botão",
  "antes": "Conversar sobre negócios</a>",
  "depois": "Falar sobre o meu ponto</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "como funciona · subtítulo",
  "antes": "Do diagnóstico ao crescimento, cada etapa gira em torno do seu negócio.",
  "depois": "A gente cuida do caminho até o contato chegar no seu WhatsApp. A venda é com você.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 01",
  "antes": "Entendemos seu negócio, seu público e de onde você parte.",
  "depois": "Primeiro a gente quer saber quanto te custa um cliente hoje.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 02",
  "antes": "Definimos para quem falar, a mensagem e os limites de verba.",
  "depois": "Combinamos o teto de verba e o que o agente pode mudar sem perguntar.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 03",
  "antes": "Campanhas no Google e no Instagram para quem já está procurando.",
  "depois": "Google para quem está procurando. Instagram para quem ainda não sabe que precisa.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 04",
  "antes": "Quem clica chega numa página feita para a sua empresa, com as informações que o cliente procura.",
  "depois": "O anúncio leva a uma página feita para ele, com o que o cliente quer saber antes de chamar.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 05",
  "antes": "Cada clique cai na sua conversa, testado antes de ir ao ar.",
  "depois": "O botão da página abre o seu WhatsApp. A gente testa cada um antes de ligar.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 06",
  "antes": "Responde na hora e marca o horário, até de madrugada.",
  "depois": "Responde em segundos e agenda na hora. Mesmo às 3 da manhã.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 07",
  "antes": "Cada contato com origem, situação e próximo passo no RD Station.",
  "depois": "Você sabe de qual anúncio veio cada contato e em que pé ele está.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 08",
  "antes": "O agente lê os números todo dia e um especialista valida cada ajuste.",
  "depois": "Todo dia o agente lê os números. O que cabe no combinado, ele ajusta. O que muda a estratégia, ele leva a um especialista.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "etapa 09",
  "antes": "Mais verba no que funciona, no ritmo que sua equipe consegue atender.",
  "depois": "Quando funciona, a gente propõe subir a verba. Você decide, no ritmo que a sua equipe dá conta de atender.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · H2",
  "antes": "A estratégia é lida, calculada e decidida todos os dias.",
  "depois": "Um dia de trabalho do agente, hora a hora.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · subtítulo",
  "antes": "O agente lê o relatório, ajusta o que cabe na estratégia combinada e manda para um especialista validar antes de entrar no ar.",
  "depois": "O que cabe no combinado, o agente ajusta e registra. O que muda a estratégia, um especialista decide. Mais verba, só com o seu ok.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 04:12 evento",
  "antes": "custo por lead qualificado 312 → 208",
  "depois": "custo por contato qualificado 312 → 208",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 04:12 ação",
  "antes": "<span class=\"feed__acao\">verba realocada</span>",
  "depois": "<span class=\"feed__acao\">verba realocada no combinado</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 09:30 evento",
  "antes": "3% dos leads sem origem",
  "depois": "3% dos contatos sem origem",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 11:47 evento",
  "antes": "Conquista bate a meta pelo 3º dia",
  "depois": "campanha Conquista bate a meta pelo 3º dia",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 11:47 ação",
  "antes": "pedido de verba enviado",
  "depois": "pedido de verba enviado para o cliente",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "operação · 23:58 ação",
  "antes": "2 reports enviados",
  "depois": "2 relatórios enviados",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · H2",
  "antes": "Uma operação inteira, do anúncio ao CRM.",
  "depois": "Quatro frentes, uma passando o contato para a outra.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · subtítulo",
  "antes": "Quatro frentes que se conversam. Comece por etapas ou monte toda sua estrutura de uma vez.",
  "depois": "Dá para começar por uma. Quando fizer sentido, junte as quatro.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · card ads · selo exemplo",
  "antes": "<span class=\"s-status\">google ads</span><span class=\"s-legenda\">04:12</span>",
  "depois": "<span class=\"s-status\">google ads</span><span class=\"s-tag s-tag--exemplo\">exemplo</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · card agentes · selo exemplo",
  "antes": "<span class=\"s-status\">atendimento</span><span class=\"s-legenda\">22:40</span>",
  "depois": "<span class=\"s-status\">atendimento</span><span class=\"s-tag s-tag--exemplo\">exemplo</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · card crm · selo exemplo",
  "antes": "<span class=\"s-status\">crm</span><span class=\"s-legenda\">pipeline</span>",
  "depois": "<span class=\"s-status\">crm</span><span class=\"s-tag s-tag--exemplo\">exemplo</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · card ads · rótulo mini",
  "antes": "<div class=\"mini__linha\"><span>custo por lead</span>",
  "depois": "<div class=\"mini__linha\"><span>custo por contato</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · numeração 01",
  "antes": "<span class=\"quatro__num\">01 · atrair</span>",
  "depois": "<span class=\"quatro__num\">atrair</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · numeração 02",
  "antes": "<span class=\"quatro__num\">02 · converter</span>",
  "depois": "<span class=\"quatro__num\">converter</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · numeração 03",
  "antes": "<span class=\"quatro__num\">03 · atender</span>",
  "depois": "<span class=\"quatro__num\">atender</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · numeração 04",
  "antes": "<span class=\"quatro__num\">04 · organizar</span>",
  "depois": "<span class=\"quatro__num\">organizar</span>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · tráfego pago · texto",
  "antes": "Anúncios que melhoram sozinhos, todos os dias, dentro dos limites combinados.",
  "depois": "O agente ajusta todo dia o que está dentro do combinado. O resto passa por uma pessoa.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · tráfego pago · botão",
  "antes": "Conversar sobre Ads</a>",
  "depois": "Falar sobre anúncios</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · sites · texto",
  "antes": "Página pensada para o anúncio que chega nela.",
  "depois": "Uma página por campanha, com o que o anúncio prometeu logo no topo.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · sites · botão",
  "antes": "Conversar sobre sites</a>",
  "depois": "Falar sobre a minha página</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · agentes · texto",
  "antes": "Respondem, qualificam e agendam, dia e noite.",
  "depois": "Respondem às 22h40 do mesmo jeito que às 10h. E já marcam o horário.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · agentes · botão",
  "antes": "Conversar sobre agentes</a>",
  "depois": "Falar sobre atendimento</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · crm · texto",
  "antes": "Os dados voltam para os anúncios e o ciclo recomeça.",
  "depois": "Quem virou cliente ensina o anúncio a achar mais gente parecida.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · crm · botão",
  "antes": "Conversar sobre CRM</a>",
  "depois": "Falar sobre CRM</a>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "soluções · fechamento",
  "antes": "Quer as quatro frentes juntas? Montar minha operação",
  "depois": "Quer as quatro de uma vez? Montar minha operação",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "contato · H2",
  "antes": "Quer ver o que os agentes têm a dizer sobre a sua conta?",
  "depois": "Fale com a gente.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "contato · subtítulo",
  "antes": "Conte como está hoje. A gente responde com o próximo passo.",
  "depois": "Conte como está hoje e a gente diz por onde começar.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "contato · H3 do painel",
  "antes": "Quem valida a estratégia é quem responde você.",
  "depois": "Quem responde é quem cuida da sua estratégia.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "contato · texto do painel",
  "antes": "Sua mensagem chega para quem cuida da estratégia. Respondemos em horário comercial.",
  "depois": "A mídia é 24 por 7. A gente responde em horário comercial, e responde de verdade.",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "contato · botão do formulário",
  "antes": "Deixar meu contato</button>",
  "depois": "Quero conversar</button>",
  "vezes": 1,
  "opcional": false
 },
 {
  "onde": "rodapé · frase",
  "antes": "Sua mídia paga trabalhando enquanto você dorme.",
  "depois": "Sua mídia não dorme.",
  "vezes": 1,
  "opcional": false
 }
]""")
META = r"""<meta name="description" content="IA com supervisão humana para anúncios no Google e no Instagram: o agente ajusta o que cabe no combinado, um especialista decide o que muda a estratégia, mais verba só com o seu ok. Atendimento que agenda a qualquer hora e CRM no RD Station.">"""

s = open('index.html', encoding='utf-8').read()
orig = s

# ---- 1. conferência: nada é escrito se algo obrigatório faltar
faltou, opcionais_ausentes = [], []
for t in TROCAS:
    n = s.count(t['antes'])
    if n != t['vezes']:
        (opcionais_ausentes if t.get('opcional') else faltou).append((t['onde'], n, t['vezes'], t['antes']))

m_cta = re.search(r'<a class="s-btn s-btn--primario"( id="zap-hero")? href="(https://wa\.me/[^"]*|#contato)"([^>]*)>(.*?)Falar com um humano</a>(\s*<a class="s-btn s-btn--link" href="#como-funciona">Ver como funciona</a>)?', s, flags=re.S)
if not m_cta:
    faltou.append(('topo · CTAs', 0, 1, '<a class="s-btn s-btn--primario" [id="zap-hero"] href="wa.me ou #contato">[svg]Falar com um humano</a>'))

if faltou:
    print('\nNADA FOI ESCRITO. Trechos obrigatórios não encontrados como esperado:\n')
    for onde, n, esp, antes in faltou:
        print(f'  [{onde}] encontrado {n}x, esperado {esp}x')
        print(f'     trecho: {antes[:110]}')
    print('\nProvável causa: o index.html da branch não é o mesmo da prévia (espaço, acento ou merge pendente).')
    print('Pare e avise na issue 24K-88 colando esta lista.')
    sys.exit(1)

# ---- 2. aplica
aplicadas = []
for t in TROCAS:
    if t['onde'] in [o for o, *_ in opcionais_ausentes]:
        continue
    s = s.replace(t['antes'], t['depois'])
    aplicadas.append(t)

# re-localiza o CTA DEPOIS das trocas de texto: as posições mudaram
m_cta = re.search(r'<a class="s-btn s-btn--primario"( id="zap-hero")? href="(https://wa\.me/[^"]*|#contato)"([^>]*)>(.*?)Falar com um humano</a>(\s*<a class="s-btn s-btn--link" href="#como-funciona">Ver como funciona</a>)?', s, flags=re.S)
if not m_cta:
    print('ERRO interno: CTA do topo sumiu depois das trocas; nada escrito.'); sys.exit(1)
id_zap = m_cta.group(1) or ''
href_zap = m_cta.group(2)
extras = m_cta.group(3) or ''   # target, rel, aria-label etc. ficam no link do WhatsApp
icone = m_cta.group(4)
s = s[:m_cta.start()] + '<a class="s-btn s-btn--primario" href="#raio-x">Pedir meu Raio-X</a>\n          <a class="s-btn s-btn--link"' + id_zap + ' href="' + href_zap + '"' + extras + '>' + icone + 'Falar com um humano</a>' + s[m_cta.end():]
aplicadas.append({'onde': 'topo · CTAs', 'antes': '[primário' + (' id=zap-hero' if id_zap else '') + '] Falar com um humano → ' + href_zap + (' | [link] Ver como funciona' if m_cta.group(5) else ''), 'depois': '[primário] Pedir meu Raio-X → #raio-x | [link' + (' id=zap-hero' if id_zap else '') + ', com ícone e os mesmos atributos] Falar com um humano → ' + href_zap})

# meta description: só insere se não existir
if not re.search(r'<meta\s+name="description"', s):
    s = re.sub(r'(<title>.*?</title>)', lambda m: m.group(1) + '\n' + META, s, count=1, flags=re.S)
    aplicadas.append({'onde': 'head · meta description', 'antes': '(não existia)', 'depois': META})

open('index.html', 'w', encoding='utf-8').write(s)

# ---- 3. CONTEUDO.md, se existir (texto puro, melhor esforço)
def limpa(x):
    x = re.sub(r'<svg.*?</svg>', '', x, flags=re.S)
    x = re.sub(r'<[^>]+>', '', x)
    return html.unescape(x).strip()
conteudo_rel = []
if os.path.exists('CONTEUDO.md'):
    c = open('CONTEUDO.md', encoding='utf-8').read()
    for t in aplicadas:
        a, d = limpa(t['antes']), limpa(t['depois'])
        if a and a != d and c.count(a) >= 1:
            c = c.replace(a, d); conteudo_rel.append((t['onde'], 'trocado'))
        elif a and a != d:
            conteudo_rel.append((t['onde'], 'não encontrado no CONTEUDO.md (conferir à mão)'))
    open('CONTEUDO.md', 'w', encoding='utf-8').write(c)

# ---- 4. de/para + trava
os.makedirs('docs/copy', exist_ok=True)
linhas = ['# Copy v3 · de/para aplicado', '',
          f'Aplicado em {datetime.date.today().isoformat()} pelo instalar-copy-v3.sh (v3.1). Issue 24K-88. Raio-X e Perguntas: texto final veio pela 24K-95.',
          'Regra de operação (comentário de 20/10 na 24K-88, alinhada ao post do LinkedIn de 08/12 e ao site no ar): ajuste dentro do combinado fica com o agente, '
          'mudança de estratégia passa por um especialista e mais verba só entra com o ok do cliente. Frases do manifesto ("IA com supervisão humana", "Sua mídia não dorme", "A mídia é 24 por 7") '
          'são exceção à regra de léxico (anúncios em vez de mídia).', '']
for t in aplicadas:
    linhas += [f"**{t['onde']}**", f"- antes: {limpa(t['antes'])}", f"- depois: {limpa(t['depois'])}", '']
if opcionais_ausentes:
    linhas += ['## Não encontrados (aplicar à mão)', '']
    for onde, n, esp, antes in opcionais_ausentes:
        linhas += [f'- {onde}: encontrado {n}x, esperado {esp}x']
if conteudo_rel:
    linhas += ['', '## CONTEUDO.md', ''] + [f'- {o}: {r}' for o, r in conteudo_rel]
open('docs/copy/COPY-v3-de-para.md', 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')

print(f'\nOK · {len(aplicadas)} trocas aplicadas no index.html.')
if opcionais_ausentes:
    print('Opcionais não encontrados (aplicar à mão, ver docs/copy/COPY-v3-de-para.md):')
    for onde, n, esp, antes in opcionais_ausentes: print(f'  - {onde}')
if conteudo_rel:
    nf = [o for o, r in conteudo_rel if r.startswith('não')]
    print(f'CONTEUDO.md: {len(conteudo_rel)-len(nf)} trocados, {len(nf)} para conferir à mão.')
print('De/para salvo em docs/copy/COPY-v3-de-para.md (é também a trava contra segunda execução).')
PYEOF

echo
echo "Próximos passos (não faça merge):"
echo "  git add -A && git commit -m \"copy v3 (24K-88): regra de 20/10, frases do manifesto, selo exemplo nos mini-UIs\""
echo "  python3 -m http.server 8080   # abrir a aba de visualização e ler a página inteira"
echo "  node scripts/design-check.mjs --strict  ·  varredura  ·  conversions 3/3  ·  node tests/rolagem/teste-rolagem.mjs http://localhost:8080"
echo "  git push -u origin copy-24k-88  → abrir PR contra main, colar os resumos e o docs/copy/COPY-v3-de-para.md"
