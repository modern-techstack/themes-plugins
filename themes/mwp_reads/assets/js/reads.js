/**
 * Reads Theme Community Feed & Interactions
 */
(function () {
  'use strict';

  function initFeedTabs() {
    var tabs = document.querySelectorAll('[data-reads-tab]');
    var items = document.querySelectorAll('[data-reads-type]');
    if (!tabs.length || !items.length) {
      return;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-reads-tab');
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        items.forEach(function (item) {
          var type = item.getAttribute('data-reads-type');
          if (filter === 'all' || filter === type) {
            item.hidden = false;
          } else {
            item.hidden = true;
          }
        });
      });
    });
  }

  function initLikeButtons() {
    var buttons = document.querySelectorAll('[data-reads-like-btn]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var liked = btn.getAttribute('aria-pressed') === 'true';
        var countEl = btn.querySelector('[data-reads-like-count]');
        var count = countEl ? parseInt(countEl.textContent, 10) || 0 : 0;
        if (liked) {
          btn.setAttribute('aria-pressed', 'false');
          if (countEl) {
            countEl.textContent = String(Math.max(0, count - 1));
          }
        } else {
          btn.setAttribute('aria-pressed', 'true');
          if (countEl) {
            countEl.textContent = String(count + 1);
          }
        }
      });
    });
  }

  function copyWithFeedback(btn, url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        var prev = btn.textContent;
        btn.textContent = 'Link Copied';
        window.setTimeout(function () {
          btn.textContent = prev;
        }, 1800);
      }).catch(function () {});
    }
  }

  function initShareButtons() {
    var copyButtons = document.querySelectorAll('[data-reads-copy-btn]');
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-share-url') || window.location.href;
        copyWithFeedback(btn, url);
      });
    });

    var buttons = document.querySelectorAll('[data-reads-share-btn]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-share-url') || window.location.href;
        var title = btn.getAttribute('data-share-title') || document.title;
        if (navigator.share) {
          navigator.share({ title: title, url: url }).catch(function () {});
          return;
        }
        copyWithFeedback(btn, url);
      });
    });
  }

  function initCoverDialog() {
    var dialog = document.getElementById('reads-cover-dialog');
    if (!dialog) {
      return;
    }

    var clip = dialog.querySelector('.reads-kindle-page-clip');
    var track = dialog.querySelector('.reads-kindle-page-track');
    var screen = dialog.querySelector('.reads-kindle-frame__screen');
    var leftRail = dialog.querySelector('.reads-kindle-frame__side--left');
    var rightRail = dialog.querySelector('.reads-kindle-frame__side--right');
    var closeBtn = dialog.querySelector('[data-kindle-close]');
    var prevBtn = dialog.querySelector('[data-kindle-prev]');
    var nextBtn = dialog.querySelector('[data-kindle-next]');
    var tocToolBtn = dialog.querySelector('[data-kindle-toc]');
    var searchToggleBtn = dialog.querySelector('[data-kindle-search-toggle]');
    var bookmarkBtn = dialog.querySelector('[data-kindle-bookmark]');
    var settingsToggleBtn = dialog.querySelector('[data-kindle-settings-toggle]');
    var chapterLabel = dialog.querySelector('[data-kindle-chapter]');
    var progressLabel = dialog.querySelector('[data-kindle-progress]');
    var progressFill = dialog.querySelector('[data-kindle-progress-fill]');
    var searchPanel = dialog.querySelector('[data-kindle-search-panel]');
    var searchInput = dialog.querySelector('[data-kindle-search-input]');
    var searchResults = dialog.querySelector('[data-kindle-search-results]');
    var settingsPanel = dialog.querySelector('[data-kindle-settings-panel]');
    var fontSizeValEl = dialog.querySelector('[data-kindle-font-size-val]');
    var customiserToggleBtn = dialog.querySelector('[data-kindle-customiser-toggle]');
    var customiserPanel = dialog.querySelector('[data-kindle-customiser-panel]');
    var customiserResetBtn = dialog.querySelector('[data-kindle-customiser-reset]');

    var previousOverflow = '';
    var lastFocused = null;
    var openedAt = 0;
    var sections = [];
    var sectionIndex = 0;
    var pageIndex = 0;
    var pageCount = 1;
    var stride = 0;
    var loaded = false;
    var loading = false;
    var showingToc = false;
    var showingCover = false;
    var tocTab = 'toc';
    var pendingChapterTitle = '';
    var COLUMN_GAP = 32;

    var bookId = dialog.getAttribute('data-book-id') || '';
    var bookSlug = dialog.getAttribute('data-book-slug') || (function () {
      var m = (window.location && window.location.pathname || '').match(/\/books\/([^/]+)/);
      return m ? m[1] : '';
    }());
    var bookTitle = (dialog.getAttribute('aria-label') || document.title || '').trim();
    var coverUrl = dialog.getAttribute('data-cover-url') || '';
    var storageKey = bookId ? 'mwp_reads_kindle_progress_' + bookId : '';
    var chapterKey = bookId ? 'mwp_reads_kindle_chapter_' + bookId : '';
    var bookmarksKey = bookId ? 'mwp_reads_kindle_bookmarks_' + bookId : '';
    var prefsKey = 'mwp_reads_kindle_prefs';
    var READER_DEFAULT_KEY = 'mwp_reads_reader_default';
    var customiserKey = bookId ? 'mwp_reads_customiser_' + bookId : '';
    var prefs = { theme: 'paper', font: 'serif', size: 17, spacing: 'normal' };
    var bookmarks = [];
    var openedByAuto = false;
    var hadReaderAction = false;
    var customiserConfig = (function () {
      var raw = dialog.getAttribute('data-customiser');
      if (!raw) return null;
      try {
        var parsed = JSON.parse(raw);
        return parsed && Array.isArray(parsed.fields) && parsed.fields.length ? parsed : null;
      } catch (_e) {
        return null;
      }
    }());
    var customiserValues = customiserKey ? loadJsonStorage(customiserKey, {}) : {};
    if (!customiserValues || typeof customiserValues !== 'object') {
      customiserValues = {};
    }

    function escapeRegExpStr(str) {
      return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function getCustomiserReplacements() {
      if (!customiserConfig || !Array.isArray(customiserConfig.fields)) {
        return [];
      }
      var list = [];
      for (var i = 0; i < customiserConfig.fields.length; i += 1) {
        var f = customiserConfig.fields[i];
        if (!f || !f.key || !f.target) continue;
        var val = typeof customiserValues[f.key] === 'string' ? customiserValues[f.key].trim() : '';
        if (val && val !== f.target) {
          list.push({
            target: f.target,
            replacement: val,
            regex: new RegExp('\\b' + escapeRegExpStr(f.target) + '\\b', 'g')
          });
        }
      }
      return list;
    }

    function isSectionCustomisable(sec) {
      if (!sec) return false;
      var title = String(sec.title || '').trim().toLowerCase();
      var id = String(sec.id || '').trim().toLowerCase();
      var href = String(sec.href || '').trim().toLowerCase();
      if (title === 'copyright' || id.indexOf('copyright') !== -1 || href.indexOf('copyright') !== -1) {
        return false;
      }
      return true;
    }

    function applyCustomiserToText(text) {
      var out = String(text || '');
      var reps = getCustomiserReplacements();
      for (var i = 0; i < reps.length; i += 1) {
        out = out.replace(reps[i].regex, reps[i].replacement);
      }
      return out;
    }

    function applyCustomiserToHtml(html) {
      var raw = String(html || '');
      var reps = getCustomiserReplacements();
      if (!reps.length || !raw) {
        return raw;
      }
      var container = document.createElement('div');
      container.innerHTML = raw;
      var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
      var node;
      while ((node = walker.nextNode())) {
        var txt = node.nodeValue;
        if (!txt) continue;
        var next = txt;
        for (var i = 0; i < reps.length; i += 1) {
          next = next.replace(reps[i].regex, reps[i].replacement);
        }
        if (next !== txt) {
          node.nodeValue = next;
        }
      }
      return container.innerHTML;
    }

    function getCleanCustomiserValues() {
      var clean = {};
      if (!customiserValues || typeof customiserValues !== 'object') {
        return clean;
      }
      var keys = Object.keys(customiserValues);
      for (var i = 0; i < keys.length; i += 1) {
        var k = keys[i];
        var v = typeof customiserValues[k] === 'string' ? customiserValues[k].trim() : '';
        if (v) {
          clean[k] = v.slice(0, 120);
        }
      }
      return clean;
    }

    function serializeCustomiserValues(clean) {
      var keys = Object.keys(clean);
      if (!keys.length) return '';
      try {
        var raw = JSON.stringify(clean);
        if (raw.length <= 300) return raw;
        var trimmed = {};
        for (var i = 0; i < keys.length; i += 1) {
          trimmed[keys[i]] = clean[keys[i]].slice(0, 60);
          var candidate = JSON.stringify(trimmed);
          if (candidate.length > 300) {
            delete trimmed[keys[i]];
            break;
          }
        }
        return JSON.stringify(trimmed);
      } catch (_e) {
        return '';
      }
    }

    var customiserTelemetryTimer = null;
    var customiserTelemetryDirty = false;
    var lastCustomiserTelemetryJson = serializeCustomiserValues(getCleanCustomiserValues());

    function flushCustomisationTelemetry(useBeacon) {
      if (customiserTelemetryTimer) {
        clearTimeout(customiserTelemetryTimer);
        customiserTelemetryTimer = null;
      }
      customiserTelemetryDirty = false;
      if (!bookId && !bookSlug) return;
      var clean = getCleanCustomiserValues();
      var serialized = serializeCustomiserValues(clean);
      if (serialized === lastCustomiserTelemetryJson) {
        return;
      }
      lastCustomiserTelemetryJson = serialized;
      var stateKey = 'book_customisation_' + (bookSlug || bookId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 44);
      var client = getMtsTelemetryClient();
      if (client && typeof client.setState === 'function') {
        try {
          var patch = {};
          patch[stateKey] = serialized || null;
          client.setState(patch);
        } catch (_e) {}
      }
      var fieldCount = Object.keys(clean).length;
      trackMtsReadingEvent('book_customised', {
        bookId: Number(bookId) || 0,
        bookSlug: bookSlug,
        bookTitle: bookTitle.slice(0, 200),
        customisation: serialized,
        fieldCount: fieldCount,
        reset: fieldCount === 0
      }, Boolean(useBeacon));
    }

    function scheduleCustomisationTelemetry(immediate) {
      customiserTelemetryDirty = true;
      if (customiserTelemetryTimer) {
        clearTimeout(customiserTelemetryTimer);
        customiserTelemetryTimer = null;
      }
      if (immediate) {
        flushCustomisationTelemetry(false);
        return;
      }
      customiserTelemetryTimer = setTimeout(function () {
        flushCustomisationTelemetry(false);
      }, 600);
    }

    function syncCustomiserInputs() {
      if (!customiserConfig) return;
      if (customiserPanel) {
        customiserPanel.querySelectorAll('[data-kindle-customiser-key]').forEach(function (input) {
          var k = input.getAttribute('data-kindle-customiser-key');
          var v = (k && typeof customiserValues[k] === 'string') ? customiserValues[k] : '';
          if (input.value !== v) {
            input.value = v;
          }
        });
      }
      document.querySelectorAll('[data-reads-customiser][data-book-id="' + bookId + '"] [data-customiser-key]').forEach(function (input) {
        var k = input.getAttribute('data-customiser-key');
        var v = (k && typeof customiserValues[k] === 'string') ? customiserValues[k] : '';
        if (input.value !== v) {
          input.value = v;
        }
      });
    }

    function syncPageTocTitles() {
      document.querySelectorAll('[data-reads-chapter-title]').forEach(function (el) {
        var rawTitle = el.getAttribute('data-reads-chapter-title') || '';
        if (rawTitle) {
          el.textContent = applyCustomiserToText(rawTitle);
        }
      });
    }

    function refreshCustomisedView() {
      syncPageTocTitles();
      if (!loaded || !sections.length) return;
      if (showingToc) {
        renderToc(tocTab);
      } else if (!showingCover) {
        renderSection(sectionIndex, false, pageIndex);
      }
      if (searchInput && searchInput.value) {
        runBookSearch(searchInput.value);
      }
    }

    function loadJsonStorage(key, fallback) {
      if (!key) return fallback;
      try {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_e) {
        return fallback;
      }
    }

    function saveJsonStorage(key, val) {
      if (!key) return;
      try {
        window.localStorage.setItem(key, JSON.stringify(val));
      } catch (_e) {}
    }

    function applyReaderPrefs(relayout) {
      dialog.setAttribute('data-reader-theme', prefs.theme);
      dialog.setAttribute('data-reader-font', prefs.font);
      dialog.setAttribute('data-reader-spacing', prefs.spacing);
      if (screen) {
        screen.style.fontSize = prefs.size + 'px';
      }
      if (fontSizeValEl) {
        fontSizeValEl.textContent = prefs.size + 'px';
      }
      dialog.querySelectorAll('[data-kindle-pref-group]').forEach(function (group) {
        var key = group.getAttribute('data-kindle-pref-group');
        group.querySelectorAll('[data-pref-val]').forEach(function (btn) {
          btn.classList.toggle('is-active', btn.getAttribute('data-pref-val') === prefs[key]);
        });
      });
      if (relayout && loaded) {
        window.requestAnimationFrame(function () {
          layoutPages(false);
        });
      }
    }

    var savedPrefs = loadJsonStorage(prefsKey, null);
    if (savedPrefs && typeof savedPrefs === 'object') {
      prefs = Object.assign(prefs, savedPrefs);
    }
    applyReaderPrefs(false);

    bookmarks = loadJsonStorage(bookmarksKey, []);
    if (!Array.isArray(bookmarks)) {
      bookmarks = [];
    }

    var initialChapterTitle = (dialog.getAttribute('data-chapter-title') || '').trim();
    if (chapterKey && initialChapterTitle) {
      try {
        window.localStorage.setItem(chapterKey, initialChapterTitle);
      } catch (_e) {}
    }

    function loadProgress() {
      if (!storageKey) {
        return null;
      }
      try {
        var raw = window.localStorage.getItem(storageKey);
        if (!raw) {
          return null;
        }
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.sectionIndex === 'number' && typeof parsed.pageIndex === 'number') {
          return parsed;
        }
      } catch (_e) {}
      return null;
    }

    var lastBeaconKey = '';
    var lastBeaconAt = 0;

    // Decoupled first-party reading telemetry (independent of resettable local progress).
    var activeTelemetryPage = null;
    var activeTelemetryAccumMs = 0;
    var activeTelemetryStartedAt = 0;

    function getMtsTelemetryClient() {
      return (typeof window !== 'undefined' && window.__MTS_TELEMETRY_CLIENT__) ? window.__MTS_TELEMETRY_CLIENT__ : null;
    }

    function trackMtsReadingEvent(name, props, shouldFlush) {
      var client = getMtsTelemetryClient();
      if (!client || typeof client.track !== 'function') {
        return;
      }
      try {
        client.track(name, props, (window.location && window.location.pathname) || '/');
        if (shouldFlush && typeof client.flush === 'function') {
          client.flush(true);
        }
      } catch (_e) {}
    }

    function pauseActivePageTimer() {
      if (activeTelemetryPage && activeTelemetryStartedAt > 0) {
        activeTelemetryAccumMs += Math.max(0, Date.now() - activeTelemetryStartedAt);
        activeTelemetryStartedAt = 0;
      }
    }

    function resumeActivePageTimer() {
      if (activeTelemetryPage && activeTelemetryStartedAt === 0 && dialog.open && document.visibilityState !== 'hidden') {
        activeTelemetryStartedAt = Date.now();
      }
    }

    function flushActivePageRead(shouldFlush) {
      pauseActivePageTimer();
      if (!activeTelemetryPage) {
        return;
      }
      var durationMs = Math.min(1800000, Math.round(activeTelemetryAccumMs));
      var finished = activeTelemetryPage;
      activeTelemetryPage = null;
      activeTelemetryAccumMs = 0;
      activeTelemetryStartedAt = 0;
      if (durationMs >= 250) {
        var cleanCust = getCleanCustomiserValues();
        var custJson = serializeCustomiserValues(cleanCust);
        trackMtsReadingEvent('book_page_read', {
          bookId: Number(bookId) || 0,
          bookSlug: bookSlug,
          bookTitle: bookTitle.slice(0, 200),
          sectionIndex: finished.sectionIndex,
          sectionTitle: String(finished.sectionTitle || '').slice(0, 200),
          pageIndex: finished.pageIndex,
          pageCount: finished.pageCount,
          percent: finished.percent,
          durationMs: durationMs,
          customised: Boolean(custJson),
          customisation: custJson
        }, Boolean(shouldFlush));
      } else if (shouldFlush) {
        var client = getMtsTelemetryClient();
        if (client && typeof client.flush === 'function') {
          try { client.flush(true); } catch (_e) {}
        }
      }
    }

    function enterReaderPage() {
      if (!dialog.open || showingToc || showingCover || !sections.length || !bookId) {
        flushActivePageRead(false);
        return;
      }
      if (
        activeTelemetryPage &&
        activeTelemetryPage.sectionIndex === sectionIndex &&
        activeTelemetryPage.pageIndex === pageIndex
      ) {
        resumeActivePageTimer();
        return;
      }
      flushActivePageRead(false);
      var sec = sections[sectionIndex] || {};
      var sectionTitle = String(sec.title || ('Section ' + (sectionIndex + 1))).slice(0, 200);
      var sectionFrac = (sectionIndex + ((pageIndex + 1) / Math.max(1, pageCount))) / sections.length;
      var pct = Math.max(1, Math.min(100, Math.round(sectionFrac * 100)));
      activeTelemetryPage = {
        sectionIndex: sectionIndex,
        sectionTitle: sectionTitle,
        pageIndex: pageIndex,
        pageCount: pageCount,
        percent: pct
      };
      activeTelemetryAccumMs = 0;
      activeTelemetryStartedAt = (document.visibilityState !== 'hidden') ? Date.now() : 0;
      var activeCustJson = serializeCustomiserValues(getCleanCustomiserValues());
      trackMtsReadingEvent('book_page_view', {
        bookId: Number(bookId) || 0,
        bookSlug: bookSlug,
        bookTitle: bookTitle.slice(0, 200),
        sectionIndex: sectionIndex,
        sectionTitle: sectionTitle,
        pageIndex: pageIndex,
        pageCount: pageCount,
        percent: pct,
        customised: Boolean(activeCustJson),
        customisation: activeCustJson
      }, false);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        pauseActivePageTimer();
      } else {
        resumeActivePageTimer();
      }
    });

    window.addEventListener('pagehide', function () {
      if (customiserTelemetryDirty) {
        flushCustomisationTelemetry(true);
      }
      flushActivePageRead(true);
    });

    function sendReadingTelemetry(payload) {
      if (!bookId || !payload) {
        return;
      }
      var dedupeKey = payload.sectionIndex + ':' + payload.pageIndex + ':' + payload.percent;
      var now = Date.now();
      if (dedupeKey === lastBeaconKey && (now - lastBeaconAt) < 15000) {
        return;
      }
      lastBeaconKey = dedupeKey;
      lastBeaconAt = now;
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
          navigator.sendBeacon(
            '/wp-json/mwp-reads/v1/reading-progress',
            new Blob([JSON.stringify(payload)], { type: 'application/json' })
          );
        }
        window.dispatchEvent(new CustomEvent('mwp:reading-progress', { detail: payload }));
      } catch (_e) {}
    }

    function saveProgress() {
      if (!storageKey || showingToc || !sections.length) {
        return;
      }
      var prev = loadProgress();
      var visitedPages = (prev && prev.visitedPages && typeof prev.visitedPages === 'object') ? prev.visitedPages : {};
      var pct = 0;
      if (!showingCover) {
        var sectionFrac = (sectionIndex + ((pageIndex + 1) / Math.max(1, pageCount))) / sections.length;
        pct = Math.max(1, Math.min(100, Math.round(sectionFrac * 100)));
        visitedPages[sectionIndex + ':' + pageIndex] = 1;
      } else if (prev && typeof prev.percent === 'number') {
        pct = prev.percent;
      }
      var pagesRead = Object.keys(visitedPages).length;
      var record = {
        sectionIndex: sectionIndex,
        pageIndex: pageIndex,
        pageCount: pageCount,
        sectionCount: sections.length,
        percent: pct,
        pagesRead: pagesRead,
        visitedPages: visitedPages,
        showingCover: Boolean(showingCover),
        updatedAt: Date.now()
      };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(record));
      } catch (_e) {}
      if (bookId) {
        markBookStarted(bookId);
        sortAndFlagBookLists(document);
        if (!showingCover) {
          handleBookCompletion(bookId, pct);
          sendReadingTelemetry({
            bookId: Number(bookId),
            sectionIndex: sectionIndex,
            pageIndex: pageIndex,
            pageCount: pageCount,
            sectionCount: sections.length,
            percent: pct,
            pagesRead: pagesRead
          });
        }
      }
    }

    function isCurrentPageBookmarked() {
      return bookmarks.some(function (bm) {
        return bm.sectionIndex === sectionIndex && bm.pageIndex === pageIndex;
      });
    }

    function updateFooter() {
      if (tocToolBtn) {
        tocToolBtn.setAttribute('aria-pressed', showingToc ? 'true' : 'false');
      }
      if (bookmarkBtn) {
        bookmarkBtn.setAttribute('aria-pressed', (!showingToc && !showingCover && isCurrentPageBookmarked()) ? 'true' : 'false');
      }
      if (prevBtn) {
        prevBtn.disabled = !sections.length || showingCover || (showingToc ? pageIndex <= 0 : (sectionIndex <= 0 && pageIndex <= 0 && !coverUrl));
      }
      if (nextBtn) {
        nextBtn.disabled = !sections.length || (!showingCover && (showingToc ? pageIndex >= pageCount - 1 : (sectionIndex >= sections.length - 1 && pageIndex >= pageCount - 1)));
      }
      if (chapterLabel && sections.length) {
        var activeSec = sections[sectionIndex];
        var rawChapterTitle = activeSec.title || ('Chapter ' + (sectionIndex + 1));
        chapterLabel.textContent = showingCover
          ? (dialog.getAttribute('aria-label') || 'Cover')
          : showingToc
            ? 'Contents'
            : (isSectionCustomisable(activeSec) ? applyCustomiserToText(rawChapterTitle) : rawChapterTitle);
      }
      if (progressLabel && sections.length) {
        if (showingCover) {
          progressLabel.textContent = 'Cover';
          if (progressFill) {
            progressFill.style.width = '0%';
          }
        } else if (showingToc) {
          progressLabel.textContent = 'Page ' + (pageIndex + 1) + ' / ' + pageCount;
        } else {
          var sectionFrac = (sectionIndex + ((pageIndex + 1) / Math.max(1, pageCount))) / sections.length;
          var pct = Math.max(1, Math.min(100, Math.round(sectionFrac * 100)));
          progressLabel.textContent = 'Page ' + (pageIndex + 1) + '/' + pageCount + ' · ' + pct + '%';
          if (progressFill) {
            progressFill.style.width = pct + '%';
          }
        }
      }
    }

    function layoutPages(keepEnd, targetPage) {
      if (!clip || !track) {
        return;
      }
      var width = clip.clientWidth;
      if (width <= 0) {
        return;
      }
      track.style.columnWidth = width + 'px';
      track.style.columnGap = COLUMN_GAP + 'px';
      stride = width + COLUMN_GAP;
      pageCount = Math.max(1, Math.round((track.scrollWidth + COLUMN_GAP) / stride));
      if (keepEnd) {
        pageIndex = pageCount - 1;
      } else if (typeof targetPage === 'number') {
        pageIndex = Math.max(0, Math.min(targetPage, pageCount - 1));
      } else if (pageIndex >= pageCount) {
        pageIndex = pageCount - 1;
      }
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      updateFooter();
      saveProgress();
      enterReaderPage();
    }

    function renderSection(index, goToEnd, targetPage) {
      if (!track || !sections.length) {
        return;
      }
      showingToc = false;
      showingCover = false;
      if (screen) {
        screen.classList.remove('is-cover');
      }
      sectionIndex = Math.max(0, Math.min(index, sections.length - 1));
      pageIndex = 0;
      var secHtml = sections[sectionIndex].html || '';
      track.innerHTML = isSectionCustomisable(sections[sectionIndex]) ? applyCustomiserToHtml(secHtml) : secHtml;
      window.requestAnimationFrame(function () {
        layoutPages(Boolean(goToEnd), targetPage);
      });
    }

    function escapeHtmlStr(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderCover() {
      if (!track || !coverUrl) {
        renderToc('toc');
        return;
      }
      showingToc = false;
      showingCover = true;
      if (screen) {
        screen.classList.add('is-cover');
      }
      sectionIndex = 0;
      pageIndex = 0;
      var bookTitle = dialog.getAttribute('aria-label') || 'Book cover';
      track.innerHTML = '<div class="reads-kindle-cover-view"><img class="reads-kindle-cover-img" src="' + escapeHtmlStr(coverUrl) + '" alt="' + escapeHtmlStr(bookTitle) + '" /></div>';
      window.requestAnimationFrame(function () {
        layoutPages(false);
      });
    }

    function renderToc(tab) {
      if (!track || !sections.length) {
        return;
      }
      if (tab) {
        tocTab = tab;
      }
      showingToc = true;
      showingCover = false;
      if (screen) {
        screen.classList.remove('is-cover');
      }
      pageIndex = 0;

      var html = '<div class="reads-kindle-toc-tabs">' +
        '<button type="button" class="reads-kindle-toc-tab' + (tocTab === 'toc' ? ' is-active' : '') + '" data-toc-tab="toc">Contents</button>' +
        '<button type="button" class="reads-kindle-toc-tab' + (tocTab === 'bookmarks' ? ' is-active' : '') + '" data-toc-tab="bookmarks">Bookmarks (' + bookmarks.length + ')</button>' +
        '</div>';

      if (tocTab === 'bookmarks') {
        if (!bookmarks.length) {
          html += '<p class="reads-kindle-status">No bookmarks yet. Tap the bookmark icon or press B while reading.</p>';
        } else {
          html += '<ol class="reads-kindle-toc">';
          for (var b = 0; b < bookmarks.length; b += 1) {
            var bm = bookmarks[b];
            html += '<li><div class="reads-kindle-bookmark-row">' +
              '<button type="button" class="reads-kindle-toc__item" data-bm-jump="' + b + '">' +
                escapeHtmlStr(bm.title || ('Section ' + (bm.sectionIndex + 1))) + ' · Page ' + (bm.pageIndex + 1) +
              '</button>' +
              '<button type="button" class="reads-kindle-bookmark-del" data-bm-del="' + b + '" aria-label="Remove bookmark">&times;</button>' +
              '</div></li>';
          }
          html += '</ol>';
        }
      } else {
        html += '<ol class="reads-kindle-toc">';
        html += '<li><button type="button" class="reads-kindle-toc__item" data-toc-cover>Cover</button></li>';
        for (var i = 0; i < sections.length; i += 1) {
          var rawTitle = sections[i].title || ('Section ' + (i + 1));
          var title = isSectionCustomisable(sections[i]) ? applyCustomiserToText(rawTitle) : rawTitle;
          var activeClass = i === sectionIndex ? ' is-active' : '';
          html += '<li><button type="button" class="reads-kindle-toc__item' + activeClass + '" data-toc-index="' + i + '">' + escapeHtmlStr(title) + '</button></li>';
        }
        html += '</ol>';
      }
      track.innerHTML = html;

      window.requestAnimationFrame(function () {
        layoutPages(false);
      });
    }

    function nextPage() {
      if (!sections.length) {
        return;
      }
      hadReaderAction = true;
      if (showingCover) {
        renderSection(0, false);
        return;
      }
      if (pageIndex < pageCount - 1) {
        pageIndex += 1;
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        updateFooter();
        saveProgress();
        enterReaderPage();
      } else if (!showingToc && sectionIndex < sections.length - 1) {
        renderSection(sectionIndex + 1, false);
      } else if (track) {
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      }
    }

    function prevPage() {
      if (!sections.length) {
        return;
      }
      hadReaderAction = true;
      if (pageIndex > 0) {
        pageIndex -= 1;
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        updateFooter();
        saveProgress();
        enterReaderPage();
      } else if (!showingToc && sectionIndex > 0) {
        renderSection(sectionIndex - 1, true);
      } else if (!showingToc && !showingCover && sectionIndex === 0 && coverUrl) {
        renderCover();
      } else if (track) {
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      }
    }

    function resolveSectionByTitle(rawTitle) {
      var targetTitle = (rawTitle || '').trim().toLowerCase();
      if (!targetTitle) {
        return 0;
      }
      for (var i = 0; i < sections.length; i += 1) {
        if ((sections[i].title || '').trim().toLowerCase() === targetTitle) {
          return i;
        }
      }
      for (var j = 0; j < sections.length; j += 1) {
        var secTitle = (sections[j].title || '').trim().toLowerCase();
        if (secTitle && (secTitle.indexOf(targetTitle) !== -1 || targetTitle.indexOf(secTitle) !== -1)) {
          return j;
        }
      }
      return 0;
    }

    function resolveInitialSection() {
      var targetTitle = pendingChapterTitle || (dialog.getAttribute('data-chapter-title') || '').trim();
      if (!targetTitle && chapterKey) {
        try {
          targetTitle = (window.localStorage.getItem(chapterKey) || '').trim();
        } catch (_e) {}
      }
      return resolveSectionByTitle(targetTitle);
    }

    var preloaderText = dialog.querySelector('[data-kindle-preloader-text]');

    function formatKb(bytes) {
      return Math.max(0, Math.round(bytes / 1024));
    }

    function updatePreloaderText(loadedBytes, totalBytes) {
      if (!preloaderText) {
        return;
      }
      if (totalBytes > 0) {
        var totalKb = Math.max(1, formatKb(totalBytes));
        var loadedKb = Math.min(totalKb, formatKb(loadedBytes));
        preloaderText.textContent = 'Loaded ' + loadedKb + ' of ' + totalKb + ' KB';
      } else if (loadedBytes > 0) {
        preloaderText.textContent = 'Loaded ' + formatKb(loadedBytes) + ' KB';
      } else {
        preloaderText.textContent = 'Loading\u2026';
      }
    }

    var BOOK_CACHE_DB = 'mwp_reads_book_cache_v1';
    var BOOK_CACHE_STORE = 'books';

    function openBookCacheDb() {
      return new Promise(function (resolve, reject) {
        if (!window.indexedDB) {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        var req = window.indexedDB.open(BOOK_CACHE_DB, 1);
        req.onupgradeneeded = function (event) {
          var db = event.target.result;
          if (!db.objectStoreNames.contains(BOOK_CACHE_STORE)) {
            db.createObjectStore(BOOK_CACHE_STORE, { keyPath: 'bookId' });
          }
        };
        req.onsuccess = function (event) {
          resolve(event.target.result);
        };
        req.onerror = function () {
          reject(req.error || new Error('IndexedDB open failed'));
        };
      });
    }

    function readCachedBook(bookIdKey) {
      if (!bookIdKey) {
        return Promise.resolve(null);
      }
      return openBookCacheDb().then(function (db) {
        return new Promise(function (resolve) {
          try {
            var tx = db.transaction(BOOK_CACHE_STORE, 'readonly');
            var store = tx.objectStore(BOOK_CACHE_STORE);
            var getReq = store.get(bookIdKey);
            getReq.onsuccess = function () {
              resolve(getReq.result || null);
            };
            getReq.onerror = function () {
              resolve(null);
            };
          } catch (e) {
            resolve(null);
          }
        });
      }).catch(function () {
        return null;
      });
    }

    function writeCachedBook(bookIdKey, version, etag, data) {
      if (!bookIdKey || !data) {
        return Promise.resolve();
      }
      return openBookCacheDb().then(function (db) {
        return new Promise(function (resolve) {
          try {
            var tx = db.transaction(BOOK_CACHE_STORE, 'readwrite');
            var store = tx.objectStore(BOOK_CACHE_STORE);
            store.put({
              bookId: bookIdKey,
              version: version || '',
              etag: etag || '',
              data: data,
              updatedAt: Date.now()
            });
            tx.oncomplete = function () { resolve(); };
            tx.onerror = function () { resolve(); };
          } catch (e) {
            resolve();
          }
        });
      }).catch(function () {});
    }

    function deleteCachedBook(bookIdKey) {
      if (!bookIdKey) {
        return Promise.resolve();
      }
      return openBookCacheDb().then(function (db) {
        return new Promise(function (resolve) {
          try {
            var tx = db.transaction(BOOK_CACHE_STORE, 'readwrite');
            tx.objectStore(BOOK_CACHE_STORE).delete(bookIdKey);
            tx.oncomplete = function () { resolve(); };
            tx.onerror = function () { resolve(); };
          } catch (e) {
            resolve();
          }
        });
      }).catch(function () {});
    }

    function loadBook() {
      if (loaded || loading) {
        return;
      }
      var restUrl = dialog.getAttribute('data-rest-url');
      if (!restUrl) {
        return;
      }
      var bookIdKey = dialog.getAttribute('data-book-id') || '';
      var bookVersion = dialog.getAttribute('data-book-version') || '';
      var requiresAuth = dialog.getAttribute('data-book-requires-auth') === '1';
      var restNonce = dialog.getAttribute('data-rest-nonce') || '';
      loading = true;
      updatePreloaderText(0, 0);

      readCachedBook(bookIdKey).then(function (cached) {
        if (!requiresAuth && cached && bookVersion && cached.version === bookVersion && cached.data) {
          return cached.data;
        }

        var tokenPromise = (window.mtsAccount && typeof window.mtsAccount.getIdToken === 'function')
          ? window.mtsAccount.getIdToken().catch(function () { return null; })
          : Promise.resolve(null);

        return tokenPromise.then(function (token) {
          var headers = {};
          if (restNonce) {
            headers['X-WP-Nonce'] = restNonce;
          }
          if (token) {
            headers.Authorization = 'Bearer ' + token;
          }
          if (cached && cached.etag && (!bookVersion || cached.version === bookVersion) && cached.data) {
            headers['If-None-Match'] = cached.etag;
          }
          return fetch(restUrl, {
            credentials: 'same-origin',
            headers: headers
          });
        }).then(function (res) {
          if (res.status === 304 && cached && cached.data) {
            return cached.data;
          }
          if (res.status === 401 || res.status === 403) {
            deleteCachedBook(bookIdKey);
          }
          if (!res.ok) {
            throw new Error('HTTP ' + res.status);
          }
          var responseEtag = res.headers.get('ETag') || '';
          var payloadHeader = res.headers.get('X-Payload-Size');
          var contentEncoding = res.headers.get('Content-Encoding');
          var contentLengthHeader = !contentEncoding ? res.headers.get('Content-Length') : null;
          var totalBytes = parseInt(payloadHeader || contentLengthHeader || '0', 10) || 0;

          var parsePromise;
          if (!res.body || typeof res.body.getReader !== 'function' || typeof TextDecoder !== 'function') {
            parsePromise = res.json();
          } else {
            var reader = res.body.getReader();
            var chunks = [];
            var receivedBytes = 0;
            updatePreloaderText(0, totalBytes);

            function pump() {
              return reader.read().then(function (result) {
                if (result.done) {
                  updatePreloaderText(totalBytes > 0 ? totalBytes : receivedBytes, totalBytes);
                  var all = new Uint8Array(receivedBytes);
                  var offset = 0;
                  for (var i = 0; i < chunks.length; i += 1) {
                    all.set(chunks[i], offset);
                    offset += chunks[i].byteLength;
                  }
                  return JSON.parse(new TextDecoder('utf-8').decode(all));
                }
                if (result.value) {
                  chunks.push(result.value);
                  receivedBytes += result.value.byteLength;
                  updatePreloaderText(receivedBytes, totalBytes);
                }
                return pump();
              });
            }

            parsePromise = pump();
          }

          return parsePromise.then(function (data) {
            if (data && !data.locked && Array.isArray(data.sections) && data.sections.length) {
              writeCachedBook(bookIdKey, bookVersion, responseEtag, data);
            }
            return data;
          });
        });
      })
        .then(function (data) {
          sections = Array.isArray(data && data.sections) ? data.sections : [];
          loaded = true;
          loading = false;
          if (!sections.length) {
            if (track) {
              track.innerHTML = '<p class="reads-kindle-status">No readable content available.</p>';
            }
            return;
          }
          if (data && data.locked) {
            sectionIndex = 0;
            if (coverUrl) {
              renderCover();
            } else {
              renderSection(0, false);
            }
            return;
          }
          var activeChapterTitle = pendingChapterTitle || (dialog.getAttribute('data-chapter-title') || '').trim();
          if (activeChapterTitle) {
            renderSection(resolveSectionByTitle(activeChapterTitle), false);
            return;
          }
          var saved = loadProgress();
          if (saved && saved.showingCover && coverUrl) {
            sectionIndex = (saved.sectionIndex >= 0 && saved.sectionIndex < sections.length) ? saved.sectionIndex : 0;
            renderCover();
          } else if (saved && saved.sectionIndex >= 0 && saved.sectionIndex < sections.length) {
            renderSection(saved.sectionIndex, false, saved.pageIndex);
          } else {
            sectionIndex = resolveInitialSection();
            if (coverUrl) {
              renderCover();
            } else {
              renderToc('toc');
            }
          }
        })
        .catch(function () {
          loading = false;
          if (!track) {
            return;
          }
          var epubUrl = dialog.getAttribute('data-epub-url');
          if (epubUrl) {
            track.innerHTML = '<p class="reads-kindle-status">Unable to load reader. <a href="' + epubUrl + '" download>Download EPUB</a></p>';
          } else {
            track.innerHTML = '<p class="reads-kindle-status">Unable to load book content.</p>';
          }
        });
    }

    if (dialog.parentNode !== document.body) {
      document.body.appendChild(dialog);
    }
    if (!dialog.hasAttribute('tabindex')) {
      dialog.setAttribute('tabindex', '-1');
    }

    function syncReaderUrlParam(isOpen) {
      try {
        if (!window.history || !window.history.replaceState) {
          return;
        }
        var url = new URL(window.location.href);
        url.searchParams.delete('book_mode');
        if (isOpen) {
          url.searchParams.set('read', '1');
        } else {
          url.searchParams.delete('read');
        }
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      } catch (_e) {}
    }

    function openDialog(targetChapterTitle, isAuto) {
      if (dialog.open) {
        return;
      }
      openedByAuto = Boolean(isAuto);
      hadReaderAction = false;
      if (!openedByAuto) {
        try {
          window.localStorage.setItem(READER_DEFAULT_KEY, '1');
        } catch (_e) {}
      }
      pendingChapterTitle = typeof targetChapterTitle === 'string' ? targetChapterTitle.trim() : '';
      syncReaderUrlParam(true);
      openedAt = Date.now();
      lastFocused = document.activeElement;
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      if (typeof dialog.showModal === 'function') {
        try {
          dialog.showModal();
        } catch (_e) {
          dialog.setAttribute('open', '');
        }
      } else {
        dialog.setAttribute('open', '');
      }
      if (!dialog.open) {
        dialog.setAttribute('open', '');
      }
      try {
        dialog.focus({ preventScroll: true });
      } catch (_e) {}
      loadBook();
      if (loaded) {
        if (pendingChapterTitle) {
          renderSection(resolveSectionByTitle(pendingChapterTitle), false);
        } else {
          window.requestAnimationFrame(function () {
            layoutPages(false);
          });
        }
      }
    }

    function closeDialog() {
      if (!dialog.open) {
        return;
      }
      if (openedByAuto && !hadReaderAction) {
        try {
          window.localStorage.setItem(READER_DEFAULT_KEY, '0');
        } catch (_e) {}
      }
      openedByAuto = false;
      hadReaderAction = false;
      flushActivePageRead(true);
      syncReaderUrlParam(false);
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      document.documentElement.style.overflow = previousOverflow;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    function closePanels() {
      if (searchPanel) searchPanel.hidden = true;
      if (settingsPanel) settingsPanel.hidden = true;
      if (customiserPanel) customiserPanel.hidden = true;
      if (searchToggleBtn) searchToggleBtn.setAttribute('aria-expanded', 'false');
      if (settingsToggleBtn) settingsToggleBtn.setAttribute('aria-expanded', 'false');
      if (customiserToggleBtn) customiserToggleBtn.setAttribute('aria-expanded', 'false');
    }

    function toggleCustomiserPanel() {
      if (!customiserPanel) return;
      hadReaderAction = true;
      var willOpen = customiserPanel.hidden;
      closePanels();
      if (willOpen) {
        syncCustomiserInputs();
    syncPageTocTitles();
        customiserPanel.hidden = false;
        if (customiserToggleBtn) customiserToggleBtn.setAttribute('aria-expanded', 'true');
        var firstInput = customiserPanel.querySelector('[data-kindle-customiser-key]');
        if (firstInput) {
          firstInput.focus();
        }
      }
    }

    function toggleSearchPanel() {
      if (!searchPanel) return;
      hadReaderAction = true;
      var willOpen = searchPanel.hidden;
      closePanels();
      if (willOpen) {
        searchPanel.hidden = false;
        if (searchToggleBtn) searchToggleBtn.setAttribute('aria-expanded', 'true');
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
    }

    function toggleSettingsPanel() {
      if (!settingsPanel) return;
      hadReaderAction = true;
      var willOpen = settingsPanel.hidden;
      closePanels();
      if (willOpen) {
        settingsPanel.hidden = false;
        if (settingsToggleBtn) settingsToggleBtn.setAttribute('aria-expanded', 'true');
      }
    }

    function toggleBookmark() {
      if (!sections.length || showingToc) return;
      var existingIdx = bookmarks.findIndex(function (bm) {
        return bm.sectionIndex === sectionIndex && bm.pageIndex === pageIndex;
      });
      if (existingIdx >= 0) {
        bookmarks.splice(existingIdx, 1);
      } else {
        bookmarks.unshift({
          sectionIndex: sectionIndex,
          pageIndex: pageIndex,
          title: sections[sectionIndex].title || ('Chapter ' + (sectionIndex + 1)),
          createdAt: Date.now()
        });
      }
      saveJsonStorage(bookmarksKey, bookmarks);
      updateFooter();
    }

    function stripHtmlToText(html) {
      var tmp = document.createElement('div');
      tmp.innerHTML = html || '';
      return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
    }

    function runBookSearch(query) {
      if (!searchResults) return;
      var q = (query || '').trim();
      if (!q || !sections.length) {
        searchResults.innerHTML = '';
        return;
      }
      var lower = q.toLowerCase();
      var escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var re = new RegExp('(' + escapedQ + ')', 'ig');
      var hits = [];
      for (var i = 0; i < sections.length; i += 1) {
        var sec = sections[i];
        var customisable = isSectionCustomisable(sec);
        var rawText = stripHtmlToText(sec.html);
        var text = customisable ? applyCustomiserToText(rawText) : rawText;
        var pos = text.toLowerCase().indexOf(lower);
        if (pos !== -1) {
          var start = Math.max(0, pos - 35);
          var end = Math.min(text.length, pos + q.length + 65);
          var snippet = (start > 0 ? '...' : '') + text.slice(start, end) + (end < text.length ? '...' : '');
          var safeSnippet = escapeHtmlStr(snippet).replace(re, '<mark>$1</mark>');
          var frac = text.length > 0 ? pos / text.length : 0;
          var hitTitle = sec.title || ('Section ' + (i + 1));
          hits.push({
            sectionIndex: i,
            title: customisable ? applyCustomiserToText(hitTitle) : hitTitle,
            snippetHtml: safeSnippet,
            frac: frac
          });
        }
      }
      if (!hits.length) {
        searchResults.innerHTML = '<li><span class="reads-kindle-status">No matches found.</span></li>';
        return;
      }
      searchResults.innerHTML = hits.map(function (h) {
        return '<li><button type="button" class="reads-kindle-search-hit" data-search-sec="' + h.sectionIndex + '" data-search-frac="' + h.frac.toFixed(4) + '">' +
          '<span class="reads-kindle-search-hit__title">' + escapeHtmlStr(h.title) + '</span>' +
          '<span class="reads-kindle-search-hit__snippet">' + h.snippetHtml + '</span>' +
          '</button></li>';
      }).join('');
    }

    document.addEventListener('keydown', function (e) {
      if (!dialog.open) {
        return;
      }
      var shareDialog = document.getElementById('mwp-reader-dialog');
      if (shareDialog && shareDialog.open) {
        return;
      }
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') {
        if (e.key === 'Escape') {
          e.preventDefault();
          closePanels();
        }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if ((searchPanel && !searchPanel.hidden) || (settingsPanel && !settingsPanel.hidden) || (customiserPanel && !customiserPanel.hidden)) {
          closePanels();
        } else {
          closeDialog();
        }
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevPage();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        if (sections.length) {
          if (showingToc) renderSection(sectionIndex, false);
          else renderToc('toc');
        }
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleBookmark();
      } else if (e.key === '/') {
        e.preventDefault();
        toggleSearchPanel();
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        toggleSettingsPanel();
      } else if ((e.key === 'c' || e.key === 'C') && customiserToggleBtn) {
        e.preventDefault();
        toggleCustomiserPanel();
      } else if (e.key === ']' || e.key === 'n') {
        e.preventDefault();
        if (sections.length && sectionIndex < sections.length - 1) {
          renderSection(sectionIndex + 1, false);
        }
      } else if (e.key === '[' || e.key === 'p') {
        e.preventDefault();
        if (sections.length && sectionIndex > 0) {
          renderSection(sectionIndex - 1, false);
        }
      }
    });

    window.addEventListener('resize', function () {
      if (dialog.open && loaded) {
        layoutPages(false);
      }
    });

    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      if (Date.now() - openedAt < 300) {
        return;
      }
      closeDialog();
    });

    if (leftRail) {
      leftRail.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('button')) {
          return;
        }
        prevPage();
      });
    }
    if (rightRail) {
      rightRail.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('button')) {
          return;
        }
        nextPage();
      });
    }
    if (screen) {
      var touchStartX = 0;
      var touchStartY = 0;
      var touchStartTime = 0;
      var touchMoved = false;
      var isHorizontalSwipe = false;
      var lastTouchDx = 0;
      var suppressClickUntil = 0;

      screen.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1 || !sections.length) {
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
        touchMoved = false;
        isHorizontalSwipe = false;
        lastTouchDx = 0;
      }, { passive: true });

      screen.addEventListener('touchmove', function (e) {
        if (!e.touches || e.touches.length !== 1 || !sections.length || !track) {
          return;
        }
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (!isHorizontalSwipe) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
            return;
          }
          if (Math.abs(dx) <= Math.abs(dy)) {
            return;
          }
          isHorizontalSwipe = true;
        }
        touchMoved = true;
        lastTouchDx = dx;
        var atStart = showingCover || (pageIndex <= 0 && (showingToc || (sectionIndex <= 0 && !coverUrl)));
        var atEnd = pageIndex >= pageCount - 1 && (showingToc || sectionIndex >= sections.length - 1);
        var offset = dx;
        if ((atStart && dx > 0) || (atEnd && dx < 0)) {
          offset = dx * 0.25;
        }
        track.style.transition = 'none';
        track.style.transform = 'translateX(' + (-(pageIndex * stride) + offset) + 'px)';
      }, { passive: true });

      screen.addEventListener('touchend', function () {
        if (!isHorizontalSwipe || !track) {
          return;
        }
        suppressClickUntil = Date.now() + 400;
        var elapsed = Date.now() - touchStartTime;
        var isSwipe = Math.abs(lastTouchDx) >= 45 || (Math.abs(lastTouchDx) >= 20 && elapsed < 250);
        if (isSwipe && lastTouchDx < 0) {
          nextPage();
        } else if (isSwipe && lastTouchDx > 0) {
          prevPage();
        } else {
          track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        }
        isHorizontalSwipe = false;
        touchMoved = false;
      }, { passive: true });

      screen.addEventListener('touchcancel', function () {
        if (isHorizontalSwipe && track) {
          track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        }
        isHorizontalSwipe = false;
        touchMoved = false;
      }, { passive: true });

      screen.addEventListener('click', function (e) {
        if (Date.now() < suppressClickUntil || touchMoved) {
          return;
        }
        if (e.target && e.target.closest && e.target.closest('a, button, input, select, textarea, [data-toc-index]')) {
          return;
        }
        if (window.getSelection && window.getSelection().toString().length > 0) {
          return;
        }
        var rect = screen.getBoundingClientRect();
        if (rect.width <= 0) {
          return;
        }
        var tapX = e.clientX - rect.left;
        if (tapX < rect.width * 0.3) {
          prevPage();
        } else if (tapX > rect.width * 0.7) {
          nextPage();
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', prevPage);
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', nextPage);
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', closeDialog);
    }
    if (tocToolBtn) {
      tocToolBtn.addEventListener('click', function () {
        if (!sections.length) return;
        hadReaderAction = true;
        closePanels();
        if (showingToc) {
          renderSection(sectionIndex, false);
        } else {
          renderToc('toc');
        }
      });
    }
    if (searchToggleBtn) {
      searchToggleBtn.addEventListener('click', toggleSearchPanel);
    }
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', toggleBookmark);
    }
    if (settingsToggleBtn) {
      settingsToggleBtn.addEventListener('click', toggleSettingsPanel);
    }
    if (customiserToggleBtn) {
      customiserToggleBtn.addEventListener('click', toggleCustomiserPanel);
    }
    if (customiserPanel) {
      customiserPanel.querySelectorAll('[data-kindle-customiser-key]').forEach(function (input) {
        input.addEventListener('input', function () {
          var k = input.getAttribute('data-kindle-customiser-key');
          if (!k) return;
          customiserValues[k] = input.value;
          saveJsonStorage(customiserKey, customiserValues);
          syncCustomiserInputs();
    syncPageTocTitles();
          refreshCustomisedView();
          scheduleCustomisationTelemetry(false);
        });
        input.addEventListener('change', function () {
          scheduleCustomisationTelemetry(true);
        });
      });
    }
    if (customiserResetBtn) {
      customiserResetBtn.addEventListener('click', function () {
        customiserValues = {};
        saveJsonStorage(customiserKey, customiserValues);
        syncCustomiserInputs();
        syncPageTocTitles();
        refreshCustomisedView();
        scheduleCustomisationTelemetry(true);
      });
    }
    var customiserOkBtn = dialog.querySelector('[data-kindle-customiser-ok]');
    if (customiserOkBtn) {
      customiserOkBtn.addEventListener('click', function () {
        if (customiserTelemetryDirty) {
          flushCustomisationTelemetry(false);
        }
      });
    }
    document.querySelectorAll('[data-reads-customiser][data-book-id="' + bookId + '"]').forEach(function (box) {
      box.querySelectorAll('[data-customiser-key]').forEach(function (input) {
        input.addEventListener('input', function () {
          var k = input.getAttribute('data-customiser-key');
          if (!k) return;
          customiserValues[k] = input.value;
          saveJsonStorage(customiserKey, customiserValues);
          syncCustomiserInputs();
    syncPageTocTitles();
          refreshCustomisedView();
          scheduleCustomisationTelemetry(false);
        });
        input.addEventListener('change', function () {
          scheduleCustomisationTelemetry(true);
        });
      });
      var pageReset = box.querySelector('[data-customiser-reset]');
      if (pageReset) {
        pageReset.addEventListener('click', function () {
          customiserValues = {};
          saveJsonStorage(customiserKey, customiserValues);
          syncCustomiserInputs();
    syncPageTocTitles();
          refreshCustomisedView();
          scheduleCustomisationTelemetry(true);
        });
      }
      var pageOk = box.querySelector('[data-customiser-ok]');
      if (pageOk) {
        pageOk.addEventListener('click', function () {
          if (customiserTelemetryDirty) {
            flushCustomisationTelemetry(false);
          }
        });
      }
    });
    syncCustomiserInputs();
    syncPageTocTitles();

    (function resolveGiftCustomisation() {
      var giftToken = '';
      try {
        giftToken = (new URLSearchParams(window.location.search).get('gift') || '').trim();
      } catch (_e) {
        giftToken = '';
      }
      if (!giftToken || !/^[A-Za-z0-9_-]{6,32}$/.test(giftToken) || !customiserConfig) {
        return;
      }
      var endpoint = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/resolveBookGift?token=' + encodeURIComponent(giftToken);
      fetch(endpoint, { method: 'GET', mode: 'cors' })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (data) {
          if (!data || !data.ok || !data.values || typeof data.values !== 'object') {
            return;
          }
          var nextValues = {};
          Object.keys(data.values).forEach(function (k) {
            if (typeof data.values[k] === 'string' && data.values[k].trim()) {
              nextValues[k] = data.values[k].trim().slice(0, 60);
            }
          });
          if (Object.keys(nextValues).length > 0) {
            customiserValues = nextValues;
            if (customiserKey) {
              saveJsonStorage(customiserKey, customiserValues);
            }
            syncCustomiserInputs();
            syncPageTocTitles();
            refreshCustomisedView();
            scheduleCustomisationTelemetry(true);
          }
          trackMtsReadingEvent('book_gift_opened', {
            bookId: Number(bookId) || 0,
            bookSlug: bookSlug,
            bookTitle: bookTitle.slice(0, 200),
            recipientName: String(data.recipientName || '').slice(0, 120),
            customisation: serializeCustomiserValues(getCleanCustomiserValues())
          }, false);
        })
        .catch(function () {});
    }());

    dialog.querySelectorAll('[data-kindle-panel-close]').forEach(function (btn) {
      btn.addEventListener('click', closePanels);
    });
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        runBookSearch(searchInput.value);
      });
    }
    if (searchResults) {
      searchResults.addEventListener('click', function (e) {
        var hit = e.target && e.target.closest ? e.target.closest('[data-search-sec]') : null;
        if (!hit) return;
        var secIdx = parseInt(hit.getAttribute('data-search-sec'), 10);
        var frac = parseFloat(hit.getAttribute('data-search-frac') || '0');
        closePanels();
        if (!isNaN(secIdx)) {
          showingToc = false;
          sectionIndex = Math.max(0, Math.min(secIdx, sections.length - 1));
          pageIndex = 0;
          var hitHtml = sections[sectionIndex].html || '';
          track.innerHTML = isSectionCustomisable(sections[sectionIndex]) ? applyCustomiserToHtml(hitHtml) : hitHtml;
          window.requestAnimationFrame(function () {
            layoutPages(false);
            var estPage = Math.max(0, Math.min(pageCount - 1, Math.floor(frac * pageCount)));
            if (estPage > 0) {
              layoutPages(false, estPage);
            }
          });
        }
      });
    }
    dialog.querySelectorAll('[data-kindle-pref-group]').forEach(function (group) {
      var key = group.getAttribute('data-kindle-pref-group');
      group.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('[data-pref-val]') : null;
        if (!btn) return;
        prefs[key] = btn.getAttribute('data-pref-val');
        saveJsonStorage(prefsKey, prefs);
        applyReaderPrefs(true);
        if (key === 'theme' || key === 'font') {
          closePanels();
        }
      });
    });

    dialog.addEventListener('click', function (e) {
      var target = e.target;
      if (!target) return;
      if (settingsPanel && !settingsPanel.hidden) {
        if (!settingsPanel.contains(target) && (!settingsToggleBtn || !settingsToggleBtn.contains(target))) {
          closePanels();
        }
      }
      if (searchPanel && !searchPanel.hidden) {
        if (!searchPanel.contains(target) && (!searchToggleBtn || !searchToggleBtn.contains(target))) {
          closePanels();
        }
      }
    });
    var fontDecBtn = dialog.querySelector('[data-kindle-font-dec]');
    var fontIncBtn = dialog.querySelector('[data-kindle-font-inc]');
    if (fontDecBtn) {
      fontDecBtn.addEventListener('click', function () {
        prefs.size = Math.max(13, prefs.size - 1);
        saveJsonStorage(prefsKey, prefs);
        applyReaderPrefs(true);
      });
    }
    if (fontIncBtn) {
      fontIncBtn.addEventListener('click', function () {
        prefs.size = Math.min(25, prefs.size + 1);
        saveJsonStorage(prefsKey, prefs);
        applyReaderPrefs(true);
      });
    }

    if (track) {
      track.addEventListener('click', function (e) {
        var tabBtn = e.target && e.target.closest ? e.target.closest('[data-toc-tab]') : null;
        if (tabBtn) {
          renderToc(tabBtn.getAttribute('data-toc-tab'));
          return;
        }
        var bmJump = e.target && e.target.closest ? e.target.closest('[data-bm-jump]') : null;
        if (bmJump) {
          var bm = bookmarks[parseInt(bmJump.getAttribute('data-bm-jump'), 10)];
          if (bm) {
            renderSection(bm.sectionIndex, false, bm.pageIndex);
          }
          return;
        }
        var bmDel = e.target && e.target.closest ? e.target.closest('[data-bm-del]') : null;
        if (bmDel) {
          var delIdx = parseInt(bmDel.getAttribute('data-bm-del'), 10);
          if (!isNaN(delIdx)) {
            bookmarks.splice(delIdx, 1);
            saveJsonStorage(bookmarksKey, bookmarks);
            renderToc('bookmarks');
          }
          return;
        }
        var tocCoverBtn = e.target && e.target.closest ? e.target.closest('[data-toc-cover]') : null;
        if (tocCoverBtn) {
          renderCover();
          return;
        }
        var tocBtn = e.target && e.target.closest ? e.target.closest('[data-toc-index]') : null;
        if (tocBtn) {
          var idx = parseInt(tocBtn.getAttribute('data-toc-index'), 10);
          if (!isNaN(idx)) {
            renderSection(idx, false);
          }
          return;
        }
        var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) {
          return;
        }
        var href = (link.getAttribute('href') || '').split('#')[0];
        for (var i = 0; i < sections.length; i += 1) {
          if (sections[i].href && sections[i].href.endsWith(href)) {
            e.preventDefault();
            renderSection(i, false);
            return;
          }
        }
      });
    }


    function isAutomatedVisitor() {
      try {
        if (window.navigator && window.navigator.webdriver === true) {
          return true;
        }
        var ua = (window.navigator && window.navigator.userAgent) || '';
        if (/bot|crawler|spider|slurp|bingpreview|gptbot|claudebot|anthropic|perplexity|bytespider|ccbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|slackbot|discordbot|applebot|semrush|ahrefs|mj12bot|dotbot|petalbot|lighthouse/i.test(ua)) {
          return true;
        }
      } catch (_e) {}
      return false;
    }

    function shouldAutoOpenBookMode() {
      try {
        var params = new URLSearchParams(window.location.search);
        if (params.get('read') === '0' || params.get('book_mode') === '0') {
          return false;
        }
        if (params.has('read') || params.has('book_mode')) {
          return true;
        }
        try {
          if (window.localStorage.getItem(READER_DEFAULT_KEY) === '0') {
            return false;
          }
        } catch (_e) {}
        if (window.navigator && window.navigator.standalone === true) {
          return true;
        }
        if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
          return true;
        }
        if (
          document.body &&
          document.body.classList.contains('single-book') &&
          dialog.getAttribute('data-rest-url') &&
          !isAutomatedVisitor()
        ) {
          return true;
        }
      } catch (_e) {}
      return false;
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest('[data-reads-open-reader]') : null;
      if (trigger) {
        openDialog();
        return;
      }
      var chapterLink = e.target && e.target.closest ? e.target.closest('.reads-chapter-list:not(.reads-chapter-nav__list) .reads-chapter-link') : null;
      if (chapterLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0 && dialog.getAttribute('data-rest-url')) {
        var chapterTitle = (chapterLink.getAttribute('data-reads-chapter-title') || chapterLink.textContent || '').trim();
        if (chapterTitle) {
          e.preventDefault();
          openDialog(chapterTitle);
        }
      }
    });

    var openBtns = document.querySelectorAll('[data-reads-open-reader]');
    var buyBtn = document.querySelector('.reads-book-actions [data-mts-buy]');

    var coverTriggers = document.querySelectorAll('.reads-chapter-cover');
    if (coverTriggers.length && (openBtns.length || buyBtn)) {
      var triggerCoverAction = function (e) {
        if (document.querySelector('[data-reads-open-reader]')) {
          openDialog(e);
          return;
        }
        var currentBuyBtn = document.querySelector('.reads-book-actions [data-mts-buy]');
        if (currentBuyBtn) {
          currentBuyBtn.click();
        }
      };
      var coverLabel = openBtns.length
        ? 'Open reader'
        : ((buyBtn && buyBtn.textContent ? buyBtn.textContent.trim() : '') || 'Buy book');

      coverTriggers.forEach(function (coverEl) {
        coverEl.classList.add('is-clickable');
        coverEl.setAttribute('role', 'button');
        coverEl.setAttribute('tabindex', '0');
        coverEl.setAttribute('aria-label', coverLabel);
        coverEl.addEventListener('click', triggerCoverAction);
        coverEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerCoverAction(e);
          }
        });
      });
    }

    if (shouldAutoOpenBookMode()) {
      openDialog('', true);
    }
  }

  function initPwaInstallBanner() {
    var banner = document.getElementById('reads-pwa-banner');
    if (!banner) {
      return;
    }

    var isStandalone = (window.navigator && window.navigator.standalone === true) ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (isStandalone) {
      return;
    }

    var bookId = banner.getAttribute('data-book-id') || '';
    var dismissKey = bookId ? 'mwp_reads_pwa_dismissed_' + bookId : '';
    if (dismissKey) {
      try {
        if (window.localStorage.getItem(dismissKey) === '1') {
          return;
        }
      } catch (_e) {}
    }

    var installBtn = banner.querySelector('[data-pwa-install]');
    var dismissBtn = banner.querySelector('[data-pwa-dismiss]');
    var subtitleEl = banner.querySelector('[data-pwa-subtitle]');
    var deferredPrompt = null;

    var ua = window.navigator.userAgent || '';
    var isIos = /(iPad|iPhone|iPod)/.test(ua) && !window.MSStream;
    var isSafari = /^((?!chrome|android).)*safari/i.test(ua);

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      banner.hidden = false;
    });

    if (isIos || isSafari) {
      banner.hidden = false;
    }

    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function (choice) {
            if (choice && choice.outcome === 'accepted') {
              banner.hidden = true;
            }
            deferredPrompt = null;
          }).catch(function () {
            deferredPrompt = null;
          });
          return;
        }

        if (subtitleEl) {
          subtitleEl.textContent = isIos
            ? 'Tap Share, then "Add to Home Screen".'
            : 'In Safari, choose File > Add to Dock.';
        }
        installBtn.hidden = true;
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener('click', function () {
        banner.hidden = true;
        if (dismissKey) {
          try {
            window.localStorage.setItem(dismissKey, '1');
          } catch (_e) {}
        }
      });
    }

    window.addEventListener('appinstalled', function () {
      banner.hidden = true;
      deferredPrompt = null;
    });
  }

  function initDownloadMenu() {
    function closeAll() {
      document.querySelectorAll('[data-reads-download]').forEach(function (dd) {
        var btn = dd.querySelector('[data-reads-download-toggle]');
        var menu = dd.querySelector('.reads-download-menu');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
        if (menu) {
          menu.hidden = true;
        }
      });
    }

    document.addEventListener('click', function (e) {
      var toggleBtn = e.target && e.target.closest ? e.target.closest('[data-reads-download-toggle]') : null;
      if (toggleBtn) {
        e.stopPropagation();
        var dd = toggleBtn.closest('[data-reads-download]');
        var menu = dd ? dd.querySelector('.reads-download-menu') : null;
        if (!menu) return;
        var isOpen = !menu.hidden;
        closeAll();
        if (!isOpen) {
          menu.hidden = false;
          toggleBtn.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (e.target && e.target.closest && e.target.closest('.reads-download-menu')) {
        closeAll();
        return;
      }

      var inside = e.target && e.target.closest ? e.target.closest('[data-reads-download]') : null;
      if (!inside) {
        closeAll();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAll();
      }
    });
  }

  function initLiveSearch() {
    var root = document.querySelector('[data-reads-live-search]');
    if (!root) {
      return;
    }

    var restUrl = root.getAttribute('data-rest-url') || '/wp-json/wp/v2/search';
    var form = root.querySelector('[data-reads-live-search-form]');
    var input = root.querySelector('[data-reads-live-search-input]');
    var clearBtn = root.querySelector('[data-reads-live-search-clear]');
    var statusEl = root.querySelector('[data-reads-live-search-status]');
    var resultsPanel = root.querySelector('[data-reads-live-search-results-panel]');
    var headingEl = root.querySelector('[data-reads-live-search-heading]');
    var resultsEl = root.querySelector('[data-reads-live-search-results]');

    if (!input || !statusEl || !resultsPanel || !resultsEl) {
      return;
    }

    var debounceTimer = null;
    var activeController = null;
    var decoderEl = document.createElement('div');

    function decodeHtmlText(html) {
      if (!html) {
        return '';
      }
      decoderEl.innerHTML = String(html);
      var text = decoderEl.textContent || decoderEl.innerText || '';
      decoderEl.textContent = '';
      return text.replace(/\s+/g, ' ').trim();
    }

    function escapeRegExp(str) {
      return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function appendHighlightedText(parent, text, query) {
      if (!text) {
        return;
      }
      var terms = query
        .trim()
        .split(/\s+/)
        .filter(function (t) {
          return t.length > 0;
        })
        .map(escapeRegExp);

      if (!terms.length) {
        parent.appendChild(document.createTextNode(text));
        return;
      }

      var regex = new RegExp('(' + terms.join('|') + ')', 'gi');
      var parts = text.split(regex);
      parts.forEach(function (part, idx) {
        if (!part) {
          return;
        }
        if (idx % 2 === 1) {
          var mark = document.createElement('mark');
          mark.className = 'reads-search-highlight';
          mark.textContent = part;
          parent.appendChild(mark);
        } else {
          parent.appendChild(document.createTextNode(part));
        }
      });
    }

    function formatSubtype(subtype) {
      if (subtype === 'book') {
        return 'Book';
      }
      if (subtype === 'chapter') {
        return 'Chapter';
      }
      if (subtype === 'post') {
        return 'Article';
      }
      if (subtype === 'page') {
        return 'Page';
      }
      return subtype ? subtype.charAt(0).toUpperCase() + subtype.slice(1) : 'Result';
    }

    function updateUrlQuery(query) {
      if (!window.history || !window.history.replaceState) {
        return;
      }
      var url = new URL(window.location.href);
      if (query) {
        url.searchParams.set('q', query);
      } else {
        url.searchParams.delete('q');
      }
      window.history.replaceState({}, '', url.pathname + url.search);
    }

    function renderResults(items, query, totalCount) {
      resultsEl.innerHTML = '';

      if (headingEl) {
        headingEl.textContent = 'Results for \u201c' + query + '\u201d';
      }

      var count = typeof totalCount === 'number' ? totalCount : items.length;
      statusEl.textContent = count + (count === 1 ? ' result' : ' results') + ' found';
      statusEl.hidden = false;
      resultsPanel.hidden = false;

      if (!items.length) {
        var empty = document.createElement('p');
        empty.style.margin = '0';
        empty.style.color = '#59524C';
        empty.textContent = 'No books, chapters, or articles matched your search. Try another keyword.';
        resultsEl.appendChild(empty);
        return;
      }

      items.forEach(function (item) {
        var embedded = item._embedded && item._embedded.self && item._embedded.self[0] ? item._embedded.self[0] : null;
        var rawTitle = embedded && embedded.title && embedded.title.rendered ? embedded.title.rendered : item.title;
        var rawExcerpt = embedded && embedded.excerpt && embedded.excerpt.rendered ? embedded.excerpt.rendered : '';

        var titleText = decodeHtmlText(rawTitle) || 'Untitled';
        var excerptText = decodeHtmlText(rawExcerpt);

        var card = document.createElement('a');
        card.className = 'reads-book-card';
        if (item.subtype === 'book' && item.id) {
          card.setAttribute('data-book-id', String(item.id));
        }
        card.href = item.url || '#';

        var body = document.createElement('div');
        body.className = 'reads-update__body reads-book-card__body';

        var content = document.createElement('div');
        content.style.flex = '1';
        content.style.minWidth = '0';

        var badge = document.createElement('span');
        badge.className = 'reads-search-badge';
        badge.textContent = formatSubtype(item.subtype || item.type);
        content.appendChild(badge);

        var titleSpan = document.createElement('span');
        titleSpan.className = 'reads-update__book-title reads-book-card__title';
        titleSpan.style.display = 'block';
        appendHighlightedText(titleSpan, titleText, query);
        content.appendChild(titleSpan);

        if (excerptText) {
          var excerptP = document.createElement('p');
          excerptP.style.margin = '0.25rem 0 0';
          excerptP.style.color = '#59524C';
          excerptP.style.fontSize = '0.875rem';
          appendHighlightedText(excerptP, excerptText, query);
          content.appendChild(excerptP);
        }

        body.appendChild(content);
        card.appendChild(body);
        resultsEl.appendChild(card);
      });
      sortAndFlagBookLists(resultsEl);
    }

    function runSearch(rawQuery) {
      var query = rawQuery.trim();
      updateUrlQuery(query);

      if (clearBtn) {
        clearBtn.hidden = query.length === 0;
      }

      if (activeController) {
        activeController.abort();
        activeController = null;
      }

      if (!query) {
        resultsEl.innerHTML = '';
        resultsPanel.hidden = true;
        statusEl.textContent = '';
        statusEl.hidden = true;
        return;
      }

      statusEl.textContent = 'Searching\u2026';
      statusEl.hidden = false;

      var url = new URL(restUrl, window.location.origin);
      url.searchParams.set('search', query);
      url.searchParams.set('per_page', '20');
      url.searchParams.set('_embed', '1');

      activeController = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var fetchOptions = activeController ? { signal: activeController.signal } : {};

      fetch(url.toString(), fetchOptions)
        .then(function (res) {
          if (!res.ok) {
            throw new Error('Search request failed (' + res.status + ')');
          }
          var totalHeader = res.headers.get('X-WP-Total');
          var totalCount = totalHeader !== null ? parseInt(totalHeader, 10) : null;
          return res.json().then(function (data) {
            return { items: Array.isArray(data) ? data : [], totalCount: Number.isNaN(totalCount) ? null : totalCount };
          });
        })
        .then(function (payload) {
          activeController = null;
          renderResults(payload.items, query, payload.totalCount);
        })
        .catch(function (err) {
          if (err && err.name === 'AbortError') {
            return;
          }
          activeController = null;
          statusEl.textContent = 'Could not complete search right now. Please try again.';
          statusEl.hidden = false;
        });
    }

    input.addEventListener('input', function () {
      var value = input.value;
      if (clearBtn) {
        clearBtn.hidden = value.trim().length === 0;
      }
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        runSearch(value);
      }, 220);
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        clearTimeout(debounceTimer);
        runSearch(input.value);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        clearTimeout(debounceTimer);
        input.value = '';
        runSearch('');
        input.focus();
      });
    }

    var params = new URLSearchParams(window.location.search);
    var urlQuery = params.get('q');
    if (urlQuery && !input.value) {
      input.value = urlQuery;
    }
    if (input.value.trim()) {
      runSearch(input.value);
    }
  }

  function initAccountModal() {
    var pageContainer = document.querySelector('[data-mts-signin-page]');
    var dialog = document.querySelector('[data-mts-signin-dialog]');
    var authRoot = pageContainer || dialog;
    if (!authRoot) {
      return;
    }
    var isDialog = Boolean(dialog && authRoot === dialog);

    var accountBtn = document.querySelector('[data-mts-account-btn]');
    var accountLabel = accountBtn ? accountBtn.querySelector('[data-mts-account-label]') : null;
    var titleEl = authRoot.querySelector('[data-mts-dialog-title]');
    var copyEl = authRoot.querySelector('[data-mts-dialog-copy]');
    var closeBtn = authRoot.querySelector('[data-mts-signin-close]');
    var signedOutView = authRoot.querySelector('[data-mts-signed-out-view]');
    var signedInView = authRoot.querySelector('[data-mts-signed-in-view]');
    var userEmailEl = authRoot.querySelector('[data-mts-user-email]');
    var emailForm = authRoot.querySelector('[data-mts-email-form]');
    var passwordInput = emailForm ? emailForm.querySelector('input[name="password"]') : null;
    var passwordToggle = emailForm ? emailForm.querySelector('[data-mts-password-toggle]') : null;
    var emailSubmit = authRoot.querySelector('[data-mts-email-submit]');
    var errorEl = authRoot.querySelector('[data-mts-signin-error]');
    var googleBtn = authRoot.querySelector('[data-mts-google-btn]');
    var githubBtn = authRoot.querySelector('[data-mts-github-btn]');
    var modePrompt = authRoot.querySelector('[data-mts-mode-prompt]');
    var modeToggle = authRoot.querySelector('[data-mts-mode-toggle]');
    var portalBtn = authRoot.querySelector('[data-mts-portal-btn]');
    var signoutBtn = authRoot.querySelector('[data-mts-signout-btn]');

    var authMode = 'signin';
    var postAuthRedirect = null;

    var EYE_OPEN_SVG =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    var EYE_OFF_SVG =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

    function resetPasswordVisibility() {
      if (!passwordInput) return;
      passwordInput.type = 'password';
      if (passwordToggle) {
        passwordToggle.setAttribute('aria-pressed', 'false');
        passwordToggle.setAttribute('aria-label', 'Show password');
        passwordToggle.innerHTML = EYE_OPEN_SVG;
      }
    }

    if (passwordToggle && passwordInput) {
      passwordToggle.addEventListener('click', function () {
        var isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        passwordToggle.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        passwordToggle.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        passwordToggle.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
      });
    }

    function setAuthMode(nextMode) {
      authMode = nextMode === 'signup' ? 'signup' : 'signin';
      resetPasswordVisibility();
      if (titleEl && (!window.mtsAccount || !window.mtsAccount.getState().user)) {
        titleEl.textContent = authMode === 'signup' ? 'Create account' : 'Sign in';
      }
      if (copyEl) {
        copyEl.textContent =
          authMode === 'signup'
            ? 'One account for all Modern sites.'
            : 'Sign in with your Modern account to read purchased books or submit a manuscript.';
      }
      if (emailSubmit) {
        emailSubmit.textContent = authMode === 'signup' ? 'Create account' : 'Sign in';
      }
      if (passwordInput) {
        passwordInput.setAttribute('autocomplete', authMode === 'signup' ? 'new-password' : 'current-password');
      }
      if (modePrompt) {
        modePrompt.textContent = authMode === 'signup' ? 'Already have an account?' : 'New to Modern Publishing?';
      }
      if (modeToggle) {
        modeToggle.textContent = authMode === 'signup' ? 'Sign in' : 'Create an account';
      }
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = '';
      }
    }

    function openDialog(opts) {
      opts = opts || {};
      postAuthRedirect = opts.redirect || null;
      setAuthMode(opts.mode || 'signin');
      if (!isDialog) return;
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', 'open');
      }
    }

    function closeDialog() {
      postAuthRedirect = null;
      if (!isDialog) return;
      if (typeof dialog.close === 'function') {
        if (dialog.open) dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    function resolveSafeRedirect(candidate) {
      if (!candidate || typeof candidate !== 'string') return null;
      var trimmed = candidate.trim();
      if (!trimmed || /[\u0000-\u001F\u007F\\]/.test(trimmed)) return null;
      if (trimmed.indexOf('//') === 0) return null;
      try {
        var parsed = new URL(trimmed, window.location.origin);
        if (
          parsed.origin !== window.location.origin ||
          parsed.protocol !== window.location.protocol ||
          /^\/sign-in(?:\/|$)/.test(parsed.pathname)
        ) {
          return null;
        }
        return parsed.pathname + parsed.search + parsed.hash;
      } catch (e) {}
      return null;
    }

    if (!isDialog) {
      var initialParams = new URLSearchParams(window.location.search);
      if (initialParams.get('mode') === 'signup') {
        setAuthMode('signup');
      }
    }

    function finishAuth() {
      var target = postAuthRedirect;
      if (!target && !isDialog) {
        var params = new URLSearchParams(window.location.search);
        target = resolveSafeRedirect(params.get('redirect')) || '/';
      }
      closeDialog();
      if (target) {
        window.location.href = target;
      }
    }

    if (modeToggle) {
      modeToggle.addEventListener('click', function () {
        setAuthMode(authMode === 'signup' ? 'signin' : 'signup');
      });
    }

    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var accountTrigger = e.target.closest('[data-mts-account-btn]');
      if (accountTrigger) {
        e.preventDefault();
        openDialog({ mode: 'signin' });
        return;
      }
      var signinTrigger = e.target.closest('[data-mts-signin-open]');
      if (signinTrigger) {
        e.preventDefault();
        openDialog({ mode: 'signin' });
        return;
      }
      var signupTrigger = e.target.closest('[data-mts-signup-open]');
      if (signupTrigger) {
        e.preventDefault();
        openDialog({ mode: 'signup' });
      }
    });

    document.addEventListener('flash:navigate', function (e) {
      var url = e && e.detail && e.detail.url;
      if (!url) return;
      try {
        var parsed = new URL(url, window.location.origin);
        if (parsed.origin === window.location.origin && /^\/sign-in\/?$/.test(parsed.pathname)) {
          e.preventDefault();
          var flashBtn = document.getElementById('reads-header-flash-btn');
          if (flashBtn && flashBtn.getAttribute('aria-expanded') === 'true') {
            flashBtn.click();
          }
          openDialog({ mode: 'signin' });
        }
      } catch (err) {
        // Ignore invalid URL.
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDialog);
    }

    if (isDialog) {
      dialog.addEventListener('click', function (e) {
        if (e.target === dialog) {
          closeDialog();
        }
      });
    }

    if (emailForm) {
      emailForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!window.mtsAccount) {
          return;
        }
        var emailVal = emailForm.email ? emailForm.email.value.trim() : '';
        var passVal = emailForm.password ? emailForm.password.value : '';
        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }
        var isSignup = authMode === 'signup';
        if (emailSubmit) {
          emailSubmit.disabled = true;
          emailSubmit.textContent = isSignup ? 'Creating account\u2026' : 'Signing in\u2026';
        }
        var action = isSignup && window.mtsAccount.signUpWithEmail
          ? window.mtsAccount.signUpWithEmail(emailVal, passVal)
          : window.mtsAccount.signInWithEmail(emailVal, passVal);
        action
          .then(function () {
            finishAuth();
          })
          .catch(function (err) {
            if (errorEl) {
              errorEl.textContent = err && err.message ? err.message : (isSignup ? 'Unable to create account.' : 'Unable to sign in.');
              errorEl.hidden = false;
            }
          })
          .finally(function () {
            if (emailSubmit) {
              emailSubmit.disabled = false;
              emailSubmit.textContent = authMode === 'signup' ? 'Create account' : 'Sign in';
            }
          });
      });
    }

    function bindProviderButton(btn, invokeFn, fallbackMsg) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        if (!window.mtsAccount || btn.disabled) return;
        var fn = invokeFn();
        if (typeof fn !== 'function') return;
        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }
        if (googleBtn) googleBtn.disabled = true;
        if (githubBtn) githubBtn.disabled = true;
        if (emailSubmit) emailSubmit.disabled = true;
        fn()
          .then(function () {
            finishAuth();
          })
          .catch(function (err) {
            if (errorEl) {
              errorEl.textContent = err && err.message ? err.message : fallbackMsg;
              errorEl.hidden = false;
            }
          })
          .finally(function () {
            if (googleBtn) googleBtn.disabled = false;
            if (githubBtn) githubBtn.disabled = false;
            if (emailSubmit) emailSubmit.disabled = false;
          });
      });
    }

    bindProviderButton(
      googleBtn,
      function () {
        return window.mtsAccount && window.mtsAccount.signIn;
      },
      'Google sign-in failed.'
    );
    bindProviderButton(
      githubBtn,
      function () {
        return window.mtsAccount && window.mtsAccount.signInWithGithub;
      },
      'GitHub sign-in failed.'
    );

    if (portalBtn) {
      portalBtn.addEventListener('click', function () {
        if (window.mtsAccount && window.mtsAccount.openBillingPortal) {
          window.mtsAccount.openBillingPortal(window.location.href);
        }
      });
    }

    function confirmSignOut(onConfirm) {
      var existing = document.getElementById('mwp-signout-confirm-backdrop');
      if (existing) existing.remove();

      var backdrop = document.createElement('div');
      backdrop.id = 'mwp-signout-confirm-backdrop';
      backdrop.className = 'mwp-confirm-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'mwp-signout-confirm-title');
      backdrop.innerHTML =
        '<div class="mwp-confirm-dialog">' +
        '<h2 id="mwp-signout-confirm-title">Sign out?</h2>' +
        '<p>Are you sure you want to sign out of your Modern account?</p>' +
        '<div class="mwp-confirm-dialog__actions">' +
        '<button type="button" id="mwp-signout-cancel" class="mwp-confirm-cancel">Cancel</button>' +
        '<button type="button" id="mwp-signout-confirm" class="reads-btn reads-btn--primary">Sign out</button>' +
        '</div>' +
        '</div>';

      document.body.appendChild(backdrop);

      function cleanup() {
        document.removeEventListener('keydown', onKeyDown);
        backdrop.remove();
      }

      function onKeyDown(e) {
        if (e.key === 'Escape') {
          cleanup();
        }
      }

      document.addEventListener('keydown', onKeyDown);
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) cleanup();
      });

      var cancelBtn = document.getElementById('mwp-signout-cancel');
      var confirmBtn = document.getElementById('mwp-signout-confirm');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', cleanup);
        cancelBtn.focus();
      }
      if (confirmBtn) {
        confirmBtn.addEventListener('click', function () {
          cleanup();
          if (typeof onConfirm === 'function') {
            onConfirm();
          }
        });
      }
    }

    window.mwpReadsConfirmSignOut = confirmSignOut;

    function performSignOut(onBeforeRedirect) {
      var signOutReq =
        window.mtsAccount && typeof window.mtsAccount.signOut === 'function'
          ? Promise.resolve(window.mtsAccount.signOut()).catch(function () {
              return null;
            })
          : Promise.resolve(null);

      return Promise.all([signOutReq, resetReadingTelemetry()]).finally(function () {
        if (typeof onBeforeRedirect === 'function') {
          onBeforeRedirect();
        }
        window.location.href = '/';
      });
    }

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        confirmSignOut(function () {
          performSignOut(closeDialog);
        });
      });
    }

    window.mwpReadsBindAuthForm = function (container, onSuccess) {
      if (!container) return;
      var cTitle = container.querySelector('[data-mts-dialog-title]');
      var cCopy = container.querySelector('[data-mts-dialog-copy]');
      var cForm = container.querySelector('[data-mts-email-form]');
      var cPass = cForm ? cForm.querySelector('input[name="password"]') : null;
      var cToggle = cForm ? cForm.querySelector('[data-mts-password-toggle]') : null;
      var cSubmit = container.querySelector('[data-mts-email-submit]');
      var cError = container.querySelector('[data-mts-signin-error]');
      var cGoogle = container.querySelector('[data-mts-google-btn]');
      var cGithub = container.querySelector('[data-mts-github-btn]');
      var cPrompt = container.querySelector('[data-mts-mode-prompt]');
      var cModeBtn = container.querySelector('[data-mts-mode-toggle]');
      var mode = 'signin';

      function syncMode(next) {
        mode = next === 'signup' ? 'signup' : 'signin';
        if (cPass) {
          cPass.type = 'password';
          cPass.setAttribute('autocomplete', mode === 'signup' ? 'new-password' : 'current-password');
        }
        if (cToggle) {
          cToggle.setAttribute('aria-pressed', 'false');
          cToggle.setAttribute('aria-label', 'Show password');
          cToggle.innerHTML = EYE_OPEN_SVG;
        }
        if (cTitle) cTitle.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
        if (cCopy) {
          cCopy.textContent =
            mode === 'signup'
              ? 'One account for all Modern sites.'
              : 'Sign in with your Modern account to submit a manuscript.';
        }
        if (cSubmit) cSubmit.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
        if (cPrompt) cPrompt.textContent = mode === 'signup' ? 'Already have an account?' : 'New to Modern Publishing?';
        if (cModeBtn) cModeBtn.textContent = mode === 'signup' ? 'Sign in' : 'Create an account';
        if (cError) {
          cError.hidden = true;
          cError.textContent = '';
        }
      }

      if (cToggle && cPass) {
        cToggle.addEventListener('click', function () {
          var hidden = cPass.type === 'password';
          cPass.type = hidden ? 'text' : 'password';
          cToggle.setAttribute('aria-pressed', hidden ? 'true' : 'false');
          cToggle.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
          cToggle.innerHTML = hidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
        });
      }

      if (cModeBtn) {
        cModeBtn.addEventListener('click', function () {
          syncMode(mode === 'signup' ? 'signin' : 'signup');
        });
      }

      if (cForm) {
        cForm.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!window.mtsAccount) return;
          var emailVal = cForm.email ? cForm.email.value.trim() : '';
          var passVal = cForm.password ? cForm.password.value : '';
          if (cError) {
            cError.hidden = true;
            cError.textContent = '';
          }
          var isSignup = mode === 'signup';
          if (cSubmit) {
            cSubmit.disabled = true;
            cSubmit.textContent = isSignup ? 'Creating account\u2026' : 'Signing in\u2026';
          }
          var action = isSignup && window.mtsAccount.signUpWithEmail
            ? window.mtsAccount.signUpWithEmail(emailVal, passVal)
            : window.mtsAccount.signInWithEmail(emailVal, passVal);
          action
            .then(function () { if (typeof onSuccess === 'function') onSuccess(); })
            .catch(function (err) {
              if (cError) {
                cError.textContent = err && err.message ? err.message : (isSignup ? 'Unable to create account.' : 'Unable to sign in.');
                cError.hidden = false;
              }
            })
            .finally(function () {
              if (cSubmit) {
                cSubmit.disabled = false;
                cSubmit.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
              }
            });
        });
      }

      function bindSocial(btn, getFn, fallback) {
        if (!btn) return;
        btn.addEventListener('click', function () {
          if (!window.mtsAccount || btn.disabled) return;
          var fn = getFn();
          if (typeof fn !== 'function') return;
          if (cError) {
            cError.hidden = true;
            cError.textContent = '';
          }
          if (cGoogle) cGoogle.disabled = true;
          if (cGithub) cGithub.disabled = true;
          if (cSubmit) cSubmit.disabled = true;
          fn()
            .then(function () { if (typeof onSuccess === 'function') onSuccess(); })
            .catch(function (err) {
              if (cError) {
                cError.textContent = err && err.message ? err.message : fallback;
                cError.hidden = false;
              }
            })
            .finally(function () {
              if (cGoogle) cGoogle.disabled = false;
              if (cGithub) cGithub.disabled = false;
              if (cSubmit) cSubmit.disabled = false;
            });
        });
      }

      bindSocial(cGoogle, function () { return window.mtsAccount && window.mtsAccount.signIn; }, 'Google sign-in failed.');
      bindSocial(cGithub, function () { return window.mtsAccount && window.mtsAccount.signInWithGithub; }, 'GitHub sign-in failed.');
    };

    var addBookWrap = document.querySelector('[data-add-book]');
    var addBookToggle = addBookWrap ? addBookWrap.querySelector('[data-add-book-toggle]') : null;
    var addBookAvatar = addBookToggle ? addBookToggle.querySelector('[data-add-book-avatar]') : null;
    var addBookIcon = addBookToggle ? addBookToggle.querySelector('[data-add-book-icon]') : null;
    var addBookLabel = addBookToggle ? addBookToggle.querySelector('[data-add-book-label]') : null;
    var addBookCaret = addBookToggle ? addBookToggle.querySelector('[data-add-book-caret]') : null;
    var addBookMenu = addBookWrap ? addBookWrap.querySelector('[data-add-book-menu]') : null;
    var addBookUser = addBookWrap ? addBookWrap.querySelector('[data-add-book-user]') : null;
    var addBookUserDivider = addBookWrap ? addBookWrap.querySelector('[data-add-book-user-divider]') : null;
    var addBookSignin = addBookWrap ? addBookWrap.querySelector('[data-add-book-signin]') : null;
    var addBookSignup = addBookWrap ? addBookWrap.querySelector('[data-add-book-signup]') : null;
    var addBookSignout = addBookWrap ? addBookWrap.querySelector('[data-add-book-signout]') : null;
    var addBookResetTelemetry = addBookWrap ? addBookWrap.querySelector('[data-add-book-reset-telemetry]') : null;
    var currentUser = (window.mtsAccount && window.mtsAccount.getState && window.mtsAccount.getState().user) || null;

    function isValidAvatarUrl(raw) {
      if (typeof raw !== 'string') return false;
      var trimmed = raw.trim();
      return /^https?:\/\//i.test(trimmed) || trimmed.charAt(0) === '/';
    }

    function setAvatarMode(hasAvatar) {
      if (!addBookToggle) return;
      if (hasAvatar) {
        addBookToggle.classList.add('reads-add-book-btn--avatar');
        if (addBookAvatar) addBookAvatar.hidden = false;
        if (addBookIcon) addBookIcon.hidden = true;
        if (addBookLabel) addBookLabel.hidden = true;
        if (addBookCaret) addBookCaret.hidden = true;
      } else {
        addBookToggle.classList.remove('reads-add-book-btn--avatar');
        if (addBookAvatar) {
          addBookAvatar.hidden = true;
          addBookAvatar.removeAttribute('src');
        }
        if (addBookIcon) addBookIcon.hidden = false;
        if (addBookLabel) addBookLabel.hidden = false;
        if (addBookCaret) addBookCaret.hidden = false;
      }
    }

    if (addBookAvatar) {
      addBookAvatar.addEventListener('load', function () {
        if (currentUser && addBookAvatar.getAttribute('src')) {
          setAvatarMode(true);
        }
      });
      addBookAvatar.addEventListener('error', function () {
        setAvatarMode(false);
      });
    }

    function getVisibleMenuItems() {
      if (!addBookMenu) return [];
      var all = addBookMenu.querySelectorAll('[role="menuitem"]');
      var visible = [];
      for (var i = 0; i < all.length; i += 1) {
        if (!all[i].hidden) visible.push(all[i]);
      }
      return visible;
    }

    function closeAddBookMenu() {
      if (!addBookMenu || !addBookToggle) return;
      addBookMenu.hidden = true;
      addBookToggle.setAttribute('aria-expanded', 'false');
    }

    if (addBookToggle && addBookMenu) {
      addBookToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var nextOpen = addBookMenu.hidden;
        addBookMenu.hidden = !nextOpen;
        addBookToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });

      addBookToggle.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          addBookMenu.hidden = false;
          addBookToggle.setAttribute('aria-expanded', 'true');
          var items = getVisibleMenuItems();
          if (items.length > 0) {
            items[e.key === 'ArrowUp' ? items.length - 1 : 0].focus();
          }
        }
      });

      addBookMenu.addEventListener('keydown', function (e) {
        var items = getVisibleMenuItems();
        if (!items.length) return;
        var idx = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          items[(idx + 1) % items.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          items[(idx - 1 + items.length) % items.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          items[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          items[items.length - 1].focus();
        }
      });

      addBookMenu.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a[role="menuitem"]')) {
          closeAddBookMenu();
        }
      });

      document.addEventListener('click', function (e) {
        if (!addBookMenu.hidden && addBookWrap && !addBookWrap.contains(e.target)) {
          closeAddBookMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !addBookMenu.hidden) {
          closeAddBookMenu();
          addBookToggle.focus();
        }
      });
    }

    if (addBookSignin) {
      addBookSignin.addEventListener('click', function () {
        closeAddBookMenu();
        openDialog({ mode: 'signin', redirect: '/upload/' });
      });
    }

    if (addBookSignup) {
      addBookSignup.addEventListener('click', function () {
        closeAddBookMenu();
        openDialog({ mode: 'signup', redirect: '/upload/' });
      });
    }

    if (addBookSignout) {
      addBookSignout.addEventListener('click', function () {
        closeAddBookMenu();
        confirmSignOut(function () {
          performSignOut();
        });
      });
    }

    function collectReadingTelemetry() {
      var snapshot = {};
      try {
        Object.keys(window.localStorage).forEach(function (key) {
          if (key && key.indexOf('mwp_reads_') === 0) {
            snapshot[key] = window.localStorage.getItem(key);
          }
        });
      } catch (e) {
        // Ignore storage access errors.
      }
      return snapshot;
    }

    function downloadTelemetryBackup(snapshot) {
      try {
        var payload = {
          exportedAt: new Date().toISOString(),
          origin: window.location.origin,
          localStorage: snapshot,
        };
        var json = JSON.stringify(payload, null, 2);
        var blob = new Blob([json], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'mwp-reads-telemetry-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 1000);
      } catch (e) {
        // Ignore download errors.
      }
    }

    function clearReadingTelemetry() {
      try {
        Object.keys(window.localStorage).forEach(function (key) {
          if (key && key.indexOf('mwp_reads_') === 0) {
            window.localStorage.removeItem(key);
          }
        });
      } catch (e) {
        // Ignore storage access errors.
      }
      try {
        if (window.indexedDB && typeof window.indexedDB.deleteDatabase === 'function') {
          window.indexedDB.deleteDatabase('mwp_reads_book_cache_v1');
        }
      } catch (e) {
        // Ignore IndexedDB errors.
      }
    }

    function resetReadingTelemetry() {
      var snapshot = collectReadingTelemetry();
      // Export JSON backup disabled for now.
      // downloadTelemetryBackup(snapshot);

      var resetReq = window.fetch
        ? window
            .fetch('/wp-json/mwp-reads/v1/telemetry/reset', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'same-origin',
              body: JSON.stringify({ client: snapshot }),
            })
            .catch(function () {
              return null;
            })
        : Promise.resolve(null);

      return resetReq.finally(function () {
        clearReadingTelemetry();
        window.dispatchEvent(new CustomEvent('mwp:telemetry-reset'));
      });
    }

    function confirmResetTelemetry() {
      var existing = document.getElementById('mwp-telemetry-confirm-backdrop');
      if (existing) existing.remove();

      var backdrop = document.createElement('div');
      backdrop.id = 'mwp-telemetry-confirm-backdrop';
      backdrop.className = 'mwp-confirm-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'mwp-telemetry-confirm-title');
      backdrop.innerHTML =
        '<div class="mwp-confirm-dialog">' +
        '<h2 id="mwp-telemetry-confirm-title" class="mwp-confirm-title--warning">Reset?</h2>' +
        '<p>Your reading data (progress, bookmarks, started books, and viewed chapters) will be reset to factory settings.</p>' +
        '<div class="mwp-confirm-dialog__actions">' +
        '<button type="button" id="mwp-telemetry-cancel" class="mwp-confirm-cancel">Cancel</button>' +
        '<button type="button" id="mwp-telemetry-confirm" class="mwp-confirm-danger">Reset</button>' +
        '</div>' +
        '</div>';

      document.body.appendChild(backdrop);

      function cleanup() {
        document.removeEventListener('keydown', onKeyDown);
        backdrop.remove();
      }

      function onKeyDown(e) {
        if (e.key === 'Escape') {
          cleanup();
        }
      }

      document.addEventListener('keydown', onKeyDown);
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) cleanup();
      });

      var cancelBtn = document.getElementById('mwp-telemetry-cancel');
      var confirmBtn = document.getElementById('mwp-telemetry-confirm');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', cleanup);
        cancelBtn.focus();
      }
      if (confirmBtn) {
        confirmBtn.addEventListener('click', function () {
          confirmBtn.disabled = true;
          confirmBtn.textContent = 'Resetting…';
          resetReadingTelemetry().finally(function () {
            cleanup();
            window.location.reload();
          });
        });
      }
    }

    if (addBookResetTelemetry) {
      addBookResetTelemetry.addEventListener('click', function () {
        closeAddBookMenu();
        confirmResetTelemetry();
      });
    }

    function syncAccountUi(state) {
      var loading = Boolean(state && state.loading);
      var user = state && state.user ? state.user : null;
      currentUser = user;
      if (addBookWrap) {
        addBookWrap.hidden = loading;
      }
      if (accountBtn) {
        accountBtn.hidden = loading;
      }
      if (accountLabel) {
        accountLabel.textContent = user ? (user.email || 'Account') : 'Sign in';
      }
      if (accountBtn) {
        accountBtn.setAttribute('aria-label', user ? 'Account: ' + (user.email || '') : 'Sign in');
      }
      if (titleEl) {
        titleEl.textContent = user ? 'Account' : (authMode === 'signup' ? 'Create account' : 'Sign in');
      }
      if (signedOutView) signedOutView.hidden = Boolean(user);
      if (signedInView) signedInView.hidden = !user;
      if (userEmailEl) userEmailEl.textContent = user && user.email ? user.email : '';
      var displayName = user && user.displayName ? user.displayName.trim() : '';
      var email = user && user.email ? user.email.trim() : '';
      var avatarUrl = user && isValidAvatarUrl(user.photoURL) ? user.photoURL.trim() : '';

      if (addBookLabel) {
        addBookLabel.textContent = user ? (displayName || email || 'Account') : 'Account';
      }
      if (addBookCaret) {
        addBookCaret.hidden = !user;
      }
      if (addBookToggle) {
        addBookToggle.setAttribute('aria-haspopup', 'menu');
        addBookToggle.setAttribute('aria-label', user ? (displayName || email || 'Account') : 'Account');
      }
      if (user && avatarUrl && addBookAvatar) {
        if (addBookAvatar.getAttribute('src') !== avatarUrl) {
          setAvatarMode(false);
          addBookAvatar.setAttribute('src', avatarUrl);
          if (addBookAvatar.complete && addBookAvatar.naturalWidth > 0) {
            setAvatarMode(true);
          }
        } else if (addBookAvatar.complete && addBookAvatar.naturalWidth > 0) {
          setAvatarMode(true);
        }
      } else {
        setAvatarMode(false);
      }
      if (!user) {
        closeAddBookMenu();
      }
      if (addBookUser) {
        addBookUser.innerHTML = '';
        if (user && (displayName || email)) {
          if (displayName) {
            var nameEl = document.createElement('div');
            nameEl.className = 'reads-add-book-menu__name';
            nameEl.textContent = displayName;
            addBookUser.appendChild(nameEl);
          }
          if (email && email !== displayName) {
            var emailEl = document.createElement('div');
            emailEl.className = 'reads-add-book-menu__email';
            emailEl.textContent = email;
            addBookUser.appendChild(emailEl);
          }
          addBookUser.hidden = false;
          if (addBookUserDivider) addBookUserDivider.hidden = false;
        } else {
          addBookUser.hidden = true;
          if (addBookUserDivider) addBookUserDivider.hidden = true;
        }
      }
      if (addBookSignin) addBookSignin.hidden = Boolean(user);
      if (addBookSignup) addBookSignup.hidden = Boolean(user);
      if (addBookSignout) addBookSignout.hidden = !user;

      var hideBanners = loading || Boolean(user);
      var heroFlashSection = document.getElementById('reads-hero-flash-section');
      if (heroFlashSection) {
        var heroAuthPayload = loading
          ? 'checking'
          : user
            ? {
                uid: user.uid || '',
                email: user.email || '',
                displayName: user.displayName || '',
                photoURL: user.photoURL || '',
              }
            : null;
        var serializedAuth = JSON.stringify(heroAuthPayload);
        heroFlashSection.setAttribute('data-auth-user', serializedAuth);
        var heroPlayer = heroFlashSection.querySelector('flash-player');
        if (heroPlayer) {
          heroPlayer.setAttribute('data-auth-user', serializedAuth);
        }
      }
      document.querySelectorAll('.reads-flash-banner').forEach(function (el) {
        el.hidden = hideBanners;
      });
      document.querySelectorAll('.reads-flash-skyscraper__player').forEach(function (player) {
        var aside = player.closest('.reads-col-right');
        if (aside && aside.getAttribute('data-reads-always-show') === '1') {
          aside.hidden = false;
          return;
        }
        if (aside) {
          aside.hidden = hideBanners;
        } else {
          player.hidden = hideBanners;
        }
      });
    }

    if (window.mtsAccount && window.mtsAccount.onChange) {
      window.mtsAccount.onChange(syncAccountUi);
    }

    window.addEventListener('mwp:avatar-updated', function (ev) {
      var nextUrl = ev && ev.detail && isValidAvatarUrl(ev.detail.photoURL) ? ev.detail.photoURL.trim() : '';
      if (nextUrl && addBookAvatar && currentUser) {
        setAvatarMode(false);
        addBookAvatar.setAttribute('src', nextUrl);
        if (addBookAvatar.complete && addBookAvatar.naturalWidth > 0) {
          setAvatarMode(true);
        }
      }
    });

    var inlinePanels = document.querySelectorAll('[data-mwp-inline-signin-panel]');
    if (inlinePanels.length) {
      inlinePanels.forEach(function (panel) {
        if (typeof window.mwpReadsBindAuthForm === 'function') {
          window.mwpReadsBindAuthForm(panel);
        }
        var signoutInline = panel.querySelector('[data-mts-inline-signout]');
        if (signoutInline) {
          signoutInline.addEventListener('click', function () {
            confirmSignOut(function () {
              performSignOut();
            });
          });
        }
      });

      function syncInlinePanels(state) {
        var loading = Boolean(state && state.loading);
        var user = state && state.user ? state.user : null;
        inlinePanels.forEach(function (panel) {
          var outEl = panel.querySelector('[data-mts-inline-signed-out]');
          var inEl = panel.querySelector('[data-mts-inline-signed-in]');
          var emailEl = panel.querySelector('[data-mts-inline-email]');
          if (loading) {
            panel.hidden = true;
            if (outEl) outEl.hidden = true;
            if (inEl) inEl.hidden = true;
            return;
          }
          panel.hidden = false;
          if (outEl) outEl.hidden = Boolean(user);
          if (inEl) inEl.hidden = !user;
          if (emailEl) emailEl.textContent = user && user.email ? user.email : '';
        });
      }

      if (window.mtsAccount && window.mtsAccount.onChange) {
        window.mtsAccount.onChange(syncInlinePanels);
      }
      if (window.mtsAccount && window.mtsAccount.getState) {
        syncInlinePanels(window.mtsAccount.getState());
      }
    }
  }

  var STARTED_STORAGE_KEY = 'mwp_reads_started_books';
  var VIEWED_CHAPTERS_STORAGE_KEY = 'mwp_reads_viewed_chapters';

  function normalizePathKey(rawUrl) {
    if (!rawUrl) {
      return '';
    }
    try {
      var parsed = new URL(rawUrl, window.location.origin);
      return parsed.pathname.replace(/\/+$/, '') || '/';
    } catch (e) {
      return String(rawUrl).replace(/\/+$/, '');
    }
  }

  function loadViewedChapters() {
    try {
      var raw = window.localStorage.getItem(VIEWED_CHAPTERS_STORAGE_KEY);
      if (!raw) {
        return {};
      }
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function markChapterViewed(rawUrl) {
    var pathKey = normalizePathKey(rawUrl);
    if (!pathKey) {
      return;
    }
    var map = loadViewedChapters();
    map[pathKey] = Date.now();
    try {
      window.localStorage.setItem(VIEWED_CHAPTERS_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignore storage errors.
    }
  }

  function flagViewedChapters(root) {
    var scope = root || document;
    var viewedMap = loadViewedChapters();
    var lists = Array.prototype.slice.call(scope.querySelectorAll('.reads-chapter-list'));
    lists.forEach(function (list) {
      var items = Array.prototype.slice.call(list.querySelectorAll('li'));
      items.forEach(function (li) {
        var link = li.querySelector('.reads-chapter-link[href]');
        if (!link) {
          return;
        }
        var pathKey = normalizePathKey(link.getAttribute('href'));
        var isViewed = Boolean(pathKey && viewedMap[pathKey]);
        var isActive = li.classList.contains('is-active');
        li.classList.toggle('is-viewed', isViewed);
        link.classList.toggle('is-viewed', isViewed);

        var existingBadge = li.querySelector('.reads-chapter-viewed');
        if (isViewed && !isActive && !existingBadge) {
          var badge = document.createElement('span');
          badge.className = 'reads-chapter-viewed';
          badge.textContent = 'Viewed';
          li.appendChild(badge);
        } else if ((!isViewed || isActive) && existingBadge) {
          existingBadge.remove();
        }
      });
    });
  }

  function loadStartedBooks() {
    try {
      var raw = window.localStorage.getItem(STARTED_STORAGE_KEY);
      if (!raw) {
        return {};
      }
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function markBookStarted(bookId) {
    if (!bookId) {
      return;
    }
    var id = String(bookId).trim();
    if (!id) {
      return;
    }
    var map = loadStartedBooks();
    map[id] = Date.now();
    try {
      window.localStorage.setItem(STARTED_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignore storage errors.
    }
  }

  function markBookUnread(bookId) {
    if (!bookId) {
      return;
    }
    var id = String(bookId).trim();
    if (!id) {
      return;
    }
    var map = loadStartedBooks();
    if (Object.prototype.hasOwnProperty.call(map, id)) {
      delete map[id];
      try {
        window.localStorage.setItem(STARTED_STORAGE_KEY, JSON.stringify(map));
      } catch (_e) {}
    }
    try {
      window.localStorage.removeItem('mwp_reads_kindle_progress_' + id);
      window.localStorage.removeItem('mwp_reads_kindle_chapter_' + id);
      window.localStorage.removeItem('mwp_reads_kindle_bookmarks_' + id);
      window.localStorage.removeItem('mwp_reads_completed_' + id);
    } catch (_e) {}
    sortAndFlagBookLists(document);
    try {
      window.dispatchEvent(new CustomEvent('mwp:book-unread', { detail: { bookId: id } }));
    } catch (_e) {}
  }

  var activeChipPopover = null;
  var activeChipTrigger = null;

  function closeChipPopover() {
    if (activeChipPopover && activeChipPopover.parentNode) {
      activeChipPopover.parentNode.removeChild(activeChipPopover);
    }
    if (activeChipTrigger) {
      activeChipTrigger.setAttribute('aria-expanded', 'false');
    }
    activeChipPopover = null;
    activeChipTrigger = null;
  }

  function openChipPopover(triggerEl, bookId) {
    if (!triggerEl || !bookId || !document.body) {
      return;
    }
    if (activeChipTrigger === triggerEl && activeChipPopover) {
      closeChipPopover();
      return;
    }
    closeChipPopover();

    var menu = document.createElement('div');
    menu.className = 'reads-chip-popover';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Book reading status actions');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reads-chip-popover__item';
    btn.setAttribute('role', 'menuitem');
    btn.textContent = 'Mark as unread';
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      closeChipPopover();
      markBookUnread(bookId);
    });
    menu.appendChild(btn);
    document.body.appendChild(menu);

    var rect = triggerEl.getBoundingClientRect();
    var menuRect = menu.getBoundingClientRect();
    var left = Math.max(8, Math.min(rect.left, window.innerWidth - menuRect.width - 8));
    var top = rect.bottom + 6;
    if (top + menuRect.height > window.innerHeight - 8) {
      top = Math.max(8, rect.top - menuRect.height - 6);
    }
    menu.style.left = Math.round(left) + 'px';
    menu.style.top = Math.round(top) + 'px';

    triggerEl.setAttribute('aria-expanded', 'true');
    activeChipPopover = menu;
    activeChipTrigger = triggerEl;
    btn.focus();
  }

  document.addEventListener('click', function (ev) {
    var target = ev.target && ev.target.closest ? ev.target.closest('[data-book-chip-btn]') : null;
    if (target) {
      ev.preventDefault();
      ev.stopPropagation();
      openChipPopover(target, target.getAttribute('data-book-id') || '');
      return;
    }
    if (activeChipPopover && !activeChipPopover.contains(ev.target)) {
      closeChipPopover();
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && activeChipPopover) {
      var prevTrigger = activeChipTrigger;
      closeChipPopover();
      if (prevTrigger && typeof prevTrigger.focus === 'function') {
        prevTrigger.focus();
      }
    }
  });

  window.addEventListener('scroll', closeChipPopover, { passive: true });

  function sortItemsByStarted(items, startedMap) {
    items.forEach(function (el, idx) {
      if (!el.hasAttribute('data-orig-index')) {
        el.setAttribute('data-orig-index', String(idx));
      }
    });
    return items.slice().sort(function (a, b) {
      var idA = a.getAttribute('data-book-id') || '';
      var idB = b.getAttribute('data-book-id') || '';
      var tsA = idA && startedMap[idA] ? Number(startedMap[idA]) : 0;
      var tsB = idB && startedMap[idB] ? Number(startedMap[idB]) : 0;
      if (tsA !== tsB) {
        return tsB - tsA;
      }
      var origA = parseInt(a.getAttribute('data-orig-index') || '0', 10);
      var origB = parseInt(b.getAttribute('data-orig-index') || '0', 10);
      return origA - origB;
    });
  }

  function launchConfettiCelebration() {
    if (typeof document === 'undefined' || !document.body) {
      return;
    }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99999';
    document.body.appendChild(canvas);

    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      return;
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = window.innerWidth || 800;
    var height = window.innerHeight || 600;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.scale(dpr, dpr);

    var colours = ['#15803D', '#22C55E', '#3858E9', '#F59E0B', '#EC4899', '#14B8A6'];
    var particles = [];
    var count = 110;
    for (var i = 0; i < count; i++) {
      var angle = (Math.random() * Math.PI) - (Math.PI / 2);
      var speed = 6 + Math.random() * 9;
      particles.push({
        x: width * (0.2 + Math.random() * 0.6),
        y: height * (0.15 + Math.random() * 0.25),
        vx: Math.sin(angle) * speed + (Math.random() - 0.5) * 4,
        vy: -Math.cos(angle) * speed * 0.7 - Math.random() * 4,
        size: 6 + Math.random() * 6,
        color: colours[i % colours.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        alpha: 1
      });
    }

    var startTime = Date.now();
    var duration = 2800;
    function frame() {
      var elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, width, height);
      var alive = false;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.vy += 0.28;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        if (elapsed > duration * 0.65) {
          p.alpha = Math.max(0, 1 - (elapsed - duration * 0.65) / (duration * 0.35));
        }
        if (p.alpha > 0.02 && p.y < height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive && elapsed < duration) {
        window.requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }
    window.requestAnimationFrame(frame);
  }

  function handleBookCompletion(bookId, percent) {
    if (!bookId || Number(percent) < 100) {
      return;
    }
    var completedKey = 'mwp_reads_completed_' + String(bookId).trim();
    try {
      if (window.localStorage.getItem(completedKey) === '1') {
        return;
      }
      window.localStorage.setItem(completedKey, '1');
    } catch (_e) {}
    launchConfettiCelebration();
  }

  function getBookProgressPercent(bookId) {
    if (!bookId) {
      return null;
    }
    try {
      var raw = window.localStorage.getItem('mwp_reads_kindle_progress_' + String(bookId).trim());
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.percent === 'number' && parsed.percent > 0) {
        return Math.max(1, Math.min(100, Math.round(parsed.percent)));
      }
    } catch (_e) {}
    return null;
  }

  function getBookChipLabel(bookId) {
    var pct = getBookProgressPercent(bookId);
    return pct !== null ? (pct + '% read') : 'Started';
  }

  function isSpecialCourseBook(el) {
    if (!el) {
      return false;
    }
    var slug = String(el.getAttribute('data-book-slug') || '').trim().toLowerCase();
    if (slug === 'modern-flash' || slug === 'modern-wordpress') {
      return true;
    }
    var href = el.getAttribute('href') || '';
    if (!href && el.querySelector) {
      var link = el.querySelector('a[href]');
      href = link ? (link.getAttribute('href') || '') : '';
    }
    return /\/book\/(modern-flash|modern-wordpress)(?:\/|$)/i.test(href);
  }

  function syncCoverProgressIndicator(coverEl, pct) {
    if (!coverEl) {
      return;
    }
    var existing = coverEl.querySelector('.reads-cover-progress');
    if (pct === null || typeof pct !== 'number' || pct <= 0) {
      if (existing) {
        existing.remove();
      }
      return;
    }
    var clamped = Math.max(1, Math.min(100, Math.round(pct)));
    var isComplete = clamped === 100;
    if (!existing) {
      existing = document.createElement('div');
      existing.innerHTML =
        '<div class="reads-cover-progress__track" aria-hidden="true">' +
        '<div class="reads-cover-progress__fill"></div>' +
        '</div>' +
        '<span class="reads-cover-progress__label"></span>';
      coverEl.appendChild(existing);
    }
    existing.className = 'reads-cover-progress' + (isComplete ? ' reads-cover-progress--complete' : '');
    existing.setAttribute('aria-label', clamped + '% read');
    var labelEl = existing.querySelector('.reads-cover-progress__label');
    if (labelEl && labelEl.textContent !== clamped + '%') {
      labelEl.textContent = clamped + '%';
    }
    var fillEl = existing.querySelector('.reads-cover-progress__fill');
    if (fillEl) {
      fillEl.style.width = clamped + '%';
    }
  }

  function sortAndFlagBookLists(root) {
    var scope = root || document;
    var startedMap = loadStartedBooks();

    var strips = Array.prototype.slice.call(scope.querySelectorAll('.reads-shelf-strip'));
    strips.forEach(function (strip) {
      var shelfItems = Array.prototype.slice.call(strip.querySelectorAll(':scope > .reads-shelf-item[data-book-id]'));
      if (!shelfItems.length) {
        return;
      }
      var sorted = sortItemsByStarted(shelfItems, startedMap);
      sorted.forEach(function (item) {
        var bookId = item.getAttribute('data-book-id') || '';
        var isStarted = Boolean(bookId && startedMap[bookId]);
        var pct = isStarted ? getBookProgressPercent(bookId) : null;
        var isComplete = isStarted && pct === 100;
        var chipLabel = isStarted ? getBookChipLabel(bookId) : '';
        item.classList.toggle('is-started', isStarted);

        var coverWrap = item.querySelector('.reads-shelf-item__cover-wrap');
        if (coverWrap) {
          var existingPill = coverWrap.querySelector('.reads-shelf-item__started');
          if (existingPill) {
            existingPill.remove();
          }
          syncCoverProgressIndicator(coverWrap, isSpecialCourseBook(item) ? null : pct);
        }
        strip.appendChild(item);
      });
    });

    var cardContainers = [];
    Array.prototype.slice.call(scope.querySelectorAll('.reads-book-card[data-book-id]')).forEach(function (card) {
      if (card.parentElement && cardContainers.indexOf(card.parentElement) === -1) {
        cardContainers.push(card.parentElement);
      }
    });

    cardContainers.forEach(function (container) {
      var cards = Array.prototype.slice.call(container.querySelectorAll(':scope > .reads-book-card'));
      if (!cards.length) {
        return;
      }
      var sortedCards = sortItemsByStarted(cards, startedMap);
      sortedCards.forEach(function (card) {
        var bookId = card.getAttribute('data-book-id') || '';
        var isStarted = Boolean(bookId && startedMap[bookId]);
        var pct = isStarted ? getBookProgressPercent(bookId) : null;
        var isComplete = isStarted && pct === 100;
        var chipLabel = isStarted ? getBookChipLabel(bookId) : '';
        card.classList.toggle('is-started', isStarted);

        var cardCoverWrap = card.querySelector('.reads-book-card__cover-wrap');
        if (!cardCoverWrap) {
          var cardCoverImg = card.querySelector('img.reads-update__cover');
          if (cardCoverImg && cardCoverImg.parentNode) {
            cardCoverWrap = document.createElement('span');
            cardCoverWrap.className = 'reads-book-card__cover-wrap';
            cardCoverImg.parentNode.insertBefore(cardCoverWrap, cardCoverImg);
            cardCoverWrap.appendChild(cardCoverImg);
          }
        }
        if (cardCoverWrap) {
          syncCoverProgressIndicator(cardCoverWrap, isSpecialCourseBook(card) ? null : pct);
        }

        var titleEl = card.querySelector('.reads-book-card__title');
        if (titleEl) {
          var existingBadge = titleEl.querySelector('.reads-book-card__started');
          if (isStarted && !existingBadge) {
            var badge = document.createElement('button');
            badge.type = 'button';
            badge.className = 'reads-book-card__started' + (isComplete ? ' reads-book-card__started--complete' : '');
            badge.setAttribute('data-book-chip-btn', '1');
            badge.setAttribute('data-book-id', bookId);
            badge.setAttribute('aria-haspopup', 'menu');
            badge.setAttribute('aria-expanded', 'false');
            badge.textContent = chipLabel;
            titleEl.appendChild(badge);
          } else if (isStarted && existingBadge) {
            if (existingBadge.textContent !== chipLabel) {
              existingBadge.textContent = chipLabel;
            }
            existingBadge.classList.toggle('reads-book-card__started--complete', isComplete);
          } else if (!isStarted && existingBadge) {
            existingBadge.remove();
          }
        }
        container.appendChild(card);
      });
    });

    var dialog = document.getElementById('reads-cover-dialog');
    var pageBookId = dialog ? dialog.getAttribute('data-book-id') : '';
    if (pageBookId) {
      var isSpecialPage = isSpecialCourseBook(dialog) || /\/book\/(modern-flash|modern-wordpress)(?:\/|$)/i.test(window.location.pathname);
      var pagePct = !isSpecialPage && startedMap[pageBookId] ? getBookProgressPercent(pageBookId) : null;
      Array.prototype.slice.call(scope.querySelectorAll('.reads-chapter-cover')).forEach(function (coverEl) {
        syncCoverProgressIndicator(coverEl, pagePct);
      });
    }

    Array.prototype.slice.call(scope.querySelectorAll('[data-reads-stop-reading][data-book-id]')).forEach(function (btn) {
      var bid = String(btn.getAttribute('data-book-id') || '').trim();
      var isReading = Boolean(bid && (startedMap[bid] || getBookProgressPercent(bid) !== null));
      btn.hidden = !isReading;
    });
  }

  document.addEventListener('click', function (e) {
    var stopBtn = e.target && e.target.closest ? e.target.closest('[data-reads-stop-reading]') : null;
    if (!stopBtn) {
      return;
    }
    e.preventDefault();
    var bid = String(stopBtn.getAttribute('data-book-id') || '').trim();
    if (bid) {
      markBookUnread(bid);
    }
    var homeUrl = stopBtn.getAttribute('data-home-url') || '/';
    window.location.href = homeUrl;
  });

  window.addEventListener('mwp:reading-progress', function () {
    sortAndFlagBookLists(document);
  });

  function initChapterScrollProgress() {
    if (!document.body || !document.body.classList.contains('single-chapter')) {
      return;
    }
    var dialog = document.getElementById('reads-cover-dialog');
    var bookId = dialog ? dialog.getAttribute('data-book-id') : '';
    if (!bookId) {
      return;
    }
    markBookStarted(bookId);

    var chapterLinks = Array.prototype.slice.call(document.querySelectorAll('.reads-chapter-nav .reads-chapter-link'));
    var totalChapters = Math.max(1, chapterLinks.length);
    var activeIndex = 0;
    chapterLinks.forEach(function (link, idx) {
      if (link.classList.contains('is-active') || link.getAttribute('aria-current') === 'page') {
        activeIndex = idx;
      }
    });

    var sentMaxPct = 0;
    var timer = null;
    function recordScrollProgress() {
      var docEl = document.documentElement;
      var scrollTop = window.scrollY || docEl.scrollTop || 0;
      var scrollRange = Math.max(1, (docEl.scrollHeight || 1) - (window.innerHeight || 0));
      var chapterFrac = Math.max(0.05, Math.min(1, (scrollTop + (window.innerHeight || 0) * 0.35) / Math.max(1, docEl.scrollHeight || 1)));
      if (scrollRange <= 10) {
        chapterFrac = 1;
      }
      var pct = Math.max(1, Math.min(100, Math.round(((activeIndex + chapterFrac) / totalChapters) * 100)));
      var storageKey = 'mwp_reads_kindle_progress_' + bookId;
      try {
        var raw = window.localStorage.getItem(storageKey);
        var prev = raw ? JSON.parse(raw) : {};
        var prevPct = prev && typeof prev.percent === 'number' ? prev.percent : 0;
        var visited = (prev && prev.visitedPages && typeof prev.visitedPages === 'object') ? prev.visitedPages : {};
        visited['ch:' + activeIndex] = 1;
        var pagesRead = Object.keys(visited).length;
        var finalPct = Math.max(pct, prevPct);
        if (pct >= prevPct || !prevPct) {
          window.localStorage.setItem(storageKey, JSON.stringify({
            sectionIndex: activeIndex,
            pageIndex: 0,
            pageCount: 1,
            sectionCount: totalChapters,
            percent: finalPct,
            pagesRead: pagesRead,
            visitedPages: visited,
            showingCover: false,
            updatedAt: Date.now()
          }));
          sortAndFlagBookLists(document);
        }
        if (finalPct >= 100) {
          handleBookCompletion(bookId, finalPct);
        }
        if (pct > sentMaxPct) {
          sentMaxPct = pct;
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            navigator.sendBeacon(
              '/wp-json/mwp-reads/v1/reading-progress',
              new Blob([JSON.stringify({
                bookId: Number(bookId),
                sectionIndex: activeIndex,
                pageIndex: 0,
                pageCount: 1,
                sectionCount: totalChapters,
                percent: finalPct,
                pagesRead: pagesRead
              })], { type: 'application/json' })
            );
          }
        }
      } catch (_e) {}
    }

    window.addEventListener('scroll', function () {
      if (timer) return;
      timer = window.setTimeout(function () {
        timer = null;
        recordScrollProgress();
      }, 600);
    }, { passive: true });
    recordScrollProgress();
  }

  function initStartedBooks() {
    if (document.body && document.body.classList.contains('single-book')) {
      var dialog = document.getElementById('reads-cover-dialog');
      var singleBookId = dialog ? dialog.getAttribute('data-book-id') : '';
      if (singleBookId) {
        markBookStarted(singleBookId);
      }
    }

    if (document.body && document.body.classList.contains('single-chapter')) {
      markChapterViewed(window.location.href);
      var chapterDialog = document.getElementById('reads-cover-dialog');
      var parentBookId = chapterDialog ? chapterDialog.getAttribute('data-book-id') : '';
      if (parentBookId) {
        markBookStarted(parentBookId);
      }
    }

    initChapterScrollProgress();

    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== 'function') {
        return;
      }
      var chapterLink = target.closest('.reads-chapter-link[href]');
      if (chapterLink) {
        markChapterViewed(chapterLink.getAttribute('href'));
        return;
      }
      var bookEl = target.closest('.reads-shelf-item[data-book-id], .reads-book-card[data-book-id]');
      if (bookEl) {
        markBookStarted(bookEl.getAttribute('data-book-id'));
        return;
      }
      if (target.closest('[data-reads-open-reader]')) {
        var dialog = document.getElementById('reads-cover-dialog');
        if (dialog) {
          markBookStarted(dialog.getAttribute('data-book-id'));
        }
      }
    });

    sortAndFlagBookLists(document);
    flagViewedChapters(document);
  }

  var initialized = false;

  function initLibraryPagination() {
    var strip = document.querySelector('.reads-shelf-strip[data-responsive-library="1"]');
    if (!strip) {
      return;
    }
    var panel = strip.closest('.reads-panel');
    var nav = panel ? panel.querySelector('.reads-pagination') : null;
    if (!nav) {
      return;
    }
    var pagesEl = nav.querySelector('.reads-pagination__pages');
    var sizeSelect = nav.querySelector('#reads-library-per-page');
    sortAndFlagBookLists(strip.parentNode || document);
    var items = Array.prototype.slice.call(strip.querySelectorAll('.reads-shelf-item'));
    if (!items.length) {
      return;
    }

    var storageKey = 'mwp_reads_library_rows';
    var rowsPref = '3';
    try {
      var savedRows = window.localStorage.getItem(storageKey);
      if (savedRows === '2' || savedRows === '3' || savedRows === '4' || savedRows === 'all') {
        rowsPref = savedRows;
      }
    } catch (e) {
      rowsPref = '3';
    }

    var currentPage = parseInt(strip.getAttribute('data-current-page') || '1', 10);
    if (Number.isNaN(currentPage) || currentPage < 1) {
      currentPage = 1;
    }

    function getColumnCount() {
      var cols = window.getComputedStyle(strip).gridTemplateColumns;
      if (!cols || cols === 'none') {
        return 1;
      }
      var parts = cols.trim().split(/\s+/).filter(Boolean);
      return Math.max(1, parts.length);
    }

    function updateUrlPage(page) {
      if (!window.history || typeof window.history.replaceState !== 'function') {
        return;
      }
      try {
        var url = new URL(window.location.href);
        if (page <= 1) {
          url.searchParams.delete('catalogue_page');
        } else {
          url.searchParams.set('catalogue_page', String(page));
        }
        window.history.replaceState(null, '', url.toString());
      } catch (e) {
        // Ignore URL update errors.
      }
    }

    function renderSizeOptions(cols) {
      if (!sizeSelect) {
        return;
      }
      var rowChoices = [2, 3, 4];
      var html = '';
      rowChoices.forEach(function (r) {
        var count = cols * r;
        if (count < items.length) {
          html += '<option value="' + r + '">' + count + ' (' + r + ' rows)</option>';
        }
      });
      html += '<option value="all">All (' + items.length + ')</option>';
      sizeSelect.innerHTML = html;

      var hasPref = Array.prototype.some.call(sizeSelect.options, function (opt) {
        return opt.value === rowsPref;
      });
      if (!hasPref) {
        rowsPref = 'all';
      }
      sizeSelect.value = rowsPref;
    }

    function makePageBtn(label, targetPage, isCurrent, isDisabled) {
      if (isCurrent) {
        var span = document.createElement('span');
        span.className = 'page-numbers current';
        span.setAttribute('aria-current', 'page');
        span.textContent = label;
        return span;
      }
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-numbers';
      btn.textContent = label;
      if (isDisabled) {
        btn.disabled = true;
      } else {
        btn.addEventListener('click', function () {
          currentPage = targetPage;
          updateUrlPage(currentPage);
          render();
          if (panel && panel.getBoundingClientRect().top < 0) {
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
      return btn;
    }

    function renderPages(totalPages) {
      if (!pagesEl) {
        return;
      }
      pagesEl.innerHTML = '';
      if (totalPages <= 1) {
        return;
      }
      if (currentPage > 1) {
        pagesEl.appendChild(makePageBtn('\u2190 Previous', currentPage - 1, false, false));
      }
      for (var p = 1; p <= totalPages; p += 1) {
        if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
          pagesEl.appendChild(makePageBtn(String(p), p, p === currentPage, false));
        } else if (p === currentPage - 2 || p === currentPage + 2) {
          var dots = document.createElement('span');
          dots.className = 'page-numbers dots';
          dots.textContent = '\u2026';
          pagesEl.appendChild(dots);
        }
      }
      if (currentPage < totalPages) {
        pagesEl.appendChild(makePageBtn('Next \u2192', currentPage + 1, false, false));
      }
    }

    var lastCols = 0;
    function render() {
      var cols = getColumnCount();
      if (cols !== lastCols) {
        lastCols = cols;
        renderSizeOptions(cols);
      }
      var perPage = rowsPref === 'all' ? items.length : cols * parseInt(rowsPref, 10);
      if (!perPage || perPage < 1) {
        perPage = items.length;
      }
      var totalPages = Math.max(1, Math.ceil(items.length / perPage));
      if (currentPage > totalPages) {
        currentPage = totalPages;
        updateUrlPage(currentPage);
      }
      var start = (currentPage - 1) * perPage;
      var end = start + perPage;
      items.forEach(function (item, idx) {
        item.hidden = !(idx >= start && idx < end);
      });
      renderPages(totalPages);
      nav.hidden = items.length <= cols * 2;
    }

    if (sizeSelect) {
      sizeSelect.addEventListener('change', function () {
        rowsPref = sizeSelect.value || '3';
        try {
          window.localStorage.setItem(storageKey, rowsPref);
        } catch (e) {
          // Ignore storage errors.
        }
        currentPage = 1;
        updateUrlPage(currentPage);
        render();
      });
    }

    render();

    window.addEventListener('pageshow', function () {
      sortAndFlagBookLists(strip.parentNode || document);
      items = Array.prototype.slice.call(strip.querySelectorAll('.reads-shelf-item'));
      render();
    });

    if (typeof window.ResizeObserver === 'function') {
      var rafId = 0;
      var ro = new window.ResizeObserver(function () {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
        rafId = window.requestAnimationFrame(render);
      });
      ro.observe(strip);
    } else {
      window.addEventListener('resize', render);
    }
  }

  function init() {
    if (initialized) {
      return;
    }
    initialized = true;
    initStartedBooks();
    initLibraryPagination();
    initFeedTabs();
    initLikeButtons();
    initShareButtons();
    initCoverDialog();
    initDownloadMenu();
    initPwaInstallBanner();
    initLiveSearch();
    initAccountModal();
  }

  window.addEventListener('mwp:book-unread', function () {
    sortAndFlagBookLists(document);
  });

  window.addEventListener('mwp:telemetry-reset', function () {
    sortAndFlagBookLists(document);
  });

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      sortAndFlagBookLists(document);
      flagViewedChapters(document);
    }
  });

  if (document.readyState !== 'loading' || document.getElementById('reads-cover-dialog')) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
