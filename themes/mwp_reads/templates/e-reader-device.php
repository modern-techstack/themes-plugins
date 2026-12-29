<?php
/**
 * Individual e-reader device guide subpage (/e-reader/<slug>/).
 */

$device_slug = sanitize_title((string) get_query_var('mwp_e_reader_device'));
$catalog     = mwp_reads_e_reader_catalog();
$device      = $catalog[$device_slug] ?? null;

if (!$device) {
    global $wp_query;
    $wp_query->set_404();
    status_header(404);
    include get_query_template('404');
    exit;
}

$store          = mwp_reads_detect_amazon_store();
$price          = $device['prices'][$store['key']] ?? $device['prices']['uk'];
$prices_attr    = wp_json_encode($device['prices']);
$amazon_url     = 'https://www.' . $store['domain'] . '/s?k=' . $device['query'];
$ebay_url       = 'https://www.' . $store['ebay'] . '/sch/i.html?_nkw=' . $device['query'];
$backmarket_url = 'https://www.' . $store['backmarket'] . '/search?q=' . $device['query'];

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
        <article class="reads-panel" style="padding:1.75rem;" aria-label="<?php echo esc_attr($device['title']); ?>">
          <p class="reads-device-crumb">
            <a href="<?php echo esc_url(home_url('/e-reader/')); ?>">&larr; All 6 E-Readers</a>
          </p>

          <div class="reads-amazon-wrap" data-amazon-readers data-default-store="<?php echo esc_attr($store['key']); ?>" style="margin-top:0.5rem;">
            <div class="reads-device-hero" data-amazon-card data-query="<?php echo esc_attr($device['query']); ?>" data-prices="<?php echo esc_attr((string) $prices_attr); ?>">
              <div class="reads-device-hero__media">
                <?php echo mwp_reads_e_reader_svg($device['slug'], 148, 170); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
              </div>
              <div class="reads-device-hero__body">
                <div class="reads-amazon-card__top" style="margin-bottom:0.5rem;">
                  <span class="reads-amazon-card__badge"><?php echo esc_html($device['badge']); ?></span>
                  <span class="reads-amazon-card__price" data-amazon-price><?php echo esc_html($price); ?></span>
                </div>
                <h1 class="reads-book-hero__title" style="margin:0 0 0.35rem;font-size:1.75rem;"><?php echo esc_html($device['title']); ?></h1>
                <p class="reads-amazon-card__spec" style="margin-bottom:0.75rem;"><?php echo esc_html($device['spec']); ?></p>
                <p style="margin:0 0 1.1rem;line-height:1.6;color:#334155;"><?php echo esc_html($device['summary']); ?></p>
                <div class="reads-device-hero__actions">
                  <a class="reads-amazon-card__cta" data-amazon-link href="<?php echo esc_url($amazon_url); ?>" target="_blank" rel="noopener noreferrer">
                    <span>Amazon</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                  <a class="reads-amazon-card__ebay" data-ebay-link href="<?php echo esc_url($ebay_url); ?>" target="_blank" rel="noopener noreferrer">
                    <span>eBay</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                  <a class="reads-amazon-card__backmarket" data-backmarket-link href="<?php echo esc_url($backmarket_url); ?>" target="_blank" rel="noopener noreferrer">
                    <span>Back Market</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <h2>Why Pick This Reader</h2>
          <p><?php echo esc_html($device['why']); ?></p>

          <h2>Reading Modern Publishing Books on This Device</h2>
          <p><?php echo esc_html($device['loading']); ?></p>

          <h2>Specifications</h2>
          <figure class="wp-block-table">
            <table>
              <thead>
                <tr><th>Feature</th><th>Specification</th></tr>
              </thead>
              <tbody>
                <?php foreach ($device['specs'] as $label => $value) : ?>
                  <tr>
                    <td><strong><?php echo esc_html($label); ?></strong></td>
                    <td><?php echo esc_html($value); ?></td>
                  </tr>
                <?php endforeach; ?>
              </tbody>
            </table>
          </figure>

          <div class="reads-device-split">
            <div>
              <h3>Strengths</h3>
              <ul>
                <?php foreach ($device['pros'] as $pro) : ?>
                  <li><?php echo esc_html($pro); ?></li>
                <?php endforeach; ?>
              </ul>
            </div>
            <div>
              <h3>Trade-offs</h3>
              <ul>
                <?php foreach ($device['tradeoffs'] as $con) : ?>
                  <li><?php echo esc_html($con); ?></li>
                <?php endforeach; ?>
              </ul>
            </div>
          </div>

          <p style="margin-top:1.5rem;">
            <a class="reads-btn reads-btn--secondary" href="<?php echo esc_url(home_url('/e-reader/')); ?>">&larr; Compare all 6 e-readers</a>
          </p>
        </article>
      </div>

      <?php echo do_shortcode('[mwp_reads_sidebar_ads]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php echo mwp_reads_amazon_store_script(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
<?php wp_footer(); ?>
</body>
</html>
