<?php
/**
 * Listingslab Theme Bootstrap
 *
 * Implements WordPress 6.7+ Full Site Editing theme supports,
 * head optimisation, British English (`en-GB`) enforcement,
 * and WCAG 2.2 Level AA / GDS baseline styles.
 *
 * @package ModernWordPress\Theme\Listingslab
 */

declare(strict_types=1);

namespace ModernWordPress\Theme\Listingslab;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register core theme supports.
 *
 * @return void
 */
function setup(): void {
	\add_theme_support( 'wp-block-styles' );
	\add_theme_support( 'editor-styles' );
	\add_editor_style( 'assets/css/global/accessibility.css' );
	\add_theme_support( 'responsive-embeds' );
	\add_theme_support( 'post-thumbnails' );
	\add_theme_support(
		'custom-logo',
		[
			'height'      => 60,
			'width'       => 180,
			'flex-height' => true,
			'flex-width'  => true,
		]
	);
}
\add_action( 'after_setup_theme', __NAMESPACE__ . '\\setup' );

/**
 * Enforce British English HTML lang attribute (`en-GB`).
 *
 * @param string $output Existing language attributes.
 * @return string Updated language attributes.
 */
function enforce_en_gb_lang( string $output ): string {
	return (string) \preg_replace( '/lang="[^"]*"/', 'lang="en-GB"', $output );
}
\add_filter( 'language_attributes', __NAMESPACE__ . '\\enforce_en_gb_lang' );

/**
 * Show the standard WordPress wp-admin header strip on the front end for logged-in users.
 */
\add_filter( 'show_admin_bar', static fn(): bool => \is_user_logged_in(), 999 );

/**
 * Resolve the Mapbox public access token from constant, environment, or WordPress option.
 *
 * @return string Mapbox access token, or empty string if unconfigured.
 */
function get_mapbox_access_token(): string {
	if ( defined( 'LISTINGSLAB_MAPBOX_TOKEN' ) && is_string( LISTINGSLAB_MAPBOX_TOKEN ) && '' !== trim( LISTINGSLAB_MAPBOX_TOKEN ) ) {
		return trim( LISTINGSLAB_MAPBOX_TOKEN );
	}

	foreach ( [ 'LISTINGSLAB_MAPBOX_TOKEN', 'MAPBOX_ACCESS_TOKEN' ] as $env_key ) {
		$env_val = getenv( $env_key );
		if ( is_string( $env_val ) && '' !== trim( $env_val ) ) {
			return trim( $env_val );
		}
	}

	return trim( (string) \get_option( 'listingslab_mapbox_token', '' ) );
}

/**
 * Register the Mapbox access token setting under Settings -> General.
 *
 * @return void
 */
function register_mapbox_setting(): void {
	\register_setting(
		'general',
		'listingslab_mapbox_token',
		[
			'type'              => 'string',
			'sanitize_callback' => 'sanitize_text_field',
			'default'           => '',
		]
	);

	\add_settings_field(
		'listingslab_mapbox_token',
		\__( 'Mapbox Access Token', 'mwp_listingslab' ),
		static function (): void {
			$val = (string) \get_option( 'listingslab_mapbox_token', '' );
			echo '<input type="text" id="listingslab_mapbox_token" name="listingslab_mapbox_token" value="' . \esc_attr( $val ) . '" class="regular-text code" placeholder="pk.eyJ1..." />';
			echo '<p class="description">' . \esc_html__( 'Public Mapbox GL JS token used for the sidebar UK map.', 'mwp_listingslab' ) . '</p>';
		},
		'general'
	);
}
\add_action( 'admin_init', __NAMESPACE__ . '\\register_mapbox_setting' );

/**
 * Render the 240px-tall UK Mapbox map container in the left-hand sidebar.
 *
 * @return string HTML markup.
 */
/**
 * Render the 320px-tall UK Mapbox Static Image in the left-hand sidebar.
 *
 * @return string HTML markup.
 */
function render_sidebar_map(): string {
	$token = get_mapbox_access_token();
	if ( '' === $token ) {
		return '<div class="ll-sidebar-map-wrap"><div id="ll-sidebar-map" class="ll-sidebar-map" role="region" aria-label="' . \esc_attr__( 'Map of the United Kingdom', 'mwp_listingslab' ) . '"><div class="ll-sidebar-map__fallback"><span>' . \esc_html__( 'Mapbox token required (listingslab_mapbox_token).', 'mwp_listingslab' ) . '</span></div></div></div>';
	}

	$unique_coords = [];
	if ( function_exists( __NAMESPACE__ . '\\get_current_page_listing_ids' ) && function_exists( __NAMESPACE__ . '\\get_listing_coordinates' ) ) {
		foreach ( get_current_page_listing_ids() as $listing_id ) {
			$coords = get_listing_coordinates( $listing_id );
			if ( null === $coords ) {
				continue;
			}
			$key = sprintf( '%.5F,%.5F', $coords['lng'], $coords['lat'] );
			if ( ! isset( $unique_coords[ $key ] ) ) {
				$unique_coords[ $key ] = $coords;
			}
		}
	}

	$points = array_values( $unique_coords );
	$count  = count( $points );

	if ( 0 === $count ) {
		$static_path = '-2.5,54.4,4.2/320x320@2x';
	} else {
		$pins = array_map(
			static fn( array $pt ): string => sprintf( 'pin-s+1d70b8(%.5F,%.5F)', $pt['lng'], $pt['lat'] ),
			$points
		);
		$overlay = implode( ',', $pins );

		if ( 1 === $count ) {
			$static_path = sprintf(
				'%s/%.5F,%.5F,8/320x320@2x',
				$overlay,
				$points[0]['lng'],
				$points[0]['lat']
			);
		} else {
			$static_path = sprintf( '%s/auto/320x320@2x?padding=36', $overlay );
		}
	}

	$sep     = str_contains( $static_path, '?' ) ? '&' : '?';
	$map_url = sprintf(
		'https://api.mapbox.com/styles/v1/mapbox/light-v11/static/%s%saccess_token=%s',
		$static_path,
		$sep,
		rawurlencode( $token )
	);

	return sprintf(
		'<div class="ll-sidebar-map-wrap"><div id="ll-sidebar-map" class="ll-sidebar-map" role="region" aria-label="%1$s"><img class="ll-sidebar-map__img" src="%2$s" alt="%1$s" width="320" height="320" loading="eager" decoding="async" /></div></div>',
		\esc_attr__( 'Map of the United Kingdom showing displayed listings', 'mwp_listingslab' ),
		\esc_url( $map_url )
	);
}
\add_shortcode( 'listingslab_sidebar_map', __NAMESPACE__ . '\\render_sidebar_map' );

/**
 * Enqueue global accessibility stylesheet on the front end.
 *
 * @return void
 */
function enqueue_assets(): void {
	$css_path = \get_theme_file_path( 'assets/css/global/accessibility.css' );
	$version  = file_exists( $css_path ) ? (string) filemtime( $css_path ) : '1.0.0';
	\wp_enqueue_style(
		'mwp-listingslab-accessibility',
		\get_theme_file_uri( 'assets/css/global/accessibility.css' ),
		[],
		$version
	);

	$fp_css_path = \get_theme_file_path( 'assets/css/front-page.css' );
	$fp_version  = file_exists( $fp_css_path ) ? (string) filemtime( $fp_css_path ) : '1.0.0';
	\wp_enqueue_style(
		'mwp-listingslab-front-page',
		\get_theme_file_uri( 'assets/css/front-page.css' ),
		[ 'mwp-listingslab-accessibility' ],
		$fp_version
	);

	$js_path    = \get_theme_file_path( 'assets/js/category-nav.js' );
	$js_version = file_exists( $js_path ) ? (string) filemtime( $js_path ) : '1.0.0';
	\wp_enqueue_script(
		'mwp-listingslab-category-nav',
		\get_theme_file_uri( 'assets/js/category-nav.js' ),
		[],
		$js_version,
		true
	);

	$fp_js_path    = \get_theme_file_path( 'assets/js/front-page.js' );
	$fp_js_version = file_exists( $fp_js_path ) ? (string) filemtime( $fp_js_path ) : '1.0.0';
	\wp_enqueue_script(
		'mwp-listingslab-front-page',
		\get_theme_file_uri( 'assets/js/front-page.js' ),
		[],
		$fp_js_version,
		true
	);
}
\add_action( 'wp_enqueue_scripts', __NAMESPACE__ . '\\enqueue_assets' );

/**
 * Strip legacy WordPress core head output.
 *
 * @return void
 */
function optimise_head(): void {
	if ( \is_admin() ) {
		return;
	}
	\remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	\remove_action( 'wp_print_styles', 'print_emoji_styles' );
	\remove_action( 'wp_head', 'rsd_link' );
	\remove_action( 'wp_head', 'wlwmanifest_link' );
	\remove_action( 'wp_head', 'wp_generator' );
	\remove_action( 'wp_head', 'wp_shortlink_wp_head' );
}
\add_action( 'init', __NAMESPACE__ . '\\optimise_head' );

/**
 * Output the SVG favicon link in document head.
 *
 * @return void
 */
function output_svg_favicon(): void {
	echo '<link rel="icon" type="image/svg+xml" href="' . \esc_url( \get_theme_file_uri( 'assets/images/favicon.svg' ) ) . '" />' . "\n";
}
\add_action( 'wp_head', __NAMESPACE__ . '\\output_svg_favicon', 5 );

/**
 * Only render the sidebar featured image on singular views.
 *
 * Prevents archive/index/404 templates from showing the first loop post's thumbnail in the sidebar.
 *
 * @param string               $block_content Rendered block HTML.
 * @param array<string, mixed> $block         Parsed block data.
 * @return string Filtered block HTML.
 */
function guard_sidebar_featured_image( string $block_content, array $block ): string {
	$is_sidebar = isset( $block['attrs']['className'] ) && str_contains( (string) $block['attrs']['className'], 'll-sidebar-featured-image' );
	if ( isset( $block['blockName'] ) && 'core/post-featured-image' === $block['blockName'] && $is_sidebar && ( ! \is_singular() || \is_singular( 'listing' ) ) ) {
		return '';
	}
	return $block_content;
}
\add_filter( 'render_block', __NAMESPACE__ . '\\guard_sidebar_featured_image', 10, 2 );

/**
 * Wrap the core/categories block in a category navigation container,
 * or replace it with a menu-styled breadcrumb trail on single listing pages.
 *
 * @param string               $block_content Rendered block HTML.
 * @param array<string, mixed> $block         Parsed block data.
 * @return string Filtered block HTML.
 */
function enhance_category_nav_block( string $block_content, array $block ): string {
	if ( ! isset( $block['blockName'] ) || 'core/categories' !== $block['blockName'] ) {
		return $block_content;
	}

	if ( \is_singular( 'listing' ) ) {
		$post_id = (int) \get_queried_object_id();
		if ( $post_id > 0 && function_exists( __NAMESPACE__ . '\\get_listing_breadcrumb_items' ) ) {
			$crumbs = array_values(
				array_filter(
					get_listing_breadcrumb_items( $post_id ),
					static fn( array $c ): bool => \home_url( '/' ) !== $c['url']
				)
			);
			if ( ! empty( $crumbs ) ) {
				$items_html = '';
				foreach ( $crumbs as $index => $crumb ) {
					$is_current = '' === $crumb['url'];
					$row_class  = $is_current ? 'll-cat-row ll-cat-row--current' : 'll-cat-row';
					$prefix     = $index > 0 ? '<span class="ll-sidebar-breadcrumb-sep" aria-hidden="true">&rsaquo;</span>' : '';
					if ( $is_current ) {
						$inner = '<span class="ll-cat-row__label" aria-current="page">' . \esc_html( $crumb['label'] ) . '</span>';
					} else {
						$inner = '<a href="' . \esc_url( $crumb['url'] ) . '">' . \esc_html( $crumb['label'] ) . '</a>';
					}
					$items_html .= '<li class="cat-item"><div class="' . \esc_attr( $row_class ) . '">' . $prefix . $inner . '</div></li>';
				}

				return sprintf(
					'<nav class="ll-category-nav ll-sidebar-breadcrumbs" aria-label="%1$s"><ul class="wp-block-categories-list">%2$s</ul></nav>',
					\esc_attr__( 'Breadcrumb', 'mwp_listingslab' ),
					$items_html
				);
			}
		}
		return '';
	}

	if ( '' === trim( $block_content ) ) {
		return $block_content;
	}

	return sprintf(
		'<nav class="ll-category-nav" aria-label="%1$s">%2$s</nav>',
		\esc_attr__( 'Listings', 'mwp_listingslab' ),
		$block_content
	);
}
\add_filter( 'render_block', __NAMESPACE__ . '\\enhance_category_nav_block', 10, 2 );

/**
 * Replace core/home-link "Home" text with the dark Listingslab pin SVG icon.
 *
 * @param string $block_content Rendered core/home-link block HTML.
 * @return string Filtered block HTML.
 */
function relabel_home_link_block( string $block_content ): string {
	$pin_svg = '<svg class="ll-home-pin-icon" width="28" height="28" viewBox="96 80 320 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
		. '<path d="M256,92 C312.33,92 358,137.67 358,194 C358,245.54 315.68,319.46 264.88,401.76 C261.07,407.92 250.93,407.92 247.12,401.76 C196.32,319.46 154,245.54 154,194 C154,137.67 199.67,92 256,92 Z M256,150 C231.7,150 212,169.7 212,194 C212,218.3 231.7,238 256,238 C280.3,238 300,218.3 300,194 C300,169.7 280.3,150 256,150 Z" fill="#0b0c0c" fill-rule="nonzero"/>'
		. '</svg>'
		. '<span class="screen-reader-text">' . \esc_html__( 'Listingslab', 'mwp_listingslab' ) . '</span>';

	$updated = preg_replace( '/>Home(<\/a>)/', '>' . $pin_svg . '$1', $block_content, 1 );
	return is_string( $updated ) ? $updated : $block_content;
}
\add_filter( 'render_block_core/home-link', __NAMESPACE__ . '\\relabel_home_link_block', 10, 1 );

/**
 * Prevent mwp-core FeaturedImageService from prepending the featured image into main content
 * or injecting random fallback images when a post has no featured image.
 *
 * @return void
 */
function disable_main_featured_image_injection(): void {
	if ( class_exists( '\ModernWordPress\Core\Services\FeaturedImageService' ) ) {
		\remove_filter(
			'the_content',
			[ \ModernWordPress\Core\Services\FeaturedImageService::get_instance(), 'filter_the_content' ],
			1
		);
	}
}
\add_action( 'wp', __NAMESPACE__ . '\\disable_main_featured_image_injection' );
\add_filter( 'mwp_featured_image_fallback_enabled', '__return_false' );
\add_filter( 'mwp_share_should_auto_inject', '__return_false' );
\add_filter( 'mwp_flash_should_enqueue', '__return_false' );

/**
 * Register the `listing` custom post type (plural: Listings).
 *
 * @return void
 */
function register_listing_post_type(): void {
	$labels = [
		'name'               => \__( 'Listings', 'mwp_listingslab' ),
		'singular_name'      => \__( 'Listing', 'mwp_listingslab' ),
		'menu_name'          => \__( 'Listings', 'mwp_listingslab' ),
		'add_new'            => \__( 'Add New', 'mwp_listingslab' ),
		'add_new_item'       => \__( 'Add New Listing', 'mwp_listingslab' ),
		'edit_item'          => \__( 'Edit Listing', 'mwp_listingslab' ),
		'new_item'           => \__( 'New Listing', 'mwp_listingslab' ),
		'view_item'          => \__( 'View Listing', 'mwp_listingslab' ),
		'view_items'         => \__( 'View Listings', 'mwp_listingslab' ),
		'search_items'       => \__( 'Search Listings', 'mwp_listingslab' ),
		'not_found'          => \__( 'No listings found.', 'mwp_listingslab' ),
		'not_found_in_trash' => \__( 'No listings found in Trash.', 'mwp_listingslab' ),
		'all_items'          => \__( 'All Listings', 'mwp_listingslab' ),
		'archives'           => \__( 'Listing Archives', 'mwp_listingslab' ),
	];

	\register_post_type(
		'listing',
		[
			'labels'       => $labels,
			'public'       => true,
			'show_in_rest' => true,
			'has_archive'  => 'listings',
			'menu_icon'    => 'dashicons-admin-site-alt3',
			'rewrite'      => [
				'slug'       => 'listing',
				'with_front' => false,
			],
			'supports'     => [
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'revisions',
			],
			'taxonomies'   => [ 'category', 'post_tag' ],
		]
	);
}
\add_action( 'init', __NAMESPACE__ . '\\register_listing_post_type' );

/**
 * Use the classic CMS editor instead of the Gutenberg block editor for `listing`.
 *
 * @param bool   $use_block_editor Whether the post type uses the block editor.
 * @param string $post_type        Current post type slug.
 * @return bool
 */
function disable_block_editor_for_listing( bool $use_block_editor, string $post_type ): bool {
	if ( 'listing' === $post_type ) {
		return false;
	}
	return $use_block_editor;
}
\add_filter( 'use_block_editor_for_post_type', __NAMESPACE__ . '\\disable_block_editor_for_listing', 10, 2 );

/**
 * Include `listing` posts in category and tag archive main queries.
 *
 * @param \WP_Query $query Current query instance.
 * @return void
 */
function include_listings_in_taxonomy_archives( \WP_Query $query ): void {
	if ( \is_admin() || ! $query->is_main_query() ) {
		return;
	}
	if ( $query->is_category() || $query->is_tag() || $query->is_post_type_archive( 'listing' ) ) {
		$query->set( 'post_type', [ 'post', 'listing' ] );
		$query->set( 'orderby', 'modified' );
		$query->set( 'order', 'DESC' );
	}
}
\add_action( 'pre_get_posts', __NAMESPACE__ . '\\include_listings_in_taxonomy_archives' );

/**
 * Prevent `?listing=<slug>` on `/claim-listing/` from being hijacked by the `listing` CPT query_var.
 *
 * @param array<string, mixed> $query_vars Parsed WordPress query variables.
 * @return array<string, mixed>
 */
function route_claim_listing_query_var( array $query_vars ): array {
	$path = (string) strtok( (string) ( $_SERVER['REQUEST_URI'] ?? '' ), '?' );
	if ( '/claim-listing' === rtrim( $path, '/' ) && isset( $query_vars['listing'] ) ) {
		$_GET['site']           = (string) $query_vars['listing'];
		$query_vars['pagename'] = 'claim-listing';
		unset( $query_vars['listing'], $query_vars['post_type'], $query_vars['name'] );
	}
	return $query_vars;
}
\add_filter( 'request', __NAMESPACE__ . '\\route_claim_listing_query_var' );

/**
 * Provide the Listingslab default Open Graph / fallback image URL when no featured image is set.
 *
 * @param string   $url     Existing fallback URL.
 * @param int|null $post_id Optional post ID.
 * @return string
 */
function default_og_image_url( string $url, ?int $post_id = null ): string {
	unset( $post_id );
	if ( '' !== $url ) {
		return $url;
	}
	return \get_theme_file_uri( 'assets/images/og-listingslab.png' );
}
\add_filter( 'mwp_featured_image_fallback_url', __NAMESPACE__ . '\\default_og_image_url', 10, 2 );

/**
 * Ensure the `/score/` explanation page exists so `templates/page-score.html` resolves cleanly.
 *
 * @return void
 */
function ensure_score_page(): void {
	if ( '1' === \get_option( 'll_score_page_seeded' ) ) {
		return;
	}
	if ( null === \get_page_by_path( 'score' ) ) {
		\wp_insert_post(
			[
				'post_title'   => 'WordPress Health Score',
				'post_name'    => 'score',
				'post_status'  => 'publish',
				'post_type'    => 'page',
				'post_content' => '',
			]
		);
	}
	\update_option( 'll_score_page_seeded', '1', false );
}
\add_action( 'init', __NAMESPACE__ . '\\ensure_score_page' );

require_once __DIR__ . '/inc/listing-fields.php';
require_once __DIR__ . '/inc/front-page.php';
