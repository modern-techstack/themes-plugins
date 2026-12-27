<?php
/**
 * Shared Ecosystem Account & Billing Service
 *
 * Enqueues the shared Modern Techstack account/checkout client bundle on
 * frontend pages so WordPress properties share Firebase Auth, roles,
 * entitlements, and Stripe Checkout with modern-techstack.pro.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

use ModernWordPress\Core\Plugin;

/**
 * Class AccountService
 */
final class AccountService {

	private const DEFAULT_CHECKOUT_URL     = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/createCheckoutSession';
	private const DEFAULT_PORTAL_URL       = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/createBillingPortalSession';
	private const DEFAULT_ENTITLEMENTS_URL = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/getEntitlements';
	private const DEFAULT_PROVISION_URL    = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/provisionUserAccount';
	private const DEFAULT_ACCOUNT_URL      = 'https://modern-techstack.pro/account';
	private const DEFAULT_LOGIN_URL        = 'https://modern-techstack.pro/login';

	private static ?self $instance = null;

	private function __construct() {
	}

	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	public function register(): void {
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_frontend_account' ) );
	}

	/**
	 * Enqueue shared mts-account.js on public frontend requests.
	 */
	public function enqueue_frontend_account(): void {
		if ( \is_admin() ) {
			return;
		}

		$plugin_file = dirname( __DIR__, 2 ) . '/mwp-core.php';
		$script_path = dirname( __DIR__, 2 ) . '/assets/js/mts-account.js';
		if ( ! file_exists( $script_path ) ) {
			return;
		}

		$site_host      = (string) \wp_parse_url( \home_url( '/' ), PHP_URL_HOST );
		$is_local       = in_array( $site_host, array( 'localhost', '127.0.0.1' ), true );
		$techstack_base = $is_local ? 'http://localhost:3840' : 'https://modern-techstack.pro';

		$property = TelemetryService::get_instance()->resolve_property();
		$api_key  = defined( 'MWP_FIREBASE_API_KEY' ) ? (string) MWP_FIREBASE_API_KEY : (string) getenv( 'MWP_FIREBASE_API_KEY' );
		$api_key  = (string) \apply_filters( 'mwp_firebase_api_key', $api_key );

		$config = array(
			'property'        => $property,
			'projectId'       => 'goldlabel-pr0',
			'authDomain'      => 'goldlabel-pr0.firebaseapp.com',
			'storageBucket'   => 'goldlabel-pr0.firebasestorage.app',
			'apiKey'          => $api_key,
			'checkoutUrl'     => (string) \apply_filters( 'mwp_checkout_url', self::DEFAULT_CHECKOUT_URL ),
			'checkoutPageUrl' => (string) \apply_filters( 'mwp_checkout_page_url', $techstack_base . '/checkout' ),
			'portalUrl'       => (string) \apply_filters( 'mwp_portal_url', self::DEFAULT_PORTAL_URL ),
			'entitlementsUrl' => (string) \apply_filters( 'mwp_entitlements_url', self::DEFAULT_ENTITLEMENTS_URL ),
			'provisionUrl'    => (string) \apply_filters( 'mwp_provision_url', self::DEFAULT_PROVISION_URL ),
			'accountUrl'      => (string) \apply_filters( 'mwp_account_url', $techstack_base . '/account' ),
			'loginUrl'        => (string) \apply_filters( 'mwp_login_url', $techstack_base . '/login' ),
		);

		$script_ver = (string) filemtime( $script_path );

		\wp_register_script(
			'mwp-mts-account',
			\plugins_url( 'assets/js/mts-account.js', $plugin_file ),
			array(),
			$script_ver ?: Plugin::get_version(),
			true
		);
		\wp_add_inline_script(
			'mwp-mts-account',
			'window.mtsAccountConfig = ' . \wp_json_encode( $config ) . ';',
			'before'
		);
		\wp_enqueue_script( 'mwp-mts-account' );
	}
}
