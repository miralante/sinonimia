/*
 * achievements-grid.js — draws the achievements of this browser in the
 * "Achievements" section of about/ (the "About the app" page).
 *
 * Texts come from assets/js/i18n.js (App.i18n) with the same keys as the main app.
 * The language is the one about/ shows (its data-lang attribute, set by
 * about.js). App.i18n resolves the language from ?lang first, so the URL is
 * kept on the language the page shows.
 *
 * Loaded after assets/js/achievements.js and about/about.js, at the bottom of
 * about/index.html.
 */
(function () {
  function shownLanguage() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "es";
  }

  function alignUrl(language) {
    var url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  }

  function paint() {
    var i18n = window.App.i18n;
    var list = SINONIMIA_ACHIEVEMENTS.list;
    var done = SINONIMIA_ACHIEVEMENTS.unlocked();
    var count = list.filter(function (a) { return !!done[a.id]; }).length;
    document.getElementById("achievements-count").textContent =
      i18n.t("achievementsCount", { n: count, total: list.length });
    SINONIMIA_ACHIEVEMENTS.render(document.getElementById("achievements-grid"), i18n.locale());
    document.documentElement.setAttribute("lang", i18n.locale());
  }

  /* about.js registered the handler that switches the blocks; keep it and repaint after it. */
  window.LocalePicker = window.LocalePicker || {};
  var switchBlocks = window.LocalePicker.onChange;
  window.LocalePicker.onChange = function (language) {
    if (typeof switchBlocks === "function") switchBlocks(language);
    if (language !== "es" && language !== "en") return;
    alignUrl(language);
    paint();
  };

  // Credit progress saved before achievements existed, then draw.
  alignUrl(shownLanguage());
  SINONIMIA_ACHIEVEMENTS.syncFromStorage();
  paint();
})();
