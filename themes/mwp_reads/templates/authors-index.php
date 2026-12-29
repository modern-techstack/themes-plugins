<?php
/**
 * Authors directory template for /authors/.
 */

$authors     = mwp_reads_all_authors();
$header_html = do_blocks('<!-- wp:template-part {"slug":"header","tagName":"div"} /-->');
$footer_html = do_blocks('<!-- wp:template-part {"slug":"footer","tagName":"div"} /-->');
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="wp-site-blocks">
  <?php echo $header_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

  <main id="main-content" tabindex="-1">
    <div class="reads-single-wrap">
      <div>
        <section class="reads-panel" aria-label="Authors">
          <h1 class="reads-book-hero__title" style="margin-bottom:0.35rem;">Authors</h1>
          <p style="margin:0 0 1.25rem;color:#59524C;font-size:0.9375rem;">
            <strong><?php echo count($authors); ?></strong> <?php echo 1 === count($authors) ? 'author' : 'authors'; ?> published
          </p>

          <?php if (empty($authors)) : ?>
            <p style="margin:0;color:#59524C;">No authors found yet.</p>
          <?php else : ?>
            <?php foreach ($authors as $author) :
                $book_count = count($author['books']);
                $author_url = mwp_reads_author_url($author['name']);
                ?>
              <a class="reads-book-card" href="<?php echo esc_url($author_url); ?>">
                <div class="reads-update__body reads-book-card__body" style="align-items:flex-start;">
                  <img
                    src="<?php echo esc_url($author['avatar']); ?>"
                    alt="<?php echo esc_attr($author['name'] . ' avatar'); ?>"
                    loading="lazy"
                    style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid #E2DDD5;flex-shrink:0;"
                  />
                  <div style="flex:1;min-width:0;">
                    <span class="reads-update__book-title reads-book-card__title"><?php echo esc_html($author['name']); ?></span>
                    <p style="margin:0.25rem 0 0.5rem;color:#59524C;font-size:0.875rem;"><?php echo esc_html($author['bio']); ?></p>
                    <p style="margin:0;font-size:0.8125rem;color:#59524C;">
                      <strong><?php echo (int) $book_count; ?></strong> <?php echo 1 === $book_count ? 'book' : 'books'; ?>
                    </p>
                  </div>
                </div>
              </a>
            <?php endforeach; ?>
          <?php endif; ?>
        </section>
      </div>

      <?php echo do_shortcode('[mwp_reads_sidebar_ads movie="membership-skyscraper" always_show="1"]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
