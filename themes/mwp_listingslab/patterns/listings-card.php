<?php
/**
 * Title: Listings Card
 * Slug: mwp_listingslab/listings-card
 * Categories: posts
 * Inserter: false
 * Description: Reusable listing card with 40/21 OG featured image, title, and excerpt.
 *
 * @package ModernWordPress\Theme\Listingslab
 */

declare(strict_types=1);

?>
<!-- wp:group {"className":"ll-listing-card","style":{"border":{"color":"var:preset|color|border","width":"1px","radius":"8px"},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group ll-listing-card has-border-color" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)">
	<!-- wp:post-featured-image {"isLink":false,"aspectRatio":"40/21","style":{"spacing":{"margin":{"bottom":"var:preset|spacing|30"}},"border":{"radius":"4px"}}} /-->
	<!-- wp:post-title {"isLink":true,"style":{"typography":{"fontSize":"1.125rem","lineHeight":"1.3"}}} /-->
	<!-- wp:post-excerpt {"excerptLength":24,"textColor":"contrast","fontSize":"small"} /-->
</div>
<!-- /wp:group -->
