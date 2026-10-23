// tests/rolagem/teste-funil.mjs · 24por7 · funil no card "Sites e landing pages"
// Uso: node tests/rolagem/teste-funil.mjs http://localhost:8080   (e de novo no preview do PR)
// Sai com código 1 se algo falhar. Cole o resumo no PR.
import { chromium } from 'playwright';
const URL_ALVO = process.argv[2] || 'http://localhost:8080';
const FINAL = '1.240 186 92 38 3,1%';
const ok = [], falhas = [];
const registra = (c, m) => (c ? ok : falhas).push(m);
const estado = (pg) => pg.evaluate(() => { const f = document.querySelector('.funil'); if (!f) return null;
  return { nums: [...f.querySelectorAll('[data-valor]')].map((n) => n.textContent).join(' '),
    cheias: [...f.querySelectorAll('.funil__barra')].every((b) => Math.abs(new DOMMatrix(getComputedStyle(b).transform).a - 1) < 0.01),
    transborda: [...f.querySelectorAll('*')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'hidden').length }; });
async function levar(pg, h) {
  for (let k = 0; k < 160; k++) {
    const top = await pg.evaluate(() => document.querySelector('.funil').getBoundingClientRect().top);
    const d = top - h * 0.45; if (Math.abs(d) < 80) return;
    await pg.mouse.wheel(0, Math.abs(d) > 600 ? Math.sign(d) * 400 : d * 0.6); await pg.waitForTimeout(Math.abs(d) > 600 ? 50 : 220);
  }
}
const browser = await chromium.launch();
for (const [w, h, nome] of [[1440, 900, 'desktop 1440'], [1280, 720, 'notebook 1280'], [390, 844, 'celular 390']]) {
  for (const [modo, extra] of [['normal', {}], ['reduzir movimento', { reducedMotion: 'reduce' }], ['sem JS', { javaScriptEnabled: false }]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...extra }); const pg = await ctx.newPage();
    const erros = []; pg.on('pageerror', (e) => erros.push(String(e)));
    await pg.goto(URL_ALVO, { waitUntil: 'load' }); await pg.waitForTimeout(1500);
    const e0 = await estado(pg);
    registra(!!e0, `${nome} · ${modo} · o card do funil existe`);
    if (!e0) { await ctx.close(); continue; }
    if (modo === 'sem JS') { registra(e0.nums === FINAL && e0.cheias, `${nome} · ${modo} · números finais e faixas cheias no HTML`); await ctx.close(); continue; }
    await levar(pg, h); await pg.waitForTimeout(1800);
    let e = await estado(pg); registra(e.nums === FINAL && e.cheias, `${nome} · ${modo} · descendo: números finais e faixas cheias (${e.nums})`);
    registra(e.transborda === 0, `${nome} · ${modo} · nada transborda no card`);
    await pg.mouse.wheel(0, 3500); await pg.waitForTimeout(1200); await levar(pg, h); await pg.waitForTimeout(1800);
    e = await estado(pg); registra(e.nums === FINAL && e.cheias, `${nome} · ${modo} · subindo: números finais e faixas cheias (${e.nums})`);
    registra(erros.length === 0, `${nome} · ${modo} · sem erros de JS ${erros.length ? '→ ' + erros.join(' | ') : ''}`);
    await ctx.close();
  }
}
await browser.close();
console.log(`\n## Teste do funil · ${URL_ALVO}\n\nPassaram ${ok.length} · Falharam ${falhas.length}\n`);
falhas.forEach((f) => console.log('- [ ] FALHOU: ' + f)); ok.forEach((o) => console.log('- [x] ' + o));
process.exit(falhas.length ? 1 : 0);
