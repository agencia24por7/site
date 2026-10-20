#!/usr/bin/env node
/* Gera assets/og-image-v43.jpg a partir de docs/design/og-card.html
   Uso: node scripts/gen-og-image.mjs */

import { chromium } from 'playwright';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { statSync } from 'node:fs';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cardUrl = pathToFileURL(resolve(raiz, 'docs/design/og-card.html')).href;
const saida = resolve(raiz, 'assets/og-image-v43.jpg');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(cardUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

await page.screenshot({ path: saida, type: 'jpeg', quality: 85 });
await browser.close();

const kb = (statSync(saida).size / 1024).toFixed(1);
console.log(`✔ ${saida} (${kb} KB)`);
if (kb > 300) console.warn('⚠ Acima de 300 KB — reduza a qualidade.');
