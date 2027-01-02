<?php

declare(strict_types=1);

namespace ModernWordPress\FirebaseAuth;

use ModernWordPress\FirebaseAuth\Admin\SettingsController;

/**
 * Main plugin orchestrator for Firebase Auth.
 */
final class Plugin
{
    public const SHORTCODE = 'mwp_firebase_account';

    private static ?self $instance = null;

    public static function instance(): self
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    private function __construct()
    {
        $this->init();
    }

    private function init(): void
    {
        SettingsController::register();

        add_shortcode(self::SHORTCODE, [$this, 'renderShortcode']);
        add_action('wp_enqueue_scripts', [$this, 'registerAssets']);
        add_action('wp_enqueue_scripts', [$this, 'enqueueFabAssets'], 20);
        add_action('wp_footer', [$this, 'renderFab'], 21);
    }

    /**
     * Ensure the dedicated /account/ WordPress page exists and is published.
     */
    public static function ensureAccountPage(): void
    {
        $settings = SettingsController::getSettings();
        $slug = $settings['account_slug'] ?: 'account';

        $existing = get_page_by_path($slug, OBJECT, 'page');
        if ($existing instanceof \WP_Post) {
            if ($existing->post_status !== 'publish') {
                wp_update_post([
                    'ID'          => $existing->ID,
                    'post_status' => 'publish',
                ]);
            }
            return;
        }

        wp_insert_post([
            'post_type'    => 'page',
            'post_status'  => 'publish',
            'post_title'   => __('Account', 'mwp-firebase-auth'),
            'post_name'    => $slug,
            'post_content' => '<!-- wp:shortcode -->[' . self::SHORTCODE . ']<!-- /wp:shortcode -->',
        ]);
    }

    public function registerAssets(): void
    {
        $cssPath = MWP_FIREBASE_AUTH_DIR . 'assets/css/firebase-auth.css';
        wp_register_style(
            'mwp-firebase-auth',
            MWP_FIREBASE_AUTH_URL . 'assets/css/firebase-auth.css',
            [],
            file_exists($cssPath) ? (string) filemtime($cssPath) : MWP_FIREBASE_AUTH_VERSION
        );

        $jsPath = MWP_FIREBASE_AUTH_DIR . 'assets/js/firebase-auth.js';
        $deps = wp_script_is('mwp-mts-account', 'registered') ? ['mwp-mts-account'] : [];
        wp_register_script(
            'mwp-firebase-auth',
            MWP_FIREBASE_AUTH_URL . 'assets/js/firebase-auth.js',
            $deps,
            file_exists($jsPath) ? (string) filemtime($jsPath) : MWP_FIREBASE_AUTH_VERSION,
            ['in_footer' => true, 'strategy' => 'defer']
        );

        $bundlePath = MWP_FIREBASE_AUTH_DIR . 'dist/modern-auth.min.js';
        if (file_exists($bundlePath)) {
            wp_register_script(
                'mwp-modern-auth',
                MWP_FIREBASE_AUTH_URL . 'dist/modern-auth.min.js',
                $deps,
                (string) filemtime($bundlePath),
                ['in_footer' => true, 'strategy' => 'defer']
            );
        }
    }

    public function enqueueFabAssets(): void
    {
        if (is_admin()) {
            return;
        }
        if (wp_script_is('mwp-modern-auth', 'registered')) {
            wp_enqueue_script('mwp-modern-auth');
        }
    }

    public function renderFab(): void
    {
        if (is_admin() || !wp_script_is('mwp-modern-auth', 'enqueued')) {
            return;
        }

        $settings = SettingsController::getSettings();
        $accountSlug = $settings['account_slug'] ?: 'account';
        $accountUrl = home_url('/' . ltrim($accountSlug, '/') . '/');
        $apiKey = defined('MWP_FIREBASE_API_KEY') ? (string) MWP_FIREBASE_API_KEY : (string) getenv('MWP_FIREBASE_API_KEY');
        $apiKey = (string) apply_filters('mwp_firebase_api_key', $apiKey);
        $flashMenuEnabled = (bool) apply_filters('mwp_modern_auth_flash_menu', false);
        $flashMenuOpen = (bool) apply_filters('mwp_modern_auth_flash_menu_open', false);
        $position = (string) apply_filters('mwp_modern_auth_position', 'bottom-right');
        ?>
        <modern-auth
            position="<?php echo esc_attr($position); ?>"
            account-url="<?php echo esc_url($accountUrl); ?>"
            enable-email="<?php echo $settings['enable_email'] === '1' ? 'true' : 'false'; ?>"
            enable-google="<?php echo $settings['enable_google'] === '1' ? 'true' : 'false'; ?>"
            enable-github="<?php echo $settings['enable_github'] === '1' ? 'true' : 'false'; ?>"
            flash-menu="<?php echo $flashMenuEnabled ? 'true' : 'false'; ?>"
            flash-menu-open="<?php echo $flashMenuOpen ? 'true' : 'false'; ?>"
            api-key="<?php echo esc_attr($apiKey); ?>"
            auth-domain="goldlabel-pr0.firebaseapp.com"
            project-id="goldlabel-pr0"
            storage-bucket="goldlabel-pr0.firebasestorage.app"
            provision-url="https://us-central1-goldlabel-pr0.cloudfunctions.net/provisionUserAccount"
        ></modern-auth>
        <?php
    }

    /**
     * Render the [mwp_firebase_account] shortcode.
     */
    public function renderShortcode(): string
    {
        wp_enqueue_style('mwp-firebase-auth');
        wp_enqueue_script('mwp-firebase-auth');

        $settings = SettingsController::getSettings();
        $enableEmail = $settings['enable_email'] === '1';
        $enableGoogle = $settings['enable_google'] === '1';
        $enableGithub = $settings['enable_github'] === '1';

        ob_start();
        ?>
        <section class="mwp-fb-auth" data-mwp-firebase-auth aria-label="<?php esc_attr_e('Firebase Account', 'mwp-firebase-auth'); ?>">
            <div class="mwp-fb-auth__card">
                <div class="mwp-fb-auth__loading" data-fb-loading>
                    <p><?php esc_html_e('Checking account status…', 'mwp-firebase-auth'); ?></p>
                </div>

                <div class="mwp-fb-auth__signed-out" data-fb-signed-out hidden>
                    <header class="mwp-fb-auth__header">
                        <h2 class="mwp-fb-auth__title" data-fb-heading><?php esc_html_e('Sign in', 'mwp-firebase-auth'); ?></h2>
                        <p class="mwp-fb-auth__subtitle" data-fb-subtitle><?php esc_html_e('Access your account with Email, Google, or GitHub.', 'mwp-firebase-auth'); ?></p>
                    </header>

                    <div class="mwp-fb-auth__alert" data-fb-alert role="alert" hidden></div>

                    <?php if ($enableEmail) : ?>
                        <div class="mwp-fb-auth__tabs" role="tablist" aria-label="<?php esc_attr_e('Authentication mode', 'mwp-firebase-auth'); ?>">
                            <button type="button" role="tab" class="mwp-fb-auth__tab is-active" data-fb-mode="signin" aria-selected="true">
                                <?php esc_html_e('Sign in', 'mwp-firebase-auth'); ?>
                            </button>
                            <button type="button" role="tab" class="mwp-fb-auth__tab" data-fb-mode="signup" aria-selected="false">
                                <?php esc_html_e('Create account', 'mwp-firebase-auth'); ?>
                            </button>
                            <button type="button" role="tab" class="mwp-fb-auth__tab" data-fb-mode="reset" aria-selected="false">
                                <?php esc_html_e('Reset password', 'mwp-firebase-auth'); ?>
                            </button>
                        </div>

                        <form class="mwp-fb-auth__form" data-fb-form novalidate>
                            <div class="mwp-fb-auth__field">
                                <label for="mwp-fb-email"><?php esc_html_e('Email address', 'mwp-firebase-auth'); ?></label>
                                <input id="mwp-fb-email" name="email" type="email" autocomplete="email" required />
                            </div>

                            <div class="mwp-fb-auth__field" data-fb-password-wrap>
                                <label for="mwp-fb-password"><?php esc_html_e('Password', 'mwp-firebase-auth'); ?></label>
                                <input id="mwp-fb-password" name="password" type="password" autocomplete="current-password" minlength="6" required />
                            </div>

                            <button type="submit" class="mwp-fb-auth__btn mwp-fb-auth__btn--primary" data-fb-submit>
                                <?php esc_html_e('Sign in', 'mwp-firebase-auth'); ?>
                            </button>
                        </form>
                    <?php endif; ?>

                    <?php if ($enableEmail && ($enableGoogle || $enableGithub)) : ?>
                        <div class="mwp-fb-auth__divider"><span><?php esc_html_e('or', 'mwp-firebase-auth'); ?></span></div>
                    <?php endif; ?>

                    <?php if ($enableGoogle || $enableGithub) : ?>
                        <div class="mwp-fb-auth__providers">
                            <?php if ($enableGoogle) : ?>
                                <button type="button" class="mwp-fb-auth__btn mwp-fb-auth__btn--provider" data-fb-google>
                                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
                                        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
                                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
                                    </svg>
                                    <span><?php esc_html_e('Continue with Google', 'mwp-firebase-auth'); ?></span>
                                </button>
                            <?php endif; ?>

                            <?php if ($enableGithub) : ?>
                                <button type="button" class="mwp-fb-auth__btn mwp-fb-auth__btn--provider" data-fb-github>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
                                    </svg>
                                    <span><?php esc_html_e('Continue with GitHub', 'mwp-firebase-auth'); ?></span>
                                </button>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>
                </div>

                <div class="mwp-fb-auth__signed-in" data-fb-signed-in hidden>
                    <div class="mwp-fb-auth__profile">
                        <div class="mwp-fb-auth__avatar" data-fb-avatar aria-hidden="true"></div>
                        <div class="mwp-fb-auth__identity">
                            <h2 class="mwp-fb-auth__name" data-fb-name></h2>
                            <p class="mwp-fb-auth__email" data-fb-email></p>
                        </div>
                    </div>

                    <div class="mwp-fb-auth__actions">
                        <button type="button" class="mwp-fb-auth__btn mwp-fb-auth__btn--secondary" data-fb-signout>
                            <?php esc_html_e('Sign out', 'mwp-firebase-auth'); ?>
                        </button>
                    </div>
                </div>
            </div>
        </section>
        <?php
        return (string) ob_get_clean();
    }
}
