(function () {
  'use strict';

  var cfg = window.mtsAccountConfig || {};
  var listeners = [];
  var firebaseAuth = null;
  var initPromise = null;
  var pendingCustomToken = null;
  var provisionedUid = null;
  var lastSyncedTelemetryUid = null;
  var DEFAULT_PROVISION_URL = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/provisionUserAccount';

  function syncTelemetryUid(uid) {
    var nextUid = uid || null;
    if (window.__MTS_TELEMETRY__) {
      if (nextUid) {
        window.__MTS_TELEMETRY__.uid = nextUid;
      } else {
        delete window.__MTS_TELEMETRY__.uid;
      }
    }
    var client = window.__MTS_TELEMETRY_CLIENT__;
    if (client && typeof client.setUid === 'function') {
      client.setUid(nextUid);
      if (nextUid && lastSyncedTelemetryUid !== nextUid) {
        lastSyncedTelemetryUid = nextUid;
        if (typeof client.track === 'function') {
          client.track('session_uid_linked');
        }
        if (typeof client.flush === 'function') {
          client.flush();
        }
      } else if (!nextUid) {
        lastSyncedTelemetryUid = null;
      }
    }
  }

  function consumeUrlHandoffToken() {
    if (!window.location || !window.location.hash) return null;
    var hash = window.location.hash.replace(/^#/, '');
    if (!hash) return null;
    var params = new URLSearchParams(hash);
    var token = params.get('mts_token');
    if (!token) return null;
    params.delete('mts_token');
    var remaining = params.toString();
    if (window.history && window.history.replaceState) {
      var cleanUrl = window.location.pathname + window.location.search + (remaining ? '#' + remaining : '');
      window.history.replaceState({}, '', cleanUrl);
    }
    return token;
  }

  pendingCustomToken = consumeUrlHandoffToken();

  var state = {
    loading: true,
    user: null,
    role: 'customer',
    entitlements: {},
    hasBillingProfile: false,
  };

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(state);
      } catch (_e) {
        // Ignore listener errors.
      }
    });
    applyDomGates();
  }

  var COURSE_BOOK_SLUGS = {
    'book-modern-flash': true,
    'book-modern-wordpress': true,
  };

  function hasEntitlement(slug, excludeMembership, requiresCoder) {
    if (!slug) return false;
    var isExcluded = Boolean(excludeMembership) || Boolean(COURSE_BOOK_SLUGS[slug]);
    var needsCoder = Boolean(requiresCoder) || Boolean(COURSE_BOOK_SLUGS[slug]);
    if (needsCoder) {
      return state.role === 'coder' && Boolean(state.entitlements && state.entitlements[slug] === true);
    }
    if (state.role === 'admin' || state.role === 'superadmin') {
      return true;
    }
    if (state.entitlements && state.entitlements[slug] === true) {
      return true;
    }
    if (isExcluded) {
      return false;
    }
    if (
      state.role === 'pro' ||
      state.role === 'member' ||
      state.role === 'viewer'
    ) {
      return true;
    }
    return Boolean(
      state.entitlements &&
        (state.entitlements.pro === true || state.entitlements.membership === true)
    );
  }

  function applyDomGates() {
    var gated = document.querySelectorAll('[data-mts-gate]');
    gated.forEach(function (el) {
      var slug = el.getAttribute('data-mts-gate');
      var excludeMembership = el.getAttribute('data-mts-exclude-membership') === '1';
      var requiresCoder = el.getAttribute('data-mts-requires-coder') === '1';
      var unlocked = hasEntitlement(slug, excludeMembership, requiresCoder);
      var lockEl = el.querySelector('[data-mts-lock]');
      var bodyEl = el.querySelector('[data-mts-unlocked]');
      var unlockUrl = el.getAttribute('data-mts-unlock-url');

      if (!unlocked) {
        if (lockEl) {
          lockEl.hidden = false;
          lockEl.style.display = '';
        }
        if (bodyEl) {
          bodyEl.hidden = true;
          bodyEl.style.display = 'none';
        }
        return;
      }

      if (bodyEl && unlockUrl && !bodyEl.getAttribute('data-mts-loaded')) {
        if (bodyEl.getAttribute('data-mts-loading') === '1') {
          return;
        }
        bodyEl.setAttribute('data-mts-loading', '1');
        getIdToken()
          .then(function (token) {
            if (!token) {
              throw new Error('Missing auth token');
            }
            return fetch(unlockUrl, {
              method: 'GET',
              headers: { Authorization: 'Bearer ' + token },
            });
          })
          .then(function (res) {
            return res.ok ? res.json() : null;
          })
          .then(function (data) {
            bodyEl.removeAttribute('data-mts-loading');
            if (data && typeof data.html === 'string') {
              bodyEl.innerHTML = data.html;
              bodyEl.setAttribute('data-mts-loaded', '1');
              if (lockEl) {
                lockEl.hidden = true;
                lockEl.style.display = 'none';
              }
              bodyEl.hidden = false;
              bodyEl.style.display = '';
            }
          })
          .catch(function () {
            bodyEl.removeAttribute('data-mts-loading');
          });
        return;
      }

      if (lockEl) {
        lockEl.hidden = true;
        lockEl.style.display = 'none';
      }
      if (bodyEl) {
        bodyEl.hidden = false;
        bodyEl.style.display = '';
      }
    });

    var buyButtons = document.querySelectorAll('[data-mts-buy]');
    buyButtons.forEach(function (btn) {
      var slug = btn.getAttribute('data-mts-buy');
      var excludeMembership = btn.getAttribute('data-mts-exclude-membership') === '1';
      var requiresCoder = btn.getAttribute('data-mts-requires-coder') === '1';
      var owned = hasEntitlement(slug, excludeMembership, requiresCoder);
      btn.hidden = owned;
      btn.style.display = owned ? 'none' : '';
      var bar = btn.closest ? btn.closest('.mwp-book-purchase-bar') : null;
      if (bar && slug !== 'pro') {
        bar.hidden = owned;
        bar.style.display = owned ? 'none' : '';
      }
    });
  }

  function getVisitorId() {
    if (window.__mtsVisitorId) return String(window.__mtsVisitorId);
    try {
      return window.localStorage.getItem('mts_visitor_id') || '';
    } catch (_e) {
      return '';
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function ensureAuth() {
    if (initPromise) return initPromise;
    if (!cfg.apiKey) {
      state.loading = false;
      notify();
      return Promise.resolve(null);
    }

    initPromise = Promise.all([
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-app-compat.js'),
      loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-auth-compat.js'),
    ])
      .then(function () {
        if (!window.firebase) return null;
        if (!window.firebase.apps.length) {
          window.firebase.initializeApp({
            apiKey: cfg.apiKey,
            authDomain: cfg.authDomain || 'goldlabel-pr0.firebaseapp.com',
            projectId: cfg.projectId || 'goldlabel-pr0',
            storageBucket: cfg.storageBucket || 'goldlabel-pr0.firebasestorage.app',
          });
        }
        firebaseAuth = window.firebase.auth();
        var tokenHandoff = pendingCustomToken
          ? firebaseAuth.signInWithCustomToken(pendingCustomToken).catch(function () {
              return null;
            })
          : Promise.resolve(null);
        pendingCustomToken = null;

        return tokenHandoff.then(function () {
          firebaseAuth.onAuthStateChanged(function (user) {
            state.user = user;
            if (!user) {
              provisionedUid = null;
              syncTelemetryUid(null);
              state.role = 'customer';
              state.entitlements = {};
              state.hasBillingProfile = false;
              state.loading = false;
              notify();
              return;
            }
            syncTelemetryUid(user.uid);
            ensureProvisioned(user)
              .then(function () {
                return refreshEntitlements();
              })
              .finally(function () {
                state.loading = false;
                notify();
              });
          });
          return firebaseAuth;
        });
      })
      .catch(function () {
        state.loading = false;
        notify();
        return null;
      });

    return initPromise;
  }

  function getIdToken() {
    if (!firebaseAuth || !firebaseAuth.currentUser) {
      return Promise.resolve(null);
    }
    return firebaseAuth.currentUser.getIdToken();
  }

  function provisionAccount(user) {
    if (!user || typeof user.getIdToken !== 'function') {
      return Promise.resolve(null);
    }
    var provisionUrl = cfg.provisionUrl || DEFAULT_PROVISION_URL;
    provisionedUid = user.uid;
    return user
      .getIdToken()
      .then(function (token) {
        if (!token) return null;
        return fetch(provisionUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
          },
        });
      })
      .then(function (res) {
        if (!res || !res.ok) return null;
        return user.getIdToken(true);
      })
      .catch(function () {
        return null;
      });
  }

  function ensureProvisioned(user) {
    if (!user || typeof user.getIdTokenResult !== 'function') {
      return Promise.resolve(null);
    }
    return user
      .getIdTokenResult()
      .then(function (tokenResult) {
        var claims = (tokenResult && tokenResult.claims) || {};
        var hasGithub = Array.isArray(user.providerData) && user.providerData.some(function (p) {
          return p && p.providerId === 'github.com';
        });
        var role = claims.role;
        var needsProvisioning =
          !role || (hasGithub && role !== 'coder' && role !== 'viewer' && role !== 'admin' && role !== 'superadmin');
        if (needsProvisioning && provisionedUid !== user.uid) {
          return provisionAccount(user);
        }
        return null;
      })
      .catch(function () {
        return null;
      });
  }

  function refreshEntitlements() {
    return getIdToken().then(function (token) {
      if (!token || !cfg.entitlementsUrl) return state;
      return fetch(cfg.entitlementsUrl, {
        method: 'GET',
        headers: { Authorization: 'Bearer ' + token },
      })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (data) {
          if (data) {
            state.role = data.role || 'customer';
            state.entitlements = data.entitlements || {};
            state.hasBillingProfile = Boolean(data.hasBillingProfile);
          }
          return state;
        })
        .catch(function () {
          return state;
        });
    });
  }

  function signInWithProvider(createProvider) {
    return ensureAuth().then(function (auth) {
      if (!auth) {
        window.location.href = (cfg.loginUrl || 'https://modern-techstack.pro/login') + '?redirect=' + encodeURIComponent(window.location.href);
        return null;
      }
      var provider = createProvider();
      return auth
        .signInWithPopup(provider)
        .then(function (cred) {
          if (cred && cred.user) {
            return provisionAccount(cred.user).then(function () {
              return cred;
            });
          }
          return cred;
        })
        .catch(function (err) {
          var code = err && err.code ? String(err.code) : '';
          if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
            return auth.signInWithRedirect(provider);
          }
          throw err;
        });
    });
  }

  function signIn() {
    return signInWithProvider(function () {
      var provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      return provider;
    });
  }

  function signInWithGithub() {
    return signInWithProvider(function () {
      return new window.firebase.auth.GithubAuthProvider();
    });
  }

  function signInWithEmail(email, password) {
    return ensureAuth().then(function (auth) {
      if (!auth) {
        return Promise.reject(new Error('Firebase Auth is not configured.'));
      }
      return auth.signInWithEmailAndPassword(email, password);
    });
  }

  function signUpWithEmail(email, password) {
    return ensureAuth().then(function (auth) {
      if (!auth) {
        return Promise.reject(new Error('Firebase Auth is not configured.'));
      }
      return auth.createUserWithEmailAndPassword(email, password).then(function (cred) {
        if (cred && cred.user && typeof cred.user.sendEmailVerification === 'function') {
          cred.user.sendEmailVerification().catch(function () {});
        }
        if (cred && cred.user) {
          return provisionAccount(cred.user).then(function () {
            return cred;
          });
        }
        return cred;
      });
    });
  }

  function signOut() {
    if (!firebaseAuth) return Promise.resolve();
    return firebaseAuth.signOut();
  }

  function resetPassword(email) {
    return ensureAuth().then(function (auth) {
      if (!auth) {
        return Promise.reject(new Error('Firebase Auth is not configured.'));
      }
      return auth.sendPasswordResetEmail(email);
    });
  }

  function buyProduct(productSlug, opts) {
    opts = opts || {};
    var currentUrl = window.location.href.split('#')[0];
    var checkoutBase = cfg.checkoutPageUrl || 'https://modern-techstack.pro/checkout';
    var params = new URLSearchParams();
    params.set('product', productSlug);
    var bookSlug = opts.book || (productSlug && productSlug.indexOf('book-') === 0 ? productSlug : '');
    if (bookSlug) {
      params.set('book', bookSlug);
    }
    params.set('property', cfg.property || 'modern-publishing');
    var visitorId = getVisitorId();
    if (visitorId) {
      params.set('visitorId', visitorId);
    }
    params.set('returnUrl', opts.cancelUrl || currentUrl);
    params.set(
      'successUrl',
      opts.successUrl ||
        currentUrl + (currentUrl.indexOf('?') === -1 ? '?checkout=success' : '&checkout=success')
    );
    window.location.href = checkoutBase + '?' + params.toString();
    return Promise.resolve();
  }

  function openBillingPortal(returnUrl) {
    return getIdToken().then(function (token) {
      if (!token) return signIn();
      return fetch(cfg.portalUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          returnUrl: returnUrl || window.location.href,
        }),
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (data && data.url) {
            window.location.href = data.url;
          }
        });
    });
  }

  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('[data-mts-buy]') : null;
    if (!target) return;
    e.preventDefault();
    var slug = target.getAttribute('data-mts-buy');
    if (!slug) return;
    var bookAttr = target.getAttribute('data-mts-book') || '';
    var originalText = target.textContent;
    target.disabled = true;
    target.textContent = 'Redirecting...';
    buyProduct(slug, bookAttr ? { book: bookAttr } : {}).catch(function (err) {
      target.disabled = false;
      target.textContent = originalText;
      // eslint-disable-next-line no-alert
      window.alert(err && err.message ? err.message : 'Unable to start checkout.');
    });
  });

  window.mtsAccount = {
    getState: function () {
      return state;
    },
    onChange: function (cb) {
      listeners.push(cb);
      cb(state);
    },
    hasEntitlement: hasEntitlement,
    getIdToken: getIdToken,
    signIn: signIn,
    signInWithGithub: signInWithGithub,
    signInWithEmail: signInWithEmail,
    signUpWithEmail: signUpWithEmail,
    resetPassword: resetPassword,
    signOut: signOut,
    buyProduct: buyProduct,
    openBillingPortal: openBillingPortal,
    refreshEntitlements: refreshEntitlements,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      ensureAuth();
      applyDomGates();
    });
  } else {
    ensureAuth();
    applyDomGates();
  }
})();
