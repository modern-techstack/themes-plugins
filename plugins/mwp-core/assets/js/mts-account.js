(function () {
  'use strict';

  var cfg = window.mtsAccountConfig || {};
  var listeners = [];
  var firebaseAuth = null;
  var initPromise = null;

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

  function hasEntitlement(slug) {
    if (!slug) return false;
    if (
      state.role === 'pro' ||
      state.role === 'admin' ||
      state.role === 'superadmin'
    ) {
      return true;
    }
    if (slug === 'pro') {
      return Boolean(state.entitlements && state.entitlements.pro === true);
    }
    if (state.role === 'member' || state.role === 'viewer') {
      return true;
    }
    return Boolean(state.entitlements && state.entitlements[slug] === true);
  }

  function applyDomGates() {
    var gated = document.querySelectorAll('[data-mts-gate]');
    gated.forEach(function (el) {
      var slug = el.getAttribute('data-mts-gate');
      var unlocked = hasEntitlement(slug);
      var lockEl = el.querySelector('[data-mts-lock]');
      var bodyEl = el.querySelector('[data-mts-unlocked]');
      if (lockEl) lockEl.hidden = unlocked;
      if (bodyEl) bodyEl.hidden = !unlocked;
    });

    var buyButtons = document.querySelectorAll('[data-mts-buy]');
    buyButtons.forEach(function (btn) {
      var slug = btn.getAttribute('data-mts-buy');
      if (hasEntitlement(slug)) {
        btn.textContent = btn.getAttribute('data-mts-owned-label') || 'Unlocked';
        btn.disabled = true;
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
          });
        }
        firebaseAuth = window.firebase.auth();
        firebaseAuth.onAuthStateChanged(function (user) {
          state.user = user;
          if (!user) {
            state.role = 'customer';
            state.entitlements = {};
            state.hasBillingProfile = false;
            state.loading = false;
            notify();
            return;
          }
          refreshEntitlements().finally(function () {
            state.loading = false;
            notify();
          });
        });
        return firebaseAuth;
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

  function signIn() {
    return ensureAuth().then(function (auth) {
      if (!auth) {
        window.location.href = (cfg.loginUrl || 'https://modern-techstack.pro/login') + '?redirect=' + encodeURIComponent(window.location.href);
        return null;
      }
      var provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      return auth.signInWithPopup(provider);
    });
  }

  function signOut() {
    if (!firebaseAuth) return Promise.resolve();
    return firebaseAuth.signOut();
  }

  function buyProduct(productSlug, opts) {
    opts = opts || {};
    var currentUrl = window.location.href.split('#')[0];
    var checkoutBase = cfg.checkoutPageUrl || 'https://modern-techstack.pro/checkout';
    var params = new URLSearchParams();
    params.set('product', productSlug);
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
    var originalText = target.textContent;
    target.disabled = true;
    target.textContent = 'Redirecting...';
    buyProduct(slug).catch(function (err) {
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
    signIn: signIn,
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
