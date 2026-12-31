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

  function renderSignedOutGate() {
    var sidebarProfileRoot = document.getElementById('mwp-account-sidebar-profile');
    if (sidebarProfileRoot) {
      sidebarProfileRoot.innerHTML = '';
    }
    var sidebarRoleRoot = document.getElementById('mwp-account-sidebar-role');
    if (sidebarRoleRoot) {
      sidebarRoleRoot.innerHTML = '';
    }
    if (document.querySelector('[data-mwp-inline-signin-panel]')) {
      var contextMsg = submissionsRoot
        ? 'Sign in with your Modern account using the Author Account panel to view your submissions.'
        : accountRoot
          ? 'Sign in with your Modern account using the Author Account panel to view your account.'
          : 'Sign in with your Modern account using the Author Account panel to upload a book.';
      activeRoot.innerHTML =
        '<div class="mwp-submit-gate">' +
        '<p class="mwp-submit-muted">' + contextMsg + '</p>' +
        '</div>';
      return;
    }

    var dialog = document.querySelector('[data-mts-signin-dialog]');
    var signedOutMarkup = '';
    if (dialog) {
      var view = dialog.querySelector('[data-mts-signed-out-view]');
      if (view) {
        signedOutMarkup = view.innerHTML
          .replace(/id="mts-signin-email"/g, 'id="mts-inline-email"')
          .replace(/for="mts-signin-email"/g, 'for="mts-inline-email"')
          .replace(/id="mts-signin-password"/g, 'id="mts-inline-password"')
          .replace(/for="mts-signin-password"/g, 'for="mts-inline-password"');
      }
    }

    if (!signedOutMarkup) {
      activeRoot.innerHTML =
        '<div class="mwp-submit-gate">' +
        '<p class="mwp-submit-muted">Sign in with your Modern account to continue.</p>' +
        '<p><button type="button" class="reads-btn reads-btn--primary" data-mts-signin-open>Sign in</button></p>' +
        '</div>';
      return;
    }

    activeRoot.innerHTML =
      '<div class="mwp-submit-gate" style="max-width:420px;">' +
      '<h2 class="reads-section-title" style="margin:0 0 0.5rem;" data-mts-dialog-title>Sign in</h2>' +
      signedOutMarkup +
      '</div>';

    var gateEl = activeRoot.querySelector('.mwp-submit-gate');
    if (gateEl && typeof window.mwpReadsBindAuthForm === 'function') {
      window.mwpReadsBindAuthForm(gateEl);
    }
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
          'Submitted ' + escapeHtml(created),
        ];
        if (data.updatedAt && typeof data.updatedAt.toDate === 'function') {
          var updated = data.updatedAt.toDate().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          });
          if (updated !== created) {
            metaParts.push('Updated ' + escapeHtml(updated));
          }
        }
        if (modelSummary) {
          metaParts.push(escapeHtml(modelSummary));
        }

        var subtitleHtml = data.subtitle
          ? '<span class="mwp-submission-item__subtitle">' + escapeHtml(data.subtitle) + '</span>'
          : '';
        var fileHtml = data.fileName
          ? '<span class="mwp-submission-item__file">File: ' + escapeHtml(data.fileName) + '</span>'
          : '';
        var pitchHtml = data.pitch
          ? '<p class="mwp-submission-item__pitch">' + escapeHtml(data.pitch) + '</p>'
          : '';

        var emailLog = Array.isArray(data.emailLog) ? data.emailLog : [];
        var emailsHtml = '';
        if (emailLog.length) {
          var emailItems = emailLog
            .slice()
            .reverse()
            .map(function (entry) {
              var sentLabel = entry && entry.sentAt ? formatTimestamp(entry.sentAt) : '';
              return (
                '<li class="mwp-submission-email">' +
                '<div class="mwp-submission-email__head">' +
                '<strong>' +
                escapeHtml((entry && entry.subject) || 'Message from Modern Publishing') +
                '</strong>' +
                (sentLabel ? '<span class="mwp-submission-email__date">' + escapeHtml(sentLabel) + '</span>' : '') +
                '</div>' +
                (entry && entry.body
                  ? '<p class="mwp-submission-email__body">' + escapeHtml(entry.body) + '</p>'
                  : '') +
                '</li>'
              );
            })
            .join('');
          emailsHtml =
            '<div class="mwp-submission-emails">' +
            '<span class="mwp-submission-emails__label">Messages (' +
            emailLog.length +
            ')</span>' +
            '<ul class="mwp-submission-emails__list">' +
            emailItems +
            '</ul>' +
            '</div>';
        }

        return (
          '<li class="mwp-submission-item">' +
          '<div class="mwp-submission-item__top">' +
          '<div class="mwp-submission-item__main">' +
          '<strong>' +
          escapeHtml(data.title || 'Untitled manuscript') +
          '</strong>' +
          subtitleHtml +
          '<span class="mwp-submission-item__meta">' +
          metaParts.join(' · ') +
          '</span>' +
          fileHtml +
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
          '</div>' +
          pitchHtml +
          emailsHtml +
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
      '<label for="mwp-sub-file">Manuscript</label>' +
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
      '<a class="mwp-submit-link" href="/account/">Account &amp; submissions</a>' +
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
              window.location.assign('/account/?submitted=1');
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

  function mountSubmissionsSection(container, firebase, user, includeHeading) {
    if (!container) return;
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
    var headingHtml = includeHeading
      ? '<h2 class="reads-section-title" style="margin:0 0 0.5rem;font-size:1.05rem;">Submissions</h2>'
      : '';

    container.innerHTML =
      headingHtml +
      bannerHtml +
      '<div id="mwp-sub-delete-feedback" class="mwp-submit-banner" role="status" aria-live="polite" hidden></div>' +
      '<div id="mwp-sub-list"><p class="mwp-submit-muted">Loading your submissions\u2026</p></div>';

    var listEl = container.querySelector('#mwp-sub-list');
    var deleteFeedback = container.querySelector('#mwp-sub-delete-feedback');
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
          if (includeHeading) {
            container.hidden = !docs.length;
          }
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

  function renderSubmissionsPage(firebase, user) {
    mountSubmissionsSection(submissionsRoot, firebase, user, false);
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

  function processAvatarImageFile(file) {
    var MAX_INPUT_BYTES = 20 * 1024 * 1024;
    var AVATAR_SIZE = 512;
    var TARGET_MAX_BYTES = 200 * 1024;

    if (!file || !file.type || file.type.indexOf('image/') !== 0) {
      return Promise.reject(new Error('Please choose an image file (PNG, JPG, WebP, or GIF).'));
    }
    if (file.size > MAX_INPUT_BYTES) {
      return Promise.reject(new Error('Image file is too large (max 20 MB).'));
    }

    return new Promise(function (resolve, reject) {
      var objectUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(objectUrl);
        var srcWidth = img.naturalWidth || img.width;
        var srcHeight = img.naturalHeight || img.height;
        if (!srcWidth || !srcHeight) {
          reject(new Error('Could not read image dimensions.'));
          return;
        }
        var side = Math.min(srcWidth, srcHeight);
        var sx = Math.floor((srcWidth - side) / 2);
        var sy = Math.floor((srcHeight - side) / 2);

        var canvas = document.createElement('canvas');
        canvas.width = AVATAR_SIZE;
        canvas.height = AVATAR_SIZE;
        var ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context is unavailable.'));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, side, side, 0, 0, AVATAR_SIZE, AVATAR_SIZE);

        function toBlob(mime, quality) {
          return new Promise(function (res) {
            canvas.toBlob(function (b) { res(b); }, mime, quality);
          });
        }

        var contentType = 'image/webp';
        var ext = 'webp';
        toBlob(contentType, 0.86)
          .then(function (blob) {
            if (!blob || blob.type !== 'image/webp') {
              contentType = 'image/jpeg';
              ext = 'jpg';
              return toBlob(contentType, 0.86);
            }
            return blob;
          })
          .then(function (blob) {
            if (blob && blob.size > TARGET_MAX_BYTES) {
              return toBlob(contentType, 0.7).then(function (compressed) {
                return compressed || blob;
              });
            }
            return blob;
          })
          .then(function (blob) {
            if (!blob) {
              reject(new Error('Failed to encode square avatar image.'));
              return;
            }
            resolve({ blob: blob, contentType: contentType, ext: ext });
          })
          .catch(reject);
      };
      img.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not decode image file.'));
      };
      img.src = objectUrl;
    });
  }

  function decodeHtmlText(raw) {
    if (!raw) return '';
    var txt = document.createElement('textarea');
    txt.innerHTML = String(raw);
    return txt.value;
  }

  function clearBookReadingTelemetry(bookId) {
    var id = String(bookId || '').trim();
    if (!id) return;

    try {
      var rawStarted = window.localStorage.getItem('mwp_reads_started_books');
      var parsedStarted = rawStarted ? JSON.parse(rawStarted) : null;
      if (parsedStarted && typeof parsedStarted === 'object' && !Array.isArray(parsedStarted)) {
        if (Object.prototype.hasOwnProperty.call(parsedStarted, id)) {
          delete parsedStarted[id];
          window.localStorage.setItem('mwp_reads_started_books', JSON.stringify(parsedStarted));
        }
      }
    } catch (_e) {}

    try {
      window.localStorage.removeItem('mwp_reads_kindle_progress_' + id);
      window.localStorage.removeItem('mwp_reads_kindle_chapter_' + id);
      window.localStorage.removeItem('mwp_reads_kindle_bookmarks_' + id);
      window.localStorage.removeItem('mwp_reads_completed_' + id);
    } catch (_e) {}

    try {
      window.dispatchEvent(new CustomEvent('mwp:book-unread', { detail: { bookId: id } }));
    } catch (_e) {}
  }

  function openStopReadingConfirm(opts) {
    var existing = document.getElementById('mwp-book-telemetry-confirm-backdrop');
    if (existing) existing.remove();

    var backdrop = document.createElement('div');
    backdrop.id = 'mwp-book-telemetry-confirm-backdrop';
    backdrop.className = 'mwp-confirm-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'mwp-book-telemetry-confirm-title');
    backdrop.innerHTML =
      '<div class="mwp-confirm-dialog">' +
      '<h2 id="mwp-book-telemetry-confirm-title" class="mwp-confirm-title--warning">' +
      escapeHtml(opts.heading || 'Stop reading?') +
      '</h2>' +
      '<p>' +
      escapeHtml(opts.message || '') +
      '</p>' +
      '<div class="mwp-confirm-dialog__actions">' +
      '<button type="button" id="mwp-book-telemetry-cancel" class="mwp-confirm-cancel">Cancel</button>' +
      '<button type="button" id="mwp-book-telemetry-confirm" class="mwp-confirm-danger">' +
      '<span>' +
      escapeHtml(opts.confirmLabel || 'Stop reading') +
      '</span></button>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var cancelBtn = document.getElementById('mwp-book-telemetry-cancel');
    var confirmBtn = document.getElementById('mwp-book-telemetry-confirm');

    function close() {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.remove();
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') close();
    }

    document.addEventListener('keydown', onKeyDown);
    if (cancelBtn) {
      cancelBtn.addEventListener('click', close);
      cancelBtn.focus();
    }
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) close();
    });
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        close();
        if (typeof opts.onConfirm === 'function') opts.onConfirm();
      });
    }
  }

  function renderAccountReadingProgress(container, cachedMetaById) {
    if (!container) return;
    var startedMap = {};
    try {
      var rawStarted = window.localStorage.getItem('mwp_reads_started_books');
      var parsedStarted = rawStarted ? JSON.parse(rawStarted) : null;
      if (parsedStarted && typeof parsedStarted === 'object' && !Array.isArray(parsedStarted)) {
        startedMap = parsedStarted;
      }
    } catch (_e) {}

    var progressMap = {};
    var chapterMap = {};
    var bookmarksMap = {};
    var customiserMap = {};
    try {
      for (var i = 0; i < window.localStorage.length; i += 1) {
        var key = window.localStorage.key(i) || '';
        if (key.indexOf('mwp_reads_kindle_progress_') === 0) {
          var bid = key.slice('mwp_reads_kindle_progress_'.length);
          var pRaw = window.localStorage.getItem(key);
          var pVal = pRaw ? JSON.parse(pRaw) : null;
          if (bid && pVal && typeof pVal === 'object') {
            progressMap[bid] = pVal;
            if (!startedMap[bid]) {
              startedMap[bid] = pVal.updatedAt || 0;
            }
          }
        } else if (key.indexOf('mwp_reads_kindle_chapter_') === 0) {
          var cBid = key.slice('mwp_reads_kindle_chapter_'.length);
          var cVal = window.localStorage.getItem(key);
          if (cBid && cVal) {
            chapterMap[cBid] = cVal;
          }
        } else if (key.indexOf('mwp_reads_kindle_bookmarks_') === 0) {
          var bBid = key.slice('mwp_reads_kindle_bookmarks_'.length);
          var bRaw = window.localStorage.getItem(key);
          var bVal = bRaw ? JSON.parse(bRaw) : null;
          if (bBid && Array.isArray(bVal)) {
            bookmarksMap[bBid] = bVal.length;
          }
        } else if (key.indexOf('mwp_reads_customiser_') === 0) {
          var custBid = key.slice('mwp_reads_customiser_'.length);
          var custRaw = window.localStorage.getItem(key);
          var custVal = custRaw ? JSON.parse(custRaw) : null;
          if (custBid && custVal && typeof custVal === 'object' && !Array.isArray(custVal)) {
            customiserMap[custBid] = custVal;
          }
        }
      }
    } catch (_e) {}

    var bookIds = Object.keys(startedMap)
      .filter(function (id) { return /^\d+$/.test(id); })
      .sort(function (a, b) {
        var aTime = (progressMap[a] && progressMap[a].updatedAt) || Number(startedMap[a]) || 0;
        var bTime = (progressMap[b] && progressMap[b].updatedAt) || Number(startedMap[b]) || 0;
        return bTime - aTime;
      });

    if (!bookIds.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }
    container.hidden = false;

    var metaCache = cachedMetaById || {};

    var renderRows = function (bookMetaById) {
      var itemsHtml = bookIds
        .map(function (id) {
          var meta = bookMetaById[id] || {};
          var title = meta.title || ('Book #' + id);
          var link = meta.link || '';
          var prog = progressMap[id] || null;
          var pct = prog && typeof prog.percent === 'number'
            ? Math.max(0, Math.min(100, Math.round(prog.percent)))
            : 0;
          var chapter = chapterMap[id] ? String(chapterMap[id]).trim() : '';
          var pagesRead = prog && typeof prog.pagesRead === 'number' ? prog.pagesRead : 0;
          var bmCount = bookmarksMap[id] || 0;
          var updatedMs = (prog && prog.updatedAt) || Number(startedMap[id]) || 0;
          var updatedLabel = updatedMs ? formatTimestamp(new Date(updatedMs)) : '';

          var metaParts = [pct + '% complete'];
          if (pagesRead > 0) metaParts.push(pagesRead + (pagesRead === 1 ? ' page read' : ' pages read'));
          if (bmCount > 0) metaParts.push(bmCount + (bmCount === 1 ? ' bookmark' : ' bookmarks'));
          if (updatedLabel && updatedLabel !== '—') metaParts.push('Last read ' + updatedLabel);

          var customValues = customiserMap[id] || null;
          var customPairs = [];
          if (customValues && typeof customValues === 'object') {
            Object.keys(customValues).forEach(function (ck) {
              var cv = typeof customValues[ck] === 'string' ? customValues[ck].trim() : '';
              if (cv) customPairs.push(ck + ': ' + cv);
            });
          }

          var titleHtml = link
            ? '<a href="' + escapeHtml(link) + '" style="font-weight:600;color:#0F172A;text-decoration:none;">' + escapeHtml(title) + '</a>'
            : '<strong style="color:#0F172A;">' + escapeHtml(title) + '</strong>';

          return (
            '<div class="mwp-account-details__row" style="grid-template-columns:1fr;gap:0.4rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
            titleHtml +
            '<div style="display:inline-flex;align-items:center;gap:0.5rem;">' +
            '<span style="font-size:0.8125rem;font-weight:600;color:#15803D;">' + pct + '%</span>' +
            '<button type="button" class="reads-btn reads-btn--secondary" data-remove-book-telemetry="' +
            escapeHtml(id) +
            '" data-book-title="' +
            escapeHtml(title) +
            '" aria-label="Stop reading ' +
            escapeHtml(title) +
            '" title="Stop reading" style="padding:0.25rem 0.45rem;display:inline-flex;align-items:center;justify-content:center;">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>' +
            '</button>' +
            '</div>' +
            '</div>' +
            '<div style="width:100%;height:6px;background:#E2E8F0;border-radius:999px;overflow:hidden;">' +
            '<div style="width:' + pct + '%;height:100%;background:#22C55E;border-radius:999px;"></div>' +
            '</div>' +
            (chapter
              ? '<div style="font-size:0.8125rem;color:#334155;">Current chapter: ' + escapeHtml(chapter) + '</div>'
              : '') +
            (customPairs.length
              ? '<div style="font-size:0.8125rem;color:#92400E;">Customised: ' + escapeHtml(customPairs.join(' · ')) + '</div>'
              : '') +
            '<div style="font-size:0.75rem;color:#64748B;">' + escapeHtml(metaParts.join(' · ')) + '</div>' +
            '</div>'
          );
        })
        .join('');

      container.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin:0 0 0.5rem;">' +
        '<h2 class="reads-section-title" style="margin:0;font-size:1.05rem;">Reading</h2>' +
        '<button type="button" class="reads-btn reads-btn--secondary" data-stop-reading-all aria-label="Stop reading all" title="Stop reading all" style="padding:0.3rem 0.6rem;font-size:0.75rem;display:inline-flex;align-items:center;justify-content:center;gap:0.35rem;">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>' +
        '<span>All</span>' +
        '</button>' +
        '</div>' +
        '<div class="mwp-account-details" style="margin-top:0;">' +
        itemsHtml +
        '</div>';

      var stopAllBtn = container.querySelector('[data-stop-reading-all]');
      if (stopAllBtn) {
        stopAllBtn.addEventListener('click', function () {
          openStopReadingConfirm({
            heading: 'Stop reading all books?',
            message: 'Your local reading progress, current chapters, and bookmarks for all started books will be removed.',
            confirmLabel: 'Stop reading all',
            onConfirm: function () {
              bookIds.forEach(function (bid) {
                clearBookReadingTelemetry(bid);
              });
              renderAccountReadingProgress(container, metaCache);
            },
          });
        });
      }

      container.querySelectorAll('[data-remove-book-telemetry]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var removeId = btn.getAttribute('data-remove-book-telemetry');
          var removeTitle = btn.getAttribute('data-book-title') || ('Book #' + removeId);
          openStopReadingConfirm({
            heading: 'Stop reading \u201c' + removeTitle + '\u201d?',
            message: 'Your local reading progress, current chapter, and bookmarks for this book will be removed.',
            confirmLabel: 'Stop reading',
            onConfirm: function () {
              clearBookReadingTelemetry(removeId);
              renderAccountReadingProgress(container, metaCache);
            },
          });
        });
      });
    };

    renderRows(metaCache);

    var missingIds = bookIds.filter(function (id) {
      return !metaCache[id];
    });
    if (!missingIds.length) {
      return;
    }

    fetch('/wp-json/wp/v2/book?include=' + encodeURIComponent(missingIds.join(',')) + '&per_page=100&_fields=id,title,link', {
      credentials: 'same-origin',
    })
      .then(function (res) {
        return res.ok ? res.json() : [];
      })
      .then(function (books) {
        if (!Array.isArray(books) || !books.length) return;
        books.forEach(function (b) {
          if (b && b.id) {
            metaCache[String(b.id)] = {
              title: decodeHtmlText(b.title && b.title.rendered ? b.title.rendered : ''),
              link: b.link || '',
            };
          }
        });
        renderRows(metaCache);
      })
      .catch(function () {});
  }

  function clearBookCustomisation(item, telemetryData) {
    if (!item) return;
    var bid = item.bookId ? String(item.bookId).trim() : '';
    var slug = item.bookSlug ? String(item.bookSlug).trim() : '';

    if (bid) {
      try {
        window.localStorage.removeItem('mwp_reads_customiser_' + bid);
      } catch (_e) {}
    }

    var remoteCustomisations =
      telemetryData && telemetryData.bookCustomisations && typeof telemetryData.bookCustomisations === 'object'
        ? telemetryData.bookCustomisations
        : null;
    if (remoteCustomisations) {
      Object.keys(remoteCustomisations).forEach(function (rk) {
        var entry = remoteCustomisations[rk];
        if (!entry || typeof entry !== 'object') return;
        var entryBid = entry.bookId ? String(entry.bookId).trim() : '';
        var entrySlug = entry.bookSlug ? String(entry.bookSlug).trim() : rk;
        if ((bid && entryBid === bid) || (slug && entrySlug === slug) || rk === item.key) {
          remoteCustomisations[rk] = Object.assign({}, entry, { reset: true, values: {} });
        }
      });
    }

    var client = typeof window !== 'undefined' ? window.__MTS_TELEMETRY_CLIENT__ : null;
    var stateSlug = (slug || bid).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 44);
    if (client) {
      if (stateSlug && typeof client.setState === 'function') {
        try {
          var patch = {};
          patch['book_customisation_' + stateSlug] = null;
          client.setState(patch);
        } catch (_e) {}
      }
      if (typeof client.track === 'function') {
        try {
          client.track('book_customised', {
            bookId: Number(bid) || 0,
            bookSlug: slug,
            bookTitle: String(item.bookTitle || '').slice(0, 200),
            customisation: '',
            fieldCount: 0,
            reset: true,
          });
          if (typeof client.flush === 'function') {
            client.flush();
          }
        } catch (_e) {}
      }
    }
  }

  function renderAccountBookCustomisations(container, telemetryData, cachedMetaById) {
    if (!container) return;
    var entriesByKey = {};

    // 1. Merge saved customisations from Firestore user telemetry doc.
    var remoteCustomisations =
      telemetryData && telemetryData.bookCustomisations && typeof telemetryData.bookCustomisations === 'object'
        ? telemetryData.bookCustomisations
        : {};
    Object.keys(remoteCustomisations).forEach(function (k) {
      var entry = remoteCustomisations[k];
      if (!entry || typeof entry !== 'object' || entry.reset) return;
      var vals = entry.values && typeof entry.values === 'object' ? entry.values : {};
      var clean = {};
      Object.keys(vals).forEach(function (vk) {
        var vv = typeof vals[vk] === 'string' ? vals[vk].trim() : '';
        if (vv) clean[vk] = vv;
      });
      if (!Object.keys(clean).length) return;
      var keyId = entry.bookId ? String(entry.bookId) : k;
      entriesByKey[keyId] = {
        bookId: entry.bookId ? String(entry.bookId) : '',
        bookSlug: entry.bookSlug || k,
        bookTitle: entry.bookTitle || '',
        values: clean,
        updatedAt: entry.updatedAt || null,
      };
    });

    // 2. Merge local browser customisations so immediate edits are also reflected.
    try {
      for (var i = 0; i < window.localStorage.length; i += 1) {
        var lsKey = window.localStorage.key(i) || '';
        if (lsKey.indexOf('mwp_reads_customiser_') !== 0) continue;
        var bid = lsKey.slice('mwp_reads_customiser_'.length);
        var raw = window.localStorage.getItem(lsKey);
        var parsed = raw ? JSON.parse(raw) : null;
        if (!bid || !parsed || typeof parsed !== 'object' || Array.isArray(parsed)) continue;
        var localClean = {};
        Object.keys(parsed).forEach(function (pk) {
          var pv = typeof parsed[pk] === 'string' ? parsed[pk].trim() : '';
          if (pv) localClean[pk] = pv;
        });
        if (!Object.keys(localClean).length) continue;
        var prev = entriesByKey[bid] || {};
        entriesByKey[bid] = {
          bookId: bid,
          bookSlug: prev.bookSlug || '',
          bookTitle: prev.bookTitle || '',
          values: localClean,
          updatedAt: prev.updatedAt || null,
        };
      }
    } catch (_e) {}

    var keys = Object.keys(entriesByKey);
    if (!keys.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }
    container.hidden = false;

    var renderList = function (metaById) {
      var rowsHtml = keys
        .map(function (k) {
          var item = entriesByKey[k];
          var meta = (item.bookId && metaById[item.bookId]) || {};
          var title = meta.title || item.bookTitle || (item.bookSlug ? item.bookSlug.replace(/-/g, ' ') : 'Book #' + k);
          var link = meta.link || (item.bookSlug ? '/books/' + encodeURIComponent(item.bookSlug) + '/' : '');
          var tagsHtml = Object.keys(item.values)
            .map(function (fk) {
              return (
                '<span style="display:inline-flex;align-items:center;gap:0.25rem;padding:0.15rem 0.5rem;border-radius:999px;background:#FEF3C7;color:#78350F;font-size:0.75rem;font-weight:600;">' +
                escapeHtml(fk) +
                ': ' +
                escapeHtml(item.values[fk]) +
                '</span>'
              );
            })
            .join('');
          var updated = item.updatedAt ? formatTimestamp(item.updatedAt) : '';
          var titleHtml = link
            ? '<a href="' + escapeHtml(link) + '" style="font-weight:600;color:#0F172A;text-decoration:none;">' + escapeHtml(title) + '</a>'
            : '<strong style="color:#0F172A;">' + escapeHtml(title) + '</strong>';

          return (
            '<div class="mwp-account-details__row" style="grid-template-columns:1fr;gap:0.45rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
            titleHtml +
            '<div style="display:inline-flex;align-items:center;gap:0.5rem;">' +
            (updated && updated !== '—'
              ? '<span style="font-size:0.75rem;color:#64748B;">Saved ' + escapeHtml(updated) + '</span>'
              : '') +
            '<button type="button" class="mwp-submission-delete-btn" data-delete-customisation="' +
            escapeHtml(k) +
            '" data-book-title="' +
            escapeHtml(title) +
            '" aria-label="Delete customisations for ' +
            escapeHtml(title) +
            '" title="Delete customisations">' +
            TRASH_SVG +
            '</button>' +
            '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
            tagsHtml +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      container.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin:0 0 0.5rem;">' +
        '<h2 class="reads-section-title" style="margin:0;font-size:1.05rem;">Book customisations</h2>' +
        '<button type="button" class="reads-btn reads-btn--secondary" data-delete-all-customisations style="padding:0.3rem 0.7rem;font-size:0.75rem;">Delete all</button>' +
        '</div>' +
        '<div class="mwp-account-details" style="margin-top:0;">' +
        rowsHtml +
        '</div>';

      var deleteAllBtn = container.querySelector('[data-delete-all-customisations]');
      if (deleteAllBtn) {
        deleteAllBtn.addEventListener('click', function () {
          openStopReadingConfirm({
            heading: 'Delete all book customisations?',
            message: 'Your saved customisations for all books will be removed.',
            confirmLabel: 'Delete all',
            onConfirm: function () {
              keys.forEach(function (k) {
                var item = entriesByKey[k];
                var meta = (item.bookId && metaCache[item.bookId]) || {};
                clearBookCustomisation(
                  {
                    key: k,
                    bookId: item.bookId,
                    bookSlug: item.bookSlug,
                    bookTitle: meta.title || item.bookTitle || '',
                  },
                  telemetryData
                );
              });
              renderAccountBookCustomisations(container, telemetryData, metaCache);
              var progEl = document.getElementById('mwp-account-reading-progress');
              if (progEl) renderAccountReadingProgress(progEl);
            },
          });
        });
      }

      container.querySelectorAll('[data-delete-customisation]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-delete-customisation');
          var item = key ? entriesByKey[key] : null;
          var title = btn.getAttribute('data-book-title') || 'this book';
          if (!item) return;
          openStopReadingConfirm({
            heading: 'Delete customisations for \u201c' + title + '\u201d?',
            message: 'Your saved customisations for this book will be removed.',
            confirmLabel: 'Delete',
            onConfirm: function () {
              clearBookCustomisation(
                {
                  key: key,
                  bookId: item.bookId,
                  bookSlug: item.bookSlug,
                  bookTitle: title,
                },
                telemetryData
              );
              renderAccountBookCustomisations(container, telemetryData, metaCache);
              var progEl = document.getElementById('mwp-account-reading-progress');
              if (progEl) renderAccountReadingProgress(progEl);
            },
          });
        });
      });
    };

    var metaCache = cachedMetaById || {};
    renderList(metaCache);

    var missingIds = keys
      .map(function (k) { return entriesByKey[k].bookId; })
      .filter(function (id) { return /^\d+$/.test(id) && !metaCache[id]; });
    if (!missingIds.length) return;

    fetch('/wp-json/wp/v2/book?include=' + encodeURIComponent(missingIds.join(',')) + '&per_page=100&_fields=id,title,link', {
      credentials: 'same-origin',
    })
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (books) {
        if (!Array.isArray(books) || !books.length) return;
        books.forEach(function (b) {
          if (b && b.id) {
            metaCache[String(b.id)] = {
              title: decodeHtmlText(b.title && b.title.rendered ? b.title.rendered : ''),
              link: b.link || '',
            };
          }
        });
        renderList(metaCache);
      })
      .catch(function () {});
  }

  function formatBookSlugTitle(slug) {
    return String(slug || '')
      .split('-')
      .filter(Boolean)
      .map(function (part) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      })
      .join(' ');
  }

  function renderAccountMembership(container, userData, fallbackEmail) {
    if (!container) return;
    var data = userData && typeof userData === 'object' ? userData : {};
    var role = typeof data.role === 'string' ? data.role.trim().toLowerCase() : '';
    var emailText =
      (typeof data.email === 'string' && data.email.trim()) ||
      (typeof fallbackEmail === 'string' && fallbackEmail.trim()) ||
      'Not set';
    var entitlements = data.entitlements && typeof data.entitlements === 'object' ? data.entitlements : {};
    var hasProEntitlement = entitlements.pro === true || entitlements.membership === true;
    var effectiveRole = role || (hasProEntitlement ? 'pro' : 'customer');

    var isElevated = effectiveRole !== 'customer';
    var badgeClass = isElevated ? 'mwp-account-badge mwp-account-badge--pro' : 'mwp-account-badge mwp-account-badge--free';
    var badgeText = effectiveRole.charAt(0).toUpperCase() + effectiveRole.slice(1);

    container.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
      '<span style="font-size:0.875rem;color:#334155;word-break:break-word;">' + escapeHtml(emailText) + '</span>' +
      '<span class="' + badgeClass + '">' + escapeHtml(badgeText) + '</span>' +
      '</div>';
  }

  function renderAccountBoughtBooks(container, userData) {
    if (!container) return;
    var data = userData && typeof userData === 'object' ? userData : {};
    var entitlements = data.entitlements && typeof data.entitlements === 'object' ? data.entitlements : {};
    var boughtSlugs = Object.keys(entitlements)
      .filter(function (k) {
        return entitlements[k] === true && k.indexOf('book-') === 0 && k.length > 5;
      })
      .map(function (k) {
        return k.slice('book-'.length);
      });

    if (!boughtSlugs.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }
    container.hidden = false;

    var renderList = function (metaBySlug) {
      var rowsHtml = boughtSlugs
        .map(function (slug) {
          var meta = metaBySlug[slug] || {};
          var title = meta.title || formatBookSlugTitle(slug) || slug;
          var link = meta.link || ('/book/' + encodeURIComponent(slug) + '/');
          return (
            '<div class="mwp-account-details__row" style="grid-template-columns:1fr;gap:0.35rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
            '<a href="' + escapeHtml(link) + '" style="font-weight:600;color:#0F172A;text-decoration:none;">' + escapeHtml(title) + '</a>' +
            '<span class="mwp-account-badge mwp-account-badge--pro">Owned</span>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      container.innerHTML =
        '<h2 class="reads-section-title" style="margin:0 0 0.5rem;font-size:1.05rem;">Bought books</h2>' +
        '<div class="mwp-account-details" style="margin-top:0;">' +
        rowsHtml +
        '</div>';
    };

    var metaCache = {};
    renderList(metaCache);

    fetch('/wp-json/wp/v2/book?slug=' + encodeURIComponent(boughtSlugs.join(',')) + '&per_page=100&_fields=id,slug,title,link', {
      credentials: 'same-origin',
    })
      .then(function (res) {
        return res.ok ? res.json() : [];
      })
      .then(function (books) {
        if (!Array.isArray(books) || !books.length) return;
        books.forEach(function (b) {
          if (b && b.slug) {
            metaCache[String(b.slug)] = {
              title: decodeHtmlText(b.title && b.title.rendered ? b.title.rendered : ''),
              link: b.link || '',
            };
          }
        });
        renderList(metaCache);
      })
      .catch(function () {});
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
        var avatarUrl = safeAvatarUrl(user.photoURL || data.photoURL || data.avatarUrl);
        var initial = ((displayName !== 'Not set' ? displayName : email) || 'U').trim().charAt(0).toUpperCase() || 'U';
        var avatarGraphicHtml = avatarUrl
          ? '<img class="mwp-account-avatar" id="mwp-account-avatar-img" src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(displayName) + '" referrerpolicy="no-referrer" />'
          : '<span class="mwp-account-avatar mwp-account-avatar--initial" id="mwp-account-avatar-initial" aria-hidden="true">' + escapeHtml(initial) + '</span>';

        var avatarHtml =
          '<div class="mwp-account-profile">' +
          '<button type="button" class="mwp-account-avatar-btn" id="mwp-account-avatar-btn" aria-label="Edit avatar" title="Edit avatar">' +
          avatarGraphicHtml +
          '<span class="mwp-account-avatar-badge" aria-hidden="true">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
          '</span>' +
          '</button>' +
          '<div class="mwp-account-profile__meta">' +
          '<div class="mwp-account-name-row" id="mwp-account-name-row">' +
          '<strong id="mwp-account-display-name">' + escapeHtml(displayName) + '</strong>' +
          '<button type="button" class="mwp-account-name-icon-btn" id="mwp-account-name-edit-btn" aria-label="Edit display name" title="Edit display name">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
          '</button>' +
          '</div>' +
          '<form class="mwp-account-name-form" id="mwp-account-name-form" hidden>' +
          '<label class="screen-reader-text" for="mwp-account-name-input">Display name</label>' +
          '<input type="text" class="mwp-account-name-input" id="mwp-account-name-input" maxlength="80" autocomplete="name" value="' + escapeHtml(displayName === 'Not set' ? '' : displayName) + '" />' +
          '<button type="submit" class="reads-btn mwp-account-name-edit-btn" id="mwp-account-name-save-btn">Save</button>' +
          '<button type="button" class="reads-btn reads-btn--secondary mwp-account-name-edit-btn" id="mwp-account-name-cancel-btn">Cancel</button>' +
          '</form>' +
          '<input type="file" id="mwp-account-avatar-input" accept="image/*" hidden />' +
          '</div>' +
          '</div>' +
          '<p class="mwp-account-avatar-status" id="mwp-account-avatar-status" role="status" hidden></p>';

        var sidebarProfileRoot = document.getElementById('mwp-account-sidebar-profile');
        var sidebarRoleRoot = document.getElementById('mwp-account-sidebar-role');
        if (sidebarProfileRoot) {
          sidebarProfileRoot.innerHTML = avatarHtml;
        }
        accountRoot.innerHTML =
          (sidebarProfileRoot ? '' : avatarHtml) +
          (sidebarRoleRoot ? '' : '<div id="mwp-account-membership"' + (sidebarProfileRoot ? '' : ' style="margin:1.25rem 0 0;"') + '></div>') +
          '<div id="mwp-account-bought-books"' + (sidebarRoleRoot ? '' : ' style="margin:1.25rem 0 0;"') + ' hidden></div>' +
          '<div id="mwp-account-reading-progress" style="margin:1.25rem 0 0;" hidden></div>' +
          '<div id="mwp-account-book-customisations" style="margin:1.25rem 0 0;" hidden></div>' +
          '<div id="mwp-account-submissions" style="margin:1.25rem 0 0;" hidden></div>';

        renderAccountMembership(sidebarRoleRoot || document.getElementById('mwp-account-membership'), data, user.email || '');
        renderAccountBoughtBooks(document.getElementById('mwp-account-bought-books'), data);
        renderAccountReadingProgress(document.getElementById('mwp-account-reading-progress'));
        renderAccountBookCustomisations(
          document.getElementById('mwp-account-book-customisations'),
          data && data.telemetry ? data.telemetry : null
        );
        mountSubmissionsSection(document.getElementById('mwp-account-submissions'), firebase, user, true);

        var avatarBtn = document.getElementById('mwp-account-avatar-btn');
        var avatarInput = document.getElementById('mwp-account-avatar-input');
        var avatarStatus = document.getElementById('mwp-account-avatar-status');
        var nameRow = document.getElementById('mwp-account-name-row');
        var nameTextEl = document.getElementById('mwp-account-display-name');
        var nameEditBtn = document.getElementById('mwp-account-name-edit-btn');
        var nameForm = document.getElementById('mwp-account-name-form');
        var nameInput = document.getElementById('mwp-account-name-input');
        var nameSaveBtn = document.getElementById('mwp-account-name-save-btn');
        var nameCancelBtn = document.getElementById('mwp-account-name-cancel-btn');
        var avatarBusy = false;
        var nameBusy = false;

        function setAvatarStatus(kind, message) {
          if (!avatarStatus) return;
          if (!message) {
            avatarStatus.hidden = true;
            avatarStatus.textContent = '';
            avatarStatus.className = 'mwp-account-avatar-status';
            return;
          }
          avatarStatus.hidden = false;
          avatarStatus.textContent = message;
          avatarStatus.className = 'mwp-account-avatar-status' + (kind === 'error' ? ' is-error' : kind === 'success' ? ' is-success' : '');
        }

        function setNameEditing(editing) {
          if (!nameRow || !nameForm) return;
          nameRow.hidden = editing;
          nameForm.hidden = !editing;
          if (editing && nameInput) {
            nameInput.value = displayName === 'Not set' ? '' : displayName;
            nameInput.focus();
            nameInput.select();
          }
        }

        if (nameEditBtn) {
          nameEditBtn.addEventListener('click', function () {
            if (nameBusy) return;
            setAvatarStatus('', '');
            setNameEditing(true);
          });
        }
        if (nameCancelBtn) {
          nameCancelBtn.addEventListener('click', function () {
            if (nameBusy) return;
            setNameEditing(false);
          });
        }
        if (nameForm) {
          nameForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (nameBusy || !nameInput) return;
            var nextName = nameInput.value.trim();
            if (!nextName) {
              setAvatarStatus('error', 'Display name cannot be empty.');
              nameInput.focus();
              return;
            }
            if (nextName === displayName) {
              setNameEditing(false);
              return;
            }

            nameBusy = true;
            if (nameInput) nameInput.disabled = true;
            if (nameSaveBtn) nameSaveBtn.disabled = true;
            if (nameCancelBtn) nameCancelBtn.disabled = true;
            setAvatarStatus('', 'Saving display name…');

            user
              .updateProfile({ displayName: nextName })
              .then(function () {
                return db
                  .collection('mts_users')
                  .doc(user.uid)
                  .set(
                    {
                      displayName: nextName,
                      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    },
                    { merge: true }
                  );
              })
              .then(function () {
                displayName = nextName;
                if (nameTextEl) nameTextEl.textContent = nextName;
                var imgEl = document.getElementById('mwp-account-avatar-img');
                if (imgEl) imgEl.setAttribute('alt', nextName);
                var initEl = document.getElementById('mwp-account-avatar-initial');
                if (initEl) initEl.textContent = nextName.charAt(0).toUpperCase() || 'U';
                setNameEditing(false);
                setAvatarStatus('success', 'Display name updated.');
              })
              .catch(function (err) {
                setAvatarStatus('error', err && err.message ? err.message : 'Unable to update display name.');
              })
              .finally(function () {
                nameBusy = false;
                if (nameInput) nameInput.disabled = false;
                if (nameSaveBtn) nameSaveBtn.disabled = false;
                if (nameCancelBtn) nameCancelBtn.disabled = false;
              });
          });
        }

        function triggerAvatarPicker() {
          if (avatarBusy || !avatarInput) return;
          avatarInput.click();
        }

        if (avatarBtn) {
          avatarBtn.addEventListener('click', triggerAvatarPicker);
        }
        if (avatarInput) {
          avatarInput.addEventListener('change', function () {
            var file = avatarInput.files && avatarInput.files[0];
            avatarInput.value = '';
            if (!file || avatarBusy) return;

            avatarBusy = true;
            if (avatarBtn) avatarBtn.disabled = true;
            setAvatarStatus('', 'Uploading avatar…');

            processAvatarImageFile(file)
              .then(function (processed) {
                var storageRef = firebase
                  .storage()
                  .ref('mts/users/' + user.uid + '/avatar-' + Date.now() + '.' + processed.ext);
                return storageRef
                  .put(processed.blob, {
                    contentType: processed.contentType,
                    cacheControl: 'public, max-age=31536000',
                  })
                  .then(function () {
                    return storageRef.getDownloadURL();
                  });
              })
              .then(function (url) {
                return user.updateProfile({ photoURL: url }).then(function () {
                  return db
                    .collection('mts_users')
                    .doc(user.uid)
                    .set(
                      {
                        photoURL: url,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                      },
                      { merge: true }
                    )
                    .catch(function () {
                      // Non-admin Firestore rules may restrict photoURL writes on mts_users; Auth profile is authoritative.
                    })
                    .then(function () {
                      return url;
                    });
                });
              })
              .then(function (url) {
                var existingImg = document.getElementById('mwp-account-avatar-img');
                var existingInitial = document.getElementById('mwp-account-avatar-initial');
                if (existingImg) {
                  existingImg.setAttribute('src', url);
                } else if (existingInitial && avatarBtn) {
                  var nextImg = document.createElement('img');
                  nextImg.className = 'mwp-account-avatar';
                  nextImg.id = 'mwp-account-avatar-img';
                  nextImg.src = url;
                  nextImg.alt = displayName;
                  nextImg.setAttribute('referrerpolicy', 'no-referrer');
                  avatarBtn.replaceChild(nextImg, existingInitial);
                }
                window.dispatchEvent(new CustomEvent('mwp:avatar-updated', { detail: { photoURL: url } }));
                setAvatarStatus('success', 'Avatar updated.');
              })
              .catch(function (err) {
                setAvatarStatus('error', err && err.message ? err.message : 'Unable to update avatar.');
              })
              .finally(function () {
                avatarBusy = false;
                if (avatarBtn) avatarBtn.disabled = false;
              });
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
          renderSignedOutGate();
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
