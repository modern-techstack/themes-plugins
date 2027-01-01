<?php
/**
 * Local Hot Module Replacement (HMR) & Live Reload Service
 *
 * Strictly restricted to local development (`WP_ENVIRONMENT_TYPE === 'local'`
 * and `localhost` / `127.0.0.1` hosts). Hot-swaps theme/plugin stylesheets on
 * CSS changes and reloads the page on PHP, template, JS, or DB updates.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class LocalHmrService
 */
final class LocalHmrService {

	/**
	 * Singleton instance.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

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
	 * Private constructor.
	 */
	private function __construct() {}

	/**
	 * Register local HMR hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( ! $this->is_local_environment() ) {
			return;
		}

		\add_action( 'init', array( $this, 'maybe_serve_hmr_manifest' ), 1 );
		\add_action( 'wp_footer', array( $this, 'render_hmr_client' ), 999 );
	}

	/**
	 * Determine whether the site is running on a local development host.
	 *
	 * @return bool
	 */
	private function is_local_environment(): bool {
		$env = function_exists( 'wp_get_environment_type' )
			? \wp_get_environment_type()
			: ( defined( 'WP_ENVIRONMENT_TYPE' ) ? (string) constant( 'WP_ENVIRONMENT_TYPE' ) : 'production' );

		if ( 'local' !== $env ) {
			return false;
		}

		$host = (string) \wp_parse_url( \home_url(), PHP_URL_HOST );
		return in_array( $host, array( 'localhost', '127.0.0.1' ), true );
	}

	/**
	 * Serve the lightweight JSON fingerprint for local HMR polling.
	 *
	 * @return void
	 */
	public function maybe_serve_hmr_manifest(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( ! isset( $_GET['mwp_hmr'] ) || '1' !== $_GET['mwp_hmr'] ) {
			return;
		}

		if ( ! $this->is_local_environment() ) {
			return;
		}

		\nocache_headers();
		\header( 'Content-Type: application/json; charset=utf-8' );
		echo \wp_json_encode( $this->compute_fingerprints() );
		exit;
	}

	/**
	 * Render the inline HMR polling script on front-end local pages.
	 *
	 * @return void
	 */
	public function render_hmr_client(): void {
		if ( \is_admin() || ! $this->is_local_environment() ) {
			return;
		}

		$fingerprints = $this->compute_fingerprints();
		$endpoint     = \esc_url_raw( \add_query_arg( 'mwp_hmr', '1', \home_url( '/' ) ) );
		$initial_css  = \wp_json_encode( $fingerprints['css'] );
		$initial_doc  = \wp_json_encode( $fingerprints['doc'] );
		$endpoint_js  = \wp_json_encode( $endpoint );

		echo "\n<script id=\"mwp-local-hmr\">\n";
		echo "(function(){\n";
		echo "  var cssHash = {$initial_css}, docHash = {$initial_doc}, url = {$endpoint_js};\n";
		echo "  function hotSwapCss(){\n";
		echo "    var ts = Date.now(), links = document.querySelectorAll('link[rel=\"stylesheet\"]');\n";
		echo "    for (var i = 0; i < links.length; i++) {\n";
		echo "      var href = links[i].getAttribute('href') || '';\n";
		echo "      if (href.indexOf('/wp-content/themes/') !== -1 || href.indexOf('/wp-content/plugins/') !== -1) {\n";
		echo "        var clean = href.replace(/([?&])_hmr=\\d+/, '$1').replace(/[?&]$/, '');\n";
		echo "        links[i].setAttribute('href', clean + (clean.indexOf('?') === -1 ? '?' : '&') + '_hmr=' + ts);\n";
		echo "      }\n";
		echo "    }\n";
		echo "  }\n";
		echo "  setInterval(function(){\n";
		echo "    if (document.visibilityState !== 'visible') return;\n";
		echo "    fetch(url, { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){\n";
		echo "      if (!d) return;\n";
		echo "      if (d.doc !== docHash) { window.location.reload(); return; }\n";
		echo "      if (d.css !== cssHash) { cssHash = d.css; hotSwapCss(); }\n";
		echo "    }).catch(function(){});\n";
		echo "  }, 1000);\n";
		echo "})();\n";
		echo "</script>\n";
	}

	/**
	 * Compute CSS and document fingerprints from theme/plugin files and DB state.
	 *
	 * @return array{css: string, doc: string}
	 */
	private function compute_fingerprints(): array {
		global $wpdb;

		$css_latest = 0;
		$doc_latest = 0;

		$dirs = array_unique(
			array_filter(
				array(
					\get_stylesheet_directory(),
					\get_template_directory(),
				)
			)
		);

		$plugin_dirs = \glob( WP_PLUGIN_DIR . '/mwp-*', GLOB_ONLYDIR );
		if ( is_array( $plugin_dirs ) ) {
			$dirs = array_merge( $dirs, $plugin_dirs );
		}

		foreach ( $dirs as $dir ) {
			if ( ! is_dir( $dir ) ) {
				continue;
			}
			$this->scan_directory( $dir, $css_latest, $doc_latest );
		}

		// Include latest post modification and term counts so WP-CLI/DB edits also trigger reload.
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
		$post_stamp = (string) $wpdb->get_var( "SELECT COALESCE(MAX(post_modified_gmt), '') FROM {$wpdb->posts}" );
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
		$term_stamp = (string) $wpdb->get_var( "SELECT CONCAT(COUNT(*), ':', COALESCE(SUM(count), 0)) FROM {$wpdb->term_taxonomy}" );

		return array(
			'css' => (string) $css_latest,
			'doc' => md5( $doc_latest . '|' . $post_stamp . '|' . $term_stamp ),
		);
	}

	/**
	 * Recursively scan a directory for latest CSS and code/template mtimes.
	 *
	 * @param string $dir        Directory path.
	 * @param int    $css_latest Latest CSS mtime (by reference).
	 * @param int    $doc_latest Latest PHP/HTML/JS/JSON mtime (by reference).
	 * @return void
	 */
	private function scan_directory( string $dir, int &$css_latest, int &$doc_latest ): void {
		$items = @scandir( $dir );
		if ( ! is_array( $items ) ) {
			return;
		}

		foreach ( $items as $item ) {
			if ( '.' === $item || '..' === $item ) {
				continue;
			}
			if ( in_array( $item, array( 'node_modules', 'vendor', '.git', 'tests', 'dist' ), true ) ) {
				continue;
			}

			$path = $dir . '/' . $item;
			if ( is_dir( $path ) ) {
				$this->scan_directory( $path, $css_latest, $doc_latest );
				continue;
			}

			$ext   = strtolower( pathinfo( $item, PATHINFO_EXTENSION ) );
			$mtime = (int) @filemtime( $path );

			if ( 'css' === $ext ) {
				if ( $mtime > $css_latest ) {
					$css_latest = $mtime;
				}
			} elseif ( in_array( $ext, array( 'php', 'html', 'js', 'json' ), true ) ) {
				if ( $mtime > $doc_latest ) {
					$doc_latest = $mtime;
				}
			}
		}
	}
}
