(() => {
  'use strict';

  const initRoot = (root) => {
    const loadingEl = root.querySelector('[data-fb-loading]');
    const signedOutEl = root.querySelector('[data-fb-signed-out]');
    const signedInEl = root.querySelector('[data-fb-signed-in]');
    const alertEl = root.querySelector('[data-fb-alert]');
    const headingEl = root.querySelector('[data-fb-heading]');
    const formEl = root.querySelector('[data-fb-form]');
    const emailInput = root.querySelector('#mwp-fb-email');
    const passWrap = root.querySelector('[data-fb-password-wrap]');
    const passInput = root.querySelector('#mwp-fb-password');
    const submitBtn = root.querySelector('[data-fb-submit]');
    const googleBtn = root.querySelector('[data-fb-google]');
    const githubBtn = root.querySelector('[data-fb-github]');
    const signoutBtn = root.querySelector('[data-fb-signout]');
    const avatarEl = root.querySelector('[data-fb-avatar]');
    const nameEl = root.querySelector('[data-fb-name]');
    const emailTextEl = root.querySelector('[data-fb-email]');
    const tabBtns = root.querySelectorAll('[data-fb-mode]');

    let mode = 'signin';

    const showAlert = (message, isSuccess = false) => {
      if (!alertEl) return;
      if (!message) {
        alertEl.hidden = true;
        alertEl.textContent = '';
        alertEl.classList.remove('is-success');
        return;
      }
      alertEl.hidden = false;
      alertEl.textContent = message;
      alertEl.classList.toggle('is-success', Boolean(isSuccess));
    };

    const setMode = (nextMode) => {
      mode = nextMode;
      showAlert('');
      tabBtns.forEach((btn) => {
        const active = btn.getAttribute('data-fb-mode') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (passWrap && passInput) {
        const isReset = mode === 'reset';
        passWrap.hidden = isReset;
        passInput.required = !isReset;
        passInput.setAttribute(
          'autocomplete',
          mode === 'signup' ? 'new-password' : 'current-password'
        );
      }

      if (headingEl) {
        headingEl.textContent =
          mode === 'signup'
            ? 'Create account'
            : mode === 'reset'
              ? 'Reset password'
              : 'Sign in';
      }

      if (submitBtn) {
        submitBtn.textContent =
          mode === 'signup'
            ? 'Create account'
            : mode === 'reset'
              ? 'Send reset email'
              : 'Sign in';
      }
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-fb-mode') || 'signin';
        setMode(next);
      });
    });

    if (formEl) {
      formEl.addEventListener('submit', (event) => {
        event.preventDefault();
        showAlert('');

        if (!window.mtsAccount) {
          showAlert('Firebase Auth service is unavailable.');
          return;
        }

        const email = emailInput ? emailInput.value.trim() : '';
        const password = passInput ? passInput.value : '';

        if (!email) {
          showAlert('Please enter your email address.');
          return;
        }
        if (mode !== 'reset' && password.length < 6) {
          showAlert('Password must be at least 6 characters.');
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
        }

        let promise;
        if (mode === 'reset') {
          promise = window.mtsAccount.resetPassword(email).then(() => {
            showAlert('Password reset email sent. Check your inbox.', true);
          });
        } else if (mode === 'signup') {
          promise = window.mtsAccount.signUpWithEmail(email, password);
        } else {
          promise = window.mtsAccount.signInWithEmail(email, password);
        }

        Promise.resolve(promise)
          .catch((err) => {
            showAlert((err && err.message) || 'Authentication failed.');
          })
          .finally(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
            }
          });
      });
    }

    const bindProvider = (btn, getAction, fallbackMsg) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        showAlert('');
        const action = getAction();
        if (!action) {
          showAlert('Firebase Auth service is unavailable.');
          return;
        }
        btn.disabled = true;
        Promise.resolve(action())
          .catch((err) => {
            showAlert((err && err.message) || fallbackMsg);
          })
          .finally(() => {
            btn.disabled = false;
          });
      });
    };

    bindProvider(googleBtn, () => window.mtsAccount && window.mtsAccount.signIn, 'Google sign-in failed.');
    bindProvider(githubBtn, () => window.mtsAccount && window.mtsAccount.signInWithGithub, 'GitHub sign-in failed.');

    if (signoutBtn) {
      signoutBtn.addEventListener('click', () => {
        if (!window.mtsAccount || !window.mtsAccount.signOut) return;
        signoutBtn.disabled = true;
        Promise.resolve(window.mtsAccount.signOut()).finally(() => {
          signoutBtn.disabled = false;
        });
      });
    }

    const renderState = (state) => {
      const loading = Boolean(state && state.loading);
      const user = state && state.user ? state.user : null;

      if (loadingEl) loadingEl.hidden = !loading;
      if (signedOutEl) signedOutEl.hidden = loading || Boolean(user);
      if (signedInEl) signedInEl.hidden = loading || !user;

      if (user) {
        const displayName = user.displayName || user.email || 'Account';
        if (nameEl) nameEl.textContent = displayName;
        if (emailTextEl) emailTextEl.textContent = user.email || '';
        if (avatarEl) {
          avatarEl.innerHTML = '';
          if (user.photoURL) {
            const img = document.createElement('img');
            img.src = user.photoURL;
            img.alt = '';
            avatarEl.appendChild(img);
          } else {
            avatarEl.textContent = displayName.charAt(0).toUpperCase();
          }
        }
      }
    };

    if (window.mtsAccount && window.mtsAccount.onChange) {
      window.mtsAccount.onChange(renderState);
    } else {
      renderState({ loading: false, user: null });
      showAlert('Firebase Auth service (mwp-core) is not active.');
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-mwp-firebase-auth]').forEach(initRoot);
  });
})();
