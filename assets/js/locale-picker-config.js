/*
 * locale-picker-config.js — window.LocalePickerConfig, read by
 * assets/js/locale-picker.js on load. Must run before that script.
 *
 * Kept as an external file (not inline) so the CSP `script-src 'self'`
 * allows it. Language changes are applied in place by the hook registered
 * in assets/js/app.js (window.LocalePicker.onChange).
 */
/* One-time migration of the old Sinonimia keys (standard §3, Annex A). A legacy key is
     copied to the current key only when that key is still empty, then removed. Idempotent.
     assets/js/i18n.js runs the same list when the engine loads; this file covers the pages
     that do not load the engine. */
(function () {
  var LEGACY_KEYS = [
    ['sinonimia-idioma', 'sinonimia:locale'],
    ['sinonimia:accessibility', 'sinonimia:locale:accessibility'],
      ['sinonimia-idioma:accessibility', 'sinonimia:locale:accessibility']
  ];
  try {
    LEGACY_KEYS.forEach(function (pair) {
      var old = localStorage.getItem(pair[0]);
      if (old === null) return;
      if (localStorage.getItem(pair[1]) === null) localStorage.setItem(pair[1], old);
      localStorage.removeItem(pair[0]);
    });
  } catch (e) { /* storage may be off */ }
})();

window.LocalePickerConfig = {
  /* The language selector lives INSIDE the gear drawer, as its first row,
     and the gear stays alone in the header. */
  languageInDrawer: true,
  storageKey: 'sinonimia:locale',
  /* Every key this app saves starts with 'sinonimia' ('sinonimia:' for the
     language and reading settings, 'sinonimia-' for progress), so the reset
     clears them all and never another app's keys. */
  storagePrefix: 'sinonimia',
  /* UI strings are inline in assets/js/i18n.js: skip HEAD discovery. */
  path: null,
  requiredLocales: ['es', 'en'],
  defaultLocale: 'en'
};
