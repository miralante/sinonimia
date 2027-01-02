#!/usr/bin/env node
'use strict';

/*
 * scripts/browser/smoke-offline.js — end-to-end check of the lazy dictionary and of
 * the offline copy, in a real browser.
 *
 *   node scripts/browser/smoke-offline.js
 *
 * What it proves:
 *   1. A cold visit downloads only the ACTIVE language's index (no other
 *      language, no detail chunks beyond what the page shows).
 *   2. Opening a word fetches just its small detail chunk and shows the
 *      example sentences and the translation link.
 *   3. The service worker stores the whole dictionary (both languages) in the
 *      background without adding a status message to the footer.
 *   4. Pictograms are cached as they are viewed; the app does not offer a bulk
 *      download of the full image set.
 *   5. With the network CUT and the page reloaded: the home renders, a word
 *      opens, the sentence game plays, and the other language works.
 *   6. Serving the same data again causes no re-download (data cache is keyed
 *      by content hash and survives).
 *
 * Needs Playwright (same PLAYWRIGHT_MODULE_PATH convention as ui-smoke.js).
 */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png',
};

function startServer(counter, everything) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    let file = path.resolve(ROOT, urlPath.replace(/^\/+/, '') || 'index.html');
    if (urlPath === '/') file = path.join(ROOT, 'index.html');
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); res.end('Not found'); return;
    }
    everything.push(urlPath);
    if (/\/js\/dict\./.test(urlPath)) counter.push(path.basename(urlPath));
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function waitForCacheCount(page, name, expected, timeout) {
  const deadline = Date.now() + timeout;
  let count = -1;
  while (Date.now() < deadline) {
    count = await page.evaluate(async (cacheName) => {
      if (!(await caches.keys()).includes(cacheName)) return -1;
      return (await (await caches.open(cacheName)).keys()).length;
    }, name);
    if (count >= expected) return count;
    await page.waitForTimeout(250);
  }
  throw new Error('Timed out waiting for ' + name + ' to reach ' + expected + ' entries; found ' + count);
}

async function waitForCachedPictogram(page, imageId, timeout) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const stored = await page.evaluate(async (id) => {
      const cache = await caches.open('sinonimia-img');
      return !!(await cache.match(new URL('/img/' + id + '.png', location.origin).href));
    }, imageId);
    if (stored) return;
    await page.waitForTimeout(250);
  }
  throw new Error('Timed out waiting for the viewed pictogram ' + imageId + ' to enter the image cache');
}

const manifest = (() => {
  const ctx = {}; ctx.globalThis = ctx;
  new Function('globalThis', fs.readFileSync(path.join(ROOT, 'assets/js/dictionary-data.js'), 'utf8'))(ctx);
  return ctx.SINONIMIA_DICTIONARY_DATA;
})();
const totalFiles = Object.values(manifest.languages)
  .reduce((n, l) => n + l.index.length + l.detail.length, 0);

async function main() {
  const served = [];
  const everything = [];
  const server = await startServer(served, everything);
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ serviceWorkers: 'allow', locale: 'es-ES' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  try {
    // 1. Cold visit: only the Spanish index.
    await page.goto(base + '/?lang=es#/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#word-list .card-item', { timeout: 60000 });
    const initial = served.slice();
    assert.ok(initial.length > 0 && initial.every((f) => /^dict\.es\.idx\.\d+\.js$/.test(f)),
      'La primera carga solo debe pedir el índice del idioma activo, pidió: ' + initial.join(', '));

    // 2. Open a word: one small detail chunk, with sentences and translation link.
    await page.goto(base + '/?lang=es#/word/subsanar');
    await page.waitForSelector('#detail-view:not([hidden]) h2', { timeout: 30000 });
    assert.equal((await page.locator('#detail-view h2').first().textContent()).trim(), 'Subsanar');
    assert.ok(await page.locator('#detail-view .sentences').count(), 'El detalle debe mostrar las frases de ejemplo');
    assert.ok(await page.locator('.detail-translation').count(), 'El detalle debe mostrar el enlace a la traducción');
    const detailChunks = served.filter((f) => /\.det\.\d+\.js$/.test(f));
    assert.ok(detailChunks.length <= 2, 'Abrir una palabra no debe pedir más de un fragmento de detalle: ' + detailChunks.join(', '));

    // 3. The whole dictionary is stored in the background.
    await waitForCacheCount(page, 'sinonimia-data', totalFiles, 120000);
    const stored = await page.evaluate(async () => (await (await caches.open('sinonimia-data')).keys()).length);
    assert.equal(stored, totalFiles, 'La caché de datos debe contener los ' + totalFiles + ' ficheros del diccionario');
    assert.equal(await page.locator('#offline-status').count(), 0, 'El pie no debe mostrar el estado de guardado offline');

    // Reopen a known word after the service worker controls the page so its
    // pictogram goes through the on-demand image cache before the network cut.
    const offlineSpanishEntry = await page.evaluate(() => {
      const entry = window.SinonimiaDictionary.entries('es').find((item) =>
        item.word && item.word.toLowerCase() === 'subsanar' && item.image && item.image.id);
      return entry && { id: entry.id, word: entry.word, imageId: entry.image.id };
    });
    assert.ok(offlineSpanishEntry, 'El índice español debe contener la palabra subsanar');
    await page.goto(base + '/?lang=es#/');
    await page.waitForSelector('#word-list .card-item', { timeout: 30000 });
    await page.goto(base + '/?lang=es#/word/' + encodeURIComponent(offlineSpanishEntry.id));
    await page.waitForSelector('#detail-view:not([hidden]) h2', { timeout: 30000 });
    await page.waitForFunction(() => {
      const img = document.querySelector('#detail-view .detail-image');
      return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 30000 });
    await waitForCachedPictogram(page, offlineSpanishEntry.imageId, 30000);

    // Pictograms are cached as viewed, not through a bulk-download offer.
    const pictogramRequests = () => everything.filter((p) => /^\/img\/\d+\.png$/.test(p)).length;
    assert.ok(pictogramRequests() < manifest.images.length / 2,
      'No se debe descargar el conjunto completo de pictogramas (' + pictogramRequests() + ')');
    assert.equal(await page.locator('#offline-images').count(), 0, 'No debe ofrecerse la descarga masiva de pictogramas');
    const storedImages = await page.evaluate(async () => (await (await caches.open('sinonimia-img')).keys()).length);
    assert.ok(storedImages > 0 && storedImages < manifest.images.length / 2,
      'La caché de imágenes debe contener pictogramas vistos, no el conjunto completo');

    // The offline journey also opens an English detail, so view and cache its
    // pictogram while online instead of relying on an uncached fallback.
    await page.goto(base + '/?lang=en#/');
    await page.waitForFunction(() => document.documentElement.lang === 'en' &&
      document.querySelectorAll('#word-list .card-item').length > 0, null, { timeout: 30000 });
    const offlineEnglishEntry = await page.evaluate(() => {
      const entry = window.SinonimiaDictionary.entries('en').find((item) =>
        item.id && item.word && item.image && item.image.id);
      return entry && { id: entry.id, word: entry.word, imageId: entry.image.id };
    });
    assert.ok(offlineEnglishEntry, 'The English index must contain at least one entry');
    await page.goto(base + '/?lang=en#/word/' + encodeURIComponent(offlineEnglishEntry.id));
    await page.waitForSelector('#detail-view:not([hidden]) h2', { timeout: 30000 });
    await page.waitForFunction(() => {
      const img = document.querySelector('#detail-view .detail-image');
      return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 30000 });
    await waitForCachedPictogram(page, offlineEnglishEntry.imageId, 30000);

    // 4. Network cut, page reloaded.
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 });
    await context.setOffline(true);
    // Let in-flight service-worker update checks settle before measuring the
    // app's offline requests. The checks are not part of the user journey.
    await page.waitForTimeout(500);
    const requestsBeforeCut = everything.length;
    await page.goto(base + '/?lang=es#/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#word-list .card-item', { timeout: 30000 });
    await page.goto(base + '/?lang=es#/word/' + encodeURIComponent(offlineSpanishEntry.id));
    await page.waitForSelector('#detail-view:not([hidden]) h2', { timeout: 30000 });
    assert.equal((await page.locator('#detail-view h2').first().textContent()).trim(), offlineSpanishEntry.word);
    assert.ok(await page.locator('#detail-view .sentences').count(), 'Sin conexión el detalle debe mostrar sus frases');

    await page.goto(base + '/?lang=es#/game/frase');
    await page.waitForSelector('#game-view .game-option', { timeout: 30000 });
    assert.equal(await page.locator('#game-view .game-option').count(), 3, 'El juego de la frase debe funcionar sin conexión');

    await page.goto(base + '/?lang=en#/');
    await page.waitForFunction(() => document.documentElement.lang === 'en' &&
      document.querySelectorAll('#word-list .card-item').length > 0, null, { timeout: 30000 });
    await page.goto(base + '/?lang=en#/word/' + encodeURIComponent(offlineEnglishEntry.id));
    await page.waitForSelector('#detail-view:not([hidden]) h2', { timeout: 30000 });
    assert.equal((await page.locator('#detail-view h2').first().textContent()).trim(), offlineEnglishEntry.word);

    // Nothing at all (shell, dictionary, pictograms) may reach the server while
    // offline, and the pictograms on screen must really be drawn.
    const offlineRequests = everything.slice(requestsBeforeCut).filter((urlPath) =>
      urlPath !== '/sw.js' && urlPath !== '/assets/js/dictionary-data.js');
    assert.deepEqual(offlineRequests, [], 'Sin conexión no deben pedirse recursos de la app al servidor: ' + offlineRequests.join(', '));
    await page.goto(base + '/?lang=es#/word/' + encodeURIComponent(offlineSpanishEntry.id));
    await page.waitForSelector('#detail-view:not([hidden]) .detail-image', { timeout: 30000 });
    // The pictogram comes from the image cache: wait until the browser has finished with it
    // (loaded or failed), then judge it. A single check right after the element appears races
    // the cache read on a slow runner.
    await page.waitForFunction(() => {
      const img = document.querySelector('#detail-view .detail-image');
      return !!img && img.complete;
    }, null, { timeout: 30000 });
    assert.ok(await page.locator('#detail-view .detail-image').evaluate((img) =>
      img.naturalWidth > 0), 'Sin conexión el pictograma de la palabra debe verse');

    // 5. Back online: nothing is downloaded again.
    await context.setOffline(false);
    const before = served.length;
    await page.goto(base + '/?lang=es#/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#word-list .card-item', { timeout: 30000 });
    await page.waitForTimeout(6000); // past the 3 s delay of the offline-copy request
    assert.equal(served.length, before, 'Con la copia offline completa no debe volver a descargarse el diccionario');
    // The full image set is never offered or downloaded.
    assert.equal(await page.locator('#offline-images').count(), 0, 'No debe aparecer una oferta de descarga masiva');
    const pictogramsAfter = pictogramRequests();
    await page.waitForTimeout(1500);
    assert.equal(pictogramRequests(), pictogramsAfter, 'No deben volver a descargarse pictogramas ya guardados');

    assert.deepEqual(errors, [], 'Errores de JavaScript en la página: ' + errors.join(' | '));
    console.log('Offline smoke PASS (' + totalFiles + ' dictionary files, ' + storedImages +
      ' viewed pictograms stored, ' + initial.length + ' index shard(s) on cold load)');
  } finally {
    await browser.close().catch(() => {});
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((error) => {
  console.error('Offline smoke FAIL: ' + (error.stack || error.message));
  process.exitCode = 1;
});
