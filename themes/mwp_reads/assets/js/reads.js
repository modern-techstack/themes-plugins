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
    var COLUMN_GAP = 32;

    var bookId = dialog.getAttribute('data-book-id') || '';
    var coverUrl = dialog.getAttribute('data-cover-url') || '';
    var storageKey = bookId ? 'mwp_reads_kindle_progress_' + bookId : '';
    var chapterKey = bookId ? 'mwp_reads_kindle_chapter_' + bookId : '';
    var bookmarksKey = bookId ? 'mwp_reads_kindle_bookmarks_' + bookId : '';
    var prefsKey = 'mwp_reads_kindle_prefs';
    var prefs = { theme: 'paper', font: 'serif', size: 17, spacing: 'normal' };
    var bookmarks = [];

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

    function saveProgress() {
      if (!storageKey || showingToc || !sections.length) {
        return;
      }
      try {
        window.localStorage.setItem(storageKey, JSON.stringify({
          sectionIndex: sectionIndex,
          pageIndex: pageIndex,
          showingCover: Boolean(showingCover),
          updatedAt: Date.now()
        }));
      } catch (_e) {}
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
        chapterLabel.textContent = showingCover
          ? (dialog.getAttribute('aria-label') || 'Cover')
          : showingToc
            ? 'Contents'
            : (sections[sectionIndex].title || ('Chapter ' + (sectionIndex + 1)));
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
      track.innerHTML = sections[sectionIndex].html || '';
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
          var title = sections[i].title || ('Section ' + (i + 1));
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
      if (pageIndex > 0) {
        pageIndex -= 1;
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        updateFooter();
        saveProgress();
      } else if (!showingToc && sectionIndex > 0) {
        renderSection(sectionIndex - 1, true);
      } else if (!showingToc && !showingCover && sectionIndex === 0 && coverUrl) {
        renderCover();
      } else if (track) {
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      }
    }

    function resolveInitialSection() {
      var targetTitle = (dialog.getAttribute('data-chapter-title') || '').trim().toLowerCase();
      if (!targetTitle && chapterKey) {
        try {
          targetTitle = (window.localStorage.getItem(chapterKey) || '').trim().toLowerCase();
        } catch (_e) {}
      }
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
            if (data && Array.isArray(data.sections) && data.sections.length) {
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
          var activeChapterTitle = (dialog.getAttribute('data-chapter-title') || '').trim();
          if (activeChapterTitle) {
            renderSection(resolveInitialSection(), false);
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

    function openDialog() {
      if (dialog.open) {
        return;
      }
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
        window.requestAnimationFrame(function () {
          layoutPages(false);
        });
      }
    }

    function closeDialog() {
      if (!dialog.open) {
        return;
      }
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
      if (searchToggleBtn) searchToggleBtn.setAttribute('aria-expanded', 'false');
      if (settingsToggleBtn) settingsToggleBtn.setAttribute('aria-expanded', 'false');
    }

    function toggleSearchPanel() {
      if (!searchPanel) return;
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
        var text = stripHtmlToText(sections[i].html);
        var pos = text.toLowerCase().indexOf(lower);
        if (pos !== -1) {
          var start = Math.max(0, pos - 35);
          var end = Math.min(text.length, pos + q.length + 65);
          var snippet = (start > 0 ? '...' : '') + text.slice(start, end) + (end < text.length ? '...' : '');
          var safeSnippet = escapeHtmlStr(snippet).replace(re, '<mark>$1</mark>');
          var frac = text.length > 0 ? pos / text.length : 0;
          hits.push({
            sectionIndex: i,
            title: sections[i].title || ('Section ' + (i + 1)),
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
        if ((searchPanel && !searchPanel.hidden) || (settingsPanel && !settingsPanel.hidden)) {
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
          track.innerHTML = sections[sectionIndex].html || '';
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


    function shouldAutoOpenBookMode() {
      try {
        var params = new URLSearchParams(window.location.search);
        if (params.has('read') || params.has('book_mode')) {
          return true;
        }
        if (window.navigator && window.navigator.standalone === true) {
          return true;
        }
        if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
          return true;
        }
      } catch (_e) {}
      return false;
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest('[data-reads-open-reader]') : null;
      if (trigger) {
        openDialog();
      }
    });

    var openBtns = document.querySelectorAll('[data-reads-open-reader]');

    var coverTriggers = document.querySelectorAll('.reads-chapter-cover');
    if (openBtns.length && coverTriggers.length) {
      coverTriggers.forEach(function (coverEl) {
        coverEl.classList.add('is-clickable');
        coverEl.setAttribute('role', 'button');
        coverEl.setAttribute('tabindex', '0');
        coverEl.setAttribute('aria-label', 'Open reader');
        coverEl.addEventListener('click', openDialog);
        coverEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDialog();
          }
        });
      });
    }

    if (shouldAutoOpenBookMode()) {
      openDialog();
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

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        if (window.mtsAccount && window.mtsAccount.signOut) {
          window.mtsAccount.signOut().then(closeDialog);
        }
      });
    }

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
        if (addBookCaret) addBookCaret.hidden = !currentUser;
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
        if (!currentUser) {
          window.location.href = '/sign-in/?redirect=' + encodeURIComponent(window.location.href);
          return;
        }
        var nextOpen = addBookMenu.hidden;
        addBookMenu.hidden = !nextOpen;
        addBookToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });

      addBookToggle.addEventListener('keydown', function (e) {
        if (!currentUser) return;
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
        if (window.mtsAccount && window.mtsAccount.signOut) {
          window.mtsAccount.signOut();
        }
      });
    }

    function syncAccountUi(state) {
      var user = state && state.user ? state.user : null;
      currentUser = user;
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
        addBookToggle.setAttribute('aria-haspopup', user ? 'menu' : 'false');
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
    }

    if (window.mtsAccount && window.mtsAccount.onChange) {
      window.mtsAccount.onChange(syncAccountUi);
    }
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

  if (document.readyState !== 'loading' || document.getElementById('reads-cover-dialog')) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
