(function () {
  'use strict';

  var root = document.getElementById('mwp-submit-manuscript');
  var submissionsRoot = document.getElementById('mwp-submissions-page');
  var accountRoot = document.getElementById('mwp-account-page');
  var activeRoot = root || submissionsRoot || accountRoot;
  if (!activeRoot) return;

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
      '<div id="mwp-sub-list"><p class="mwp-submit-muted">Loading your submissions\u2026</p></div>';

    var listEl = document.getElementById('mwp-sub-list');
    var db = firebase.firestore();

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
          renderSubmissionsList(listEl, docs);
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
          '<dl class="mwp-account-details">' +
          rowsHtml +
          '</dl>' +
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
