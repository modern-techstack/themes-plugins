<?php
/**
 * Plugin Name:       Flash Menu
 * Plugin URI:        https://github.com/modern-techstack/mwp
 * Description:       Floating Action Button (FAB) that opens the home-flash vector menu overlay, with configurable screen position in the Modern menu.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.1
 * Author:            Goldlabel°
 * Author URI:        https://github.com/modern-techstack
 * License:           GPL-2.0-or-later
 * Text Domain:       mwp-flash-menu
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MWP_FLASH_MENU_VERSION', '1.0.0');
define('MWP_FLASH_MENU_FILE', __FILE__);
define('MWP_FLASH_MENU_DIR', plugin_dir_path(__FILE__));
define('MWP_FLASH_MENU_URL', plugin_dir_url(__FILE__));

if (file_exists(MWP_FLASH_MENU_DIR . 'vendor/autoload.php')) {
    require_once MWP_FLASH_MENU_DIR . 'vendor/autoload.php';
} else {
    spl_autoload_register(static function (string $class): void {
        $prefix = 'ModernFlash\\Menu\\';
        $baseDir = MWP_FLASH_MENU_DIR . 'src/';

        $len = strlen($prefix);
        if (strncmp($prefix, $class, $len) !== 0) {
            return;
        }

        $relativeClass = substr($class, $len);
        $file = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';

        if (file_exists($file)) {
            require_once $file;
        }
    });
}

add_action('plugins_loaded', static function (): void {
    if (class_exists('ModernFlash\\Menu\\Plugin')) {
        \ModernFlash\Menu\Plugin::instance();
    }
});
