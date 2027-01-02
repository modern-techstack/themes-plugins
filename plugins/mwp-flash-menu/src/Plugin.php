<?php

declare(strict_types=1);

namespace ModernFlash\Menu;

use ModernFlash\Menu\Admin\SettingsController;

/**
 * Main plugin orchestrator for Flash Menu.
 */
final class Plugin
{
    private static ?self $instance = null;

    private string $playerPath = '';
    private string $playerUrl = '';
    private string $swfPath = '';
    private string $swfUrl = '';

    public static function instance(): self
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    private function __construct()
    {
        $this->resolveAssets();
        $this->init();
    }

    private function resolveAssets(): void
    {
        $this->playerPath = defined('MODERN_FLASH_DIR')
            ? MODERN_FLASH_DIR . 'dist/flash-player.min.js'
            : WP_PLUGIN_DIR . '/mwp-flash/dist/flash-player.min.js';
        $this->playerUrl = defined('MODERN_FLASH_URL')
            ? MODERN_FLASH_URL . 'dist/flash-player.min.js'
            : content_url('plugins/mwp-flash/dist/flash-player.min.js');

        $this->swfPath = defined('MODERN_FLASH_DIR')
            ? MODERN_FLASH_DIR . 'dist/movies/home-flash.swf.js'
            : WP_PLUGIN_DIR . '/mwp-flash/dist/movies/home-flash.swf.js';
        $this->swfUrl = defined('MODERN_FLASH_URL')
            ? MODERN_FLASH_URL . 'dist/movies/home-flash.swf.js'
            : content_url('plugins/mwp-flash/dist/movies/home-flash.swf.js');
    }

    private function init(): void
    {
        SettingsController::register();

        add_action('wp_enqueue_scripts', [$this, 'enqueueFrontendAssets']);
        add_action('wp_footer', [$this, 'renderFabAndStage'], 20);
        add_filter('mwp_modern_auth_flash_menu', [$this, 'filterModernAuthFlashMenu']);
        add_filter('mwp_modern_auth_flash_menu_open', [$this, 'filterModernAuthFlashMenuOpen']);
        add_filter('mwp_modern_auth_position', [$this, 'filterModernAuthPosition']);
    }

    public function filterModernAuthFlashMenu(bool $enabled): bool
    {
        return $this->isActiveOnFrontend() ? true : $enabled;
    }

    public function filterModernAuthFlashMenuOpen(bool $open): bool
    {
        if (!$this->isActiveOnFrontend()) {
            return $open;
        }
        $settings = SettingsController::getSettings();
        return $settings['default_open'] === '1';
    }

    public function filterModernAuthPosition(string $position): string
    {
        if (!$this->isActiveOnFrontend()) {
            return $position;
        }
        $settings = SettingsController::getSettings();
        return $settings['fab_position'] ?: $position;
    }

    private function isActiveOnFrontend(): bool
    {
        if (is_admin()) {
            return false;
        }
        $settings = SettingsController::getSettings();
        if ($settings['enabled'] !== '1') {
            return false;
        }
        return is_readable($this->playerPath) && is_readable($this->swfPath);
    }

    public function enqueueFrontendAssets(): void
    {
        if (!$this->isActiveOnFrontend()) {
            return;
        }

        wp_enqueue_script(
            'mwp-flash-player',
            $this->playerUrl,
            [],
            (string) filemtime($this->playerPath),
            ['in_footer' => true, 'strategy' => 'defer']
        );

        $cssPath = MWP_FLASH_MENU_DIR . 'assets/css/flash-menu.css';
        wp_enqueue_style(
            'mwp-flash-menu',
            MWP_FLASH_MENU_URL . 'assets/css/flash-menu.css',
            [],
            file_exists($cssPath) ? (string) filemtime($cssPath) : MWP_FLASH_MENU_VERSION
        );

        $jsPath = MWP_FLASH_MENU_DIR . 'assets/js/flash-menu.js';
        wp_enqueue_script(
            'mwp-flash-menu',
            MWP_FLASH_MENU_URL . 'assets/js/flash-menu.js',
            ['mwp-flash-player'],
            file_exists($jsPath) ? (string) filemtime($jsPath) : MWP_FLASH_MENU_VERSION,
            ['in_footer' => true, 'strategy' => 'defer']
        );
    }

    public function renderFabAndStage(): void
    {
        if (!$this->isActiveOnFrontend()) {
            return;
        }

        $settings = SettingsController::getSettings();
        $position = $settings['fab_position'];
        $defaultOpen = $settings['default_open'] === '1';
        $swfSrc = add_query_arg('ver', (string) filemtime($this->swfPath), $this->swfUrl);
        $btnLabel = $defaultOpen
            ? __('Close Flash menu', 'mwp-flash-menu')
            : __('Open Flash menu', 'mwp-flash-menu');
        ?>
        <div
            id="mwp-flash-menu-stage"
            class="mwp-flash-menu-stage"
            role="dialog"
            aria-modal="true"
            aria-label="<?php esc_attr_e('Flash Menu', 'mwp-flash-menu'); ?>"
            data-swf-src="<?php echo esc_url($swfSrc); ?>"
            data-default-open="<?php echo $defaultOpen ? 'true' : 'false'; ?>"
            <?php echo $defaultOpen ? '' : 'hidden'; ?>
        >
            <?php if ($defaultOpen) : ?>
                <flash-player
                    src="<?php echo esc_url($swfSrc); ?>"
                    scale-mode="exactFit"
                    autoplay="true"
                    loop="true"
                    style="display:block;width:100%;height:100%;"
                ></flash-player>
            <?php endif; ?>
        </div>

        <?php if (!wp_script_is('mwp-modern-auth', 'enqueued')) : ?>
        <button
            type="button"
            id="mwp-flash-menu-fab"
            class="mwp-flash-menu-fab mwp-flash-menu-fab--<?php echo esc_attr($position); ?>"
            aria-expanded="<?php echo $defaultOpen ? 'true' : 'false'; ?>"
            aria-controls="mwp-flash-menu-stage"
            aria-label="<?php echo esc_attr($btnLabel); ?>"
            title="<?php echo esc_attr($btnLabel); ?>"
        >
            <svg class="mwp-flash-menu-fab__icon-open" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <svg class="mwp-flash-menu-fab__icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
        <?php endif; ?>
        <?php
    }
}
