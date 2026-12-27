/*
 * about.js — shared language switcher for the /about/ pages
 * (about/index.html, about/privacidad.html, …).
 *
 * The /about/ and /legal/ pages do not load assets/js/app.js. Each one ships its own ES/EN
 * content marked with `data-lang-block="es"` / `="en"`. The language is the
 * one the shared picker (gear drawer) stores; `?lang=…` forces one for a deep link.
 * On a first visit it is the browser's, which assets/js/prepaint.js has already set.
 *
 * The matching styles live in assets/css/styles.css, scoped to `.page-about` /
 * `.page-privacidad` (see the `[data-lang-block]` display rules at the
 * bottom of the stylesheet).
 *
 * Loaded synchronously at the bottom of each about/* page (no async /
 * defer) so the button handlers attach as soon as the DOM is parsed.
 */
(function () {
  var root = document.documentElement;
  /* The key the shared locale picker (assets/js/locale-picker.js) saves the choice under. */
  var STORAGE_KEY = "sinonimia:locale";
  var params = new URLSearchParams(location.search);
  var requested = params.get("lang");
  var stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
    /* This page loads before locale-picker-config.js, which runs the one-time
       migration of the old key, so the value may still be under the old key. */
    if (stored === null) stored = localStorage.getItem("sinonimia-idioma");
  } catch (e) {
    stored = null;
  }
  /* A ?lang= deep link wins; otherwise the language picked on the other pages. */
  if (requested === "es" || requested === "en") {
    root.setAttribute("data-lang", requested);
  } else if (stored === "es" || stored === "en") {
    root.setAttribute("data-lang", stored);
  } else if (root.lang === "es" || root.lang === "en") {
    /* First visit: prepaint.js, in <head>, has set <html lang> from the browser's languages. */
    root.setAttribute("data-lang", root.lang);
  }
  /* <html data-lang> drives the [data-lang-block] rules; <html lang> is what a screen
     reader announces, so both follow the language. */
  function setLang(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);
    /* The title and the names for screen readers cannot come in [data-lang-block] pairs. */
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    document.querySelectorAll("[data-aria-" + lang + "]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-aria-" + lang));
    });
  }
  /* A ?lang= deep link follows the language on screen, so a reload keeps the one just
     picked. An address without ?lang stays without it. */
  function alignUrl(lang) {
    var url = new URL(location.href);
    if (!url.searchParams.has("lang")) return;
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  setLang(root.getAttribute("data-lang"));
  alignUrl(root.getAttribute("data-lang"));
  /* The shared picker calls this on every change. The text of these pages is in
     [data-lang-block] pairs, not in data-i18n, so this is what re-translates it. */
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.LocalePicker || typeof window.LocalePicker.repaint !== 'function') return;
    window.LocalePicker.repaint(function (locale) {
      if (locale !== "es" && locale !== "en") return;
      alignUrl(locale);
      setLang(locale);
    });
  });

  /* ---------------------------------------------------------------
    * Shared footer injector (sinonimia dialect).
    *
    * Sinonimia uses [data-lang-block="es"|"en"] paired with CSS
    * selectors that match `<html data-lang="es">` (see assets/css/styles.css
    * `.page-about` / `.page-privacidad` blocks at the bottom of the
    * stylesheet). The CSS already handles show/hide; this injector
    * just has to generate the right pair of <a data-lang-block>
    * children inside any <footer data-footer-app> marker.
    *
    * Shared content (always emitted, same in every page):
    *   - "Ir al diccionario"   (es, href="../index.html")
    *   - "Go to the dictionary" (en, href="../index.html")
    *
    * Page-specific pairs are declared via the data-footer-extra
    * attribute on the marker, encoded as
    *   data-footer-extra="es-text|en-text|es-href|en-href"
    * (the 4 fields separated by `|` and ES/EN separated by `^`).
    *
    * Idempotent: a footer that already has children is skipped.
    * --------------------------------------------------------------- */
  function injectFooter() {
    var footers = document.querySelectorAll("footer[data-footer-app]");
    for (var i = 0; i < footers.length; i++) {
      var footer = footers[i];
      if (footer.childNodes && footer.childNodes.length > 0) continue;
      var extraClass = footer.getAttribute("data-footer-class");
      if (extraClass) footer.className = (footer.className ? footer.className + " " : "") + extraClass;
      var html = "";
      html += '<a class="btn" href="../index.html" data-lang-block="es">Ir al diccionario</a>';
      html += '<a class="btn" href="../index.html" data-lang-block="en">Go to the dictionary</a>';
      /* Optional page-specific pair. Format: "es-text^en-text^es-href|en-href" */
      var extra = footer.getAttribute("data-footer-extra");
      if (extra) {
        var parts = extra.split("^");
        if (parts.length === 3) {
          var esText = parts[0];
          var enText = parts[1];
          var hrefs = parts[2].split("|");
          if (hrefs.length === 2) {
            html += '<a class="btn" href="' + hrefs[0] + '" data-lang-block="es">' + esText + '</a>';
            html += '<a class="btn" href="' + hrefs[1] + '" data-lang-block="en">' + enText + '</a>';
          }
        }
      }
      footer.innerHTML = html;
    }
  }
  injectFooter();
})();