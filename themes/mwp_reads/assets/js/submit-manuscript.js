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

  function renderSignedOut() {
    root.innerHTML =
      '<div class="mwp-submit-gate">' +
      '<h2>Sign in to upload your manuscript</h2>' +
      '<p>Create a free Modern Publishing account or sign in to upload your book, track your place in the queue, and start a conversation with our editorial desk.</p>' +
      '<div class="mwp-submit-actions">' +
      '<button type="button" class="reads-account-btn" data-mts-account-btn>Sign in or create account</button>' +
      '<a href="/how-it-works/" class="mwp-submit-link">How it works</a>' +
      '</div>' +
      '</div>';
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
      '<p id="mwp-sub-feedback" class="mwp-submit-feedback" role="status" aria-live="polite"></p>' +
      '<div class="mwp-submit-actions">' +
      '<button type="submit" id="mwp-sub-btn" class="mwp-submit-btn">Upload manuscript</button>' +
      '<a href="/how-it-works/" class="mwp-submit-link">How it works</a>' +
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

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      feedback.textContent = '';
      feedback.className = 'mwp-submit-feedback';

      var title = form.title.value.trim();
      var subtitle = form.subtitle.value.trim();
      var authorName = form.authorName.value.trim();
      var authorEmail = form.authorEmail.value.trim();
      var pitch = form.pitch.value.trim();
      var file = form.file.files && form.file.files[0];

      if (!title || !authorName || !authorEmail || !pitch || !file) {
        feedback.textContent = 'Please complete all required fields and choose a manuscript file.';
        feedback.classList.add('is-error');
        return;
      }

      var ext = getExtension(file.name);
      if (ALLOWED_EXTS.indexOf(ext) === -1) {
        feedback.textContent = 'Unsupported file type. Please upload PDF, EPUB, DOCX, Markdown, or TXT.';
        feedback.classList.add('is-error');
        return;
      }

      if (file.size <= 0 || file.size > MAX_BYTES) {
        feedback.textContent = 'File size must be between 1 byte and 50 MB.';
        feedback.classList.add('is-error');
        return;
      }

      submitBtn.disabled = true;
      progressWrap.hidden = false;
      progressBar.style.width = '0%';
      feedback.textContent = 'Uploading manuscript...';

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
          }
        },
        function (err) {
          submitBtn.disabled = false;
          progressWrap.hidden = true;
          feedback.textContent = err && err.message ? err.message : 'Upload failed. Please try again.';
          feedback.classList.add('is-error');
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
              feedback.textContent =
                'Manuscript uploaded and placed in the review queue. A real person will review it and email you directly.';
              feedback.classList.add('is-success');
            })
            .catch(function (err) {
              submitBtn.disabled = false;
              progressWrap.hidden = true;
              feedback.textContent =
                err && err.message ? err.message : 'Could not save submission. Please try again.';
              feedback.classList.add('is-error');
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
