(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  let pendente = false;
  function marcar() {
    pendente = false;
    nav.classList.toggle('nav--rolou', window.scrollY > 8);
  }
  window.addEventListener('scroll', () => {
    if (pendente) return;
    pendente = true;
    window.requestAnimationFrame(marcar);
  }, { passive: true });
  marcar();
})();

(function () {
  const grupo = document.querySelector('.nav__grupo');
  if (!grupo) return;
  const botao = grupo.querySelector('.nav__abrir');
  const painel = grupo.querySelector('.nav__painel');
  let fechar = null;

  function definir(aberto) {
    window.clearTimeout(fechar);
    grupo.classList.toggle('nav__grupo--aberto', aberto);
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    painel.inert = !aberto;
  }

  const temHover = window.matchMedia('(hover: hover)');
  botao.addEventListener('click', () => {
    if (temHover.matches) { definir(true); return; }
    definir(botao.getAttribute('aria-expanded') !== 'true');
  });
  grupo.addEventListener('mouseenter', () => definir(true));
  grupo.addEventListener('mouseleave', () => { fechar = window.setTimeout(() => definir(false), 160); });
  grupo.addEventListener('focusout', (e) => { if (!grupo.contains(e.relatedTarget)) definir(false); });
  document.addEventListener('click', (e) => { if (!grupo.contains(e.target)) definir(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || botao.getAttribute('aria-expanded') !== 'true') return;
    definir(false);
    botao.focus();
  });
  definir(false);
})();

(function () {
  const botao = document.querySelector('.nav__menu-movel');
  const menu = document.getElementById('menu-movel');
  if (!botao || !menu) return;

  function definir(aberto) {
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !aberto;
    document.documentElement.classList.toggle('menu-aberto', aberto);
  }

  botao.addEventListener('click', () => definir(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) definir(false); });
  document.addEventListener('click', (e) => {
    if (menu.hidden || menu.contains(e.target) || botao.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    definir(false);
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hidden) return;
    definir(false);
    botao.focus();
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) definir(false); });
  definir(false);
})();
