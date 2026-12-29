<?php
/**
 * Authenticated submissions list page (/submissions/).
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
    <div class="reads-single-wrap reads-single-wrap--sidebar-left">
      <div>
        <section class="reads-panel" style="padding:1.75rem;" aria-label="Submissions">
          <h1 class="reads-book-hero__title" style="margin:0 0 0.5rem;font-size:1.625rem;">Submissions</h1>
          <div id="mwp-submissions-page">
            <p class="mwp-submit-muted">Loading your submissions&#8230;</p>
          </div>
        </section>
      </div>

      <?php echo do_shortcode('[mwp_reads_inline_signin_panel]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
