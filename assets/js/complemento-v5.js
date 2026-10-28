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
        var zap = document.getElementById('rx-zap').value.trim();
        var verba = document.getElementById('rx-verba').value;
        var custoVal = naoSei.checked ? 'não sei' : custo.value.trim();
        var metaVal = document.getElementById('rx-meta').value;
        var dados = {
          origem: 'raio-x',
          nome: nome,
          telefone: zap,
          whatsapp: zap,
          mensagem: 'Raio-X · verba: ' + verba + ' · canais: ' + canais.join(', ') + ' · custo por contato: ' + custoVal + ' · meta: ' + metaVal + ' · página: ' + location.href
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
            try { if (window.gtag) gtag('event', 'raiox_enviado', { origem: 'raio-x' }); } catch (_e) { erros24.modulo('raioX').reportar(_e); }
            try { if (window.fbq) fbq('trackCustom', 'RaioXEnviado'); } catch (_e) { erros24.modulo('raioX').reportar(_e); }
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
    gsap.fromTo(faq, { borderTopLeftRadius: 44, borderTopRightRadius: 44 }, { borderTopLeftRadius: 0, borderTopRightRadius: 0, immediateRender: false, ease: 'none',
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
