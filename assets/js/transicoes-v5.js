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
      var zerar = function () { tl.pause(0); if (opc.aoZerar) opc.aoZerar(); };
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
      cenas.forEach(function (c) { if (c.st.isActive && c.tl.paused() && c.tl.progress() === 0) c.tocar(c.st); });
    }
    ScrollTrigger.addEventListener('scrollEnd', conferirCenas);
    ScrollTrigger.addEventListener('refresh', function () { requestAnimationFrame(conferirCenas); });
    window.addEventListener('pageshow', function () { requestAnimationFrame(conferirCenas); });
    function titulo(tl, secao, pos) { var h = $('.s-h2, .s-h1', secao); if (h) tl.from(dividir(h), { yPercent: 110, duration: D, ease: E, stagger: P }, pos || 0); }
    /* a cena anterior recua enquanto a próxima chega (e volta quando você sobe) */
    /* Só no desktop e só quando o texto da cena anterior já saiu da altura de leitura.
       No celular as seções são altas: recuar ali apagaria o que a pessoa ainda está lendo. */
    function recuar(anterior, proxima, intensidade) {
      var mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', function () {
        gsap.to($('.s-container', anterior), { opacity: intensidade || 0.6, y: -24, ease: 'none',
          scrollTrigger: { trigger: proxima, start: 'top 60%', end: 'top 15%', scrub: SUAVE } });
      });
    }

    /* Cortinas: em vez de recortar a seção inteira (clip-path redesenha tudo a cada quadro), uma placa da cor
       da atmosfera cobre a cena e encolhe com transform, que a placa de vídeo move sem redesenhar nada. */
    function cortina(secao) {
      var c = document.createElement('div'); c.className = 'cortina'; c.setAttribute('aria-hidden', 'true');
      secao.insertBefore(c, secao.firstChild); return c;
    }
    var topo = $('#topo'), pq = $('#para-quem'), cf = $('#como-funciona'), op = $('#operacao'), sol = $('#solucoes'), ct = $('#contato');

    /* ---------- TOPO ---------- */
    /* topo: a primeira tela aparece pronta e parada (nada some enquanto a página carrega).
       O título por palavra toca quando você VOLTA ao topo vindo de baixo. */
    var h1Topo = $('.s-h1', topo), palavrasTopo = h1Topo ? dividir(h1Topo) : [];
    ScrollTrigger.create({ trigger: topo, start: 'top top', end: 'bottom 35%',
      onEnterBack: function () { gsap.fromTo(palavrasTopo, { yPercent: 110 }, { yPercent: 0, duration: D, ease: E, stagger: P, overwrite: true }); } });
    gsap.to($('.topo__video', topo), { yPercent: 10, ease: 'none', scrollTrigger: { trigger: topo, start: 'top top', end: 'bottom top', scrub: true } });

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
    var tlCab2 = cena(cab2, function (tl) { titulo(tl, cab2, 0); tl.from($('.s-p', cab2), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 88%' });
    

    /* percurso das 9 etapas: travado no desktop (scrub, nos dois sentidos); no celular, cada etapa acende ao entrar e apaga ao sair */
    var roteiro = cf, etapas = q('.roteiro__etapa', cf), barras = q('.roteiro__progresso i', cf);
    /* o modo do percurso segue o desenho do roteiro: travado quando ele está radial (desktop largo),
       lista que acende ao entrar quando não está. Recria ao girar o tablet ou redimensionar, sem recarregar. */
    var acesoAntes = null;
    function acender(n) {
      var fios = q('.roteiro__fios path', cf), chave = n + ':' + fios.length;
      if (chave === acesoAntes) return; acesoAntes = chave;
      etapas.forEach(function (li, k) { li.classList.toggle('aceso', k <= n); li.classList.toggle('atual', k === n); });
      barras.forEach(function (b, k) { b.classList.toggle('aceso', k <= n); });
      fios.forEach(function (p, k) { p.classList.toggle('aceso', Math.floor(k / 2) <= n); });
    }
    /* ---------- Como funciona no desktop: CÂMERA SOBRE O MAPA ----------
       A seção trava inteira na tela (do título ao rodapé dela) e não anda mais para baixo.
       Quem se move é a câmera, dentro dela: começa na visão geral, viaja de etapa em etapa
       conforme você rola, e volta à visão geral antes de soltar a seção. Nada é escalado por
       cima do texto da página e nada some: a etapa atual ganha destaque, as vistas ganham o acento. */
    var pinST = null, listaST = null, camera = null;
    function limparPercurso() {
      if (pinST) { pinST.kill(true); pinST = null; }
      if (camera) { camera.desmontar(); camera = null; }
      roteiro.classList.remove('roteiro--percurso', 'roteiro--camera');
      etapas.forEach(function (li) { li.classList.remove('aceso', 'atual'); });
      if (listaST) { listaST.forEach(function (t) { t.kill(); }); listaST = null; gsap.set(etapas, { clearProps: 'opacity,transform' }); }
    }
    function montarCamera() {
      var palco = $('.roteiro__palco', cf), barra = $('.roteiro__progresso', cf);
      var janela = document.createElement('div'); janela.className = 'roteiro__janela';
      palco.parentNode.insertBefore(janela, palco); janela.appendChild(palco);
      var cont = $('.roteiro__contador', cf);
      if (!cont) { cont = document.createElement('p'); cont.className = 'roteiro__contador'; cont.setAttribute('aria-hidden', 'true'); $('.s-cabecalho', cf).appendChild(cont); }
      var medidas = null;
      palco.style.transformOrigin = '0 0';
      var alvo = { x: 0, y: 0, z: 1 }, agora = { x: 0, y: 0, z: 1 };
      function aplicar() { palco.style.transform = 'translate3d(' + agora.x.toFixed(1) + 'px,' + agora.y.toFixed(1) + 'px,0) scale(' + agora.z.toFixed(4) + ')'; }
      function seguir(_t, dt) {
        var k = 1 - Math.exp(-dt / 80);                                         /* ~80 ms para alcançar o alvo */
        var dx = alvo.x - agora.x, dy = alvo.y - agora.y, dz = alvo.z - agora.z;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1 && Math.abs(dz) < 0.0005) return;
        agora.x += dx * k; agora.y += dy * k; agora.z += dz * k; aplicar();
      }
      gsap.ticker.add(seguir);
      function medir() {
        var antes = palco.style.transform; palco.style.transform = 'none';
        var pr = palco.getBoundingClientRect(), jr = janela.getBoundingClientRect();
        var pts = etapas.map(function (li) { var r = li.getBoundingClientRect(); return { x: r.left + r.width / 2 - pr.left, y: r.top + r.height / 2 - pr.top }; });
        palco.style.transform = antes;
        var jw = jr.width, jh = jr.height, pw = pr.width, ph = pr.height;
        var zGeral = Math.min(1, jw / pw, jh / ph) * 0.96;                       /* tudo cabe na janela */
        var zEtapa = Math.max(zGeral * 1.35, Math.min(1.12, Math.max(jw / pw, jh / ph)));  /* perto, mas com o vizinho à vista */
        medidas = { jw: jw, jh: jh, pw: pw, ph: ph, pts: pts, zGeral: zGeral, zEtapa: Math.min(zEtapa, 1.25) };
      }
      function enquadrar(cx, cy, z) {
        var m = medidas, w = m.pw * z, h = m.ph * z;
        var x = w <= m.jw ? (m.jw - w) / 2 : Math.min(0, Math.max(m.jw - w, m.jw / 2 - cx * z));
        var y = h <= m.jh ? (m.jh - h) / 2 : Math.min(0, Math.max(m.jh - h, m.jh / 2 - cy * z));
        return { x: x, y: y, z: z };
      }
      /* pontos da viagem: visão geral → etapas 1..9 → visão geral */
      function ponto(k) {
        var m = medidas, n = m.pts.length;
        if (k <= 0 || k >= n + 1) return enquadrar(m.pw / 2, m.ph / 2, m.zGeral);
        var p = m.pts[k - 1]; return enquadrar(p.x, p.y, m.zEtapa);
      }
      var suave = function (t) { return t * t * (3 - 2 * t); };
      function ir(progresso, imediato) {
        if (!medidas) medir();
        var n = medidas.pts.length, f = progresso * (n + 1), k = Math.floor(f), t = suave(f - k);
        var a = ponto(k), b = ponto(Math.min(n + 1, k + 1));
        var x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
        alvo.x = x; alvo.y = y; alvo.z = z;
        if (imediato) { agora.x = x; agora.y = y; agora.z = z; aplicar(); }
        var atual = Math.round(f) - 1;
        acender(atual < 0 ? -1 : Math.min(n - 1, atual));
        var txt = atual >= 0 && atual < n ? String(atual + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') : 'visão geral';
        if (txt !== cont.textContent) cont.textContent = txt;
      }
      return {
        medir: medir, ir: ir, janela: janela,
        desmontar: function () {
          gsap.ticker.remove(seguir); palco.style.transform = ''; palco.style.transformOrigin = '';
          janela.parentNode.insertBefore(palco, janela); janela.remove(); if (cont) cont.remove();
        }
      };
    }
    function configurarPercurso() {
      var travar = window.innerWidth >= 1024 && roteiro.classList.contains('roteiro--radial');
      if ((travar && pinST) || (!travar && listaST)) return;
      limparPercurso();
      if (travar) {
        roteiro.classList.add('roteiro--percurso', 'roteiro--camera');
        camera = montarCamera();
        var paradas = etapas.length + 1;                                         /* visão geral, 9 etapas, visão geral */
        pinST = ScrollTrigger.create({
          trigger: cf, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          refreshPriority: 10,                                                   /* a trava é medida antes de tudo que vem depois dela */
          start: 'top top',
          end: function () { return '+=' + Math.round(paradas * Math.max(320, window.innerHeight * 0.42)); },
          onRefresh: function (st) { camera.medir(); camera.ir(st.progress, true); },
          onUpdate: function (st) { camera.ir(st.progress); },
          onEnter: function () { tlCab2.restart(); }, onEnterBack: function () { tlCab2.restart(); }
        });
        camera.medir(); camera.ir(pinST.progress, true);
        tlCab2.gatilhos.forEach(function (g) { g.disable(false); });
        tlCab2.progress(1).pause();
      } else {
        tlCab2.gatilhos.forEach(function (g) { g.enable(); });
        gsap.set(etapas, { opacity: 0.2, y: 16 });
        listaST = ScrollTrigger.batch(etapas, { start: 'top 94%', end: 'bottom 6%',
          onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: D, ease: E, stagger: P, overwrite: true }); },
          onEnterBack: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: D, ease: E, stagger: P, overwrite: true }); },
          onLeave: function (els) { gsap.set(els, { opacity: 0.2, y: -16, overwrite: true }); },
          onLeaveBack: function (els) { gsap.set(els, { opacity: 0.2, y: 16, overwrite: true }); } });
      }
      /* A trava pode nascer DEPOIS das cenas de baixo (a página abre estreita e a janela alarga, como no
         painel do app). Sem reordenar, Operação, Soluções e Contato ficavam com posições antigas, ~3.000 px
         adiantadas, e achavam que já tinham passado: o conteúdo ficava escondido na frente de quem lia. */
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }
    configurarPercurso();
    roteiro.addEventListener('roteiro:mudou', configurarPercurso);
    var larguraPercurso = window.innerWidth;
    window.addEventListener('resize', function () { if ((window.innerWidth >= 1024) !== (larguraPercurso >= 1024)) { larguraPercurso = window.innerWidth; configurarPercurso(); } larguraPercurso = window.innerWidth; });

    /* ---------- COMO FUNCIONA → OPERAÇÃO · fenda do terminal (scrub) ---------- */
    var l2 = $('.fenda--terminal .fenda__linha'), tx = $('.fenda--terminal .fenda__texto');
    gsap.timeline({ scrollTrigger: { trigger: op, start: 'top 96%', end: 'top 55%', scrub: SUAVE } })
      .fromTo(l2, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.28, ease: 'power2.inOut' })
      .fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.06 }, '<0.12')
      .to({}, { duration: 0.14 })
      .to(tx, { opacity: 0, duration: 0.06 })
      .fromTo(cortina(op), { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, duration: 0.5, ease: 'power2.out' })
      .to(l2, { opacity: 0, duration: 0.2 }, '-=0.3');
    var feed = $('.feed', op), itens = q('.feed__item', feed);
    var cab3 = $('.s-cabecalho', op);
    cena(cab3, function (tl) { titulo(tl, cab3, 0); tl.from($('.s-p', cab3), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 88%' });
    cena(feed, function (tl) {
      tl.from(feed, { y: 16, duration: D, ease: E }, 0)
        .set(itens, { opacity: 0.4 }, 0);
      itens.forEach(function (li, k) {
        tl.to(li, { opacity: 1, duration: 0.25 }, k ? '+=0.2' : 0.2)
          .add(decodificar($('.feed__acao', li), 0.55), '<0.1');
        if (k === 0) tl.add(function () { contar($('.feed__evento > span:nth-child(2)', li)); }, '<-0.4');
      });
      tl.add(function () { feed.classList.add('feed--rodou'); });
    }, { inicio: 'top 92%', aoZerar: function () { feed.classList.remove('feed--rodou'); } });

    /* ---------- OPERAÇÃO → SOLUÇÕES · folha que sobe (scrub); o terminal recua por baixo ---------- */
    gsap.fromTo(sol, { borderTopLeftRadius: 44, borderTopRightRadius: 44 }, { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none',
      scrollTrigger: { trigger: sol, start: 'top bottom', end: 'top 20%', scrub: SUAVE } });
    gsap.matchMedia().add('(min-width: 1024px)', function () {
      gsap.to($('.s-container', op), { scale: 0.95, opacity: 0.5, yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: sol, start: 'top 60%', end: 'top 15%', scrub: SUAVE } });
    });
    var cab4 = $('.s-cabecalho', sol);
    cena(cab4, function (tl) { titulo(tl, cab4, 0); tl.from($('.s-p', cab4), { y: 14, opacity: 0, duration: D, ease: E }, 0.2); }, { inicio: 'top 90%' });
    cena($('.quatro', sol), function (tl) {
      tl.from(q('.quatro > .s-painel', sol), { y: function (k) { return 30 + k * 20; }, opacity: 0, duration: D, ease: E, stagger: P * 1.4 }, 0)
        .from($('.centro', sol), { opacity: 0, y: 10, duration: D, ease: E }, 0.5);
    }, { inicio: 'top 97%', fim: 'bottom 6%', aoTocar: function () { q('.mini .feed__acao', sol).forEach(function (el, k) { contar(el, 0.4 + k * 0.1); }); } });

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
        q('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; if (img.decode) img.decode().catch(function () {}); });
      });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  })();
