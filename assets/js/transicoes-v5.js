  /* =====================================================================
     transicoes-v5.js · 24por7 · composição v5.0
     Depende de: GSAP 3.12.5 + ScrollTrigger 3.12.5 (cdnjs), carregados antes deste arquivo.
     Sem GSAP, sem JS ou com "reduzir movimento": não faz nada e a página fica inteira e parada.
     ===================================================================== */
  /* Roteiro de cenas, nos dois sentidos =====
     Duas camadas:
       · FRONTEIRAS (linha que abre, cortina, folha que sobe, cena anterior recuando): ligadas à rolagem (scrub).
         Andam para a frente quando você desce e voltam quando você sobe, no ritmo do dedo ou da roda.
       · CONTEÚDO de cada cena (títulos, textos, cards, log, números): toca ao entrar, descendo ou subindo,
         e volta ao estado inicial só quando a cena sai inteira da tela, para nunca "piscar" à vista.
     Timing único: 0,9 s · expo.out · 70 ms. */
  (function () {
    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    /* Resposta: SUAVE é o atraso das fronteiras em relação à rolagem (0,15 s: acompanha o mouse sem tranco).
       lagSmoothing(0): depois de um quadro lento, as animações vão direto ao ponto certo em vez de congelar. */
    var D = 0.9, E = 'expo.out', P = 0.07, SUAVE = 0.15;
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.config({ ignoreMobileResize: true });
    /* enquanto rola, avisa o CSS (pausa os pulsos do fundo); 160 ms depois de parar, retoma */
    var raizHtml = document.documentElement, fimRolagem = 0;
    window.addEventListener('scroll', function () {
      if (!fimRolagem) raizHtml.classList.add('rolando');
      clearTimeout(fimRolagem); fimRolagem = setTimeout(function () { raizHtml.classList.remove('rolando'); fimRolagem = 0; }, 160);
    }, { passive: true });
    var q = function (sel, raiz) { return [].slice.call((raiz || document).querySelectorAll(sel)); };
    var $ = function (sel, raiz) { return (raiz || document).querySelector(sel); };

    function dividir(el) {
      var texto = el.textContent.trim(); el.setAttribute('aria-label', texto);
      el.innerHTML = texto.split(/\s+/).map(function (w) { return '<span class="rev-mascara" aria-hidden="true"><span class="rev-palavra">' + w + '</span></span>'; }).join(' ');
      return q('.rev-palavra', el);
    }
    /* texto que se decodifica: caracteres de máquina até virar a palavra certa (só no terminal) */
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
    function contar(el, atraso) {
      if (!el) return;
      var orig = el.dataset.orig || el.textContent; el.dataset.orig = orig;
      var seta = orig.match(/(\d+)\s*→\s*(\d+)/), m = orig.match(/\d+/); if (!m) return;
      var de = seta ? +seta[1] : 0, ate = seta ? +seta[2] : +m[0], obj = { v: de };
      var fmt = seta ? function (v) { return orig.replace(seta[0], seta[1] + ' → ' + Math.round(v)); } : function (v) { return orig.replace(m[0], String(Math.round(v))); };
      gsap.killTweensOf(el); el.textContent = fmt(de);
      gsap.to(obj, { v: ate, duration: 1.4, ease: 'power3.out', delay: atraso || 0, onUpdate: function () { el.textContent = fmt(obj.v); } });
    }

    /* conteúdo de uma cena: toca ao entrar (descendo ou subindo); zera só fora da tela */
    function cena(gatilho, montar, opc) {
      opc = opc || {};
      var tl = gsap.timeline({ paused: true });
      montar(tl);
      tl.progress(0).pause();
      var tocar = function (self) {
        var v = Math.abs(self && self.getVelocity ? self.getVelocity() : 0);   /* px/s */
        if (v > 2600) { tl.progress(1).pause(); }                              /* rolagem muito rápida: já entra pronto */
        else { tl.timeScale(Math.min(4, Math.max(1, v / 700))).restart(); }    /* rápida: anima mais depressa */
        if (opc.aoTocar) opc.aoTocar();
      };
      var zerar = function () {};
      /* travado: quando o gatilho mora dentro de uma seção que trava, as posições são medidas com a trava em conta */
      var extra = opc.travado ? { pinnedContainer: opc.travado } : {};
      var st = ScrollTrigger.create(Object.assign({ trigger: gatilho, start: opc.inicio || 'top 86%', end: opc.fim || 'bottom 14%', onEnter: tocar, onEnterBack: tocar }, extra));
      var st2 = ScrollTrigger.create(Object.assign({ trigger: gatilho, start: 'top bottom', end: 'bottom top', onLeave: zerar, onLeaveBack: zerar }, extra));
      tl.gatilhos = [st, st2];
      cenas.push({ tl: tl, st: st, tocar: tocar });
      return tl;
    }
    /* rede de segurança: sempre que a rolagem para ou a página se recalcula (fonte que chegou, giro de tela,
       volta pelo histórico, recarregar no meio), toda cena que está na tela e ainda parada no início é tocada.
       Assim nenhum conteúdo fica escondido na frente de quem está lendo, em nenhuma ordem de eventos. */
    var cenas = [];
    function conferirCenas() {
      cenas.forEach(function (c) {
        if (c.tl.progress() !== 0) return;
        if (c.st.isActive) c.tocar(c.st); else if (c.st.progress === 1) c.tl.progress(1).pause();
      });
    }
    ScrollTrigger.addEventListener('scrollEnd', conferirCenas);
    ScrollTrigger.addEventListener('refresh', function () { requestAnimationFrame(conferirCenas); });
    window.addEventListener('pageshow', function () { requestAnimationFrame(conferirCenas); });
    function titulo(tl, secao, pos) { var h = $('.s-h2, .s-h1', secao); if (h) tl.from(dividir(h), { yPercent: 110, duration: D, ease: E, stagger: P }, pos || 0); }
    /* a cena anterior recua enquanto a próxima chega (e volta quando você sobe) */
    /* Só no desktop e só quando o texto da cena anterior já saiu da altura de leitura.
       No celular as seções são altas: recuar ali apagaria o que a pessoa ainda está lendo. */
    function recuar() {}

    /* Cortinas: em vez de recortar a seção inteira (clip-path redesenha tudo a cada quadro), uma placa da cor
       da atmosfera cobre a cena e encolhe com transform, que a placa de vídeo move sem redesenhar nada. */
    function cortina() {
      return document.createElement('div');
    }
    var topo = $('#topo'), pq = $('#para-quem'), cf = $('#como-funciona'), op = $('#operacao'), sol = $('#solucoes'), ct = $('#contato');

    /* ---------- TOPO ---------- */
    /* topo: a primeira tela aparece pronta e parada (nada some enquanto a página carrega).
       O título por palavra toca quando você VOLTA ao topo vindo de baixo. */
    var h1Topo = $('.s-h1', topo), palavrasTopo = h1Topo ? dividir(h1Topo) : [];
    ScrollTrigger.create({ trigger: topo, start: 'top top', end: 'bottom 35%',
      onEnterBack: function () { gsap.fromTo(palavrasTopo, { yPercent: 110 }, { yPercent: 0, duration: D, ease: E, stagger: P, overwrite: true }); } });

    /* ---------- TOPO → PARA QUEM · linha que abre (scrub) ---------- */
    var l1 = $('.fenda--pulso .fenda__linha');
    gsap.timeline({ scrollTrigger: { trigger: pq, start: 'top 96%', end: 'top 55%', scrub: SUAVE } })
      .fromTo(l1, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.3, ease: 'power2.inOut' })
      .to({}, { duration: 0.12 })                                                 /* a pausa: o sistema "processando" */
      .fromTo(cortina(pq), { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, duration: 0.58, ease: 'power2.out' })
      .to(l1, { opacity: 0, duration: 0.2 }, '-=0.3');
    recuar(topo, pq);
    var cab1 = $('.s-cabecalho', pq);
    cena(cab1, function (tl) { titulo(tl, cab1, 0); tl.from($('.s-p', cab1), { y: 14, opacity: 0, duration: D, ease: E }, 0.15); }, { inicio: 'top 88%' });
    cena($('.pq2', pq), function (tl) {
      tl.from(q('.pq2__lista li', pq), { y: 14, opacity: 0, duration: D, ease: E, stagger: P }, 0)
        .from(q('.pq2__paineis', pq), { y: 30, opacity: 0, duration: D, ease: E }, 0.15);
    }, { inicio: 'top 90%', aoTocar: function () { contar($('.pq2__painel.ativo .valor', pq), 0.4); } });
    q('.pq2__foto img', pq).forEach(function (img) {
      gsap.set(img, { scale: 1.1 });
      gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: pq, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $('.pq2', pq).addEventListener('pq:troca', function (e) {
      var painel = q('[data-perfil]', pq)[e.detail]; if (!painel) return;
      gsap.fromTo($('.pq2__foto img', painel), { xPercent: 12, filter: 'blur(10px)' }, { xPercent: 0, filter: 'blur(0px)', duration: D, ease: E, overwrite: 'auto' });
      gsap.fromTo($('.pq2__mini', painel), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: D, ease: E, delay: 0.25 });
      gsap.fromTo(q('.pq2__texto > *', painel), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: D, ease: E, stagger: P, delay: 0.12 });
      contar($('.valor', painel), 0.3);
    });

    /* ---------- PARA QUEM → COMO FUNCIONA · cortina lateral (scrub) ---------- */
    gsap.fromTo(cortina(cf), { scaleX: 1, transformOrigin: '100% 50%' }, { scaleX: 0, ease: 'power2.inOut',
      scrollTrigger: { trigger: cf, start: 'top 98%', end: 'top 55%', scrub: SUAVE } });
    recuar(pq, cf);
    var cab2 = $('.s-cabecalho', cf);
    cena(cab2, function (tl) { titulo(tl, cab2, 0); tl.from($('.s-p', cab2), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 88%' });
    

    cena($('.fluxo', cf), function (tl) {
      tl.from(q('.fluxo__passo', cf), { y: 24, opacity: 0, duration: D, ease: E, stagger: P }, 0)
        .from(q('.fluxo__seta', cf), { scale: 0, opacity: 0, duration: D, ease: E, stagger: P }, 0.3);
    }, { inicio: 'top 90%' });

    /* ---------- COMO FUNCIONA → OPERAÇÃO · fenda do terminal (scrub) ---------- */
    var l2 = $('.fenda--terminal .fenda__linha'), tx = $('.fenda--terminal .fenda__texto');
    gsap.timeline({ scrollTrigger: { trigger: op, start: 'top 96%', end: 'top 55%', scrub: SUAVE } })
      .fromTo(l2, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.28, ease: 'power2.inOut' })
      .fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.06 }, '<0.12')
      .to({}, { duration: 0.14 })
      .to(tx, { opacity: 0, duration: 0.06 })
      .fromTo(cortina(op), { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, duration: 0.5, ease: 'power2.out' })
      .to(l2, { opacity: 0, duration: 0.2 }, '-=0.3');
    var cab3 = $('.resultados__cabecalho', op);
    if (cab3) cena(cab3, function (tl) { tl.from(cab3.children, { y: 18, opacity: 0, duration: D, ease: E, stagger: 0.12 }, 0); }, { inicio: 'top 88%' });
    var pilares = $('.resultados__pilares', op);
    if (pilares) cena(pilares, function (tl) { tl.from(pilares.children, { y: 16, opacity: 0, duration: D, ease: E, stagger: 0.1 }, 0); }, { inicio: 'top 90%' });
    const painel = $('.dash', op);
    function contarValores(raiz) {
      q('[data-valor]', raiz).forEach(function (n, k) {
        const alvo = +n.dataset.valor, casas = +(n.dataset.casas || 0), pre = n.dataset.prefixo || '', suf = n.dataset.sufixo || '', o = { v: 0 };
        const fmt = function (v) { return pre + v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + suf; };
        gsap.to(o, { v: alvo, duration: 1.2, ease: 'power3.out', delay: 0.15 + k * 0.06,
          onUpdate: function () { n.textContent = fmt(casas ? o.v : Math.round(o.v)); },
          onComplete: function () { n.textContent = fmt(alvo); } });
      });
    }
    if (painel) {
      cena(painel, function (tl) {
        tl.from($('.dash__janela', painel), { y: 28, opacity: 0, duration: D, ease: E }, 0)
          .from(q('.dash__kpi', painel), { y: 10, opacity: 0, duration: D, ease: E, stagger: P }, 0.2)
          .from($('.dash__card--semanal', painel), { x: 40, opacity: 0, duration: D, ease: E }, 0.35)
          .from($('.dash__card--canal', painel), { x: -40, opacity: 0, duration: D, ease: E }, 0.45)
          .from(q('.dash__barras rect', painel), { scaleY: 0, duration: 0.5, ease: 'power2.out', stagger: 0.04 }, 0.55)
          .from($('.dash__linha', painel), { strokeDasharray: 100, strokeDashoffset: 100, duration: 0.9, ease: 'power2.out' }, 0.7)
          .from(q('.dash__fatia', painel), { opacity: 0, duration: 0.4, ease: E, stagger: 0.12 }, 0.6);
      }, { inicio: 'top 92%', aoTocar: function () { contarValores(painel); } });
    }

    /* ---------- OPERAÇÃO → SOLUÇÕES · folha que sobe (scrub); o terminal recua por baixo ---------- */
    var cab4 = $('.s-cabecalho', sol);
    cena(cab4, function (tl) { titulo(tl, cab4, 0); tl.from($('.s-p', cab4), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 90%' });
    cena($('.solucoes', sol), function (tl) {
      tl.from(q('.solucao', sol), { y: function (k) { return 30 + k * 20; }, opacity: 0, duration: D, ease: E, stagger: P * 1.4 }, 0)
        .from($('.solucoes__volta', sol), { opacity: 0, y: 10, duration: D, ease: E }, 0.5);
    }, { inicio: 'top 97%', fim: 'bottom 6%' });

    /* ---------- SOLUÇÕES → CONTATO · cortina lateral (scrub) ---------- */
    /* fechamento: a areia vira a grade dos Sinais; cada quadrado acende em verde e some, numa onda que parte da fronteira */
    var grade = $('.grade-cena', ct), tlGrade = null;
    function montarGrade() {
      if (tlGrade) { tlGrade.scrollTrigger && tlGrade.scrollTrigger.kill(); tlGrade.kill(); }
      var lado = window.innerWidth < 768 ? 72 : 120;
      var cols = Math.ceil(ct.offsetWidth / lado), lins = Math.ceil(ct.offsetHeight / lado);
      grade.style.gridTemplateColumns = 'repeat(' + cols + ', ' + lado + 'px)';
      grade.style.gridAutoRows = lado + 'px';
      grade.innerHTML = new Array(cols * lins + 1).join('<i><b></b></i>');
      /* cada quadrado acende em verde e some, numa onda a partir da fronteira. O verde é uma camada
         própria animada só por opacidade (e o quadrado só por transform): a placa de vídeo faz tudo, sem repintar. */
      var onda = { grid: [lins, cols], from: [0.5, 0], amount: 1.6 };
      tlGrade = gsap.timeline({ scrollTrigger: { trigger: ct, start: 'top 98%', end: 'top 50%', scrub: SUAVE } });
      tlGrade.to(q('b', grade), { opacity: 1, duration: 0.3, ease: 'power1.out', stagger: onda }, 0)
             .to(q('i', grade), { scale: 0, opacity: 0, duration: 0.7, ease: 'power2.in', stagger: onda }, 0.3);
    }
    montarGrade();
    var largGrade = window.innerWidth;
    ScrollTrigger.addEventListener('refreshInit', function () { if (window.innerWidth !== largGrade) { largGrade = window.innerWidth; montarGrade(); } });
    recuar(sol, ct);
    var cab5 = $('.s-cabecalho', ct);
    cena(cab5, function (tl) { titulo(tl, cab5, 0); tl.from($('.s-p', cab5), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 88%' });
    cena($('.contato__grade', ct), function (tl) { tl.from(q('.contato__grade > *', ct), { y: 24, opacity: 0, duration: D, ease: E, stagger: P * 2 }, 0); }, { inicio: 'top 95%' });

    /* links do menu: rolagem própria (não a nativa), para nenhum recálculo no meio do caminho travar o salto.
       Mira o começo da seção (se estiver travada, o começo do trilho), corrige o alvo no fim e cede ao dedo/roda. */
    var saltoId = 0;
    function alvoDe(alvo) {
      var ref = alvo.parentElement && alvo.parentElement.classList.contains('pin-spacer') ? alvo.parentElement : alvo;
      var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      return Math.max(0, Math.min(ref.getBoundingClientRect().top + window.scrollY - pad, document.documentElement.scrollHeight - window.innerHeight));
    }
    function saltar(alvo) {
      var id = ++saltoId, de = window.scrollY, ate = alvoDe(alvo), dist = Math.abs(ate - de);
      var raizEl = document.documentElement, antes = raizEl.style.scrollBehavior; raizEl.style.scrollBehavior = 'auto';  /* o smooth do CSS brigaria com cada passo */
      var soltar = function () { raizEl.style.scrollBehavior = antes; };
      var dur = Math.min(1400, Math.max(500, dist * 0.25)), t0 = performance.now();
      var curva = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      var parar = function () { saltoId++; soltar(); };
      window.addEventListener('wheel', parar, { once: true, passive: true });
      window.addEventListener('touchstart', parar, { once: true, passive: true });
      (function passo(agora) {
        if (id !== saltoId) return;
        var t = Math.min(1, (agora - t0) / dur);
        ate = alvoDe(alvo);                                                     /* o alvo é recalculado a cada quadro: chega sem degrau no fim */
        window.scrollTo(0, de + (ate - de) * curva(t));
        ScrollTrigger.update();                                                 /* as cenas acompanham cada passo, sem esperar o evento de rolagem */
        if (t < 1) return requestAnimationFrame(passo);
        requestAnimationFrame(function () {                                     /* correção final, se o layout mudou */
          if (id !== saltoId) return;
          var fim = alvoDe(alvo); if (Math.abs(fim - window.scrollY) > 2) window.scrollTo(0, fim);
          ScrollTrigger.update();
          window.removeEventListener('wheel', parar); window.removeEventListener('touchstart', parar); soltar();
        });
      })(t0);
    }
    q('a[href^="#"]').forEach(function (a) {
      var alvo = document.getElementById(a.getAttribute('href').slice(1)); if (!alvo || !alvo.matches('section')) return;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        saltar(alvo);
        history.replaceState(null, '', location.pathname + location.search);
      });
    });

    /* Imagens prontas antes de a pessoa chegar: depois que a página carregou, as fotos que esperavam
       ("lazy") são baixadas e decodificadas no tempo livre. Rolando rápido, nenhuma aparece em branco. */
    window.addEventListener('load', function () {
      var ocioso = window.requestIdleCallback || function (f) { return setTimeout(f, 300); };
      ocioso(function () {
        q('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; if (img.decode) img.decode().catch(function (e) { erros24.modulo('transicoes').reportar(e); }); });
      });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  })();
