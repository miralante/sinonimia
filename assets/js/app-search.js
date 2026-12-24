(function (global) {
  "use strict";

  function createSearchTools(options) {
    var sortedCache = { source: null, language: null, list: null };

    // hiddenAliases find the entry like the others, but the entry never lists them.
    function allAliases(entry) {
      return (entry.searchAliases || []).concat(entry.hiddenAliases || []);
    }

    function searchKeys(entry) {
      if (!entry._k) {
        entry._k = {
          word: options.normalize(entry.word),
          aliases: allAliases(entry).map(options.normalize),
          rest: options.normalize(entry.definition + " | " + entry.synonyms.join(" | ") +
            " | " + allAliases(entry).join(" | "))
        };
      }
      return entry._k;
    }

    function matchesSearch(entry, normalizedQuery) {
      if (!normalizedQuery) return true;
      var keys = searchKeys(entry);
      return keys.word.indexOf(normalizedQuery) !== -1 ||
        keys.rest.indexOf(normalizedQuery) !== -1;
    }

    function matchesExactSearch(entry, normalizedQuery) {
      if (searchKeys(entry).word === normalizedQuery) return true;
      if (entry.synonyms.some(function (synonym) {
        return options.normalize(synonym) === normalizedQuery;
      })) return true;
      return searchKeys(entry).aliases.indexOf(normalizedQuery) !== -1;
    }

    function exactSearchSynonym(entry, normalizedQuery) {
      if (!normalizedQuery) return "";
      for (var i = 0; i < entry.synonyms.length; i += 1) {
        if (options.normalize(entry.synonyms[i]) === normalizedQuery) return entry.synonyms[i];
      }
      return "";
    }

    function exactSearchAlias(entry, normalizedQuery) {
      if (!normalizedQuery) return "";
      var aliases = allAliases(entry);
      for (var i = 0; i < aliases.length; i += 1) {
        if (options.normalize(aliases[i]) === normalizedQuery) return aliases[i];
      }
      return "";
    }

    function displayedSearchForm(entry, normalizedQuery) {
      if (!normalizedQuery || options.getEntryByName().has(normalizedQuery)) return "";
      var matchesById = new Map();
      [
        options.getEntryBySynonym().get(normalizedQuery) || [],
        options.getEntryBySearchAlias().get(normalizedQuery) || []
      ].forEach(function (matches) {
        matches.forEach(function (match) { matchesById.set(match.id, match); });
      });
      if (matchesById.size !== 1 || !matchesById.has(entry.id)) return "";
      var form = exactSearchSynonym(entry, normalizedQuery) || exactSearchAlias(entry, normalizedQuery);
      var language = options.getLanguage();
      return form ? form.charAt(0).toLocaleUpperCase(language) + form.slice(1) : "";
    }

    function alphabeticalEntries() {
      var entries = options.getEntries();
      var language = options.getLanguage();
      if (sortedCache.source !== entries || sortedCache.language !== language) {
        var collator = new Intl.Collator(language);
        sortedCache.source = entries;
        sortedCache.language = language;
        sortedCache.list = entries.slice().sort(function (a, b) {
          return collator.compare(a.word, b.word);
        });
      }
      return sortedCache.list;
    }

    function filteredEntries() {
      var state = options.getState();
      var query = options.normalize(options.getSearchValue() || "");
      var scopedEntries = alphabeticalEntries().filter(function (entry) {
        if (state.topic !== "todos" && entry.situacion !== state.topic) return false;
        if (state.letter && searchKeys(entry).word.charAt(0) !== state.letter) return false;
        return true;
      });
      if (!query) return scopedEntries;
      var exactMatches = scopedEntries.filter(function (entry) {
        return matchesExactSearch(entry, query);
      });
      return exactMatches.length ? exactMatches : scopedEntries.filter(function (entry) {
        return matchesSearch(entry, query);
      });
    }

    function availableLetters() {
      var letters = {};
      options.getEntries().forEach(function (entry) {
        letters[options.normalize(entry.word).charAt(0)] = true;
      });
      return letters;
    }

    return {
      allAliases: allAliases,
      alphabeticalEntries: alphabeticalEntries,
      availableLetters: availableLetters,
      displayedSearchForm: displayedSearchForm,
      filteredEntries: filteredEntries,
      searchKeys: searchKeys,
    };
  }

  global.SinonimiaSearch = { create: createSearchTools };
})(window);
