#!/usr/bin/env bash
# instalar-raiox-perguntas.sh · 24por7 · 24K-95 · v2 (26/10: 48 h úteis + agenda cheia, prazo a combinar, cobrança, honeypot)
# Cria os arquivos das seções Raio-X e Perguntas. NÃO toca no index.html:
# as 4 mudanças de index.html estão em docs/design/RAIOX-perguntas.md e são feitas uma a uma.
# Trava: docs/design/RAIOX-perguntas.md.
set -euo pipefail
[ -f index.html ] || { echo "ERRO: rode na raiz do repositório."; exit 1; }
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "ERRO: não é um repositório git."; exit 1; }
[ "$(git branch --show-current)" = "main" ] && { echo "ERRO: você está na main. Crie a branch raiox-perguntas-24k-95 com scripts/conferir-base.sh antes."; exit 1; }
[ -f docs/design/RAIOX-perguntas.md ] && { echo "ERRO: docs/design/RAIOX-perguntas.md já existe (instalador já rodou)."; exit 1; }
for f in assets/css/complemento-v5.css assets/js/complemento-v5.js docs/design/raiox-perguntas.fragment.html docs/design/raiox-faq.jsonld.html; do
  [ -e "$f" ] && { echo "ERRO: $f já existe. Não sobrescrevo."; exit 1; }
done
grep -q 'id="raio-x"' index.html && { echo "ERRO: index.html já tem #raio-x."; exit 1; }
mkdir -p "$(dirname assets/css/complemento-v5.css)"
cat > assets/css/complemento-v5.css <<'FIM0'
/* =====================================================================
   complemento-v5.css · 24por7 · Raio-X, Perguntas e rodapé institucional
   Só ACRESCENTA: nenhuma regra existente é alterada. Carregar depois de cenas-v5.css.
   ===================================================================== */

/* ---------- Raio-X ---------- */
.raiox__grade { display: grid; gap: var(--esp-48); align-items: center; }
@media (min-width: 1024px) { .raiox__grade { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: var(--esp-64); } }
.raiox__texto { display: flex; flex-direction: column; gap: var(--esp-24); }
.raiox__texto .s-h2 { margin: 0; max-width: 16ch; }
.raiox__texto .s-p { max-width: 44ch; }
.raiox__tags { display: flex; flex-wrap: wrap; gap: var(--esp-8); }
.raiox__lista { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--esp-12); }
.raiox__lista li { display: flex; align-items: center; gap: var(--esp-12); font-size: var(--t-pequeno); font-weight: var(--peso-forte); color: var(--texto); }
.raiox__lista svg { width: 1.25em; height: 1.25em; flex: none; color: var(--acento); }
.raiox__qualifica { padding-top: var(--esp-16); border-top: var(--borda) solid var(--linha); color: var(--texto-2); }

.raiox__form { display: flex; flex-direction: column; gap: var(--esp-24); }
.raiox__form > * + * { margin-top: 0; }
.raiox__campos { display: grid; gap: var(--esp-16) var(--esp-24); }
@media (min-width: 640px) { .raiox__campos { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.raiox__campo { margin: 0; min-width: 0; align-content: start; }
fieldset.raiox__campo { border: 0; padding: 0; }
fieldset.raiox__campo legend { padding: 0; margin-bottom: var(--esp-8); }
.raiox__select { appearance: none; -webkit-appearance: none; padding-right: var(--esp-48); cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f4f7f5' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right var(--esp-16) center; background-size: 18px; }
.raiox__select option { color: #0b1f1a; background: #f4f7f5; }
.raiox__chips { display: flex; flex-wrap: wrap; gap: var(--esp-8); }
.raiox__chip { display: inline-flex; align-items: center; gap: var(--esp-8); min-height: var(--alvo-toque); padding: 0 var(--esp-16);
  border: var(--borda) solid var(--vidro-borda); border-radius: var(--raio-pilula); background: var(--vidro);
  font-size: var(--t-pequeno); font-weight: var(--peso-forte); color: var(--texto); cursor: pointer;
  transition: border-color var(--dur-curta) var(--suave), background-color var(--dur-curta) var(--suave); }
.raiox__chip input, .raiox__naosei input { accent-color: var(--acento); width: 16px; height: 16px; margin: 0; }
.raiox__chip:has(input:checked) { border-color: var(--acento); background: color-mix(in srgb, var(--acento) 14%, transparent); }
.raiox__chip:has(input:focus-visible) { outline: var(--foco-largura) solid var(--foco); outline-offset: var(--foco-offset); }
.raiox__naosei { display: inline-flex; align-items: center; gap: var(--esp-8); font-size: var(--t-legenda); color: var(--texto-2); cursor: pointer; min-height: 32px; }
.raiox__envio { display: flex; flex-wrap: wrap; align-items: center; gap: var(--esp-16) var(--esp-24); }
.raiox__envio .s-legenda { color: var(--texto-2); }
.raiox__ok { margin: 0; font-size: var(--t-pequeno); font-weight: var(--peso-forte); color: var(--acento); }
.raiox__ok:empty { display: none; }
.raiox__agenda { color: var(--acento); }
.raiox__form .s-legenda { color: var(--texto-2); }

/* o feixe do Raio-X: uma linha de luz que varre o formulário uma vez ao entrar (só transform) */
.raiox__scan { position: absolute; left: 0; right: 0; top: 0; height: 120px; z-index: 3; pointer-events: none; opacity: 0;
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--acento) 10%, transparent) 85%, transparent);
  transform: translate3d(0, -130px, 0); will-change: transform, opacity; }
.raiox__scan::after { content: ""; position: absolute; left: 0; right: 0; bottom: 14px; height: 2px;
  background: linear-gradient(90deg, transparent, var(--acento) 15%, #fff 50%, var(--acento) 85%, transparent); box-shadow: 0 0 14px var(--acento); }
.raiox__form > :not(.raiox__scan) { position: relative; z-index: 1; }

/* a areia de Soluções se recolhe para cima, como uma persiana (placa movida só por transform) */
.cortina--areia { background: #efe8dc !important; }
[data-tema="noite"] .cortina--areia { background: #efe8dc !important; }

/* ---------- Perguntas: folha de areia que sobe por cima do Raio-X ---------- */
#raio-x { padding-bottom: calc(var(--secao-y) / 2 + 56px); }
#perguntas { z-index: calc(var(--z-conteudo) + 1); margin-top: -56px; box-shadow: 0 -30px 60px -30px rgba(0,0,0,.55); }
.faq__grade { display: grid; gap: var(--esp-32); align-items: start; }
@media (min-width: 1024px) { .faq__grade { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: var(--esp-64); } }
.faq__cabecalho { margin-bottom: 0; }
.faq__lista { display: flex; flex-direction: column; border-bottom: var(--borda) solid var(--linha); }
.faq__item { border-top: var(--borda) solid var(--linha); }
.faq__item summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: var(--esp-24);
  min-height: 72px; cursor: pointer; font-size: var(--t-sub); font-weight: var(--peso-forte); line-height: var(--lh-sub); color: var(--texto); }
.faq__item summary::-webkit-details-marker { display: none; }
.faq__item summary:focus-visible { outline: var(--foco-largura) solid var(--foco); outline-offset: var(--foco-offset); border-radius: var(--raio-s); }
.faq__mais { position: relative; flex: none; width: 22px; height: 22px; transition: transform var(--dur-media) var(--suave); }
.faq__mais::before, .faq__mais::after { content: ""; position: absolute; left: 50%; top: 50%; width: 16px; height: 2px; margin: -1px 0 0 -8px; border-radius: 2px; background: var(--acento); }
.faq__mais::after { transform: rotate(90deg); }
.faq__item[open] .faq__mais { transform: rotate(45deg); }
.faq__item > .s-p { margin: 0 0 var(--esp-24); max-width: 58ch; }

/* ---------- Rodapé: linha institucional ---------- */
.rodape__legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--esp-8) var(--esp-24);
  margin-top: var(--esp-32); padding-top: var(--esp-24); border-top: var(--borda) solid var(--linha); }
.rodape__legal .s-legenda { color: var(--texto-2); }

@media (prefers-reduced-motion: reduce) { .raiox__scan { display: none; } .faq__mais { transition: none; } }

/* honeypot anti-spam: depois de todas as regras do form para vencer o ".raiox__form > :not(.raiox__scan)" */
.raiox__form > .raiox__hp { position: absolute; left: -9999px; top: 0; width: 1px; height: 1px; padding: 0; border: 0; margin: 0; opacity: 0; pointer-events: none; }
FIM0

mkdir -p "$(dirname assets/js/complemento-v5.js)"
cat > assets/js/complemento-v5.js <<'FIM1'
/* =====================================================================
     complemento-v5.js · 24por7 · Raio-X, Perguntas e rodapé
     Só ACRESCENTA cenas novas, com o mesmo vocabulário e o mesmo timing de transicoes-v5.js
     (0,9 s · expo.out · 70 ms; fronteiras em scrub de 0,15 s). Não altera nenhuma cena existente.
     Carregar DEPOIS de transicoes-v5.js. Sem GSAP, sem JS ou com "reduzir movimento": tudo aparece parado.
     ===================================================================== */
  (function () {
    /* o formulário funciona com ou sem animação (prévia: confirma na tela, sem enviar a lugar nenhum) */
    var form = document.getElementById('raiox-form');
    if (form) {
      var naoSei = document.getElementById('rx-naosei'), custo = document.getElementById('rx-custo');
      naoSei.addEventListener('change', function () { custo.disabled = naoSei.checked; if (naoSei.checked) custo.value = ''; });
      /* agenda cheia: o dono troca data-agenda="normal" por "cheia" no #raiox-form; o aviso aparece e o prazo vira 72 h */
      var agendaCheia = form.dataset.agenda === 'cheia', aviso = form.querySelector('.raiox__agenda');
      if (agendaCheia && aviso) aviso.hidden = false;
      var PRAZO = agendaCheia ? '72 horas úteis' : '48 horas úteis';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var ok = form.querySelector('.raiox__ok'), botao = form.querySelector('button[type="submit"]');
        /* honeypot: robô preencheu o campo invisível; finge sucesso e não envia nada */
        var hp = form.querySelector('.raiox__hp');
        if (hp && hp.value) { ok.textContent = 'Recebido.'; form.reset(); return; }
        var nome = document.getElementById('rx-nome').value.trim(), primeiro = nome ? nome.split(' ')[0] : '';
        var canais = [].slice.call(form.querySelectorAll('input[name="canal"]:checked')).map(function (c) { return c.value; });
        var dados = {
          origem: 'raio-x',
          verba: document.getElementById('rx-verba').value,
          canais: canais.join(', '),
          custo_por_contato: naoSei.checked ? 'não sei' : custo.value.trim(),
          meta: document.getElementById('rx-meta').value,
          nome: nome,
          whatsapp: document.getElementById('rx-zap').value.trim(),
          pagina: location.href
        };
        var endpoint = (form.dataset.endpoint || '').trim();
        function fim(msg) { ok.textContent = msg; botao.disabled = false; }
        if (!endpoint) { console.error('raiox: data-endpoint vazio no #raiox-form'); fim('Não consegui enviar agora. Chame no WhatsApp que a gente resolve.'); return; }
        botao.disabled = true; ok.textContent = 'Enviando…';
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r; })
          .then(function () {
            fim('Recebido' + (primeiro ? ', ' + primeiro : '') + '. Seu Raio-X chega no WhatsApp em até ' + PRAZO + '.');
            form.reset(); custo.disabled = false;
            try { if (window.gtag) gtag('event', 'raiox_enviado', { origem: 'raio-x' }); } catch (_) {}
            try { if (window.fbq) fbq('trackCustom', 'RaioXEnviado'); } catch (_) {}
          })
          .catch(function (err) { console.error('raiox:', err); fim('Não consegui enviar agora. Chame no WhatsApp que a gente resolve.'); });
      });
    }

    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var D = 0.9, E = 'expo.out', P = 0.07, SUAVE = 0.15;
    var q = function (sel, raiz) { return [].slice.call((raiz || document).querySelectorAll(sel)); };
    var $ = function (sel, raiz) { return (raiz || document).querySelector(sel); };
    var sol = $('#solucoes'), rx = $('#raio-x'), faq = $('#perguntas'), ct = $('#contato');
    if (!sol || !rx || !faq || !ct) return;

    function dividir(el) {
      var texto = el.textContent.trim(); el.setAttribute('aria-label', texto);
      el.innerHTML = texto.split(/\s+/).map(function (w) { return '<span class="rev-mascara" aria-hidden="true"><span class="rev-palavra">' + w + '</span></span>'; }).join(' ');
      return q('.rev-palavra', el);
    }
    var SIMBOLOS = '01#%&*+=<>/\\|_▮▯';
    function decodificar(el, dur) {
      var final = el.dataset.final || el.textContent; el.dataset.final = final;
      var obj = { p: 0 };
      return gsap.fromTo(obj, { p: 0 }, { p: 1, duration: dur || 0.6, ease: 'none', immediateRender: false,
        onUpdate: function () {
          var n = Math.floor(obj.p * final.length), s = final.slice(0, n);
          for (var k = n; k < final.length; k++) s += final[k] === ' ' ? ' ' : SIMBOLOS[(Math.random() * SIMBOLOS.length) | 0];
          el.textContent = s;
        },
        onComplete: function () { el.textContent = final; } });
    }
    /* mesma regra das outras cenas: toca ao entrar (descendo ou subindo), zera só fora da tela,
       sente a velocidade e tem rede de segurança quando a rolagem para ou a página se recalcula */
    var cenas = [];
    function cena(gatilho, montar, opc) {
      opc = opc || {};
      var tl = gsap.timeline({ paused: true }); montar(tl); tl.progress(0).pause();
      var tocar = function (self) {
        var v = Math.abs(self && self.getVelocity ? self.getVelocity() : 0);
        if (v > 2600) { tl.progress(1).pause(); } else { tl.timeScale(Math.min(4, Math.max(1, v / 700))).restart(); }
      };
      var zerar = function () { tl.pause(0); };
      var st = ScrollTrigger.create({ trigger: gatilho, start: opc.inicio || 'top 86%', end: opc.fim || 'bottom 14%', onEnter: tocar, onEnterBack: tocar });
      ScrollTrigger.create({ trigger: gatilho, start: 'top bottom', end: 'bottom top', onLeave: zerar, onLeaveBack: zerar });
      cenas.push({ tl: tl, st: st, tocar: tocar });
      return tl;
    }
    function conferir() { cenas.forEach(function (c) { if (c.st.isActive && c.tl.paused() && c.tl.progress() === 0) c.tocar(c.st); }); }
    ScrollTrigger.addEventListener('scrollEnd', conferir);
    ScrollTrigger.addEventListener('refresh', function () { requestAnimationFrame(conferir); });
    window.addEventListener('pageshow', function () { requestAnimationFrame(conferir); });
    function titulo(tl, raiz, pos) { var h = $('.s-h2', raiz); if (h) tl.from(dividir(h), { yPercent: 110, duration: D, ease: E, stagger: P }, pos || 0); }
    function recuar(anterior, proxima, intensidade, extra) {
      gsap.matchMedia().add('(min-width: 1024px)', function () {
        gsap.to($('.s-container', anterior), Object.assign({ opacity: intensidade || 0.6, y: -24, ease: 'none',
          scrollTrigger: { trigger: proxima, start: 'top 60%', end: 'top 15%', scrub: SUAVE } }, extra || {}));
      });
    }
    function cortina(secao, classe) {
      var c = document.createElement('div'); c.className = 'cortina' + (classe ? ' ' + classe : ''); c.setAttribute('aria-hidden', 'true');
      secao.insertBefore(c, secao.firstChild); return c;
    }

    /* ---------- SOLUÇÕES → RAIO-X · a linha abre e a areia se recolhe para cima, como persiana (scrub) ---------- */
    var l = $('.fenda--raiox .fenda__linha');
    gsap.timeline({ scrollTrigger: { trigger: rx, start: 'top 96%', end: 'top 50%', scrub: SUAVE } })
      .fromTo(l, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.3, ease: 'power2.inOut' })
      .to({}, { duration: 0.1 })
      .fromTo(cortina(rx, 'cortina--areia'), { scaleY: 1, transformOrigin: '50% 0%' }, { scaleY: 0, duration: 0.6, ease: 'power2.inOut' })
      .to(l, { opacity: 0, duration: 0.2 }, '-=0.25');
    recuar(sol, rx);

    /* ---------- RAIO-X · conteúdo: título por palavra, e o feixe varre o formulário revelando cada pergunta ---------- */
    var texto = $('.raiox__texto', rx), formEl = $('.raiox__form', rx), feixe = $('.raiox__scan', rx);
    var campos = q('.raiox__campo', rx), statusTxt = $('.raiox__status-texto', rx);
    cena(texto, function (tl) {
      tl.from($('.raiox__tags', texto), { y: 12, opacity: 0, duration: D, ease: E }, 0);
      titulo(tl, texto, 0.05);
      tl.from($('.s-p', texto), { y: 14, opacity: 0, duration: D, ease: E }, 0.2)
        .from(q('.raiox__lista li', texto), { x: -14, opacity: 0, duration: D, ease: E, stagger: P }, 0.3)
        .from($('.raiox__qualifica', texto), { opacity: 0, duration: D, ease: E }, 0.5);
    }, { inicio: 'top 86%' });
    cena(formEl, function (tl) {
      tl.from(formEl, { y: 24, opacity: 0, duration: D, ease: E }, 0)
        .add(decodificar(statusTxt, 0.6), 0.15)
        .set(campos, { opacity: 0.18 }, 0)
        .fromTo(feixe, { opacity: 1, y: -130 }, { y: function () { return formEl.offsetHeight + 10; }, duration: 1.5, ease: 'power1.inOut' }, 0.25)
        .to(feixe, { opacity: 0, duration: 0.25 }, '>-0.2');
      /* cada pergunta acende quando o feixe passa por ela */
      var caixa = $('.raiox__campos', formEl);
      campos.forEach(function (c) {
        var y = caixa.offsetTop + c.offsetTop + 20, h = Math.max(1, formEl.offsetHeight);
        tl.to(c, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.25 + 1.5 * Math.min(0.95, y / h));
      });
      tl.from(q('.raiox__envio > *', formEl), { y: 10, opacity: 0, duration: D, ease: E, stagger: P }, 1.2);
    }, { inicio: 'top 88%' });

    /* ---------- RAIO-X → PERGUNTAS · folha de areia que sobe; o Raio-X recua por baixo (scrub) ---------- */
    gsap.fromTo(faq, { borderTopLeftRadius: 44, borderTopRightRadius: 44 }, { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none',
      scrollTrigger: { trigger: faq, start: 'top bottom', end: 'top 20%', scrub: SUAVE } });
    gsap.matchMedia().add('(min-width: 1024px)', function () {
      gsap.to($('.s-container', rx), { scale: 0.95, opacity: 0.5, yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: faq, start: 'top 60%', end: 'top 15%', scrub: SUAVE } });
    });
    var cabF = $('.faq__cabecalho', faq);
    cena(cabF, function (tl) { titulo(tl, cabF, 0); tl.from($('.s-p', cabF), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 88%' });
    cena($('.faq__lista', faq), function (tl) {
      tl.from(q('.faq__item', faq), { y: 18, opacity: 0, duration: D, ease: E, stagger: P * 1.4 }, 0);
    }, { inicio: 'top 90%' });
    /* abrir uma pergunta: a resposta assenta com o mesmo timing */
    q('.faq__item', faq).forEach(function (d) {
      d.addEventListener('toggle', function () { if (d.open) gsap.fromTo($('.s-p', d), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: E }); });
    });

    /* ---------- PERGUNTAS → CONTATO · a onda verde da grade já existe (areia → cor); aqui só a areia recua ---------- */
    recuar(faq, ct);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  })();
FIM1

mkdir -p "$(dirname docs/design/raiox-perguntas.fragment.html)"
cat > docs/design/raiox-perguntas.fragment.html <<'FIM2'
<!-- NOVO · fenda: a areia de Soluções se recolhe e revela o Raio-X -->
  <div class="fenda fenda--pulso fenda--raiox" aria-hidden="true"><span class="fenda__linha"></span></div>
  <!-- NOVO · Raio-X da conta de anúncios -->
  <section data-cena="petroleo" id="raio-x" class="s-secao raiox" aria-labelledby="raiox-titulo">
    <div class="s-container raiox__grade">
      <div class="raiox__texto">
        <div class="raiox__tags"><span class="s-tag s-tag--acento">gratuito</span><span class="s-tag">sem compromisso</span></div>
        <h2 class="s-h2" id="raiox-titulo">Veja o que sua conta de anúncios está perdendo.</h2>
        <p class="s-p">Quatro perguntas. Em até 48 horas úteis, uma pessoa do time responde com as três correções mais prováveis para o seu caso.</p>
        <ul class="raiox__lista">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>Quem responde é uma pessoa, não um robô</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>Três correções em ordem de impacto</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>Sem pedir acesso à sua conta</li>
        </ul>
        <p class="s-legenda raiox__qualifica">Para quem investe a partir de R$ 5.000 por mês em anúncios.</p>
      </div>
      <form class="s-painel s-painel--forte raiox__form" id="raiox-form" data-endpoint="" data-agenda="normal" method="post">
        <input class="raiox__hp" type="text" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
        <span class="raiox__scan" aria-hidden="true"></span>
        <span class="s-status raiox__status"><span class="raiox__status-texto">raio-x · 4 perguntas</span></span>
        <div class="raiox__campos">
          <div class="s-campo raiox__campo">
            <label class="s-campo__rotulo" for="rx-verba">Quanto você investe por mês em anúncios?</label>
            <select class="s-campo__input raiox__select" id="rx-verba" required>
              <option value="">Escolha uma faixa</option>
              <option>Até R$ 5 mil</option>
              <option>De R$ 5 a 15 mil</option>
              <option>De R$ 15 a 40 mil</option>
              <option>Acima de R$ 40 mil</option>
            </select>
          </div>
          <fieldset class="s-campo raiox__campo raiox__canais">
            <legend class="s-campo__rotulo">Onde você anuncia hoje?</legend>
            <div class="raiox__chips">
              <label class="raiox__chip"><input type="checkbox" name="canal" value="Google">Google</label>
              <label class="raiox__chip"><input type="checkbox" name="canal" value="Meta">Meta</label>
              <label class="raiox__chip"><input type="checkbox" name="canal" value="Outros">Outros</label>
            </div>
          </fieldset>
          <div class="s-campo raiox__campo">
            <label class="s-campo__rotulo" for="rx-custo">Quanto custa cada contato hoje?</label>
            <input class="s-campo__input" id="rx-custo" inputmode="decimal" placeholder="R$ 0,00">
            <label class="raiox__naosei"><input type="checkbox" id="rx-naosei">Não sei, e tudo bem</label>
          </div>
          <div class="s-campo raiox__campo">
            <label class="s-campo__rotulo" for="rx-meta">O que você mais quer agora?</label>
            <select class="s-campo__input raiox__select" id="rx-meta">
              <option value="">Escolha uma meta</option>
              <option>Mais contatos</option>
              <option>Contato mais barato</option>
              <option>Agenda cheia</option>
              <option>Vender mais online</option>
            </select>
          </div>
          <div class="s-campo raiox__campo"><label class="s-campo__rotulo" for="rx-nome">Nome</label><input class="s-campo__input" id="rx-nome" autocomplete="name" required></div>
          <div class="s-campo raiox__campo"><label class="s-campo__rotulo" for="rx-zap">WhatsApp</label><input class="s-campo__input" id="rx-zap" inputmode="tel" placeholder="(81) 9 9999-9999" autocomplete="tel" required></div>
        </div>
        <div class="raiox__envio">
          <button class="s-btn s-btn--primario" type="submit">Pedir meu Raio-X<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          <span class="s-legenda raiox__prazo">Respondemos em até 48 horas úteis.</span>
          <span class="s-legenda raiox__agenda" hidden>Agenda cheia esta semana: o prazo passa para 72 horas úteis.</span>
        </div>
        <p class="raiox__ok" role="status" aria-live="polite"></p>
        <p class="s-legenda">Ao enviar, você autoriza o contato pelo WhatsApp informado.</p>
      </form>
    </div>
  </section>

  <!-- NOVO · Perguntas frequentes: folha de areia que sobe por cima do Raio-X -->
  <section data-cena="areia" id="perguntas" class="s-secao faq" aria-labelledby="faq-titulo">
    <div class="s-container faq__grade">
      <div class="s-cabecalho faq__cabecalho">
        <h2 class="s-h2" id="faq-titulo">Antes de falar com a gente.</h2>
        <p class="s-p">O que mais perguntam na primeira conversa.</p>
      </div>
      <div class="faq__lista">
        <details class="faq__item" open>
          <summary>Como começa?<span class="faq__mais" aria-hidden="true"></span></summary>
          <p class="s-p">Uma conversa de 20 minutos para entender o seu negócio. Depois, um plano com a ordem do que montar primeiro.</p>
        </details>
        <details class="faq__item">
          <summary>Em quanto tempo vejo resultado?<span class="faq__mais" aria-hidden="true"></span></summary>
          <p class="s-p">O prazo é combinado com você, porque depende da conta, dos acessos e da página. Com tudo em dia, os primeiros anúncios entram no ar em uma semana. O relatório completo de desempenho sai no fim de cada mês.</p>
        </details>
        <details class="faq__item">
          <summary>Como vocês cobram?<span class="faq__mais" aria-hidden="true"></span></summary>
          <p class="s-p">Uma taxa fixa mensal da 24por7, combinada com você na primeira conversa. A verba de anúncios é à parte: mínimo de R$ 5.000 por mês, por 3 meses, que você paga direto ao Google Ads e à Meta Ads (Instagram e Facebook), na sua própria conta e na forma de pagamento que preferir. Esse dinheiro não passa pela 24por7.</p>
        </details>
        <details class="faq__item">
          <summary>Preciso ter CRM ou site?<span class="faq__mais" aria-hidden="true"></span></summary>
          <p class="s-p">Não. Começamos pelo que você já tem e montamos o resto quando fizer sentido.</p>
        </details>
      </div>
    </div>
  </section>
FIM2

mkdir -p "$(dirname docs/design/raiox-faq.jsonld.html)"
cat > docs/design/raiox-faq.jsonld.html <<'FIM3'
<script type="application/ld+json">
{
"@context": "https://schema.org",
"@type": "FAQPage",
"mainEntity": [
{
"@type": "Question",
"name": "Como começa?",
"acceptedAnswer": {
"@type": "Answer",
"text": "Uma conversa de 20 minutos para entender o seu negócio. Depois, um plano com a ordem do que montar primeiro."
}
},
{
"@type": "Question",
"name": "Em quanto tempo vejo resultado?",
"acceptedAnswer": {
"@type": "Answer",
"text": "O prazo é combinado com você, porque depende da conta, dos acessos e da página. Com tudo em dia, os primeiros anúncios entram no ar em uma semana. O relatório completo de desempenho sai no fim de cada mês."
}
},
{
"@type": "Question",
"name": "Como vocês cobram?",
"acceptedAnswer": {
"@type": "Answer",
"text": "Uma taxa fixa mensal da 24por7, combinada com você na primeira conversa. A verba de anúncios é à parte: mínimo de R$ 5.000 por mês, por 3 meses, que você paga direto ao Google Ads e à Meta Ads (Instagram e Facebook), na sua própria conta e na forma de pagamento que preferir. Esse dinheiro não passa pela 24por7."
}
},
{
"@type": "Question",
"name": "Preciso ter CRM ou site?",
"acceptedAnswer": {
"@type": "Answer",
"text": "Não. Começamos pelo que você já tem e montamos o resto quando fizer sentido."
}
}
]
}
</script>
FIM3

mkdir -p "$(dirname docs/design/RAIOX-perguntas.md)"
cat > docs/design/RAIOX-perguntas.md <<'FIM4'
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

O `#raiox-form` tem `data-endpoint=""`. Preencha com **a mesma URL para a qual o `#lead-form` envia** (ache no JS do lead-form ou em `functions/`). O JS manda um `POST` JSON:

```json
{ "origem": "raio-x", "verba": "De R$ 5 a 15 mil", "canais": "Google, Meta", "custo_por_contato": "não sei",
  "meta": "Mais contatos", "nome": "…", "whatsapp": "…", "pagina": "https://…" }
```

Se a function do lead-form exigir outros nomes de campo (por exemplo `telefone` em vez de `whatsapp`), **pare e pergunte na issue** antes de mudar qualquer nome; não altere a function.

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
FIM4

echo "OK · criados:"
echo "  assets/css/complemento-v5.css · assets/js/complemento-v5.js"
echo "  docs/design/raiox-perguntas.fragment.html · docs/design/raiox-faq.jsonld.html · docs/design/RAIOX-perguntas.md"
echo "Agora: abra docs/design/RAIOX-perguntas.md e faça as 4 mudanças do index.html, uma a uma, com localhost:8080 aberto."
echo "Depois: preencha data-endpoint do #raiox-form (item 5 do doc) e rode a checagem final."
