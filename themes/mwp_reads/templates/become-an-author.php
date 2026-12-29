<?php
/**
 * Author onboarding workflow template for /become-an-author/.
 */

$source = sanitize_key((string) ($_GET['source'] ?? 'direct')); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
if (function_exists('mwp_reads_record_author_intent_event')) {
    mwp_reads_record_author_intent_event('become_author_view', [
        'source' => $source ?: 'direct',
    ]);
}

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
        <section class="reads-panel" style="padding:1.75rem;" aria-label="Become an Author">
          <p style="margin:0 0 0.5rem;font-size:0.75rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#3858E9;">
            Author Publishing Workflow
          </p>
          <h1 class="reads-book-hero__title" style="margin-bottom:0.75rem;">Publish your book with Modern Publishing</h1>
          <blockquote style="margin:0 0 1.25rem;padding:0.75rem 1rem;border-left:4px solid #3858E9;background:#F9F8F4;border-radius:0 6px 6px 0;color:#0F172A;">
            <strong style="display:block;margin-bottom:0.2rem;">You Keep Your Rights</strong>
            <span style="color:#59524C;font-size:0.9375rem;line-height:1.5;">Non-exclusive publishing terms. Your copyright and your manuscript remain yours at all times.</span>
          </blockquote>
          <p style="margin:0 0 1.25rem;color:#59524C;font-size:1rem;line-height:1.55;">
            Handing over a book is a big ask. We built this platform so authors keep control, earn 70% royalties, and reach paying readers who come here to read rather than doom-scroll.
          </p>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1rem;margin-bottom:1.5rem;">
            <div style="border:1px solid #D8D5CC;border-radius:6px;padding:1rem;background:#F9F8F4;">
              <h2 style="margin:0 0 0.35rem;font-size:1rem;color:#0F172A;">70% Royalties</h2>
              <p style="margin:0;font-size:0.875rem;color:#59524C;line-height:1.45;">
                Set your own price or publish free editions. You keep 70% of every sale, with transparent payouts.
              </p>
            </div>
            <div style="border:1px solid #D8D5CC;border-radius:6px;padding:1rem;background:#F9F8F4;">
              <h2 style="margin:0 0 0.35rem;font-size:1rem;color:#0F172A;">Proper Craftsmanship</h2>
              <p style="margin:0;font-size:0.875rem;color:#59524C;line-height:1.45;">
                We compile your manuscript into DRM-free EPUB3, Kindle AZW3, print-ready PDF, and a fast web reader.
              </p>
            </div>
            <div style="border:1px solid #D8D5CC;border-radius:6px;padding:1rem;background:#F9F8F4;">
              <h2 style="margin:0 0 0.35rem;font-size:1rem;color:#0F172A;">Paying Readers</h2>
              <p style="margin:0;font-size:0.875rem;color:#59524C;line-height:1.45;">
                Members pay a few quid a month, less than Netflix, for calm, focused reading without feeds or ads.
              </p>
            </div>
          </div>

          <h2 class="reads-section-title" style="margin-bottom:0.75rem;">How it works</h2>
          <ol style="margin:0 0 1.5rem;padding-left:1.25rem;display:flex;flex-direction:column;gap:0.75rem;color:#0F172A;font-size:0.9375rem;line-height:1.5;">
            <li>
              <strong>Send your manuscript or outline:</strong> Upload a draft in Markdown, Word, or Scrivener. Even an early outline is enough to start.
            </li>
            <li>
              <strong>Editorial &amp; multi-format build:</strong> We typeset the chapters, prepare cover and social assets, and generate clean EPUB, Kindle, and web editions.
            </li>
            <li>
              <strong>Publish &amp; get paid:</strong> Your book goes live with your own author profile page, reader pulse telemetry, and 70% royalty payouts.
            </li>
          </ol>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
            <a
              class="reads-btn"
              href="<?php echo esc_url(home_url('/upload/')); ?>"
              data-author-intent-step="start_upload"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>Upload book</span>
            </a>
          </div>
        </section>
      </div>

      <?php echo do_shortcode('[mwp_reads_inline_signin_panel]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<script>
(function () {
  var links = document.querySelectorAll('[data-author-intent-step]');
  var endpoint = <?php echo wp_json_encode(rest_url('mwp-reads/v1/author-intent')); ?>;
  var source = <?php echo wp_json_encode($source ?: 'direct'); ?>;
  links.forEach(function (el) {
    el.addEventListener('click', function () {
      var step = el.getAttribute('data-author-intent-step') || 'step_click';
      var payload = JSON.stringify({ event: 'become_author_step', step: step, source: source });
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(endpoint, new Blob([payload], { type: 'application/json' }));
        }
      } catch (e) {}
    });
  });
})();
</script>
<?php wp_footer(); ?>
</body>
</html>
