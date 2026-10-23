#!/usr/bin/env node
/* =====================================================================
   design-check.mjs · "Teste do designer"
   ---------------------------------------------------------------------
   Abre a página em desktop e celular, mede o CSS renderizado e compara
   com os tetos do sistema (docs/design/SISTEMA.md).

   Uso:
     node scripts/design-check.mjs                     # index.html local
     node scripts/design-check.mjs --url https://...   # site no ar / preview
     node scripts/design-check.mjs --save-baseline     # grava docs/qa/design-baseline.json
     node scripts/design-check.mjs --strict            # falha se passar do TETO

   Sem --strict, o teste é um "catraca": falha só se uma métrica ficar
   PIOR que a baseline gravada. Com --strict, falha se passar do teto.
   Imprime uma tabela em markdown para colar na descrição do PR.

   Exceções: o logotipo (.mk) e qualquer elemento com
   data-ignorar-check não entram na contagem.
   ===================================================================== */

import { chromium } from 'playwright';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const url = opt('--url', pathToFileURL(resolve(raiz, 'index.html')).href);
const baselinePath = resolve(raiz, 'docs/qa/design-baseline.json');

/* Tetos do sistema. Mudar aqui exige mudar SISTEMA.md junto. */
const TETOS = {
  tamanhosFonte: 8,   // 6 da escala + folga para clamp arredondar
  familias:      2,   // Nunito, Space Mono
  pesos:         3,   // 400, 700, 800
  raios:         6,   // 10 (selo), 24 (painel), 3 formas da atmosfera (% compostos), 999 (pilula)
  fundosSecao:   4,   // 24K-90 · cenas v5 aprovadas pelo dono em 21/10: areia, petróleo, terminal, rodapé
  fundos:        21,  // 24K-90 · cenas v5 aprovadas pelo dono em 21/10: +9 superfícies (cenas, cortinas, trama, grade, nav, selos areia)
  paddingsSecao: 4,   // 24K-90 · cenas v5 aprovadas pelo dono em 21/10: câmera do Como funciona + folha Soluções sobre Operação
  clicaveisCorpo: 18, // topo 2 + solucoes 5 + operacao-completa 1 + para-quem 4 tabs + 4 links perfil + contato 2
  clicaveisNav:   10, // logo + 7 links (Para quem, Como funciona, 4 Soluções, Contato) + tema + WhatsApp
  primarios:      3,  // topo, contato (2)
  setasEmLinks:   0,  // "→" no fim de link/botao
};

const IGNORAR = ['.mk', '[data-ignorar-check]'];
const VIEWPORTS = [
  { nome: 'desktop', width: 1440, height: 900 },
  { nome: 'celular', width: 390, height: 844 },
];

/* Roda dentro da página */
function medirNaPagina(ignorar) {
  const vis = (e) => e.getClientRects().length > 0;
  const ign = (e) => ignorar.some((s) => e.closest(s));
  const pular = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH', 'LINE', 'CIRCLE', 'RECT', 'G', 'USE']);
  const seletor = (e) => {
    let s = e.tagName.toLowerCase();
    if (e.id) s += '#' + e.id;
    else if (e.classList.length) s += '.' + [...e.classList].slice(0, 2).join('.');
    return s;
  };
  const els = [...document.querySelectorAll('body *')]
    .filter((e) => !pular.has(e.tagName) && vis(e) && !ign(e));
  const temTexto = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

  /* Conta valores distintos e guarda até 3 exemplos de onde aparecem */
  const contar = (fn) => {
    const m = new Map();
    for (const e of els) {
      const v = fn(getComputedStyle(e), e);
      if (v == null) continue;
      if (!m.has(v)) m.set(v, []);
      if (m.get(v).length < 3) m.get(v).push(seletor(e));
    }
    return Object.fromEntries([...m.entries()].sort());
  };

  const transparente = 'rgba(0, 0, 0, 0)';
  const tamanhosFonte = contar((s, e) => (temTexto(e) ? s.fontSize : null));
  const familias = contar((s, e) => (temTexto(e) ? s.fontFamily.split(',')[0].replace(/["']/g, '').trim() : null));
  const pesos = contar((s, e) => (temTexto(e) ? s.fontWeight : null));
  const raios = contar((s) => {
    const r = s.borderRadius;
    if (!r || r === '0px') return null;
    const visivel = s.backgroundColor !== transparente || s.backgroundImage !== 'none' || parseFloat(s.borderTopWidth) > 0;
    return visivel ? r : null;
  });
  const fundos = contar((s) => (s.backgroundColor !== transparente ? s.backgroundColor : null));
  const blocos = new Set(['SECTION', 'NAV', 'HEADER', 'FOOTER']);
  const fundosSecao = contar((s, e) => (blocos.has(e.tagName) && s.backgroundColor !== transparente ? s.backgroundColor : null));

  const secoes = [...document.querySelectorAll('section')].filter((e) => vis(e) && !ign(e));
  const paddingsSecao = {};
  for (const sec of secoes) {
    const s = getComputedStyle(sec);
    const k = `${s.paddingTop} / ${s.paddingBottom}`;
    (paddingsSecao[k] ??= []).push(seletor(sec));
  }

  const clicaveis = [...document.querySelectorAll('a[href], button, [role="button"]')].filter((e) => vis(e) && !ign(e));
  const emNav = (e) => !!e.closest('nav, header');
  const emRodape = (e) => !!e.closest('footer');
  const corpo = clicaveis.filter((e) => !emNav(e) && !emRodape(e));
  const nav = clicaveis.filter(emNav);
  const texto = (e) => e.textContent.replace(/\s+/g, ' ').trim();

  return {
    tamanhosFonte, familias, pesos, raios, fundosSecao, fundos, paddingsSecao,
    clicaveisCorpo: corpo.map(texto),
    clicaveisNav: nav.map(texto),
    primarios: [...document.querySelectorAll('.s-btn--primario')].filter(vis).map(texto),
    setasEmLinks: clicaveis.filter((e) => /[→›»]\s*$/.test(texto(e))).map(texto),
    palavras: document.body.innerText.trim().split(/\s+/).length,
    alturaPagina: document.documentElement.scrollHeight,
  };
}

const tamanho = (v) => (Array.isArray(v) ? v.length : Object.keys(v).length);

async function medir(browser, vp) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  /* rola até o fim para disparar qualquer reveal e voltar ao topo */
  await page.evaluate(async () => {
    const passo = window.innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  const r = await page.evaluate(medirNaPagina, IGNORAR);
  await page.close();
  return r;
}

const browser = await chromium.launch();
const resultados = {};
for (const vp of VIEWPORTS) resultados[vp.nome] = await medir(browser, vp);
await browser.close();

/* Consolida: o pior dos dois viewports vale */
const metricas = {};
for (const k of Object.keys(TETOS)) {
  metricas[k] = Math.max(...VIEWPORTS.map((vp) => tamanho(resultados[vp.nome][k])));
}

const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : null;
const strict = flag('--strict');
let falhas = 0;

const linhas = [['Métrica', 'Agora', 'Baseline', 'Teto', 'Status']];
for (const [k, teto] of Object.entries(TETOS)) {
  const agora = metricas[k];
  const base = baseline?.metricas?.[k];
  let status = '✅';
  if (strict && agora > teto) { status = '❌ acima do teto'; falhas++; }
  else if (!strict && base != null && agora > base) { status = '❌ pior que a baseline'; falhas++; }
  else if (agora > teto) status = '⚠️ acima do teto';
  linhas.push([k, String(agora), base == null ? '–' : String(base), String(teto), status]);
}

console.log(`\n## Teste do designer · ${url}\n`);
console.log(linhas.map((l) => `| ${l.join(' | ')} |`).join('\n').replace(/\n/, '\n|---|---|---|---|---|\n'));
console.log(`\nPalavras: ${resultados.desktop.palavras} · Altura desktop: ${resultados.desktop.alturaPagina}px · celular: ${resultados.celular.alturaPagina}px\n`);

/* Detalhe de tudo que está acima do teto, para o agente saber onde mexer */
for (const [k, teto] of Object.entries(TETOS)) {
  if (metricas[k] <= teto) continue;
  console.log(`### ${k} (teto ${teto})`);
  for (const vp of VIEWPORTS) {
    const v = resultados[vp.nome][k];
    if (tamanho(v) <= teto && !Array.isArray(v)) continue;
    console.log(`- ${vp.nome}:`);
    if (Array.isArray(v)) v.forEach((t) => console.log(`  - "${t}"`));
    else for (const [val, onde] of Object.entries(v)) console.log(`  - ${val}  ←  ${onde.join(', ')}`);
  }
  console.log('');
}

if (flag('--save-baseline')) {
  mkdirSync(dirname(baselinePath), { recursive: true });
  writeFileSync(baselinePath, JSON.stringify({ url, data: new Date().toISOString(), metricas }, null, 2));
  console.log(`Baseline gravada em ${baselinePath}`);
}

if (falhas) {
  console.log(`\n${falhas} métrica(s) falharam. O PR não deve abrir assim.`);
  process.exit(1);
}
console.log(strict ? '\nTudo dentro do teto.' : '\nNada piorou em relação à baseline.');

