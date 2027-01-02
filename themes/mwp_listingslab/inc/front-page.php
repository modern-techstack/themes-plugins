<?php
/**
 * Listingslab Directory Front Page, Header, and Footer Renderers.
 *
 * Ports the Next.js DirectoryPageContent look and feel into WordPress FSE
 * while querying live `listing` CPT entries and preserving WCAG 2.2 AA.
 *
 * @package ModernWordPress\Theme\Listingslab
 */

declare(strict_types=1);

namespace ModernWordPress\Theme\Listingslab;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Render the inline Listingslab SVG wordmark.
 *
 * @param string $variant 'dark' for white header/banners, 'light' for dark footer.
 * @return string SVG markup.
 */
function get_directory_logo_svg( string $variant = 'dark' ): string {
	$is_light     = 'light' === $variant;
	$primary_text = $is_light ? '#ffffff' : '#222e35';
	$lab_text     = $is_light ? '#97aeff' : '#285aff';
	$subline      = $is_light ? '#ffffff' : '#285aff';
	$dot_colour   = $is_light ? '#ffc414' : '#285aff';

	return sprintf(
		'<svg viewBox="0 0 214 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
			<text x="2" y="32" font-family="-apple-system, BlinkMacSystemFont, \'Plus Jakarta Sans\', \'Inter\', \'Segoe UI\', Roboto, sans-serif" font-size="31" font-weight="800" letter-spacing="-0.8" fill="%1$s">listings</text>
			<text x="117" y="32" font-family="-apple-system, BlinkMacSystemFont, \'Plus Jakarta Sans\', \'Inter\', \'Segoe UI\', Roboto, sans-serif" font-size="31" font-weight="400" letter-spacing="-0.5" fill="%2$s">lab</text>
			<rect x="2" y="40" width="108" height="4.5" rx="2.25" fill="%3$s" />
			<circle cx="168" cy="16" r="3.5" fill="%4$s" />
		</svg>',
		\esc_attr( $primary_text ),
		\esc_attr( $lab_text ),
		\esc_attr( $subline ),
		\esc_attr( $dot_colour )
	);
}

/**
 * Render the sticky white Directory Header.
 *
 * @return string HTML markup.
 */
function render_directory_header(): string {
	$home_url  = \esc_url( \home_url( '/' ) );
	$claim_url = \esc_url( \home_url( '/claim-listing/' ) );
	$score_url = \esc_url( \home_url( '/score/' ) );
	$cats_url  = \esc_url( \home_url( '/categories/' ) );
	$logo_svg  = get_directory_logo_svg( 'dark' );

	ob_start();
	?>
	<header class="ll-dir-header ll-site-header" role="banner">
		<a href="#main-content" class="govuk-skip-link skip-link screen-reader-text">Skip to main content</a>
		<div class="ll-container ll-dir-header__inner">
			<div class="ll-dir-header__left">
				<a href="<?php echo $home_url; ?>" class="ll-dir-logo" aria-label="Listingslab - Home">
					<?php echo $logo_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
				<nav class="ll-dir-nav" aria-label="Primary navigation">
					<a href="<?php echo $home_url; ?>#for-business">Listingslab For Business</a>
					<a href="<?php echo $claim_url; ?>">Add a Business</a>
					<div class="ll-dir-dropdown" data-ll-dropdown>
						<button type="button" aria-expanded="false" aria-controls="ll-resources-menu" data-ll-dropdown-toggle>
							<span>Resources</span>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
						</button>
						<div id="ll-resources-menu" class="ll-dir-dropdown__menu" hidden data-ll-dropdown-menu>
							<a href="<?php echo $score_url; ?>">WordPress Health Score</a>
							<a href="<?php echo $cats_url; ?>">Category Index</a>
							<a href="<?php echo $home_url; ?>#install-pwa">Install PWA</a>
							<a href="<?php echo $home_url; ?>#for-business">Business Guide</a>
						</div>
					</div>
				</nav>
			</div>

			<div class="ll-dir-header__actions">
				<a href="<?php echo $home_url; ?>#directory-results" class="ll-dir-header__link">Browse Directory</a>
				<a href="<?php echo $score_url; ?>" class="ll-dir-header__link">Health Score</a>
				<a href="<?php echo $claim_url; ?>" class="ll-btn-pill">Add your Business</a>
			</div>

			<div class="ll-dir-mobile-actions">
				<a href="<?php echo $claim_url; ?>" class="ll-btn-pill">Add Business</a>
				<button type="button" class="ll-dir-mobile-toggle" aria-label="Toggle Navigation Menu" aria-expanded="false" aria-controls="ll-mobile-drawer" data-ll-mobile-toggle>
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
				</button>
			</div>
		</div>
		<div id="ll-mobile-drawer" class="ll-dir-mobile-drawer" hidden data-ll-mobile-drawer>
			<a href="<?php echo $home_url; ?>#for-business">Listingslab For Business</a>
			<a href="<?php echo $claim_url; ?>">Add a Business</a>
			<a href="<?php echo $score_url; ?>">WordPress Health Score</a>
			<a href="<?php echo $cats_url; ?>">Category Index</a>
			<a href="<?php echo $home_url; ?>#install-pwa">Install PWA</a>
		</div>
	</header>
	<?php
	return (string) preg_replace( '/>\s+</', '><', trim( (string) ob_get_clean() ) );
}
\add_shortcode( 'listingslab_directory_header', __NAMESPACE__ . '\\render_directory_header' );

/**
 * Render the curved charcoal Directory Footer.
 *
 * @return string HTML markup.
 */
function render_directory_footer(): string {
	$home_url  = \esc_url( \home_url( '/' ) );
	$claim_url = \esc_url( \home_url( '/claim-listing/' ) );
	$score_url = \esc_url( \home_url( '/score/' ) );
	$logo_svg  = get_directory_logo_svg( 'light' );
	$uk_map    = \esc_url( \get_theme_file_uri( 'assets/images/uk-map.svg' ) );

	ob_start();
	?>
	<footer class="ll-dir-footer" role="contentinfo">
		<div class="ll-dir-footer__curve" aria-hidden="true">
			<svg height="70" width="100%" viewBox="0 50 100 50" preserveAspectRatio="none">
				<path d="M 0 100 Q 50 0 100 100" fill="#222e35" />
			</svg>
		</div>
		<div class="ll-container ll-dir-footer__inner">
			<div style="position:absolute;right:0;bottom:4rem;opacity:0.05;pointer-events:none;width:360px;" aria-hidden="true">
				<img src="<?php echo $uk_map; ?>" alt="" width="360" height="360" style="width:100%;height:auto;" loading="lazy" />
			</div>

			<div class="ll-dir-footer__top">
				<div>
					<a href="<?php echo $home_url; ?>" class="ll-dir-logo" style="margin-bottom:0.75rem;" aria-label="Listingslab - Home">
						<?php echo $logo_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					</a>
					<p style="font-size:1.25rem;font-weight:700;color:#ffffff;margin:0;">Jumpstart your digital presence on Listingslab</p>
				</div>
				<div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
					<a href="<?php echo $score_url; ?>" style="border:1px solid rgba(255,255,255,0.35);color:#ffffff;border-radius:9999px;padding:0.625rem 1.5rem;font-size:0.875rem;font-weight:600;text-decoration:none;">Health Score</a>
					<a href="<?php echo $claim_url; ?>" class="ll-btn-pill">Add your Business</a>
				</div>
			</div>

			<div class="ll-dir-footer__cols">
				<div>
					<h3>For Business Owners</h3>
					<ul>
						<li><a href="<?php echo $score_url; ?>">WordPress Health Score</a></li>
						<li><a href="<?php echo $claim_url; ?>">Claim Your Listing</a></li>
						<li><a href="<?php echo $home_url; ?>#for-business">Digital Presence</a></li>
						<li><a href="<?php echo $home_url; ?>#install-pwa">Listingslab Business PWA</a></li>
					</ul>
				</div>
				<div>
					<h3>Directory</h3>
					<ul>
						<li><a href="<?php echo $home_url; ?>#directory-results">Featured Listings</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/categories/' ) ); ?>">All Categories</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/tags/' ) ); ?>">Popular Tags</a></li>
					</ul>
				</div>
				<div>
					<h3>Governance &amp; Legal</h3>
					<ul>
						<li><a href="<?php echo \esc_url( \home_url( '/accessibility-statement/' ) ); ?>">Accessibility Statement</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/privacy-notice/' ) ); ?>">Privacy Notice</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/cookies-policy/' ) ); ?>">Cookies Policy</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/terms-and-conditions/' ) ); ?>">Terms and Conditions</a></li>
						<li><a href="<?php echo \esc_url( \home_url( '/vulnerability-disclosure-policy/' ) ); ?>">Vulnerability Disclosure</a></li>
					</ul>
				</div>
				<div>
					<h3>Contact Listingslab</h3>
					<ul>
						<li><a href="<?php echo $claim_url; ?>" style="font-weight:600;color:#ffffff;">Contact Us</a></li>
						<li style="font-weight:600;color:#ffffff;">0800 360 8670</li>
						<li style="font-size:0.75rem;color:#b8c2c7;line-height:1.5;padding-top:0.25rem;">
							100 Bishopsgate,<br />London EC2N 4AG, United Kingdom
						</li>
					</ul>
				</div>
			</div>

			<div class="ll-dir-footer__bottom">
				<p style="margin:0;">Copyright &copy; 1993 - <?php echo \esc_html( gmdate( 'Y' ) ); ?> &bull; Listingslab Operations Ltd (England &amp; Wales)</p>
				<div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
					<a href="#main-content">Back to top &uarr;</a>
				</div>
			</div>
		</div>
	</footer>
	<?php
	return (string) preg_replace( '/>\s+</', '><', trim( (string) ob_get_clean() ) );
}
\add_shortcode( 'listingslab_directory_footer', __NAMESPACE__ . '\\render_directory_footer' );

/**
 * Render the complete Listingslab Directory Front Page.
 *
 * @return string HTML markup.
 */
function render_directory_front_page(): string {
	$claim_url    = \esc_url( \home_url( '/claim-listing/' ) );
	$cats_url     = \esc_url( \home_url( '/categories/' ) );
	$img_base     = \get_theme_file_uri( 'assets/images/' );
	$logo_dark    = get_directory_logo_svg( 'dark' );

	$listings_query = new \WP_Query(
		[
			'post_type'      => 'listing',
			'post_status'    => 'publish',
			'posts_per_page' => -1,
			'orderby'        => 'modified',
			'order'          => 'DESC',
		]
	);

	$listings = [];
	if ( $listings_query->have_posts() ) {
		foreach ( $listings_query->posts as $post ) {
			$cats     = \get_the_category( $post->ID );
			$cat_name = ! empty( $cats ) ? $cats[0]->name : 'Local Business';
			$cat_link = ! empty( $cats ) ? \get_category_link( $cats[0]->term_id ) : $cats_url;
			$city     = trim( (string) \get_post_meta( $post->ID, '_listing_city', true ) );
			$desc     = trim( (string) \get_post_meta( $post->ID, '_listing_meta_description', true ) );
			if ( '' === $desc ) {
				$desc = \wp_strip_all_tags( \get_the_excerpt( $post ) );
			}
			$score     = trim( (string) \get_post_meta( $post->ID, '_listing_score', true ) );
			$thumb_url = \get_the_post_thumbnail_url( $post->ID, 'medium_large' );
			if ( ! $thumb_url ) {
				$thumb_url = default_og_image_url( '', $post->ID );
			}

			$listings[] = [
				'id'       => $post->ID,
				'title'    => \get_the_title( $post ),
				'url'      => \get_permalink( $post ),
				'category' => $cat_name,
				'cat_url'  => $cat_link,
				'city'     => $city,
				'desc'     => $desc,
				'score'    => $score,
				'image'    => (string) $thumb_url,
			];
		}
	}
	\wp_reset_postdata();

	$trending = [ 'Garden', 'Nursery', 'Bakery', 'Hotel', 'Plumbing' ];

	$uk_location_cols = [
		[ 'London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Edinburgh', 'Bristol' ],
		[ 'Liverpool', 'Sheffield', 'Newcastle', 'Belfast', 'Cardiff', 'Nottingham', 'Southampton' ],
		[ 'Brighton', 'Leicester', 'Oxford', 'Cambridge', 'York', 'Aberdeen' ],
	];

	$uk_industry_cols = [
		[ 'Mechanics & MOT', 'Plumbers', 'Electricians', 'Boiler & Heating Engineers', 'Digger & Plant Hire', 'Kitchen Fitters', 'Builders & Joiners' ],
		[ 'Painters & Decorators', 'Tree Surgeons', 'Pest Control', 'House Removals', 'Driveways & Concreters', 'Hairdressers & Salons', 'Breakdown Recovery' ],
		[ 'Dentists', 'Solicitors', 'Blinds & Shutters', 'Mobile Tyres', 'Security Doors & Gates', 'Double Glazing' ],
	];

	$reviews = [
		[
			'initials' => 'FB',
			'name'     => 'F B',
			'text'     => 'Good old-fashioned service. This local tool and plant hire shop is my new go-to. Skip the national chains people, these guys give service and knowledge with a smile at really fair prices.',
		],
		[
			'initials' => 'LO',
			'name'     => 'Lisa O’Brien',
			'text'     => 'Manchester Carpet Studios provided us with a great experience from our initial phone call to showroom visit and finally the fitting. Friendly, helpful, and professional.',
		],
		[
			'initials' => 'TT',
			'name'     => 'Terry Tolbert',
			'text'     => 'Great breakdown recovery company! Quick response on the M1, and excellent service. Highly recommend!',
		],
		[
			'initials' => 'GH',
			'name'     => 'Graham Holmes',
			'text'     => 'Great service, from initial enquiry, site survey and workshop walk round. Kept us informed throughout and did a first class job.',
		],
		[
			'initials' => 'VK',
			'name'     => 'Vince Kartelo',
			'text'     => 'East London Plumbing & Heating are brilliant. Where others had let us down, they delivered on all of their promises and sorted our boiler immediately.',
		],
		[
			'initials' => 'GU',
			'name'     => 'Gary Underhill',
			'text'     => 'Anyone needing a reliable, helpful, trustworthy, and hardworking removals team need go no further than Surrey & London Removals.',
		],
	];

	$features = [
		[
			'id'          => 'add',
			'title'       => 'Add Your Business',
			'description' => 'Boost your Google visibility and reach local customers by creating a free Listingslab for Business profile. It only takes 3 minutes to create your profile and go live on our platform.',
		],
		[
			'id'          => 'customise',
			'title'       => 'Customise Your Profile',
			'description' => 'Manage vital business details such as contact information, services, and locations in one accessible place.',
		],
		[
			'id'          => 'quotes',
			'title'       => 'Receive Quotes & Messages',
			'description' => 'Receive notifications when local customers send quote requests and enquiries directly from your verified profile.',
		],
		[
			'id'          => 'reviews',
			'title'       => 'Read Your Reviews',
			'description' => 'Verified customer reviews build lasting authenticity and strengthen your local reputation across the UK.',
		],
		[
			'id'          => 'performance',
			'title'       => 'See How Your Business Is Doing',
			'description' => 'Track your WordPress Health Score, visibility metrics, and customer engagement from one clear dashboard.',
		],
	];

	ob_start();
	?>
	<div class="ll-front-page" data-ll-front-page>
		<!-- 2. Hero Section -->
		<section class="ll-hero" aria-labelledby="ll-hero-heading">
			<div class="ll-hero__inner">
				<h1 id="ll-hero-heading" class="ll-hero__title">Find the business you need</h1>

				<div class="ll-search-wrap" data-ll-search-wrap>
					<form class="ll-search-bar" data-ll-search-form role="search" aria-label="Search directory listings">
						<div class="ll-search-field">
							<svg class="ll-search-field__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
							<input type="text" id="ll-search-keyword" data-ll-keyword placeholder="Business or Industry" aria-label="Business or Industry" autocomplete="off" />
							<div class="ll-search-dropdown" hidden data-ll-keyword-dropdown>
								<p class="ll-search-dropdown__label">Trending Searches</p>
								<?php foreach ( $trending as $term ) : ?>
									<button type="button" class="ll-search-dropdown__item" data-ll-trending="<?php echo \esc_attr( $term ); ?>">
										<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#285aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
										<span><?php echo \esc_html( $term ); ?></span>
									</button>
								<?php endforeach; ?>
							</div>
						</div>

						<div class="ll-search-divider" aria-hidden="true"></div>

						<div class="ll-search-field">
							<svg class="ll-search-field__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
							<input type="text" id="ll-search-location" data-ll-location placeholder="Location" aria-label="Location" autocomplete="off" />
							<div class="ll-search-dropdown" hidden data-ll-location-dropdown>
								<button type="button" class="ll-search-dropdown__item" style="color:#285aff;font-weight:600;" data-ll-use-location="London">
									<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#285aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
									<span>Use Current Location (London)</span>
								</button>
							</div>
						</div>

						<button type="submit" class="ll-search-submit">Search</button>
					</form>
				</div>

				<div class="ll-trust-badges">
					<?php foreach ( [ 'Local', 'Reviewed', 'Trusted', 'Verified' ] as $badge ) : ?>
						<div class="ll-trust-badge">
							<svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path fill-rule="evenodd" clip-rule="evenodd" d="M8.66008 0.578441C8.87129 0.499895 9.10344 0.499895 9.31464 0.578441L16.7617 3.3712C17.1248 3.50735 17.3656 3.85471 17.3656 4.24306V9.87997C17.3656 13.0541 15.573 15.955 12.7341 17.3742L9.40381 19.0394C9.14198 19.1703 8.83304 19.1703 8.57121 19.0394L5.24089 17.3742C2.40188 15.9551 0.609375 13.0541 0.609375 9.87997V4.24306C0.609375 3.85469 0.850245 3.50733 1.2133 3.3712L8.66008 0.578441ZM12.5072 8.54832C12.8283 8.14685 12.7629 7.56124 12.3614 7.24007C11.96 6.91891 11.3744 6.9835 11.0532 7.38495L8.09554 11.0828L6.9505 9.49179C6.6494 9.07462 6.06817 8.97948 5.651 9.27971C5.23382 9.58082 5.13869 10.162 5.43892 10.5792L7.30134 13.1651C7.47152 13.4016 7.74208 13.5447 8.03268 13.5517C8.32418 13.5596 8.60171 13.4304 8.78324 13.2026L12.5072 8.54832Z" fill="white" />
							</svg>
							<span><?php echo \esc_html( $badge ); ?></span>
						</div>
					<?php endforeach; ?>
				</div>
			</div>

			<div class="ll-hero__wave" aria-hidden="true">
				<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 1920 195" fill="none" preserveAspectRatio="none">
					<path d="M1920 0C1120.46 351.458 306.86 146.441 0 0V195.254H1920V0Z" fill="#F8F8F8" />
				</svg>
			</div>
		</section>

		<!-- 3. Verified Directory Listings Results -->
		<section id="directory-results" class="ll-results-section" aria-labelledby="ll-results-heading">
			<div class="ll-container">
				<div class="ll-results-header">
					<div>
						<div class="ll-kicker">
							<span class="ll-kicker__dot" aria-hidden="true"></span>
							<span class="ll-kicker__text">Verified Directory Listings</span>
						</div>
						<h2 id="ll-results-heading" class="ll-results-title" data-ll-results-heading>
							Latest Listings
						</h2>
					</div>
					<button type="button" class="ll-reset-btn" hidden data-ll-reset>Reset Search Filter</button>
				</div>

				<ul class="ll-listings-grid" data-ll-listings-grid>
					<?php foreach ( $listings as $idx => $item ) : ?>
						<?php
						$search_blob = strtolower(
							$item['title'] . ' ' . $item['category'] . ' ' . $item['desc'] . ' ' . $item['city']
						);
						?>
						<li
							class="ll-dir-card"
							data-ll-card
							data-search="<?php echo \esc_attr( $search_blob ); ?>"
							data-city="<?php echo \esc_attr( strtolower( $item['city'] ) ); ?>"
							<?php echo $idx >= 12 ? 'hidden' : ''; ?>
						>
							<div>
								<div class="ll-dir-card__media">
									<img src="<?php echo \esc_url( $item['image'] ); ?>" alt="" width="400" height="210" loading="lazy" decoding="async" />
								</div>
								<div class="ll-dir-card__top">
									<span class="ll-dir-card__cat"><?php echo \esc_html( $item['category'] ); ?></span>
									<div class="ll-dir-card__badge">
										<svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc414" stroke="#ffc414" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
										<span><?php echo '' !== $item['score'] ? \esc_html( $item['score'] . '/100' ) : '4.9'; ?></span>
									</div>
								</div>
								<h3 class="ll-dir-card__title">
									<a href="<?php echo \esc_url( $item['url'] ); ?>"><?php echo \esc_html( $item['title'] ); ?></a>
								</h3>
								<p class="ll-dir-card__desc"><?php echo \esc_html( $item['desc'] ); ?></p>
							</div>
							<div class="ll-dir-card__footer">
								<span><?php echo '' !== $item['city'] ? \esc_html( $item['city'] ) : 'View Verified Profile'; ?></span>
								<span aria-hidden="true">&rarr;</span>
							</div>
						</li>
					<?php endforeach; ?>
				</ul>

				<div class="ll-no-results" hidden data-ll-no-results>
					<h3 style="font-size:1.125rem;font-weight:700;margin:0 0 0.5rem;">No matching businesses found</h3>
					<p style="font-size:0.875rem;color:#595959;margin:0 0 1.5rem;">Try another category, business name, or UK location.</p>
					<button type="button" class="ll-btn-pill" data-ll-reset>Reset filters</button>
				</div>

				<nav class="ll-pagination" aria-label="Listings pagination" data-ll-pagination hidden></nav>
			</div>
		</section>

		<!-- 4. Easily Discover Local -->
		<section class="ll-section ll-section--muted" aria-labelledby="ll-discover-heading">
			<div class="ll-container">
				<h2 id="ll-discover-heading" class="ll-section__h2 ll-section__h2--center">Easily Discover Local</h2>
				<div class="ll-steps-grid">
					<div class="ll-step-card">
						<img class="ll-step-card__img" src="<?php echo \esc_url( $img_base . 'discover-step-search.svg' ); ?>" alt="" width="120" height="120" loading="lazy" />
						<h3 class="ll-step-card__title">Search for local businesses near you.</h3>
						<p class="ll-step-card__desc">Discover local businesses effortlessly using our search bar. Simply enter the service category or business name, along with your desired location.</p>
					</div>
					<div class="ll-step-card">
						<img class="ll-step-card__img" src="<?php echo \esc_url( $img_base . 'discover-step-compare.svg' ); ?>" alt="" width="120" height="120" loading="lazy" />
						<h3 class="ll-step-card__title">Compare businesses with instant quotes.</h3>
						<p class="ll-step-card__desc">Compare instant quotes, explore businesses and find the perfect fit for your task with ease on our user-friendly platform.</p>
					</div>
					<div class="ll-step-card">
						<img class="ll-step-card__img" src="<?php echo \esc_url( $img_base . 'discover-step-choose.svg' ); ?>" alt="" width="120" height="120" loading="lazy" />
						<h3 class="ll-step-card__title">Choose your ideal business for the job.</h3>
						<p class="ll-step-card__desc">Take the stress out of decision-making. Compare businesses and choose the best one for your task, then share your experience with others.</p>
					</div>
				</div>
			</div>
		</section>

		<!-- 5. Reviews Section -->
		<section class="ll-section ll-section--white" aria-labelledby="ll-reviews-heading">
			<div class="ll-container">
				<div class="ll-reviews-header">
					<div>
						<h2 id="ll-reviews-heading" class="ll-section__h2">Discover the Businesses Everyone Is Talking About.</h2>
						<p style="font-size:1.0625rem;color:#595959;max-width:42rem;margin:0;line-height:1.6;">Join thousands of Listingslab users across the UK who trust us for accurate reviews and verified business profiles.</p>
						<div class="ll-reviews-badges">
							<div style="display:flex;align-items:center;gap:0.5rem;">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="#ffc414" stroke="#ffc414" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
								<span>4 Star Rated Businesses</span>
							</div>
							<div style="display:flex;align-items:center;gap:0.5rem;">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#285aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
								<span>Verified Businesses</span>
							</div>
						</div>
					</div>
					<div class="ll-reviews-controls">
						<a href="<?php echo $claim_url; ?>" class="ll-btn-pill">Add a Business</a>
						<button type="button" class="ll-icon-circle-btn" aria-label="Previous Reviews" data-ll-rev-prev>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
						</button>
						<button type="button" class="ll-icon-circle-btn" aria-label="Next Reviews" data-ll-rev-next>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
						</button>
					</div>
				</div>

				<div class="ll-reviews-grid" data-ll-reviews-grid>
					<?php foreach ( $reviews as $idx => $rev ) : ?>
						<article class="ll-review-card" data-ll-review-card <?php echo $idx >= 3 ? 'hidden' : ''; ?>>
							<div>
								<div class="ll-review-card__stars" role="img" aria-label="5 out of 5 stars">
									<?php for ( $s = 0; $s < 5; $s++ ) : ?>
										<svg width="16" height="16" viewBox="0 0 24 24" fill="#ffc414" stroke="#ffc414" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
									<?php endfor; ?>
								</div>
								<p class="ll-review-card__quote">&ldquo;<?php echo \esc_html( $rev['text'] ); ?>&rdquo;</p>
							</div>
							<div class="ll-review-card__author">
								<div class="ll-review-card__avatar" aria-hidden="true"><?php echo \esc_html( $rev['initials'] ); ?></div>
								<div>
									<p style="font-size:0.875rem;font-weight:700;margin:0;color:#222e35;"><?php echo \esc_html( $rev['name'] ); ?></p>
									<p style="font-size:0.75rem;margin:0;color:#595959;">Verified UK Reviewer</p>
								</div>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- 6. Top 20 Locations in the UK -->
		<section class="ll-section ll-section--muted" aria-labelledby="ll-locations-heading">
			<div class="ll-container">
				<h2 id="ll-locations-heading" class="ll-section__h2" style="margin-bottom:2.5rem;">Top 20 Locations in the UK</h2>
				<div class="ll-locations-grid">
					<div class="ll-uk-map-card">
						<img src="<?php echo \esc_url( $img_base . 'uk-map.svg' ); ?>" alt="Map of the United Kingdom showing top 20 locations in the UK" width="420" height="420" loading="lazy" />
						<span class="ll-map-pin" style="top:28%;left:45%;">Edinburgh</span>
						<span class="ll-map-pin" style="top:52%;left:50%;">Manchester</span>
						<span class="ll-map-pin" style="top:72%;left:62%;">London</span>
					</div>
					<div class="ll-col-3">
						<?php foreach ( $uk_location_cols as $col ) : ?>
							<div>
								<?php foreach ( $col as $loc ) : ?>
									<button type="button" class="ll-chip-link" data-ll-filter-location="<?php echo \esc_attr( $loc ); ?>"><?php echo \esc_html( $loc ); ?></button>
								<?php endforeach; ?>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
		</section>

		<!-- 7. Top 20 Industries -->
		<section class="ll-section ll-section--white" aria-labelledby="ll-industries-heading">
			<div class="ll-container">
				<div class="ll-industries-grid">
					<div>
						<div class="ll-trophy-box" aria-hidden="true">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
						</div>
						<h2 id="ll-industries-heading" class="ll-section__h2">Top 20 Industries</h2>
						<p style="font-size:1rem;color:#595959;line-height:1.6;margin:0 0 2rem;">See the most popular categories UK locals and homeowners are searching for.</p>
						<a href="<?php echo \esc_url( $cats_url ); ?>" class="ll-btn-outline">View All Categories</a>
					</div>
					<div class="ll-col-3">
						<?php foreach ( $uk_industry_cols as $col ) : ?>
							<div>
								<?php foreach ( $col as $ind ) : ?>
									<button type="button" class="ll-chip-link" data-ll-filter-keyword="<?php echo \esc_attr( $ind ); ?>"><?php echo \esc_html( $ind ); ?></button>
								<?php endforeach; ?>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
		</section>

		<!-- 8. Own a Local Business? -->
		<section id="for-business" class="ll-section ll-section--muted" aria-labelledby="ll-own-business-heading">
			<div class="ll-container">
				<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;margin-bottom:3rem;">
					<div>
						<h2 id="ll-own-business-heading" class="ll-section__h2" style="margin-bottom:0.5rem;">Own a Local Business?</h2>
						<p style="font-size:1rem;color:#595959;margin:0;">Reach more local customers with Listingslab for Business.</p>
					</div>
					<a href="<?php echo $claim_url; ?>" class="ll-btn-pill ll-btn-pill--lg">Add Your Business</a>
				</div>

				<div class="ll-accordion" data-ll-accordion>
					<?php foreach ( $features as $idx => $feat ) : ?>
						<?php $is_open = 0 === $idx; ?>
						<div class="ll-accordion__item <?php echo $is_open ? 'is-open' : ''; ?>" data-ll-acc-item>
							<button type="button" class="ll-accordion__trigger" aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>" aria-controls="ll-acc-<?php echo \esc_attr( $feat['id'] ); ?>" data-ll-acc-trigger>
								<span class="ll-accordion__title-wrap">
									<span class="ll-accordion__icon" aria-hidden="true">
										<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
									</span>
									<span class="ll-accordion__title"><?php echo \esc_html( $feat['title'] ); ?></span>
								</span>
								<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
							</button>
							<div id="ll-acc-<?php echo \esc_attr( $feat['id'] ); ?>" class="ll-accordion__panel" <?php echo $is_open ? '' : 'hidden'; ?> data-ll-acc-panel>
								<p style="margin:0 0 1rem;"><?php echo \esc_html( $feat['description'] ); ?></p>
								<a href="<?php echo $claim_url; ?>" style="font-size:0.875rem;font-weight:600;color:#285aff;text-decoration:none;">Get started with free profile &rarr;</a>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- 9. Digital Presence Banner -->
		<section class="ll-section ll-section--white" style="padding:3.5rem 0;" aria-label="Digital presence provider">
			<div class="ll-container">
				<div class="ll-presence-banner">
					<div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.5rem;">
						<span class="ll-dir-logo" aria-hidden="true"><?php echo $logo_dark; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<div>
							<p style="font-size:1.1875rem;font-weight:700;color:#222e35;margin:0;">The UK&rsquo;s leading digital presence provider.</p>
							<div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.25rem;">
								<span style="display:inline-flex;gap:0.15rem;" aria-hidden="true">
									<?php for ( $s = 0; $s < 5; $s++ ) : ?>
										<svg width="16" height="16" viewBox="0 0 24 24" fill="#ffc414" stroke="#ffc414" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
									<?php endfor; ?>
								</span>
								<span style="font-size:0.875rem;font-weight:600;color:#595959;">Rated 4.9 Stars based on 1000+ Reviews</span>
							</div>
						</div>
					</div>
					<a href="<?php echo $claim_url; ?>" class="ll-btn-pill">Explore Our Services</a>
				</div>
			</div>
		</section>

		<!-- 10. Install PWA Section -->
		<section id="install-pwa" class="ll-section ll-section--white" aria-labelledby="ll-pwa-heading">
			<div class="ll-container">
				<div style="text-align:center;max-width:48rem;margin:0 auto 3rem;">
					<span style="display:inline-flex;align-items:center;gap:0.5rem;background:#eaefff;color:#285aff;padding:0.375rem 1rem;border-radius:9999px;font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:1rem;">Progressive Web App</span>
					<h2 id="ll-pwa-heading" class="ll-section__h2">Install the Listingslab PWA</h2>
					<p style="font-size:1.0625rem;color:#595959;line-height:1.6;margin:0;">No app store required. Install directly to your home screen or desktop in seconds for an ultra-fast, offline-capable directory experience.</p>
					<div class="ll-pwa-pills">
						<span class="ll-pwa-pill">Instant Install</span>
						<span class="ll-pwa-pill">&lt;2MB Storage</span>
						<span class="ll-pwa-pill">iOS, Android &amp; Desktop</span>
						<span class="ll-pwa-pill">Always Up to Date</span>
					</div>
				</div>

				<div class="ll-pwa-grid">
					<div class="ll-pwa-card">
						<div>
							<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
								<h3 style="font-size:1.375rem;font-weight:700;margin:0;">Listingslab App</h3>
								<span style="background:#eaefff;color:#285aff;font-size:0.6875rem;font-weight:700;padding:0.2rem 0.65rem;border-radius:9999px;">PWA</span>
							</div>
							<p style="font-size:1rem;color:#595959;margin:0;">Find local trades and services across the UK &mdash; anywhere, anytime, with zero app store downloads.</p>
							<img class="ll-pwa-card__img" src="<?php echo \esc_url( $img_base . 'listingslab-app-screenshot.svg' ); ?>" alt="Screenshot of the Listingslab PWA" width="380" height="240" loading="lazy" />
						</div>
						<div>
							<a href="<?php echo $home_url; ?>#directory-results" class="ll-btn-pwa ll-btn-pwa--blue">Install Listingslab PWA</a>
							<p style="text-align:center;font-size:0.75rem;color:#595959;margin:0.625rem 0 0;">Works on Chrome, Safari, Edge &amp; Firefox</p>
						</div>
					</div>

					<div class="ll-pwa-card">
						<div>
							<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
								<h3 style="font-size:1.375rem;font-weight:700;margin:0;">Listingslab For Business App</h3>
								<span style="background:#eaefff;color:#285aff;font-size:0.6875rem;font-weight:700;padding:0.2rem 0.65rem;border-radius:9999px;">PWA</span>
							</div>
							<p style="font-size:1rem;color:#595959;margin:0;">Manage your directory profile, quotes, and customer reviews on the go with zero app store commission.</p>
							<img class="ll-pwa-card__img" src="<?php echo \esc_url( $img_base . 'listingslab-app-cards.svg' ); ?>" alt="Listingslab for Business PWA cards" width="380" height="240" loading="lazy" />
						</div>
						<div>
							<a href="<?php echo $claim_url; ?>" class="ll-btn-pwa ll-btn-pwa--dark">Install Business PWA</a>
							<p style="text-align:center;font-size:0.75rem;color:#595959;margin:0.625rem 0 0;">Manage your profile from any device</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>
	<?php
	$html = (string) preg_replace( '/<!--[\s\S]*?-->/', '', (string) ob_get_clean() );
	return (string) preg_replace( '/>\s+</', '><', trim( $html ) );
}
\add_shortcode( 'listingslab_front_page', __NAMESPACE__ . '\\render_directory_front_page' );
