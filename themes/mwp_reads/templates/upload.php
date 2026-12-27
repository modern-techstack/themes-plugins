<?php
/**
 * Authenticated manuscript upload page (/upload/).
 */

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
    <div style="max-width:760px;margin:2rem auto;padding:0 1rem;">
      <section class="reads-panel" style="padding:1.75rem;" aria-label="Upload">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:0.5rem;">
          <h1 class="reads-book-hero__title" style="margin:0;font-size:1.625rem;">Upload</h1>
          <a class="reads-btn reads-btn--secondary" href="/submissions/">Submissions</a>
        </div>
        <p class="mwp-submit-muted" style="margin-top:0.25rem;line-height:1.55;">Upload your manuscript to Modern Publishing. Every submission goes into our review queue for an actual human being to check, read, and discuss with you directly.</p>
        <?php echo do_shortcode('[mwp_reads_submit_manuscript]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
      </section>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
