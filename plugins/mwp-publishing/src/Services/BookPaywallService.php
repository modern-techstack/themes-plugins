<?php
/**
 * Book Paywall & Checkout Integration Service
 *
 * Renders Stripe Checkout triggers (`data-mts-buy`) and entitlement gates
 * (`data-mts-gate`) for paid books and chapters on Modern Publishing.
 *
 * @package ModernWordPress\Publishing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Services;

/**
 * Class BookPaywallService
 */
final class BookPaywallService {

	private const COURSE_BOOK_SLUGS = array( 'modern-flash', 'modern-wordpress' );

	private static ?self $instance = null;

	private static bool $bypass_gate = false;

	private function __construct() {
	}

	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	public function register(): void {
		\add_filter( 'the_content', array( $this, 'filter_book_or_chapter_content' ), 25 );
		\add_action( 'rest_api_init', array( $this, 'register_rest_routes' ) );
		\add_filter( 'rest_prepare_' . ChapterPostTypeService::POST_TYPE, array( $this, 'redact_rest_chapter_content' ), 10, 2 );
	}

	public function register_rest_routes(): void {
		\register_rest_route(
			'mwp-publishing/v1',
			'/chapter/(?P<id>\d+)/content',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_chapter_content' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'id' => array(
						'validate_callback' => static fn( $param ): bool => is_numeric( $param ) && (int) $param > 0,
					),
				),
			)
		);
	}

	/**
	 * Inject Buy Book CTA on paid book pages and entitlement gate on paid chapters (after chapter 1).
	 *
	 * @param string $content Post content HTML.
	 * @return string
	 */
	public function filter_book_or_chapter_content( string $content ): string {
		if ( self::$bypass_gate || \is_admin() || ! \in_the_loop() || ! \is_main_query() ) {
			return $content;
		}

		if ( \is_singular( BookPostTypeService::POST_TYPE ) ) {
			$book = \get_post();
			if ( ! $book instanceof \WP_Post ) {
				return $content;
			}
			$requires_coder = $this->requires_coder( $book );
			if ( \is_user_logged_in() && ! $requires_coder ) {
				return $content;
			}
			$price = $this->get_effective_price( $book );
			if ( $price <= 0.0 ) {
				return $content;
			}
			$product_slug       = 'book-' . $book->post_name;
			$exclude_membership = $this->is_membership_excluded( $book );
			$banner             = $this->render_purchase_banner( $book->post_title, $product_slug, $price, $exclude_membership, $requires_coder );
			return $banner . $content;
		}

		if ( \is_singular( ChapterPostTypeService::POST_TYPE ) ) {
			$chapter = \get_post();
			if ( ! $chapter instanceof \WP_Post ) {
				return $content;
			}

			$book_id = (int) \get_post_meta( $chapter->ID, '_mwp_chapter_book_id', true );
			if ( $book_id <= 0 ) {
				return $content;
			}
			$book = \get_post( $book_id );
			if ( ! $book instanceof \WP_Post ) {
				return $content;
			}

			$requires_coder = $this->requires_coder( $book );
			if ( \is_user_logged_in() && ! $requires_coder ) {
				return $content;
			}

			$price = $this->get_effective_price( $book );
			if ( $price <= 0.0 ) {
				return $content;
			}

			$product_slug       = 'book-' . $book->post_name;
			$exclude_membership = $this->is_membership_excluded( $book );
			$preview_html       = $requires_coder ? '' : $this->truncate_preview_html( $content );
			$lock_html          = $preview_html . $this->render_chapter_gate( $book->post_title, $product_slug, $price, $exclude_membership, $requires_coder );
			$unlock_url         = \rest_url( 'mwp-publishing/v1/chapter/' . $chapter->ID . '/content' );

			return sprintf(
				'<div class="mwp-paywall-gate" data-mts-gate="%s" data-mts-unlock-url="%s"%s%s><div data-mts-lock>%s</div><div data-mts-unlocked hidden></div></div>',
				\esc_attr( $product_slug ),
				\esc_url( $unlock_url ),
				$exclude_membership ? ' data-mts-exclude-membership="1"' : '',
				$requires_coder ? ' data-mts-requires-coder="1"' : '',
				$lock_html
			);
		}

		return $content;
	}

	private function get_effective_price( \WP_Post $book ): float {
		$price = (float) \get_post_meta( $book->ID, '_mwp_book_price', true );
		if ( $price <= 0.0 && in_array( $book->post_name, self::COURSE_BOOK_SLUGS, true ) ) {
			return 25.0;
		}
		return $price;
	}

	private function is_membership_excluded( \WP_Post $book ): bool {
		if ( in_array( $book->post_name, self::COURSE_BOOK_SLUGS, true ) ) {
			return true;
		}
		return (bool) filter_var( \get_post_meta( $book->ID, '_mwp_book_exclude_membership', true ), FILTER_VALIDATE_BOOLEAN );
	}

	private function requires_coder( \WP_Post $book ): bool {
		if ( in_array( $book->post_name, self::COURSE_BOOK_SLUGS, true ) ) {
			return true;
		}
		return (bool) filter_var( \get_post_meta( $book->ID, '_mwp_book_requires_coder', true ), FILTER_VALIDATE_BOOLEAN );
	}

	private function render_purchase_banner( string $title, string $product_slug, float $price, bool $exclude_membership = false, bool $requires_coder = false ): string {
		$formatted_price = number_format( $price, 2 );
		$site_host       = (string) \wp_parse_url( \home_url( '/' ), PHP_URL_HOST );
		$is_local        = in_array( $site_host, array( 'localhost', '127.0.0.1' ), true );
		$account_url     = (string) \apply_filters(
			'mwp_account_url',
			$is_local ? 'http://localhost:3840/account' : 'https://modern-techstack.pro/account'
		);

		$membership_button = $exclude_membership
			? ''
			: sprintf(
				'<button type="button" data-mts-buy="pro" data-mts-book="%s" data-mts-owned-label="Membership Active" style="padding:0.6rem 1.1rem;border:1px solid #d4d4d8;border-radius:6px;background:#fff;color:#111827;font-weight:600;cursor:pointer;">Membership (All Books)</button>',
				\esc_attr( $product_slug )
			);

		$course_note = $exclude_membership
			? '<div style="font-size:0.8125rem;opacity:0.75;margin-top:0.2rem;">Not included in Membership' . ( $requires_coder ? ' &middot; Coder (GitHub) account required for private course repos' : '' ) . '</div>'
			: '';

		return sprintf(
			'<div class="mwp-book-purchase-bar" data-mts-purchase-bar="%s"%s style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.25rem;margin:0 0 1.5rem;border:1px solid #d4d4d8;border-radius:8px;background:#fafafa;">' .
			'<div><strong>%s</strong> <span style="opacity:0.75;">&middot; &pound;%s</span>%s</div>' .
			'<div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;">' .
			'<button type="button" data-mts-buy="%s" data-mts-book="%s"%s data-mts-owned-label="Unlocked in Library" style="padding:0.6rem 1.1rem;border:none;border-radius:6px;background:#111827;color:#fff;font-weight:600;cursor:pointer;">Buy Book (&pound;%s)</button>' .
			'%s' .
			'<a href="%s" style="font-size:0.875rem;color:inherit;">Account</a>' .
			'</div></div>',
			\esc_attr( $product_slug ),
			$exclude_membership ? ' data-mts-exclude-membership="1"' : '',
			\esc_html( $title ),
			\esc_html( $formatted_price ),
			$course_note,
			\esc_attr( $product_slug ),
			\esc_attr( $product_slug ),
			$exclude_membership ? ' data-mts-exclude-membership="1"' : '',
			\esc_html( $formatted_price ),
			$membership_button,
			\esc_url( $account_url )
		);
	}

	private function render_chapter_gate( string $book_title, string $product_slug, float $price, bool $exclude_membership = false, bool $requires_coder = false ): string {
		$formatted_price   = number_format( $price, 2 );
		$gate_copy         = $exclude_membership
			? sprintf(
				'This course book is &pound;%s (not included in Membership).%s',
				\esc_html( $formatted_price ),
				$requires_coder ? ' A Coder (GitHub) account is required to access the private course repositories.' : ''
			)
			: sprintf(
				'Buy this single book for &pound;%s, or get a Membership to unlock every book.',
				\esc_html( $formatted_price )
			);
		$membership_button = $exclude_membership
			? ''
			: sprintf(
				'<button type="button" data-mts-buy="pro" data-mts-book="%s" data-mts-owned-label="Membership Active" style="padding:0.7rem 1.15rem;border:1px solid #111827;border-radius:6px;background:#fff;color:#111827;font-weight:600;cursor:pointer;">Membership (All Books)</button>',
				\esc_attr( $product_slug )
			);

		return sprintf(
			'<div class="mwp-chapter-lock" style="padding:2rem;border:1px solid #d4d4d8;border-radius:8px;background:#fafafa;text-align:center;margin:1.5rem 0;">' .
			'<h3 style="margin-top:0;">Continue reading %s</h3>' .
			'<p style="opacity:0.8;">%s</p>' .
			'<div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-top:1rem;">' .
			'<button type="button" data-mts-buy="%s" data-mts-book="%s"%s data-mts-owned-label="Unlocked" style="padding:0.7rem 1.25rem;border:none;border-radius:6px;background:#111827;color:#fff;font-weight:600;cursor:pointer;">Buy Book (&pound;%s)</button>' .
			'%s' .
			'<button type="button" data-mts-signin-open onclick="if(!document.querySelector(\'[data-mts-signin-dialog]\')&&window.mtsAccount){window.mtsAccount.signIn();}" style="padding:0.7rem 1.1rem;border:1px solid #d4d4d8;border-radius:6px;background:#fff;color:#111827;cursor:pointer;">Already purchased? Sign in</button>' .
			'</div></div>',
			\esc_html( $book_title ),
			$gate_copy,
			\esc_attr( $product_slug ),
			\esc_attr( $product_slug ),
			$exclude_membership ? ' data-mts-exclude-membership="1"' : '',
			\esc_html( $formatted_price ),
			$membership_button
		);
	}

	private function truncate_preview_html( string $content ): string {
		if ( preg_match_all( '/<p\b[^>]*>.*?<\/p>/is', $content, $matches ) && ! empty( $matches[0] ) ) {
			$preview = implode( "\n", array_slice( $matches[0], 0, 8 ) );
		} else {
			$preview = '<p>' . \esc_html( \wp_trim_words( \wp_strip_all_tags( $content ), 320 ) ) . '</p>';
		}

		return '<div class="mwp-chapter-preview" style="mask-image:linear-gradient(180deg,#000 55%,transparent);-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);">' . $preview . '</div>';
	}

	/**
	 * Determine the required entitlement slug for a chapter, or null if free.
	 */
	private function get_required_slug_for_chapter( \WP_Post $chapter ): ?string {
		$book_id = (int) \get_post_meta( $chapter->ID, '_mwp_chapter_book_id', true );
		if ( $book_id <= 0 ) {
			return null;
		}
		$book = \get_post( $book_id );
		if ( ! $book instanceof \WP_Post ) {
			return null;
		}

		$price = $this->get_effective_price( $book );
		if ( $price <= 0.0 ) {
			return null;
		}

		return 'book-' . $book->post_name;
	}

	/**
	 * Redact gated chapter content from public /wp/v2/chapter REST responses.
	 *
	 * @param \WP_REST_Response $response REST response.
	 * @param \WP_Post          $post     Chapter post object.
	 */
	public function redact_rest_chapter_content( \WP_REST_Response $response, \WP_Post $post ): \WP_REST_Response {
		$book_id        = (int) \get_post_meta( $post->ID, '_mwp_chapter_book_id', true );
		$book           = $book_id > 0 ? \get_post( $book_id ) : null;
		$requires_coder = $book instanceof \WP_Post ? $this->requires_coder( $book ) : false;
		if ( ! $requires_coder && \current_user_can( 'edit_post', $post->ID ) ) {
			return $response;
		}
		$required_slug = $this->get_required_slug_for_chapter( $post );
		if ( null === $required_slug ) {
			return $response;
		}

		$data = $response->get_data();
		if ( is_array( $data ) && isset( $data['content'] ) && is_array( $data['content'] ) ) {
			$data['content']['rendered'] = '';
			$response->set_data( $data );
		}
		return $response;
	}

	/**
	 * Return full chapter HTML after verifying Firebase entitlement server-side.
	 *
	 * @param \WP_REST_Request $request REST request.
	 * @return \WP_REST_Response|\WP_Error
	 */
	public function rest_get_chapter_content( \WP_REST_Request $request ) {
		$chapter_id = (int) $request->get_param( 'id' );
		$chapter    = \get_post( $chapter_id );
		if ( ! $chapter instanceof \WP_Post || ChapterPostTypeService::POST_TYPE !== $chapter->post_type || 'publish' !== $chapter->post_status ) {
			return new \WP_Error( 'not_found', 'Chapter not found.', array( 'status' => 404 ) );
		}

		$book_id = (int) \get_post_meta( $chapter->ID, '_mwp_chapter_book_id', true );
		if ( $book_id > 0 && ! \current_user_can( 'edit_post', $chapter->ID ) ) {
			$is_live = (bool) filter_var( \get_post_meta( $book_id, '_mwp_book_live', true ), FILTER_VALIDATE_BOOLEAN );
			if ( ! $is_live ) {
				return new \WP_Error( 'not_found', 'Chapter not found.', array( 'status' => 404 ) );
			}
		}

		$book               = $book_id > 0 ? \get_post( $book_id ) : null;
		$requires_coder     = $book instanceof \WP_Post ? $this->requires_coder( $book ) : false;
		$required_slug      = $this->get_required_slug_for_chapter( $chapter );
		if ( null !== $required_slug && ( $requires_coder || ! \current_user_can( 'edit_post', $chapter->ID ) ) ) {
			$auth_header = (string) $request->get_header( 'authorization' );
			if ( 0 !== strpos( $auth_header, 'Bearer ' ) ) {
				return new \WP_Error( 'unauthorized', 'Sign in required.', array( 'status' => 401 ) );
			}
			$token = trim( substr( $auth_header, 7 ) );
			if ( '' === $token ) {
				return new \WP_Error( 'unauthorized', 'Sign in required.', array( 'status' => 401 ) );
			}

			$entitlement_data = $this->verify_entitlements_with_token( $token );
			if ( null === $entitlement_data ) {
				return new \WP_Error( 'unauthorized', 'Invalid or expired session.', array( 'status' => 401 ) );
			}

			$exclude_membership = $book instanceof \WP_Post ? $this->is_membership_excluded( $book ) : false;
			if ( ! $this->user_has_entitlement( $entitlement_data, $required_slug, $exclude_membership, $requires_coder ) ) {
				return new \WP_Error( 'forbidden', 'Purchase required to read this chapter.', array( 'status' => 403 ) );
			}
		}

		self::$bypass_gate = true;
		$html              = (string) \apply_filters( 'the_content', $chapter->post_content );
		self::$bypass_gate = false;

		return new \WP_REST_Response( array( 'html' => $html ), 200 );
	}

	/**
	 * Verify Firebase ID token and fetch entitlements from Modern Techstack.
	 *
	 * @return array<string, mixed>|null
	 */
	private function verify_entitlements_with_token( string $token ): ?array {
		$cache_key = 'mwp_ent_' . md5( $token );
		$cached    = \get_transient( $cache_key );
		if ( is_array( $cached ) ) {
			return $cached;
		}

		$entitlements_url = (string) \apply_filters(
			'mwp_entitlements_url',
			'https://us-central1-goldlabel-pr0.cloudfunctions.net/getEntitlements'
		);

		$response = \wp_remote_get(
			$entitlements_url,
			array(
				'timeout' => 8,
				'headers' => array(
					'Authorization' => 'Bearer ' . $token,
				),
			)
		);

		if ( \is_wp_error( $response ) || 200 !== (int) \wp_remote_retrieve_response_code( $response ) ) {
			return null;
		}

		$data = json_decode( (string) \wp_remote_retrieve_body( $response ), true );
		if ( ! is_array( $data ) || empty( $data['uid'] ) ) {
			return null;
		}

		\set_transient( $cache_key, $data, 60 );
		return $data;
	}

	/**
	 * Check whether the verified entitlement payload grants access to a book slug.
	 *
	 * @param array<string, mixed> $entitlement_data   Payload from getEntitlements.
	 * @param string               $required_slug      Product slug (e.g. book-modern-flash).
	 * @param bool                 $exclude_membership Whether Pro/Membership is excluded.
	 * @param bool                 $requires_coder     Whether a Coder (GitHub) role is required.
	 */
	private function user_has_entitlement( array $entitlement_data, string $required_slug, bool $exclude_membership, bool $requires_coder = false ): bool {
		$role         = isset( $entitlement_data['role'] ) ? (string) $entitlement_data['role'] : 'customer';
		$entitlements = isset( $entitlement_data['entitlements'] ) && is_array( $entitlement_data['entitlements'] )
			? $entitlement_data['entitlements']
			: array();

		if ( $requires_coder ) {
			return 'coder' === $role && ! empty( $entitlements[ $required_slug ] );
		}

		if ( in_array( $role, array( 'admin', 'superadmin' ), true ) ) {
			return true;
		}

		if ( ! empty( $entitlements[ $required_slug ] ) ) {
			return true;
		}

		if ( ! $exclude_membership ) {
			if ( in_array( $role, array( 'pro', 'member', 'viewer' ), true ) ) {
				return true;
			}
			if ( ! empty( $entitlements['pro'] ) || ! empty( $entitlements['membership'] ) ) {
				return true;
			}
		}

		return false;
	}
}
