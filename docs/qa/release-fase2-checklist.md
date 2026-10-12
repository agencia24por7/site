# Checklist manual — Release Fase 2

Preview: (inserir URL do preview channel do PR #17)
Tempo estimado: 15-20 min

## 1. WhatsApp no celular (5 min)
- [ ] Abrir no celular (390px real)
- [ ] Clicar "Falar no WhatsApp" no hero: abre WhatsApp com "Oi! Quero falar sobre a gestão da minha mídia."
- [ ] Clicar "Conversar sobre Ads" em Soluções: abre com "Oi! Quero conversar sobre Tráfego Pago (Ads)."
- [ ] Clicar "Falar no WhatsApp" no contato: mesma mensagem do hero
- [ ] Clicar "Falar com uma pessoa no WhatsApp" no widget: abre com "Oi! Vim pelo site da 24/7..."
- [ ] NÃO enviar nenhuma mensagem real

## 2. Pixel e GA4 (3 min)
- [ ] Instalar Meta Pixel Helper no desktop
- [ ] Carregar o preview: PageView aparece (pode demorar até interação por causa do defer)
- [ ] Preencher o formulário com lead "TESTE QA" (email: teste@qa.com)
- [ ] Submeter: confirmar Lead no Pixel Helper com eventID
- [ ] Abrir GA4 DebugView: confirmar evento conversion com send_to

## 3. Formulário (3 min)
- [ ] Submeter com dados válidos: "Recebemos seu contato. Uma pessoa do time te chama no WhatsApp em até 6h."
- [ ] Desabilitar internet e submeter: mensagem de erro com link WhatsApp
- [ ] Confirmar que os dados não foram apagados no erro
- [ ] Clique duplo rápido: apenas um "Enviando..."

## 4. FAB no celular (2 min)
- [ ] No topo: FAB NÃO aparece
- [ ] Rolar até seção Soluções: FAB aparece (verde, canto inferior direito)
- [ ] Rolar até seção Contato: FAB desaparece
- [ ] Voltar para Soluções: FAB reaparece

## 5. Widget (2 min)
- [ ] Clicar no FAB: painel abre com "Nossos agentes estão trabalhando agora" e ponto verde
- [ ] "Uma pessoa do time te responde em até 6h" visível
- [ ] "Falar com uma pessoa no WhatsApp" visível e clicável
- [ ] Fechar com X: painel fecha
- [ ] Nenhuma menção a "assistente digital"

## 6. Verificações finais (2 min)
- [ ] Tema noite: trocar e verificar que tudo funciona
- [ ] prefers-reduced-motion: ponto verde do widget estático
- [ ] Nenhum "Deserto Digital" visível
- [ ] Nenhum travessão nos textos
- [ ] Scroll horizontal: nenhum em 360px, 390px, 430px

## 7. Hero no celular (3 min)
- [ ] Card 3D (prédio) não cobre rosto, mãos nem celular da modelo
- [ ] Headline + 2 CTAs inteiros na primeira dobra em 375x667 (iPhone SE)
- [ ] Notificação (balão) não sobrepõe o rosto da modelo
