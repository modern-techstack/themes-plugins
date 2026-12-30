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
    <section class="mpw-section mpw-section--light" style="padding:3rem 0 4rem;" aria-labelledby="mpw-account-heading">
      <div class="mpw-container" style="max-width:460px;">
        <div id="mpw-account-root" style="background:#ffffff;border:1px solid #dcdcde;border-radius:10px;padding:2rem;box-shadow:0 2px 10px rgba(0,0,0,0.04);">
          <div data-mpw-account-loading>
            <h1 id="mpw-account-heading" style="margin:0 0 0.5rem;font-size:1.5rem;">Account</h1>
            <p style="margin:0;color:#50575e;">Checking authentication&#8230;</p>
          </div>

          <div data-mpw-account-signed-out hidden>
            <h1 id="mpw-account-heading" style="margin:0 0 0.4rem;font-size:1.5rem;" data-mpw-auth-title>Sign in</h1>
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

          <div data-mpw-account-signed-in hidden>
            <div style="display:flex;align-items:center;gap:0.9rem;margin-bottom:1.25rem;">
              <img data-mpw-user-avatar alt="" referrerpolicy="no-referrer" hidden style="width:48px;height:48px;border-radius:9999px;object-fit:cover;border:1px solid #dcdcde;" />
              <span data-mpw-user-initial aria-hidden="true" style="width:48px;height:48px;border-radius:9999px;background:#1e1e1e;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:1.1rem;">U</span>
              <div style="min-width:0;">
                <h1 style="margin:0;font-size:1.25rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" data-mpw-user-name>Account</h1>
                <p style="margin:0.15rem 0 0;color:#50575e;font-size:0.875rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" data-mpw-user-email></p>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:0.6rem;">
              <button type="button" class="mpw-btn mpw-btn--outline-dark" style="width:100%;justify-content:center;" data-mpw-portal-btn>Manage billing</button>
              <button type="button" class="mpw-btn mpw-btn--outline-dark" style="width:100%;justify-content:center;" data-mpw-signout-btn>Sign out</button>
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
  var portalBtn = root.querySelector('[data-mpw-portal-btn]');
  var signoutBtn = root.querySelector('[data-mpw-signout-btn]');

  var mode = 'signin';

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
      if (window.mtsAccount && window.mtsAccount.openBillingPortal) {
        window.mtsAccount.openBillingPortal(window.location.href);
      }
    });
  }

  if (signoutBtn) {
    signoutBtn.addEventListener('click', function () {
      if (window.mtsAccount && window.mtsAccount.signOut) {
        window.mtsAccount.signOut();
      }
    });
  }

  function sync(state) {
    var loading = Boolean(state && state.loading);
    var user = state && state.user ? state.user : null;
    if (loadingEl) loadingEl.hidden = !loading;
    if (outEl) outEl.hidden = loading || Boolean(user);
    if (inEl) inEl.hidden = loading || !user;
    if (!user) return;
    var displayName = user.displayName ? user.displayName.trim() : '';
    var email = user.email ? user.email.trim() : '';
    if (nameEl) nameEl.textContent = displayName || email || 'Account';
    if (emailTextEl) emailTextEl.textContent = email && email !== displayName ? email : '';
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
