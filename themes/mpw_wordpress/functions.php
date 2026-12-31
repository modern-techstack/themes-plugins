<?php
/**
 * Modern WordPress (mpw_wordpress) theme functions and related-content engine.
 *
 * @package mpw_wordpress
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MPW_WORDPRESS_VERSION', '2.2.2');

/**
 * Register core theme supports.
 */
add_action('after_setup_theme', static function (): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('wp-block-styles');
    add_theme_support('responsive-embeds');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
});

/**
 * Omit fallback featured images in page/post bodies when no thumbnail is assigned.
 */
add_filter('mwp_featured_image_fallback_enabled', '__return_false');

/**
 * Suppress automatic full-width featured image injection inside singular post/page content,
 * where the featured image is rendered above the right-hand metadata sidebar instead.
 */
add_filter('mwp_display_featured_images', static function (bool $enabled): bool {
    return is_singular(['post', 'page']) ? false : $enabled;
});

/**
 * Disable automatic MWP Share bar injection in post/page content; the header provides the Share button.
 */
add_filter('mwp_share_should_auto_inject', '__return_false');

/**
 * Position the MWP Share bar below the featured image (if present) and above the body content.
 */
add_filter('the_content', static function (string $content): string {
    if (!is_singular() || !in_the_loop() || !is_main_query()) {
        return $content;
    }

    if (!preg_match('/<div class="mwp-share-container"[\s\S]*?<\/div>\s*<\/div>/i', $content, $share_match)) {
        return $content;
    }

    $share_html = $share_match[0];
    $content    = str_replace($share_html, '', $content);

    if (preg_match('/^\s*<figure\b[^>]*class="[^"]*wp-block-post-featured-image[^"]*"[^>]*>[\s\S]*?<\/figure>\s*/i', $content, $fig_match)) {
        return $fig_match[0] . "\n" . $share_html . "\n" . substr($content, strlen($fig_match[0]));
    }

    return $share_html . "\n" . $content;
}, 25);

/**
 * Enqueue theme stylesheet.
 */
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mpw_wordpress-fonts',
        'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap',
        [],
        null
    );

    $style_path = get_stylesheet_directory() . '/style.css';
    $style_ver  = is_readable($style_path) ? MPW_WORDPRESS_VERSION . '.' . (string) filemtime($style_path) : MPW_WORDPRESS_VERSION;

    wp_enqueue_style(
        'mpw_wordpress-style',
        get_stylesheet_uri(),
        ['mpw_wordpress-fonts'],
        $style_ver
    );

    $player_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . 'dist/flash-player.min.js'
        : WP_PLUGIN_DIR . '/mwp-flash/dist/flash-player.min.js';
    $player_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . 'dist/flash-player.min.js'
        : content_url('plugins/mwp-flash/dist/flash-player.min.js');

    if (is_readable($player_path)) {
        wp_enqueue_script(
            'mpw-flash-player',
            $player_url,
            [],
            (string) filemtime($player_path),
            [
                'in_footer' => true,
                'strategy'  => 'defer',
            ]
        );
        wp_add_inline_script(
            'mpw-flash-player',
            '(function(){var section=document.getElementById("mpw-hero-flash-section");if(!section)return;var toggleBtn=document.getElementById("mpw-header-flash-btn");var swfSrc=section.getAttribute("data-swf-src")||"";var isOpen=section.getAttribute("data-default-open")==="true";var closeTimer=null;function mountPlayer(){if(section.querySelector("flash-player")||!swfSrc)return;var player=document.createElement("flash-player");player.setAttribute("src",swfSrc);player.setAttribute("scale-mode","exactFit");player.setAttribute("autoplay","true");player.setAttribute("loop","true");player.setAttribute("data-scroll-target-id",document.getElementById("intro")?"intro":"main-content");var authUser=section.getAttribute("data-auth-user");if(authUser!==null){player.setAttribute("data-auth-user",authUser);}player.style.display="block";player.style.width="100%";player.style.height="100%";section.appendChild(player);}function syncAuth(state){var loading=Boolean(state&&state.loading);var user=state&&state.user?state.user:null;var payload=loading?"checking":user?{uid:user.uid||"",email:user.email||"",displayName:user.displayName||"",photoURL:user.photoURL||""}:null;var serialized=JSON.stringify(payload);section.setAttribute("data-auth-user",serialized);var player=section.querySelector("flash-player");if(player){player.setAttribute("data-auth-user",serialized);}}if(window.mtsAccount&&window.mtsAccount.onChange){window.mtsAccount.onChange(syncAuth);}function syncButton(open){if(!toggleBtn)return;var label=open?"Close Flash movie":"Open Flash movie";toggleBtn.setAttribute("aria-expanded",open?"true":"false");toggleBtn.setAttribute("aria-label",label);toggleBtn.setAttribute("title",label);}function syncBodyState(open){if(!document.body)return;document.body.classList.toggle("mpw-flash-intro-active",Boolean(open));}function openHero(){if(closeTimer){window.clearTimeout(closeTimer);closeTimer=null;}isOpen=true;section.hidden=false;section.classList.remove("mpw-hero-flash-section--collapsing");mountPlayer();syncButton(true);syncBodyState(true);window.scrollTo({top:0,behavior:"smooth"});}function closeHero(){if(!isOpen&&section.hidden)return;isOpen=false;section.classList.add("mpw-hero-flash-section--collapsing");syncButton(false);syncBodyState(false);if(closeTimer)window.clearTimeout(closeTimer);closeTimer=window.setTimeout(function(){section.hidden=true;var existing=section.querySelector("flash-player");if(existing)existing.remove();},450);}syncBodyState(isOpen);section.addEventListener("flash:exit",closeHero);if(toggleBtn){toggleBtn.addEventListener("click",function(){if(isOpen){closeHero();}else{openHero();}});}})();'
        );
    }
});

/**
 * Emit accessible skip-link immediately after opening <body>.
 */
add_action('wp_body_open', static function (): void {
    echo '<a class="skip-link" href="#main-content">' . esc_html__('Skip to main content', 'mpw_wordpress') . '</a>';
});

/**
 * Use the theme's default Open Graph image when MWP Core has no featured image.
 */
add_filter('mwp_featured_image_fallback_url', static fn (): string => get_theme_file_uri('assets/og-default.png'));

/**
 * Emit baseline Open Graph metadata.
 */
add_action('wp_head', static function (): void {
    $url = is_singular() ? (string) get_permalink() : home_url('/');

    echo "<meta name=\"color-scheme\" content=\"light only\" />\n";
    printf("<meta property=\"og:url\" content=\"%s\" />\n", esc_url($url));

    if (class_exists('\ModernWordPress\Core\Services\FeaturedImageService')) {
        return;
    }

    $title = wp_get_document_title();
    $desc  = get_bloginfo('description');
    $img   = get_theme_file_uri('assets/og-default.png');

    if (is_singular() && has_post_thumbnail()) {
        $thumb = get_the_post_thumbnail_url(get_queried_object_id(), 'full');
        if (is_string($thumb) && $thumb !== '') {
            $img = $thumb;
        }
    }

    printf(
        "<meta property=\"og:type\" content=\"%s\" />\n<meta property=\"og:title\" content=\"%s\" />\n<meta property=\"og:description\" content=\"%s\" />\n<meta property=\"og:image\" content=\"%s\" />\n",
        esc_attr(is_singular() ? 'article' : 'website'),
        esc_attr($title),
        esc_attr($desc !== '' ? $desc : 'Modern WordPress: engineering-first WordPress architecture and guides.'),
        esc_url($img)
    );
});

/**
 * Return the Government Standard badge markup.
 */
function mpw_wordpress_gov_crown_svg(int $size = 20): string
{
    $height = max(16, $size);
    $width  = (int) round($height * 215 / 20);
    return sprintf(
        '<img class="mpw-gov-badge" src="%1$s" width="%2$d" height="%3$d" alt="" aria-hidden="true" decoding="async" />',
        esc_url(get_theme_file_uri('assets/government-standard-badge.svg')),
        $width,
        $height
    );
}

/**
 * Compact multi-line shortcode HTML so wpautop does not inject <br> or <p> tags.
 */
function mpw_wordpress_compact_html(string $html): string
{
    return (string) preg_replace(['/>\s+</', '/\s{2,}/'], ['><', ' '], trim($html));
}

/**
 * Return the theme logo URL.
 */
function mpw_wordpress_logo_url(): string
{
    return get_theme_file_uri('assets/modern-wordpress.svg');
}

/**
 * Return the inline header brand SVG mark (no background, inherits currentColor).
 */
function mpw_wordpress_brand_svg(int $size = 30): string
{
    $size = max(16, $size);
    $svg_path = get_theme_file_path('assets/modern-wordpress.svg');
    $inner = '';

    if (is_readable($svg_path)) {
        $raw = (string) file_get_contents($svg_path);
        if (preg_match('/<svg\b[^>]*>(.*)<\/svg>/s', $raw, $matches)) {
            $body = $matches[1];
            // Strip title and the squircle background path (#Path / #3858E9).
            $body = (string) preg_replace('/<title>.*?<\/title>/s', '', $body);
            $body = (string) preg_replace('/<path\b[^>]*\bid=["\']Path["\'][^>]*>(?:<\/path>)?/i', '', $body);
            $body = (string) preg_replace('/<path\b[^>]*\bfill=["\']#3858E9["\'][^>]*>(?:<\/path>)?/i', '', $body);
            $body = str_ireplace('fill="#FFFFFF"', 'fill="currentColor"', $body);
            $inner = trim($body);
        }
    }

    if ($inner === '') {
        $inner = '<path d="M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z" fill="currentColor" fill-rule="nonzero"/>';
    }

    return sprintf(
        '<svg class="mpw-brand-logo" width="%1$d" height="%1$d" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">%2$s</svg>',
        $size,
        $inner
    );
}

/**
 * Calculate estimated reading time in minutes.
 */
function mpw_wordpress_reading_time(int $post_id): int
{
    $content = (string) get_post_field('post_content', $post_id);
    $words   = str_word_count(wp_strip_all_tags($content));
    return max(1, (int) ceil($words / 220));
}

/**
 * Build a clean plain-text excerpt for a post or page.
 */
function mpw_wordpress_excerpt(int $post_id, int $word_limit = 24): string
{
    $excerpt = (string) get_post_field('post_excerpt', $post_id);
    if ($excerpt === '') {
        $excerpt = (string) get_post_field('post_content', $post_id);
    }
    $clean = wp_strip_all_tags(strip_shortcodes($excerpt));
    return wp_trim_words($clean, $word_limit, '...');
}

/**
 * Render a reusable article/guide card.
 */
/**
 * Pick the single most defining tag for a post, preferring tags named in the title
 * and breaking ties by lowest post count (highest specificity).
 */
function mpw_wordpress_pick_defining_tag(int $post_id, string $title, string $exclude_slug = ''): ?\WP_Term
{
    $tags = get_the_tags($post_id);
    if (!is_array($tags) || empty($tags)) {
        return null;
    }

    $candidates = array_values(array_filter(
        $tags,
        static fn ($tag): bool => $tag instanceof \WP_Term && $tag->slug !== $exclude_slug
    ));
    if (empty($candidates)) {
        return null;
    }

    $norm_title = strtolower((string) preg_replace('/[^a-z0-9]+/i', '', $title));
    usort($candidates, static function (\WP_Term $a, \WP_Term $b) use ($norm_title): int {
        $norm_a = strtolower((string) preg_replace('/[^a-z0-9]+/i', '', $a->name));
        $norm_b = strtolower((string) preg_replace('/[^a-z0-9]+/i', '', $b->name));
        $in_a   = ($norm_a !== '' && str_contains($norm_title, $norm_a)) ? 1 : 0;
        $in_b   = ($norm_b !== '' && str_contains($norm_title, $norm_b)) ? 1 : 0;
        if ($in_a !== $in_b) {
            return $in_b <=> $in_a;
        }
        return $a->count <=> $b->count;
    });

    return $candidates[0];
}

function mpw_wordpress_research_industry_label(\WP_Post $item): string
{
    $custom = trim((string) get_post_meta((int) $item->ID, '_mwp_research_industry', true));
    if ($custom !== '') {
        return $custom;
    }

    $slug  = strtolower((string) $item->post_name);
    $title = strtolower((string) $item->post_title);
    $hay   = $slug . ' ' . $title;

    $map = [
        'dive'      => 'Diving',
        'powerboat' => 'Marine',
        'art'       => 'Art',
        'bakery'    => 'Bakery',
    ];

    foreach ($map as $needle => $label) {
        if (str_contains($hay, $needle)) {
            return $label;
        }
    }

    return __('Research', 'mpw_wordpress');
}

function mpw_wordpress_render_card(\WP_Post $item, bool $show_date = true, bool $show_excerpt = true, bool $show_footer = true): string
{
    $post_id   = (int) $item->ID;
    $permalink = (string) get_permalink($post_id);
    $title     = get_the_title($post_id);
    $excerpt   = $show_excerpt ? mpw_wordpress_excerpt($post_id, 22) : '';
    $cats      = get_the_category($post_id);
    $badge     = '';

    $queried_cat = is_category() ? get_queried_object() : null;
    if (
        $queried_cat instanceof \WP_Term
        && !empty($cats)
        && $cats[0] instanceof \WP_Term
        && (int) $cats[0]->term_id === (int) $queried_cat->term_id
    ) {
        $defining_tag = mpw_wordpress_pick_defining_tag($post_id, $title, $queried_cat->slug);
        if ($defining_tag instanceof \WP_Term) {
            $badge = sprintf(
                '<a class="mpw-badge" href="%s">%s</a>',
                esc_url((string) get_tag_link($defining_tag->term_id)),
                esc_html($defining_tag->name)
            );
        }
    }

    if ($badge === '' && !empty($cats) && $cats[0] instanceof \WP_Term) {
        $badge = sprintf(
            '<a class="mpw-badge" href="%s">%s</a>',
            esc_url((string) get_category_link($cats[0]->term_id)),
            esc_html($cats[0]->name)
        );
    } elseif ($badge === '' && $item->post_type === 'page') {
        $badge = '<span class="mpw-badge">' . esc_html__('Core Guide', 'mpw_wordpress') . '</span>';
    } elseif ($badge === '' && $item->post_type === 'research') {
        $badge = '<span class="mpw-badge">' . esc_html(mpw_wordpress_research_industry_label($item)) . '</span>';
    }

    ob_start();
    ?>
    <article class="mpw-card">
        <div>
            <?php if ($badge !== '') : ?>
                <div class="mpw-card-meta">
                    <?php echo $badge; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                </div>
            <?php endif; ?>
            <h3 class="mpw-card-title" style="margin-top: 0.75rem;">
                <a href="<?php echo esc_url($permalink); ?>"><?php echo esc_html($title); ?></a>
            </h3>
            <?php if ($show_excerpt && $excerpt !== '') : ?>
                <p class="mpw-card-excerpt" style="margin-top: 0.5rem;">
                    <?php echo esc_html($excerpt); ?>
                </p>
            <?php endif; ?>
        </div>
        <?php if ($show_footer) : ?>
            <div class="mpw-card-footer">
                <span></span>
                <a class="mpw-card-arrow" href="<?php echo esc_url($permalink); ?>" aria-label="<?php echo esc_attr(sprintf('Read %s', $title)); ?>">
                    <span aria-hidden="true">&#8594;</span>
                </a>
            </div>
        <?php endif; ?>
    </article>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Retrieve populated categories sorted by post count descending.
 *
 * @return \WP_Term[]
 */
function mpw_wordpress_get_active_categories(int $limit = 8): array
{
    $terms = get_categories([
        'orderby'    => 'count',
        'order'      => 'DESC',
        'hide_empty' => true,
        'number'     => $limit,
    ]);

    return is_array($terms) ? $terms : [];
}

/**
 * Query related posts for a given post or page.
 *
 * @return \WP_Post[]
 */
function mpw_wordpress_query_related_posts(int $current_id, int $limit = 4): array
{
    $post_type = get_post_type($current_id);
    $exclude   = [$current_id];
    $results   = [];

    if ($post_type === 'post') {
        $cat_ids = wp_get_post_categories($current_id);
        $tag_ids = wp_get_post_tags($current_id, ['fields' => 'ids']);

        $tax_query = ['relation' => 'OR'];
        if (!empty($cat_ids)) {
            $tax_query[] = [
                'taxonomy' => 'category',
                'field'    => 'term_id',
                'terms'    => $cat_ids,
            ];
        }
        if (!empty($tag_ids)) {
            $tax_query[] = [
                'taxonomy' => 'post_tag',
                'field'    => 'term_id',
                'terms'    => $tag_ids,
            ];
        }

        if (count($tax_query) > 1) {
            $results = get_posts([
                'post_type'      => 'post',
                'post_status'    => 'publish',
                'posts_per_page' => $limit,
                'post__not_in'   => $exclude,
                'tax_query'      => $tax_query,
                'orderby'        => 'date',
                'order'          => 'DESC',
            ]);
        }
    } elseif ($post_type === 'page') {
        $title_words = preg_split('/\s+/', wp_strip_all_tags(get_the_title($current_id)));
        $keywords    = array_filter(is_array($title_words) ? $title_words : [], static fn(string $w): bool => strlen($w) >= 4);
        if (!empty($keywords)) {
            $results = get_posts([
                'post_type'      => 'post',
                'post_status'    => 'publish',
                'posts_per_page' => $limit,
                's'              => implode(' ', array_slice($keywords, 0, 2)),
            ]);
        }
    }

    if (count($results) < $limit) {
        foreach ($results as $found) {
            $exclude[] = (int) $found->ID;
        }
        $fallback = get_posts([
            'post_type'      => 'post',
            'post_status'    => 'publish',
            'posts_per_page' => $limit - count($results),
            'post__not_in'   => $exclude,
            'orderby'        => 'date',
            'order'          => 'DESC',
        ]);
        $results = array_merge($results, $fallback);
    }

    return $results;
}

/**
 * Render an icon-only Share button wired to the MWP Share Action Dialog.
 *
 * Mirrors the Modern Publishing share icon button pattern while aligning with
 * mpw_wordpress design tokens (no border or background).
 *
 * @param string $extra_class Optional extra CSS class(es).
 */
function mpw_wordpress_share_icon_btn_html(string $extra_class = ''): string
{
    $url   = is_singular() ? (string) get_permalink() : home_url('/');
    $title = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');

    $classes = trim('mpw-share-icon-btn mwp-share-trigger-btn ' . $extra_class);
    $label   = $title !== ''
        ? sprintf(
            /* translators: %s: page or post title */
            __('Share: %s', 'mpw_wordpress'),
            $title
        )
        : __('Share this page', 'mpw_wordpress');

    $svg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . '<circle cx="18" cy="5" r="3"></circle>'
        . '<circle cx="6" cy="12" r="3"></circle>'
        . '<circle cx="18" cy="19" r="3"></circle>'
        . '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>'
        . '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>'
        . '</svg>';

    return sprintf(
        '<button type="button" class="%1$s" data-url="%2$s" data-title="%3$s" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-share-dialog" aria-label="%4$s" title="%4$s">%5$s</button>',
        esc_attr($classes),
        esc_url($url),
        esc_attr($title),
        esc_attr($label),
        $svg
    );
}

add_shortcode('mpw_wordpress_share_icon_btn', static function (): string {
    return mpw_wordpress_share_icon_btn_html();
});

/**
 * Return the Government Standard conformance banner markup.
 */
function mpw_wordpress_gov_banner_html(): string {
    ob_start();
    ?>
    <section class="mpw-gov-banner" aria-label="<?php esc_attr_e('Government Standard Conformance', 'mpw_wordpress'); ?>">
        <div class="mpw-container">
            <div class="mpw-gov-banner-inner">
                <div class="mpw-gov-banner-brand">
                    <a href="<?php echo esc_url(home_url('/government-standard-audit/')); ?>" aria-label="<?php esc_attr_e('Government Standard Audit', 'mpw_wordpress'); ?>" class="mpw-gov-banner-icon">
                        <?php echo mpw_wordpress_gov_crown_svg(20); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    </a>
                </div>
            </div>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
}

/**
 * Resolve a published page by path or leaf slug (works for hierarchical child pages).
 */
function mpw_wordpress_get_page_by_slug(string $slug): ?\WP_Post {
    $page = get_page_by_path($slug);
    if ($page instanceof \WP_Post && $page->post_status === 'publish') {
        return $page;
    }

    $matches = get_posts([
        'name'           => sanitize_title($slug),
        'post_type'      => 'page',
        'post_status'    => 'publish',
        'posts_per_page' => 1,
        'no_found_rows'  => true,
    ]);

    return !empty($matches) && $matches[0] instanceof \WP_Post ? $matches[0] : null;
}

/**
 * Resolve the primary modernisation pathway page across historical slugs.
 *
 * @return \WP_Post|null
 */
function mpw_wordpress_get_pathway_page(): ?\WP_Post {
    foreach (['free', 'free-assessment', 'get-started', 'modernise-now', 'modernise-your-wordpress-site', 'modernise-today', 'modernise'] as $slug) {
        $page = get_page_by_path($slug);
        if ($page instanceof \WP_Post && $page->post_status === 'publish') {
            return $page;
        }
    }

    return null;
}

/**
 * Build the primary header navigation items for Modern WordPress.
 *
 * @param bool $include_work Whether to append the Work With Us link.
 * @return array<int, array{label:string,url:string,current:bool,cta?:bool}>
 */
function mpw_wordpress_get_header_nav_items(bool $include_work = false): array {
    $cats     = mpw_wordpress_get_active_categories(4);
    $glossary = get_page_by_path('plain-english-glossary');
    $pathway  = mpw_wordpress_get_pathway_page();
    $pricing  = get_page_by_path('pricing');
    $work     = $include_work ? get_page_by_path('work-with-us') : null;

    $excluded_slugs = ['architecture', 'seo', 'modernise', 'government', 'plain-english', 'wordpress', 'examples'];
    $nav_cats = array_values(array_filter(
        $cats,
        static fn (\WP_Term $cat): bool => !in_array($cat->slug, $excluded_slugs, true)
            && !($pathway instanceof \WP_Post && ($cat->slug === 'free' || $cat->slug === 'free-assessment' || $cat->slug === 'get-started' || $cat->slug === 'modernise-now' || $cat->slug === 'modernise-today' || $cat->slug === 'modernise-your-wordpress-site' || $cat->name === $pathway->post_title))
    ));
    $nav_items = [];
    if ($pathway instanceof \WP_Post) {
        $pathway_url          = (string) get_permalink($pathway->ID);
        $is_pathway           = is_page($pathway->ID);
        $about_children       = [
            [
                'label'   => __('Free Assessment', 'mpw_wordpress'),
                'url'     => $pathway_url,
                'current' => $is_pathway,
            ],
        ];
        $about_children_defs = [
            'modernise-in-4-steps'     => __('Modernise in 4 steps', 'mpw_wordpress'),
            'what-you-own-at-handover' => __('What you own at handover', 'mpw_wordpress'),
        ];
        $child_current = false;
        foreach ($about_children_defs as $child_slug => $child_fallback_label) {
            $child_post = mpw_wordpress_get_page_by_slug($child_slug);
            $is_child   = $child_post instanceof \WP_Post && is_page($child_post->ID);
            if ($is_child) {
                $child_current = true;
            }
            $about_children[] = [
                'label'   => $child_post instanceof \WP_Post ? $child_post->post_title : $child_fallback_label,
                'url'     => $child_post instanceof \WP_Post ? (string) get_permalink($child_post->ID) : home_url('/' . $child_slug . '/'),
                'current' => $is_child,
            ];
        }
        $nav_items[] = [
            'label'         => __('About', 'mpw_wordpress'),
            'url'           => $pathway_url,
            'current'       => $is_pathway,
            'child_current' => $child_current,
            'children'      => $about_children,
        ];
    }
    foreach (array_slice($nav_cats, 0, 3) as $cat) {
        $nav_items[] = [
            'label'   => $cat->name,
            'url'     => (string) get_category_link($cat->term_id),
            'current' => is_category($cat->term_id),
        ];
    }
    $example_page = get_page_by_path('example');
    $nav_items[]  = [
        'label'   => __('Example', 'mpw_wordpress'),
        'url'     => $example_page instanceof \WP_Post ? (string) get_permalink($example_page->ID) : home_url('/example/'),
        'current' => $example_page instanceof \WP_Post && is_page($example_page->ID),
    ];
    if ($glossary instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => __('Glossary', 'mpw_wordpress'),
            'url'     => (string) get_permalink($glossary->ID),
            'current' => is_page($glossary->ID),
        ];
    }
    if ($pricing instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => $pricing->post_title,
            'url'     => (string) get_permalink($pricing->ID),
            'current' => is_page($pricing->ID),
        ];
    }
    if ($work instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => $work->post_title,
            'url'     => (string) get_permalink($work->ID),
            'current' => is_page($work->ID),
            'cta'     => true,
        ];
    }

    return $nav_items;
}

/**
 * Shortcode: Site Header.
 */
add_shortcode('mpw_wordpress_header', static function (): string {
    $site_name = get_bloginfo('name');
    $home_url  = home_url('/');
    $work      = get_page_by_path('work-with-us');
    $nav_items = mpw_wordpress_get_header_nav_items(false);

    ob_start();
    ?>
    <header class="mpw-site-header" role="banner">
        <div class="mpw-header-inner">
            <div class="mpw-header-left">
                <div class="mpw-brand-wrap">
                    <a class="mpw-brand-link" href="<?php echo esc_url($home_url); ?>" aria-label="<?php echo esc_attr($site_name !== '' ? $site_name : 'Modern WordPress'); ?>">
                        <?php echo mpw_wordpress_brand_svg(30); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    </a>
                </div>

                <nav class="mpw-primary-nav" aria-label="<?php esc_attr_e('Primary Navigation', 'mpw_wordpress'); ?>">
                    <ul class="mpw-nav-list">
                        <?php foreach ($nav_items as $idx => $item) : ?>
                            <?php
                            $has_children = !empty($item['children']) && is_array($item['children']);
                            $nav_class    = !empty($item['cta'])
                                ? (!empty($item['outline']) ? 'mpw-nav-cta mpw-nav-cta--outline' : 'mpw-nav-cta')
                                : 'mpw-nav-link';
                            $submenu_id   = 'mpw-nav-submenu-' . $idx;
                            $is_active    = !empty($item['current']) || !empty($item['child_current']);
                            ?>
                            <?php if ($has_children) : ?>
                                <?php
                                $split_classes = 'mpw-nav-split ' . (!empty($item['cta'])
                                    ? (!empty($item['outline']) ? 'mpw-nav-split--outline' : 'mpw-nav-split--cta')
                                    : 'mpw-nav-split--link');
                                $item_classes = 'mpw-nav-item mpw-nav-item--has-children'
                                    . (!empty($item['cta']) ? ' mpw-nav-item--cta' : '')
                                    . ($is_active ? ' is-active-branch' : '');
                                ?>
                                <li class="<?php echo esc_attr($item_classes); ?>">
                                    <div class="<?php echo esc_attr($split_classes); ?>">
                                        <a class="mpw-nav-split-link" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                                            <?php echo esc_html($item['label']); ?>
                                        </a>
                                        <button
                                            type="button"
                                            class="mpw-nav-submenu-toggle"
                                            aria-expanded="false"
                                            aria-controls="<?php echo esc_attr($submenu_id); ?>"
                                            aria-label="<?php echo esc_attr(sprintf(__('%s submenu', 'mpw_wordpress'), $item['label'])); ?>"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                                <polyline points="6 9 12 15 18 9"></polyline>
                                            </svg>
                                        </button>
                                    </div>
                                    <ul id="<?php echo esc_attr($submenu_id); ?>" class="mpw-nav-submenu" hidden>
                                        <?php foreach ($item['children'] as $child) : ?>
                                            <li>
                                                <a class="mpw-nav-submenu-link" href="<?php echo esc_url($child['url']); ?>"<?php echo !empty($child['current']) ? ' aria-current="page"' : ''; ?>>
                                                    <?php echo esc_html($child['label']); ?>
                                                </a>
                                            </li>
                                        <?php endforeach; ?>
                                    </ul>
                                </li>
                            <?php else : ?>
                                <li>
                                    <a class="<?php echo esc_attr($nav_class); ?>" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                                        <?php echo esc_html($item['label']); ?>
                                    </a>
                                </li>
                            <?php endif; ?>
                        <?php endforeach; ?>
                    </ul>
                </nav>
            </div>

            <div class="mpw-header-right">
                <?php
                $hero_default_open = (bool) apply_filters('mpw_wordpress_hero_flash_default_open', false);
                $hero_btn_label    = $hero_default_open
                    ? __('Close Flash movie', 'mpw_wordpress')
                    : __('Open Flash movie', 'mpw_wordpress');
                ?>
                <button
                    type="button"
                    id="mpw-header-flash-btn"
                    class="mpw-header-flash-btn"
                    aria-expanded="<?php echo $hero_default_open ? 'true' : 'false'; ?>"
                    aria-controls="mpw-hero-flash-section"
                    aria-label="<?php echo esc_attr($hero_btn_label); ?>"
                    title="<?php echo esc_attr($hero_btn_label); ?>"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                    </svg>
                </button>
                <?php if ($work instanceof \WP_Post) : ?>
                    <a class="mpw-nav-cta" href="<?php echo esc_url((string) get_permalink($work->ID)); ?>">
                        <?php echo esc_html($work->post_title); ?>
                    </a>
                <?php endif; ?>
                <button
                    type="button"
                    class="mpw-mobile-menu-toggle"
                    aria-expanded="false"
                    aria-controls="mpw-mobile-nav-drawer"
                    aria-label="<?php esc_attr_e('Toggle navigation menu', 'mpw_wordpress'); ?>"
                >
                    <svg class="mpw-menu-icon-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    <svg class="mpw-menu-icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>

        <nav id="mpw-mobile-nav-drawer" class="mpw-mobile-nav-drawer" aria-label="<?php esc_attr_e('Mobile Navigation', 'mpw_wordpress'); ?>" hidden>
            <ul class="mpw-mobile-nav-list">
                <?php foreach ($nav_items as $idx => $item) : ?>
                    <?php
                    $has_children     = !empty($item['children']) && is_array($item['children']);
                    $mobile_nav_class = !empty($item['cta'])
                        ? (!empty($item['outline']) ? 'mpw-mobile-nav-cta mpw-mobile-nav-cta--outline' : 'mpw-mobile-nav-cta')
                        : 'mpw-mobile-nav-link';
                    $mobile_sub_id    = 'mpw-mobile-submenu-' . $idx;
                    $sub_open_default = !empty($item['child_current']);
                    ?>
                    <?php if ($has_children) : ?>
                        <li class="mpw-mobile-nav-group">
                            <div class="mpw-mobile-nav-group-row">
                                <a class="mpw-mobile-nav-group-link" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                                    <?php echo esc_html($item['label']); ?>
                                </a>
                                <button
                                    type="button"
                                    class="mpw-mobile-submenu-toggle"
                                    aria-expanded="<?php echo $sub_open_default ? 'true' : 'false'; ?>"
                                    aria-controls="<?php echo esc_attr($mobile_sub_id); ?>"
                                    aria-label="<?php echo esc_attr(sprintf(__('Toggle %s submenu', 'mpw_wordpress'), $item['label'])); ?>"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                            </div>
                            <ul id="<?php echo esc_attr($mobile_sub_id); ?>" class="mpw-mobile-submenu"<?php echo $sub_open_default ? '' : ' hidden'; ?>>
                                <?php foreach ($item['children'] as $child) : ?>
                                    <li>
                                        <a class="mpw-mobile-submenu-link" href="<?php echo esc_url($child['url']); ?>"<?php echo !empty($child['current']) ? ' aria-current="page"' : ''; ?>>
                                            <?php echo esc_html($child['label']); ?>
                                        </a>
                                    </li>
                                <?php endforeach; ?>
                            </ul>
                        </li>
                    <?php else : ?>
                        <li<?php echo !empty($item['cta']) ? ' class="mpw-mobile-nav-cta-item"' : ''; ?>>
                            <a class="<?php echo esc_attr($mobile_nav_class); ?>" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                                <?php echo esc_html($item['label']); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                <?php endforeach; ?>
                <?php if ($work instanceof \WP_Post) : ?>
                    <li class="mpw-mobile-nav-cta-item">
                        <a class="mpw-mobile-nav-cta" href="<?php echo esc_url((string) get_permalink($work->ID)); ?>">
                            <?php echo esc_html($work->post_title); ?>
                        </a>
                    </li>
                <?php endif; ?>
            </ul>
        </nav>
    </header>
    <?php
    $hero_swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . 'dist/movies/home-flash.swf.js'
        : WP_PLUGIN_DIR . '/mwp-flash/dist/movies/home-flash.swf.js';
    $hero_swf_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . 'dist/movies/home-flash.swf.js'
        : content_url('plugins/mwp-flash/dist/movies/home-flash.swf.js');
    $has_hero_swf = is_readable($hero_swf_path);
    $hero_swf_src = $has_hero_swf ? add_query_arg('ver', (string) filemtime($hero_swf_path), $hero_swf_url) : '';
    if ($has_hero_swf) :
        ?>
        <section
            id="mpw-hero-flash-section"
            class="mpw-hero-flash-section"
            aria-label="<?php esc_attr_e('Modern WordPress Flash Hero', 'mpw_wordpress'); ?>"
            data-swf-src="<?php echo esc_url($hero_swf_src); ?>"
            data-default-open="<?php echo $hero_default_open ? 'true' : 'false'; ?>"
            <?php echo $hero_default_open ? '' : 'hidden'; ?>
        ><?php if ($hero_default_open) : ?><flash-player
                    src="<?php echo esc_url($hero_swf_src); ?>"
                    scale-mode="exactFit"
                    autoplay="true"
                    loop="true"
                    data-scroll-target-id="<?php echo esc_attr(is_front_page() ? 'intro' : 'main-content'); ?>"
                    style="display:block;width:100%;height:100%;"
                ></flash-player><?php endif; ?></section>
    <?php endif; ?>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

add_action('wp_footer', static function (): void {
    ?>
    <script>
    (function () {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var link = document.querySelector('.mpw-site-header .mpw-brand-link');
        var logo = link ? link.querySelector('.mpw-brand-logo') : null;
        if (!reduced && link && logo && typeof logo.animate === 'function') {
            var nudge = function () {
                logo.animate(
                    [
                        { transform: 'scale(1)' },
                        { transform: 'scale(0.92) rotate(-3deg)', offset: 0.35 },
                        { transform: 'scale(1.03) rotate(0deg)', offset: 0.75 },
                        { transform: 'scale(1)' }
                    ],
                    { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            };
            link.addEventListener('click', function (e) {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) { return; }
                nudge();
                var target = link.getAttribute('href');
                if (target && window.location.href !== target) {
                    e.preventDefault();
                    window.setTimeout(function () { window.location.href = target; }, 140);
                }
            });
        }

        var toggle = document.querySelector('.mpw-mobile-menu-toggle');
        var drawer = document.getElementById('mpw-mobile-nav-drawer');
        if (toggle && drawer) {
            var closeMenu = function () {
                toggle.setAttribute('aria-expanded', 'false');
                drawer.setAttribute('hidden', '');
            };
            toggle.addEventListener('click', function () {
                var expanded = toggle.getAttribute('aria-expanded') === 'true';
                if (expanded) {
                    closeMenu();
                } else {
                    toggle.setAttribute('aria-expanded', 'true');
                    drawer.removeAttribute('hidden');
                }
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                    closeMenu();
                    toggle.focus();
                }
            });
            document.addEventListener('click', function (e) {
                if (toggle.getAttribute('aria-expanded') === 'true' && !drawer.contains(e.target) && !toggle.contains(e.target)) {
                    closeMenu();
                }
            });
            window.addEventListener('resize', function () {
                if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') {
                    closeMenu();
                }
            });
        }

        var dropdownItems = document.querySelectorAll('.mpw-nav-item--has-children');
        dropdownItems.forEach(function (item) {
            var btn = item.querySelector('.mpw-nav-submenu-toggle');
            var menu = item.querySelector('.mpw-nav-submenu');
            if (!btn || !menu) return;
            var closeTimer = null;

            var openDropdown = function () {
                if (closeTimer) {
                    window.clearTimeout(closeTimer);
                    closeTimer = null;
                }
                btn.setAttribute('aria-expanded', 'true');
                menu.removeAttribute('hidden');
            };

            var closeDropdown = function () {
                if (closeTimer) {
                    window.clearTimeout(closeTimer);
                    closeTimer = null;
                }
                btn.setAttribute('aria-expanded', 'false');
                menu.setAttribute('hidden', '');
            };

            var scheduleClose = function () {
                if (closeTimer) window.clearTimeout(closeTimer);
                closeTimer = window.setTimeout(closeDropdown, 130);
            };

            item.addEventListener('mouseenter', openDropdown);
            item.addEventListener('mouseleave', scheduleClose);
            item.addEventListener('focusin', openDropdown);
            item.addEventListener('focusout', function (e) {
                if (!e.relatedTarget || !item.contains(e.relatedTarget)) {
                    closeDropdown();
                }
            });

            btn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                if (btn.getAttribute('aria-expanded') === 'true') {
                    closeDropdown();
                } else {
                    openDropdown();
                }
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
                    closeDropdown();
                    btn.focus();
                }
            });

            document.addEventListener('click', function (e) {
                if (btn.getAttribute('aria-expanded') === 'true' && !item.contains(e.target)) {
                    closeDropdown();
                }
            });
        });

        var mobileSubToggles = document.querySelectorAll('.mpw-mobile-submenu-toggle');
        mobileSubToggles.forEach(function (subToggle) {
            var targetId = subToggle.getAttribute('aria-controls');
            var subMenu = targetId ? document.getElementById(targetId) : null;
            if (!subMenu) return;
            subToggle.addEventListener('click', function () {
                var expanded = subToggle.getAttribute('aria-expanded') === 'true';
                subToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
                if (expanded) {
                    subMenu.setAttribute('hidden', '');
                } else {
                    subMenu.removeAttribute('hidden');
                }
            });
        });
    })();
    </script>
    <?php
});

/**
 * Shortcode: Site Footer.
 */
add_shortcode('mpw_wordpress_footer', static function (): string {
    $site_name = get_bloginfo('name');
    $cats      = mpw_wordpress_get_active_categories(4);

    $pathway_page     = mpw_wordpress_get_pathway_page();
    $plain_english    = get_category_by_slug('plain-english');
    $start_here_links = [
        [
            'label' => __('Free', 'mpw_wordpress'),
            'url'   => $pathway_page instanceof \WP_Post ? (string) get_permalink($pathway_page->ID) : home_url('/free/'),
        ],
    ];
    $start_here_slugs = [
        'managed-modernisation-service' => __('Managed service', 'mpw_wordpress'),
        'pricing'                       => __('Pricing', 'mpw_wordpress'),
    ];
    foreach ($start_here_slugs as $slug => $fallback_label) {
        $pg = mpw_wordpress_get_page_by_slug($slug);
        if (!($pg instanceof \WP_Post)) {
            continue;
        }
        $start_here_links[] = [
            'label' => $slug === 'managed-modernisation-service' ? $fallback_label : $pg->post_title,
            'url'   => (string) get_permalink($pg->ID),
        ];
    }
    $start_here_links[] = [
        'label' => $plain_english instanceof \WP_Term ? $plain_english->name : __('Plain English', 'mpw_wordpress'),
        'url'   => $plain_english instanceof \WP_Term ? (string) get_category_link($plain_english->term_id) : home_url('/category/plain-english/'),
    ];

    $audit_page = mpw_wordpress_get_page_by_slug('government-standard-audit');
    $audit_url  = $audit_page instanceof \WP_Post
        ? (string) get_permalink($audit_page->ID)
        : home_url('/government-standard-audit/');

    $site_host       = (string) wp_parse_url(home_url('/'), PHP_URL_HOST);
    $is_local        = in_array($site_host, ['localhost', '127.0.0.1'], true);
    $ecosystem_links = [
        [
            'label' => __('Modern Techstack', 'mpw_wordpress'),
            'url'   => $is_local ? 'http://localhost:3840/' : 'https://modern-techstack.pro/',
        ],
        [
            'label' => __('Modern Publishing', 'mpw_wordpress'),
            'url'   => $is_local ? 'http://localhost:8083/' : 'https://modern-publishing.pro/',
        ],
        [
            'label' => __('Modern Flash', 'mpw_wordpress'),
            'url'   => $is_local ? 'http://localhost:3830/' : 'https://modern-flash.pro/',
        ],
    ];

    ob_start();
    ?>
    <footer class="mpw-site-footer" role="contentinfo">
        <div class="mpw-container">
            <div class="mpw-footer-grid">
                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Ecosystem', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($ecosystem_links as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url($item['url']); ?>">
                                    <?php echo esc_html($item['label']); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Categories', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($cats as $cat) : ?>
                            <li>
                                <a href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>">
                                    <?php echo esc_html($cat->name); ?> (<?php echo esc_html((string) $cat->count); ?>)
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Start Here', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($start_here_links as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url($item['url']); ?>">
                                    <?php echo esc_html($item['label']); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Standards & more', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <li><a href="<?php echo esc_url($audit_url); ?>"><?php esc_html_e('Standards Audit', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/wp-json/wp/v2/posts')); ?>"><?php esc_html_e('REST API Feed', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/llms.txt')); ?>"><?php esc_html_e('LLMs', 'mpw_wordpress'); ?></a></li>
                    </ul>
                </div>
            </div>

            <div class="mpw-footer-bottom">
                <a class="mpw-brand-link" href="<?php echo esc_url(home_url('/')); ?>">
                    <?php echo mpw_wordpress_brand_svg(30); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    <span><?php echo esc_html($site_name !== '' ? $site_name : 'Modern WordPress'); ?></span>
                </a>
                <span class="mpw-footer-tagline"><?php esc_html_e('Code is Free.', 'mpw_wordpress'); ?></span>
                <a href="<?php echo esc_url($audit_url); ?>" aria-label="<?php esc_attr_e('Standards Audit', 'mpw_wordpress'); ?>" class="mpw-gov-banner-icon">
                    <?php echo mpw_wordpress_gov_crown_svg(20); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                </a>
            </div>
        </div>
    </footer>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: WordPress.org-inspired Front Page with Related Content Discovery.
 */
add_shortcode('mpw_wordpress_front_page', static function (): string {
    $cats        = mpw_wordpress_get_active_categories(4);
    $recent      = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 6,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ]);
    $pages       = get_pages([
        'sort_column' => 'menu_order,post_title',
        'number'      => 9,
    ]);
    $post_counts = wp_count_posts('post');
    $pub_posts   = isset($post_counts->publish) ? (int) $post_counts->publish : count($recent);
    $pathway      = mpw_wordpress_get_pathway_page();
    $toolkit      = get_page_by_path('the-open-source-toolkit');
    $work         = get_page_by_path('work-with-us');

    ob_start();
    $random_posts = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 1,
        'orderby'        => 'rand',
    ]);
    $lead_post = $random_posts[0] ?? ($recent[0] ?? null);
    ?>
    <?php if ($lead_post instanceof \WP_Post) : ?>
        <div class="mpw-announcement">
            <a href="<?php echo esc_url((string) get_permalink($lead_post->ID)); ?>">
                <?php echo esc_html($lead_post->post_title); ?> &#8594;
            </a>
        </div>
    <?php endif; ?>

    <section class="mpw-hero" id="intro" aria-labelledby="mpw-hero-heading">
        <div class="mpw-container">
            <div>
                <h1 id="mpw-hero-heading" class="mpw-hero-title">
                    <?php esc_html_e('Meet Modern WordPress', 'mpw_wordpress'); ?>
                </h1>
                <p class="mpw-hero-subtitle">
                    <?php esc_html_e('Keep your WordPress CMS and years of SEO whilst moving to a fast, portable, government standards architecture.', 'mpw_wordpress'); ?>
                </p>
                <div class="mpw-hero-actions">
                    <?php if ($pathway instanceof \WP_Post) : ?>
                        <a class="mpw-btn mpw-btn--primary" href="<?php echo esc_url((string) get_permalink($pathway->ID)); ?>">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
                            <span><?php esc_html_e('Quick, Free Assessment', 'mpw_wordpress'); ?></span>
                        </a>
                    <?php else : ?>
                        <a class="mpw-btn mpw-btn--primary" href="#latest-guides">
                            <?php esc_html_e('Explore Guides', 'mpw_wordpress'); ?>
                        </a>
                    <?php endif; ?>

                    <?php if ($toolkit instanceof \WP_Post) : ?>
                        <a class="mpw-hero-link" href="<?php echo esc_url((string) get_permalink($toolkit->ID)); ?>">
                            <?php esc_html_e('Open-Source Toolkit', 'mpw_wordpress'); ?> <span aria-hidden="true">&#8594;</span>
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </section>

    <section id="latest-guides" class="mpw-section mpw-section--light" aria-labelledby="mpw-guides-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span class="mpw-section-eyebrow"><?php esc_html_e('How to', 'mpw_wordpress'); ?></span>
                    <h2 id="mpw-guides-heading" class="mpw-section-title"><?php esc_html_e('The easy path to modernising your WordPress site', 'mpw_wordpress'); ?></h2>
                </div>
            </div>

            <div class="mpw-grid-3">
                <?php
                foreach ($recent as $post_item) {
                    echo mpw_wordpress_render_card($post_item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                }
                ?>
            </div>
        </div>
    </section>

    <section class="mpw-section mpw-section--slate" aria-labelledby="mpw-directory-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span class="mpw-section-eyebrow"><?php esc_html_e('Documentation & Reference', 'mpw_wordpress'); ?></span>
                    <h2 id="mpw-directory-heading" class="mpw-section-title"><?php esc_html_e('Core platform directory', 'mpw_wordpress'); ?></h2>
                    <p class="mpw-section-lead">
                        <?php esc_html_e('Start from the foundational pathway, inspect the open-source toolkit, or look up plain-English terminology.', 'mpw_wordpress'); ?>
                    </p>
                </div>
            </div>

            <div class="mpw-directory-list">
                <?php
                $excluded_directory_slugs  = ['all-tags', 'tags', 'topics', 'all-topics', 'buy-the-book', 'the-book'];
                $excluded_directory_titles = ['all tags', 'buy the book'];
                foreach ($pages as $page_item) {
                    $title_key = strtolower(trim((string) $page_item->post_title));
                    if (
                        (int) $page_item->ID === (int) get_option('page_on_front')
                        || in_array($page_item->post_name, $excluded_directory_slugs, true)
                        || in_array($title_key, $excluded_directory_titles, true)
                    ) {
                        continue;
                    }
                    ?>
                    <a class="mpw-directory-item" href="<?php echo esc_url((string) get_permalink($page_item->ID)); ?>">
                        <span class="mpw-directory-title"><?php echo esc_html($page_item->post_title); ?></span>
                        <span class="mpw-directory-desc"><?php echo esc_html(mpw_wordpress_excerpt((int) $page_item->ID, 18)); ?></span>
                    </a>
                    <?php
                }
                ?>
            </div>
        </div>
    </section>

    <?php
    $cover_posts = get_posts([
        'post_type'      => 'attachment',
        'name'           => 'modern-wordpress-book-cover',
        'post_status'    => 'inherit',
        'posts_per_page' => 1,
    ]);
    $cover_id = !empty($cover_posts) ? (int) $cover_posts[0]->ID : 0;
    ?>
    <section class="mpw-section mpw-section--light" aria-label="<?php esc_attr_e('Modern WordPress Book', 'mpw_wordpress'); ?>">
        <div class="mpw-container">
            <aside aria-label="<?php esc_attr_e('Modern WordPress Book', 'mpw_wordpress'); ?>">
                <a class="mpw-hero-showcase mpw-hero-showcase--link" href="<?php echo esc_url(home_url('/buy-the-book/')); ?>"><span class="mpw-hero-book"><span class="mpw-hero-book-body"><span class="mpw-hero-showcase-title"><?php esc_html_e('Read The Book', 'mpw_wordpress'); ?></span><span class="mpw-hero-showcase-lead"><?php esc_html_e('Turn legacy WordPress codebases and messy databases into clean, containerised, type-safe web applications.', 'mpw_wordpress'); ?></span></span><?php if ($cover_id > 0) : ?><span class="mpw-hero-book-cover"><?php echo wp_get_attachment_image($cover_id, 'medium', false, ['class' => 'mpw-hero-book-img', 'loading' => 'lazy', 'alt' => __('Modern WordPress: Agentic Engineering for WordPress book cover', 'mpw_wordpress')]); ?></span><?php endif; ?></span></a>
            </aside>
        </div>
    </section>

    <section class="mpw-cta-band" aria-labelledby="mpw-cta-heading">
        <div class="mpw-container">
            <?php $cta_target = ($work instanceof \WP_Post) ? (string) get_permalink($work->ID) : (($pathway instanceof \WP_Post) ? (string) get_permalink($pathway->ID) : home_url('/?s=')); ?>
            <a id="mpw-cta-heading" class="mpw-cta-giant" href="<?php echo esc_url($cta_target); ?>">
                <span><?php esc_html_e('Free Assessment', 'mpw_wordpress'); ?></span>
                <span class="mpw-cta-giant-arrow" aria-hidden="true">&#8594;</span>
            </a>
            <p class="mpw-cta-sub">
                <?php esc_html_e('Bring your WordPress site up to modern PHP, Full Site Editing, and WCAG 2.2 AA standards.', 'mpw_wordpress'); ?>
            </p>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Render a reusable, accessible breadcrumb trail using theme tokens.
 *
 * @param array<int, array{label: string, url?: string}> $items Ordered breadcrumb items.
 * @return string Compact HTML breadcrumb navigation.
 */
function mpw_wordpress_breadcrumbs_html(array $items): string {
    if (empty($items)) {
        return '';
    }

    $home_icon = '<svg class="mpw-breadcrumbs-home-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>';
    $sep_icon  = '<svg class="mpw-breadcrumbs-sep-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 18 15 12 9 6"/></svg>';

    $total = count($items);
    ob_start();
    ?>
    <nav class="mpw-breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'mpw_wordpress'); ?>">
        <ol class="mpw-breadcrumbs-list">
            <?php foreach ($items as $index => $item) : ?>
                <?php
                $is_last = ($index === $total - 1);
                $label   = trim((string) ($item['label'] ?? ''));
                $url     = trim((string) ($item['url'] ?? ''));
                if ($label === '') {
                    continue;
                }
                ?>
                <?php if ($index > 0) : ?>
                    <li class="mpw-breadcrumbs-sep" aria-hidden="true"><?php echo $sep_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></li>
                <?php endif; ?>
                <li class="mpw-breadcrumbs-item">
                    <?php if (!$is_last && $url !== '') : ?>
                        <a class="mpw-breadcrumbs-link" href="<?php echo esc_url($url); ?>">
                            <?php if ($index === 0) : ?>
                                <?php echo $home_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            <?php endif; ?>
                            <span><?php echo esc_html($label); ?></span>
                        </a>
                    <?php else : ?>
                        <span class="mpw-breadcrumbs-current" aria-current="page">
                            <?php if ($index === 0) : ?>
                                <?php echo $home_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            <?php endif; ?>
                            <span><?php echo esc_html($label); ?></span>
                        </span>
                    <?php endif; ?>
                </li>
            <?php endforeach; ?>
        </ol>
    </nav>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Render a Lighthouse-style circular percentage gauge for research scores.
 *
 * @param int $score Integer percentage 0–100.
 * @param int $size  Outer SVG width/height in pixels.
 * @return string Escaped HTML markup.
 */
function mpw_wordpress_render_score_gauge(int $score, int $size = 64): string
{
    $clamped = max(0, min(100, $score));
    $radius = 48;
    $circumference = 2 * M_PI * $radius;
    $offset = $circumference * (1 - ($clamped / 100));

    if ($clamped >= 90) {
        $stroke = '#0cce6b';
        $text_color = '#065f46';
        $bg_fill = 'rgba(12, 206, 107, 0.10)';
    } elseif ($clamped >= 50) {
        $stroke = '#ffa400';
        $text_color = '#92400e';
        $bg_fill = 'rgba(255, 164, 0, 0.12)';
    } else {
        $stroke = '#ff4e42';
        $text_color = '#991b1b';
        $bg_fill = 'rgba(255, 78, 66, 0.10)';
    }

    return sprintf(
        '<span class="mpw-score-gauge" role="img" aria-label="%1$s" style="display:inline-flex;align-items:center;justify-content:center;width:%2$dpx;height:%2$dpx;flex-shrink:0;">'
        . '<svg width="%2$d" height="%2$d" viewBox="0 0 120 120" aria-hidden="true">'
        . '<circle cx="60" cy="60" r="%3$d" fill="%4$s" stroke="rgba(0,0,0,0.08)" stroke-width="8"/>'
        . '<circle cx="60" cy="60" r="%3$d" fill="none" stroke="%5$s" stroke-width="8" stroke-linecap="round" stroke-dasharray="%6$.2f" stroke-dashoffset="%7$.2f" transform="rotate(-90 60 60)"/>'
        . '<text x="60" y="60" text-anchor="middle" dominant-baseline="central" fill="%8$s" font-size="28" font-weight="700" font-family="inherit">%9$d%%</text>'
        . '</svg>'
        . '</span>',
        esc_attr($clamped . '%'),
        $size,
        $radius,
        esc_attr($bg_fill),
        esc_attr($stroke),
        $circumference,
        $offset,
        esc_attr($text_color),
        $clamped
    );
}

/**
 * Shortcode: Single Post / Page Header with Breadcrumbs.
 */
add_shortcode('mpw_wordpress_post_header', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $cats            = get_the_category($post_id);
    $container_class = is_page(['buy-the-book', 'the-book']) ? 'mpw-book-container' : 'mpw-container';
    $crumbs          = [
        [
            'label' => __('Home', 'mpw_wordpress'),
            'url'   => home_url('/'),
        ],
    ];

    if (get_post_type($post_id) === 'research') {
        $research_url = get_post_type_archive_link('research');
        $crumbs[]     = [
            'label' => __('Research', 'mpw_wordpress'),
            'url'   => is_string($research_url) && $research_url !== '' ? $research_url : home_url('/research/'),
        ];
    } elseif (is_page()) {
        $ancestors = array_reverse(get_post_ancestors($post_id));
        foreach ($ancestors as $ancestor_id) {
            $crumbs[] = [
                'label' => get_the_title($ancestor_id),
                'url'   => (string) get_permalink($ancestor_id),
            ];
        }
    }

    $crumbs[] = [
        'label' => get_the_title($post_id),
    ];

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="<?php echo esc_attr($container_class); ?>">
            <div class="mpw-article-header-top">
                <?php echo mpw_wordpress_breadcrumbs_html($crumbs); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
            </div>

            <?php if (!empty($cats) && $cats[0] instanceof \WP_Term) : ?>
                <div class="mpw-card-meta">
                    <a class="mpw-badge" href="<?php echo esc_url((string) get_category_link($cats[0]->term_id)); ?>">
                        <?php echo esc_html($cats[0]->name); ?>
                    </a>
                </div>
            <?php endif; ?>

            <?php
            $research_score_num = -1;
            if (get_post_type($post_id) === 'research') {
                $raw_score          = trim((string) get_post_meta($post_id, '_mwp_research_score', true));
                $research_score_num = $raw_score !== '' ? (int) rtrim($raw_score, '%') : -1;
            }
            if ($research_score_num >= 0) :
                ?>
                <div class="mpw-research-top-bar" style="display:flex;align-items:flex-start;justify-content:space-between;gap:1.25rem;margin:0.75rem 0 1rem;">
                    <h1 class="mpw-article-title" style="margin:0;flex:1;min-width:0;"><?php echo esc_html(get_the_title($post_id)); ?></h1>
                    <?php echo mpw_wordpress_render_score_gauge($research_score_num, 108); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                </div>
            <?php else : ?>
                <h1 class="mpw-article-title"><?php echo esc_html(get_the_title($post_id)); ?></h1>
            <?php endif; ?>
        </div>
    </header>
    <?php
    $hero_swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . 'dist/movies/home-flash.swf.js'
        : WP_PLUGIN_DIR . '/mwp-flash/dist/movies/home-flash.swf.js';
    $hero_swf_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . 'dist/movies/home-flash.swf.js'
        : content_url('plugins/mwp-flash/dist/movies/home-flash.swf.js');
    $has_hero_swf = is_readable($hero_swf_path);
    $hero_swf_src = $has_hero_swf ? add_query_arg('ver', (string) filemtime($hero_swf_path), $hero_swf_url) : '';
    if ($has_hero_swf) :
        ?>
        <section
            id="mpw-hero-flash-section"
            class="mpw-hero-flash-section"
            aria-label="<?php esc_attr_e('Modern WordPress Flash Hero', 'mpw_wordpress'); ?>"
            data-swf-src="<?php echo esc_url($hero_swf_src); ?>"
            data-default-open="<?php echo $hero_default_open ? 'true' : 'false'; ?>"
            <?php echo $hero_default_open ? '' : 'hidden'; ?>
        ><?php if ($hero_default_open) : ?><flash-player
                    src="<?php echo esc_url($hero_swf_src); ?>"
                    scale-mode="exactFit"
                    autoplay="true"
                    loop="true"
                    data-scroll-target-id="<?php echo esc_attr(is_front_page() ? 'intro' : 'main-content'); ?>"
                    style="display:block;width:100%;height:100%;"
                ></flash-player><?php endif; ?></section>
    <?php endif; ?>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Render child and sibling page navigation for a page post.
 */
function mpw_wordpress_render_page_nav(\WP_Post $post_obj): string {
    if ($post_obj->post_type !== 'page') {
        return '';
    }

    $post_id     = (int) $post_obj->ID;
    $child_pages = get_pages([
        'parent'      => $post_id,
        'sort_column' => 'menu_order,post_title',
        'post_status' => 'publish',
    ]);
    if (!is_array($child_pages)) {
        $child_pages = [];
    }

    $sibling_pages = [];
    $parent_post   = null;
    if ($post_obj->post_parent > 0) {
        $parent_candidate = get_post((int) $post_obj->post_parent);
        if ($parent_candidate instanceof \WP_Post && $parent_candidate->post_status === 'publish') {
            $parent_post = $parent_candidate;
        }
        $raw_siblings = get_pages([
            'parent'      => (int) $post_obj->post_parent,
            'sort_column' => 'menu_order,post_title',
            'post_status' => 'publish',
        ]);
        if (is_array($raw_siblings) && count($raw_siblings) > 1) {
            $sibling_pages = $raw_siblings;
        }
    }

    if (empty($child_pages) && empty($sibling_pages)) {
        return '';
    }

    ob_start();
    ?>
    <nav class="mpw-sidebar-pages" aria-label="<?php esc_attr_e('Related pages', 'mpw_wordpress'); ?>">
        <?php if (!empty($child_pages)) : ?>
            <div class="mpw-sidebar-pages__group">
                <h2 class="mpw-sidebar-pages__heading"><?php esc_html_e('In this section', 'mpw_wordpress'); ?></h2>
                <ul class="mpw-sidebar-pages__list">
                    <?php foreach ($child_pages as $child_page) : ?>
                        <li>
                            <a class="mpw-sidebar-pages__link" href="<?php echo esc_url((string) get_permalink($child_page->ID)); ?>">
                                <?php echo esc_html($child_page->post_title); ?>
                            </a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>
        <?php if (!empty($sibling_pages)) : ?>
            <div class="mpw-sidebar-pages__group">
                <?php if ($parent_post instanceof \WP_Post) : ?>
                    <h2 class="mpw-sidebar-pages__heading">
                        <a class="mpw-sidebar-pages__parent-link" href="<?php echo esc_url((string) get_permalink($parent_post->ID)); ?>">
                            <?php echo esc_html($parent_post->post_title); ?>
                        </a>
                    </h2>
                <?php else : ?>
                    <h2 class="mpw-sidebar-pages__heading"><?php esc_html_e('Related pages', 'mpw_wordpress'); ?></h2>
                <?php endif; ?>
                <ul class="mpw-sidebar-pages__list">
                    <?php foreach ($sibling_pages as $sibling_page) : ?>
                        <?php $is_current_sibling = ((int) $sibling_page->ID === $post_id); ?>
                        <li>
                            <a
                                class="mpw-sidebar-pages__link<?php echo $is_current_sibling ? ' is-current' : ''; ?>"
                                href="<?php echo esc_url((string) get_permalink($sibling_page->ID)); ?>"
                                <?php echo $is_current_sibling ? 'aria-current="page"' : ''; ?>
                            >
                                <?php echo esc_html($sibling_page->post_title); ?>
                            </a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>
    </nav>
    <?php
    return (string) ob_get_clean();
}

/**
 * Shortcode: Child & Sibling Page Navigation.
 */
add_shortcode('mpw_wordpress_page_nav', static function (): string {
    $post_id = (int) get_the_ID();
    if ($post_id <= 0) {
        $post_id = get_queried_object_id();
    }
    if ($post_id <= 0) {
        return '';
    }

    $post_obj = get_post($post_id);
    if (!$post_obj instanceof \WP_Post) {
        return '';
    }

    return mpw_wordpress_render_page_nav($post_obj);
});

/**
 * Shortcode: Left Metadata Sidebar for Single Posts & Pages.
 */
add_shortcode('mpw_wordpress_post_sidebar', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $post_obj = get_post($post_id);
    if (!$post_obj instanceof \WP_Post) {
        return '';
    }

    $is_example_page = $post_obj->post_type === 'page'
        && in_array($post_obj->post_name, ['example', 'examples'], true);
    $thumb_id        = $is_example_page ? 0 : (int) get_post_thumbnail_id($post_id);
    $thumb_alt       = $thumb_id > 0 ? trim((string) get_post_meta($thumb_id, '_wp_attachment_image_alt', true)) : '';
    $thumb_link_url  = '';

    $is_get_started = $post_obj->post_type === 'page'
        && in_array($post_obj->post_name, ['free', 'free-assessment', 'get-started', 'modernise-now', 'modernise-your-wordpress-site', 'modernise-today', 'modernise'], true);

    $page_nav_html = mpw_wordpress_render_page_nav($post_obj);

    $swf_src = '';
    if (!$is_get_started) {
        $swf_rel  = 'dist/movies/wordpress-skyscraper.swf.js';
        $swf_path = defined('MODERN_FLASH_DIR')
            ? MODERN_FLASH_DIR . $swf_rel
            : WP_PLUGIN_DIR . '/mwp-flash/' . $swf_rel;
        $swf_url = defined('MODERN_FLASH_URL')
            ? MODERN_FLASH_URL . $swf_rel
            : content_url('plugins/mwp-flash/' . $swf_rel);
        if (is_readable($swf_path)) {
            $swf_src = add_query_arg('ver', (string) filemtime($swf_path), $swf_url);
        }
    }

    ob_start();
    ?>
    <?php if ($thumb_id > 0) : ?>
        <figure class="mpw-sidebar-featured-image">
            <?php if ($thumb_link_url !== '') : ?>
                <a class="mpw-sidebar-featured-link" href="<?php echo esc_url($thumb_link_url); ?>" target="_blank" rel="noopener noreferrer">
            <?php endif; ?>
            <?php
            echo wp_get_attachment_image(
                $thumb_id,
                'medium_large',
                false,
                [
                    'class'   => 'mpw-sidebar-featured-img',
                    'loading' => 'eager',
                ]
            );
            ?>
            <?php if ($thumb_link_url !== '') : ?>
                </a>
            <?php endif; ?>
            <?php if ($thumb_alt !== '') : ?>
                <figcaption class="mpw-sidebar-featured-caption"><?php echo esc_html($thumb_alt); ?></figcaption>
            <?php endif; ?>
        </figure>
    <?php endif; ?>
    <?php echo $page_nav_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    <?php if ($swf_src !== '') : ?>
        <div class="mpw-flash-skyscraper">
            <flash-player
                class="mpw-flash-skyscraper__player"
                src="<?php echo esc_url($swf_src); ?>"
                scale-mode="exactFit"
                autoplay="true"
                loop="true"
                style="display:block;width:300px;height:600px;margin:0 auto;"
            ></flash-player>
        </div>
    <?php endif; ?>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Post Tags rendered below the main body content.
 */
add_shortcode('mpw_wordpress_post_tags', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0 || get_post_type($post_id) !== 'post') {
        return '';
    }

    $tags = get_the_tags($post_id);
    if (empty($tags) || is_wp_error($tags)) {
        return '';
    }

    ob_start();
    ?>
    <div class="mpw-single-body-tags">
        <div class="mpw-single-tags">
            <?php foreach ($tags as $tag_item) : ?>
                <a class="mpw-filter-pill mpw-single-tag-pill" href="<?php echo esc_url((string) get_tag_link($tag_item->term_id)); ?>">
                    <?php echo esc_html($tag_item->name); ?>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Framed Book Cover & Metadata Aside for /buy-the-book/.
 */
add_shortcode('mpw_wordpress_book_aside', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $thumb_id = get_post_thumbnail_id($post_id);
    if (!$thumb_id) {
        $cover_posts = get_posts([
            'post_type'      => 'attachment',
            'name'           => 'modern-wordpress-book-cover',
            'post_status'    => 'inherit',
            'posts_per_page' => 1,
        ]);
        $thumb_id = !empty($cover_posts) ? (int) $cover_posts[0]->ID : 0;
    }

    ob_start();
    ?>
    <aside class="mpw-book-aside" aria-label="<?php esc_attr_e('Book Details', 'mpw_wordpress'); ?>">
        <?php if ($thumb_id > 0) : ?>
            <figure class="mpw-book-cover-frame">
                <?php
                echo wp_get_attachment_image(
                    (int) $thumb_id,
                    'medium_large',
                    false,
                    [
                        'class'   => 'mpw-book-cover-img',
                        'loading' => 'eager',
                        'alt'     => __('Modern WordPress: Agentic Engineering for WordPress book cover', 'mpw_wordpress'),
                    ]
                );
                ?>
            </figure>
        <?php endif; ?>

        <div class="mpw-book-cta-wrap"><a class="mpw-btn mpw-btn--outline-dark mpw-book-cta" href="<?php echo esc_url('https://modern-publishing.pro/books/modern-wordpress/'); ?>" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg><span><?php esc_html_e('Read', 'mpw_wordpress'); ?></span></a></div>
        <dl class="mpw-book-meta">
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Author', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('Chris Dorward', 'mpw_wordpress'); ?></dd>
            </div>
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Publisher', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('Modern Publishing', 'mpw_wordpress'); ?></dd>
            </div>
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Extent', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('21 Chapters · ~48,000 Words', 'mpw_wordpress'); ?></dd>
            </div>
        </dl>
    </aside>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Previous / Next Post Navigation.
 */
add_shortcode('mpw_wordpress_post_nav', static function (): string {
    $prev = get_previous_post();
    $next = get_next_post();

    if (!$prev instanceof \WP_Post && !$next instanceof \WP_Post) {
        return '';
    }

    ob_start();
    ?>
    <nav class="mpw-post-nav" aria-label="<?php esc_attr_e('Article Navigation', 'mpw_wordpress'); ?>">
        <?php if ($prev instanceof \WP_Post) : ?>
            <a class="mpw-post-nav-link" href="<?php echo esc_url((string) get_permalink($prev->ID)); ?>" aria-label="<?php echo esc_attr(sprintf(__('Previous: %s', 'mpw_wordpress'), $prev->post_title)); ?>">
                <span class="mpw-post-nav-dir" aria-hidden="true">&larr;</span>
                <span class="mpw-post-nav-label"><?php echo esc_html($prev->post_title); ?></span>
            </a>
        <?php else : ?>
            <div></div>
        <?php endif; ?>

        <?php if ($next instanceof \WP_Post) : ?>
            <a class="mpw-post-nav-link" href="<?php echo esc_url((string) get_permalink($next->ID)); ?>" style="text-align: right;" aria-label="<?php echo esc_attr(sprintf(__('Next: %s', 'mpw_wordpress'), $next->post_title)); ?>">
                <span class="mpw-post-nav-dir" aria-hidden="true">&rarr;</span>
                <span class="mpw-post-nav-label"><?php echo esc_html($next->post_title); ?></span>
            </a>
        <?php endif; ?>
    </nav>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Related Content Discovery Engine.
 */
add_shortcode('mpw_wordpress_related_content', static function (): string {
    $current_id = get_queried_object_id();
    $related    = $current_id > 0 ? mpw_wordpress_query_related_posts($current_id, 4) : [];
    if (count($related) > 1 && count($related) % 2 !== 0) {
        $related = array_slice($related, 0, count($related) - 1);
    }

    if (empty($related)) {
        return '';
    }

    ob_start();
    ?>
    <aside class="mpw-section mpw-section--light" aria-label="<?php esc_attr_e('More like this', 'mpw_wordpress'); ?>">
        <div class="mpw-container">
            <details class="mpw-related-accordion">
                <summary class="mpw-filter-pill mpw-related-toggle">
                    <span><?php esc_html_e('More like this', 'mpw_wordpress'); ?></span>
                    <svg class="mpw-related-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </summary>
                <div class="mpw-related-panel">
                    <div class="mpw-grid-2">
                        <?php
                        foreach ($related as $item) {
                            echo mpw_wordpress_render_card($item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                        }
                        ?>
                    </div>
                </div>
            </details>
        </div>
    </aside>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Research Panels Grid for the Examples page.
 */
add_shortcode('mpw_wordpress_research_grid', static function (): string {
    if (!post_type_exists('research')) {
        return '';
    }

    $items = get_posts([
        'post_type'      => 'research',
        'post_status'    => 'publish',
        'posts_per_page' => 50,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ]);

    if (!is_array($items) || $items === []) {
        return '';
    }

    ob_start();
    ?>
    <section class="mpw-research-panels" aria-labelledby="mpw-research-panels-heading" style="margin-bottom: 2.5rem;">
        <h2 id="mpw-research-panels-heading" class="wp-block-heading"><?php esc_html_e('Research', 'mpw_wordpress'); ?></h2>
        <div class="mpw-grid-2">
            <?php
            foreach ($items as $item) {
                if ($item instanceof \WP_Post) {
                    echo mpw_wordpress_render_card($item, true, false, false); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                }
            }
            ?>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Archive & Search Topic Filter Bar.
 */
add_shortcode('mpw_wordpress_archive_bar', static function (): string {
    $is_research_archive = is_post_type_archive('research');
    $cats                = mpw_wordpress_get_active_categories(20);
    $active_id           = is_category() ? get_queried_object_id() : (is_tag() ? -1 : 0);
    $title_text          = __('All Tags', 'mpw_wordpress');

    if ($is_research_archive) {
        $title_text = __('Research', 'mpw_wordpress');
    } elseif (is_category()) {
        $title_text = single_cat_title('', false);
    } elseif (is_search()) {
        $q_str      = trim((string) get_search_query());
        $title_text = $q_str !== ''
            ? sprintf(__('Search: %s', 'mpw_wordpress'), $q_str)
            : __('Search', 'mpw_wordpress');
    } elseif (is_tag()) {
        $title_text = single_tag_title('', false);
    }

    $crumbs = [
        [
            'label' => __('Home', 'mpw_wordpress'),
            'url'   => home_url('/'),
        ],
    ];
    if (is_category()) {
        $crumbs[] = [
            'label' => __('Categories', 'mpw_wordpress'),
            'url'   => home_url('/categories/'),
        ];
    } elseif (is_tag()) {
        $crumbs[] = [
            'label' => __('Tags', 'mpw_wordpress'),
            'url'   => home_url('/tags/'),
        ];
    }
    $crumbs[] = [
        'label' => (string) $title_text,
    ];

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="mpw-container">
            <?php echo mpw_wordpress_breadcrumbs_html($crumbs); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
            <h1 class="mpw-article-title" style="margin-bottom: 1.25rem;"><?php echo esc_html((string) $title_text); ?></h1>

            <?php if (!is_search() && !$is_research_archive) : ?>
                <div class="mpw-filter-bar" role="navigation" aria-label="<?php esc_attr_e('Filter by Tag', 'mpw_wordpress'); ?>">
                    <a class="mpw-filter-pill<?php echo $active_id === 0 ? ' mpw-filter-pill--active' : ''; ?>" href="<?php echo esc_url((string) get_post_type_archive_link('post')); ?>">
                        <?php esc_html_e('All Tags', 'mpw_wordpress'); ?>
                    </a>
                    <?php foreach ($cats as $cat) : ?>
                        <a
                            class="mpw-filter-pill<?php echo $active_id === (int) $cat->term_id ? ' mpw-filter-pill--active' : ''; ?>"
                            href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>"
                        >
                            <?php echo esc_html($cat->name); ?> (<?php echo esc_html((string) $cat->count); ?>)
                        </a>
                    <?php endforeach; ?>
                </div>
                <?php
                if (is_home()) :
                    $all_tags = get_tags([
                        'hide_empty' => true,
                        'orderby'    => 'count',
                        'order'      => 'DESC',
                    ]);
                    if (!empty($all_tags) && !is_wp_error($all_tags)) :
                        ?>
                        <div class="mpw-filter-bar" style="margin-top: 1.25rem;" role="navigation" aria-label="<?php esc_attr_e('Filter by Tag', 'mpw_wordpress'); ?>">
                            <?php foreach ($all_tags as $tag_item) : ?>
                                <a
                                    class="mpw-filter-pill"
                                    href="<?php echo esc_url((string) get_tag_link($tag_item->term_id)); ?>"
                                >
                                    <?php echo esc_html($tag_item->name); ?> (<?php echo esc_html((string) $tag_item->count); ?>)
                                </a>
                            <?php endforeach; ?>
                        </div>
                        <?php
                    endif;
                endif;
                ?>
            <?php endif; ?>

            <?php if (is_search()) : ?>
                <form class="mpw-search-form" role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>">
                    <label class="skip-link" for="mpw-archive-search"><?php esc_html_e('Search guides', 'mpw_wordpress'); ?></label>
                    <input
                        id="mpw-archive-search"
                        class="mpw-search-input"
                        type="search"
                        name="s"
                        value="<?php echo esc_attr(get_search_query()); ?>"
                        placeholder="<?php esc_attr_e('Search guides, architecture, concepts...', 'mpw_wordpress'); ?>"
                        autocomplete="off"
                    />
                    <button class="mpw-btn mpw-btn--primary" type="submit"><?php esc_html_e('Search', 'mpw_wordpress'); ?></button>
                </form>
            <?php endif; ?>
        </div>
    </header>
    <?php
    $hero_swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . 'dist/movies/home-flash.swf.js'
        : WP_PLUGIN_DIR . '/mwp-flash/dist/movies/home-flash.swf.js';
    $hero_swf_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . 'dist/movies/home-flash.swf.js'
        : content_url('plugins/mwp-flash/dist/movies/home-flash.swf.js');
    $has_hero_swf = is_readable($hero_swf_path);
    $hero_swf_src = $has_hero_swf ? add_query_arg('ver', (string) filemtime($hero_swf_path), $hero_swf_url) : '';
    if ($has_hero_swf) :
        ?>
        <section
            id="mpw-hero-flash-section"
            class="mpw-hero-flash-section"
            aria-label="<?php esc_attr_e('Modern WordPress Flash Hero', 'mpw_wordpress'); ?>"
            data-swf-src="<?php echo esc_url($hero_swf_src); ?>"
            data-default-open="<?php echo $hero_default_open ? 'true' : 'false'; ?>"
            <?php echo $hero_default_open ? '' : 'hidden'; ?>
        ><?php if ($hero_default_open) : ?><flash-player
                    src="<?php echo esc_url($hero_swf_src); ?>"
                    scale-mode="exactFit"
                    autoplay="true"
                    loop="true"
                    data-scroll-target-id="<?php echo esc_attr(is_front_page() ? 'intro' : 'main-content'); ?>"
                    style="display:block;width:100%;height:100%;"
                ></flash-player><?php endif; ?></section>
    <?php endif; ?>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Archive & Search Grid.
 */
add_shortcode('mpw_wordpress_archive_grid', static function (): string {
    $is_search_view = is_search();
    $search_query   = $is_search_view ? trim((string) get_search_query()) : '';

    ob_start();
    ?>
    <section class="mpw-section">
        <div class="mpw-container">
            <?php if ($is_search_view) : ?>
                <div
                    id="mpw-live-search-results"
                    data-endpoint="<?php echo esc_url(rest_url('mpw-wordpress/v1/search')); ?>"
                    aria-live="polite"
                >
                    <?php if ($search_query !== '') : ?>
                        <?php if (have_posts()) : ?>
                            <div class="mpw-grid-3">
                                <?php
                                while (have_posts()) {
                                    the_post();
                                    $post_obj = get_post();
                                    if ($post_obj instanceof \WP_Post) {
                                        echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    }
                                }
                                ?>
                            </div>
                            <div style="margin-top: 2.5rem;">
                                <?php
                                the_posts_pagination([
                                    'mid_size'  => 2,
                                    'prev_text' => __('Previous', 'mpw_wordpress'),
                                    'next_text' => __('Next', 'mpw_wordpress'),
                                ]);
                                ?>
                            </div>
                        <?php else : ?>
                            <p><?php esc_html_e('No matching guides were found. Try another keyword.', 'mpw_wordpress'); ?></p>
                        <?php endif; ?>
                    <?php endif; ?>
                </div>
            <?php elseif (is_post_type_archive('research')) : ?>
                <?php
                $research_items = get_posts([
                    'post_type'      => 'research',
                    'post_status'    => 'publish',
                    'posts_per_page' => 100,
                    'orderby'        => 'date',
                    'order'          => 'DESC',
                ]);
                usort($research_items, static function (\WP_Post $a, \WP_Post $b): int {
                    $sa = (int) rtrim((string) get_post_meta($a->ID, '_mwp_research_score', true), '%');
                    $sb = (int) rtrim((string) get_post_meta($b->ID, '_mwp_research_score', true), '%');
                    if ($sa !== $sb) {
                        return $sa <=> $sb;
                    }
                    return strcmp((string) $b->post_date_gmt, (string) $a->post_date_gmt);
                });
                ?>
                <?php if (!empty($research_items)) : ?>
                    <div id="mpw-research-directory">
                        <div id="mpw-research-list" style="display:flex;flex-direction:column;gap:1rem;">
                            <?php foreach ($research_items as $item) :
                                $raw_score = trim((string) get_post_meta($item->ID, '_mwp_research_score', true));
                                $score_num = $raw_score !== '' ? (int) rtrim($raw_score, '%') : -1;
                                $permalink = (string) get_permalink($item->ID);
                                $excerpt   = mpw_wordpress_excerpt($item->ID, 32);
                                ?>
                                <article
                                    class="mpw-card mpw-research-row"
                                    style="display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:1.5rem;width:100%;"
                                >
                                    <div style="flex:1 1 auto;min-width:0;">
                                        <h2 class="mpw-card-title" style="margin:0 0 0.4rem;font-size:1.25rem;">
                                            <a href="<?php echo esc_url($permalink); ?>"><?php echo esc_html($item->post_title); ?></a>
                                        </h2>
                                        <p class="mpw-card-excerpt" style="margin:0;">
                                            <?php echo esc_html($excerpt); ?>
                                        </p>
                                    </div>
                                    <?php if ($score_num >= 0) : ?>
                                        <div style="display:flex;align-items:center;flex-shrink:0;">
                                            <?php echo mpw_wordpress_render_score_gauge($score_num, 64); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                        </div>
                                    <?php endif; ?>
                                </article>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php else : ?>
                    <p><?php esc_html_e('No research items published yet.', 'mpw_wordpress'); ?></p>
                <?php endif; ?>
            <?php else : ?>
                <?php if (have_posts()) : ?>
                    <div class="mpw-grid-3">
                        <?php
                        while (have_posts()) {
                            the_post();
                            $post_obj = get_post();
                            if ($post_obj instanceof \WP_Post) {
                                echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                            }
                        }
                        ?>
                    </div>
                    <div style="margin-top: 2.5rem;">
                        <?php
                        the_posts_pagination([
                            'mid_size'  => 2,
                            'prev_text' => __('Previous', 'mpw_wordpress'),
                            'next_text' => __('Next', 'mpw_wordpress'),
                        ]);
                        ?>
                    </div>
                <?php else : ?>
                    <p><?php esc_html_e('No matching guides were found. Try another keyword.', 'mpw_wordpress'); ?></p>
                <?php endif; ?>
            <?php endif; ?>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: 404 Suggested Reading.
 */
add_shortcode('mpw_wordpress_404_suggestions', static function (): string {
    $recent = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 3,
    ]);

    ob_start();
    ?>
    <section class="mpw-section">
        <div class="mpw-container">
            <div style="max-width: 640px; margin-bottom: 3rem;">
                <span class="mpw-section-eyebrow"><?php esc_html_e('Error 404', 'mpw_wordpress'); ?></span>
                <h1 class="mpw-article-title"><?php esc_html_e('Page not found', 'mpw_wordpress'); ?></h1>
                <p class="mpw-section-lead">
                    <?php esc_html_e('The page you requested could not be found. Search our engineering library or jump into one of the guides below.', 'mpw_wordpress'); ?>
                </p>
                <form class="mpw-search-form" role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>" style="margin-top: 1.5rem;">
                    <label class="skip-link" for="mpw-404-search"><?php esc_html_e('Search guides', 'mpw_wordpress'); ?></label>
                    <input
                        id="mpw-404-search"
                        class="mpw-search-input"
                        type="search"
                        name="s"
                        placeholder="<?php esc_attr_e('Search guides...', 'mpw_wordpress'); ?>"
                    />
                    <button class="mpw-btn mpw-btn--primary" type="submit"><?php esc_html_e('Search', 'mpw_wordpress'); ?></button>
                </form>
            </div>

            <?php if (!empty($recent)) : ?>
                <h2 class="mpw-section-title" style="margin-bottom: 1.5rem; font-size: 1.5rem;">
                    <?php esc_html_e('Recommended Reading', 'mpw_wordpress'); ?>
                </h2>
                <div class="mpw-grid-3">
                    <?php
                    foreach ($recent as $item) {
                        echo mpw_wordpress_render_card($item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                    }
                    ?>
                </div>
            <?php endif; ?>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * REST endpoint: Live debounced search lookup returning rendered card grid HTML.
 */
add_action('rest_api_init', static function (): void {
    register_rest_route('mpw-wordpress/v1', '/nav', [
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'callback'            => static function (): \WP_REST_Response {
            $items = array_map(
                static function (array $item): array {
                    $path = (string) (wp_parse_url($item['url'], PHP_URL_PATH) ?: '/');
                    return [
                        'label' => $item['label'],
                        'url'   => $item['url'],
                        'path'  => $path,
                        'cta'   => !empty($item['cta']),
                    ];
                },
                mpw_wordpress_get_header_nav_items(true)
            );

            return rest_ensure_response([
                'source' => home_url('/'),
                'count'  => count($items),
                'items'  => $items,
            ]);
        },
    ]);

    register_rest_route('mpw-wordpress/v1', '/search', [
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'args'                => [
            'q' => [
                'type'              => 'string',
                'required'          => false,
                'default'           => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
        ],
        'callback'            => static function (\WP_REST_Request $request): \WP_REST_Response {
            $term = trim((string) $request->get_param('q'));
            if ($term === '') {
                return rest_ensure_response([
                    'query' => '',
                    'count' => 0,
                    'html'  => '',
                ]);
            }

            $query = new \WP_Query([
                's'              => $term,
                'post_type'      => ['post', 'page'],
                'post_status'    => 'publish',
                'posts_per_page' => 24,
            ]);

            ob_start();
            if ($query->have_posts()) {
                echo '<div class="mpw-grid-3">';
                while ($query->have_posts()) {
                    $query->the_post();
                    $post_obj = get_post();
                    if ($post_obj instanceof \WP_Post) {
                        echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                    }
                }
                echo '</div>';
                wp_reset_postdata();
            } else {
                echo '<p>' . esc_html__('No matching guides were found. Try another keyword.', 'mpw_wordpress') . '</p>';
            }

            return rest_ensure_response([
                'query' => $term,
                'count' => (int) $query->found_posts,
                'html'  => mpw_wordpress_compact_html((string) ob_get_clean()),
            ]);
        },
    ]);

    register_rest_route('mpw-wordpress/v1', '/contact', [
        'methods'             => 'POST',
        'permission_callback' => '__return_true',
        'callback'            => static function (\WP_REST_Request $request): \WP_REST_Response|\WP_Error {
            $nonce = (string) ($request->get_param('nonce') ?? '');
            if (!wp_verify_nonce($nonce, 'mpw_wordpress_contact')) {
                return new \WP_Error(
                    'invalid_nonce',
                    __('Security check failed. Please refresh the page and try again.', 'mpw_wordpress'),
                    ['status' => 403]
                );
            }

            // Honeypot check: silently succeed for bots without sending mail.
            $honeypot = trim((string) ($request->get_param('website') ?? ''));
            if ($honeypot !== '') {
                return rest_ensure_response([
                    'success' => true,
                    'message' => __('Thank you. Your enquiry has been received.', 'mpw_wordpress'),
                ]);
            }

            // Rate limit: max 5 submissions per 10 minutes per IP.
            $remote_addr = isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field(wp_unslash((string) $_SERVER['REMOTE_ADDR'])) : 'unknown';
            $rate_key    = 'mpw_contact_rl_' . md5($remote_addr);
            $attempts    = (int) get_transient($rate_key);
            if ($attempts >= 5) {
                return new \WP_Error(
                    'rate_limited',
                    __('Too many requests. Please wait a few minutes before trying again.', 'mpw_wordpress'),
                    ['status' => 429]
                );
            }

            $raw_email = (string) ($request->get_param('email') ?? '');
            $email     = sanitize_email(str_replace(["\r", "\n"], '', trim($raw_email)));
            if ($email === '' || !is_email($email)) {
                return new \WP_Error(
                    'invalid_email',
                    __('Please enter an email address.', 'mpw_wordpress'),
                    ['status' => 400]
                );
            }

            $name     = mb_substr(sanitize_text_field(str_replace(["\r", "\n"], '', (string) ($request->get_param('name') ?? ''))), 0, 120);
            $site_raw = trim(sanitize_text_field((string) ($request->get_param('site_url') ?? '')));
            $site_url = '';
            if ($site_raw !== '') {
                $candidate = preg_match('#^https?://#i', $site_raw) ? $site_raw : 'https://' . $site_raw;
                $site_url  = esc_url_raw($candidate);
            }
            $message = mb_substr(sanitize_textarea_field((string) ($request->get_param('message') ?? '')), 0, 5000);

            $recipient = (string) apply_filters('mpw_wordpress_contact_recipient', 'support@modern-techstack.pro');
            $subject   = __('[Modern WordPress] Managed Modernisation Enquiry', 'mpw_wordpress');

            $lines = [
                'New Managed Modernisation enquiry from Modern WordPress:',
                '==================================================',
                '',
                'Email:    ' . $email,
                'Name:     ' . ($name !== '' ? $name : '(not provided)'),
                'Site URL: ' . ($site_url !== '' ? $site_url : '(not provided)'),
                '',
                'Message:',
                $message !== '' ? $message : '(not provided)',
                '',
                'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
            ];

            $reply_to = $name !== '' ? sprintf('%s <%s>', $name, $email) : $email;
            $headers  = [
                'Content-Type: text/plain; charset=UTF-8',
                'Reply-To: ' . $reply_to,
            ];

            $sent = wp_mail($recipient, $subject, implode("\n", $lines), $headers);
            if (!$sent) {
                return new \WP_Error(
                    'mail_failed',
                    __('Unable to send your message right now. Please email support@modern-techstack.pro directly.', 'mpw_wordpress'),
                    ['status' => 500]
                );
            }

            set_transient($rate_key, $attempts + 1, 10 * MINUTE_IN_SECONDS);

            return rest_ensure_response([
                'success' => true,
                'message' => __('Thank you. Your enquiry has been sent and we will reply shortly.', 'mpw_wordpress'),
            ]);
        },
    ]);
});

/**
 * Inline debounced live search script on search pages.
 */
add_action('wp_footer', static function (): void {
    if (!is_search()) {
        return;
    }
    ?>
    <script>
    (function () {
        var input = document.getElementById('mpw-archive-search');
        var resultsEl = document.getElementById('mpw-live-search-results');
        if (!input || !resultsEl) {
            return;
        }

        var endpoint = resultsEl.getAttribute('data-endpoint') || '/wp-json/mpw-wordpress/v1/search';
        var form = input.closest('form');
        var heading = document.querySelector('.mpw-article-title');
        var timer = null;
        var controller = null;
        var lastQuery = input.value.trim();

        if (lastQuery === '') {
            input.focus();
        }

        function updateHeadingAndUrl(q) {
            if (heading) {
                heading.textContent = q ? 'Search: ' + q : 'Search';
            }
            if (window.history && window.history.replaceState) {
                var url = new URL(window.location.href);
                url.searchParams.set('s', q);
                window.history.replaceState(null, '', url.toString());
            }
        }

        function executeSearch(rawQuery) {
            var q = rawQuery.trim();
            if (controller) {
                controller.abort();
                controller = null;
            }

            updateHeadingAndUrl(q);

            if (q === '') {
                lastQuery = '';
                resultsEl.removeAttribute('aria-busy');
                resultsEl.innerHTML = '';
                return;
            }

            lastQuery = q;
            controller = new AbortController();
            resultsEl.setAttribute('aria-busy', 'true');

            fetch(endpoint + '?q=' + encodeURIComponent(q), {
                signal: controller.signal,
                headers: { 'Accept': 'application/json' }
            })
                .then(function (res) {
                    if (!res.ok) {
                        throw new Error('Search request failed');
                    }
                    return res.json();
                })
                .then(function (data) {
                    if (input.value.trim() !== q) {
                        return;
                    }
                    resultsEl.removeAttribute('aria-busy');
                    resultsEl.innerHTML = typeof data.html === 'string' ? data.html : '';
                })
                .catch(function (err) {
                    if (err && err.name === 'AbortError') {
                        return;
                    }
                    resultsEl.removeAttribute('aria-busy');
                });
        }

        input.addEventListener('input', function () {
            var q = input.value.trim();
            if (q === lastQuery && q !== '') {
                return;
            }
            if (timer) {
                window.clearTimeout(timer);
            }
            if (q === '') {
                executeSearch('');
                return;
            }
            timer = window.setTimeout(function () {
                executeSearch(input.value);
            }, 250);
        });

        if (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                if (timer) {
                    window.clearTimeout(timer);
                }
                executeSearch(input.value);
            });
        }
    })();
    </script>
    <?php
}, 30);

/**
 * Shortcode: Modern three-tier pricing grid for /pricing/.
 */
add_shortcode('mpw_wordpress_pricing', static function (): string {
    $pathway_page = mpw_wordpress_get_pathway_page();
    $pathway_url  = $pathway_page instanceof \WP_Post ? (string) get_permalink($pathway_page->ID) : home_url('/free/');
    $site_host    = (string) wp_parse_url(home_url('/'), PHP_URL_HOST);
    $is_local     = in_array($site_host, ['localhost', '127.0.0.1'], true);
    $tiers        = [
        [
            'id'           => 'managed-migration',
            'badge'        => __('January 2027 Launch Offer', 'mpw_wordpress'),
            'title'        => __('Managed Modernisation', 'mpw_wordpress'),
            'price'        => __('£2,450', 'mpw_wordpress'),
            'was_price'    => __('£4,950', 'mpw_wordpress'),
            'period'       => __('Estimated fixed-scope fee · Save £2,500', 'mpw_wordpress'),
            'description'  => sprintf(
                /* translators: %s: link to Modernise your WordPress site */
                esc_html__('We do everything outlined in %s end-to-end whilst your live WordPress site keeps running.', 'mpw_wordpress'),
                '<a href="' . esc_url($pathway_url) . '">' . esc_html__('Modernise your WordPress site', 'mpw_wordpress') . '</a>'
            ),
            'features'     => [
                __('Full SEO baseline, URL audit & redirect mapping', 'mpw_wordpress'),
                __('Legacy plugin chod removal & clean data migration', 'mpw_wordpress'),
                __('Custom FSE block theme or decoupled front end', 'mpw_wordpress'),
                __('Portable Docker container & CI/CD deployment', 'mpw_wordpress'),
                __('Editorial team keeps the familiar WordPress CMS', 'mpw_wordpress'),
            ],
            'cta_label'    => __('Quick Assessment', 'mpw_wordpress'),
            'cta_url'      => $pathway_url,
            'accordion'    => __('What\'s included', 'mpw_wordpress'),
            'external'     => false,
            'featured'     => true,
        ],
        [
            'id'          => 'buy-the-book',
            'badge'       => __('Accelerated Learning', 'mpw_wordpress'),
            'title'       => __('Learn', 'mpw_wordpress'),
            'price'       => __('£25', 'mpw_wordpress'),
            'period'      => __('One-time purchase', 'mpw_wordpress'),
            'description' => __('Using the book you can actually use the free code to create something you really want. It costs £25. Consider the value that represents.', 'mpw_wordpress'),
            'features'    => [
                __('~48,000-word, 21-chapter engineering manual', 'mpw_wordpress'),
                __('Step-by-step legacy database & SEO rescue', 'mpw_wordpress'),
                __('Full Site Editing & theme.json v3 architecture', 'mpw_wordpress'),
                __('Zero Trust security, WCAG 2.2 AA & agentic discovery', 'mpw_wordpress'),
            ],
            'cta_label'   => __('Checkout', 'mpw_wordpress'),
            'cta_url'     => $is_local ? 'http://localhost:3840/checkout?product=book-modern-wordpress' : 'https://modern-techstack.pro/checkout?product=book-modern-wordpress',
            'cta_icon'    => 'bag',
            'accordion'   => __('What\'s included', 'mpw_wordpress'),
            'external'    => false,
            'featured'    => false,
        ],
        [
            'id'          => 'open-source',
            'badge'       => __('Open Source', 'mpw_wordpress'),
            'title'       => __('Do it yourself', 'mpw_wordpress'),
            'price'       => '',
            'period'      => __('Free forever', 'mpw_wordpress'),
            'description' => __('Code is free, portable, and available on GitHub for you to use yourself as you wish.', 'mpw_wordpress'),
            'features'    => [
                __('Full PSR-4 plugin suite & FSE block themes', 'mpw_wordpress'),
                __('Portable Docker Compose & CI/CD blueprints', 'mpw_wordpress'),
                __('Zero vendor lock-in or proprietary runtime', 'mpw_wordpress'),
                __('Production-tested reference implementations', 'mpw_wordpress'),
            ],
            'cta_label'   => __('Download', 'mpw_wordpress'),
            'cta_url'     => 'https://github.com/modern-techstack/mwp',
            'cta_icon'    => 'github',
            'accordion'   => __('What\'s included', 'mpw_wordpress'),
            'external'    => true,
            'featured'    => false,
        ],
    ];

    $check_svg  = '<svg class="mpw-pricing-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    $bag_svg    = '<svg class="mpw-pricing-cta-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>';
    $github_svg = '<svg class="mpw-pricing-cta-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>';

    ob_start();
    ?>
    <section class="mpw-pricing-section" aria-label="<?php esc_attr_e('Pricing tiers', 'mpw_wordpress'); ?>">
        <div class="mpw-pricing-grid">
            <?php foreach ($tiers as $tier) : ?>
                <?php
                $card_classes = 'mpw-pricing-card' . (!empty($tier['featured']) ? ' mpw-pricing-card--featured' : '');
                $btn_classes  = 'mpw-btn mpw-pricing-cta ' . (!empty($tier['featured']) ? 'mpw-btn--primary' : 'mpw-btn--outline-dark');
                ?>
                <div class="<?php echo esc_attr($card_classes); ?>">
                    <div class="mpw-pricing-card-top">
                        <div class="mpw-pricing-badge-row">
                            <span class="mpw-badge<?php echo !empty($tier['featured']) ? ' mpw-badge--accent' : ''; ?>">
                                <?php echo esc_html($tier['badge']); ?>
                            </span>
                        </div>

                        <h2 class="mpw-pricing-title"><?php echo esc_html($tier['title']); ?></h2>

                        <div class="mpw-pricing-price-block">
                            <?php if (!empty($tier['price'])) : ?>
                                <?php if (!empty($tier['was_price'])) : ?>
                                    <div class="mpw-pricing-price-row">
                                        <s class="mpw-pricing-was" aria-label="<?php echo esc_attr(sprintf(__('Original price %s', 'mpw_wordpress'), $tier['was_price'])); ?>">
                                            <?php echo esc_html($tier['was_price']); ?>
                                        </s>
                                        <span class="mpw-pricing-price"><?php echo esc_html($tier['price']); ?></span>
                                    </div>
                                <?php else : ?>
                                    <div class="mpw-pricing-price-row">
                                        <span class="mpw-pricing-price"><?php echo esc_html($tier['price']); ?></span>
                                    </div>
                                <?php endif; ?>
                            <?php endif; ?>
                            <p class="mpw-pricing-period"><?php echo esc_html($tier['period']); ?></p>
                        </div>

                        <?php if (!empty($tier['accordion'])) : ?>
                            <details class="mpw-pricing-accordion">
                                <summary class="mpw-pricing-accordion-summary">
                                    <span><?php echo esc_html($tier['accordion']); ?></span>
                                    <svg class="mpw-objection-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </summary>
                                <div class="mpw-pricing-accordion-body">
                                    <p class="mpw-pricing-desc"><?php echo wp_kses($tier['description'], ['a' => ['href' => []]]); ?></p>

                                    <ul class="mpw-pricing-features">
                                        <?php foreach ($tier['features'] as $feature) : ?>
                                            <li>
                                                <?php echo $check_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                                <span><?php echo esc_html($feature); ?></span>
                                            </li>
                                        <?php endforeach; ?>
                                    </ul>
                                </div>
                            </details>
                        <?php else : ?>
                            <p class="mpw-pricing-desc"><?php echo wp_kses($tier['description'], ['a' => ['href' => []]]); ?></p>

                            <ul class="mpw-pricing-features">
                                <?php foreach ($tier['features'] as $feature) : ?>
                                    <li>
                                        <?php echo $check_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                        <span><?php echo esc_html($feature); ?></span>
                                    </li>
                                <?php endforeach; ?>
                            </ul>
                        <?php endif; ?>
                    </div>

                    <?php if (!empty($tier['cta_label']) && !empty($tier['cta_url'])) : ?>
                        <div class="mpw-pricing-card-bottom">
                            <a
                                class="<?php echo esc_attr($btn_classes); ?>"
                                href="<?php echo esc_url($tier['cta_url']); ?>"
                                <?php echo !empty($tier['external']) ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                            >
                                <?php
                                if (!empty($tier['cta_icon'])) {
                                    if ('github' === $tier['cta_icon']) {
                                        echo $github_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    } elseif ('bag' === $tier['cta_icon']) {
                                        echo $bag_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    }
                                }
                                ?>
                                <span><?php echo esc_html($tier['cta_label']); ?></span>
                            </a>
                        </div>
                    <?php endif; ?>
                </div>
            <?php endforeach; ?>
        </div>

        <p class="mpw-pricing-intro">
            <?php esc_html_e('Take the open-source code and build it yourself, pick up the £25 engineering manual to master the architecture, or let our engineers deliver your modernisation end-to-end.', 'mpw_wordpress'); ?>
        </p>

        <p class="mpw-pricing-footnote">
            <?php
            printf(
                /* translators: %s: link to Modernise your WordPress site */
                esc_html__('Managed Modernisation is an initial estimate based on the four-stage %s pathway. Final scope and fixed pricing are confirmed after a free site assessment.', 'mpw_wordpress'),
                '<a href="' . esc_url($pathway_url) . '">' . esc_html__('Modernise your WordPress site', 'mpw_wordpress') . '</a>'
            );
            ?>
        </p>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Contact Form (left) + Get Started Objections (right).
 */
add_shortcode('mpw_wordpress_get_started_split', static function (): string {
    $objections = [
        [
            'q' => __('"It\'ll break our live site"', 'mpw_wordpress'),
            'a' => __('Nothing is touched on your live server until the new build passes automated checks and side-by-side testing in staging. Your existing site stays online with zero downtime during the work, and the cutover is clean and reversible.', 'mpw_wordpress'),
        ],
        [
            'q' => __('"We\'ll lose our Google rankings"', 'mpw_wordpress'),
            'a' => __('Every live URL, redirect rule, taxonomy, and metadata field is mapped and parity-checked before a single template changes. You keep your domain, your permalinks, and your rankings.', 'mpw_wordpress'),
        ],
        [
            'q' => __('"We\'ll have to relearn the CMS"', 'mpw_wordpress'),
            'a' => __('They keep the exact WordPress dashboard and editor they already know. The tidy-up happens underneath in the theme, plugins, and PHP runtime.', 'mpw_wordpress'),
        ],
        [
            'q' => __('"It\'ll drag on and blow the budget"', 'mpw_wordpress'),
            'a' => __('Managed Modernisation is a fixed-scope upgrade, built in an isolated Docker staging environment whilst your live site keeps running.', 'mpw_wordpress'),
        ],
        [
            'q' => __('"We\'ll be locked into another agency"', 'mpw_wordpress'),
            'a' => __('Everything ships in your own Git repository and portable Docker containers. Host it where you like, hand it to any PHP engineer, zero proprietary lock-in.', 'mpw_wordpress'),
        ],
    ];

    ob_start();
    ?>
    <div class="mpw-get-started-split">
        <div id="modernise-assessment" class="mpw-get-started-form-col">
            <?php echo mpw_wordpress_render_contact_form(false); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
        </div>
        <div class="mpw-objections" aria-label="<?php esc_attr_e('Common objections', 'mpw_wordpress'); ?>">
            <?php foreach ($objections as $item) : ?>
                <details class="mpw-objection-item">
                    <summary class="mpw-objection-summary">
                        <span><?php echo esc_html($item['q']); ?></span>
                        <svg class="mpw-objection-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </summary>
                    <div class="mpw-objection-body">
                        <p><?php echo esc_html($item['a']); ?></p>
                    </div>
                </details>
            <?php endforeach; ?>
        </div>
    </div>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Render the Managed Modernisation contact form (full or compact sidebar variant).
 */
function mpw_wordpress_render_contact_form(bool $compact = false): string
{
    $GLOBALS['mpw_wordpress_has_contact_form'] = true;

    $uid           = wp_unique_id('mpw-contact-');
    $section_class = 'mpw-contact-section' . ($compact ? ' mpw-contact-section--compact' : '');

    ob_start();
    ?>
    <section class="<?php echo esc_attr($section_class); ?>" aria-label="<?php echo esc_attr($compact ? __('Quick enquiry', 'mpw_wordpress') : __('Quick Assessment', 'mpw_wordpress')); ?>">
        <?php if ($compact) : ?>
            <button
                type="button"
                class="mpw-btn mpw-btn--outline-dark mpw-contact-toggle"
                aria-expanded="false"
                aria-controls="<?php echo esc_attr($uid . '-panel'); ?>"
            >
                <?php esc_html_e('Contact Us', 'mpw_wordpress'); ?>
            </button>
            <div id="<?php echo esc_attr($uid . '-panel'); ?>" class="mpw-contact-panel" hidden>
        <?php endif; ?>

        <div class="mpw-contact-status" role="status" aria-live="polite" hidden></div>

        <form
            class="mpw-contact-form"
            method="post"
            action="<?php echo esc_url(rest_url('mpw-wordpress/v1/contact')); ?>"
            data-endpoint="<?php echo esc_url(rest_url('mpw-wordpress/v1/contact')); ?>"
            data-nonce="<?php echo esc_attr(wp_create_nonce('mpw_wordpress_contact')); ?>"
            novalidate
        >
            <div class="mpw-contact-hp" aria-hidden="true">
                <label for="<?php echo esc_attr($uid . '-website'); ?>"><?php esc_html_e('Website', 'mpw_wordpress'); ?></label>
                <input type="text" id="<?php echo esc_attr($uid . '-website'); ?>" name="website" tabindex="-1" autocomplete="off" value="" />
            </div>

            <div class="mpw-contact-field mpw-contact-field--email">
                <label for="<?php echo esc_attr($uid . '-email'); ?>" class="mpw-contact-label">
                    <?php esc_html_e('Email', 'mpw_wordpress'); ?>
                    <span class="mpw-contact-required" aria-hidden="true">*</span>
                </label>
                <input
                    type="email"
                    id="<?php echo esc_attr($uid . '-email'); ?>"
                    name="email"
                    class="mpw-contact-input"
                    autocomplete="email"
                    required
                    aria-required="true"
                    placeholder="you@example.com"
                />
            </div>

            <?php if (!$compact) : ?>
                <div class="mpw-contact-field mpw-contact-field--site">
                    <label for="<?php echo esc_attr($uid . '-site'); ?>" class="mpw-contact-label">
                        <?php esc_html_e('WordPress URL', 'mpw_wordpress'); ?>
                    </label>
                    <input
                        type="text"
                        id="<?php echo esc_attr($uid . '-site'); ?>"
                        name="site_url"
                        class="mpw-contact-input"
                        placeholder="https://example.com"
                    />
                </div>
            <?php else : ?>
                <div class="mpw-contact-field mpw-contact-field--message">
                    <label for="<?php echo esc_attr($uid . '-message'); ?>" class="mpw-contact-label">
                        <?php esc_html_e('Message', 'mpw_wordpress'); ?>
                    </label>
                    <textarea
                        id="<?php echo esc_attr($uid . '-message'); ?>"
                        name="message"
                        class="mpw-contact-input mpw-contact-textarea"
                        rows="3"
                    ></textarea>
                </div>
            <?php endif; ?>

            <div class="mpw-contact-actions">
                <button type="submit" class="mpw-btn <?php echo $compact ? 'mpw-btn--outline-dark' : 'mpw-btn--primary'; ?> mpw-contact-submit">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    <span class="mpw-contact-submit-label"><?php esc_html_e('Send', 'mpw_wordpress'); ?></span>
                </button>
            </div>
        </form>
        <?php if ($compact) : ?>
            </div>
        <?php endif; ?>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Shortcode: Accessible Managed Migration contact form.
 */
add_shortcode('mpw_wordpress_contact_form', static function (): string {
    return mpw_wordpress_render_contact_form(false);
});

/**
 * Inline progressive-enhancement script for the Managed Migration contact form.
 */
add_action('wp_footer', static function (): void {
    if (empty($GLOBALS['mpw_wordpress_has_contact_form'])) {
        return;
    }
    ?>
    <script>
    (() => {
        document.querySelectorAll('.mpw-contact-toggle').forEach((toggle) => {
            const panelId = toggle.getAttribute('aria-controls');
            const panel = panelId ? document.getElementById(panelId) : null;
            if (!panel) return;
            toggle.addEventListener('click', () => {
                const isOpen = toggle.getAttribute('aria-expanded') === 'true';
                const nextOpen = !isOpen;
                toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
                panel.hidden = !nextOpen;
                if (nextOpen) {
                    const email = panel.querySelector('[name="email"]');
                    if (email) {
                        email.focus();
                    }
                }
            });
        });

        document.querySelectorAll('a[href="#pricing-contact"]').forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                const target = document.getElementById('pricing-contact');
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const email = target.querySelector('[name="email"]');
                if (email) {
                    email.focus({ preventScroll: true });
                }
            });
        });

        const forms = document.querySelectorAll('.mpw-contact-form');
        forms.forEach((form) => {
            const emailInput = form.querySelector('[name="email"]');
            const submitBtn = form.querySelector('.mpw-contact-submit');
            const section = form.closest('.mpw-contact-section');
            const statusBox = section ? section.querySelector('.mpw-contact-status') : null;
            if (!emailInput || !submitBtn || !statusBox) return;

            const showStatus = (text, type, scrollTarget = null) => {
                statusBox.textContent = '';
                if (type === 'info') {
                    const iconWrap = document.createElement('span');
                    iconWrap.className = 'mpw-contact-status-icon';
                    iconWrap.setAttribute('aria-hidden', 'true');
                    iconWrap.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
                    statusBox.appendChild(iconWrap);
                }
                const msg = document.createElement('span');
                msg.textContent = text;
                statusBox.appendChild(msg);
                statusBox.className = 'mpw-contact-status mpw-contact-status--' + type;
                statusBox.hidden = false;
                if (type === 'error' || type === 'info') {
                    const target = scrollTarget || statusBox;
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            };

            form.querySelectorAll('input, textarea').forEach((field) => {
                field.addEventListener('input', () => {
                    field.removeAttribute('aria-invalid');
                });
            });

            form.addEventListener('submit', async (event) => {
                event.preventDefault();
                form.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
                    el.removeAttribute('aria-invalid');
                });

                const emailVal = emailInput.value.trim();

                let firstInvalid = null;
                let errorMessage = '';

                if (!emailVal || !emailInput.checkValidity()) {
                    firstInvalid = emailInput;
                    errorMessage = 'Please enter an email address.';
                } else {
                    const fallbackInvalid = form.querySelector(':invalid');
                    if (fallbackInvalid) {
                        firstInvalid = fallbackInvalid;
                        errorMessage = fallbackInvalid.validationMessage || 'Please check the highlighted field.';
                    }
                }

                if (firstInvalid) {
                    firstInvalid.setAttribute('aria-invalid', 'true');
                    showStatus(errorMessage, 'info', firstInvalid);
                    firstInvalid.focus({ preventScroll: true });
                    return;
                }

                const submitLabel = submitBtn.querySelector('.mpw-contact-submit-label') || submitBtn;
                const defaultLabel = submitLabel.textContent;
                submitBtn.disabled = true;
                submitLabel.textContent = 'Sending...';
                statusBox.hidden = true;

                try {
                    const payload = {
                        nonce: form.dataset.nonce || '',
                        email: emailVal,
                        name: (form.querySelector('[name="name"]')?.value || '').trim(),
                        site_url: (form.querySelector('[name="site_url"]')?.value || '').trim(),
                        message: (form.querySelector('[name="message"]')?.value || '').trim(),
                        website: (form.querySelector('[name="website"]')?.value || '').trim(),
                    };

                    const res = await fetch(form.dataset.endpoint || form.action, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });
                    const data = await res.json();

                    if (!res.ok || !data.success) {
                        showStatus(data.message || 'Unable to send your enquiry. Please try again.', 'error');
                    } else {
                        showStatus(data.message || 'Thank you. Your enquiry has been sent.', 'success');
                        form.reset();
                    }
                } catch (err) {
                    showStatus('Network error. Please email support@modern-techstack.pro directly.', 'error');
                } finally {
                    submitBtn.disabled = false;
                    submitLabel.textContent = defaultLabel;
                }
            });
        });
    })();
    </script>
    <?php
});

/**
 * Append Modern WordPress key platform pages to /llms.txt and /llms-full.txt.
 */
add_filter('mwp_agentic_browsing_llms_content', static function (string $markdown): string {
    $pathway_page = mpw_wordpress_get_pathway_page();
    $pages        = [
        'free'                          => ['Modernise your WordPress site', 'Four-stage engineering playbook for upgrading legacy WordPress sites without losing SEO.'],
        'managed-modernisation-service' => ['Our managed service', 'End-to-end fixed-scope WordPress modernisation with zero downtime.'],
        'pricing'                       => ['Pricing', 'Plans and fixed-scope modernisation options.'],
        'buy-the-book'                  => ['Read', 'Agentic Engineering for WordPress.'],
        'government-standard-audit'     => ['Standards Audit', 'WCAG 2.2 AA, Zero Trust security, and public-sector compliance audit.'],
        'plain-english-glossary'        => ['Plain-English Glossary', 'Jargon-free explanations of modern WordPress and web engineering terms.'],
    ];

    $lines = ['', '## Key Platform Pages', ''];
    foreach ($pages as $slug => $meta) {
        $pg  = $slug === 'free' ? $pathway_page : mpw_wordpress_get_page_by_slug($slug);
        $url = $pg instanceof \WP_Post ? (string) get_permalink($pg->ID) : home_url('/' . $slug . '/');
        $lines[] = '- [' . $meta[0] . '](' . $url . '): ' . $meta[1];
    }

    return rtrim($markdown) . "\n" . implode("\n", $lines) . "\n";
});

/**
 * Fallback share dialog and trigger controller when MWP Share plugin is inactive.
 */
add_action('wp_footer', static function (): void {
    if (class_exists('\ModernWordPress\Share\Plugin') && \ModernWordPress\Share\Plugin::is_active()) {
        return;
    }

    $url   = is_singular() ? (string) get_permalink() : home_url('/');
    $title = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');
    $host  = (string) wp_parse_url($url, PHP_URL_HOST);
    ?>
    <style id="mpw-share-fallback-style">
    .mwp-action-dialog-overlay { position: fixed; inset: 0; z-index: 999999; display: flex; align-items: center; justify-content: center; }
    .mwp-action-dialog-backdrop { position: absolute; inset: 0; background-color: rgba(15, 23, 42, 0.45); }
    .mwp-action-dialog-frame { position: relative; display: flex; flex-direction: column; overflow: hidden; }
    .mwp-action-dialog-header { display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }
    .mwp-action-dialog-badge { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .mwp-action-dialog-close-btn { display: inline-flex; align-items: center; justify-content: center; margin-left: auto; min-width: 44px; min-height: 44px; padding: 0; background: transparent; border: 1px solid transparent; cursor: pointer; }
    .mwp-action-dialog-body { padding: 1rem 1.25rem 2rem; }
    .mwp-share-preview-card { display: flex; flex-direction: column; margin: 0 0 1rem; overflow: hidden; }
    .mwp-share-preview-media { width: 100%; aspect-ratio: 1200 / 630; display: flex; align-items: center; justify-content: center; overflow: hidden; background-color: #ffffff; border-bottom: 1px solid var(--wp--preset--color--light-grey-1, #d9d9d9); }
    .mwp-share-preview-image { display: block; width: 100%; height: 100%; object-fit: cover; }
    .mwp-share-preview-meta { padding: 0.75rem 1rem; display: flex; flex-direction: column; gap: 0.25rem; }
    .mwp-share-preview-domain { font-size: 0.6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--wp--preset--color--charcoal-4, #656a71); }
    .mwp-share-preview-title { margin: 0; }
    .mwp-share-preview-description { margin: 0; font-size: 0.875rem; line-height: 1.4; color: var(--wp--preset--color--charcoal-4, #656a71); }
    .mwp-share-copy-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
    .mwp-share-copy-input { flex: 1 1 auto; min-width: 0; min-height: 44px; padding: 0.5rem 0.75rem; font-size: 0.875rem; }
    .mwp-share-copy-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 84px; padding: 0.5rem 1rem; border: none; font-size: 0.875rem; cursor: pointer; }
    .mwp-share-copy-btn.copied { background-color: #16a34a !important; }
    .mwp-share-channels-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.5rem; }
    .mwp-share-channel-item { display: flex; }
    .mwp-share-channel-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.35rem; width: 100%; min-height: 62px; padding: 0.5rem 0.375rem; background: transparent; border: 1px solid var(--wp--preset--color--light-grey-1, #d9d9d9); text-decoration: none; font-size: 0.75rem; font-weight: 500; text-align: center; cursor: pointer; }
    .mwp-share-channel-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    @media (max-width: 520px) { .mwp-share-channels-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    </style>
    <div id="mwp-share-modal-root" class="mwp-action-dialog-overlay" aria-hidden="true" style="display:none;">
        <div class="mwp-action-dialog-backdrop" tabindex="-1"></div>
        <div class="mwp-action-dialog-frame" role="dialog" aria-modal="true" aria-labelledby="mwp-share-dialog-title" id="mwp-share-dialog">
            <div class="mwp-action-dialog-header">
                <div class="mwp-action-dialog-badge mwp-share-dialog-badge">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                </div>
                <h2 id="mwp-share-dialog-title" class="mwp-action-dialog-title screen-reader-text"><?php esc_html_e('Share', 'mpw_wordpress'); ?></h2>
                <button type="button" class="mwp-action-dialog-close-btn" aria-label="<?php esc_attr_e('Close share dialog', 'mpw_wordpress'); ?>">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <div class="mwp-action-dialog-body">
                <figure class="mwp-share-preview-card" id="mwp-share-preview-card">
                    <div class="mwp-share-preview-media" id="mwp-share-preview-media" style="display:none;">
                        <img class="mwp-share-preview-image" id="mwp-share-preview-image" src="" alt="" loading="lazy" />
                    </div>
                    <figcaption class="mwp-share-preview-meta">
                        <span class="mwp-share-preview-domain" id="mwp-share-preview-domain"><?php echo esc_html($host); ?></span>
                        <p class="mwp-share-preview-title" id="mwp-share-preview-title"><?php echo esc_html($title); ?></p>
                        <p class="mwp-share-preview-description" id="mwp-share-preview-description" style="display:none;"></p>
                    </figcaption>
                </figure>
                <div class="mwp-share-copy-row">
                    <label for="mwp-share-copy-input" class="screen-reader-text"><?php esc_html_e('Article link', 'mpw_wordpress'); ?></label>
                    <input type="text" id="mwp-share-copy-input" class="mwp-share-copy-input" readonly value="<?php echo esc_url($url); ?>" />
                    <button type="button" class="mwp-share-copy-btn" id="mwp-share-copy-btn" aria-label="<?php esc_attr_e('Copy link', 'mpw_wordpress'); ?>">
                        <span class="mwp-share-copy-btn-text"><?php esc_html_e('Copy', 'mpw_wordpress'); ?></span>
                    </button>
                </div>
                <div id="mwp-share-copy-announcement" class="screen-reader-text" aria-live="polite"></div>
                <div class="mwp-share-channels-grid" role="list">
                    <div class="mwp-share-channel-item" role="listitem">
                        <button type="button" class="mwp-share-channel-btn mwp-share-action-native" data-action="native" aria-label="<?php esc_attr_e('Device share: Open system share sheet', 'mpw_wordpress'); ?>">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                            <span class="mwp-share-channel-label"><?php esc_html_e('Device share', 'mpw_wordpress'); ?></span>
                        </button>
                    </div>
                    <div class="mwp-share-channel-item" role="listitem">
                        <a href="https://twitter.com/intent/tweet?url=<?php echo rawurlencode($url); ?>&amp;text=<?php echo rawurlencode($title); ?>" class="mwp-share-channel-btn mwp-share-link-x" target="_blank" rel="noopener noreferrer" aria-label="<?php esc_attr_e('Share on X (Twitter)', 'mpw_wordpress'); ?>">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                            <span class="mwp-share-channel-label"><?php esc_html_e('X (Twitter)', 'mpw_wordpress'); ?></span>
                        </a>
                    </div>
                    <div class="mwp-share-channel-item" role="listitem">
                        <a href="https://www.linkedin.com/sharing/share-offsite/?url=<?php echo rawurlencode($url); ?>" class="mwp-share-channel-btn mwp-share-link-linkedin" target="_blank" rel="noopener noreferrer" aria-label="<?php esc_attr_e('Share on LinkedIn', 'mpw_wordpress'); ?>">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            <span class="mwp-share-channel-label"><?php esc_html_e('LinkedIn', 'mpw_wordpress'); ?></span>
                        </a>
                    </div>
                    <div class="mwp-share-channel-item" role="listitem">
                        <a href="https://api.whatsapp.com/send?text=<?php echo rawurlencode($title . ' ' . $url); ?>" class="mwp-share-channel-btn mwp-share-link-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="<?php esc_attr_e('Share on WhatsApp', 'mpw_wordpress'); ?>">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                            <span class="mwp-share-channel-label"><?php esc_html_e('WhatsApp', 'mpw_wordpress'); ?></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script id="mpw-share-fallback-script">
    (function () {
        var modalRoot = document.getElementById('mwp-share-modal-root');
        var dialog = document.getElementById('mwp-share-dialog');
        if (!modalRoot || !dialog) return;

        var copyInput = document.getElementById('mwp-share-copy-input');
        var copyBtn = document.getElementById('mwp-share-copy-btn');
        var copyAnnouncement = document.getElementById('mwp-share-copy-announcement');
        var lastTrigger = null;

        function getMeta(selectors) {
            for (var i = 0; i < selectors.length; i++) {
                var el = document.querySelector(selectors[i]);
                if (el) {
                    var val = (el.getAttribute('content') || '').trim();
                    if (val) return val;
                }
            }
            return '';
        }

        function openShareModal(trigger) {
            lastTrigger = trigger;
            var url = trigger.getAttribute('data-url') || window.location.href;
            var title = trigger.getAttribute('data-title') || document.title;
            var desc = trigger.getAttribute('data-description') || getMeta(['meta[property="og:description"]', 'meta[name="description"]']);
            var img = trigger.getAttribute('data-image') || getMeta(['meta[property="og:image"]', 'meta[name="twitter:image"]']);

            if (copyInput) copyInput.value = url;

            var domainEl = document.getElementById('mwp-share-preview-domain');
            var titleEl = document.getElementById('mwp-share-preview-title');
            var descEl = document.getElementById('mwp-share-preview-description');
            var mediaEl = document.getElementById('mwp-share-preview-media');
            var imgEl = document.getElementById('mwp-share-preview-image');

            if (domainEl) {
                try {
                    domainEl.textContent = new URL(url, window.location.origin).hostname.replace(/^www\./i, '');
                } catch (e) {
                    domainEl.textContent = window.location.hostname.replace(/^www\./i, '');
                }
            }
            if (titleEl) titleEl.textContent = title;
            if (descEl) {
                descEl.textContent = desc;
                descEl.style.display = desc ? '' : 'none';
            }
            if (mediaEl && imgEl) {
                if (img) {
                    imgEl.src = img;
                    imgEl.alt = title;
                    mediaEl.style.display = '';
                } else {
                    mediaEl.style.display = 'none';
                }
            }

            var xLink = modalRoot.querySelector('.mwp-share-link-x');
            var liLink = modalRoot.querySelector('.mwp-share-link-linkedin');
            var waLink = modalRoot.querySelector('.mwp-share-link-whatsapp');
            if (xLink) xLink.href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
            if (liLink) liLink.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
            if (waLink) waLink.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(title + ' ' + url);

            modalRoot.style.display = 'flex';
            modalRoot.setAttribute('aria-hidden', 'false');
            trigger.setAttribute('aria-expanded', 'true');
            var closeBtn = modalRoot.querySelector('.mwp-action-dialog-close-btn');
            if (closeBtn) closeBtn.focus();
        }

        function closeShareModal() {
            modalRoot.style.display = 'none';
            modalRoot.setAttribute('aria-hidden', 'true');
            if (lastTrigger) {
                lastTrigger.setAttribute('aria-expanded', 'false');
                lastTrigger.focus();
                lastTrigger = null;
            }
        }

        function copyLink(text) {
            var onCopied = function () {
                if (copyBtn) {
                    copyBtn.classList.add('copied');
                    var span = copyBtn.querySelector('.mwp-share-copy-btn-text');
                    if (span) span.textContent = 'Copied';
                    setTimeout(function () {
                        copyBtn.classList.remove('copied');
                        if (span) span.textContent = 'Copy';
                    }, 2000);
                }
                if (copyAnnouncement) {
                    copyAnnouncement.textContent = 'Link copied to clipboard.';
                }
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(onCopied).catch(function () {});
            } else if (copyInput) {
                copyInput.select();
                try {
                    document.execCommand('copy');
                    onCopied();
                } catch (e) {}
            }
        }

        document.querySelectorAll('.mwp-share-trigger-btn, [data-mwp-share-trigger]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                openShareModal(btn);
            });
        });

        var closeBtn = modalRoot.querySelector('.mwp-action-dialog-close-btn');
        var backdrop = modalRoot.querySelector('.mwp-action-dialog-backdrop');
        if (closeBtn) closeBtn.addEventListener('click', closeShareModal);
        if (backdrop) backdrop.addEventListener('click', closeShareModal);

        document.addEventListener('keydown', function (e) {
            if (modalRoot.style.display !== 'none' && (e.key === 'Escape' || e.key === 'Esc')) {
                e.preventDefault();
                closeShareModal();
            }
        });

        if (copyBtn && copyInput) {
            copyBtn.addEventListener('click', function (e) {
                e.preventDefault();
                copyLink(copyInput.value);
            });
        }

        var nativeBtn = modalRoot.querySelector('.mwp-share-action-native');
        if (nativeBtn) {
            nativeBtn.addEventListener('click', function (e) {
                e.preventDefault();
                var url = copyInput ? copyInput.value : window.location.href;
                var titleEl = document.getElementById('mwp-share-preview-title');
                var title = titleEl ? titleEl.textContent : document.title;
                if (navigator.share) {
                    navigator.share({ title: title, url: url }).catch(function () {});
                } else {
                    copyLink(url);
                }
            });
        }
    })();
    </script>
    <?php
}, 20);

add_action('init', static function (): void {
    add_rewrite_rule('^account/?$', 'index.php?mpw_account=1', 'top');
});

add_filter('query_vars', static function (array $vars): array {
    $vars[] = 'mpw_account';
    return $vars;
});

add_filter('request', static function (array $query_vars): array {
    $request_path = isset($_SERVER['REQUEST_URI']) ? (string) wp_parse_url((string) $_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    if ('account' === trim($request_path, '/')) {
        return ['mpw_account' => '1'];
    }
    return $query_vars;
});

add_filter('document_title_parts', static function (array $parts): array {
    if ('1' === (string) get_query_var('mpw_account')) {
        $parts['title'] = 'Account';
    }
    return $parts;
});

add_filter('template_include', static function (string $template): string {
    if ('1' === (string) get_query_var('mpw_account')) {
        $account_template = get_theme_file_path('templates/account.php');
        if (is_readable($account_template)) {
            status_header(200);
            return $account_template;
        }
    }
    return $template;
}, 99);
