<?php
/**
 * Firebase Auth sign-in and account overview page (/account/).
 */

$header_html = do_blocks('<!-- wp:template-part {"slug":"header","tagName":"div"} /-->');
$footer_html = do_blocks('<!-- wp:template-part {"slug":"footer","tagName":"div"} /-->');
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <?php wp_head(); ?>
</head>
<body <?php body_class('mpw-account-body'); ?>>
<?php wp_body_open(); ?>
<div class="wp-site-blocks">
  <?php echo $header_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

  <main id="main-content" tabindex="-1">
    <section class="mpw-section mpw-section--light mpw-account-section" aria-labelledby="mpw-account-heading">
      <div class="mpw-container" id="mpw-account-root">

        <div data-mpw-account-loading class="mpw-account-auth-wrap">
          <div class="mpw-account-auth-card">
            <h1 id="mpw-account-heading" style="margin:0 0 0.5rem;font-size:1.5rem;">Account</h1>
            <p style="margin:0;color:#50575e;">Checking authentication&#8230;</p>
          </div>
        </div>

        <div data-mpw-account-signed-out hidden class="mpw-account-auth-wrap">
          <div class="mpw-account-auth-card">
            <h1 style="margin:0 0 0.4rem;font-size:1.5rem;" data-mpw-auth-title>Sign in</h1>
            <p style="margin:0 0 1.25rem;color:#50575e;font-size:0.95rem;" data-mpw-auth-copy>Sign in with your Modern account.</p>

            <form data-mpw-email-form style="display:flex;flex-direction:column;gap:0.75rem;">
              <div>
                <label for="mpw-auth-email" style="display:block;font-size:0.875rem;font-weight:600;margin-bottom:0.25rem;">Email</label>
                <input id="mpw-auth-email" type="email" name="email" required autocomplete="email" style="width:100%;padding:0.55rem 0.75rem;border:1px solid #8c8f94;border-radius:6px;font-size:0.95rem;box-sizing:border-box;" />
              </div>
              <div>
                <label for="mpw-auth-password" style="display:block;font-size:0.875rem;font-weight:600;margin-bottom:0.25rem;">Password</label>
                <input id="mpw-auth-password" type="password" name="password" required minlength="6" autocomplete="current-password" style="width:100%;padding:0.55rem 0.75rem;border:1px solid #8c8f94;border-radius:6px;font-size:0.95rem;box-sizing:border-box;" />
              </div>
              <p data-mpw-auth-error hidden style="margin:0;color:#b32d2e;font-size:0.875rem;font-weight:500;"></p>
              <button type="submit" class="mpw-btn mpw-btn--primary" style="width:100%;justify-content:center;" data-mpw-email-submit>Sign in</button>
            </form>

            <div style="display:flex;align-items:center;gap:0.75rem;margin:1.15rem 0;color:#646970;font-size:0.8125rem;">
              <span style="flex:1;height:1px;background:#dcdcde;"></span>
              <span>or</span>
              <span style="flex:1;height:1px;background:#dcdcde;"></span>
            </div>

            <div style="display:flex;flex-direction:column;gap:0.6rem;">
              <button type="button" class="mpw-btn mpw-btn--outline-dark" style="width:100%;justify-content:center;gap:0.5rem;" data-mpw-google-btn>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                <span>Continue with Google</span>
              </button>
              <button type="button" class="mpw-btn mpw-btn--outline-dark" style="width:100%;justify-content:center;gap:0.5rem;" data-mpw-github-btn>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>
                <span>Continue with GitHub</span>
              </button>
            </div>

            <p style="margin:1.15rem 0 0;text-align:center;font-size:0.875rem;color:#50575e;">
              <span data-mpw-mode-prompt>New to Modern WordPress?</span>
              <button type="button" data-mpw-mode-toggle style="background:none;border:0;padding:0 0 0 0.25rem;color:#3858e9;font-weight:600;cursor:pointer;font-size:inherit;">Create an account</button>
            </p>
          </div>
        </div>

        <div data-mpw-account-signed-in hidden>
          <header class="mpw-account-page-header">
            <h1 class="mpw-account-page-title">Account</h1>
            <p class="mpw-account-page-lead">Manage your Modern WordPress profile, API key, access, and billing.</p>
          </header>

          <div class="mpw-account-grid">
            <div class="mpw-account-col">
              <section class="mpw-account-card" aria-labelledby="mpw-profile-heading">
                <div class="mpw-account-card__header">
                  <div>
                    <h2 id="mpw-profile-heading" class="mpw-account-card__title">Profile &amp; Identity</h2>
                    <p class="mpw-account-card__subtitle">Your public display details and role permissions.</p>
                  </div>
                  <div class="mpw-account-badges">
                    <span class="mpw-account-badge mpw-account-badge--emerald">Signed in</span>
                    <span class="mpw-account-badge" data-mpw-role-badge>Customer</span>
                  </div>
                </div>

                <div class="mpw-account-card__body">
                  <div class="mpw-account-profile-row">
                    <img data-mpw-user-avatar alt="" referrerpolicy="no-referrer" hidden class="mpw-account-avatar" />
                    <span data-mpw-user-initial aria-hidden="true" class="mpw-account-avatar-initial">U</span>
                    <div class="mpw-account-profile-meta">
                      <p class="mpw-account-profile-name" data-mpw-user-name>Modern Member</p>
                      <p class="mpw-account-profile-email" data-mpw-user-email hidden></p>
                    </div>
                  </div>

                  <dl class="mpw-account-kv-list">
                    <div class="mpw-account-kv-row">
                      <dt>Account role</dt>
                      <dd data-mpw-role-label>Customer</dd>
                    </div>
                    <div class="mpw-account-kv-row" data-mpw-email-row hidden>
                      <dt>Email address</dt>
                      <dd data-mpw-user-email-kv></dd>
                    </div>
                    <div class="mpw-account-kv-row">
                      <dt>Billing profile</dt>
                      <dd data-mpw-billing-status>None</dd>
                    </div>
                  </dl>

                  <p class="mpw-account-note" data-mpw-coder-note hidden>
                    Coder account active via GitHub: deeper technical guides, code sharing, and repository access are enabled.
                  </p>

                  <p class="mpw-account-status" data-mpw-portal-status hidden></p>
                </div>

                <div class="mpw-account-card__footer">
                  <div class="mpw-account-card__actions">
                    <button type="button" class="mpw-btn mpw-btn--outline-dark" data-mpw-portal-btn hidden>Manage Billing &amp; Receipts</button>
                  </div>
                  <button type="button" class="mpw-account-ghost-btn" data-mpw-signout-btn>Sign out</button>
                </div>
              </section>

              <section class="mpw-account-card" aria-labelledby="mpw-entitlements-heading" data-mpw-entitlements-card hidden>
                <div class="mpw-account-card__header">
                  <div>
                    <h2 id="mpw-entitlements-heading" class="mpw-account-card__title">Unlocked Access</h2>
                    <p class="mpw-account-card__subtitle">Products and memberships active on your account.</p>
                  </div>
                  <span class="mpw-account-badge mpw-account-badge--emerald" data-mpw-entitlements-count>0 active</span>
                </div>
                <div class="mpw-account-card__body">
                  <div class="mpw-account-badges" data-mpw-entitlements-list></div>
                </div>
              </section>

              <section class="mpw-account-card" aria-labelledby="mpw-orders-heading" data-mpw-orders-card hidden>
                <div class="mpw-account-card__header">
                  <div>
                    <h2 id="mpw-orders-heading" class="mpw-account-card__title">Order History</h2>
                    <p class="mpw-account-card__subtitle">Recent purchases and receipts.</p>
                  </div>
                </div>
                <div class="mpw-account-card__body">
                  <div class="mpw-account-orders" data-mpw-orders-list></div>
                </div>
              </section>
            </div>

            <div class="mpw-account-col">
              <section class="mpw-account-card" aria-labelledby="mpw-apikey-heading">
                <div class="mpw-account-card__header">
                  <div>
                    <h2 id="mpw-apikey-heading" class="mpw-account-card__title">WordPress API Key</h2>
                    <p class="mpw-account-card__subtitle">Authenticate Modern WordPress plugins and CLI tools.</p>
                  </div>
                  <span class="mpw-account-badge" data-mpw-apikey-badge>Inactive</span>
                </div>

                <div class="mpw-account-card__body">
                  <div data-mpw-apikey-masked-wrap hidden>
                    <div class="mpw-account-token-box">
                      <code class="mpw-account-token-code" data-mpw-apikey-masked></code>
                    </div>
                    <p class="mpw-account-card__subtitle" style="margin:0.75rem 0 0;">
                      Full keys are only shown once at creation. Rotate your API key to generate a new key you can copy.
                    </p>
                  </div>

                  <div class="mpw-account-token-box" data-mpw-apikey-new-wrap hidden>
                    <code class="mpw-account-token-code" data-mpw-apikey-new></code>
                    <button type="button" class="mpw-btn mpw-btn--outline-dark" data-mpw-apikey-copy>Copy Key</button>
                  </div>

                  <p class="mpw-account-note" data-mpw-apikey-empty>
                    No active API key yet. Generate a free key to connect your WordPress sites.
                  </p>

                  <p class="mpw-account-status" data-mpw-apikey-status hidden></p>
                </div>

                <div class="mpw-account-card__footer">
                  <div class="mpw-account-card__actions">
                    <button type="button" class="mpw-btn mpw-btn--primary" data-mpw-apikey-issue>Generate Free API Key</button>
                    <button type="button" class="mpw-account-ghost-btn" data-mpw-apikey-revoke hidden>Revoke Key</button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

      </div>
    </section>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<script>
(function () {
  var root = document.getElementById('mpw-account-root');
  if (!root) return;

  var ISSUE_KEY_URL = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/issueApiKey';
  var REVOKE_KEY_URL = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/revokeApiKey';

  var loadingEl = root.querySelector('[data-mpw-account-loading]');
  var outEl = root.querySelector('[data-mpw-account-signed-out]');
  var inEl = root.querySelector('[data-mpw-account-signed-in]');
  var titleEl = root.querySelector('[data-mpw-auth-title]');
  var copyEl = root.querySelector('[data-mpw-auth-copy]');
  var formEl = root.querySelector('[data-mpw-email-form]');
  var emailInput = formEl ? formEl.querySelector('input[name="email"]') : null;
  var passInput = formEl ? formEl.querySelector('input[name="password"]') : null;
  var submitBtn = root.querySelector('[data-mpw-email-submit]');
  var errorEl = root.querySelector('[data-mpw-auth-error]');
  var googleBtn = root.querySelector('[data-mpw-google-btn]');
  var githubBtn = root.querySelector('[data-mpw-github-btn]');
  var modePrompt = root.querySelector('[data-mpw-mode-prompt]');
  var modeToggle = root.querySelector('[data-mpw-mode-toggle]');

  var avatarImg = root.querySelector('[data-mpw-user-avatar]');
  var initialEl = root.querySelector('[data-mpw-user-initial]');
  var nameEl = root.querySelector('[data-mpw-user-name]');
  var emailTextEl = root.querySelector('[data-mpw-user-email]');
  var emailRowEl = root.querySelector('[data-mpw-email-row]');
  var emailKvEl = root.querySelector('[data-mpw-user-email-kv]');
  var roleBadgeEl = root.querySelector('[data-mpw-role-badge]');
  var roleLabelEl = root.querySelector('[data-mpw-role-label]');
  var billingStatusEl = root.querySelector('[data-mpw-billing-status]');
  var coderNoteEl = root.querySelector('[data-mpw-coder-note]');
  var portalStatusEl = root.querySelector('[data-mpw-portal-status]');
  var portalBtn = root.querySelector('[data-mpw-portal-btn]');
  var signoutBtn = root.querySelector('[data-mpw-signout-btn]');

  var entitlementsCard = root.querySelector('[data-mpw-entitlements-card]');
  var entitlementsCount = root.querySelector('[data-mpw-entitlements-count]');
  var entitlementsList = root.querySelector('[data-mpw-entitlements-list]');

  var ordersCard = root.querySelector('[data-mpw-orders-card]');
  var ordersList = root.querySelector('[data-mpw-orders-list]');

  var apiKeyBadge = root.querySelector('[data-mpw-apikey-badge]');
  var apiKeyMaskedWrap = root.querySelector('[data-mpw-apikey-masked-wrap]');
  var apiKeyMasked = root.querySelector('[data-mpw-apikey-masked]');
  var apiKeyNewWrap = root.querySelector('[data-mpw-apikey-new-wrap]');
  var apiKeyNew = root.querySelector('[data-mpw-apikey-new]');
  var apiKeyCopyBtn = root.querySelector('[data-mpw-apikey-copy]');
  var apiKeyEmpty = root.querySelector('[data-mpw-apikey-empty]');
  var apiKeyStatusEl = root.querySelector('[data-mpw-apikey-status]');
  var apiKeyIssueBtn = root.querySelector('[data-mpw-apikey-issue]');
  var apiKeyRevokeBtn = root.querySelector('[data-mpw-apikey-revoke]');

  var mode = 'signin';
  var loadedUid = null;
  var firestorePromise = null;
  var apiKeyMeta = { active: false, prefix: null, last4: null };
  var newApiKey = null;
  var apiKeyBusy = false;

  function formatRoleLabel(role) {
    switch (role) {
      case 'superadmin': return 'Superadmin';
      case 'admin': return 'Admin';
      case 'viewer': return 'Viewer';
      case 'coder': return 'Coder';
      case 'member': return 'Member';
      default: return 'Customer';
    }
  }

  function setError(msg) {
    if (!errorEl) return;
    if (!msg) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    } else {
      errorEl.hidden = false;
      errorEl.textContent = msg;
    }
  }

  function setMode(next) {
    mode = next === 'signup' ? 'signup' : 'signin';
    if (titleEl) titleEl.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
    if (copyEl) copyEl.textContent = mode === 'signup' ? 'One account for all Modern sites.' : 'Sign in with your Modern account.';
    if (submitBtn) submitBtn.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
    if (passInput) passInput.setAttribute('autocomplete', mode === 'signup' ? 'new-password' : 'current-password');
    if (modePrompt) modePrompt.textContent = mode === 'signup' ? 'Already have an account?' : 'New to Modern WordPress?';
    if (modeToggle) modeToggle.textContent = mode === 'signup' ? 'Sign in' : 'Create an account';
    setError('');
  }

  function setBusy(busy) {
    if (submitBtn) submitBtn.disabled = busy;
    if (googleBtn) googleBtn.disabled = busy;
    if (githubBtn) githubBtn.disabled = busy;
  }

  function setApiKeyStatus(msg) {
    if (!apiKeyStatusEl) return;
    if (!msg) {
      apiKeyStatusEl.hidden = true;
      apiKeyStatusEl.textContent = '';
    } else {
      apiKeyStatusEl.hidden = false;
      apiKeyStatusEl.textContent = msg;
    }
  }

  function renderApiKey() {
    if (apiKeyBadge) {
      apiKeyBadge.textContent = apiKeyMeta.active ? 'Active' : 'Inactive';
      apiKeyBadge.classList.toggle('mpw-account-badge--emerald', apiKeyMeta.active);
    }
    var showMasked = Boolean(apiKeyMeta.active && apiKeyMeta.prefix && apiKeyMeta.last4 && !newApiKey);
    if (apiKeyMaskedWrap) apiKeyMaskedWrap.hidden = !showMasked;
    if (showMasked && apiKeyMasked) {
      apiKeyMasked.textContent = apiKeyMeta.prefix + '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022' + apiKeyMeta.last4;
    }
    if (apiKeyNewWrap) apiKeyNewWrap.hidden = !newApiKey;
    if (newApiKey && apiKeyNew) {
      apiKeyNew.textContent = newApiKey;
    }
    if (apiKeyEmpty) apiKeyEmpty.hidden = Boolean(apiKeyMeta.active || newApiKey);
    if (apiKeyIssueBtn) {
      apiKeyIssueBtn.textContent = apiKeyMeta.active ? 'Rotate API Key' : 'Generate Free API Key';
      apiKeyIssueBtn.disabled = apiKeyBusy;
    }
    if (apiKeyRevokeBtn) {
      apiKeyRevokeBtn.hidden = !apiKeyMeta.active;
      apiKeyRevokeBtn.disabled = apiKeyBusy;
    }
  }

  function renderEntitlements(entitlements) {
    var slugs = [];
    if (Array.isArray(entitlements)) {
      slugs = entitlements.filter(function (x) { return typeof x === 'string' && x; });
    } else if (entitlements && typeof entitlements === 'object') {
      Object.keys(entitlements).forEach(function (k) {
        if (entitlements[k] === true) slugs.push(k);
      });
    }
    if (!entitlementsCard || !entitlementsList) return;
    if (!slugs.length) {
      entitlementsCard.hidden = true;
      return;
    }
    entitlementsCard.hidden = false;
    if (entitlementsCount) {
      entitlementsCount.textContent = slugs.length + ' active';
    }
    entitlementsList.innerHTML = '';
    slugs.forEach(function (slug) {
      var badge = document.createElement('span');
      badge.className = 'mpw-account-badge mpw-account-badge--emerald';
      badge.textContent = slug;
      entitlementsList.appendChild(badge);
    });
  }

  function renderOrders(orders) {
    if (!ordersCard || !ordersList) return;
    if (!orders || !orders.length) {
      ordersCard.hidden = true;
      return;
    }
    ordersCard.hidden = false;
    ordersList.innerHTML = '';
    orders.forEach(function (o) {
      var row = document.createElement('div');
      row.className = 'mpw-account-order-row';

      var title = document.createElement('span');
      title.className = 'mpw-account-order-title';
      title.textContent = o.productSlug || 'Order';

      var meta = document.createElement('span');
      meta.className = 'mpw-account-order-meta';

      var amount = document.createElement('span');
      var cents = typeof o.amountCents === 'number' ? o.amountCents : 0;
      var currency = (o.currency || 'gbp').toUpperCase();
      amount.textContent = '\u00a3' + (cents / 100).toFixed(2) + ' ' + currency;

      var statusBadge = document.createElement('span');
      statusBadge.className = 'mpw-account-badge mpw-account-badge--emerald';
      statusBadge.textContent = o.status || 'paid';

      meta.appendChild(amount);
      meta.appendChild(statusBadge);
      row.appendChild(title);
      row.appendChild(meta);
      ordersList.appendChild(row);
    });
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

  function ensureFirestore() {
    if (firestorePromise) return firestorePromise;
    firestorePromise = loadScript('https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore-compat.js').then(function () {
      if (!window.firebase || typeof window.firebase.firestore !== 'function') {
        throw new Error('Firestore unavailable.');
      }
      return window.firebase.firestore();
    });
    return firestorePromise;
  }

  function loadUserDetails(uid) {
    if (!uid || loadedUid === uid) return;
    loadedUid = uid;
    ensureFirestore()
      .then(function (db) {
        db.collection('mts_users')
          .doc(uid)
          .get()
          .then(function (snap) {
            var data = snap && snap.exists ? snap.data() : null;
            if (!data) return;
            var hasBilling = typeof data.stripeCustomerId === 'string' && data.stripeCustomerId.length > 0;
            if (billingStatusEl) {
              billingStatusEl.textContent = hasBilling ? 'Connected via Stripe' : 'None';
            }
            if (portalBtn) {
              portalBtn.hidden = !hasBilling;
            }
            apiKeyMeta = {
              active: data.apiKeyActive === true,
              prefix: typeof data.apiKeyPrefix === 'string' ? data.apiKeyPrefix : null,
              last4: typeof data.apiKeyLast4 === 'string' ? data.apiKeyLast4 : null,
            };
            renderApiKey();
            if (data.entitlements) {
              renderEntitlements(data.entitlements);
            }
          })
          .catch(function () {});

        db.collection('mts_orders')
          .where('uid', '==', uid)
          .orderBy('createdAt', 'desc')
          .get()
          .then(function (snap) {
            var rows = [];
            snap.forEach(function (doc) {
              rows.push(doc.data() || {});
            });
            renderOrders(rows);
          })
          .catch(function () {});
      })
      .catch(function () {});
  }

  if (modeToggle) {
    modeToggle.addEventListener('click', function () {
      setMode(mode === 'signup' ? 'signin' : 'signup');
    });
  }

  if (formEl) {
    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!window.mtsAccount) {
        setError('Authentication is not ready.');
        return;
      }
      var email = emailInput ? emailInput.value.trim() : '';
      var pass = passInput ? passInput.value : '';
      if (!email || !pass) return;
      setError('');
      setBusy(true);
      if (submitBtn) submitBtn.textContent = mode === 'signup' ? 'Creating account\u2026' : 'Signing in\u2026';
      var action = mode === 'signup' && window.mtsAccount.signUpWithEmail
        ? window.mtsAccount.signUpWithEmail(email, pass)
        : window.mtsAccount.signInWithEmail(email, pass);
      action
        .catch(function (err) {
          setError(err && err.message ? err.message : 'Authentication failed.');
        })
        .finally(function () {
          setBusy(false);
          if (submitBtn) submitBtn.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
        });
    });
  }

  function bindProvider(btn, getFn, fallbackMsg) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (!window.mtsAccount || btn.disabled) return;
      var fn = getFn();
      if (typeof fn !== 'function') return;
      setError('');
      setBusy(true);
      fn()
        .catch(function (err) {
          setError(err && err.message ? err.message : fallbackMsg);
        })
        .finally(function () {
          setBusy(false);
        });
    });
  }

  bindProvider(googleBtn, function () { return window.mtsAccount && window.mtsAccount.signIn; }, 'Google sign-in failed.');
  bindProvider(githubBtn, function () { return window.mtsAccount && window.mtsAccount.signInWithGithub; }, 'GitHub sign-in failed.');

  if (portalBtn) {
    portalBtn.addEventListener('click', function () {
      if (!window.mtsAccount || !window.mtsAccount.openBillingPortal) return;
      if (portalStatusEl) {
        portalStatusEl.hidden = false;
        portalStatusEl.textContent = 'Opening billing portal\u2026';
      }
      window.mtsAccount.openBillingPortal(window.location.href).catch(function (err) {
        if (portalStatusEl) {
          portalStatusEl.hidden = false;
          portalStatusEl.textContent = err && err.message ? err.message : 'Unable to open billing portal.';
        }
      });
    });
  }

  if (signoutBtn) {
    signoutBtn.addEventListener('click', function () {
      if (window.mtsAccount && window.mtsAccount.signOut) {
        window.mtsAccount.signOut();
      }
    });
  }

  if (apiKeyIssueBtn) {
    apiKeyIssueBtn.addEventListener('click', function () {
      if (apiKeyBusy || !window.mtsAccount || !window.mtsAccount.getIdToken) return;
      apiKeyBusy = true;
      setApiKeyStatus('');
      renderApiKey();
      window.mtsAccount
        .getIdToken()
        .then(function (token) {
          if (!token) throw new Error('Authentication required.');
          return fetch(ISSUE_KEY_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + token,
            },
          });
        })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok || !result.data || !result.data.apiKey) {
            setApiKeyStatus((result.data && result.data.error) || 'Unable to generate API key.');
            return;
          }
          newApiKey = result.data.apiKey;
          apiKeyMeta = {
            active: true,
            prefix: result.data.prefix || null,
            last4: result.data.last4 || null,
          };
          setApiKeyStatus('New API key generated. Copy it now: it will not be shown again.');
        })
        .catch(function (err) {
          setApiKeyStatus(err && err.message ? err.message : 'Unable to generate API key.');
        })
        .finally(function () {
          apiKeyBusy = false;
          renderApiKey();
        });
    });
  }

  if (apiKeyRevokeBtn) {
    apiKeyRevokeBtn.addEventListener('click', function () {
      if (apiKeyBusy || !window.mtsAccount || !window.mtsAccount.getIdToken) return;
      apiKeyBusy = true;
      setApiKeyStatus('');
      renderApiKey();
      window.mtsAccount
        .getIdToken()
        .then(function (token) {
          if (!token) throw new Error('Authentication required.');
          return fetch(REVOKE_KEY_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + token,
            },
          });
        })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            setApiKeyStatus((result.data && result.data.error) || 'Unable to revoke API key.');
            return;
          }
          newApiKey = null;
          apiKeyMeta.active = false;
          setApiKeyStatus('API key revoked.');
        })
        .catch(function (err) {
          setApiKeyStatus(err && err.message ? err.message : 'Unable to revoke API key.');
        })
        .finally(function () {
          apiKeyBusy = false;
          renderApiKey();
        });
    });
  }

  if (apiKeyCopyBtn) {
    apiKeyCopyBtn.addEventListener('click', function () {
      if (!newApiKey) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(newApiKey)
          .then(function () {
            setApiKeyStatus('API key copied to clipboard.');
          })
          .catch(function () {
            setApiKeyStatus('Copy failed. Please select and copy the key manually.');
          });
      } else {
        setApiKeyStatus('Copy failed. Please select and copy the key manually.');
      }
    });
  }

  function sync(state) {
    var loading = Boolean(state && state.loading);
    var user = state && state.user ? state.user : null;
    if (loadingEl) loadingEl.hidden = !loading;
    if (outEl) outEl.hidden = loading || Boolean(user);
    if (inEl) inEl.hidden = loading || !user;
    if (!user) {
      loadedUid = null;
      newApiKey = null;
      apiKeyMeta = { active: false, prefix: null, last4: null };
      renderApiKey();
      renderEntitlements([]);
      renderOrders([]);
      return;
    }

    var displayName = user.displayName ? user.displayName.trim() : '';
    var email = user.email ? user.email.trim() : '';
    var role = (state && state.role) || 'customer';
    var roleText = formatRoleLabel(role);
    var hasBilling = Boolean(state && state.hasBillingProfile);

    if (nameEl) nameEl.textContent = displayName || email || 'Modern Member';
    if (emailTextEl) {
      emailTextEl.textContent = email && email !== displayName ? email : '';
      emailTextEl.hidden = !emailTextEl.textContent;
    }
    if (emailRowEl) emailRowEl.hidden = !email;
    if (emailKvEl) emailKvEl.textContent = email;

    if (roleBadgeEl) {
      roleBadgeEl.textContent = roleText;
      roleBadgeEl.classList.toggle('mpw-account-badge--emerald', role === 'coder' || role === 'admin' || role === 'superadmin');
    }
    if (roleLabelEl) roleLabelEl.textContent = roleText;
    if (billingStatusEl) billingStatusEl.textContent = hasBilling ? 'Connected via Stripe' : 'None';
    if (portalBtn) portalBtn.hidden = !hasBilling;
    if (coderNoteEl) coderNoteEl.hidden = !(role === 'coder' || role === 'admin' || role === 'superadmin');

    var photo = user.photoURL && /^https?:\/\//i.test(user.photoURL.trim()) ? user.photoURL.trim() : '';
    if (photo && avatarImg) {
      avatarImg.src = photo;
      avatarImg.hidden = false;
      if (initialEl) initialEl.hidden = true;
    } else {
      if (avatarImg) avatarImg.hidden = true;
      if (initialEl) {
        initialEl.hidden = false;
        initialEl.textContent = (displayName[0] || email[0] || 'U').toUpperCase();
      }
    }

    if (state && state.entitlements) {
      renderEntitlements(state.entitlements);
    }
    renderApiKey();
    loadUserDetails(user.uid);
  }

  if (window.mtsAccount && window.mtsAccount.onChange) {
    window.mtsAccount.onChange(sync);
  } else {
    sync({ loading: false, user: null });
  }
})();
</script>
<?php wp_footer(); ?>
</body>
</html>
