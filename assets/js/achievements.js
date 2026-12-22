/*
 * achievements.js — Sinonimia achievements ("logros"): the rules, the
 * progress they read and the badge grid.
 *
 * The engine (storage, the date of the first unlock, the rule that an
 * achievement is never taken away) is the suite's shared
 * assets/js/achievements-engine.js (window.ApptonomiaAchievements), a byte-identical
 * copy of apptonomia/scripts/suite/achievements-engine.js. This file keeps only
 * what is Sinonimia's: the six achievements, the progress they read and how
 * they are drawn.
 *
 * Used by assets/js/app.js (unlocks them at the natural progress events) and by
 * about/ ("About the app", which shows them).
 *
 * Storage: one localStorage key, `sinonimia-logros`, holding
 * { <achievement id>: <unlock timestamp in ms> }. Same key and shape as before
 * the migration to the shared engine, so earlier unlocks are kept. It shares the
 * `sinonimia-` prefix, so the settings page's "Clear my data" button wipes it
 * together with the rest of the progress.
 *
 * Most achievements are derived from progress already saved, so people who used
 * Sinonimia before this file existed get credit the first time either page
 * loads. `streak3` needs live game answers and `allTopics` needs the dictionary,
 * so assets/js/app.js passes those two in through check().
 *
 * Texts come from assets/js/i18n.js (`translate`): achievement<Name>,
 * achievement<Name>Desc, achievementLocked, achievementUnlockedAt.
 */
var SINONIMIA_ACHIEVEMENTS = (function () {
  var STORAGE_KEY = "sinonimia-logros";

  var LIST = [
    { id: "firstWord",  icon: "📖", key: "achievementFirstWord" },
    { id: "tenWords",   icon: "🌟", key: "achievementTenWords" },
    { id: "firstStar",  icon: "⭐", key: "achievementFirstStar" },
    { id: "streak3",    icon: "🔥", key: "achievementStreak3" },
    { id: "allTopics",  icon: "🎓", key: "achievementAllTopics" },
    { id: "mySentence", icon: "✍️", key: "achievementMySentence" }
  ];

  // Each rule reads one progress object (see progress()).
  var RULES = {
    firstWord: function (p) { return p.words >= 1; },
    tenWords: function (p) { return p.words >= 10; },
    firstStar: function (p) { return p.games >= 1; },
    streak3: function (p) { return p.streak >= 3; },
    allTopics: function (p) { return p.allTopics === true; },
    mySentence: function (p) { return p.sentences >= 1; }
  };

  var board = ApptonomiaAchievements.create({
    storageKey: STORAGE_KEY,
    catalog: LIST.map(function (a) {
      return { id: a.id, icon: a.icon, nameKey: a.key, descKey: a.key + "Desc", test: RULES[a.id] };
    }),
    t: function (key) { return window.App.i18n.t(key); }
  });

  // --- Progress saved on this device (private-mode browsers throw on localStorage) ---
  function readJson(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || "null");
      return value == null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function keysWithPrefix(prefix) {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) out.push(k);
      }
    } catch (e) {
      // Storage unavailable: nothing to derive.
    }
    return out;
  }

  // Sums a per-language list key (e.g. sinonimia-aprendidas-es + -en).
  function countListItems(prefix) {
    return keysWithPrefix(prefix).reduce(function (total, key) {
      var list = readJson(key, []);
      return total + (Array.isArray(list) ? list.length : 0);
    }, 0);
  }

  // Sums a per-language number key (e.g. sinonimia-juego-aciertos-es + -en).
  function countNumbers(prefix) {
    return keysWithPrefix(prefix).reduce(function (total, key) {
      var raw = 0;
      try { raw = parseInt(localStorage.getItem(key), 10); } catch (e) { raw = 0; }
      return total + (isNaN(raw) ? 0 : raw);
    }, 0);
  }

  /** The progress the rules read: saved on this device, plus what `extra` adds. */
  function progress(extra) {
    var p = {
      words: countListItems("sinonimia-aprendidas-"),
      games: countNumbers("sinonimia-juego-aciertos-"),
      sentences: countListItems("sinonimia-sentences-estrellas-"),
      streak: 0,
      allTopics: false
    };
    for (var key in extra || {}) {
      if (Object.prototype.hasOwnProperty.call(extra, key)) p[key] = extra[key];
    }
    return p;
  }

  /**
   * Checks every rule against saved progress plus `extra` (streak, allTopics),
   * saves the new unlocks and returns their ids (may be []).
   */
  function check(extra) {
    return board.evaluate(progress(extra));
  }

  /** Draws one badge per achievement inside `container` (a <ul>). */
  function render(container, language) {
    if (!container) return;
    var done = board.unlocked();
    container.innerHTML = "";
    LIST.forEach(function (a) {
      var isUnlocked = !!done[a.id];
      var item = document.createElement("li");
      item.className = "achievement-badge " + (isUnlocked ? "unlocked" : "locked");

      var icon = document.createElement("span");
      icon.className = "achievement-badge-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = a.icon;

      var name = document.createElement("span");
      name.className = "achievement-badge-name";
      name.textContent = window.App.i18n.t(a.key);

      var desc = document.createElement("span");
      desc.className = "achievement-badge-desc";
      desc.textContent = window.App.i18n.t(a.key + "Desc");

      var status = document.createElement("span");
      status.className = "achievement-badge-status";
      status.textContent = isUnlocked
        ? window.App.i18n.t("achievementUnlockedAt", {
            date: new Date(done[a.id]).toLocaleDateString(window.App.i18n.t("htmlLang"))
          })
        : window.App.i18n.t("achievementLocked");

      item.appendChild(icon);
      item.appendChild(name);
      item.appendChild(desc);
      item.appendChild(status);
      container.appendChild(item);
    });
  }

  return {
    list: LIST,
    unlocked: function () { return board.unlocked(); },
    check: check,
    syncFromStorage: function () { return check(); },
    render: render
  };
})();
