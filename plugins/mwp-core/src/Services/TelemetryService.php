<?php
/**
 * First-Party Telemetry Service
 *
 * Enqueues the @modern-techstack/telemetry browser bundle on frontend pages
 * and captures server-side PHP fatal errors and REST API 5xx responses.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

use ModernWordPress\Core\Plugin;

/**
 * Class TelemetryService
 */
final class TelemetryService {

	private const DEFAULT_INGEST_URL = 'https://us-central1-goldlabel-pr0.cloudfunctions.net/ingestTelemetry';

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
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_frontend_telemetry' ) );
		\add_filter( 'rest_post_dispatch', array( $this, 'capture_rest_5xx' ), 10, 3 );
		if ( function_exists( 'register_shutdown_function' ) ) {
			register_shutdown_function( array( $this, 'capture_php_fatal' ) );
		}
	}

	/**
	 * Resolve telemetry property identifier for the current WordPress site.
	 */
	public function resolve_property(): string {
		$host = (string) \wp_parse_url( \home_url(), PHP_URL_HOST );
		if ( false !== stripos( $host, 'publishing' ) || class_exists( 'ModernWordPress\\Publishing\\Plugin' ) ) {
			return 'modern-publishing';
		}
		return 'modern-wordpress';
	}

	public function resolve_ingest_url(): string {
		$filtered = (string) \apply_filters( 'mwp_telemetry_ingest_url', self::DEFAULT_INGEST_URL );
		return '' !== $filtered ? $filtered : self::DEFAULT_INGEST_URL;
	}

	/**
	 * Enqueue standalone telemetry.min.js on public frontend requests.
	 */
	public function enqueue_frontend_telemetry(): void {
		if ( \is_admin() ) {
			return;
		}

		$plugin_file = dirname( __DIR__, 2 ) . '/mwp-core.php';
		$script_path = dirname( __DIR__, 2 ) . '/assets/js/telemetry.min.js';
		if ( ! file_exists( $script_path ) ) {
			return;
		}

		$host   = (string) \wp_parse_url( \home_url(), PHP_URL_HOST );
		$config = array(
			'property'  => $this->resolve_property(),
			'ingestUrl' => $this->resolve_ingest_url(),
			'siteHost'  => $host,
			'release'   => Plugin::get_version(),
		);

		\wp_register_script(
			'mwp-telemetry',
			\plugins_url( 'assets/js/telemetry.min.js', $plugin_file ),
			array(),
			Plugin::get_version(),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
		\wp_add_inline_script(
			'mwp-telemetry',
			'window.__MTS_TELEMETRY__ = ' . \wp_json_encode( $config ) . ';',
			'before'
		);
		\wp_enqueue_script( 'mwp-telemetry' );
	}

	/**
	 * Report REST API 5xx responses non-blockingly.
	 *
	 * @param \WP_HTTP_Response $result  Response object.
	 * @param \WP_REST_Server   $server  REST server instance.
	 * @param \WP_REST_Request  $request Request object.
	 * @return \WP_HTTP_Response
	 */
	public function capture_rest_5xx( $result, $server, $request ) {
		if ( $result instanceof \WP_HTTP_Response && $result->get_status() >= 500 ) {
			$route = $request instanceof \WP_REST_Request ? $request->get_route() : '/wp-json/';
			$this->send_server_error(
				'api',
				sprintf( 'WP REST %d on %s', $result->get_status(), $route ),
				'',
				$route
			);
		}
		return $result;
	}

	/**
	 * Capture fatal PHP errors at shutdown without blocking response output.
	 */
	public function capture_php_fatal(): void {
		$err = error_get_last();
		if ( ! is_array( $err ) ) {
			return;
		}
		$fatal_types = E_ERROR | E_PARSE | E_CORE_ERROR | E_COMPILE_ERROR | E_USER_ERROR;
		if ( 0 === ( $err['type'] & $fatal_types ) ) {
			return;
		}
		$path = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
		$this->send_server_error(
			'php',
			(string) $err['message'],
			sprintf( '%s:%d', (string) $err['file'], (int) $err['line'] ),
			$path
		);
	}

	private function send_server_error( string $source, string $message, string $stack, string $path ): void {
		if ( ! function_exists( 'wp_remote_post' ) ) {
			return;
		}
		$host    = (string) \wp_parse_url( \home_url(), PHP_URL_HOST );
		$payload = array(
			'property'  => $this->resolve_property(),
			'siteHost'  => $host,
			'visitorId' => 'server-' . \sanitize_key( '' !== $host ? $host : 'wp' ),
			'items'     => array(
				array(
					'kind'    => 'error',
					'source'  => $source,
					'message' => substr( $message, 0, 1000 ),
					'stack'   => '' !== $stack ? substr( $stack, 0, 8000 ) : null,
					'path'    => substr( strtok( $path, '?' ) ?: '/', 0, 500 ),
				),
			),
		);

		\wp_remote_post(
			$this->resolve_ingest_url(),
			array(
				'blocking' => false,
				'timeout'  => 1.5,
				'headers'  => array( 'Content-Type' => 'application/json' ),
				'body'     => (string) \wp_json_encode( $payload ),
			)
		);
	}
}
