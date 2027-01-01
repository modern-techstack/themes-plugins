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

	$js_path    = \get_theme_file_path( 'assets/js/category-nav.js' );
	$js_version = file_exists( $js_path ) ? (string) filemtime( $js_path ) : '1.0.0';
	\wp_enqueue_script(
		'mwp-listingslab-category-nav',
		\get_theme_file_uri( 'assets/js/category-nav.js' ),
		[],
		$js_version,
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
 * Wrap the core/categories block in a collapsible category navigation container.
 *
 * @param string               $block_content Rendered block HTML.
 * @param array<string, mixed> $block         Parsed block data.
 * @return string Filtered block HTML.
 */
function enhance_category_nav_block( string $block_content, array $block ): string {
	if ( ! isset( $block['blockName'] ) || 'core/categories' !== $block['blockName'] ) {
		return $block_content;
	}
	if ( '' === trim( $block_content ) ) {
		return $block_content;
	}

	static $instance = 0;
	++$instance;
	$panel_id = 'll-category-nav-panel-' . $instance;

	return sprintf(
		'<nav class="ll-category-nav" aria-label="%1$s">'
		. '<button type="button" class="ll-category-nav__toggle" aria-expanded="false" aria-controls="%2$s">'
		. '<span class="ll-category-nav__title">%1$s</span>'
		. '<svg class="ll-category-nav__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>'
		. '</button>'
		. '<div id="%2$s" class="ll-category-nav__panel" hidden>%3$s</div>'
		. '</nav>',
		\esc_attr__( 'Listings', 'mwp_listingslab' ),
		\esc_attr( $panel_id ),
		$block_content
	);
}
\add_filter( 'render_block', __NAMESPACE__ . '\\enhance_category_nav_block', 10, 2 );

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
	if ( $query->is_category() || $query->is_tag() ) {
		$query->set( 'post_type', [ 'post', 'listing' ] );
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
