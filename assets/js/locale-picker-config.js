/*
 * locale-picker-config.js — window.LocalePickerConfig, read by
 * assets/js/locale-picker.js on load. Must run before that script.
 *
 * Kept as an external file (not inline) so the CSP `script-src 'self'`
 * allows it. Language changes are applied in place by the hook registered
 * in assets/js/app.js (window.LocalePicker.onChange).
 */
/* Migración única de las claves antiguas de Sinonimia (estándar §3, Anexo A):
   'sinonimia-idioma' pasa a 'sinonimia:locale' y 'sinonimia-idioma:accessibility'
   a 'sinonimia:accessibility'. El valor se copia (si la clave nueva aún no existe)
   y la clave antigua se borra. Es idempotente. assets/js/i18n.js hace lo mismo al cargar
   el motor; este fichero cubre las páginas que no cargan el motor. */
(function () {
  var LEGACY_KEYS = [
    ['sinonimia-idioma', 'sinonimia:locale'],
    ['sinonimia-idioma:accessibility', 'sinonimia:accessibility']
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
  /* The drawer's saved reading settings. */
  settingsStorageKey: 'sinonimia:accessibility',
  /* Every key this app saves starts with 'sinonimia' ('sinonimia:' for the
     language and reading settings, 'sinonimia-' for progress), so the reset
     clears them all and never another app's keys. */
  storagePrefix: 'sinonimia',
  /* UI strings are inline in assets/js/i18n.js: skip HEAD discovery. */
  path: null,
  requiredLocales: ['es', 'en'],
  defaultLocale: 'en'
};
