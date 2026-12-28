/*
 * The checks of the dictionary for check.js: every entry, the content hash of
 * every source shard, and the generated files, which are built again in memory
 * and compared with the ones on disk.
 *
 * Loading the thousands of shards takes minutes, twice, and most changes do not
 * touch the dictionary. So a pass is recorded with a fingerprint of everything
 * these checks read, in the .git folder (shared by the worktrees, never
 * committed), and the checks are skipped while that fingerprint is the same.
 * A failure is never recorded. CI always runs them, and so does
 * `node scripts/checks/check.js --all`.
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const RECORD = "sinonimia-dictionary-check.json";
const KEEP = 30;

// Everything the checks below read, code included. A new input goes here.
const INPUTS = ["assets/js", "img", "scripts/build", "scripts/checks/check.js",
  "scripts/checks/dictionary-check.js", "scripts/ingest/pipeline"];
// In assets/js, the dictionary only: the rest of the app is not an input.
const isInput = function (file) {
  return !file.startsWith("assets/js/") || /^assets\/js\/(?:data|dict)\.|^assets\/js\/dictionary-/.test(file);
};
// Inputs that .gitignore leaves out of the index.
const IGNORED_INPUTS = ["scripts/ingest/wip/editorial-full-review.json"];

// The input files as they are now, committed or not. Null without git. A copy
// of the index is used: the real one is not touched.
function fingerprint(ROOT) {
  let folder;
  try {
    folder = fs.mkdtempSync(path.join(os.tmpdir(), "dictionary-check-"));
    const index = path.join(folder, "index");
    const git = function (args) {
      return execFileSync("git", args, {
        cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"],
        env: Object.assign({}, process.env, { GIT_INDEX_FILE: index }),
      });
    };
    const real = execFileSync("git", ["rev-parse", "--git-path", "index"], { cwd: ROOT, encoding: "utf8" }).trim();
    fs.copyFileSync(path.resolve(ROOT, real), index);
    git(["add", "-A", "--"].concat(INPUTS));
    const lines = git(["ls-files", "-s", "-z", "--"].concat(INPUTS)).split("\0").filter(function (line) {
      return line && isInput(line.split("\t")[1]);
    });
    if (lines.length === 0) return null;
    IGNORED_INPUTS.forEach(function (file) {
      const full = path.join(ROOT, file);
      lines.push(file + " " + (fs.existsSync(full)
        ? crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex") : "absent"));
    });
    lines.push("node " + process.version);
    return crypto.createHash("sha256").update(lines.join("\n")).digest("hex");
  } catch (e) {
    return null;
  } finally {
    if (folder) fs.rmSync(folder, { recursive: true, force: true });
  }
}

function recordFile(ROOT) {
  const common = execFileSync("git", ["rev-parse", "--git-common-dir"], { cwd: ROOT, encoding: "utf8" }).trim();
  return path.join(path.resolve(ROOT, common), RECORD);
}

function readRecord(ROOT) {
  try {
    const list = JSON.parse(fs.readFileSync(recordFile(ROOT), "utf8"));
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

// The shards are plain browser scripts: no strict mode, here or in the file.
function evaluate(source) {
  // eslint-disable-next-line no-eval
  eval(source);
}

function runIfChanged(options) {
  const ROOT = options.ROOT;
  const before = fingerprint(ROOT);
  if (!options.always && before && readRecord(ROOT).includes(before)) {
    options.ok("dictionary: already checked with these same files (--all checks it again)");
    return;
  }
  run(options);
  // A file edited meanwhile was not the one checked, so nothing is recorded.
  if (options.hasErrors() || !before || fingerprint(ROOT) !== before) return;
  try {
    const list = [before].concat(readRecord(ROOT).filter(function (one) { return one !== before; }));
    fs.writeFileSync(recordFile(ROOT), JSON.stringify(list.slice(0, KEEP), null, 1));
  } catch (e) {
    console.warn("The result could not be recorded: " + e.message);
  }
}

function run(options) {
  const ROOT = options.ROOT;
  const fail = options.fail;
  const ok = options.ok;
  const normalize = options.normalize;
  const hasErrors = options.hasErrors;
  const dictionaryFiles = options.files;
  const jsDir = path.join(ROOT, "assets", "js");

  const dictionaryBuilder = require("../build/build-dictionary-data.js");
  // Loading thousands of small shards with one eval per file is very slow on
  // Windows. They are generated assignment/IIFE fragments, so evaluate them as
  // one script while keeping a source marker between files for useful errors.
  const dictionarySource = dictionaryFiles.map(function (relativePath) {
    return "// source: " + relativePath + "\n" + fs.readFileSync(path.join(ROOT, relativePath), "utf8")
      .split("window.DICCIONARIOS").join("global.DICCIONARIOS");
  }).join("\n;\n");
  evaluate(dictionarySource);

  const languages = Object.keys(DICCIONARIOS);
  const idsByLanguage = Object.fromEntries(languages.map(function (language) {
    return [language, new Set(DICCIONARIOS[language].map(function (entry) { return entry.id; }))];
  }));
  ok("languages found: " + languages.join(", "));

  // --- 4. Every entry: unique id, image present, well-formed example ---
  // The regenerated dictionary introduced seven topics (arte, comida, historia,
  // naturaleza, deportes, juegos, sociedad). This list lagged behind it and
  // reported 41 entries as invalid. app.js renders the topic with
  // t("topic_" + situacion), so a topic missing here is also a topic missing
  // from assets/js/i18n.js — keep the two in sync. Measured over all 116,396 entries.
  const VALID_TOPICS = ["tramites", "salud", "vida-diaria", "finanzas", "vivienda", "trabajo", "legal", "tecnologia", "seguridad", "educacion", "conocimiento",
    "arte", "comida", "historia", "naturaleza", "deportes", "juegos", "sociedad"];
  const imgDir = path.join(ROOT, "img");
  const imagesOnDisk = new Set(fs.readdirSync(imgDir));
  const editorialExclusionsByLanguage = {};
  languages.forEach(function (language) {
    const exclusionPath = path.join(ROOT, "scripts/ingest/pipeline/decisions/editorial-exclusions-" + language + ".json");
    editorialExclusionsByLanguage[language] = new Set(
      fs.existsSync(exclusionPath)
        ? JSON.parse(fs.readFileSync(exclusionPath, "utf8")).map(function (entry) { return entry.id; })
        : []
    );
  });

  languages.forEach(function (language) {
    const entries = DICCIONARIOS[language];
    const seenIds = Object.create(null);

    entries.forEach(function (entry) {
      if (seenIds[entry.id]) {
        fail(language + ": duplicate id \"" + entry.id + "\"");
      }
      seenIds[entry.id] = true;

      if (VALID_TOPICS.indexOf(entry.situacion) === -1) {
        fail(language + "/" + entry.id + ": situacion \"" + entry.situacion + "\" is not a valid key");
      }

      if (!entry.image || !entry.image.id || !entry.image.alt) {
        fail(language + "/" + entry.id + ": missing image.id or image.alt");
      } else if (!imagesOnDisk.has(entry.image.id + ".png")) {
        fail(language + "/" + entry.id + ": img/" + entry.image.id + ".png does not exist");
      }

      // Editorially excluded entries are not shipped. Still validate their IDs,
      // pictograms, and translations above, but don't block release on examples
      // that readers will never see.
      if (!editorialExclusionsByLanguage[language].has(entry.id)) {
        [
          ["example", entry.example],
          ["exampleSynonym", entry.exampleSynonym],
        ].forEach(function (pair) {
          var fieldName = pair[0], value = pair[1];
          if (!value || !value.text || !value.word) {
            fail(language + "/" + entry.id + ": missing text or word in " + fieldName);
            return;
          }
          var idx = normalize(value.text).indexOf(normalize(value.word));
          if (idx === -1) {
            fail(language + "/" + entry.id + ": \"" + value.word + "\" does not appear inside " + fieldName + ".text");
          }
        });
      }

      // `translation` is an OPTIONAL field — entries that resolve to their
      // counterpart by the shared-pictogram rule don't need it. When it IS
      // set, validate the shape: object keyed by language code, values are
      // either a single id string or an array of id strings, every id must
      // exist in the referenced language's dictionary and must not be the
      // entry's own id. Self-references would produce an obvious "see this
      // word in the other language" loop; an unknown id would produce a
      // broken link.
      if (entry.translation) {
        if (typeof entry.translation !== "object" || Array.isArray(entry.translation)) {
          fail(language + "/" + entry.id + ": translation must be an object keyed by language code, got " + typeof entry.translation);
        } else {
          Object.keys(entry.translation).forEach(function (targetLang) {
            if (targetLang === language) {
              fail(language + "/" + entry.id + ": translation must not reference the entry's own language \"" + targetLang + "\"");
              return;
            }
            if (!DICCIONARIOS[targetLang]) {
              fail(language + "/" + entry.id + ": translation references unknown language \"" + targetLang + "\"");
              return;
            }
            var raw = entry.translation[targetLang];
            var ids = Array.isArray(raw) ? raw : [raw];
            ids.forEach(function (otherId) {
              if (typeof otherId !== "string") {
                fail(language + "/" + entry.id + ": translation." + targetLang + " must be a string id or array of ids");
                return;
              }
              // We allow `otherId === entry.id` — that's a legitimate link
              // when the same id exists in both languages (e.g. "edema",
              // "cl@ve", "nif"). assets/js/app.js never renders a link to the
              // entry itself because language switches route to a different
              // language, not the same id.
              if (!idsByLanguage[targetLang].has(otherId)) {
                fail(language + "/" + entry.id + ": translation." + targetLang + " references unknown id \"" + otherId + "\"");
              }
            });
          });
        }
      }
    });

    ok(language + ": " + entries.length + " words, no duplicate ids and no missing pictograms");
  });

  // --- Source shards: the ?v= of each one is the hash of its content ---
  function contentHash(relativePath) {
    const content = fs.readFileSync(path.join(ROOT, relativePath));
    return crypto.createHash("sha256").update(content).digest("hex").slice(0, 10);
  }

  Object.keys(global.SINONIMIA_DICTIONARY_SHARDS || {}).forEach(function (language) {
    (global.SINONIMIA_DICTIONARY_SHARDS[language] || []).forEach(function (shard) {
      const expected = contentHash(shard.file);
      const expectedSrc = shard.file + "?v=" + expected;
      if (shard.src !== expectedSrc) {
        fail(
          "assets/js/dictionary-manifest.js: " + shard.file + " uses \"" + shard.src +
          "\" but the file hash requires \"" + expectedSrc + "\" — run: node scripts/build/build-dictionary-data.js"
        );
      }
    });
  });
  ok("dictionary source manifest and cache-busting checked (" + dictionaryFiles.length + " shard(s))");

  // --- 6d. Generated runtime dictionary (index + detail chunks) ---
  // The browser and the service worker only ever load assets/js/dict.* and
  // assets/js/dictionary-data.js. They are derived from the source shards by
  // scripts/build/build-dictionary-data.js, so this check regenerates them in memory
  // and fails on ANY difference: a stale file, a missing file, a leftover file
  // or a hand edit. Fix: node scripts/build/build-dictionary-data.js. Rebuilding the
  // full production dataset uses several GB of memory, so skip this independent
  // derived-file check when earlier source checks already failed; those errors
  // are the actionable cause and are reported below.
  if (hasErrors()) {
    console.warn("↷ Skipping generated dictionary rebuild check because earlier checks failed.");
  } else (function () {
    let built;
    let productionDictionaries;
    try {
      // Share the builder's full production preparation path, including reviewed
      // synonym and search-alias additions, so this check compares like with like.
      productionDictionaries = dictionaryBuilder.loadProductionDictionaries();
      built = dictionaryBuilder.build(productionDictionaries);
    } catch (e) {
      fail("scripts/build/build-dictionary-data.js: " + e.message);
      return;
    }

    let stale = 0;
    const expectedFiles = new Set();
    built.files.forEach(function (file) {
      expectedFiles.add(file.path);
      const target = path.join(ROOT, file.path);
      if (!fs.existsSync(target)) {
        fail(file.path + ": missing — run: node scripts/build/build-dictionary-data.js");
        stale++;
      } else if (fs.readFileSync(target, "utf8") !== file.content) {
        fail(file.path + ": out of date — run: node scripts/build/build-dictionary-data.js");
        stale++;
      }
    });
    fs.readdirSync(jsDir).filter(function (f) { return /^dict\..+\.js$/.test(f); }).forEach(function (f) {
      if (!expectedFiles.has("assets/js/" + f)) {
        fail("assets/js/" + f + ": not produced by the dictionary build (stale) — run: node scripts/build/build-dictionary-data.js");
        stale++;
      }
    });

    const manifestPath = path.join(ROOT, "assets/js/dictionary-data.js");
    if (!fs.existsSync(manifestPath) || fs.readFileSync(manifestPath, "utf8") !== built.manifestSource) {
      fail("assets/js/dictionary-data.js: out of date — run: node scripts/build/build-dictionary-data.js");
      stale++;
    }

    // Every src in the manifest carries the hash of the file's real content.
    const listed = {};
    Object.keys(built.manifest.languages).forEach(function (lang) {
      ["index", "detail"].forEach(function (kind) {
        built.manifest.languages[lang][kind].forEach(function (shard) {
          if (listed[shard.file]) fail("assets/js/dictionary-data.js: file listed twice: " + shard.file);
          listed[shard.file] = true;
          if (fs.existsSync(path.join(ROOT, shard.file)) &&
              shard.src !== shard.file + "?v=" + contentHash(shard.file)) {
            fail("assets/js/dictionary-data.js: hash of " + shard.file + " does not match its content");
          }
        });
      });
    });

    // The loader and the builder must pick the same detail chunk for every id,
    // or the app would ask for a chunk that does not hold the entry.
    const vm = require("vm");
    const loaderCtx = { document: {} };
    loaderCtx.window = loaderCtx;
    loaderCtx.globalThis = loaderCtx;
    vm.createContext(loaderCtx);
    vm.runInContext(fs.readFileSync(manifestPath, "utf8"), loaderCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/dictionary-loader.js"), "utf8"), loaderCtx);
    let chunkMismatch = 0;
    Object.keys(productionDictionaries).forEach(function (lang) {
      productionDictionaries[lang].forEach(function (entry) {
        if (loaderCtx.SinonimiaDictionary.chunkOf(entry.id) !== dictionaryBuilder.chunkOf(entry.id, dictionaryBuilder.DETAIL_CHUNKS)) {
          chunkMismatch++;
        }
      });
    });
    if (chunkMismatch) {
      fail("assets/js/dictionary-loader.js chunkOf disagrees with scripts/build/build-dictionary-data.js for " + chunkMismatch + " id(s)");
    }

    if (stale === 0 && chunkMismatch === 0) {
      ok("generated dictionary data is up to date (" + built.files.length + " files, " +
        Object.keys(built.manifest.languages).join("+") + ")");
    }
  })();
}

module.exports = { run: run, runIfChanged: runIfChanged, fingerprint: fingerprint };
