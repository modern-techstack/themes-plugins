(function () {
  'use strict';

  var root = document.getElementById('mwp-submit-manuscript');
  if (!root) return;

  var MAX_BYTES = 50 * 1024 * 1024;
  var ALLOWED_EXTS = ['pdf', 'epub', 'docx', 'md', 'markdown', 'txt'];
  var STATUS_LABELS = {
    queued: 'Queued for human review',
    in_review: 'In review',
    agreement_sent: 'Agreement sent',
    agreed: 'Agreed',
    published: 'Published',
    declined: 'Declined',
  };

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

  var SIGNIN_ICON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>' +
    '<polyline points="10 17 15 12 10 7"/>' +
    '<line x1="15" y1="12" x2="3" y2="12"/>' +
    '</svg>';

  var CREATE_ICON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>' +
    '<circle cx="9" cy="7" r="4"/>' +
    '<line x1="19" y1="8" x2="19" y2="14"/>' +
    '<line x1="22" y1="11" x2="16" y2="11"/>' +
    '</svg>';

  var GOOGLE_ICON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>' +
    '<path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>' +
    '<path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>' +
    '</svg>';

  var EYE_OPEN_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>' +
    '<circle cx="12" cy="12" r="3"/>' +
    '</svg>';

  var EYE_OFF_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>' +
    '<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>' +
    '<line x1="1" y1="1" x2="23" y2="23"/>' +
    '</svg>';

  function renderSignedOut() {
    var mode = 'signin';

    root.innerHTML =
      '<div class="mwp-submit-gate">' +
      '<h2 id="mwp-inline-auth-title">Sign in to upload</h2>' +
      '<form id="mwp-inline-auth-form" class="mwp-submit-form" novalidate>' +
      '<div class="mwp-submit-row">' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-auth-email">Email</label>' +
      '<input id="mwp-auth-email" name="email" type="email" required autocomplete="email" />' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-auth-password">Password</label>' +
      '<div class="mwp-password-wrap">' +
      '<input id="mwp-auth-password" name="password" type="password" required minlength="6" autocomplete="current-password" />' +
      '<button type="button" id="mwp-auth-password-toggle" class="mwp-password-toggle" aria-label="Show password" aria-pressed="false">' +
      EYE_OPEN_SVG +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<p id="mwp-inline-auth-error" class="mwp-submit-feedback is-error" hidden></p>' +
      '<div class="mwp-submit-actions">' +
      '<button type="submit" id="mwp-inline-auth-submit" class="reads-btn reads-btn--secondary">' +
      '<span id="mwp-inline-auth-submit-icon">' + SIGNIN_ICON_SVG + '</span>' +
      '<span id="mwp-inline-auth-submit-label">Sign in</span>' +
      '</button>' +
      '<button type="button" id="mwp-inline-google-btn" class="reads-btn reads-btn--secondary">' +
      GOOGLE_ICON_SVG +
      '<span>Continue with Google</span>' +
      '</button>' +
      '</div>' +
      '</form>' +
      '<p class="mwp-submit-muted" style="margin-top:0.85rem;">' +
      '<span id="mwp-inline-mode-prompt">Already have an account?</span> ' +
      '<button type="button" id="mwp-inline-mode-toggle" class="reads-signin-mode-btn">Sign in</button>' +
      '</p>' +
      '</div>';

    var titleEl = document.getElementById('mwp-inline-auth-title');
    var formEl = document.getElementById('mwp-inline-auth-form');
    var passEl = document.getElementById('mwp-auth-password');
    var errEl = document.getElementById('mwp-inline-auth-error');
    var submitEl = document.getElementById('mwp-inline-auth-submit');
    var submitIconEl = document.getElementById('mwp-inline-auth-submit-icon');
    var submitLabelEl = document.getElementById('mwp-inline-auth-submit-label');
    var googleEl = document.getElementById('mwp-inline-google-btn');
    var promptEl = document.getElementById('mwp-inline-mode-prompt');
    var toggleEl = document.getElementById('mwp-inline-mode-toggle');
    var passToggleEl = document.getElementById('mwp-auth-password-toggle');

    if (passToggleEl && passEl) {
      passToggleEl.addEventListener('click', function () {
        var isHidden = passEl.type === 'password';
        passEl.type = isHidden ? 'text' : 'password';
        passToggleEl.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        passToggleEl.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        passToggleEl.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
      });
    }

    function syncMode() {
      var isSignup = mode === 'signup';
      titleEl.textContent = isSignup
        ? 'Create an account to upload'
        : 'Sign in to upload';
      if (submitIconEl) {
        submitIconEl.innerHTML = isSignup ? CREATE_ICON_SVG : SIGNIN_ICON_SVG;
      }
      submitLabelEl.textContent = isSignup ? 'Create account' : 'Sign in';
      passEl.setAttribute('autocomplete', isSignup ? 'new-password' : 'current-password');
      promptEl.textContent = isSignup ? 'Already have an account?' : 'New to Modern Publishing?';
      toggleEl.textContent = isSignup ? 'Sign in' : 'Create an account';
      errEl.hidden = true;
      errEl.textContent = '';
    }

    toggleEl.addEventListener('click', function () {
      mode = mode === 'signup' ? 'signin' : 'signup';
      syncMode();
    });

    syncMode();

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!window.mtsAccount) return;
      var email = formEl.email.value.trim();
      var password = formEl.password.value;
      errEl.hidden = true;
      errEl.textContent = '';
      if (!email || !password || password.length < 6) {
        errEl.textContent = 'Please enter a valid email address and a password of at least 6 characters.';
        errEl.hidden = false;
        return;
      }

      var isSignup = mode === 'signup';
      submitEl.disabled = true;
      submitLabelEl.textContent = isSignup ? 'Creating account\u2026' : 'Signing in\u2026';

      var action = isSignup && window.mtsAccount.signUpWithEmail
        ? window.mtsAccount.signUpWithEmail(email, password)
        : window.mtsAccount.signInWithEmail(email, password);

      action
        .catch(function (err) {
          errEl.textContent =
            err && err.message ? err.message : isSignup ? 'Unable to create account.' : 'Unable to sign in.';
          errEl.hidden = false;
        })
        .finally(function () {
          submitEl.disabled = false;
          submitLabelEl.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
        });
    });

    googleEl.addEventListener('click', function () {
      if (!window.mtsAccount || !window.mtsAccount.signIn) return;
      errEl.hidden = true;
      errEl.textContent = '';
      window.mtsAccount.signIn().catch(function (err) {
        errEl.textContent = err && err.message ? err.message : 'Google sign-in failed.';
        errEl.hidden = false;
      });
    });
  }

  function renderSubmissionsList(container, docs) {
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
        return (
          '<li class="mwp-submission-item">' +
          '<div class="mwp-submission-item__main">' +
          '<strong>' +
          escapeHtml(data.title || 'Untitled manuscript') +
          '</strong>' +
          '<span class="mwp-submission-item__meta">' +
          escapeHtml(String(data.format || '').toUpperCase()) +
          ' · ' +
          escapeHtml(formatBytes(data.fileSizeBytes)) +
          ' · ' +
          escapeHtml(created) +
          '</span>' +
          '</div>' +
          '<span class="mwp-submission-status mwp-submission-status--' +
          escapeHtml(data.status || 'queued') +
          '">' +
          escapeHtml(status) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    container.innerHTML = '<ul class="mwp-submission-list">' + rows + '</ul>';
  }

  function renderSignedIn(firebase, user) {
    var defaultName = user.displayName || '';
    var defaultEmail = user.email || '';

    root.innerHTML =
      '<form id="mwp-submit-form" class="mwp-submit-form" novalidate>' +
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
      '<label for="mwp-sub-pitch">About your book</label>' +
      '<textarea id="mwp-sub-pitch" name="pitch" rows="4" maxlength="5000" required placeholder="Tell us what the book is about, who it is for, and anything we should know before reading."></textarea>' +
      '</div>' +
      '<div class="mwp-submit-field">' +
      '<label for="mwp-sub-file">Manuscript file (PDF, EPUB, DOCX, Markdown, TXT, up to 50 MB)</label>' +
      '<input id="mwp-sub-file" name="file" type="file" accept=".pdf,.epub,.docx,.md,.markdown,.txt" required />' +
      '</div>' +
      '<div id="mwp-sub-progress-wrap" class="mwp-submit-progress" hidden>' +
      '<div id="mwp-sub-progress-bar" class="mwp-submit-progress__bar" style="width:0%"></div>' +
      '</div>' +
      '<div id="mwp-sub-feedback" class="mwp-submit-banner" role="status" aria-live="polite" hidden></div>' +
      '<div class="mwp-submit-actions">' +
      '<button type="submit" id="mwp-sub-btn" class="mwp-submit-btn">Upload manuscript</button>' +
      '</div>' +
      '</form>' +
      '<section class="mwp-submissions-history">' +
      '<h2>Your submissions</h2>' +
      '<div id="mwp-sub-list"><p class="mwp-submit-muted">Loading your submissions...</p></div>' +
      '</section>';

    var db = firebase.firestore();
    var storage = firebase.storage();
    var form = document.getElementById('mwp-submit-form');
    var feedback = document.getElementById('mwp-sub-feedback');
    var submitBtn = document.getElementById('mwp-sub-btn');
    var progressWrap = document.getElementById('mwp-sub-progress-wrap');
    var progressBar = document.getElementById('mwp-sub-progress-bar');
    var listEl = document.getElementById('mwp-sub-list');

    db.collection('manuscript_submissions')
      .where('uid', '==', user.uid)
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        function (snap) {
          renderSubmissionsList(listEl, snap.docs);
        },
        function () {
          listEl.innerHTML =
            '<p class="mwp-submit-muted">Unable to load your submissions right now.</p>';
        },
      );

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

      if (!title || !authorName || !authorEmail || !pitch || !file) {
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
            pitch: pitch,
            status: 'queued',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          };
          if (subtitle) {
            payload.subtitle = subtitle;
          }

          docRef
            .set(payload)
            .then(function () {
              form.reset();
              form.authorName.value = authorName;
              form.authorEmail.value = authorEmail;
              submitBtn.disabled = false;
              progressWrap.hidden = true;
              showSuccessFeedback({
                title: title,
                fileName: safeName,
                fileSizeBytes: file.size,
                authorEmail: authorEmail,
              });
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

  ensureFirebaseSdk()
    .then(function (firebase) {
      firebase.auth().onAuthStateChanged(function (user) {
        if (user) {
          renderSignedIn(firebase, user);
        } else {
          renderSignedOut();
        }
      });
    })
    .catch(function (err) {
      root.innerHTML =
        '<p class="mwp-submit-feedback is-error">' +
        escapeHtml(err && err.message ? err.message : 'Unable to initialise submission portal.') +
        '</p>';
    });
})();
