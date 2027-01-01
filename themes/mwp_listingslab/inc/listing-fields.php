<?php
/**
 * Listingslab Listing CPT Field Schema, Meta Box, and REST Meta Registration.
 *
 * Add or remove fields by editing `get_listing_field_schema()` below.
 *
 * @package ModernWordPress\Theme\Listingslab
 */

declare(strict_types=1);

namespace ModernWordPress\Theme\Listingslab;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Declarative schema of all structured fields for the `listing` post type.
 *
 * To add or remove a field, add or remove an entry in this array.
 * Supported types: text, url, email, textarea, select, checkbox.
 *
 * @return array<string, array<string, mixed>>
 */
function get_listing_field_schema(): array {
	return [
		'_listing_website_url'      => [
			'label'       => 'WordPress URL',
			'type'        => 'url',
			'placeholder' => 'https://example.com',
			'description' => 'Target WordPress site URL.',
		],
		'_listing_contact_email'    => [
			'label'       => 'Contact Email',
			'type'        => 'email',
			'placeholder' => 'hello@example.com',
			'description' => 'Verified business contact email address.',
		],
		'_listing_country'          => [
			'label'       => 'Country',
			'type'        => 'text',
			'placeholder' => 'United Kingdom',
		],
		'_listing_city'             => [
			'label'       => 'City / Region',
			'type'        => 'text',
			'placeholder' => 'London',
		],
		'_listing_wp_version'       => [
			'label'       => 'WordPress Version',
			'type'        => 'text',
			'placeholder' => 'e.g. 6.4.3',
		],
		'_listing_theme_name'       => [
			'label'       => 'Active Theme',
			'type'        => 'text',
			'placeholder' => 'e.g. Divi, Astra, Avada',
		],
		'_listing_techstack'        => [
			'label'       => 'Detected Techstack',
			'type'        => 'textarea',
			'rows'        => 3,
			'description' => 'Summary of stack signals (PHP, jQuery, page builders, CDN, hosting).',
		],
		'_listing_plugins_detected' => [
			'label'       => 'Plugins Detected',
			'type'        => 'textarea',
			'rows'        => 3,
			'description' => 'Comma-separated or line-by-line list of detected plugins.',
		],
		'_listing_login_exposed'    => [
			'label'       => 'Login / Admin Exposed',
			'type'        => 'checkbox',
			'description' => '/wp-login.php or /wp-admin is publicly reachable (passwords not locked down at edge).',
		],
		'_listing_xmlrpc_exposed'   => [
			'label'       => 'XML-RPC Exposed',
			'type'        => 'checkbox',
			'description' => '/xmlrpc.php responds publicly (brute-force and pingback amplification vector).',
		],
		'_listing_user_enum_exposed' => [
			'label'       => 'User Enumeration Exposed',
			'type'        => 'checkbox',
			'description' => 'Author usernames leak via /wp-json/wp/v2/users or ?author=1.',
		],
		'_listing_legacy_stack'     => [
			'label'       => 'Stuck / Legacy Stack',
			'type'        => 'checkbox',
			'description' => 'Old WordPress/PHP/jQuery or fragile page-builder stack showing "if it ain\'t broke" freeze.',
		],
		'_listing_security_issues'  => [
			'label'       => 'Security & Stack Issues',
			'type'        => 'textarea',
			'rows'        => 5,
			'description' => 'Observable security vulnerabilities, exposed endpoints, missing headers, and legacy/fragile stack signals.',
		],
		'_listing_score'            => [
			'label'       => 'Site Health Score (0–100)',
			'type'        => 'text',
			'placeholder' => '0–100',
			'description' => 'Modernisation score out of 100 (low = legacy/messy WordPress stack, high = modern).',
		],
		'_listing_outreach_status'  => [
			'label'   => 'Outreach Status',
			'type'    => 'select',
			'default' => 'new',
			'options' => [
				'new'             => 'New',
				'emailed'         => 'Emailed',
				'unlocked'        => 'Unlocked',
				'in_conversation' => 'In Conversation',
			],
		],
		'_listing_unlocked'         => [
			'label'       => 'Report Unlocked',
			'type'        => 'checkbox',
			'description' => 'Tick when the business has unlocked their full modernisation report.',
		],
	];
}

/**
 * Register all schema fields as post meta on `listing` for REST API and WP-CLI access.
 *
 * @return void
 */
function register_listing_post_meta(): void {
	foreach ( get_listing_field_schema() as $meta_key => $field ) {
		$type = 'checkbox' === ( $field['type'] ?? 'text' ) ? 'boolean' : 'string';

		\register_post_meta(
			'listing',
			$meta_key,
			[
				'type'              => $type,
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => static fn( mixed $value ): mixed => sanitize_listing_field_value( $value, (string) ( $field['type'] ?? 'text' ), $field ),
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			]
		);
	}
}
\add_action( 'init', __NAMESPACE__ . '\\register_listing_post_meta' );

/**
 * Register the CMS-style Listing Details meta box in wp-admin.
 *
 * @return void
 */
function add_listing_meta_boxes(): void {
	\add_meta_box(
		'mwp_listingslab_details',
		\__( 'Listing Details', 'mwp_listingslab' ),
		__NAMESPACE__ . '\\render_listing_meta_box',
		'listing',
		'normal',
		'high'
	);
}
\add_action( 'add_meta_boxes', __NAMESPACE__ . '\\add_listing_meta_boxes' );

/**
 * Render the Listing Details meta box form table.
 *
 * @param \WP_Post $post Current post object.
 * @return void
 */
function render_listing_meta_box( \WP_Post $post ): void {
	\wp_nonce_field( 'mwp_listingslab_save_listing', 'mwp_listingslab_listing_nonce' );

	echo '<table class="form-table" role="presentation"><tbody>';

	foreach ( get_listing_field_schema() as $meta_key => $field ) {
		$type        = (string) ( $field['type'] ?? 'text' );
		$label       = (string) ( $field['label'] ?? $meta_key );
		$placeholder = (string) ( $field['placeholder'] ?? '' );
		$description = (string) ( $field['description'] ?? '' );
		$raw_value   = \get_post_meta( $post->ID, $meta_key, true );
		$field_id    = 'mwp_field_' . \sanitize_html_class( $meta_key );

		echo '<tr>';
		echo '<th scope="row"><label for="' . \esc_attr( $field_id ) . '">' . \esc_html( $label ) . '</label></th>';
		echo '<td>';

		switch ( $type ) {
			case 'textarea':
				$rows = (int) ( $field['rows'] ?? 3 );
				echo '<textarea id="' . \esc_attr( $field_id ) . '" name="' . \esc_attr( $meta_key ) . '" rows="' . \esc_attr( (string) $rows ) . '" class="large-text">' . \esc_textarea( (string) $raw_value ) . '</textarea>';
				break;

			case 'select':
				$options = (array) ( $field['options'] ?? [] );
				$current = '' !== (string) $raw_value ? (string) $raw_value : (string) ( $field['default'] ?? '' );
				echo '<select id="' . \esc_attr( $field_id ) . '" name="' . \esc_attr( $meta_key ) . '">';
				foreach ( $options as $opt_val => $opt_label ) {
					echo '<option value="' . \esc_attr( (string) $opt_val ) . '"' . \selected( $current, (string) $opt_val, false ) . '>' . \esc_html( (string) $opt_label ) . '</option>';
				}
				echo '</select>';
				break;

			case 'checkbox':
				$checked = \filter_var( $raw_value, FILTER_VALIDATE_BOOLEAN );
				echo '<label><input type="checkbox" id="' . \esc_attr( $field_id ) . '" name="' . \esc_attr( $meta_key ) . '" value="1"' . \checked( $checked, true, false ) . ' /> ' . \esc_html( $description ) . '</label>';
				$description = '';
				break;

			case 'url':
			case 'email':
			case 'text':
			default:
				echo '<input type="' . \esc_attr( $type ) . '" id="' . \esc_attr( $field_id ) . '" name="' . \esc_attr( $meta_key ) . '" value="' . \esc_attr( (string) $raw_value ) . '" placeholder="' . \esc_attr( $placeholder ) . '" class="regular-text" />';
				break;
		}

		if ( '' !== $description ) {
			echo '<p class="description">' . \esc_html( $description ) . '</p>';
		}

		echo '</td>';
		echo '</tr>';
	}

	echo '</tbody></table>';
}

/**
 * Sanitise a listing field value according to its schema type.
 *
 * @param mixed                $value Raw submitted value.
 * @param string               $type  Schema field type.
 * @param array<string, mixed> $field Full field definition.
 * @return mixed Sanitised value.
 */
function sanitize_listing_field_value( mixed $value, string $type, array $field ): mixed {
	switch ( $type ) {
		case 'checkbox':
			return \filter_var( $value, FILTER_VALIDATE_BOOLEAN );
		case 'url':
			return \esc_url_raw( (string) $value );
		case 'email':
			return \sanitize_email( (string) $value );
		case 'textarea':
			return \sanitize_textarea_field( (string) $value );
		case 'select':
			$options = array_keys( (array) ( $field['options'] ?? [] ) );
			$clean   = \sanitize_text_field( (string) $value );
			return in_array( $clean, $options, true ) ? $clean : (string) ( $field['default'] ?? '' );
		case 'text':
		default:
			return \sanitize_text_field( (string) $value );
	}
}

/**
 * Persist Listing Details meta box fields when a `listing` is saved.
 *
 * @param int $post_id Post ID being saved.
 * @return void
 */
function save_listing_meta_box( int $post_id ): void {
	if ( ! isset( $_POST['mwp_listingslab_listing_nonce'] ) ) {
		return;
	}

	$nonce = \sanitize_text_field( \wp_unslash( (string) $_POST['mwp_listingslab_listing_nonce'] ) );
	if ( ! \wp_verify_nonce( $nonce, 'mwp_listingslab_save_listing' ) ) {
		return;
	}

	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}

	if ( ! \current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	foreach ( get_listing_field_schema() as $meta_key => $field ) {
		$type = (string) ( $field['type'] ?? 'text' );

		if ( 'checkbox' === $type ) {
			$val = isset( $_POST[ $meta_key ] ) ? '1' : '0';
			\update_post_meta( $post_id, $meta_key, $val );
			continue;
		}

		if ( isset( $_POST[ $meta_key ] ) ) {
			$raw   = \wp_unslash( $_POST[ $meta_key ] );
			$clean = sanitize_listing_field_value( $raw, $type, $field );
			\update_post_meta( $post_id, $meta_key, $clean );
		}
	}

	notify_system_admin_new_listing( $post_id );
}
\add_action( 'save_post_listing', __NAMESPACE__ . '\\save_listing_meta_box' );

/**
 * Email the Modern Techstack system admin when a new listing is published.
 *
 * Uses `_listing_admin_notified` post meta to guarantee at-most-once delivery.
 *
 * @param int $post_id Listing post ID.
 * @return bool True if the notification email was sent, false otherwise.
 */
function notify_system_admin_new_listing( int $post_id ): bool {
	$post = \get_post( $post_id );
	if ( ! $post instanceof \WP_Post || 'listing' !== $post->post_type || 'publish' !== $post->post_status ) {
		return false;
	}

	if ( '1' === (string) \get_post_meta( $post_id, '_listing_admin_notified', true ) ) {
		return false;
	}

	$recipient = (string) \apply_filters( 'mwp_listingslab_admin_notification_email', 'support@modern-techstack.pro', $post_id );
	$recipient = \sanitize_email( $recipient );
	if ( '' === $recipient || ! \is_email( $recipient ) ) {
		return false;
	}

	$title           = \get_the_title( $post_id );
	$permalink       = (string) \get_permalink( $post_id );
	$website_url     = trim( (string) \get_post_meta( $post_id, '_listing_website_url', true ) );
	$contact_email   = trim( (string) \get_post_meta( $post_id, '_listing_contact_email', true ) );
	$city            = trim( (string) \get_post_meta( $post_id, '_listing_city', true ) );
	$country         = trim( (string) \get_post_meta( $post_id, '_listing_country', true ) );
	$location        = implode( ', ', array_filter( [ $city, $country ], static fn( string $v ): bool => '' !== $v ) );
	$score           = trim( (string) \get_post_meta( $post_id, '_listing_score', true ) );
	$techstack       = trim( (string) \get_post_meta( $post_id, '_listing_techstack', true ) );
	$security_issues = trim( (string) \get_post_meta( $post_id, '_listing_security_issues', true ) );

	$lines = [
		'A new Listingslab listing has been created.',
		'',
		sprintf( 'Title: %s (ID: %d)', '' !== $title ? $title : 'Untitled', $post_id ),
		sprintf( 'Listing URL: %s', $permalink ),
	];

	if ( '' !== $website_url ) {
		$lines[] = sprintf( 'Website: %s', $website_url );
	}
	if ( '' !== $contact_email ) {
		$lines[] = sprintf( 'Contact Email: %s', $contact_email );
	}
	if ( '' !== $location ) {
		$lines[] = sprintf( 'Location: %s', $location );
	}
	if ( '' !== $score ) {
		$lines[] = sprintf( 'Score: %s/100', $score );
	}
	if ( '' !== $techstack ) {
		$lines[] = sprintf( 'Techstack: %s', $techstack );
	}
	if ( '' !== $security_issues ) {
		$lines[] = '';
		$lines[] = 'Security Issues:';
		$lines[] = $security_issues;
	}

	$subject = sprintf( '[Listingslab] New listing created: %s', '' !== $title ? $title : '#' . $post_id );
	$headers = [ 'Content-Type: text/plain; charset=UTF-8' ];
	$sent    = (bool) \wp_mail( $recipient, $subject, implode( "\n", $lines ) . "\n", $headers );

	if ( $sent ) {
		\update_post_meta( $post_id, '_listing_admin_notified', '1' );
	}

	return $sent;
}

/**
 * Render a Lighthouse-style circular score gauge (0–100).
 *
 * @param int $score Integer score 0–100.
 * @param int $size  Outer SVG width/height in pixels.
 * @return string Escaped SVG markup.
 */
function render_lighthouse_gauge( int $score, int $size = 88 ): string {
	$clamped       = max( 0, min( 100, $score ) );
	$radius        = 48;
	$circumference = 2 * M_PI * $radius;
	$offset        = $circumference * ( 1 - ( $clamped / 100 ) );

	if ( $clamped >= 90 ) {
		$stroke     = '#0cce6b';
		$text_color = '#065f46';
		$bg_fill    = 'rgba(12, 206, 107, 0.10)';
	} elseif ( $clamped >= 50 ) {
		$stroke     = '#ffa400';
		$text_color = '#92400e';
		$bg_fill    = 'rgba(255, 164, 0, 0.12)';
	} else {
		$stroke     = '#ff4e42';
		$text_color = '#991b1b';
		$bg_fill    = 'rgba(255, 78, 66, 0.10)';
	}

	return sprintf(
		'<span class="ll-score-gauge" role="img" aria-label="%1$s" style="display:inline-flex;align-items:center;justify-content:center;width:%2$dpx;height:%2$dpx;flex-shrink:0;">'
		. '<svg width="%2$d" height="%2$d" viewBox="0 0 120 120" aria-hidden="true">'
		. '<circle cx="60" cy="60" r="%3$d" fill="%4$s" stroke="rgba(0,0,0,0.08)" stroke-width="8"/>'
		. '<circle cx="60" cy="60" r="%3$d" fill="none" stroke="%5$s" stroke-width="8" stroke-linecap="round" stroke-dasharray="%6$.2f" stroke-dashoffset="%7$.2f" transform="rotate(-90 60 60)"/>'
		. '<text x="60" y="60" text-anchor="middle" dominant-baseline="central" fill="%8$s" font-size="30" font-weight="700" font-family="inherit">%9$d</text>'
		. '</svg>'
		. '</span>',
		\esc_attr( sprintf( 'Site Health Score: %d out of 100', $clamped ) ),
		$size,
		$radius,
		\esc_attr( $bg_fill ),
		\esc_attr( $stroke ),
		$circumference,
		$offset,
		\esc_attr( $text_color ),
		$clamped
	);
}

/**
 * Resolve the Lighthouse score band label and modifier class.
 *
 * @param int $score Clamped score 0–100.
 * @return array{label: string, class: string}
 */
function get_score_band( int $score ): array {
	if ( $score >= 90 ) {
		return [
			'label' => 'Modern & Healthy',
			'class' => 'll-score-band--good',
		];
	}
	if ( $score >= 50 ) {
		return [
			'label' => 'Room for Improvement',
			'class' => 'll-score-band--warn',
		];
	}
	return [
		'label' => 'Needs Modernisation',
		'class' => 'll-score-band--poor',
	];
}

/**
 * Render the public Lighthouse-style score card and Claim Listing button.
 *
 * Intentionally withholds specific audit findings so the site owner engages
 * to learn what can be fixed quickly and cost-effectively by Modern WordPress.
 *
 * @return string HTML markup.
 */
function render_listing_score_card(): string {
	if ( ! \is_singular( 'listing' ) ) {
		return '';
	}
	$post_id = \get_the_ID();
	if ( ! $post_id ) {
		return '';
	}

	$raw_score = \get_post_meta( $post_id, '_listing_score', true );
	if ( '' === (string) $raw_score || ! is_numeric( $raw_score ) ) {
		return '';
	}

	$score       = max( 0, min( 100, (int) $raw_score ) );
	$band        = get_score_band( $score );
	$slug        = (string) \get_post_field( 'post_name', $post_id );
	$website_url = trim( (string) \get_post_meta( $post_id, '_listing_website_url', true ) );
	$display_url = '' !== $website_url
		? rtrim( (string) preg_replace( '#^https?://(?:www\.)?#i', '', $website_url ), '/' )
		: '';
	$claim_url   = \add_query_arg( 'site', $slug, \home_url( '/claim-listing/' ) );

	ob_start();
	?>
	<section class="ll-score-card ll-claim-score-card" aria-label="Site Health Score">
		<div class="ll-claim-score-card__header">
			<span class="ll-claim-score-card__eyebrow">Site Health</span>
			<h2 class="ll-score-card__title"><?php echo \esc_html( \get_the_title( $post_id ) ); ?></h2>
			<?php if ( '' !== $display_url ) : ?>
				<p class="ll-score-card__copy"><a href="<?php echo \esc_url( $website_url ); ?>" target="_blank" rel="noopener noreferrer"><?php echo \esc_html( $display_url ); ?></a></p>
			<?php endif; ?>
		</div>
		<div class="ll-claim-score-card__gauge">
			<?php echo render_lighthouse_gauge( $score, 112 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span class="ll-score-band <?php echo \esc_attr( $band['class'] ); ?>"><?php echo \esc_html( $band['label'] ); ?></span>
		</div>
		<div class="ll-claim-score-card__footer">
			<p class="ll-claim-score-card__teaser">Curious what this score reflects? Claim your listing for a plain-English summary.</p>
			<div class="wp-block-button ll-score-card__actions">
				<a class="wp-block-button__link wp-element-button ll-claim-button ll-claim-button--block" href="<?php echo \esc_url( $claim_url ); ?>">Claim Listing</a>
			</div>
		</div>
	</section>
	<?php
	return (string) ob_get_clean();
}
\add_shortcode( 'listingslab_score_card', __NAMESPACE__ . '\\render_listing_score_card' );

/**
 * Render public listing metadata (URL, email, location, taxonomy, and stack) as a summary list.
 *
 * Internal outreach status and raw security audit notes remain private behind Claim Listing.
 *
 * @return string HTML markup.
 */
function render_listing_details(): string {
	if ( ! \is_singular( 'listing' ) ) {
		return '';
	}
	$post_id = \get_the_ID();
	if ( ! $post_id ) {
		return '';
	}

	$website_url = trim( (string) \get_post_meta( $post_id, '_listing_website_url', true ) );
	$email       = trim( (string) \get_post_meta( $post_id, '_listing_contact_email', true ) );
	$city        = trim( (string) \get_post_meta( $post_id, '_listing_city', true ) );
	$country     = trim( (string) \get_post_meta( $post_id, '_listing_country', true ) );
	$location    = implode( ', ', array_filter( [ $city, $country ] ) );
	$categories  = \get_the_category_list( ', ', '', $post_id );
	$tags        = \get_the_tag_list( '', ', ', '', $post_id );

	$overview_rows = [];
	if ( '' !== $website_url ) {
		$overview_rows['Website'] = sprintf(
			'<a href="%1$s" target="_blank" rel="noopener noreferrer">%2$s</a>',
			\esc_url( $website_url ),
			\esc_html( $website_url )
		);
	}
	if ( '' !== $email ) {
		$overview_rows['Contact Email'] = sprintf(
			'<a href="mailto:%1$s">%2$s</a>',
			\esc_attr( $email ),
			\esc_html( $email )
		);
	}
	if ( '' !== $location ) {
		$overview_rows['Location'] = \esc_html( $location );
	}
	if ( is_string( $categories ) && '' !== $categories ) {
		$overview_rows['Category'] = $categories;
	}
	if ( is_string( $tags ) && '' !== $tags ) {
		$overview_rows['Tags'] = $tags;
	}

	if ( empty( $overview_rows ) ) {
		return '';
	}

	ob_start();
	?>
	<section class="ll-listing-details" aria-label="Listing Details">
		<h2 class="ll-listing-details__heading">Listing Details</h2>
		<dl class="ll-listing-meta">
			<?php foreach ( $overview_rows as $label => $value_html ) : ?>
				<div class="ll-listing-meta__row">
					<dt class="ll-listing-meta__key"><?php echo \esc_html( $label ); ?></dt>
					<dd class="ll-listing-meta__value"><?php echo $value_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></dd>
				</div>
			<?php endforeach; ?>
		</dl>
	</section>
	<?php
	return (string) ob_get_clean();
}
\add_shortcode( 'listingslab_listing_details', __NAMESPACE__ . '\\render_listing_details' );

/**
 * Return an inline SVG status icon (error, warn, or ok) for accordion headers.
 *
 * @param string $severity Severity key: 'error', 'warn', or 'ok'.
 * @return string SVG markup.
 */
function get_accordion_status_icon( string $severity ): string {
	if ( 'error' === $severity ) {
		return '<svg class="ll-accordion__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
	}
	if ( 'warn' === $severity ) {
		return '<svg class="ll-accordion__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
	}
	return '<svg class="ll-accordion__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
}

/**
 * Render collapsible WordPress Stack & Security Issues accordions for a listing.
 *
 * @param int $post_id Listing post ID.
 * @return string HTML markup.
 */
function render_listing_accordions( int $post_id ): string {
	$wp_version  = trim( (string) \get_post_meta( $post_id, '_listing_wp_version', true ) );
	$theme_name  = trim( (string) \get_post_meta( $post_id, '_listing_theme_name', true ) );
	$techstack   = trim( (string) \get_post_meta( $post_id, '_listing_techstack', true ) );
	$plugins     = trim( (string) \get_post_meta( $post_id, '_listing_plugins_detected', true ) );
	$sec_issues  = trim( (string) \get_post_meta( $post_id, '_listing_security_issues', true ) );

	$login_exposed     = \filter_var( \get_post_meta( $post_id, '_listing_login_exposed', true ), FILTER_VALIDATE_BOOLEAN );
	$xmlrpc_exposed    = \filter_var( \get_post_meta( $post_id, '_listing_xmlrpc_exposed', true ), FILTER_VALIDATE_BOOLEAN );
	$user_enum_exposed = \filter_var( \get_post_meta( $post_id, '_listing_user_enum_exposed', true ), FILTER_VALIDATE_BOOLEAN );
	$legacy_stack      = \filter_var( \get_post_meta( $post_id, '_listing_legacy_stack', true ), FILTER_VALIDATE_BOOLEAN );

	$stack_rows = [];
	if ( '' !== $wp_version ) {
		$stack_rows['WordPress Version'] = \esc_html( $wp_version );
	}
	if ( '' !== $theme_name ) {
		$stack_rows['Active Theme'] = \esc_html( $theme_name );
	}
	if ( '' !== $techstack ) {
		$stack_rows['Detected Techstack'] = \esc_html( $techstack );
	}
	if ( '' !== $plugins ) {
		$stack_rows['Plugins Detected'] = \esc_html( $plugins );
	}

	$issue_lines = [];
	if ( '' !== $sec_issues ) {
		foreach ( preg_split( '/\r\n|\r|\n/', $sec_issues ) ?: [] as $line ) {
			$clean_line = trim( ltrim( trim( $line ), '-*' ) );
			if ( '' !== $clean_line ) {
				$issue_lines[] = $clean_line;
			}
		}
	}

	$flags = [
		'Login / Admin Exposed'    => $login_exposed,
		'XML-RPC Exposed'          => $xmlrpc_exposed,
		'User Enumeration Exposed' => $user_enum_exposed,
		'Stuck / Legacy Stack'     => $legacy_stack,
	];

	$has_security_section = '' !== $sec_issues || $login_exposed || $xmlrpc_exposed || $user_enum_exposed || $legacy_stack;
	if ( empty( $stack_rows ) && ! $has_security_section ) {
		return '';
	}

	$stack_severity = $legacy_stack ? 'warn' : 'ok';

	$has_critical_issue = $login_exposed
		|| $xmlrpc_exposed
		|| $user_enum_exposed
		|| (bool) preg_match( '/End-of-life PHP|Outdated WordPress|does not enforce HTTPS/i', $sec_issues );
	if ( $has_critical_issue ) {
		$security_severity = 'error';
	} elseif ( ! empty( $issue_lines ) || $legacy_stack ) {
		$security_severity = 'warn';
	} else {
		$security_severity = 'ok';
	}

	ob_start();
	?>
	<div class="ll-accordions">
		<?php if ( ! empty( $stack_rows ) ) : ?>
			<details class="ll-accordion ll-accordion--<?php echo \esc_attr( $stack_severity ); ?>">
				<summary class="ll-accordion__summary">
					<span class="ll-accordion__title-group">
						<?php echo get_accordion_status_icon( $stack_severity ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span>WordPress Stack &amp; Plugins</span>
					</span>
				</summary>
				<div class="ll-accordion__panel">
					<dl class="ll-listing-meta">
						<?php foreach ( $stack_rows as $label => $value_html ) : ?>
							<div class="ll-listing-meta__row">
								<dt class="ll-listing-meta__key"><?php echo \esc_html( $label ); ?></dt>
								<dd class="ll-listing-meta__value"><?php echo $value_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></dd>
							</div>
						<?php endforeach; ?>
					</dl>
				</div>
			</details>
		<?php endif; ?>

		<?php if ( $has_security_section ) : ?>
			<details class="ll-accordion ll-accordion--<?php echo \esc_attr( $security_severity ); ?>">
				<summary class="ll-accordion__summary">
					<span class="ll-accordion__title-group">
						<?php echo get_accordion_status_icon( $security_severity ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span>Security &amp; Stack Issues</span>
					</span>
				</summary>
				<div class="ll-accordion__panel">
					<ul class="ll-issue-flags">
						<?php foreach ( $flags as $flag_label => $is_flagged ) : ?>
							<li class="ll-issue-flag <?php echo $is_flagged ? 'll-issue-flag--warn' : 'll-issue-flag--ok'; ?>">
								<?php echo \esc_html( $flag_label . ': ' . ( $is_flagged ? 'Yes' : 'No' ) ); ?>
							</li>
						<?php endforeach; ?>
					</ul>
					<?php if ( ! empty( $issue_lines ) ) : ?>
						<ul class="ll-issue-list">
							<?php foreach ( $issue_lines as $issue_line ) : ?>
								<li><?php echo \esc_html( $issue_line ); ?></li>
							<?php endforeach; ?>
						</ul>
					<?php endif; ?>
				</div>
			</details>
		<?php endif; ?>
	</div>
	<?php
	return (string) ob_get_clean();
}

/**
 * Resolve the target `listing` post for the `/claim-listing/` route.
 *
 * @return \WP_Post|null
 */
function resolve_claim_listing_target(): ?\WP_Post {
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$listing_slug = isset( $_GET['site'] ) ? \sanitize_title( \wp_unslash( (string) $_GET['site'] ) ) : '';
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$listing_id = isset( $_GET['id'] ) ? absint( $_GET['id'] ) : 0;

	if ( $listing_id > 0 ) {
		$candidate = \get_post( $listing_id );
		if ( $candidate instanceof \WP_Post && 'listing' === $candidate->post_type && 'publish' === $candidate->post_status ) {
			return $candidate;
		}
	} elseif ( '' !== $listing_slug ) {
		$matches = \get_posts(
			[
				'post_type'      => 'listing',
				'name'           => $listing_slug,
				'post_status'    => 'publish',
				'posts_per_page' => 1,
			]
		);
		if ( ! empty( $matches ) && $matches[0] instanceof \WP_Post ) {
			return $matches[0];
		}
	}

	return null;
}

/**
 * Render the right-hand sidebar card on `/claim-listing/` (Site Health Score, no navigation).
 *
 * @return string HTML markup.
 */
function render_claim_listing_sidebar(): string {
	$listing = resolve_claim_listing_target();
	if ( ! $listing ) {
		return '';
	}

	$raw_score   = \get_post_meta( $listing->ID, '_listing_score', true );
	$website_url = (string) \get_post_meta( $listing->ID, '_listing_website_url', true );
	$thumb_html  = \get_the_post_thumbnail(
		$listing->ID,
		'large',
		[
			'class' => 'll-claim-page__img',
			'alt'   => \get_the_title( $listing->ID ),
		]
	);

	$score_num = is_numeric( $raw_score ) ? max( 0, min( 100, (int) $raw_score ) ) : null;
	$band      = null !== $score_num ? get_score_band( $score_num ) : null;

	ob_start();
	?>
	<?php if ( '' !== $thumb_html ) : ?>
		<div class="ll-claim-page__image"><a href="<?php echo \esc_url( \get_permalink( $listing->ID ) ); ?>" aria-label="<?php echo \esc_attr( sprintf( 'Back to %s listing', \get_the_title( $listing->ID ) ) ); ?>"><?php echo $thumb_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></a></div>
	<?php endif; ?>
	<section class="ll-score-card ll-claim-score-card" aria-label="Site Health Score">
		<div class="ll-claim-score-card__header">
			<span class="ll-claim-score-card__eyebrow">Site Health</span>
			<h2 class="ll-score-card__title"><?php echo \esc_html( \get_the_title( $listing->ID ) ); ?></h2>
			<?php if ( '' !== $website_url ) : ?>
				<?php $display_url = rtrim( (string) preg_replace( '#^https?://(?:www\.)?#i', '', $website_url ), '/' ); ?>
				<p class="ll-score-card__copy"><a href="<?php echo \esc_url( $website_url ); ?>" target="_blank" rel="noopener noreferrer"><?php echo \esc_html( $display_url ); ?></a></p>
			<?php endif; ?>
		</div>
		<?php if ( null !== $score_num && null !== $band ) : ?>
			<div class="ll-claim-score-card__gauge">
				<?php echo render_lighthouse_gauge( $score_num, 112 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span class="ll-score-band <?php echo \esc_attr( $band['class'] ); ?>"><?php echo \esc_html( $band['label'] ); ?></span>
			</div>
		<?php endif; ?>
	</section>
	<?php
	return (string) ob_get_clean();
}
\add_shortcode( 'listingslab_claim_sidebar', __NAMESPACE__ . '\\render_claim_listing_sidebar' );

/**
 * Render the `/claim-listing/` route page content and handle claim submissions.
 *
 * @return string HTML markup.
 */
function render_claim_listing_page(): string {
	$listing = resolve_claim_listing_target();

	$submitted_ok = false;
	$error_msg    = '';
	$claim_name   = '';
	$claim_email  = $listing ? trim( (string) \get_post_meta( $listing->ID, '_listing_contact_email', true ) ) : '';
	$claim_notes  = '';

	if ( 'POST' === ( $_SERVER['REQUEST_METHOD'] ?? '' ) && isset( $_POST['mwp_claim_nonce'] ) ) {
		$nonce = \sanitize_text_field( \wp_unslash( (string) $_POST['mwp_claim_nonce'] ) );
		if ( ! \wp_verify_nonce( $nonce, 'mwp_listingslab_claim_listing' ) ) {
			$error_msg = 'Security check failed. Please refresh the page and try again.';
		} else {
			$claim_name  = \sanitize_text_field( \wp_unslash( (string) ( $_POST['claim_name'] ?? '' ) ) );
			$claim_email = \sanitize_email( \wp_unslash( (string) ( $_POST['claim_email'] ?? '' ) ) );
			$claim_notes = \sanitize_textarea_field( \wp_unslash( (string) ( $_POST['claim_notes'] ?? '' ) ) );
			$posted_id   = isset( $_POST['claim_listing_id'] ) ? absint( $_POST['claim_listing_id'] ) : 0;

			if ( ! $listing && $posted_id > 0 ) {
				$candidate = \get_post( $posted_id );
				if ( $candidate instanceof \WP_Post && 'listing' === $candidate->post_type ) {
					$listing = $candidate;
				}
			}

			if ( '' === $claim_name || '' === $claim_email || ! \is_email( $claim_email ) ) {
				$error_msg = 'Please enter your name and a valid work email address.';
			} else {
				$target_title = $listing ? \get_the_title( $listing->ID ) : 'General Listing';
				$target_url   = $listing ? (string) \get_post_meta( $listing->ID, '_listing_website_url', true ) : '';
				$target_score = $listing ? (string) \get_post_meta( $listing->ID, '_listing_score', true ) : '';

				if ( $listing ) {
					$current_status = (string) \get_post_meta( $listing->ID, '_listing_outreach_status', true );
					if ( in_array( $current_status, [ '', 'new', 'emailed' ], true ) ) {
						\update_post_meta( $listing->ID, '_listing_outreach_status', 'in_conversation' );
					}
				}

				$mail_subject = sprintf( 'Claim Listing Request: %s', $target_title );
				$mail_body    = sprintf(
					"Listing: %s\nWebsite: %s\nScore: %s/100\nName: %s\nEmail: %s\nNotes:\n%s\n",
					$target_title,
					$target_url,
					$target_score,
					$claim_name,
					$claim_email,
					$claim_notes
				);
				\wp_mail( 'hello@modern-wordpress.pro', $mail_subject, $mail_body );
				$submitted_ok = true;
			}
		}
	}

	$all_listings = \get_posts(
		[
			'post_type'      => 'listing',
			'post_status'    => 'publish',
			'posts_per_page' => 100,
			'orderby'        => 'title',
			'order'          => 'ASC',
		]
	);

	ob_start();
	?>
	<div class="ll-claim-page">
		<?php if ( $submitted_ok ) : ?>
			<div class="ll-notice ll-notice--success" role="status">
				<p><strong>Thanks, we've got that.</strong> We'll send a plain-English summary of what we spotted<?php echo $listing ? ' on ' . \esc_html( \get_the_title( $listing->ID ) ) : ''; ?> to <strong><?php echo \esc_html( $claim_email ); ?></strong>. No sales pitch, just the notes.</p>
			</div>
		<?php else : ?>
			<?php if ( '' !== $error_msg ) : ?>
				<div class="ll-notice ll-notice--error" role="alert">
					<p><?php echo \esc_html( $error_msg ); ?></p>
				</div>
			<?php endif; ?>

			<form method="post" class="ll-claim-form">
				<?php \wp_nonce_field( 'mwp_listingslab_claim_listing', 'mwp_claim_nonce' ); ?>

				<?php if ( $listing ) : ?>
					<input type="hidden" name="claim_listing_id" value="<?php echo \esc_attr( (string) $listing->ID ); ?>" />
				<?php elseif ( ! empty( $all_listings ) ) : ?>
					<div class="ll-claim-form__field">
						<label for="claim_listing_id">Select Listing</label>
						<select id="claim_listing_id" name="claim_listing_id" required>
							<option value="">Choose a listing...</option>
							<?php foreach ( $all_listings as $item ) : ?>
								<option value="<?php echo \esc_attr( (string) $item->ID ); ?>"><?php echo \esc_html( $item->post_title ); ?></option>
							<?php endforeach; ?>
						</select>
					</div>
				<?php endif; ?>

				<div class="ll-claim-form__field">
					<label for="claim_name">Your Name</label>
					<input type="text" id="claim_name" name="claim_name" value="<?php echo \esc_attr( $claim_name ); ?>" required autocomplete="name" />
				</div>

				<div class="ll-claim-form__field">
					<label for="claim_email">Email to send summary to</label>
					<input type="email" id="claim_email" name="claim_email" value="<?php echo \esc_attr( $claim_email ); ?>" required autocomplete="email" />
				</div>

				<div class="ll-claim-form__field">
					<label for="claim_notes">Anything specific you'd like us to look at? (optional)</label>
					<textarea id="claim_notes" name="claim_notes" rows="3"><?php echo \esc_textarea( $claim_notes ); ?></textarea>
				</div>

				<div class="ll-claim-form__actions">
					<button type="submit" class="ll-claim-button">Send Me the Summary</button>
				</div>
			</form>

			<p class="ll-claim-page__intro">We ran a quick automated check on your WordPress setup. Here is what we found. Confirm your email above for a plain-English summary of what is easy to fix, with no sales call.</p>
		<?php endif; ?>
		<?php
		if ( $listing ) {
			echo render_listing_accordions( $listing->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		}
		?>
	</div>
	<?php
	return (string) ob_get_clean();
}
\add_shortcode( 'listingslab_claim_page', __NAMESPACE__ . '\\render_claim_listing_page' );
