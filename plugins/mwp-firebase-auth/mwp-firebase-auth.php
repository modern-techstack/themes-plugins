<?php
/**
 * Plugin Name:       Firebase Auth
 * Plugin URI:        https://github.com/modern-techstack/mwp
 * Description:       Firebase Authentication workflow (Email, Google, GitHub, account creation, and password reset) with a dedicated /account/ page.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.1
 * Author:            Goldlabel°
 * Author URI:        https://github.com/modern-techstack
 * License:           GPL-2.0-or-later
 * Text Domain:       mwp-firebase-auth
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MWP_FIREBASE_AUTH_VERSION', '1.0.0');
define('MWP_FIREBASE_AUTH_FILE', __FILE__);
define('MWP_FIREBASE_AUTH_DIR', plugin_dir_path(__FILE__));
define('MWP_FIREBASE_AUTH_URL', plugin_dir_url(__FILE__));

if (file_exists(MWP_FIREBASE_AUTH_DIR . 'vendor/autoload.php')) {
    require_once MWP_FIREBASE_AUTH_DIR . 'vendor/autoload.php';
} else {
    spl_autoload_register(static function (string $class): void {
        $prefix = 'ModernWordPress\\FirebaseAuth\\';
        $baseDir = MWP_FIREBASE_AUTH_DIR . 'src/';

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

register_activation_hook(__FILE__, static function (): void {
    if (class_exists('ModernWordPress\\FirebaseAuth\\Plugin')) {
        \ModernWordPress\FirebaseAuth\Plugin::ensureAccountPage();
    }
});

add_action('plugins_loaded', static function (): void {
    if (class_exists('ModernWordPress\\FirebaseAuth\\Plugin')) {
        \ModernWordPress\FirebaseAuth\Plugin::instance();
    }
});
