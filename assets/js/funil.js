/* =====================================================================
   funil.js · 24por7 · anima o funil do card de landing page
   Depende de GSAP + ScrollTrigger (os mesmos das transições). Ao entrar na tela,
   descendo ou subindo, as faixas crescem uma depois da outra (só transform) e os
   números contam; volta ao início só quando o card sai inteiro da tela.
   ===================================================================== */
(function () {
  var raiz = document.querySelector('.funil');
  if (!raiz || !window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var barras = [].slice.call(raiz.querySelectorAll('.funil__barra'));
  var nums = [].slice.call(raiz.querySelectorAll('[data-valor]'));
  var fmt = function (v, casas) { return v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }); };
  function zerar() {
    gsap.killTweensOf(barras); gsap.set(barras, { scaleX: 0 });
    nums.forEach(function (n) { var c = +(n.dataset.casas || 0); n.textContent = fmt(0, c) + (n.dataset.sufixo || ''); });
  }
  function tocar(self) {
    var rapido = Math.abs(self && self.getVelocity ? self.getVelocity() : 0) > 2600;
    gsap.killTweensOf(barras);
    if (rapido) { gsap.set(barras, { scaleX: 1 }); }
    else { gsap.fromTo(barras, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'expo.out', stagger: 0.09, delay: 0.15 }); }
    nums.forEach(function (n, k) {
      var alvo = +n.dataset.valor, c = +(n.dataset.casas || 0), suf = n.dataset.sufixo || '', o = { v: 0 };
      gsap.killTweensOf(o);
      if (rapido) { n.textContent = fmt(alvo, c) + suf; return; }
      gsap.to(o, { v: alvo, duration: 1.1, ease: 'power3.out', delay: 0.2 + Math.min(k, 3) * 0.09,
        onUpdate: function () { n.textContent = fmt(c ? o.v : Math.round(o.v), c) + suf; },
        onComplete: function () { n.textContent = fmt(alvo, c) + suf; } });
    });
  }
  zerar();
  ScrollTrigger.create({ trigger: raiz, start: 'top 92%', end: 'bottom 8%', onEnter: tocar, onEnterBack: tocar });
  ScrollTrigger.create({ trigger: raiz, start: 'top bottom', end: 'bottom top', onLeave: zerar, onLeaveBack: zerar });
  /* rede de segurança: se a rolagem parar com o card na tela e ainda zerado, toca */
  ScrollTrigger.addEventListener('scrollEnd', function () {
    var r = raiz.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0 && gsap.getProperty(barras[0], 'scaleX') === 0) tocar();
  });
})();
