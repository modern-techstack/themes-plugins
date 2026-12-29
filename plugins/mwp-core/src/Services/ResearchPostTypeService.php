<?php
/**
 * Modern WordPress Research Custom Post Type Service.
 *
 * Registers the `research` custom post type for public site diagnostics,
 * modernisation briefs, and LLM-visibility audits at `/research/<slug>/`.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class ResearchPostTypeService
 */
final class ResearchPostTypeService {

	/**
	 * Custom post type slug.
	 *
	 * @var string
	 */
	public const POST_TYPE = 'research';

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
	 * Register hooks into the WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'register_post_type' ) );
	}

	/**
	 * Register the `research` custom post type.
	 *
	 * @return void
	 */
	public function register_post_type(): void {
		$labels = array(
			'name'               => \__( 'Research', 'mwp-core' ),
			'singular_name'      => \__( 'Research', 'mwp-core' ),
			'menu_name'          => \__( 'Research', 'mwp-core' ),
			'add_new'            => \__( 'Add New', 'mwp-core' ),
			'add_new_item'       => \__( 'Add New Research', 'mwp-core' ),
			'edit_item'          => \__( 'Edit Research', 'mwp-core' ),
			'new_item'           => \__( 'New Research', 'mwp-core' ),
			'view_item'          => \__( 'View Research', 'mwp-core' ),
			'view_items'         => \__( 'View Research', 'mwp-core' ),
			'search_items'       => \__( 'Search Research', 'mwp-core' ),
			'not_found'          => \__( 'No research found.', 'mwp-core' ),
			'not_found_in_trash' => \__( 'No research found in Trash.', 'mwp-core' ),
			'all_items'          => \__( 'All Research', 'mwp-core' ),
			'archives'           => \__( 'Research Archives', 'mwp-core' ),
		);

		\register_post_type(
			self::POST_TYPE,
			array(
				'labels'       => $labels,
				'public'       => true,
				'show_in_rest' => true,
				'has_archive'  => 'research',
				'menu_icon'    => 'dashicons-analytics',
				'rewrite'      => array(
					'slug'       => 'research',
					'with_front' => false,
				),
				'supports'     => array(
					'title',
					'editor',
					'excerpt',
					'thumbnail',
					'revisions',
					'custom-fields',
				),
				'taxonomies'   => array( 'category', 'post_tag' ),
			)
		);
	}
}
