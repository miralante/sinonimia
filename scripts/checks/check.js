#!/usr/bin/env node
/*
 * Sinonimia's check script. No dependencies (plain Node), so anyone can run
 * it without installing anything: node scripts/checks/check.js
 * The dictionary is checked again only when its files change; --all always
 * checks it (dictionary-check.js).
 *
 * Checks what an editor can't: that every example sentence really contains
 * the word it claims to contain, that no pictogram is missing, that
 * interface keys exist in every language, etc. Meant to run locally before
 * a commit and in CI on every pull request.
 *
 * Also enforces three Cloudflare Pages limits (per
 * https://developers.cloudflare.com/pages/limits/ and the matching pages
 * for _headers and _redirects):
 *
 *   - _redirects: max 2 000 static redirects + 100 dynamic (placeholder)
 *     redirects per file (2 100 total). If absent the check is skipped,
 *     which is sinonimia's current state.
 *   - _headers: max 100 rule lines (path-globs + Key: value lines) per
 *     file. Counting both kinds matches the wording in Cloudflare's
 *     pages/configuration/headers/ docs.
 *   - No shipped file may exceed 25 MB. The walker excludes .git/,
 *     node_modules/, .claude/, graphify-out*, and scripts/ingest/
 *     (sinonimia's batch content pipeline - multi-MB plaintext
 *     wordlists and ARASAAC cache files, never uploaded). 20 MB warns,
 *     25 MB fails.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, '..', '..');
const jsDir = path.join(ROOT, "assets", "js");
let errorCount = 0;

function fail(message) {
  console.error("✗ " + message);
  errorCount++;
}

function ok(message) {
  console.log("✓ " + message);
}

// Explicit Unicode escapes, not literal combining marks — same reason as
// in assets/js/app.js (Safari's regex engine mis-parses the literal range).
function normalize(text) {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

require("./source-files.js").run({ ROOT: ROOT, fail: fail, ok: ok });

// --- 3. Load the dictionaries and the interface texts without a browser ---
function loadAsGlobal(relativePath, pattern, replacement) {
  const src = fs.readFileSync(path.join(ROOT, relativePath), "utf8").split(pattern).join(replacement);
  // eslint-disable-next-line no-eval
  eval(src);
}

loadAsGlobal(
  "assets/js/dictionary-manifest.js",
  "window.SINONIMIA_DICTIONARY_SHARDS",
  "global.SINONIMIA_DICTIONARY_SHARDS"
);

function manifestDataFiles() {
  const manifest = global.SINONIMIA_DICTIONARY_SHARDS;
  if (!manifest || typeof manifest !== "object") {
    fail("assets/js/dictionary-manifest.js did not define a shard manifest");
    return [];
  }

  const files = [];
  const seen = new Set();
  Object.keys(manifest).forEach(function (language) {
    const shards = manifest[language];
    if (!Array.isArray(shards) || shards.length === 0) {
      fail("dictionary manifest: " + language + " has no shards");
      return;
    }
    shards.forEach(function (shard) {
      if (!shard || typeof shard.file !== "string" || typeof shard.src !== "string") {
        fail("dictionary manifest: invalid shard in " + language);
        return;
      }
      if (seen.has(shard.file)) {
        fail("dictionary manifest: shard listed twice: " + shard.file);
        return;
      }
      if (shard.src.split("?v=")[0] !== shard.file) {
        fail("dictionary manifest: file and src disagree for " + shard.file);
        return;
      }
      if (!/^assets\/js\/data\.[a-z0-9-]+(?:\.[a-z0-9-]+)*\.js$/.test(shard.file) ||
          !/^assets\/js\/data\.[a-z0-9-]+(?:\.[a-z0-9-]+)*\.js\?v=[a-f0-9]{10}$/.test(shard.src)) {
        fail("dictionary manifest: invalid shard path or URL for " + shard.file);
        return;
      }
      if (!fs.existsSync(path.join(ROOT, shard.file))) {
        fail("dictionary manifest: missing file " + shard.file);
        return;
      }
      seen.add(shard.file);
      files.push(shard.file);
    });
  });

  // A data file that exists on disk but is absent from the manifest would
  // look valid in a Node-only check and still be invisible in the browser.
  // Fail that drift explicitly so every future shard is wired into the boot
  // sequence.
  fs.readdirSync(jsDir).filter(function (file) {
    return /^data\.[a-z0-9-]+(?:\.[a-z0-9-]+)*\.js$/.test(file);
  }).forEach(function (file) {
    const relativePath = "assets/js/" + file;
    if (!seen.has(relativePath)) {
      fail("dictionary manifest: data file is not listed: " + relativePath);
    }
  });
  return files;
}

const dictionaryFiles = manifestDataFiles();
const languages = Object.keys(global.SINONIMIA_DICTIONARY_SHARDS || {});

// The service worker keeps two caches (see sw.js): the shell (FILES, tied to
// VERSION) and a data cache for the generated dictionary files, whose list it
// reads from assets/js/dictionary-data.js via importScripts. The shell must carry the
// manifest and the loader, must NOT list the (large, content-hashed) dictionary
// files, and must import the manifest.
const swPath = path.join(ROOT, "sw.js");
if (fs.existsSync(swPath)) {
  const swSource = fs.readFileSync(swPath, "utf8");
  const filesMatch = swSource.match(/FILES\s*=\s*\[([\s\S]*?)\]/);
  const cachedFiles = filesMatch
    ? Array.from(filesMatch[1].matchAll(/["']\.\/([^"']+)["']/g)).map(function (match) { return match[1]; })
    : [];
  ["assets/js/dictionary-data.js", "assets/js/dictionary-loader.js"].forEach(function (relativePath) {
    if (cachedFiles.indexOf(relativePath) === -1) {
      fail("sw.js: dictionary asset is missing from FILES: " + relativePath);
    }
  });
  cachedFiles.filter(function (file) { return /^assets\/js\/(?:dict|data)\./.test(file); }).forEach(function (file) {
    fail("sw.js: " + file + " must not be in FILES — dictionary files live in the data cache (DATA_CACHE)");
  });
  if (!/importScripts\(\s*['"]\.\/assets\/js\/dictionary-data\.js['"]\s*\)/.test(swSource)) {
    fail("sw.js: must importScripts('./assets/js/dictionary-data.js') to know which dictionary files to store offline");
  }
  if (!/DATA_CACHE/.test(swSource) || !/warm-dictionary/.test(swSource)) {
    fail("sw.js: the offline dictionary copy (DATA_CACHE / warm-dictionary) is missing");
  }
  if (!/IMG_CACHE/.test(swSource) || !/warm-images/.test(swSource)) {
    fail("sw.js: the offline pictogram copy (IMG_CACHE / warm-images) is missing");
  }
  ok("sw.js shell cache and dictionary data cache contract checked");
}
// The UI copy lives in assets/js/strings.<lang>.js (registered through App.i18n). The
// checks below read it as a flat dotted-key table, the same keys the page uses.
const I18N = (function () {
  const vm = require("vm");
  const table = {};
  for (const lang of ["es", "en"]) {
    let captured = null;
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/strings." + lang + ".js"), "utf8"), {
      window: { App: { i18n: { register(data) { captured = data; } } } },
    });
    const flat = {};
    (function walk(obj, prefix) {
      for (const [k, v] of Object.entries(obj)) {
        const key = prefix ? prefix + "." + k : k;
        if (v && typeof v === "object" && !Array.isArray(v)) walk(v, key); else flat[key] = v;
      }
    })(captured, "");
    table[lang] = flat;
  }
  return table;
})();

// --- 5. Every t("...") key app.js uses exists in every language ---
// "topic_" and "languageName_" aren't real keys: app.js builds them as
// t("topic_" + situacion) / t("languageName_" + lang), so the static scan
// only sees the prefix. The full keys (topic_tramites, languageName_es, ...)
// ARE checked, since they appear in full in assets/js/i18n.js and in index.html.
const DYNAMIC_PREFIXES = ["topic_", "languageName_"];
const appSrc = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
const usedKeys = new Set();
const keyRe = /\bt\(\s*["']([a-zA-Z0-9_-]+)["']/g;
let m;
while ((m = keyRe.exec(appSrc))) {
  if (DYNAMIC_PREFIXES.indexOf(m[1]) === -1) usedKeys.add(m[1]);
}

languages.forEach(function (language) {
  usedKeys.forEach(function (key) {
    if (!(key in I18N[language])) {
      fail("assets/js/i18n.js: missing key \"" + key + "\" for language \"" + language + "\"");
    }
  });
});
ok("interface keys checked (" + usedKeys.size + ") across " + languages.join(", "));

// --- 6. Every id app.js looks up with getElementById exists in index.html ---
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const usedIds = new Set();
const idRe = /getElementById\(["']([^"']+)["']\)/g;
while ((m = idRe.exec(appSrc))) usedIds.add(m[1]);

usedIds.forEach(function (id) {
  if (html.indexOf('id="' + id + '"') === -1) {
    fail("index.html: missing element with id=\"" + id + "\" (used in assets/js/app.js)");
  }
});
ok("DOM ids checked (" + usedIds.size + ")");

// --- 6b. Every data-i18n* key index.html uses exists in every language ---
// Unlike the literal t("...") calls checked in step 5, these keys are read
// dynamically at runtime (App.i18n.apply() in assets/js/i18n.js, and assets/js/app.js for
// data-i18n-html), so that static scan can't see them. A typo'd
// or missing key here doesn't throw — translate() falls back to returning
// the raw key (assets/js/i18n.js#translate) — so the only symptom is literal key
// names (e.g. "searchLabel") rendered on the page instead of real text.
const htmlI18nKeys = new Set();
const htmlI18nRe = /data-i18n(?:-html|-placeholder|-aria)?="([^"]+)"/g;
while ((m = htmlI18nRe.exec(html))) htmlI18nKeys.add(m[1]);

languages.forEach(function (language) {
  htmlI18nKeys.forEach(function (key) {
    if (!(key in I18N[language])) {
      fail("index.html: missing key \"" + key + "\" for language \"" + language + "\" (used via data-i18n*)");
    }
  });
});
ok("index.html data-i18n keys checked (" + htmlI18nKeys.size + ") across " + languages.join(", "));

// --- 6c. Dictionary shard manifest and cache-busting ---
// _headers caches /assets/js/data.* as `public, max-age=31536000, immutable`. Every
// shard therefore carries its own content hash in the manifest. The manifest
// is the single source of truth for both pages and for the Node-side loaders;
// adding data.es.3.js (or a named shard) requires no code change elsewhere.
const html404Path = path.join(ROOT, "404.html");
const htmlPages = [{ file: "index.html", content: html }];
if (fs.existsSync(html404Path)) {
  htmlPages.push({ file: "404.html", content: fs.readFileSync(html404Path, "utf8") });
}

htmlPages.forEach(function (page) {
  if (page.file === "index.html" && !/<script src="assets\/js\/dictionary-data\.js"><\/script>/.test(page.content)) {
    fail(page.file + ": missing dictionary-data.js script tag");
  }
  // Only index.html loads dictionary content; 404.html just needs the language list.
  if (page.file === "index.html" && !/<script src="assets\/js\/dictionary-loader\.js"><\/script>/.test(page.content)) {
    fail(page.file + ": missing dictionary-loader.js script tag");
  }
  if (/js\/dictionary-manifest\.js/.test(page.content)) {
    fail(page.file + ": must not load assets/js/dictionary-manifest.js (source manifest, tooling only)");
  }
});

// --- 6d. The dictionary itself: its entries, the hash of each shard and the generated files ---
// It is by far the slowest part, so it is skipped when it already passed with these same files.
require("./dictionary-check.js").runIfChanged({
  ROOT: ROOT, fail: fail, ok: ok, normalize: normalize, files: dictionaryFiles,
  hasErrors: function () { return errorCount > 0; },
  always: process.argv.includes("--all") || Boolean(process.env.CI),
});

// --- 7. The user-facing product never names disability or minors ---
// doc/en/accessibility.md §6 ("Mandatory rule: zero mentions in the user-facing
// product"): every page a visitor can actually reach — index.html,
// assets/js/i18n.js, and anything under about/ (it's deployed, unauthenticated,
// and listed in sitemap.xml, so "noindex" and "not linked" don't make it
// private) — may not mention, directly or indirectly, intellectual
// disability, occupational therapy, minors, or equivalent expressions.
// assets/js/data.*.js is deliberately out of scope: a paperwork word like
// "disability certificate" could legitimately be a future dictionary entry.
//
// `match` distinguishes substring terms (Spanish phrases and unambiguous
// English stems like "occupational therap", "disabilit", "special needs")
// from word-boundary terms (the English words "minor", "underage",
// "children" — too ambiguous as substrings, e.g. "minor annoyance").
const FORBIDDEN_TERMS = [
  { term: "discapacidad", match: "substring" },
  { term: "disabilit", match: "substring" }, // disability / disabilities
  { term: "intelectual", match: "substring" },
  { term: "intellectual", match: "substring" },
  { term: "terapia ocupacional", match: "substring" },
  { term: "occupational therap", match: "substring" },
  { term: "dificultades cognitivas", match: "substring" },
  { term: "cognitive difficult", match: "substring" },
  { term: "necesidades especiales", match: "substring" },
  { term: "special needs", match: "substring" },
  { term: "capacidades diferentes", match: "substring" },
  { term: "menor de edad", match: "substring" },
  { term: "menores de edad", match: "substring" },
  { term: "personas menores", match: "substring" },
  { term: "different abilities", match: "substring" },
  { term: "menor que", match: "substring" },
  { term: "menores que", match: "substring" },
  { term: "paciente", match: "word" },
  { term: "patient", match: "word" },
  { term: "minor", match: "word" }, // minor / minors
  { term: "underage", match: "word" },
  { term: "children", match: "word" },
];
const rawI18nSrc = ["assets/js/i18n.js", "assets/js/strings.es.js", "assets/js/strings.en.js"].map(function (f) {
  return fs.readFileSync(path.join(ROOT, f), "utf8");
}).join("\n");
const aboutDir = path.join(ROOT, "about");
// Only `about/privacidad.html` is user-facing for the purpose of this
// rule. `about/index.html` is the project presentation — it tells the
// project's origin and internal context, the same way the §2 "Audience"
// section of every sibling's SPEC does, and the same exemption applies.
const aboutTargets = fs.existsSync(aboutDir)
  ? fs
      .readdirSync(aboutDir)
      .filter(function (f) { return f === "privacidad.html"; })
      .map(function (f) {
        return {
          file: "about/" + f,
          content: fs.readFileSync(path.join(aboutDir, f), "utf8"),
        };
      })
  : [];

[
  { file: "index.html", content: html },
  { file: "assets/js/i18n.js", content: rawI18nSrc },
].concat(aboutTargets).forEach(function (target) {
  var normalized = normalize(target.content);
  FORBIDDEN_TERMS.forEach(function (entry) {
    var term = entry.term;
    var hit;
    if (entry.match === "word") {
      hit = new RegExp("\\b" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(normalized);
    } else {
      hit = normalized.indexOf(normalize(term)) !== -1;
    }
    if (hit) {
      fail(target.file + ": contains \"" + term + "\" — no page a visitor can reach may mention disability, occupational therapy, or minors (see doc/en/accessibility.md §6)");
    }
  });
});
ok("index.html, assets/js/i18n.js, and about/*.html do not mention disability, occupational therapy, or minors");

require("./project-policies.js").run({ ROOT: ROOT, fail: fail, ok: ok });

// --- Result ---
console.log("");
if (errorCount > 0) {
  console.error(errorCount + " problem(s) found.");
  process.exit(1);
} else {
  console.log("All checks passed.");
}
