<?php

declare(strict_types=1);

namespace ModernFlash\Menu\Admin;

/**
 * Admin settings controller for Flash Menu under the Modern WordPress menu.
 */
final class SettingsController
{
    public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';
    public const PAGE_SLUG = 'mwp-flash-menu-settings';
    public const OPTION_GROUP = 'mwp_flash_menu_options';
    public const OPTION_NAME = 'mwp_flash_menu_settings';

    /**
     * Allowed FAB corner positions.
     *
     * @return array<string, string>
     */
    public static function getPositionChoices(): array
    {
        return [
            'bottom-right' => __('Bottom Right', 'mwp-flash-menu'),
            'bottom-left'  => __('Bottom Left', 'mwp-flash-menu'),
            'top-right'    => __('Top Right', 'mwp-flash-menu'),
            'top-left'     => __('Top Left', 'mwp-flash-menu'),
        ];
    }

    /**
     * Default option values.
     *
     * @return array<string, string>
     */
    public static function getDefaults(): array
    {
        return [
            'enabled'      => '1',
            'fab_position' => 'bottom-right',
            'default_open' => '0',
        ];
    }

    /**
     * Fetch merged settings.
     *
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
        add_filter('plugin_action_links_' . plugin_basename(MWP_FLASH_MENU_FILE), [$controller, 'addSettingsLink']);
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
            esc_html__('Settings', 'mwp-flash-menu')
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
            __('Flash Menu Settings', 'mwp-flash-menu'),
            __('Flash Menu', 'mwp-flash-menu'),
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
            'mwp_flash_menu_main_section',
            __('Floating Action Button & Menu Stage', 'mwp-flash-menu'),
            static function (): void {
                echo '<p>' . esc_html__('Configure where the Flash Menu FAB appears on the page and its initial state.', 'mwp-flash-menu') . '</p>';
            },
            self::PAGE_SLUG
        );

        add_settings_field(
            'enabled',
            __('Enable Flash Menu', 'mwp-flash-menu'),
            [$this, 'renderEnabledField'],
            self::PAGE_SLUG,
            'mwp_flash_menu_main_section'
        );

        add_settings_field(
            'fab_position',
            __('FAB Position', 'mwp-flash-menu'),
            [$this, 'renderPositionField'],
            self::PAGE_SLUG,
            'mwp_flash_menu_main_section'
        );

        add_settings_field(
            'default_open',
            __('Open by Default', 'mwp-flash-menu'),
            [$this, 'renderDefaultOpenField'],
            self::PAGE_SLUG,
            'mwp_flash_menu_main_section'
        );
    }

    /**
     * @param array<string, mixed> $input
     * @return array<string, string>
     */
    public function sanitizeSettings(array $input): array
    {
        $choices = array_keys(self::getPositionChoices());
        $pos = isset($input['fab_position']) ? (string) $input['fab_position'] : 'bottom-right';

        return [
            'enabled'      => !empty($input['enabled']) ? '1' : '0',
            'fab_position' => in_array($pos, $choices, true) ? $pos : 'bottom-right',
            'default_open' => !empty($input['default_open']) ? '1' : '0',
        ];
    }

    public function renderEnabledField(): void
    {
        $settings = self::getSettings();
        $checked = $settings['enabled'] === '1' ? 'checked' : '';

        printf(
            '<label><input type="checkbox" name="%s[enabled]" value="1" %s /> %s</label>',
            esc_attr(self::OPTION_NAME),
            $checked,
            esc_html__('Render the Flash Menu Floating Action Button on the front end', 'mwp-flash-menu')
        );
    }

    public function renderPositionField(): void
    {
        $settings = self::getSettings();
        $current = $settings['fab_position'];

        printf('<select name="%s[fab_position]">', esc_attr(self::OPTION_NAME));
        foreach (self::getPositionChoices() as $value => $label) {
            printf(
                '<option value="%s" %s>%s</option>',
                esc_attr($value),
                selected($current, $value, false),
                esc_html($label)
            );
        }
        echo '</select>';
        echo '<p class="description">' . esc_html__('Corner of the viewport where the Floating Action Button is fixed.', 'mwp-flash-menu') . '</p>';
    }

    public function renderDefaultOpenField(): void
    {
        $settings = self::getSettings();
        $checked = $settings['default_open'] === '1' ? 'checked' : '';

        printf(
            '<label><input type="checkbox" name="%s[default_open]" value="1" %s /> %s</label>',
            esc_attr(self::OPTION_NAME),
            $checked,
            esc_html__('Open the home-flash menu overlay automatically on page load', 'mwp-flash-menu')
        );
    }

    public function renderPage(): void
    {
        if (!current_user_can('manage_options')) {
            return;
        }

        $playerPath = defined('MODERN_FLASH_DIR')
            ? MODERN_FLASH_DIR . 'dist/flash-player.min.js'
            : WP_PLUGIN_DIR . '/mwp-flash/dist/flash-player.min.js';
        $swfPath = defined('MODERN_FLASH_DIR')
            ? MODERN_FLASH_DIR . 'dist/movies/home-flash.swf.js'
            : WP_PLUGIN_DIR . '/mwp-flash/dist/movies/home-flash.swf.js';
        $hasPlayer = is_readable($playerPath);
        $hasSwf = is_readable($swfPath);
        $settings = self::getSettings();
        ?>
        <div class="wrap" style="max-width: 1200px; margin-top: 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 18px 24px; background: #15868F; border-radius: 8px; color: #ffffff; margin-bottom: 24px; border: 2px solid #2A2A2A; box-shadow: 3px 3px 0 0 #2A2A2A;">
                <div style="display: flex; align-items: center; gap: 14px;">
                    <div style="width: 44px; height: 44px; border-radius: 6px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 20px; color: #15868F; border: 2px solid #2A2A2A;">⚡</div>
                    <div>
                        <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 700; line-height: 1.2;"><?php esc_html_e('Flash Menu', 'mwp-flash-menu'); ?></h1>
                        <p style="margin: 4px 0 0; font-size: 13px; color: #e0f2f1;"><?php esc_html_e('Floating Action Button & home-flash navigation overlay', 'mwp-flash-menu'); ?></p>
                    </div>
                </div>
                <div style="background: rgba(0,0,0,0.25); padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3);">
                    v<?php echo esc_html(MWP_FLASH_MENU_VERSION); ?>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
                <div class="mwp-col-primary" style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                    <form method="post" action="options.php">
                        <?php
                        settings_fields(self::OPTION_GROUP);
                        do_settings_sections(self::PAGE_SLUG);
                        submit_button(__('Save Configuration', 'mwp-flash-menu'), 'primary', 'submit', true, [
                            'style' => 'background: #15868F; border-color: #2A2A2A; border-width: 2px; box-shadow: 2px 2px 0 0 #2A2A2A; font-weight: 600; text-shadow: none;',
                        ]);
                        ?>
                    </form>
                </div>

                <div class="mwp-col-secondary">
                    <div style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                        <h3 style="margin-top: 0; font-size: 15px; border-bottom: 2px solid #15868F; padding-bottom: 8px;">
                            <?php esc_html_e('Runtime Status', 'mwp-flash-menu'); ?>
                        </h3>
                        <table class="widefat striped" style="margin-top: 12px; font-size: 12px;">
                            <tbody>
                                <tr>
                                    <td><strong><?php esc_html_e('Flash Player', 'mwp-flash-menu'); ?></strong></td>
                                    <td><?php echo $hasPlayer ? '<span style="color:#059669;font-weight:bold;">● Ready</span>' : '<span style="color:#dc2626;font-weight:bold;">● Missing</span>'; ?></td>
                                </tr>
                                <tr>
                                    <td><strong><?php esc_html_e('home-flash SWF', 'mwp-flash-menu'); ?></strong></td>
                                    <td><?php echo $hasSwf ? '<span style="color:#059669;font-weight:bold;">● Ready</span>' : '<span style="color:#dc2626;font-weight:bold;">● Missing</span>'; ?></td>
                                </tr>
                                <tr>
                                    <td><strong><?php esc_html_e('FAB Position', 'mwp-flash-menu'); ?></strong></td>
                                    <td><code><?php echo esc_html($settings['fab_position']); ?></code></td>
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
