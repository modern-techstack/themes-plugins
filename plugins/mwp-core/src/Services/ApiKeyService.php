<?php
/**
 * Modern WordPress Core API Key Verification Service.
 *
 * Implements client-side licence key verification, transient caching,
 * and active state governance for distributed plugin installations.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class ApiKeyService
 */
final class ApiKeyService {

	/**
	 * Remote validation endpoint URL.
	 */
	public const VALIDATION_ENDPOINT = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/validateApiKey';

	/**
	 * Transient cache key for remote validation response.
	 */
	public const TRANSIENT_KEY = 'mwp_licence_status';

	/**
	 * Transient cache key for last-known-good offline grace period.
	 */
	public const GRACE_TRANSIENT_KEY = 'mwp_licence_grace';

	/**
	 * Transient cache expiration duration in seconds (24 hours).
	 */
	public const TRANSIENT_TTL = 86400;

	/**
	 * Grace period expiration duration in seconds (72 hours).
	 */
	public const GRACE_TTL = 259200;

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
	}

	/**
	 * Retrieve singleton instance.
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
	 * Retrieve the configured API key from settings or environment.
	 *
	 * @return string
	 */
	public function get_api_key(): string {
		$env_key = getenv( 'MWP_API_KEY' );
		if ( false === $env_key ) {
			$env_key = defined( 'MWP_API_KEY' ) ? constant( 'MWP_API_KEY' ) : '';
		}
		if ( ! empty( $env_key ) && is_string( $env_key ) ) {
			return trim( $env_key );
		}

		return trim( $this->settings->get_string( 'api_key', '' ) );
	}

	/**
	 * Validate if the key matches the standard Modern WordPress key format.
	 *
	 * @param string $key Key string to test.
	 * @return bool True if valid pattern.
	 */
	public function is_valid_format( string $key ): bool {
		return (bool) preg_match( '/^mwp_(live|test)_[a-f0-9]{32}$/', trim( $key ) );
	}

	/**
	 * Invalidate cached validation status.
	 *
	 * @param string|null $key Key to clear. If null, clears for current configured key.
	 * @return void
	 */
	public function clear_cache( ?string $key = null ): void {
		$api_key = null !== $key ? trim( $key ) : $this->get_api_key();
		if ( ! empty( $api_key ) && function_exists( 'delete_transient' ) ) {
			$hash = md5( $api_key );
			\delete_transient( self::TRANSIENT_KEY . '_' . $hash );
			\delete_transient( self::GRACE_TRANSIENT_KEY . '_' . $hash );
		}
	}

	/**
	 * Retrieve the validation endpoint URL.
	 *
	 * @return string
	 */
	public function get_validation_endpoint(): string {
		$env_endpoint = getenv( 'MWP_VALIDATION_ENDPOINT' );
		if ( false === $env_endpoint ) {
			$env_endpoint = defined( 'MWP_VALIDATION_ENDPOINT' ) ? constant( 'MWP_VALIDATION_ENDPOINT' ) : '';
		}
		$endpoint = ! empty( $env_endpoint ) && is_string( $env_endpoint ) ? trim( $env_endpoint ) : self::VALIDATION_ENDPOINT;

		if ( function_exists( 'apply_filters' ) ) {
			/**
			 * Filter licence validation endpoint URL.
			 *
			 * @param string $endpoint Remote endpoint URL.
			 */
			$endpoint = (string) \apply_filters( 'mwp_licence_validation_endpoint', $endpoint );
		}

		return $endpoint;
	}

	/**
	 * Determine whether the plugin has a valid, active API key.
	 *
	 * @return bool True if licensed and active, or if explicitly bypassed via filter.
	 */
	public function is_active(): bool {
		if ( $this->is_gate_bypassed() ) {
			return true;
		}

		$key = $this->get_api_key();
		if ( empty( $key ) || ! $this->is_valid_format( $key ) ) {
			return false;
		}

		$status = $this->validate_key( $key );
		return ! empty( $status['valid'] );
	}

	/**
	 * Determine whether the API key activation gate is currently bypassed.
	 *
	 * @return bool True if gate is bypassed.
	 */
	public function is_gate_bypassed(): bool {
		$bypass = false;
		if ( function_exists( 'apply_filters' ) ) {
			/**
			 * Filter whether the API key activation gate is bypassed.
			 *
			 * @param bool $bypass Gate bypass state (defaults to false).
			 */
			$bypass = (bool) \apply_filters( 'mwp_bypass_api_key_gate', false );
		}
		return $bypass;
	}

	/**
	 * Determine whether WordPress translation functions can safely be called.
	 *
	 * WordPress 6.7+ emits a `_load_textdomain_just_in_time` notice if translations
	 * for a plugin domain are requested before the `init` action has started (for
	 * example, when sibling plugins call `ApiKeyService::is_active()` during
	 * `plugins_loaded`). Deferring translation calls until `init` prevents premature
	 * textdomain loading and avoids breaking HTTP headers.
	 *
	 * @return bool True if `init` has started (or outside WordPress hook lifecycle).
	 */
	private function can_translate(): bool {
		if ( ! function_exists( '__' ) ) {
			return false;
		}

		if ( ! function_exists( 'did_action' ) ) {
			return true;
		}

		if ( \did_action( 'init' ) > 0 ) {
			return true;
		}

		return function_exists( 'doing_action' ) && \doing_action( 'init' );
	}

	/**
	 * Validate an API key against modern-wordpress.pro with transient caching.
	 *
	 * @param string|null $key           Key to validate. If null, uses get_api_key().
	 * @param bool        $force_refresh Bypass cached transient if true.
	 * @return array{valid: bool, status: string, tier: string, tier_label: string, message: string}
	 */
	public function validate_key( ?string $key = null, bool $force_refresh = false ): array {
		$api_key       = null !== $key ? trim( $key ) : $this->get_api_key();
		$can_translate = $this->can_translate();

		if ( empty( $api_key ) ) {
			return array(
				'valid'      => false,
				'status'     => 'missing',
				'tier'       => 'none',
				'tier_label' => $can_translate ? \__( 'Unlicensed', 'mwp-core' ) : 'Unlicensed',
				'message'    => $can_translate ? \__( 'No API key configured.', 'mwp-core' ) : 'No API key configured.',
			);
		}

		if ( ! $this->is_valid_format( $api_key ) ) {
			return array(
				'valid'      => false,
				'status'     => 'invalid_format',
				'tier'       => 'none',
				'tier_label' => $can_translate ? \__( 'Invalid Format', 'mwp-core' ) : 'Invalid Format',
				'message'    => $can_translate ? \__( 'API key does not match the required format (mwp_live_[hex32]).', 'mwp-core' ) : 'API key does not match the required format (mwp_live_[hex32]).',
			);
		}

		$key_hash  = md5( $api_key );
		$cache_key = self::TRANSIENT_KEY . '_' . $key_hash;
		$grace_key = self::GRACE_TRANSIENT_KEY . '_' . $key_hash;

		if ( ! $force_refresh && function_exists( 'get_transient' ) ) {
			$cached = \get_transient( $cache_key );
			if ( is_array( $cached ) && isset( $cached['valid'] ) ) {
				return $cached;
			}
		}

		// Remote verification ping to the Modern Techstack licensing authority.
		$result = $this->perform_remote_check( $api_key );

		$ttl = ! empty( $result['valid'] ) ? self::TRANSIENT_TTL : 60;
		if ( function_exists( 'set_transient' ) ) {
			\set_transient( $cache_key, $result, $ttl );
			if ( ! empty( $result['valid'] ) && 'active' === ( $result['status'] ?? '' ) ) {
				\set_transient( $grace_key, $result, self::GRACE_TTL );
			} elseif ( empty( $result['valid'] ) && 'unreachable' !== ( $result['status'] ?? '' ) && function_exists( 'delete_transient' ) ) {
				\delete_transient( $grace_key );
			}
		}

		return $result;
	}

	/**
	 * Dispatch remote HTTP verification request to the Modern Techstack licensing authority.
	 *
	 * @param string $api_key API key to verify.
	 * @return array{valid: bool, status: string, tier: string, tier_label: string, message: string}
	 */
	private function perform_remote_check( string $api_key ): array {
		$can_translate = $this->can_translate();

		if ( ! function_exists( 'wp_remote_post' ) ) {
			return array(
				'valid'      => false,
				'status'     => 'unreachable',
				'tier'       => 'none',
				'tier_label' => $can_translate ? \__( 'Unlicensed', 'mwp-core' ) : 'Unlicensed',
				'message'    => $can_translate ? \__( 'HTTP client unavailable; API key cannot be verified.', 'mwp-core' ) : 'HTTP client unavailable; API key cannot be verified.',
			);
		}

		$site_url = function_exists( 'home_url' ) ? \home_url() : 'http://localhost';

		$response = \wp_remote_post(
			$this->get_validation_endpoint(),
			array(
				'timeout'   => 5,
				'sslverify' => true,
				'headers'   => array(
					'Content-Type' => 'application/json',
					'Accept'       => 'application/json',
				),
				'body'      => (string) wp_json_encode(
					array(
						'api_key'  => $api_key,
						'site_url' => $site_url,
					)
				),
			)
		);

		$is_transport_error = function_exists( 'is_wp_error' ) && \is_wp_error( $response );
		$code               = $is_transport_error
			? 0
			: ( function_exists( 'wp_remote_retrieve_response_code' ) ? (int) \wp_remote_retrieve_response_code( $response ) : 200 );

		if ( $is_transport_error || $code >= 500 ) {
			return $this->resolve_unreachable_fallback( $api_key, $can_translate );
		}

		$body = function_exists( 'wp_remote_retrieve_body' ) ? (string) \wp_remote_retrieve_body( $response ) : '';
		$data = json_decode( $body, true );

		if ( 200 === $code && is_array( $data ) && ! empty( $data['valid'] ) ) {
			return array(
				'valid'      => true,
				'status'     => (string) ( $data['status'] ?? 'active' ),
				'tier'       => (string) ( $data['tier'] ?? 'customer' ),
				'tier_label' => (string) ( $data['tier_label'] ?? ( $can_translate ? \__( 'FREE', 'mwp-core' ) : 'FREE' ) ),
				'message'    => (string) ( $data['message'] ?? ( $can_translate ? \__( 'Key is valid and active.', 'mwp-core' ) : 'Key is valid and active.' ) ),
			);
		}

		return array(
			'valid'      => false,
			'status'     => is_array( $data ) && isset( $data['status'] ) ? (string) $data['status'] : 'invalid',
			'tier'       => 'none',
			'tier_label' => $can_translate ? \__( 'Unlicensed', 'mwp-core' ) : 'Unlicensed',
			'message'    => is_array( $data ) && isset( $data['message'] ) ? (string) $data['message'] : ( $can_translate ? \__( 'API key verification failed.', 'mwp-core' ) : 'API key verification failed.' ),
		);
	}

	/**
	 * Allow a bounded offline grace period only for keys that were previously verified.
	 *
	 * @param string $api_key       API key being verified.
	 * @param bool   $can_translate Whether translation functions can safely be called.
	 * @return array{valid: bool, status: string, tier: string, tier_label: string, message: string}
	 */
	private function resolve_unreachable_fallback( string $api_key, bool $can_translate ): array {
		if ( function_exists( 'get_transient' ) ) {
			$grace = \get_transient( self::GRACE_TRANSIENT_KEY . '_' . md5( $api_key ) );
			if ( is_array( $grace ) && ! empty( $grace['valid'] ) ) {
				return array(
					'valid'      => true,
					'status'     => 'grace_fallback',
					'tier'       => (string) ( $grace['tier'] ?? 'customer' ),
					'tier_label' => (string) ( $grace['tier_label'] ?? ( $can_translate ? \__( 'FREE (Grace)', 'mwp-core' ) : 'FREE (Grace)' ) ),
					'message'    => $can_translate
						? \__( 'Licence verification server unreachable; operating within offline grace period.', 'mwp-core' )
						: 'Licence verification server unreachable; operating within offline grace period.',
				);
			}
		}

		return array(
			'valid'      => false,
			'status'     => 'unreachable',
			'tier'       => 'none',
			'tier_label' => $can_translate ? \__( 'Unlicensed', 'mwp-core' ) : 'Unlicensed',
			'message'    => $can_translate
				? \__( 'Licence verification server unreachable and no prior verified session exists.', 'mwp-core' )
				: 'Licence verification server unreachable and no prior verified session exists.',
		);
	}
}
