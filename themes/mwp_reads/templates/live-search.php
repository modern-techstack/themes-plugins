<?php
/**
 * Live debounced search page (/search) powered by the WordPress REST API.
 */

$initial_query = isset($_GET['q']) ? sanitize_text_field(wp_unslash((string) $_GET['q'])) : '';
$header_html   = do_blocks('<!-- wp:template-part {"slug":"header","tagName":"div"} /-->');
$footer_html   = do_blocks('<!-- wp:template-part {"slug":"footer","tagName":"div"} /-->');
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
      <div
        data-reads-live-search
        data-rest-url="<?php echo esc_url(rest_url('wp/v2/search')); ?>"
      >
        <section class="reads-panel" aria-label="Search">
          <h1 class="reads-book-hero__title" style="margin-bottom:0.75rem;">Search</h1>

          <form class="reads-live-search" role="search" data-reads-live-search-form>
            <label class="screen-reader-text" for="reads-live-search-input">Search books, chapters, and articles</label>
            <div class="reads-live-search__field">
              <svg class="reads-live-search__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
              <input
                id="reads-live-search-input"
                class="reads-live-search__input"
                type="search"
                name="q"
                value="<?php echo esc_attr($initial_query); ?>"
                placeholder="Search books, chapters, articles..."
                autocomplete="off"
                autofocus
                data-reads-live-search-input
              />
              <button
                type="button"
                class="reads-live-search__clear"
                aria-label="Clear search"
                data-reads-live-search-clear
                <?php echo '' === $initial_query ? 'hidden' : ''; ?>
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              </button>
            </div>
          </form>

          <p class="reads-live-search__status" data-reads-live-search-status aria-live="polite" hidden></p>
        </section>

        <section class="reads-panel" aria-label="Search results" data-reads-live-search-results-panel hidden>
          <h2 class="reads-section-title" data-reads-live-search-heading>Results</h2>
          <div data-reads-live-search-results></div>
        </section>
      </div>

      <aside class="reads-col-right" aria-label="Categories">
        <?php echo mwp_reads_categories_panel_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
      </aside>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
