<?php

declare(strict_types=1);

namespace ModernWordPress\FirebaseAuth\Admin;

use ModernWordPress\FirebaseAuth\Plugin;

/**
 * Admin settings controller for Firebase Auth under the Modern WordPress menu.
 */
final class SettingsController
{
    public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';
    public const PAGE_SLUG = 'mwp-firebase-auth-settings';
    public const OPTION_GROUP = 'mwp_firebase_auth_options';
    public const OPTION_NAME = 'mwp_firebase_auth_settings';

    /**
     * @return array<string, string>
     */
    public static function getDefaults(): array
    {
        return [
            'account_slug'  => 'account',
            'enable_email'  => '1',
            'enable_google' => '1',
            'enable_github' => '1',
        ];
    }

    /**
     * @return array<string, string>
     */
    public static function getSettings(): array
    {
        $saved = get_option(self::OPTION_NAME, []);
        if (!is_array($saved)) {
            $saved = [];
        }
        return array_merge(self::getDefaults(), $saved);
    }

    public static function register(): void
    {
        $controller = new self();

        add_action('admin_menu', [$controller, 'registerMenu'], 20);
        add_action('admin_init', [$controller, 'registerSettings']);
        add_filter('plugin_action_links_' . plugin_basename(MWP_FIREBASE_AUTH_FILE), [$controller, 'addSettingsLink']);
    }

    /**
     * @param array<string, string> $links
     * @return array<string, string>
     */
    public function addSettingsLink(array $links): array
    {
        $settingsUrl = admin_url('admin.php?page=' . self::PAGE_SLUG);
        $settingsLink = sprintf(
            '<a href="%s">%s</a>',
            esc_url($settingsUrl),
            esc_html__('Settings', 'mwp-firebase-auth')
        );

        array_unshift($links, $settingsLink);
        return $links;
    }

    public function registerMenu(): void
    {
        global $submenu;

        $parentSlug = isset($submenu[self::PARENT_PAGE_SLUG]) ? self::PARENT_PAGE_SLUG : 'options-general.php';

        add_submenu_page(
            $parentSlug,
            __('Firebase Auth Settings', 'mwp-firebase-auth'),
            __('Firebase Auth', 'mwp-firebase-auth'),
            'manage_options',
            self::PAGE_SLUG,
            [$this, 'renderPage']
        );
    }

    public function registerSettings(): void
    {
        register_setting(self::OPTION_GROUP, self::OPTION_NAME, [
            'type'              => 'array',
            'sanitize_callback' => [$this, 'sanitizeSettings'],
            'default'           => self::getDefaults(),
        ]);

        add_settings_section(
            'mwp_firebase_auth_main_section',
            __('Sign-in Providers & Account Page', 'mwp-firebase-auth'),
            static function (): void {
                echo '<p>' . esc_html__('Configure Firebase Authentication providers and the dedicated /account/ page.', 'mwp-firebase-auth') . '</p>';
            },
            self::PAGE_SLUG
        );

        add_settings_field(
            'account_slug',
            __('Account Page Slug', 'mwp-firebase-auth'),
            [$this, 'renderSlugField'],
            self::PAGE_SLUG,
            'mwp_firebase_auth_main_section'
        );

        add_settings_field(
            'enable_email',
            __('Email & Password', 'mwp-firebase-auth'),
            [$this, 'renderEmailField'],
            self::PAGE_SLUG,
            'mwp_firebase_auth_main_section'
        );

        add_settings_field(
            'enable_google',
            __('Google Sign-In', 'mwp-firebase-auth'),
            [$this, 'renderGoogleField'],
            self::PAGE_SLUG,
            'mwp_firebase_auth_main_section'
        );

        add_settings_field(
            'enable_github',
            __('GitHub Sign-In', 'mwp-firebase-auth'),
            [$this, 'renderGithubField'],
            self::PAGE_SLUG,
            'mwp_firebase_auth_main_section'
        );
    }

    /**
     * @param array<string, mixed> $input
     * @return array<string, string>
     */
    public function sanitizeSettings(array $input): array
    {
        $slug = isset($input['account_slug']) ? sanitize_title((string) $input['account_slug']) : 'account';
        if ($slug === '') {
            $slug = 'account';
        }

        return [
            'account_slug'  => $slug,
            'enable_email'  => !empty($input['enable_email']) ? '1' : '0',
            'enable_google' => !empty($input['enable_google']) ? '1' : '0',
            'enable_github' => !empty($input['enable_github']) ? '1' : '0',
        ];
    }

    public function renderSlugField(): void
    {
        $settings = self::getSettings();
        printf(
            '<input type="text" name="%s[account_slug]" value="%s" class="regular-text" />',
            esc_attr(self::OPTION_NAME),
            esc_attr($settings['account_slug'])
        );
        echo '<p class="description">' . esc_html__('URL slug for the Firebase Account page (default: account).', 'mwp-firebase-auth') . '</p>';
    }

    public function renderEmailField(): void
    {
        $settings = self::getSettings();
        printf(
            '<label><input type="checkbox" name="%s[enable_email]" value="1" %s /> %s</label>',
            esc_attr(self::OPTION_NAME),
            $settings['enable_email'] === '1' ? 'checked' : '',
            esc_html__('Allow Email & Password sign-in, account creation, and password reset', 'mwp-firebase-auth')
        );
    }

    public function renderGoogleField(): void
    {
        $settings = self::getSettings();
        printf(
            '<label><input type="checkbox" name="%s[enable_google]" value="1" %s /> %s</label>',
            esc_attr(self::OPTION_NAME),
            $settings['enable_google'] === '1' ? 'checked' : '',
            esc_html__('Allow sign-in with Google', 'mwp-firebase-auth')
        );
    }

    public function renderGithubField(): void
    {
        $settings = self::getSettings();
        printf(
            '<label><input type="checkbox" name="%s[enable_github]" value="1" %s /> %s</label>',
            esc_attr(self::OPTION_NAME),
            $settings['enable_github'] === '1' ? 'checked' : '',
            esc_html__('Allow sign-in with GitHub', 'mwp-firebase-auth')
        );
    }

    public function renderPage(): void
    {
        if (!current_user_can('manage_options')) {
            return;
        }

        $settings = self::getSettings();
        $page = get_page_by_path($settings['account_slug']);
        $pageUrl = $page instanceof \WP_Post ? get_permalink($page->ID) : home_url('/' . $settings['account_slug'] . '/');
        $hasMtsAccount = class_exists('ModernWordPress\\Core\\Services\\AccountService');
        ?>
        <div class="wrap" style="max-width: 1200px; margin-top: 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 18px 24px; background: #15868F; border-radius: 8px; color: #ffffff; margin-bottom: 24px; border: 2px solid #2A2A2A; box-shadow: 3px 3px 0 0 #2A2A2A;">
                <div style="display: flex; align-items: center; gap: 14px;">
                    <div style="width: 44px; height: 44px; border-radius: 6px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 20px; color: #15868F; border: 2px solid #2A2A2A;">🔐</div>
                    <div>
                        <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 700; line-height: 1.2;"><?php esc_html_e('Firebase Auth', 'mwp-firebase-auth'); ?></h1>
                        <p style="margin: 4px 0 0; font-size: 13px; color: #e0f2f1;"><?php esc_html_e('Email, Google & GitHub Firebase Authentication for WordPress', 'mwp-firebase-auth'); ?></p>
                    </div>
                </div>
                <div style="background: rgba(0,0,0,0.25); padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3);">
                    v<?php echo esc_html(MWP_FIREBASE_AUTH_VERSION); ?>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
                <div class="mwp-col-primary" style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                    <form method="post" action="options.php">
                        <?php
                        settings_fields(self::OPTION_GROUP);
                        do_settings_sections(self::PAGE_SLUG);
                        submit_button(__('Save Configuration', 'mwp-firebase-auth'), 'primary', 'submit', true, [
                            'style' => 'background: #15868F; border-color: #2A2A2A; border-width: 2px; box-shadow: 2px 2px 0 0 #2A2A2A; font-weight: 600; text-shadow: none;',
                        ]);
                        ?>
                    </form>

                    <hr style="margin: 24px 0; border: 0; border-top: 1px solid #e2e8f0;" />
                    <h3 style="margin-top: 0; font-size: 16px;"><?php esc_html_e('Shortcode', 'mwp-firebase-auth'); ?></h3>
                    <pre style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; font-size: 12px; overflow-x: auto;"><code>[<?php echo esc_html(Plugin::SHORTCODE); ?>]</code></pre>
                </div>

                <div class="mwp-col-secondary">
                    <div style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                        <h3 style="margin-top: 0; font-size: 15px; border-bottom: 2px solid #15868F; padding-bottom: 8px;">
                            <?php esc_html_e('Status', 'mwp-firebase-auth'); ?>
                        </h3>
                        <table class="widefat striped" style="margin-top: 12px; font-size: 12px;">
                            <tbody>
                                <tr>
                                    <td><strong><?php esc_html_e('Account Page', 'mwp-firebase-auth'); ?></strong></td>
                                    <td>
                                        <?php if ($page instanceof \WP_Post && $page->post_status === 'publish') : ?>
                                            <a href="<?php echo esc_url((string) $pageUrl); ?>" target="_blank" rel="noopener noreferrer" style="color:#059669;font-weight:bold;">● Published</a>
                                        <?php else : ?>
                                            <span style="color:#dc2626;font-weight:bold;">● Missing</span>
                                        <?php endif; ?>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong><?php esc_html_e('Core Account SDK', 'mwp-firebase-auth'); ?></strong></td>
                                    <td><?php echo $hasMtsAccount ? '<span style="color:#059669;font-weight:bold;">● Active</span>' : '<span style="color:#dc2626;font-weight:bold;">● Inactive</span>'; ?></td>
                                </tr>
                                <tr>
                                    <td><strong><?php esc_html_e('URL', 'mwp-firebase-auth'); ?></strong></td>
                                    <td><code>/<?php echo esc_html($settings['account_slug']); ?>/</code></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
        <?php
    }
}
