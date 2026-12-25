'use strict';
/* App-owned checks for the shared UI crawler (scripts/browser/ui-smoke.js, the suite canon in
   apptonomia). This file belongs to sinonimia: it is not synced, and holds only what sinonimia does.
   The crawler calls the functions below; see apptonomia/doc for the contract. */
module.exports = function (h) {
  const { NAV_TIMEOUT, SETTLE_MS, assert, walk, ANSWER_SELECTOR, clickFirstVisible, answerVisibleQuestions } = h;
async function exerciseSinonimia(page, route) {
  let actions = 0;
  // The reading settings live in the shared drawer (the ⚙️ in the
  // header), as in the rest of the suite: they are opened, touched and
  // closed so as not to cover the rest of the walk-through.
  const drawer = page.locator('#accessibility-settings');
  /* The panel slides in (transition: transform 0.16s) and receives the
     is-open class on the next frame. The clickFirstVisible helper
     clicks with force:true, that is, without waiting for the element to be
     stable: mid-transition the click is computed outside the panel and
     fails with "Element is outside of the viewport". Here the click is
     normal, so Playwright waits for the control to stop moving. */
  const tapSetting = async (selector) => {
    const control = drawer.locator(selector).first();
    if (!await control.isVisible().catch(() => false)) return false;
    await control.click({ timeout: 5000 }).catch(() => false);
    await page.waitForTimeout(SETTLE_MS);
    return true;
  };

  await page.locator('.locale-settings-trigger').first().click().catch(() => {});
  await drawer.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  await tapSetting('[data-settings-size="large"]');
  await tapSetting('[data-settings-size="small"]');
  await tapSetting('[data-settings-size="normal"]');
  await tapSetting('[data-settings-contrast]');
  await tapSetting('[data-settings-contrast]');
  await tapSetting('[data-settings-close]');
  if (route.includes('/game/')) {
    // The dictionary loads lazily, so the game renders after DOMContentLoaded.
    await page.waitForSelector(ANSWER_SELECTOR, { state: 'visible', timeout: NAV_TIMEOUT }).catch(() => {});
    actions += await answerVisibleQuestions(page, 10);
    assert.ok(actions > 0, 'The Sinonimia game does not let you answer any question');
    return actions ? 1 : 0;
  }
  const search = page.locator('#search').first();
  if (await search.isVisible().catch(() => false)) {
    await search.fill('a');
    // The app debounces the search, so wait for the result state instead of
    // sleeping a fixed time.
    await page.waitForSelector('#word-list .card, #word-list .card-item, #no-results:not([hidden])',
      { state: 'attached', timeout: NAV_TIMEOUT })
      .catch(() => assert.fail('The Sinonimia search does not produce a visible state'));
    // A search with no match offers to look the text up elsewhere: two links
    // (dictionary, encyclopedia, each in a new tab) and two plain tips (search
    // the Internet, ask your chatbot) that name no product.
    await search.fill('zzqqxxnoword');
    // Wait for THIS query's suggestions (the search is debounced, and a previous
    // "no results" state may still be on screen).
    await page.waitForFunction(() => {
      const box = document.getElementById('no-results');
      const tips = document.getElementById('no-results-tips');
      return box && !box.hidden && tips && /zzqqxxnoword/.test(tips.textContent);
    }, null, { timeout: NAV_TIMEOUT })
      .catch(() => assert.fail('A search with no results must suggest searching elsewhere'));
    const external = await page.locator('#no-results-links a').evaluateAll(links =>
      links.map(a => ({ href: a.href, target: a.target, rel: a.rel })));
    assert.strictEqual(external.length, 2, 'Expected 2 external search links (dictionary and Wikipedia)');
    assert.strictEqual(await page.locator('#no-results-tips li').count(), 2,
      'Expected 2 tips (search the Internet and ask the chatbot)');
    const chatbotTip = await page.locator('#no-results-tips li').nth(1).textContent();
    assert.ok(/zzqqxxnoword/.test(chatbotTip),
      'The chatbot tip must include the searched word: ' + JSON.stringify(chatbotTip));
    external.forEach(link => {
      assert.ok(/^https:\/\//.test(link.href) && link.target === '_blank' && /noopener/.test(link.rel),
        'External links must be https, open in a new tab and carry noopener: ' + link.href);
    });
    await search.fill('a');
    await page.waitForSelector('#word-list .card, #word-list .card-item', { state: 'attached', timeout: NAV_TIMEOUT });
    actions += 1;
    const filter = page.locator('.filter-btn').nth(1);
    if (await filter.isVisible().catch(() => false)) { await filter.click(); actions += 1; }
    const alphabet = page.locator('#alphabet button:not([disabled])').first();
    if (await alphabet.isVisible().catch(() => false)) { await alphabet.click(); actions += 1; }
    const word = page.locator('a[href*="/word/"]').first();
    if (await word.isVisible().catch(() => false)) {
      await word.click();
      // The detail fields arrive in a small chunk fetched on demand.
      await page.waitForSelector('#detail-view:not([hidden]) h2', { state: 'attached', timeout: NAV_TIMEOUT })
        .catch(() => assert.fail('The word card does not open the detail'));
      actions += 1;
      await page.goBack({ waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT }).catch(() => {});
      await page.waitForTimeout(SETTLE_MS);
    }
    await clickFirstVisible(page, '#surpriseMe');
    actions += 1;
  }
  return actions ? 1 : 0;
}

  return {
    hashRoutes: ["?lang=es#/","?lang=es#/game","?lang=es#/game/palabra","?lang=es#/game/frase","?lang=en#/","?lang=en#/game"],
    skipForms: function (route) { return route.includes('/game/'); },
    journeyFor: async function (page, route) { return exerciseSinonimia(page, route); },
    nativeSettings: async function (page, baseUrl) {
      await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
      // A single settings control in the header, as in the other apps. A script adds it, so wait for it
      // first: count() does not wait.
      await page.locator('.locale-settings-trigger').first().waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
      assert.strictEqual(await page.locator('.locale-settings-trigger').count(), 1,
        'The Sinonimia header must have a single settings control');
      for (const legacy of ['#letra-mas', '#letra-menos', '#letra-normal', '#contraste-toggle']) {
        assert.strictEqual(await page.locator(legacy).count(), 0,
          `The duplicate control ${legacy} must not exist: it fights the drawer over the same setting`);
      }
      const before = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
      await page.locator('.locale-settings-trigger').click();
      await page.locator('[data-settings-size="large"]').click();
      const after = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
      assert.ok(after > before, 'The large size in the drawer must increase the visible text of Sinonimia');
      assert.strictEqual(await page.locator('html').getAttribute('data-a11y-text'), 'large');
      assert.strictEqual(await page.locator('[data-settings-contrast]').isChecked(), false);
      await page.locator('[data-settings-contrast]').check();
      assert.strictEqual(await page.locator('html').getAttribute('data-theme'), 'contrast',
        'High contrast must apply the contrast theme of the suite');
      assert.strictEqual(await page.locator('html').getAttribute('data-a11y-contrast'), 'high');
      assert.strictEqual(await page.locator('body').evaluate(node => node.classList.contains('high-contrast')), false,
        'Sinonimia must no longer carry its own high-contrast class');
      assert.deepEqual(
        await page.evaluate(() => JSON.parse(localStorage.getItem(window.LocalePickerConfig.settingsStorageKey || (window.LocalePickerConfig.storageKey + ':accessibility')))),
        { textSize: 'large', textSizeSet: true, theme: 'light', contrast: true },
        'The reading settings must be saved under the shared drawer key');
      await page.goto(baseUrl + '/config/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
      // Apps that moved their reset into the gear drawer have no /config/ erase page. The drawer
      // checks above cover their settings, so this step only runs where the erase page exists.
      if (await page.locator('#erase-iniciar').count() === 0) return;
      await page.evaluate(() => {
        localStorage.setItem('sinonimia-progreso', 'guardado');
        localStorage.setItem('calculia:progreso-prueba', 'conservar');
      });
      await page.locator('#erase-iniciar:visible').first().click();
      await page.locator('#erase-confirm').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
      await page.locator('#erase-cancel:visible').first().click();
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('sinonimia-progreso')), 'guardado',
        'Cancelling the erase must keep the data');
      await page.locator('#erase-iniciar:visible').first().click();
      await page.locator('#erase-confirm-btn:visible').first().click();
      await page.locator('#erase-resultado').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('sinonimia-progreso')), null,
        'Confirming must erase the Sinonimia data');
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('calculia:progreso-prueba')), 'conservar',
        'Erasing the Sinonimia data must leave the other projects alone');
    },
  };
};
