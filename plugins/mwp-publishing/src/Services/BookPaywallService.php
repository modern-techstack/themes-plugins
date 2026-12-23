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
		\add_filter( 'the_content', array( $this, 'filter_book_or_chapter_content' ), 25 );
	}

	/**
	 * Inject Buy Book CTA on paid book pages and entitlement gate on paid chapters (after chapter 1).
	 *
	 * @param string $content Post content HTML.
	 * @return string
	 */
	public function filter_book_or_chapter_content( string $content ): string {
		if ( \is_admin() || \is_user_logged_in() || ! \in_the_loop() || ! \is_main_query() ) {
			return $content;
		}

		if ( \is_singular( BookPostTypeService::POST_TYPE ) ) {
			$book = \get_post();
			if ( ! $book instanceof \WP_Post ) {
				return $content;
			}
			$price = (float) \get_post_meta( $book->ID, '_mwp_book_price', true );
			if ( $price <= 0.0 ) {
				return $content;
			}
			$product_slug = 'book-' . $book->post_name;
			$banner       = $this->render_purchase_banner( $book->post_title, $product_slug, $price );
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

			$book_status = (string) \get_post_meta( $book->ID, '_mwp_book_status', true );
			if ( 'pre-order' === $book_status ) {
				// Keep front matter (menu_order 0) open; truncate all chapter pages with the Pro gate.
				if ( (int) $chapter->menu_order <= 0 ) {
					return $content;
				}
				$preview_html = $this->truncate_preview_html( $content );
				$lock_html    = $preview_html . $this->render_preorder_chapter_gate( $book->post_title );

				return sprintf(
					'<div class="mwp-paywall-gate" data-mts-gate="pro"><div data-mts-lock>%s</div><div data-mts-unlocked hidden>%s</div></div>',
					$lock_html,
					$content
				);
			}

			// Keep Chapter 1 (or menu_order <= 1) open as a free sample on published books.
			if ( (int) $chapter->menu_order <= 1 ) {
				return $content;
			}

			$price = (float) \get_post_meta( $book->ID, '_mwp_book_price', true );
			if ( $price <= 0.0 ) {
				return $content;
			}

			$product_slug = 'book-' . $book->post_name;
			$lock_html    = $this->render_chapter_gate( $book->post_title, $product_slug, $price );

			return sprintf(
				'<div class="mwp-paywall-gate" data-mts-gate="%s"><div data-mts-lock>%s</div><div data-mts-unlocked hidden>%s</div></div>',
				\esc_attr( $product_slug ),
				$lock_html,
				$content
			);
		}

		return $content;
	}

	private function render_purchase_banner( string $title, string $product_slug, float $price ): string {
		$formatted_price = number_format( $price, 2 );
		$site_host       = (string) \wp_parse_url( \home_url( '/' ), PHP_URL_HOST );
		$is_local        = in_array( $site_host, array( 'localhost', '127.0.0.1' ), true );
		$account_url     = (string) \apply_filters(
			'mwp_account_url',
			$is_local ? 'http://localhost:3840/account' : 'https://modern-techstack.pro/account'
		);

		return sprintf(
			'<div class="mwp-book-purchase-bar" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.25rem;margin:0 0 1.5rem;border:1px solid #d4d4d8;border-radius:8px;background:#fafafa;">' .
			'<div><strong>%s</strong> <span style="opacity:0.75;">&middot; &pound;%s</span></div>' .
			'<div style="display:flex;gap:0.75rem;align-items:center;">' .
			'<button type="button" data-mts-buy="%s" data-mts-owned-label="Unlocked in Library" style="padding:0.6rem 1.1rem;border:none;border-radius:6px;background:#111827;color:#fff;font-weight:600;cursor:pointer;">Buy Book (&pound;%s)</button>' .
			'<a href="%s" style="font-size:0.875rem;color:inherit;">Account</a>' .
			'</div></div>',
			\esc_html( $title ),
			\esc_html( $formatted_price ),
			\esc_attr( $product_slug ),
			\esc_html( $formatted_price ),
			\esc_url( $account_url )
		);
	}

	private function render_chapter_gate( string $book_title, string $product_slug, float $price ): string {
		$formatted_price = number_format( $price, 2 );
		return sprintf(
			'<div class="mwp-chapter-lock" style="padding:2rem;border:1px solid #d4d4d8;border-radius:8px;background:#fafafa;text-align:center;margin:1.5rem 0;">' .
			'<h3 style="margin-top:0;">Continue reading %s</h3>' .
			'<p style="opacity:0.8;">Unlock full access to every chapter of this book with a one-off purchase.</p>' .
			'<div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-top:1rem;">' .
			'<button type="button" data-mts-buy="%s" data-mts-owned-label="Unlocked" style="padding:0.7rem 1.25rem;border:none;border-radius:6px;background:#111827;color:#fff;font-weight:600;cursor:pointer;">Buy Book (&pound;%s)</button>' .
			'<button type="button" onclick="window.mtsAccount && window.mtsAccount.signIn()" style="padding:0.7rem 1.1rem;border:1px solid #d4d4d8;border-radius:6px;background:#fff;color:#111827;cursor:pointer;">Already purchased? Sign in</button>' .
			'</div></div>',
			\esc_html( $book_title ),
			\esc_attr( $product_slug ),
			\esc_html( $formatted_price )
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

	private function render_preorder_chapter_gate( string $book_title ): string {
		return sprintf(
			'<div class="mwp-chapter-lock mwp-preorder-lock" style="padding:2rem;border:1px solid #d4d4d8;border-radius:8px;background:#fafafa;text-align:center;margin:1.5rem 0;">' .
			'<h3 style="margin-top:0;">Early access to %s</h3>' .
			'<p style="opacity:0.8;">This title is currently in pre-order. Upgrade to a <strong>Pro</strong> membership to read unpublished chapters before general release.</p>' .
			'<div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-top:1rem;">' .
			'<button type="button" data-mts-buy="pro" data-mts-owned-label="Pro Unlocked" style="padding:0.7rem 1.25rem;border:none;border-radius:6px;background:#111827;color:#fff;font-weight:600;cursor:pointer;">Upgrade to Pro</button>' .
			'<button type="button" onclick="window.mtsAccount && window.mtsAccount.signIn()" style="padding:0.7rem 1.1rem;border:1px solid #d4d4d8;border-radius:6px;background:#fff;color:#111827;cursor:pointer;">Already a Pro member? Sign in</button>' .
			'</div></div>',
			\esc_html( $book_title )
		);
	}
}
