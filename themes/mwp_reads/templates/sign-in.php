<?php
/**
 * Dedicated sign-in and account creation page (/sign-in/).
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
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="wp-site-blocks">
  <?php echo $header_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

  <main id="main-content" tabindex="-1">
    <div style="max-width:480px;margin:2rem auto;padding:0 1rem;">
      <section class="reads-panel" style="padding:1.75rem;" data-mts-signin-page aria-label="Modern Account">
        <div class="reads-signin-dialog__head">
          <h1 class="reads-book-hero__title" style="margin:0;font-size:1.625rem;" data-mts-dialog-title>Sign in</h1>
        </div>

        <div data-mts-signed-out-view>
          <p class="reads-signin-dialog__copy" data-mts-dialog-copy>Sign in with your Modern account to read purchased books or submit a manuscript.</p>
          <form class="reads-signin-form" data-mts-email-form>
            <label class="reads-signin-form__label" for="mts-signin-email">Email</label>
            <input id="mts-signin-email" class="reads-signin-form__input" type="email" name="email" required autocomplete="email" />
            <label class="reads-signin-form__label" for="mts-signin-password">Password</label>
            <div class="reads-password-wrap">
              <input id="mts-signin-password" class="reads-signin-form__input" type="password" name="password" required minlength="6" autocomplete="current-password" />
              <button type="button" class="reads-password-toggle" data-mts-password-toggle aria-label="Show password" aria-pressed="false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <p class="reads-signin-form__error" data-mts-signin-error hidden></p>
            <button type="submit" class="reads-btn reads-btn--primary" style="width:100%;justify-content:center;" data-mts-email-submit>Sign in</button>
          </form>
          <div class="reads-signin-dialog__divider"><span>or</span></div>
          <div style="display:flex;flex-direction:column;gap:0.6rem;">
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-google-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Continue with Google</span>
            </button>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-github-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>
              <span>Continue with GitHub</span>
            </button>
          </div>
          <p class="reads-signin-dialog__foot">
            <span data-mts-mode-prompt>New to Modern Publishing?</span>
            <button type="button" class="reads-signin-mode-btn" data-mts-mode-toggle>Create an account</button>
          </p>
        </div>

        <div data-mts-signed-in-view hidden>
          <p class="reads-signin-dialog__copy">Signed in as <strong data-mts-user-email></strong></p>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            <a class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" href="/upload/"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><span>Upload</span></a>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-portal-btn>Manage billing &amp; library</button>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-signout-btn><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span>Sign out</span></button>
          </div>
        </div>
      </section>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
