// tests/rolagem/teste-rolagem.mjs · 24por7 · composição v5.6
// Uso:  node tests/rolagem/teste-rolagem.mjs http://localhost:8080   (ou o link do preview do PR)
// Requer: npm i -D playwright  &&  npx playwright install chromium
// Sai com código 1 se qualquer verificação falhar. Cole o resumo impresso no PR.
import { chromium } from 'playwright';

const URL_ALVO = process.argv[2] || 'http://localhost:8080';
const SECOES = ['para-quem', 'como-funciona', 'operacao', 'solucoes', 'contato'];
const TELAS = [
  { nome: 'celular 390', w: 390, h: 844, mobile: true },
  { nome: 'tablet 820', w: 820, h: 1180, mobile: true },
  { nome: 'desktop 1440', w: 1440, h: 900, mobile: false },
];
const falhas = [];
const ok = [];
const registra = (cond, msg) => (cond ? ok : falhas).push(msg);
const espera = (pg, ms) => pg.waitForTimeout(ms);

async function abrir(browser, tela, extra = {}) {
  const ctx = await browser.newContext({ viewport: { width: tela.w, height: tela.h }, isMobile: !!tela.mobile && extra.javaScriptEnabled !== false, hasTouch: !!tela.mobile, ...extra });
  if (extra.hora !== undefined) await ctx.addInitScript(`Date.prototype.getHours=function(){return ${extra.hora}}`);
  const pg = await ctx.newPage();
  const erros = [];
  pg.on('pageerror', (e) => erros.push(String(e)));
  await pg.goto(URL_ALVO, { waitUntil: 'load' });
  await espera(pg, 1500);
  return { ctx, pg, erros };
}

// espera a rolagem parar (posição igual por 800 ms, no máximo 10 s)
async function assentar(pg) {
  let ult = -1, igual = 0;
  for (let k = 0; k < 100 && igual < 8; k++) { const y = await pg.evaluate(() => Math.round(window.scrollY)); igual = y === ult ? igual + 1 : 0; ult = y; await espera(pg, 100); }
}

// título de uma seção está assentado (todas as palavras em y = 0)?
const tituloAssentado = (pg, id) => pg.evaluate((id) => {
  const ps = [...document.querySelectorAll('#' + id + ' .s-cabecalho .rev-palavra')];
  if (!ps.length) return true; // sem divisão (sem JS / reduzir movimento): texto normal
  return ps.every((p) => Math.abs(new DOMMatrix(getComputedStyle(p).transform).m42) < 1);
}, id);

// rola com a roda até o cabeçalho da seção ficar em ~40% da tela, no sentido pedido
async function levarAte(pg, id, h) {
  for (let k = 0; k < 400; k++) {
    const top = await pg.evaluate((id) => document.querySelector('#' + id + ' .s-cabecalho').getBoundingClientRect().top, id);
    const alvo = h * 0.4;
    if (Math.abs(top - alvo) < h * 0.12) return;
    await pg.mouse.wheel(0, Math.sign(top - alvo) * Math.min(Math.abs(top - alvo), h * 0.3));
    await espera(pg, 90);
  }
}

async function percurso(browser, tela, rotulo, extra) {
  const { ctx, pg, erros } = await abrir(browser, tela, extra);
  for (const id of SECOES) { await levarAte(pg, id, tela.h); await assentar(pg); await espera(pg, 1800); registra(await tituloAssentado(pg, id), `${rotulo} · ${tela.nome} · descendo · ${id} assenta`); }
  await pg.mouse.wheel(0, 99999); await espera(pg, 1500);
  for (const id of [...SECOES].reverse()) { await levarAte(pg, id, tela.h); await assentar(pg); await espera(pg, 1800); registra(await tituloAssentado(pg, id), `${rotulo} · ${tela.nome} · subindo · ${id} assenta`); }
  // recarregar já no fim e subir
  await pg.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await pg.reload({ waitUntil: 'load' }); await espera(pg, 1200);
  await pg.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await espera(pg, 800);
  for (const id of [...SECOES].reverse()) { await levarAte(pg, id, tela.h); await assentar(pg); await espera(pg, 1800); registra(await tituloAssentado(pg, id), `${rotulo} · ${tela.nome} · recarregado no fim, subindo · ${id} assenta`); }
  const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
  registra(sw <= tela.w, `${rotulo} · ${tela.nome} · sem rolagem lateral (${sw}px)`);
  registra(erros.length === 0, `${rotulo} · ${tela.nome} · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
  await ctx.close();
}

async function menu(browser, tela) {
  const { ctx, pg } = await abrir(browser, tela);
  for (const id of ['contato', 'como-funciona', 'para-quem', 'solucoes']) {
    await pg.evaluate((id) => document.querySelector('a[href="#' + id + '"]').click(), id);
    await assentar(pg); await espera(pg, 1600);
    const top = await pg.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), id);
    registra(top >= 0 && top <= 140 && (await tituloAssentado(pg, id)), `menu · ${tela.nome} · #${id} cai no topo com o título visível (top ${top})`);
  }
  await ctx.close();
}

async function estatico(browser, tela, rotulo, extra) {
  const { ctx, pg } = await abrir(browser, tela, extra);
  await pg.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)).catch(() => {});
  await espera(pg, 600);
  const escondidos = await pg.evaluate(() => [...document.querySelectorAll('main section, .feed__item, .roteiro__etapa, .quatro > .s-painel, .contato__grade > *')]
    .filter((e) => { const c = getComputedStyle(e); return parseFloat(c.opacity) < 0.99 || (c.clipPath !== 'none' && /100%/.test(c.clipPath)); }).length);
  const etapas = await pg.locator('.roteiro__etapa').count();
  registra(escondidos === 0 && etapas === 9, `${rotulo} · ${tela.nome} · tudo visível e parado (escondidos ${escondidos}, etapas ${etapas})`);
  await ctx.close();
}

async function giro(browser) {
  const { ctx, pg, erros } = await abrir(browser, TELAS[2]);
  for (const [w, h] of [[820, 1180], [390, 844], [1440, 900], [1180, 820], [844, 390], [1440, 900]]) {
    await pg.setViewportSize({ width: w, height: h }); await espera(pg, 900);
    for (let k = 0; k < 30; k++) { await pg.mouse.wheel(0, h * 0.4); await espera(pg, 50); }
    for (let k = 0; k < 30; k++) { await pg.mouse.wheel(0, -h * 0.4); await espera(pg, 50); }
    await espera(pg, 1000);
    const st = await pg.evaluate(() => ({ trava: document.querySelectorAll('.pin-spacer').length, radial: document.querySelector('.roteiro').classList.contains('roteiro--radial'), sw: document.documentElement.scrollWidth }));
    const esperado = w >= 1024 && st.radial ? 1 : 0;
    registra(st.trava === esperado && st.sw <= w, `giro · ${w}×${h} · trava ${st.trava} (esperado ${esperado}), largura ${st.sw}`);
  }
  registra(erros.length === 0, `giro · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
  await ctx.close();
}

async function contraste(browser, hora, rotulo) {
  const { ctx, pg } = await abrir(browser, TELAS[2], { hora, reducedMotion: 'reduce' });
  const ruins = await pg.evaluate(() => {
    const p = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
    const sobre = (t, b) => { const a = t.a + b.a * (1 - t.a); return { r: (t.r * t.a + b.r * b.a * (1 - t.a)) / a, g: (t.g * t.a + b.g * b.a * (1 - t.a)) / a, b: (t.b * t.a + b.b * b.a * (1 - t.a)) / a, a }; };
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
    const noite = document.documentElement.dataset.tema === 'noite';
    const base = { areia: [239, 232, 220], petroleo: [6, 36, 40], terminal: [4, 9, 12], cor: noite ? [9, 46, 58] : [11, 78, 72], noite: noite ? [7, 15, 38] : [12, 36, 48], rodape: [5, 11, 16] };
    const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const vistos = new Set();
    while (w.nextNode()) {
      const el = w.currentNode.parentElement; if (!w.currentNode.textContent.trim() || vistos.has(el)) continue; vistos.add(el);
      const cena = el.closest('[data-cena]'); if (!cena || el.closest('[aria-hidden="true"], script, style')) continue;
      // fundo em degradê (o CTA do tema noite) não é medido aqui: conferir à vista
      if ([...function* () { for (let a = el; a && a !== cena; a = a.parentElement) yield a; }()].some((a) => getComputedStyle(a).backgroundImage.includes('gradient'))) continue;
      const b0 = base[cena.dataset.cena]; let bg = { r: b0[0], g: b0[1], b: b0[2], a: 1 }; const cadeia = [];
      for (let a = el; a && a !== cena; a = a.parentElement) { const c = p(getComputedStyle(a).backgroundColor); if (c && c.a > 0) cadeia.push(c); }
      cadeia.reverse().forEach((c) => { bg = sobre(c, bg); });
      const cs = getComputedStyle(el); const fg = sobre(p(cs.color), bg);
      const l1 = lum(fg), l2 = lum(bg); const r = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && parseInt(cs.fontWeight) >= 700);
      if (r < (grande ? 3 : 4.5)) out.push(`${cena.dataset.cena} · "${w.currentNode.textContent.trim().slice(0, 30)}" ${r.toFixed(2)}`);
    }
    return out;
  });
  registra(ruins.length === 0, `contraste · ${rotulo} · ${ruins.length ? ruins.join(' | ') : 'todos os textos passam (AA)'}`);
  await ctx.close();
}


// Como funciona no desktop: a seção trava inteira (topo em 0), o título fica visível e a câmera passa pelas 9 etapas, nos dois sentidos
async function camera(browser, w, h) {
  const { ctx, pg, erros } = await abrir(browser, { nome: `${w}×${h}`, w, h });
  const ini = await pg.evaluate(() => { const t = ScrollTrigger.getAll().find((t) => t.pin); return t ? [t.start, t.end] : null; });
  if (!ini) { registra(false, `câmera · ${w}×${h} · a seção não travou`); await ctx.close(); return; }
  await pg.evaluate((y) => window.scrollTo(0, y - 200), ini[0]); await espera(pg, 600);
  const vistos = new Set(); let topoFora = 0, tituloSumiu = 0;
  const medir = async () => {
    const r = await pg.evaluate(() => { const s = document.getElementById('como-funciona'); const c = document.querySelector('.roteiro__contador');
      const ws = [...s.querySelectorAll('.s-cabecalho .rev-palavra')]; return { top: Math.round(s.getBoundingClientRect().top), cont: c ? c.textContent : '', y: window.scrollY,
        tit: ws.every((w) => Math.abs(new DOMMatrix(getComputedStyle(w).transform).m42) < 2) }; });
    return r;
  };
  for (const sentido of [1, -1]) {
    for (let k = 0; k < 120; k++) {
      await pg.mouse.wheel(0, sentido * 80); await espera(pg, 90);
      const r = await medir();
      const dentro = r.y > ini[0] + 40 && r.y < ini[1] - 40;
      if (dentro) { if (Math.abs(r.top) > 2) topoFora++; vistos.add(r.cont); }
      if (dentro && k % 6 === 0) { await espera(pg, 900); if (!(await medir()).tit) tituloSumiu++; }
      if (sentido === 1 && r.y > ini[1] + 300) break;
      if (sentido === -1 && r.y < ini[0] - 300) break;
    }
  }
  const etapas = [...vistos].filter((c) => /^\d\d \/ 09$/.test(c)).length;
  registra(topoFora === 0, `câmera · ${w}×${h} · a seção fica travada inteira durante o percurso (${topoFora} desvios)`);
  registra(etapas === 9, `câmera · ${w}×${h} · a câmera passa pelas 9 etapas (${etapas} vistas)`);
  registra(tituloSumiu === 0, `câmera · ${w}×${h} · o título fica visível durante a trava`);
  registra(erros.length === 0, `câmera · ${w}×${h} · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
  await ctx.close();
}


// Rolagem rápida (roda do mouse em rajada), descendo e subindo: a página nunca é puxada de volta
// e, quando a pessoa para, nenhum título visível fica escondido
async function rapida(browser, tela) {
  const { ctx, pg, erros } = await abrir(browser, tela);
  await pg.evaluate(() => { window.__rev = 0; window.__dir = 0; let ly = scrollY;
    addEventListener('wheel', (e) => { window.__dir = Math.sign(e.deltaY); }, { passive: true });
    addEventListener('scroll', () => { const y = scrollY; if (window.__dir && Math.sign(y - ly) === -window.__dir && Math.abs(y - ly) > 3) window.__rev++; ly = y; }, { passive: true }); });
  for (const sentido of [1, -1]) {
    for (let k = 0; k < 70; k++) { await pg.mouse.wheel(0, sentido * 450); await espera(pg, 35); }
    await assentar(pg); await espera(pg, 1500);
    const esc = await pg.evaluate(() => [...document.querySelectorAll('.s-cabecalho')].filter((c) => { const r = c.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; })
      .filter((c) => [...c.querySelectorAll('.rev-palavra')].some((w) => Math.abs(new DOMMatrix(getComputedStyle(w).transform).m42) > 2)).length);
    registra(esc === 0, `rápida · ${tela.nome} · ${sentido > 0 ? 'descendo' : 'subindo'} · nada escondido na tela ao parar (${esc})`);
  }
  const rev = await pg.evaluate(() => window.__rev);
  registra(rev === 0, `rápida · ${tela.nome} · a página nunca é puxada contra a rolagem (${rev})`);
  registra(erros.length === 0, `rápida · ${tela.nome} · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
  await ctx.close();
}


// A página abre numa largura e a janela muda depois (painel do app abrindo, janela redimensionada, tablet girando):
// as cenas abaixo do Como funciona continuam aparecendo
async function largura(browser, de, para) {
  const ctx = await browser.newContext({ viewport: { width: de, height: 756 } }); const pg = await ctx.newPage();
  const erros = []; pg.on('pageerror', (e) => erros.push(String(e)));
  await pg.goto(URL_ALVO, { waitUntil: 'load' }); await espera(pg, 1500);
  for (const w of para) { await pg.setViewportSize({ width: w, height: 756 }); await espera(pg, 1200); }
  for (const id of ['operacao', 'solucoes', 'contato']) {
    for (let k = 0; k < 120; k++) {
      const top = await pg.evaluate((id) => document.querySelector('#' + id + ' .s-cabecalho').getBoundingClientRect().top, id);
      if (Math.abs(top - 300) < 120) break;
      const d = top - 300;   /* passos menores perto do alvo, esperando a rolagem assentar: não passa do ponto */
      await pg.mouse.wheel(0, Math.abs(d) > 600 ? Math.sign(d) * 400 : d * 0.6); await espera(pg, Math.abs(d) > 600 ? 60 : 220);
    }
    await assentar(pg); await espera(pg, 1800);
    registra(await tituloAssentado(pg, id), `largura · abre em ${de}, muda para ${para.join(' → ')} · ${id} aparece`);
  }
  registra(erros.length === 0, `largura · ${de} → ${para.join(' → ')} · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
  await ctx.close();
}

const browser = await chromium.launch();
for (const tela of TELAS) await percurso(browser, tela, 'rolagem', {});
await percurso(browser, TELAS[2], 'rolagem noite', { hora: 21 });
for (const tela of [TELAS[0], TELAS[2]]) await menu(browser, tela);
for (const tela of [TELAS[0], TELAS[2]]) { await estatico(browser, tela, 'sem JS', { javaScriptEnabled: false }); await estatico(browser, tela, 'reduzir movimento', { reducedMotion: 'reduce' }); }
await giro(browser);
for (const [w, h] of [[1280, 720], [1440, 900], [1920, 1080]]) await camera(browser, w, h);
for (const tela of [TELAS[0], TELAS[2]]) await rapida(browser, tela);
await largura(browser, 900, [1210]); await largura(browser, 1210, [900]); await largura(browser, 900, [1440, 820, 1280]);
await contraste(browser, 12, 'dia'); await contraste(browser, 21, 'noite');
await browser.close();

console.log(`\n## Teste de rolagem v5.6 · ${URL_ALVO}\n`);
console.log(`Passaram ${ok.length} · Falharam ${falhas.length}\n`);
falhas.forEach((f) => console.log('- [ ] FALHOU: ' + f));
ok.forEach((o) => console.log('- [x] ' + o));
process.exit(falhas.length ? 1 : 0);
