# Analytics do site da Agência 24/7: análise completa

Conferido em 06/12/2026, no código do repositório e no Google Analytics (leitura, conta logada da agência). Números do GA4 são dos últimos 7 dias, de 29/11 a 05/12.

## 1. Resumo

O site mede visitas, mas **não mede o que importa: lead**. Em 28 dias o GA4 só recebeu `first_visit`, `page_view`, `session_start` e `user_engagement`. Nenhum evento-chave existe, e o formulário envia a conversão só ao Google Ads, não ao GA4. Metade das sessões vem de origens que não são clientes. Nada é medido com consentimento: o aviso de cookies ainda não existe (entra no PR do site) e o Consent Mode está inativo.

## 2. Inventário de rastreamento

| Peça | ID | Onde |
|---|---|---|
| GA4 (gtag.js) | `G-HCG53EWM1E` | `index.html` e as 6 páginas de serviço e institucionais (todas carregam a tag inline, sem consentimento) |
| Google Ads | `AW-18456597202` (conversão `hLl8CK7V1vscENKl5eBE`) | Mesma tag gtag; a conversão dispara no envio do formulário da página inicial |
| Meta Pixel | `1842425873858751` | Dispara `PageView` ao carregar e `Lead` no formulário |
| Gerenciador de tags (GTM) | não há | O rastreamento é inline em cada HTML |
| Erros do navegador | função `erro` (`/erro`) | `assets/js/erros.js` por `sendBeacon` |

**Propriedade GA4:** conta "Agência 24/7" (`408462215`), propriedade `agencia-24-7` (`554697250`), fluxo web "Agência 24/7 - Landing Page" (`15793418203`, `G-HCG53EWM1E`). Existe também a propriedade `pizzalize-7ae85` na mesma conta, e outras duas contas no login (Medical Agreste e "Default Account for Firebase"), que não são do site.

**Eventos que o código envia:**

| Evento | Destino | Quando |
|---|---|---|
| `page_view` | GA4 e Meta | Carregamento (automático, sem consentimento) |
| `conversion` com `send_to` `AW-18456597202/hLl8CK7V1vscENKl5eBE` | Google Ads | Formulário enviado com sucesso |
| `Lead` (com `eventID`) | Meta | Formulário enviado com sucesso |
| `raiox_enviado` / `RaioXEnviado` | GA4 / Meta | Envio do Raio-X (`assets/js/complemento-v5.js`) |

O formulário também envia à função `submitLead` o `gclid`, `fbclid` e as UTMs (captura em `index.html`).

## 3. Como está o GA4

| Item | Hoje | Problema |
|---|---|---|
| Medição otimizada | Só "Visualizações de página" | Rolagem, cliques de saída, busca interna, downloads e interação de formulário estão desligados |
| Eventos-chave | Nenhum. Só o `purchase` padrão, sem dados | O lead não é conversão no GA4. Painéis e públicos não enxergam leads |
| Retenção de dados de evento | **2 meses** | O máximo é 14. Explorações e funis perdem o histórico |
| Retenção de dados de usuário | 14 meses | Correto |
| Indicadores do Google (Google signals) | Desativados | Sem dados demográficos e sem remarketing integrado |
| Consentimento (modo de consentimento) | Os 4 sinais (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) aparecem como inativos | O site não envia sinais de consentimento |
| Filtro de tráfego interno | Existe, mas em estado **Teste** | Não exclui nada |
| URL do fluxo | Vazio | Dificulta o diagnóstico |
| Encobrir dados | E-mail ativo, chaves de URL inativas | OK. Considerar encobrir `gclid`/`fbclid`/e-mails em parâmetros |
| Vínculo com Google Ads, Search Console e BigQuery | Não verificado nesta rodada | Conferir (seção 6) |

## 4. O que os números dizem (7 dias)

- **16 usuários ativos, 506 eventos, 242 visualizações, 0 eventos-chave.**
- **Canais (47 sessões):** Referral 17, Direct 16, Organic Search 8, Organic Social 3, Unassigned 3. Nenhuma sessão paga.
- **Origens:** `play.workadventu.re` (referral) responde por 17 sessões, ou seja, quase tudo que é "referral" vem de uma ferramenta de escritório virtual, o que parece uso interno. `google / organic` 8, `ig / social` 3.
- **Países e cidades:** Brasil 8 usuários e Estados Unidos 8, estes em Boardman e Prineville (Oregon), cidades de data center. Isso aponta para robôs e rastreadores, não para clientes. Recife (7) é o tráfego real.
- **Páginas:** os dois títulos mais vistos ("Anúncios, atendimento e CRM com agentes de IA" e "Performance e comunidade para o seu negócio crescer") somam 205 das 242 visualizações. As páginas de serviço têm de 4 a 13 cada.
- **Leitura:** o tráfego real é pequeno e quase todo orgânico ou direto. Sem filtro de tráfego interno e de robôs, qualquer taxa de conversão sai distorcida.

## 4.1 Riscos legais

- Pixel, GA4 e Ads disparam antes de qualquer escolha do visitante. O PR `feat/consentimento-formulario-chat` do site implementa o aviso de cookies com Consent Mode v2 e a página de privacidade atualizada.
- Depois do aviso, o GA4 passará a receber os sinais de consentimento, e a tela "Configurações de consentimento" deve mudar de "inativos" para "ativos".

## 5. O que está e o que não está no Terraform

O Terraform do site (`infra/`) cobre o que o provedor `hashicorp/google` suporta: APIs (inclusive Analytics Admin e Data), projeto Firebase, Hosting, domínios, app web e o deploy sem chave (Workload Identity). Veja `infra/README.md`.

**Fica fora, por não haver recurso no provedor ou por exigir a conta de quem é dono:** propriedade, fluxo, eventos-chave, retenção, filtros, indicadores do Google, vínculos (Google Ads, Search Console, BigQuery) e o consentimento do GA4; conversões do Google Ads; pixel e conversões da Meta. Pode-se automatizar depois com a API do Analytics Admin (`analyticsadmin.googleapis.com`, já habilitada) em um script versionado, mas o primeiro ajuste é mais rápido pela interface.

## 6. Plano de ajuste pela interface

1. **Retenção:** Administrador → Coleta e modificação de dados → Retenção de dados → eventos para **14 meses** → Salvar.
2. **Medição otimizada:** Fluxos de dados → fluxo web → Medição otimizada → ligar rolagem, cliques de saída, busca interna, interação com formulário e downloads de arquivo.
3. **Evento-chave do lead:** depois do PR do site, o evento `generate_lead` passa a ir ao GA4. Em Eventos, marcar `generate_lead` como **evento-chave** (estrela). Marcar também `click_whatsapp` (clique no ícone de chat) quando existir.
4. **Tráfego interno:** Fluxos de dados → fluxo → Definir as configurações da tag → Definir tráfego interno (IP da agência) → depois Filtros de dados → "Internal Traffic" de **Teste** para **Ativo**.
5. **Robôs e referrals:** em Fluxos de dados → fluxo → Definir as configurações da tag → Lista de domínios de referência indesejados, incluir `play.workadventu.re` (se for uso interno).
6. **Indicadores do Google:** Coleta de dados → ativar, depois do aviso de cookies no ar.
7. **Vínculos:** Vínculos de produtos → Google Ads (conta da campanha `AW-18456597202`) e Search Console (propriedade de domínio `agencia24por7.com`); conferir se já existem.
8. **Search Console:** criar a propriedade de domínio e verificar por TXT no DNS (o DNS está no Terraform do repositório `platform`).
9. **Importar a conversão do GA4 no Google Ads** (evento-chave `generate_lead`) e, depois, trocar a conversão atual por ela ou mantê-las separadas.
10. **Conferir** em Relatórios → Tempo real que `generate_lead` chega após um envio de teste com o aviso de cookies aceito.

## 7. Medição que falta construir

| Evento | Onde | Para quê |
|---|---|---|
| `generate_lead` | Envio do formulário | Evento-chave, base da conversão |
| `click_whatsapp` | Ícone de chat flutuante | Medir quem abre a conversa |
| `scroll` (90%) | Medição otimizada | Mede o fim da página, que abre o formulário |
| `form_start` / `form_abandon` | Painel de contato | Funil do formulário |
| `cookie_consent` | Aviso de cookies | Taxa de aceite |
