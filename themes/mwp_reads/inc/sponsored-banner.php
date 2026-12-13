<?php
/**
 * Sponsored Banner Component
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Render a reusable Sponsored Banner card.
 *
 * @param array<string, string> $atts     Banner configuration overrides.
 * @param bool                  $full_cta Whether to render the CTA button at full width.
 */
function mwp_reads_sponsored_banner_html(array $atts = [], bool $full_cta = true): string {
    $banner = shortcode_atts([
        'badge'    => 'Sponsored',
        'title'    => 'Modern WordPress',
        'subtitle' => 'FSE & PHP 8.2+',
        'copy'     => 'Stop wrestling with legacy page builders. Build fast, accessible block themes with declarative <code>theme.json</code> tokens and PSR-4 plugins.',
        'cta_text' => 'Find out more',
        'cta_url'  => 'https://modern-wordpress.pro',
        'icon_url' => '',
        'icon_alt' => '',
    ], $atts, 'mwp_reads_sidebar_ads');

    $banner = apply_filters('mwp_reads_sponsored_banner', $banner);

    $title    = (string) ($banner['title'] ?? '');
    $icon_url = (string) ($banner['icon_url'] ?? '');
    $icon_alt = (string) ($banner['icon_alt'] ?? '');
    if ($icon_alt === '' && $title !== '') {
        $icon_alt = $title . ' icon';
    }

    ob_start();
    ?>
    <div class="reads-ad">
      <?php if (!empty($banner['badge'])) : ?>
        <div class="reads-ad__tag">
          <span class="reads-ad__badge"><?php echo esc_html((string) $banner['badge']); ?></span>
        </div>
      <?php endif; ?>
      <div class="reads-ad__hero">
        <?php if ($icon_url !== '') : ?>
          <img class="reads-ad__logo" src="<?php echo esc_url($icon_url); ?>" alt="<?php echo esc_attr($icon_alt); ?>" width="44" height="44" loading="lazy" />
        <?php endif; ?>
        <div>
          <h3 class="reads-ad__title"><?php echo esc_html($title); ?></h3>
          <?php if (!empty($banner['subtitle'])) : ?>
            <p class="reads-ad__subtitle"><?php echo esc_html((string) $banner['subtitle']); ?></p>
          <?php endif; ?>
        </div>
      </div>
      <?php if (!empty($banner['copy'])) : ?>
        <p class="reads-ad__copy"><?php echo wp_kses_post((string) $banner['copy']); ?></p>
      <?php endif; ?>
      <?php if (!empty($banner['cta_url']) && !empty($banner['cta_text'])) : ?>
        <a class="reads-ad__cta<?php echo $full_cta ? ' reads-ad__cta--full' : ''; ?>" href="<?php echo esc_url((string) $banner['cta_url']); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html((string) $banner['cta_text']); ?></a>
      <?php endif; ?>
    </div>
    <?php
    return (string) ob_get_clean();
}
