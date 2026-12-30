<?php
/**
 * Book Custom Post Type and Metadata Service.
 *
 * Registers the `book` post type under the Modern -> Publishing admin menu,
 * binds exact metadata fields from `book.json` and `library.json`, and provides
 * an accessible meta box for editing book metadata.
 *
 * @package ModernWordPress\Publishing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Services;

/**
 * Class BookPostTypeService
 */
final class BookPostTypeService {

	/**
	 * Custom post type slug.
	 */
	public const POST_TYPE = 'book';

	/**
	 * Post meta key for public visibility toggle.
	 */
	public const META_LIVE = '_mwp_book_live';

	/**
	 * Meta box nonce action.
	 */
	private const NONCE_ACTION = 'mwp_publishing_save_book_meta';

	/**
	 * Meta box nonce field name.
	 */
	private const NONCE_NAME = 'mwp_publishing_book_nonce';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Private constructor.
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
	 * Register WordPress lifecycle hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'register_post_type' ) );
		\add_action( 'init', array( $this, 'register_post_meta' ) );
		\add_filter( 'mwp_admin_menu_categories', array( $this, 'register_menu_category' ) );
		\add_action( 'add_meta_boxes_' . self::POST_TYPE, array( $this, 'add_meta_box' ) );
		\add_action( 'save_post_' . self::POST_TYPE, array( $this, 'save_meta_box' ) );
		\add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_editor_assets' ) );
		\add_action( 'pre_get_posts', array( $this, 'include_books_in_taxonomy_archives' ), 20 );
		\add_filter( 'posts_where', array( $this, 'filter_non_live_books_and_chapters_where' ), 20, 2 );
		\add_action( 'template_redirect', array( $this, 'redirect_book_archive_to_home' ) );
		\add_filter( 'upload_mimes', array( $this, 'allow_epub_upload_mime' ) );
		\add_filter( 'manage_' . self::POST_TYPE . '_posts_columns', array( $this, 'add_admin_columns' ) );
		\add_action( 'manage_' . self::POST_TYPE . '_posts_custom_column', array( $this, 'render_admin_column' ), 10, 2 );
		\add_action( 'admin_head-edit.php', array( $this, 'render_admin_column_styles' ) );
	}

	/**
	 * Insert Cover and Live columns into the Books list table.
	 *
	 * @param array<string, string> $columns Existing list table columns.
	 * @return array<string, string>
	 */
	public function add_admin_columns( array $columns ): array {
		$updated = array();
		foreach ( $columns as $key => $label ) {
			if ( 'title' === $key ) {
				$updated['mwp_book_cover'] = \__( 'Cover', 'mwp-publishing' );
			}
			$updated[ $key ] = $label;
			if ( 'title' === $key ) {
				$updated['mwp_book_live'] = \__( 'Live', 'mwp-publishing' );
			}
		}
		if ( ! isset( $updated['mwp_book_cover'] ) ) {
			$updated['mwp_book_cover'] = \__( 'Cover', 'mwp-publishing' );
		}
		if ( ! isset( $updated['mwp_book_live'] ) ) {
			$updated['mwp_book_live'] = \__( 'Live', 'mwp-publishing' );
		}
		return $updated;
	}

	/**
	 * Render custom column cells in the Books list table.
	 *
	 * @param string $column  Column identifier.
	 * @param int    $post_id Book post ID.
	 * @return void
	 */
	public function render_admin_column( string $column, int $post_id ): void {
		if ( 'mwp_book_live' === $column ) {
			$is_live = self::is_book_live( $post_id );
			printf(
				'<span class="mwp-book-live-badge %s">%s</span>',
				$is_live ? 'is-live' : 'is-off',
				\esc_html( $is_live ? \__( 'True', 'mwp-publishing' ) : \__( 'False', 'mwp-publishing' ) )
			);
			return;
		}

		if ( 'mwp_book_cover' !== $column ) {
			return;
		}

		if ( ! \has_post_thumbnail( $post_id ) ) {
			echo '<span class="mwp-book-cover-empty" aria-hidden="true">&mdash;</span>';
			return;
		}

		$thumbnail = \get_the_post_thumbnail(
			$post_id,
			'medium',
			array(
				'class'   => 'mwp-book-cover-thumb',
				'loading' => 'lazy',
			)
		);

		$edit_link = \get_edit_post_link( $post_id );
		if ( is_string( $edit_link ) && '' !== $edit_link ) {
			printf(
				'<a href="%s" aria-label="%s">%s</a>',
				\esc_url( $edit_link ),
				\esc_attr( \get_the_title( $post_id ) ),
				\wp_kses_post( $thumbnail )
			);
			return;
		}

		echo \wp_kses_post( $thumbnail );
	}

	/**
	 * Output compact column width, thumbnail, and live badge styles on the Books list screen.
	 *
	 * @return void
	 */
	public function render_admin_column_styles(): void {
		$screen = function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		if ( ! $screen instanceof \WP_Screen || self::POST_TYPE !== $screen->post_type ) {
			return;
		}
		echo '<style>
			.wp-list-table .column-mwp_book_cover { width: 64px; text-align: center; }
			.wp-list-table .mwp-book-cover-thumb { width: 48px; height: auto; max-height: 72px; object-fit: cover; border-radius: 2px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15); vertical-align: middle; }
			.wp-list-table .mwp-book-cover-empty { color: #8c8f94; }
			.wp-list-table .column-mwp_book_live { width: 72px; }
			.wp-list-table .mwp-book-live-badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; line-height: 1.4; }
			.wp-list-table .mwp-book-live-badge.is-live { background: #edfaef; color: #007017; border: 1px solid #b8e6bf; }
			.wp-list-table .mwp-book-live-badge.is-off { background: #f6f7f7; color: #646970; border: 1px solid #dcdcde; }
		</style>';
	}

	/**
	 * Allow EPUB uploads so book sync can attach `.epub` deliverables.
	 *
	 * @param array<string, string> $mimes Allowed MIME types keyed by extension.
	 * @return array<string, string>
	 */
	public function allow_epub_upload_mime( array $mimes ): array {
		$mimes['epub'] = 'application/epub+zip';
		return $mimes;
	}

	/**
	 * Redirect the /books/ post type archive to the homepage catalogue.
	 *
	 * @return void
	 */
	public function redirect_book_archive_to_home(): void {
		if ( \is_post_type_archive( self::POST_TYPE ) ) {
			\wp_safe_redirect( \home_url( '/' ), 301 );
			exit;
		}
	}

	/**
	 * Include `book` posts in main category and tag archive queries.
	 *
	 * @param mixed $query Active WP_Query instance.
	 * @return void
	 */
	public function include_books_in_taxonomy_archives( mixed $query ): void {
		if ( ! is_object( $query ) || ! method_exists( $query, 'is_main_query' ) ) {
			return;
		}
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return;
		}
		if ( ! $query->is_main_query() ) {
			return;
		}
		$is_category = method_exists( $query, 'is_category' ) && (bool) $query->is_category();
		$is_tag      = method_exists( $query, 'is_tag' ) && (bool) $query->is_tag();
		if ( ! $is_category && ! $is_tag ) {
			return;
		}
		$post_type = method_exists( $query, 'get' ) ? $query->get( 'post_type' ) : null;
		if ( empty( $post_type ) || 'post' === $post_type ) {
			if ( method_exists( $query, 'set' ) ) {
				$query->set( 'post_type', array( 'post', self::POST_TYPE ) );
			}
		} elseif ( is_array( $post_type ) && ! in_array( self::POST_TYPE, $post_type, true ) ) {
			$post_type[] = self::POST_TYPE;
			if ( method_exists( $query, 'set' ) ) {
				$query->set( 'post_type', $post_type );
			}
		}
	}

	/**
	 * Determine whether a book is marked LIVE.
	 *
	 * @param int $book_id Book post ID.
	 * @return bool
	 */
	public static function is_book_live( int $book_id ): bool {
		if ( $book_id <= 0 ) {
			return false;
		}
		return (bool) filter_var( \get_post_meta( $book_id, self::META_LIVE, true ), FILTER_VALIDATE_BOOLEAN );
	}

	/**
	 * Hide non-LIVE books and their chapters from all public queries.
	 *
	 * @param string $where Existing SQL WHERE clause.
	 * @param mixed  $query Active WP_Query instance.
	 * @return string
	 */
	public function filter_non_live_books_and_chapters_where( string $where, mixed $query ): string {
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return $where;
		}
		if ( ! is_object( $query ) || ! method_exists( $query, 'get' ) ) {
			return $where;
		}
		if ( method_exists( $query, 'is_preview' ) && $query->is_preview() ) {
			return $where;
		}
		if ( defined( 'REST_REQUEST' ) && REST_REQUEST && \current_user_can( 'edit_posts' ) ) {
			return $where;
		}

		$post_type  = $query->get( 'post_type' );
		$post_types = is_array( $post_type ) ? $post_type : ( '' !== (string) $post_type ? array( (string) $post_type ) : array() );
		$relevant   = empty( $post_types ) || ! empty( array_intersect( $post_types, array( 'any', self::POST_TYPE, 'chapter' ) ) );
		if ( ! $relevant ) {
			return $where;
		}

		global $wpdb;
		$live_meta = self::META_LIVE;

		$where .= " AND (
			{$wpdb->posts}.post_type != 'book'
			OR EXISTS (
				SELECT 1 FROM {$wpdb->postmeta} mwp_live_pm
				WHERE mwp_live_pm.post_id = {$wpdb->posts}.ID
					AND mwp_live_pm.meta_key = '{$live_meta}'
					AND mwp_live_pm.meta_value = '1'
			)
		) AND (
			{$wpdb->posts}.post_type != 'chapter'
			OR EXISTS (
				SELECT 1 FROM {$wpdb->postmeta} mwp_chap_pm
				INNER JOIN {$wpdb->postmeta} mwp_parent_live_pm
					ON mwp_parent_live_pm.post_id = CAST(mwp_chap_pm.meta_value AS UNSIGNED)
				WHERE mwp_chap_pm.post_id = {$wpdb->posts}.ID
					AND mwp_chap_pm.meta_key = '_mwp_chapter_book_id'
					AND mwp_parent_live_pm.meta_key = '{$live_meta}'
					AND mwp_parent_live_pm.meta_value = '1'
			)
		)";

		return $where;
	}

	/**
	 * Register the `book` custom post type.
	 *
	 * @return void
	 */
	public function register_post_type(): void {
		$labels = array(
			'name'                  => \__( 'Books', 'mwp-publishing' ),
			'singular_name'         => \__( 'Book', 'mwp-publishing' ),
			'menu_name'             => \__( 'Publishing', 'mwp-publishing' ),
			'name_admin_bar'        => \__( 'Book', 'mwp-publishing' ),
			'add_new'               => \__( 'Add New', 'mwp-publishing' ),
			'add_new_item'          => \__( 'Add New Book', 'mwp-publishing' ),
			'new_item'              => \__( 'New Book', 'mwp-publishing' ),
			'edit_item'             => \__( 'Edit Book', 'mwp-publishing' ),
			'view_item'             => \__( 'View Book', 'mwp-publishing' ),
			'all_items'             => \__( 'Books', 'mwp-publishing' ),
			'search_items'          => \__( 'Search Books', 'mwp-publishing' ),
			'not_found'             => \__( 'No books found.', 'mwp-publishing' ),
			'not_found_in_trash'    => \__( 'No books found in Trash.', 'mwp-publishing' ),
			'featured_image'        => \__( 'Cover Image', 'mwp-publishing' ),
			'set_featured_image'    => \__( 'Set cover image', 'mwp-publishing' ),
			'remove_featured_image' => \__( 'Remove cover image', 'mwp-publishing' ),
			'use_featured_image'    => \__( 'Use as cover image', 'mwp-publishing' ),
		);

		\register_post_type(
			self::POST_TYPE,
			array(
				'labels'             => $labels,
				'public'             => true,
				'publicly_queryable' => true,
				'show_ui'            => true,
				'show_in_menu'       => true,
				'show_in_rest'       => true,
				'query_var'          => true,
				'rewrite'            => array(
					'slug'       => 'books',
					'with_front' => false,
				),
				'capability_type'    => 'post',
				'has_archive'        => true,
				'hierarchical'       => false,
				'menu_position'      => 4,
				'menu_icon'          => 'dashicons-book-alt',
				'supports'           => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'page-attributes' ),
				'taxonomies'         => array( 'category', 'post_tag' ),
			)
		);
	}

	/**
	 * Route the Books post type and settings page into Modern -> Publishing.
	 *
	 * @param array<string, string> $map Existing submenu category map.
	 * @return array<string, string>
	 */
	public function register_menu_category( array $map ): array {
		$map[ 'edit.php?post_type=' . self::POST_TYPE ] = 'publishing';
		$map['mwp-publishing-settings']                 = 'publishing';
		return $map;
	}

	/**
	 * Register post meta fields matching `book.json` and `library.json`.
	 *
	 * @return void
	 */
	public function register_post_meta(): void {
		$string_fields = array(
			'_mwp_book_subtitle',
			'_mwp_book_author',
			'_mwp_book_publisher',
			'_mwp_book_language',
			'_mwp_book_version',
			'_mwp_book_status',
			'_mwp_book_scrivener',
			'_mwp_book_chapters_directory',
			'_mwp_book_chapters',
		);

		foreach ( $string_fields as $meta_key ) {
			\register_post_meta(
				self::POST_TYPE,
				$meta_key,
				array(
					'type'              => 'string',
					'single'            => true,
					'show_in_rest'      => true,
					'sanitize_callback' => 'sanitize_text_field',
					'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
				)
			);
		}

		foreach ( array( '_mwp_book_interior_pdf_id', '_mwp_book_epub_id' ) as $attachment_meta_key ) {
			\register_post_meta(
				self::POST_TYPE,
				$attachment_meta_key,
				array(
					'type'              => 'integer',
					'single'            => true,
					'show_in_rest'      => true,
					'sanitize_callback' => 'absint',
					'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
				)
			);
		}

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_amazon_url',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'esc_url_raw',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_repo',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'esc_url_raw',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_icon',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'esc_url_raw',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_year',
			array(
				'type'              => 'integer',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'absint',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_price',
			array(
				'type'              => 'number',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => static fn( $val ): float => max( 0.0, (float) $val ),
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_currency',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => static function ( $val ): string {
					$currency = strtoupper( trim( \sanitize_text_field( (string) $val ) ) );
					return '' !== $currency ? $currency : 'GBP';
				},
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_zero_code_blocks',
			array(
				'type'              => 'boolean',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_exclude_membership',
			array(
				'type'              => 'boolean',
				'single'            => true,
				'default'           => false,
				'show_in_rest'      => true,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_book_requires_coder',
			array(
				'type'              => 'boolean',
				'single'            => true,
				'default'           => false,
				'show_in_rest'      => true,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			self::META_LIVE,
			array(
				'type'              => 'boolean',
				'single'            => true,
				'default'           => false,
				'show_in_rest'      => true,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);
	}

	/**
	 * Resolve the optional icon URL configured on a Book post.
	 *
	 * @param int $book_id Book post ID.
	 * @return string
	 */
	public static function get_icon_url( int $book_id ): string {
		if ( $book_id <= 0 ) {
			return '';
		}

		return trim( (string) \get_post_meta( $book_id, '_mwp_book_icon', true ) );
	}

	/**
	 * Enqueue the Gutenberg Document Setting Panel script for `book` posts.
	 *
	 * @return void
	 */
	public function enqueue_editor_assets(): void {
		$screen = \function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		if ( ! $screen || self::POST_TYPE !== $screen->post_type ) {
			return;
		}

		if ( \function_exists( 'wp_enqueue_media' ) ) {
			\wp_enqueue_media();
		}

		$plugin_file = dirname( __DIR__, 2 ) . '/mwp-publishing.php';
		$script_path = dirname( __DIR__, 2 ) . '/assets/js/book-metadata-sidebar.js';
		$version     = file_exists( $script_path ) ? (string) filemtime( $script_path ) : \ModernWordPress\Publishing\Plugin::VERSION;

		\wp_enqueue_script(
			'mwp-publishing-book-metadata-sidebar',
			\plugins_url( 'assets/js/book-metadata-sidebar.js', $plugin_file ),
			array( 'wp-plugins', 'wp-editor', 'wp-element', 'wp-components', 'wp-data', 'wp-i18n' ),
			$version,
			true
		);
	}

	/**
	 * Register the Book Metadata meta box (Classic Editor fallback only).
	 *
	 * @return void
	 */
	public function add_meta_box(): void {
		$screen = \function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		if ( $screen && $screen->is_block_editor() ) {
			return;
		}

		\add_meta_box(
			'mwp-publishing-book-metadata',
			\__( 'Book Metadata', 'mwp-publishing' ),
			array( $this, 'render_meta_box' ),
			self::POST_TYPE,
			'normal',
			'high'
		);
	}

	/**
	 * Render the Book Metadata meta box.
	 *
	 * @param \WP_Post $post Current post object.
	 * @return void
	 */
	public function render_meta_box( \WP_Post $post ): void {
		\wp_nonce_field( self::NONCE_ACTION, self::NONCE_NAME );

		$subtitle           = (string) \get_post_meta( $post->ID, '_mwp_book_subtitle', true );
		$author             = (string) \get_post_meta( $post->ID, '_mwp_book_author', true );
		$publisher          = (string) \get_post_meta( $post->ID, '_mwp_book_publisher', true );
		$language           = (string) \get_post_meta( $post->ID, '_mwp_book_language', true );
		$version            = (string) \get_post_meta( $post->ID, '_mwp_book_version', true );
		$year               = (string) \get_post_meta( $post->ID, '_mwp_book_year', true );
		$price              = (string) \get_post_meta( $post->ID, '_mwp_book_price', true );
		$currency           = strtoupper( trim( (string) \get_post_meta( $post->ID, '_mwp_book_currency', true ) ) ) ?: 'GBP';
		$status             = (string) \get_post_meta( $post->ID, '_mwp_book_status', true );
		$scrivener          = (string) \get_post_meta( $post->ID, '_mwp_book_scrivener', true );
		$chapters_directory = (string) \get_post_meta( $post->ID, '_mwp_book_chapters_directory', true );
		$chapters_raw       = (string) \get_post_meta( $post->ID, '_mwp_book_chapters', true );
		$amazon_url         = (string) \get_post_meta( $post->ID, '_mwp_book_amazon_url', true );
		$repo_url           = (string) \get_post_meta( $post->ID, '_mwp_book_repo', true );
		$icon_url           = (string) \get_post_meta( $post->ID, '_mwp_book_icon', true );
		$zero_code_blocks   = (bool) \get_post_meta( $post->ID, '_mwp_book_zero_code_blocks', true );
		$is_live            = self::is_book_live( $post->ID );
		?>
		<table class="form-table" role="presentation">
			<tbody>
				<tr>
					<th scope="row"><?php \esc_html_e( 'LIVE', 'mwp-publishing' ); ?></th>
					<td>
						<label for="mwp_book_live">
							<input type="checkbox" id="mwp_book_live" name="mwp_book_live" value="1" <?php \checked( $is_live ); ?> />
							<?php \esc_html_e( 'Visible on the public site (library, chapters, categories, authors, and tags)', 'mwp-publishing' ); ?>
						</label>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_subtitle"><?php \esc_html_e( 'Subtitle', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_subtitle" name="mwp_book_subtitle" value="<?php echo \esc_attr( $subtitle ); ?>" class="large-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_author"><?php \esc_html_e( 'Author', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_author" name="mwp_book_author" value="<?php echo \esc_attr( $author ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_publisher"><?php \esc_html_e( 'Publisher', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_publisher" name="mwp_book_publisher" value="<?php echo \esc_attr( $publisher ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_language"><?php \esc_html_e( 'Language', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_language" name="mwp_book_language" value="<?php echo \esc_attr( $language ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_version"><?php \esc_html_e( 'Version', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_version" name="mwp_book_version" value="<?php echo \esc_attr( $version ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_year"><?php \esc_html_e( 'Year', 'mwp-publishing' ); ?></label></th>
					<td><input type="number" id="mwp_book_year" name="mwp_book_year" value="<?php echo \esc_attr( $year ); ?>" class="small-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_price"><?php \esc_html_e( 'Price', 'mwp-publishing' ); ?></label></th>
					<td>
						<input type="number" id="mwp_book_price" name="mwp_book_price" value="<?php echo \esc_attr( $price ); ?>" min="0" step="0.01" class="small-text" placeholder="0" />
						<input type="text" id="mwp_book_currency" name="mwp_book_currency" value="<?php echo \esc_attr( $currency ); ?>" maxlength="3" class="small-text" placeholder="GBP" aria-label="<?php \esc_attr_e( 'Currency', 'mwp-publishing' ); ?>" />
						<p class="description"><?php \esc_html_e( 'Set to 0 or leave empty for Free.', 'mwp-publishing' ); ?></p>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_status"><?php \esc_html_e( 'Status', 'mwp-publishing' ); ?></label></th>
					<td>
						<input type="text" id="mwp_book_status" name="mwp_book_status" value="<?php echo \esc_attr( $status ); ?>" class="regular-text" placeholder="draft | in-progress | published" />
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_scrivener"><?php \esc_html_e( 'Scrivener Project', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_scrivener" name="mwp_book_scrivener" value="<?php echo \esc_attr( $scrivener ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_chapters_directory"><?php \esc_html_e( 'Chapters Directory', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_book_chapters_directory" name="mwp_book_chapters_directory" value="<?php echo \esc_attr( $chapters_directory ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_chapters"><?php \esc_html_e( 'Table of Contents (JSON)', 'mwp-publishing' ); ?></label></th>
					<td>
						<textarea id="mwp_book_chapters" name="mwp_book_chapters" rows="6" class="large-text code"><?php echo \esc_textarea( $chapters_raw ); ?></textarea>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_amazon_url"><?php \esc_html_e( 'Amazon URL', 'mwp-publishing' ); ?></label></th>
					<td><input type="url" id="mwp_book_amazon_url" name="mwp_book_amazon_url" value="<?php echo \esc_attr( $amazon_url ); ?>" class="large-text" placeholder="https://www.amazon.co.uk/..." /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_repo"><?php \esc_html_e( 'GitHub Repo', 'mwp-publishing' ); ?></label></th>
					<td><input type="url" id="mwp_book_repo" name="mwp_book_repo" value="<?php echo \esc_attr( $repo_url ); ?>" class="large-text" placeholder="https://github.com/..." /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_book_icon"><?php \esc_html_e( 'Icon URL (optional)', 'mwp-publishing' ); ?></label></th>
					<td><input type="url" id="mwp_book_icon" name="mwp_book_icon" value="<?php echo \esc_attr( $icon_url ); ?>" class="large-text" placeholder="<?php echo \esc_attr( \get_site_icon_url( 64 ) ); ?>" /></td>
				</tr>
				<tr>
					<th scope="row"><?php \esc_html_e( 'Zero Code Blocks', 'mwp-publishing' ); ?></th>
					<td>
						<label for="mwp_book_zero_code_blocks">
							<input type="checkbox" id="mwp_book_zero_code_blocks" name="mwp_book_zero_code_blocks" value="1" <?php \checked( $zero_code_blocks ); ?> />
							<?php \esc_html_e( 'Enforce prose-only technical manuscript (zero fenced code blocks)', 'mwp-publishing' ); ?>
						</label>
					</td>
				</tr>
			</tbody>
		</table>
		<?php
	}

	/**
	 * Persist Book Metadata fields on post save.
	 *
	 * @param int $post_id Saved post ID.
	 * @return void
	 */
	public function save_meta_box( int $post_id ): void {
		if ( ! isset( $_POST[ self::NONCE_NAME ] ) ) {
			return;
		}

		$nonce = \sanitize_text_field( \wp_unslash( $_POST[ self::NONCE_NAME ] ) );
		if ( ! \wp_verify_nonce( $nonce, self::NONCE_ACTION ) ) {
			return;
		}

		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}

		if ( ! \current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		$text_fields = array(
			'mwp_book_subtitle'           => '_mwp_book_subtitle',
			'mwp_book_author'             => '_mwp_book_author',
			'mwp_book_publisher'          => '_mwp_book_publisher',
			'mwp_book_language'           => '_mwp_book_language',
			'mwp_book_version'            => '_mwp_book_version',
			'mwp_book_status'             => '_mwp_book_status',
			'mwp_book_scrivener'          => '_mwp_book_scrivener',
			'mwp_book_chapters_directory' => '_mwp_book_chapters_directory',
		);

		foreach ( $text_fields as $input_key => $meta_key ) {
			if ( isset( $_POST[ $input_key ] ) ) {
				\update_post_meta(
					$post_id,
					$meta_key,
					\sanitize_text_field( \wp_unslash( $_POST[ $input_key ] ) )
				);
			}
		}

		if ( isset( $_POST['mwp_book_amazon_url'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_book_amazon_url',
				\esc_url_raw( (string) \wp_unslash( $_POST['mwp_book_amazon_url'] ) )
			);
		}

		if ( isset( $_POST['mwp_book_repo'] ) ) {
			$repo_url = \esc_url_raw( trim( (string) \wp_unslash( $_POST['mwp_book_repo'] ) ) );
			if ( '' !== $repo_url ) {
				\update_post_meta( $post_id, '_mwp_book_repo', $repo_url );
			} else {
				\delete_post_meta( $post_id, '_mwp_book_repo' );
			}
		}

		if ( isset( $_POST['mwp_book_icon'] ) ) {
			$icon_url = \esc_url_raw( trim( (string) \wp_unslash( $_POST['mwp_book_icon'] ) ) );
			if ( '' !== $icon_url ) {
				\update_post_meta( $post_id, '_mwp_book_icon', $icon_url );
			} else {
				\delete_post_meta( $post_id, '_mwp_book_icon' );
			}
		}

		if ( isset( $_POST['mwp_book_year'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_book_year',
				\absint( \wp_unslash( $_POST['mwp_book_year'] ) )
			);
		}

		if ( isset( $_POST['mwp_book_price'] ) ) {
			$price = max( 0.0, (float) \wp_unslash( $_POST['mwp_book_price'] ) );
			\update_post_meta( $post_id, '_mwp_book_price', $price );
		}

		if ( isset( $_POST['mwp_book_currency'] ) ) {
			$currency = strtoupper( trim( \sanitize_text_field( (string) \wp_unslash( $_POST['mwp_book_currency'] ) ) ) );
			\update_post_meta( $post_id, '_mwp_book_currency', '' !== $currency ? $currency : 'GBP' );
		}

		if ( isset( $_POST['mwp_book_chapters'] ) ) {
			$raw_chapters = (string) \wp_unslash( $_POST['mwp_book_chapters'] );
			$decoded      = json_decode( $raw_chapters, true );
			if ( is_array( $decoded ) ) {
				\update_post_meta(
					$post_id,
					'_mwp_book_chapters',
					(string) \wp_json_encode( $decoded )
				);
			}
		}

		if ( isset( $_POST['mwp_book_zero_code_blocks'] ) ) {
			\update_post_meta( $post_id, '_mwp_book_zero_code_blocks', true );
		} else {
			\delete_post_meta( $post_id, '_mwp_book_zero_code_blocks' );
		}

		\update_post_meta( $post_id, self::META_LIVE, isset( $_POST['mwp_book_live'] ) ? '1' : '0' );
	}
}
