(function () {
  'use strict';

  var root = document.getElementById('mwp-submit-manuscript');
  var submissionsRoot = document.getElementById('mwp-submissions-page');
  var accountRoot = document.getElementById('mwp-account-page');
  var activeRoot = root || submissionsRoot || accountRoot;
  if (!activeRoot) return;

  var MAX_BYTES = 50 * 1024 * 1024;
  var ALLOWED_EXTS = ['pdf', 'epub', 'docx', 'md', 'markdown', 'txt'];
  var MIN_PAID_PRICE_GBP = 2.99;
  var ROYALTY_RATE_PCT = 70;
  var PRO_ATTRIBUTION_PCT = 50;
  var STATUS_LABELS = {
    queued: 'Queued for human review',
    in_review: 'In review',
    agreement_sent: 'Agreement sent',
    agreed: 'Agreed',
    published: 'Published',
    declined: 'Declined',
  };

  function formatPublishingSummary(data) {
    var model = data.publishingModel || '';
    if (model === 'free') return 'Free to read';
    if (model === 'paid') {
      var price = typeof data.priceCents === 'number' ? (data.priceCents / 100).toFixed(2) : '2.99';
      var rate = typeof data.royaltyRatePct === 'number' ? data.royaltyRatePct : ROYALTY_RATE_PCT;
      var proNote = data.includeInPro ? ' + Pro Membership' : '';
      return '£' + price + ' (' + rate + '% royalty)' + proNote;
    }
    if (model === 'pro') {
      return 'Pro Membership (50/50 attributed sign-ups)';
    }
    return '';
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function ensureFirebaseSdk() {
    var cfg = window.mtsAccountConfig || {};
    if (!cfg.apiKey) {
      return Promise.reject(new Error('Firebase configuration is missing.'));
    }
    return Promise.all([
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-app-compat.js'),
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-auth-compat.js'),
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore-compat.js'),
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-storage-compat.js'),
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-functions-compat.js'),
    ]).then(function () {
      if (!window.firebase) throw new Error('Firebase SDK failed to load.');
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp({
          apiKey: cfg.apiKey,
          authDomain: cfg.authDomain || 'goldlabel-pr0.firebaseapp.com',
          projectId: cfg.projectId || 'goldlabel-pr0',
          storageBucket: cfg.storageBucket || 'goldlabel-pr0.firebasestorage.app',
        });
      }
      return window.firebase;
    });
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function sanitizeFileName(name) {
    return String(name || 'manuscript')
      .replace(/[^a-zA-Z0-9._-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 180) || 'manuscript';
  }

  function getExtension(name) {
    var parts = String(name || '').toLowerCase().split('.');
    return parts.length > 1 ? parts.pop() : '';
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var CHECK_CIRCLE_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>' +
    '<polyline points="22 4 12 14.01 9 11.01"/>' +
    '</svg>';

  var ALERT_CIRCLE_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"/>' +
    '<line x1="12" y1="8" x2="12" y2="12"/>' +
    '<line x1="12" y1="16" x2="12.01" y2="16"/>' +
    '</svg>';

  var TRASH_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="3 6 5 6 21 6"/>' +
    '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>' +
    '<path d="M10 11v6"/>' +
    '<path d="M14 11v6"/>' +
    '<path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>' +
    '</svg>';

  function redirectToSignIn() {
    var target = window.location.pathname + window.location.search + window.location.hash;
    var signInUrl = '/sign-in/?redirect=' + encodeURIComponent(target || '/upload/');
    activeRoot.innerHTML =
      '<div class="mwp-submit-gate">' +
      '<p class="mwp-submit-muted">Redirecting to sign in\u2026</p>' +
      '<p><a class="reads-btn reads-btn--primary" href="' + escapeHtml(signInUrl) + '">Sign in to continue</a></p>' +
      '</div>';
    window.location.replace(signInUrl);
  }

  function openDeleteConfirm(title, onConfirm) {
    var existing = document.getElementById('mwp-delete-confirm-backdrop');
    if (existing) existing.remove();

    var backdrop = document.createElement('div');
    backdrop.id = 'mwp-delete-confirm-backdrop';
    backdrop.className = 'mwp-confirm-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'mwp-confirm-title');
    backdrop.innerHTML =
      '<div class="mwp-confirm-dialog">' +
      '<h2 id="mwp-confirm-title">Delete &ldquo;' +
      escapeHtml(title || 'Untitled manuscript') +
      '&rdquo;?</h2>' +
      '<p><strong>All data relating to this book will be removed</strong>, including the manuscript file you uploaded and everything tied to it. This cannot be undone.</p>' +
      '<div class="mwp-confirm-dialog__actions">' +
      '<button type="button" id="mwp-confirm-cancel" class="mwp-confirm-cancel">Cancel</button>' +
      '<button type="button" id="mwp-confirm-delete" class="mwp-confirm-danger">' +
      TRASH_SVG +
      '<span>Delete permanently</span></button>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var cancelBtn = document.getElementById('mwp-confirm-cancel');
    var deleteBtn = document.getElementById('mwp-confirm-delete');

    function close() {
      backdrop.remove();
    }

    cancelBtn.addEventListener('click', close);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) close();
    });
    deleteBtn.addEventListener('click', function () {
      cancelBtn.disabled = true;
      deleteBtn.disabled = true;
      deleteBtn.textContent = 'Deleting\u2026';
      onConfirm(close, function () {
        cancelBtn.disabled = false;
        deleteBtn.disabled = false;
        deleteBtn.textContent = 'Delete permanently';
      });
    });
  }

  function renderSubmissionsList(container, docs, onDelete) {
    if (!docs.length) {
      container.innerHTML =
        '<p class="mwp-submit-muted">No manuscripts submitted yet.</p>';
      return;
    }

    var rows = docs
      .map(function (doc) {
        var data = doc.data();
        var status = STATUS_LABELS[data.status] || 'Queued for human review';
        var created =
          data.createdAt && typeof data.createdAt.toDate === 'function'
            ? data.createdAt.toDate().toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })
            : 'Just now';
        var modelSummary = formatPublishingSummary(data);
        var metaParts = [
          escapeHtml(String(data.format || '').toUpperCase()),
          escapeHtml(formatBytes(data.fileSizeBytes)),
          escapeHtml(created),
        ];
        if (modelSummary) {
          metaParts.push(escapeHtml(modelSummary));
        }
        return (
          '<li class="mwp-submission-item">' +
          '<div class="mwp-submission-item__main">' +
          '<strong>' +
          escapeHtml(data.title || 'Untitled manuscript') +
          '</strong>' +
          '<span class="mwp-submission-item__meta">' +
          metaParts.join(' · ') +
          '</span>' +
          '</div>' +
          '<div class="mwp-submission-actions">' +
          '<span class="mwp-submission-status mwp-submission-status--' +
          escapeHtml(data.status || 'queued') +
          '">' +
          escapeHtml(status) +
          '</span>' +
          (typeof onDelete === 'function'
            ? '<button type="button" class="mwp-submission-delete-btn" data-delete-id="' +
              escapeHtml(doc.id) +
              '" data-delete-title="' +
              escapeHtml(data.title || 'Untitled manuscript') +
              '" aria-label="Delete ' +
              escapeHtml(data.title || 'Untitled manuscript') +
              '" title="Delete submission">' +
              TRASH_SVG +
              '</button>'
            : '') +
          '</div>' +
          '</li>'
        );
      })
      .join('');

    container.innerHTML = '<ul class="mwp-submission-list">' + rows + '</ul>';

    if (typeof onDelete === 'function') {
      container.querySelectorAll('[data-delete-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-delete-id');
          var title = btn.getAttribute('data-delete-title') || 'Untitled manuscript';
          if (id) onDelete(id, title);
        });
      });
    }
  }

  function renderSignedIn(firebase, user) {
    var defaultName = user.displayName || '';
    var defaultEmail = user.email || '';

    root.innerHTML =
      '<form id="mwp-submit-form" class="mwp-submit-form" novalidate>' +
      '<div class="mwp-submit-field">' +
      '<label>How would you like to publish?</label>' +
      '<div id="mwp-pub-models" class="mwp-pub-models" role="radiogroup" aria-label="Publishing model">' +
      '<label class="mwp-pub-card is-selected" data-model="free">' +
      '<input type="radio" name="publishingModel" value="free" checked />' +
      '<span class="mwp-pub-card__title">Free book <span class="mwp-pub-card__tag">£0</span></span>' +
      '<p class="mwp-pub-card__desc">Publish for free. Anyone can read it at no cost.</p>' +
      '</label>' +
      '<label class="mwp-pub-card" data-model="paid">' +
      '<input type="radio" name="publishingModel" value="paid" />' +
      '<span class="mwp-pub-card__title">Sell your book <span class="mwp-pub-card__tag">70% royalty</span></span>' +
      '<p class="mwp-pub-card__desc">Set your own price (min £2.99 for Stripe). Earn 70% royalty on every sale.</p>' +
      '</label>' +
      '<label class="mwp-pub-card" data-model="pro">' +
      '<input type="radio" name="publishingModel" value="pro" />' +
      '<span class="mwp-pub-card__title">Pro Membership <span class="mwp-pub-card__tag">50/50 split</span></span>' +
      '<p class="mwp-pub-card__desc">Included in Modern Pro for maximum exposure. Earn 50% on Pro sign-ups attributed to your book.</p>' +
      '</label>' +
      '</div>' +
      '<div id="mwp-pub-paid-panel" class="mwp-pub-subpanel" hidden>' +
      '<div class="mwp-pub-price-row">' +
      '<label for="mwp-sub-price" style="margin:0;">Sale price (GBP, min £2.99)</label>' +
      '<div class="mwp-pub-price-wrap">' +
      '<span class="mwp-pub-price-prefix">£</span>' +
      '<input id="mwp-sub-price" name="priceGbp" type="number" min="2.99" max="10000" step="0.01" value="4.99" />' +
      '</div>' +
      '<span id="mwp-pub-royalty-calc" class="mwp-pub-royalty">At £4.99, you earn <strong>£3.49</strong> per sale (70% royalty).</span>' +
      '</div>' +
      '<label class="mwp-pub-pro-check">' +
      '<input id="mwp-sub-include-pro" name="includeInPro" type="checkbox" />' +
      '<span><strong>Also include in Pro Membership</strong> — Pro members can read your book as part of their membership (no per-copy royalty, maximum exposure). If a reader signs up to Pro specifically for your book, you receive a 50% share of that membership sale.</span>' +
      '</label>' +
      '</div>' +
      '<div id="mwp-pub-pro-panel" class="mwp-pub-subpanel" hidden>' +
      '<p class="mwp-pub-royalty" style="margin:0;">Pro members can read your book at no extra cost. There is no per-copy royalty, but your book gains full Pro catalogue exposure, and when a reader joins Pro specifically to read your book, we split the membership sale <strong>50/50</strong>.</p>' +
      '</div>' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-file">Manuscript file</label>' +
      '<div id="mwp-sub-dropzone" class="mwp-submit-upload">' +
      '<input id="mwp-sub-file" class="mwp-submit-upload__input" name="file" type="file" accept=".pdf,.epub,.docx,.md,.markdown,.txt" required />' +
      '<div class="mwp-submit-upload__icon" aria-hidden="true">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />' +
      '<polyline points="17 8 12 3 7 8" />' +
      '<line x1="12" y1="3" x2="12" y2="15" />' +
      '</svg>' +
      '</div>' +
      '<div class="mwp-submit-upload__text">' +
      '<strong id="mwp-sub-file-name">Choose a manuscript or drag it here</strong>' +
      '<span id="mwp-sub-file-meta">PDF, EPUB, DOCX, Markdown or TXT, up to 50 MB</span>' +
      '</div>' +
      '<span class="mwp-submit-upload__cta">Browse</span>' +
      '</div>' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-title">Book title</label>' +
      '<input id="mwp-sub-title" name="title" type="text" maxlength="250" required placeholder="e.g. The Quiet Machine" />' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-subtitle">Subtitle <span class="mwp-submit-optional">(optional)</span></label>' +
      '<input id="mwp-sub-subtitle" name="subtitle" type="text" maxlength="300" placeholder="Optional subtitle" />' +
      '</div>' +
      '<div class="mwp-submit-row">' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-author">Author / pen name</label>' +
      '<input id="mwp-sub-author" name="authorName" type="text" maxlength="150" required value="' +
      escapeHtml(defaultName) +
      '" />' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-email">Contact email</label>' +
      '<input id="mwp-sub-email" name="authorEmail" type="email" maxlength="254" required value="' +
      escapeHtml(defaultEmail) +
      '" />' +
      '</div>' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-pitch">About your book <span class="mwp-submit-optional">(optional)</span></label>' +
      '<textarea id="mwp-sub-pitch" name="pitch" rows="4" maxlength="5000" placeholder="Tell us what the book is about, who it is for, and anything we should know before reading."></textarea>' +
      '</div>' +
      '<div id="mwp-sub-progress-wrap" class="mwp-submit-progress" hidden>' +
      '<div id="mwp-sub-progress-bar" class="mwp-submit-progress__bar" style="width:0%"></div>' +
      '</div>' +
      '<div id="mwp-sub-feedback" class="mwp-submit-banner" role="status" aria-live="polite" hidden></div>' +
      '<div class="mwp-submit-actions">' +
      '<button type="submit" id="mwp-sub-btn" class="mwp-submit-btn">Upload manuscript</button>' +
      '<a class="mwp-submit-link" href="/submissions/">Submissions</a>' +
      '</div>' +
      '</form>';

    var db = firebase.firestore();
    var storage = firebase.storage();
    var form = document.getElementById('mwp-submit-form');
    var feedback = document.getElementById('mwp-sub-feedback');
    var submitBtn = document.getElementById('mwp-sub-btn');
    var progressWrap = document.getElementById('mwp-sub-progress-wrap');
    var progressBar = document.getElementById('mwp-sub-progress-bar');
    var dropzone = document.getElementById('mwp-sub-dropzone');
    var fileNameEl = document.getElementById('mwp-sub-file-name');
    var fileMetaEl = document.getElementById('mwp-sub-file-meta');
    var modelCards = form.querySelectorAll('.mwp-pub-card');
    var paidPanel = document.getElementById('mwp-pub-paid-panel');
    var proPanel = document.getElementById('mwp-pub-pro-panel');
    var priceInput = document.getElementById('mwp-sub-price');
    var royaltyCalc = document.getElementById('mwp-pub-royalty-calc');
    var includeProInput = document.getElementById('mwp-sub-include-pro');

    function getSelectedModel() {
      var checked = form.querySelector('input[name="publishingModel"]:checked');
      return checked ? checked.value : 'free';
    }

    function updatePublishingUi() {
      var model = getSelectedModel();
      modelCards.forEach(function (card) {
        card.classList.toggle('is-selected', card.dataset.model === model);
      });
      if (paidPanel) paidPanel.hidden = model !== 'paid';
      if (proPanel) proPanel.hidden = model !== 'pro';
    }

    function updateRoyaltyPreview() {
      if (!priceInput || !royaltyCalc) return;
      var val = parseFloat(priceInput.value);
      if (!isFinite(val) || val < MIN_PAID_PRICE_GBP) {
        royaltyCalc.innerHTML = 'Minimum price is <strong>£2.99</strong> for Stripe processing.';
        return;
      }
      var royalty = (val * (ROYALTY_RATE_PCT / 100)).toFixed(2);
      royaltyCalc.innerHTML =
        'At £' + val.toFixed(2) + ', you earn <strong>£' + royalty + '</strong> per sale (' + ROYALTY_RATE_PCT + '% royalty).';
    }

    form.querySelectorAll('input[name="publishingModel"]').forEach(function (radio) {
      radio.addEventListener('change', updatePublishingUi);
    });
    if (priceInput) {
      priceInput.addEventListener('input', updateRoyaltyPreview);
    }
    updatePublishingUi();
    updateRoyaltyPreview();

    function updateSelectedFile(chosen) {
      if (!chosen) {
        if (dropzone) dropzone.classList.remove('is-selected');
        if (fileNameEl) fileNameEl.textContent = 'Choose a manuscript or drag it here';
        if (fileMetaEl) fileMetaEl.textContent = 'PDF, EPUB, DOCX, Markdown or TXT, up to 50 MB';
        return;
      }
      if (dropzone) dropzone.classList.add('is-selected');
      if (fileNameEl) fileNameEl.textContent = chosen.name;
      if (fileMetaEl) {
        fileMetaEl.textContent =
          getExtension(chosen.name).toUpperCase() + ' · ' + formatBytes(chosen.size);
      }
      if (!form.title.value.trim() || form.title.dataset.autofilled === '1') {
        form.title.value = chosen.name.replace(/\.[^.]+$/, '');
        form.title.dataset.autofilled = '1';
      }
    }

    form.title.addEventListener('input', function () {
      delete form.title.dataset.autofilled;
    });

    form.file.addEventListener('change', function () {
      var chosen = form.file.files && form.file.files[0];
      updateSelectedFile(chosen);
    });

    if (dropzone) {
      ['dragenter', 'dragover'].forEach(function (evtName) {
        dropzone.addEventListener(evtName, function (e) {
          e.preventDefault();
          dropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach(function (evtName) {
        dropzone.addEventListener(evtName, function (e) {
          e.preventDefault();
          dropzone.classList.remove('is-dragover');
        });
      });
      dropzone.addEventListener('drop', function (e) {
        var dropped = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!dropped) return;
        try {
          var dt = new DataTransfer();
          dt.items.add(dropped);
          form.file.files = dt.files;
        } catch (_err) {
          // Fallback ignored on browsers without DataTransfer constructor
        }
        updateSelectedFile(dropped);
      });
    }

    function clearFeedback() {
      feedback.hidden = true;
      feedback.className = 'mwp-submit-banner';
      feedback.innerHTML = '';
    }

    function showErrorFeedback(message) {
      feedback.hidden = false;
      feedback.className = 'mwp-submit-banner mwp-submit-banner--error';
      feedback.innerHTML =
        '<div class="mwp-submit-banner__icon">' +
        ALERT_CIRCLE_SVG +
        '</div>' +
        '<div class="mwp-submit-banner__body">' +
        '<strong>Could not submit manuscript</strong>' +
        '<p>' +
        escapeHtml(message) +
        '</p>' +
        '</div>';
    }

    function showInfoFeedback(message) {
      feedback.hidden = false;
      feedback.className = 'mwp-submit-banner mwp-submit-banner--info';
      feedback.innerHTML =
        '<div class="mwp-submit-banner__body">' +
        '<strong>Uploading manuscript</strong>' +
        '<p id="mwp-sub-progress-text">' +
        escapeHtml(message) +
        '</p>' +
        '</div>';
    }

    function showSuccessFeedback(details) {
      feedback.hidden = false;
      feedback.className = 'mwp-submit-banner mwp-submit-banner--success';
      feedback.innerHTML =
        '<div class="mwp-submit-banner__icon">' +
        CHECK_CIRCLE_SVG +
        '</div>' +
        '<div class="mwp-submit-banner__body">' +
        '<strong>Manuscript received: ' +
        escapeHtml(details.title) +
        '</strong>' +
        '<p>Your file (' +
        escapeHtml(details.fileName) +
        ', ' +
        escapeHtml(formatBytes(details.fileSizeBytes)) +
        ') is now in our review queue. A real person will cast an eye over it and email <strong>' +
        escapeHtml(details.authorEmail) +
        '</strong> directly. Because a human reads every submission, it isn\'t instant.</p>' +
        '</div>';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFeedback();

      var title = form.title.value.trim();
      var subtitle = form.subtitle.value.trim();
      var authorName = form.authorName.value.trim();
      var authorEmail = form.authorEmail.value.trim();
      var pitch = form.pitch.value.trim();
      var file = form.file.files && form.file.files[0];
      var publishingModel = getSelectedModel();
      var priceCents = 0;
      var includeInPro = publishingModel === 'pro';
      var royaltyRatePct = 0;
      var proAttributionSharePct = publishingModel === 'pro' ? PRO_ATTRIBUTION_PCT : 0;

      if (publishingModel === 'paid') {
        var parsedPrice = parseFloat(priceInput ? priceInput.value : '0');
        if (!isFinite(parsedPrice) || parsedPrice < MIN_PAID_PRICE_GBP) {
          showErrorFeedback('Paid books require a minimum price of £2.99 for Stripe processing.');
          return;
        }
        priceCents = Math.round(parsedPrice * 100);
        royaltyRatePct = ROYALTY_RATE_PCT;
        includeInPro = Boolean(includeProInput && includeProInput.checked);
        proAttributionSharePct = includeInPro ? PRO_ATTRIBUTION_PCT : 0;
      }

      if (!title || !authorName || !authorEmail || !file) {
        showErrorFeedback('Please complete all required fields and choose a manuscript file.');
        return;
      }

      var ext = getExtension(file.name);
      if (ALLOWED_EXTS.indexOf(ext) === -1) {
        showErrorFeedback('Unsupported file type. Please upload PDF, EPUB, DOCX, Markdown, or TXT.');
        return;
      }

      if (file.size <= 0 || file.size > MAX_BYTES) {
        showErrorFeedback('File size must be between 1 byte and 50 MB.');
        return;
      }

      submitBtn.disabled = true;
      progressWrap.hidden = false;
      progressBar.style.width = '0%';
      showInfoFeedback('Uploading ' + file.name + ' (0%)...');

      var docRef = db.collection('manuscript_submissions').doc();
      var safeName = sanitizeFileName(file.name);
      var storagePath = 'submissions/' + user.uid + '/' + docRef.id + '/' + safeName;
      var uploadTask = storage.ref(storagePath).put(file);

      uploadTask.on(
        'state_changed',
        function (snapshot) {
          if (snapshot.totalBytes > 0) {
            var pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
            progressBar.style.width = pct + '%';
            var progressText = document.getElementById('mwp-sub-progress-text');
            if (progressText) {
              progressText.textContent =
                pct < 100
                  ? 'Uploading ' + file.name + ' (' + pct + '%)...'
                  : 'Finalising submission...';
            }
          }
        },
        function (err) {
          submitBtn.disabled = false;
          progressWrap.hidden = true;
          showErrorFeedback(err && err.message ? err.message : 'Upload failed. Please try again.');
        },
        function () {
          var payload = {
            uid: user.uid,
            authorName: authorName,
            authorEmail: authorEmail,
            title: title,
            format: ext,
            fileName: safeName,
            storagePath: storagePath,
            fileSizeBytes: file.size,
            publishingModel: publishingModel,
            priceCents: priceCents,
            currency: 'gbp',
            includeInPro: includeInPro,
            royaltyRatePct: royaltyRatePct,
            proAttributionSharePct: proAttributionSharePct,
            status: 'queued',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          };
          if (subtitle) {
            payload.subtitle = subtitle;
          }
          if (pitch) {
            payload.pitch = pitch;
          }

          docRef
            .set(payload)
            .then(function () {
              window.location.assign('/submissions/?submitted=1');
            })
            .catch(function (err) {
              submitBtn.disabled = false;
              progressWrap.hidden = true;
              showErrorFeedback(
                err && err.message ? err.message : 'Could not save submission. Please try again.',
              );
            });
        },
      );
    });
  }

  function renderSubmissionsPage(firebase, user) {
    var params = new URLSearchParams(window.location.search);
    var justSubmitted = params.get('submitted') === '1';
    var bannerHtml = justSubmitted
      ? '<div class="mwp-submit-banner mwp-submit-banner--success" role="status">' +
        '<div class="mwp-submit-banner__icon">' + CHECK_CIRCLE_SVG + '</div>' +
        '<div class="mwp-submit-banner__body">' +
        '<strong>Manuscript received</strong>' +
        '<p>Your file is now in our review queue. A real person will cast an eye over it and email you directly. Because a human reads every submission, it isn\'t instant.</p>' +
        '</div>' +
        '</div>'
      : '';

    submissionsRoot.innerHTML =
      bannerHtml +
      '<div id="mwp-sub-delete-feedback" class="mwp-submit-banner" role="status" aria-live="polite" hidden></div>' +
      '<div id="mwp-sub-list"><p class="mwp-submit-muted">Loading your submissions\u2026</p></div>';

    var listEl = document.getElementById('mwp-sub-list');
    var deleteFeedback = document.getElementById('mwp-sub-delete-feedback');
    var db = firebase.firestore();
    var deleteCallable = firebase.functions().httpsCallable('deleteManuscriptSubmission');

    function handleDeleteSubmission(submissionId, title) {
      openDeleteConfirm(title, function (closeModal, resetButtons) {
        deleteCallable({ submissionId: submissionId })
          .then(function () {
            closeModal();
            if (deleteFeedback) {
              deleteFeedback.hidden = false;
              deleteFeedback.className = 'mwp-submit-banner mwp-submit-banner--success';
              deleteFeedback.innerHTML =
                '<div class="mwp-submit-banner__icon">' +
                CHECK_CIRCLE_SVG +
                '</div>' +
                '<div class="mwp-submit-banner__body">' +
                '<strong>Submission deleted</strong>' +
                '<p>All data relating to &ldquo;' +
                escapeHtml(title) +
                '&rdquo; has been removed.</p>' +
                '</div>';
            }
          })
          .catch(function (err) {
            closeModal();
            resetButtons();
            if (deleteFeedback) {
              deleteFeedback.hidden = false;
              deleteFeedback.className = 'mwp-submit-banner mwp-submit-banner--error';
              deleteFeedback.innerHTML =
                '<div class="mwp-submit-banner__icon">' +
                ALERT_CIRCLE_SVG +
                '</div>' +
                '<div class="mwp-submit-banner__body">' +
                '<strong>Could not delete submission</strong>' +
                '<p>' +
                escapeHtml(err && err.message ? err.message : 'Please try again.') +
                '</p>' +
                '</div>';
            }
          });
      });
    }

    db.collection('manuscript_submissions')
      .where('uid', '==', user.uid)
      .onSnapshot(
        function (snap) {
          var docs = snap.docs.slice().sort(function (a, b) {
            var aTs = a.data().createdAt;
            var bTs = b.data().createdAt;
            var aMs = aTs && typeof aTs.toMillis === 'function' ? aTs.toMillis() : Number.MAX_SAFE_INTEGER;
            var bMs = bTs && typeof bTs.toMillis === 'function' ? bTs.toMillis() : Number.MAX_SAFE_INTEGER;
            return bMs - aMs;
          });
          renderSubmissionsList(listEl, docs, handleDeleteSubmission);
        },
        function (err) {
          if (window.console && console.error) {
            console.error('[mwp_reads] Failed to load submissions:', err);
          }
          listEl.innerHTML =
            '<p class="mwp-submit-muted">Unable to load your submissions right now.</p>';
        },
      );
  }

  function formatTimestamp(ts) {
    if (!ts) return 'Not available';
    var date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
    if (isNaN(date.getTime())) return 'Not available';
    return date.toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatEntitlements(entitlements) {
    if (!entitlements) return 'None';
    if (Array.isArray(entitlements)) {
      return entitlements.length ? entitlements.join(', ') : 'None';
    }
    if (typeof entitlements === 'object') {
      var active = Object.keys(entitlements).filter(function (k) {
        return Boolean(entitlements[k]);
      });
      return active.length ? active.join(', ') : 'None';
    }
    return String(entitlements);
  }

  function safeAvatarUrl(candidate) {
    if (!candidate || typeof candidate !== 'string') return '';
    var trimmed = candidate.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function renderAccountPage(firebase, user) {
    var db = firebase.firestore();
    db.collection('mts_users')
      .doc(user.uid)
      .get()
      .then(function (docSnap) {
        var data = docSnap.exists ? docSnap.data() || {} : {};
        var displayName = data.displayName || user.displayName || 'Not set';
        var email = data.email || user.email || 'Not set';
        var avatarUrl = safeAvatarUrl(data.photoURL || data.avatarUrl || user.photoURL);
        var avatarHtml = avatarUrl
          ? '<div class="mwp-account-profile">' +
            '<img class="mwp-account-avatar" src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(displayName) + '" referrerpolicy="no-referrer" />' +
            '<div class="mwp-account-profile__meta">' +
            '<strong>' + escapeHtml(displayName) + '</strong>' +
            '<span>' + escapeHtml(email) + '</span>' +
            '</div>' +
            '</div>'
          : '';
        var rows = [
          ['Name', displayName],
          ['Email', email],
          ['Role', data.admin ? 'Administrator' : (data.role || 'Member')],
          ['Entitlements', formatEntitlements(data.entitlements)],
          ['Created', formatTimestamp(data.createdAt || (user.metadata && user.metadata.creationTime))],
          ['Last updated', formatTimestamp(data.updatedAt)],
        ];

        var rowsHtml = rows
          .map(function (row) {
            return (
              '<div class="mwp-account-details__row">' +
              '<dt>' + escapeHtml(row[0]) + '</dt>' +
              '<dd>' + escapeHtml(row[1]) + '</dd>' +
              '</div>'
            );
          })
          .join('');

        accountRoot.innerHTML =
          avatarHtml +
          '<details class="mwp-account-accordion">' +
          '<summary class="mwp-account-accordion__summary">' +
          '<span>Account details</span>' +
          '<svg class="mwp-account-accordion__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
          '</summary>' +
          '<dl class="mwp-account-details">' +
          rowsHtml +
          '</dl>' +
          '</details>' +
          '<div class="mwp-account-actions">' +
          '<button type="button" class="reads-btn reads-btn--ghost" id="mwp-account-signout-btn">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>' +
          '<span>Sign out</span>' +
          '</button>' +
          '</div>';

        var signoutBtn = document.getElementById('mwp-account-signout-btn');
        if (signoutBtn) {
          signoutBtn.addEventListener('click', function () {
            if (window.mtsAccount && window.mtsAccount.signOut) {
              window.mtsAccount.signOut();
            }
          });
        }
      })
      .catch(function (err) {
        if (window.console && console.error) {
          console.error('[mwp_reads] Failed to load account:', err);
        }
        accountRoot.innerHTML =
          '<p class="mwp-submit-muted">Unable to load your account right now.</p>';
      });
  }

  ensureFirebaseSdk()
    .then(function (firebase) {
      firebase.auth().onAuthStateChanged(function (user) {
        if (!user) {
          redirectToSignIn();
          return;
        }
        if (root) {
          renderSignedIn(firebase, user);
        } else if (submissionsRoot) {
          renderSubmissionsPage(firebase, user);
        } else if (accountRoot) {
          renderAccountPage(firebase, user);
        }
      });
    })
    .catch(function (err) {
      activeRoot.innerHTML =
        '<p class="mwp-submit-feedback is-error">' +
        escapeHtml(err && err.message ? err.message : 'Unable to initialise submission portal.') +
        '</p>';
    });
})();
