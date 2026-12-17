<?php
/**
 * Live Reader Pulse Component
 *
 * Displays first-party reading telemetry and uptime metrics in the left sidebar,
 * with a direct link to the Modern Techstack telemetry dashboard.
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Fetch aggregated Modern Publishing telemetry with transient caching.
 *
 * @return array<string, mixed>
 */
function mwp_reads_get_reader_pulse_data(): array {
    $cache_key = 'mwp_reads_reader_pulse';
    $stale_key = 'mwp_reads_reader_pulse_stale';

    $cached = get_transient($cache_key);
    if (is_array($cached)) {
        return $cached;
    }

    $endpoint = (string) apply_filters(
        'mwp_reads_telemetry_url',
        'https://us-central1-goldlabel-pr0.cloudfunctions.net/getPublishingTelemetry'
    );

    $response = wp_remote_get($endpoint, [
        'timeout' => 3,
        'headers' => ['Accept' => 'application/json'],
    ]);

    if (!is_wp_error($response) && 200 === (int) wp_remote_retrieve_response_code($response)) {
        $decoded = json_decode((string) wp_remote_retrieve_body($response), true);
        if (is_array($decoded) && isset($decoded['property'])) {
            set_transient($cache_key, $decoded, 15 * MINUTE_IN_SECONDS);
            set_transient($stale_key, $decoded, DAY_IN_SECONDS);
            return $decoded;
        }
    }

    $stale = get_transient($stale_key);
    if (is_array($stale)) {
        // Short-circuit retries for 2 minutes on transient upstream errors.
        set_transient($cache_key, $stale, 2 * MINUTE_IN_SECONDS);
        return $stale;
    }

    return [];
}

/**
 * Resolve a telemetry path into a human-readable title and local URL.
 *
 * @return array{title: string, url: string}
 */
function mwp_reads_resolve_pulse_path_label(string $path): array {
    $trimmed = trim($path, '/');
    $parts   = explode('/', $trimmed);
    $slug    = end($parts);
    $title   = '';

    if (is_string($slug) && $slug !== '') {
        $post = get_page_by_path($slug, OBJECT, ['book', 'chapter', 'post', 'page']);
        if ($post instanceof \WP_Post) {
            $title = $post->post_title;
        } else {
            $title = ucwords(str_replace(['-', '_'], ' ', $slug));
        }
    }

    if ($title === '') {
        $title = '/' . $trimmed;
    }

    return [
        'title' => $title,
        'url'   => home_url($path),
    ];
}

/**
 * Render the Live Reader Pulse sidebar widget.
 */
function mwp_reads_reader_pulse_html(): string {
    $data            = mwp_reads_get_reader_pulse_data();
    $has_remote      = !empty($data);
    $views_7d        = (int) ($data['pageViews7d'] ?? 0);
    $visitors_7d     = (int) ($data['uniqueVisitors7d'] ?? 0);
    $p75_lcp_ms      = isset($data['p75LcpMs']) && is_numeric($data['p75LcpMs']) ? (int) $data['p75LcpMs'] : null;
    $uptime          = is_array($data['uptime'] ?? null) ? $data['uptime'] : [];
    $uptime_ok       = isset($uptime['ok']) ? (bool) $uptime['ok'] : true;
    $latency_ms      = isset($uptime['latencyMs']) && is_numeric($uptime['latencyMs']) ? (int) $uptime['latencyMs'] : null;
    $top_paths       = is_array($data['topPaths'] ?? null) ? $data['topPaths'] : [];
    $dashboard_url   = (string) apply_filters(
        'mwp_reads_telemetry_dashboard_url',
        'https://modern-techstack.pro/dashboard/telemetry'
    );

    $book_counts    = wp_count_posts('book');
    $chapter_counts = wp_count_posts('chapter');
    $live_books     = (int) ($book_counts->publish ?? 0);
    $live_chapters  = (int) ($chapter_counts->publish ?? 0);

    ob_start();
    ?>
    <section class="reads-pulse" aria-label="<?php esc_attr_e('Live Reader Pulse', 'mwp_reads'); ?>">
      <div class="reads-pulse__header">
        <span class="reads-pulse__title">
          <span class="reads-pulse__dot<?php echo $uptime_ok ? '' : ' reads-pulse__dot--warn'; ?>" aria-hidden="true"></span>
          <?php esc_html_e('Live Reader Pulse', 'mwp_reads'); ?>
        </span>
        <span class="reads-pulse__badge"><?php echo $has_remote ? esc_html__('7d Live', 'mwp_reads') : esc_html__('Catalogue', 'mwp_reads'); ?></span>
      </div>

      <div class="reads-pulse__metrics">
        <?php if ($has_remote) : ?>
          <div class="reads-pulse__metric">
            <span class="reads-pulse__value"><?php echo esc_html(number_format_i18n($views_7d)); ?></span>
            <span class="reads-pulse__label"><?php esc_html_e('Reads (7d)', 'mwp_reads'); ?></span>
          </div>
          <div class="reads-pulse__metric">
            <span class="reads-pulse__value"><?php echo esc_html(number_format_i18n($visitors_7d)); ?></span>
            <span class="reads-pulse__label"><?php esc_html_e('Readers (7d)', 'mwp_reads'); ?></span>
          </div>
        <?php else : ?>
          <div class="reads-pulse__metric">
            <span class="reads-pulse__value"><?php echo esc_html(number_format_i18n($live_books)); ?></span>
            <span class="reads-pulse__label"><?php esc_html_e('Live Books', 'mwp_reads'); ?></span>
          </div>
          <div class="reads-pulse__metric">
            <span class="reads-pulse__value"><?php echo esc_html(number_format_i18n($live_chapters)); ?></span>
            <span class="reads-pulse__label"><?php esc_html_e('Chapters', 'mwp_reads'); ?></span>
          </div>
        <?php endif; ?>
      </div>

      <?php if (!empty($top_paths)) : ?>
        <div class="reads-pulse__section">
          <h3 class="reads-pulse__subhead"><?php esc_html_e('Most Read', 'mwp_reads'); ?></h3>
          <ul class="reads-pulse__list">
            <?php foreach (array_slice($top_paths, 0, 4) as $item) : ?>
              <?php
              $raw_path = (string) ($item['path'] ?? '');
              $views    = (int) ($item['views'] ?? 0);
              if ($raw_path === '') {
                  continue;
              }
              $resolved = mwp_reads_resolve_pulse_path_label($raw_path);
              ?>
              <li class="reads-pulse__item">
                <a class="reads-pulse__link" href="<?php echo esc_url($resolved['url']); ?>">
                  <?php echo esc_html($resolved['title']); ?>
                </a>
                <span class="reads-pulse__count"><?php echo esc_html(number_format_i18n($views)); ?></span>
              </li>
            <?php endforeach; ?>
          </ul>
        </div>
      <?php endif; ?>

      <div class="reads-pulse__vitals">
        <span>
          <?php
          if ($p75_lcp_ms !== null) {
              echo esc_html(sprintf('%.1fs LCP', $p75_lcp_ms / 1000));
          } else {
              echo esc_html(sprintf('%d Books · %d Chapters', $live_books, $live_chapters));
          }
          ?>
        </span>
        <span>
          <?php
          if ($latency_ms !== null) {
              echo esc_html(sprintf('%s · %dms', $uptime_ok ? 'Online' : 'Degraded', $latency_ms));
          } else {
              echo esc_html($uptime_ok ? 'Online' : 'Degraded');
          }
          ?>
        </span>
      </div>

      <a class="reads-pulse__cta" href="<?php echo esc_url($dashboard_url); ?>" target="_blank" rel="noopener noreferrer">
        <?php esc_html_e('Open Telemetry Dashboard', 'mwp_reads'); ?> <span aria-hidden="true">&#8594;</span>
      </a>
    </section>
    <?php
    return (string) ob_get_clean();
}
