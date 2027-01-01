<?php
/**
 * Modern WordPress Core Plugin Bootstrap Class
 *
 * Implements singleton service container registration and lifecycle orchestration.
 *
 * @package ModernWordPress\Core
 */

declare(strict_types=1);

namespace ModernWordPress\Core;

use ModernWordPress\Core\Admin\SettingsController;
use ModernWordPress\Core\Services\AccountService;
use ModernWordPress\Core\Services\AdminBarService;
use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\ClassicEditorService;
use ModernWordPress\Core\Services\FeaturedImageService;
use ModernWordPress\Core\Services\LocalHmrService;
use ModernWordPress\Core\Services\MailService;
use ModernWordPress\Core\Services\PageTaxonomyService;
use ModernWordPress\Core\Services\PingService;
use ModernWordPress\Core\Services\ResearchPostTypeService;
use ModernWordPress\Core\Services\SettingsService;
use ModernWordPress\Core\Services\SvgService;
use ModernWordPress\Core\Services\TelemetryService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 *
	 * @var string
	 */
	public const VERSION = '2.2.2';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Prevent direct construction.
	 */
	private function __construct() {
	}

	/**
	 * Retrieve the singleton plugin instance.
	 *
	 * @return self
	 */
	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Retrieve the active plugin version dynamically.
	 *
	 * Reads the Version header directly from mwp-core.php,
	 * falling back to the class constant.
	 *
	 * @return string
	 */
	public static function get_version(): string {
		$plugin_file = dirname( __DIR__ ) . '/mwp-core.php';

		if ( function_exists( 'get_file_data' ) && file_exists( $plugin_file ) ) {
			$headers = \get_file_data( $plugin_file, array( 'Version' => 'Version' ) );
			if ( ! empty( $headers['Version'] ) ) {
				return (string) $headers['Version'];
			}
		}

		if ( file_exists( $plugin_file ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local filesystem header reading.
			$content = (string) file_get_contents( $plugin_file, false, null, 0, 8192 );
			if ( preg_match( '/^[ \t\/*#@]*Version:(.*)$/mi', $content, $matches ) ) {
				return trim( $matches[1] );
			}
		}

		return self::VERSION;
	}

	/**
	 * Initialise plugin services and hooks.
	 *
	 * @return void
	 */
	public function boot(): void {
		\add_action( 'init', array( $this, 'register_core_bindings' ) );
		MailService::get_instance()->register();
		FeaturedImageService::get_instance()->register();
		SvgService::get_instance()->register();
		ClassicEditorService::get_instance()->register();
		PageTaxonomyService::get_instance()->register();
		AdminBarService::get_instance()->register();
		PingService::get_instance()->register();
		// ResearchPostTypeService::get_instance()->register();
		TelemetryService::get_instance()->register();
		AccountService::get_instance()->register();
		LocalHmrService::get_instance()->register();

		if ( function_exists( 'add_filter' ) ) {
			\add_filter( 'login_message', array( $this, 'render_local_login_notice' ) );
		}

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}
	}

	/**
	 * Display local development credentials on wp-login.php when running locally.
	 *
	 * @param string $message Existing login message HTML.
	 * @return string
	 */
	public function render_local_login_notice( string $message ): string {
		$is_local = function_exists( 'wp_get_environment_type' )
			? 'local' === \wp_get_environment_type()
			: ( defined( 'WP_ENVIRONMENT_TYPE' ) && 'local' === constant( 'WP_ENVIRONMENT_TYPE' ) );

		if ( ! $is_local ) {
			return $message;
		}

		$notice = '<div class="message" style="border-left-color:#2271b1;margin-bottom:16px;">'
			. '<strong>Local Development</strong><br />'
			. 'Default login (unless changed in <code>.env</code>):<br />'
			. 'Username: <code>admin</code> &middot; Password: <code>admin</code>'
			. '</div>';

		return $notice . $message;
	}

	/**
	 * Register core bindings and custom features.
	 *
	 * @return void
	 */
	public function register_core_bindings(): void {
		PageTaxonomyService::get_instance()->register_taxonomies();
	}
}
