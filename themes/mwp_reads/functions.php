<?php
/**
 * Reads Theme Functions & Community Components
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MWP_READS_VERSION', '2.2.2');

require_once __DIR__ . '/inc/community-reviews.php';
require_once __DIR__ . '/inc/reading-challenge.php';
require_once __DIR__ . '/inc/reader-poll.php';
require_once __DIR__ . '/inc/epub-reader.php';
require_once __DIR__ . '/inc/book-pwa.php';
require_once __DIR__ . '/inc/sponsored-banner.php';
require_once __DIR__ . '/inc/reader-pulse.php';

/**
 * Resolve a theme asset URL with safe encoding for non-ASCII filenames.
 */
function mwp_reads_asset_url(string $filename): string {
    $segments = array_map('rawurlencode', explode('/', ltrim($filename, '/')));
    return get_theme_file_uri('assets/' . implode('/', $segments));
}

/**
 * Theme setup.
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

add_filter('mwp_flash_should_enqueue', '__return_false');

/**
 * Enqueue theme stylesheets and progressive-enhancement script.
 */
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mwp-reads-style',
        get_stylesheet_uri(),
        [],
        MWP_READS_VERSION
    );

    $css_path = get_theme_file_path('assets/css/reads.css');
    $js_path  = get_theme_file_path('assets/js/reads.js');

    wp_enqueue_style(
        'mwp-reads-layout',
        get_theme_file_uri('assets/css/reads.css'),
        ['mwp-reads-style'],
        file_exists($css_path) ? (string) filemtime($css_path) : MWP_READS_VERSION
    );

    wp_enqueue_script(
        'mwp-reads-app',
        get_theme_file_uri('assets/js/reads.js'),
        [],
        file_exists($js_path) ? (string) filemtime($js_path) : MWP_READS_VERSION,
        true
    );

    $flash_player_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . 'dist/flash-player.min.js'
        : WP_PLUGIN_DIR . '/mwp-flash/dist/flash-player.min.js';
    $flash_player_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . 'dist/flash-player.min.js'
        : content_url('plugins/mwp-flash/dist/flash-player.min.js');

    if (is_readable($flash_player_path)) {
        $flash_player_src = add_query_arg('ver', (string) filemtime($flash_player_path), $flash_player_url);
        $loader_script    = '(function(){'
            . 'var src=' . wp_json_encode($flash_player_src) . ';'
            . 'var loaded=false;'
            . 'function loadFlashPlayer(){if(loaded||!src)return;loaded=true;var s=document.createElement("script");s.src=src;s.async=true;document.head.appendChild(s);}'
            . 'function scheduleIdle(fn){if("requestIdleCallback"in window){window.requestIdleCallback(fn,{timeout:3500});}else{window.setTimeout(fn,1500);}}'
            . 'function hasVisiblePlayer(){var els=document.querySelectorAll("flash-player");for(var i=0;i<els.length;i++){var el=els[i];if(!el.closest("[hidden]")&&el.offsetParent!==null){return true;}}return false;}'
            . 'var section=document.getElementById("reads-hero-flash-section");'
            . 'var toggleBtn=document.getElementById("reads-header-flash-btn");'
            . 'var isOpen=section&&section.getAttribute("data-default-open")==="true";'
            . 'var closeTimer=null;'
            . 'function mountHeroPlayer(){if(!section||section.querySelector("flash-player"))return;var swfSrc=section.getAttribute("data-swf-src")||"";if(!swfSrc)return;var player=document.createElement("flash-player");player.setAttribute("src",swfSrc);player.setAttribute("scale-mode","exactFit");player.setAttribute("autoplay","true");player.setAttribute("loop","true");player.setAttribute("data-scroll-target-id","main-content");var authUser=section.getAttribute("data-auth-user");if(authUser!==null){player.setAttribute("data-auth-user",authUser);}player.style.display="block";player.style.width="100%";player.style.height="100%";section.appendChild(player);}'
            . 'function syncButton(open){if(!toggleBtn)return;var label=open?"Close Flash movie":"Open Flash movie";toggleBtn.setAttribute("aria-expanded",open?"true":"false");toggleBtn.setAttribute("aria-label",label);toggleBtn.setAttribute("title",label);}'
            . 'function syncBodyState(open){if(!document.body)return;document.body.classList.toggle("reads-flash-intro-active",Boolean(open));}'
            . 'function openHero(){if(!section)return;if(closeTimer){window.clearTimeout(closeTimer);closeTimer=null;}isOpen=true;section.hidden=false;section.classList.remove("reads-hero-flash-section--collapsing");loadFlashPlayer();mountHeroPlayer();syncButton(true);syncBodyState(true);window.scrollTo({top:0,behavior:"smooth"});}'
            . 'function closeHero(){if(!section||(!isOpen&&section.hidden))return;isOpen=false;section.classList.add("reads-hero-flash-section--collapsing");syncButton(false);syncBodyState(false);if(closeTimer)window.clearTimeout(closeTimer);closeTimer=window.setTimeout(function(){section.hidden=true;var existing=section.querySelector("flash-player");if(existing)existing.remove();},450);}'
            . 'if(section){syncBodyState(isOpen);section.addEventListener("flash:exit",closeHero);}'
            . 'if(toggleBtn){toggleBtn.addEventListener("click",function(){if(isOpen){closeHero();}else{openHero();}});}'
            . 'if(isOpen){loadFlashPlayer();}else if(document.readyState==="complete"){if(hasVisiblePlayer())scheduleIdle(loadFlashPlayer);}else{window.addEventListener("load",function(){if(hasVisiblePlayer())scheduleIdle(loadFlashPlayer);},{once:true});}'
            . '})();';

        wp_add_inline_script('mwp-reads-app', $loader_script);
    }
});

/**
 * Resolve the homepage Flash hero movie path and URL.
 *
 * @return array{path:string,url:string,readable:bool,src:string}
 */
function mwp_reads_hero_flash_movie(): array {
    $swf_rel  = 'dist/movies/home-flash.swf.js';
    $swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . $swf_rel
        : WP_PLUGIN_DIR . '/mwp-flash/' . $swf_rel;
    $swf_url  = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . $swf_rel
        : content_url('plugins/mwp-flash/' . $swf_rel);
    $readable = is_readable($swf_path);
    $src      = $readable ? add_query_arg('ver', (string) filemtime($swf_path), $swf_url) : '';

    return [
        'path'     => $swf_path,
        'url'      => $swf_url,
        'readable' => $readable,
        'src'      => $src,
    ];
}

/**
 * Render the header Flash toggle button on every page.
 */
add_shortcode('mwp_reads_hero_flash_btn', static function (): string {
    $movie = mwp_reads_hero_flash_movie();
    if (!$movie['readable']) {
        return '';
    }

    $hero_default_open = is_front_page() && (bool) apply_filters('mwp_reads_hero_flash_default_open', false);
    $hero_btn_label    = $hero_default_open
        ? __('Close Flash movie', 'mwp_reads')
        : __('Open Flash movie', 'mwp_reads');

    return sprintf(
        '<button type="button" id="reads-header-flash-btn" class="reads-header-flash-btn" aria-expanded="%s" aria-controls="reads-hero-flash-section" aria-label="%s" title="%s"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></button>',
        $hero_default_open ? 'true' : 'false',
        esc_attr($hero_btn_label),
        esc_attr($hero_btn_label)
    );
});

/**
 * Build the Flash Hero (<flash-player>) section markup once per request.
 */
function mwp_reads_hero_flash_html(): string {
    static $rendered = false;
    if ($rendered) {
        return '';
    }

    $movie = mwp_reads_hero_flash_movie();
    if (!$movie['readable']) {
        return '';
    }

    $rendered          = true;
    $hero_default_open = is_front_page() && (bool) apply_filters('mwp_reads_hero_flash_default_open', false);
    $player_html       = $hero_default_open
        ? sprintf(
            '<flash-player src="%s" scale-mode="exactFit" autoplay="true" loop="true" data-scroll-target-id="main-content" style="display:block;width:100%%;height:100%%;"></flash-player>',
            esc_url($movie['src'])
        )
        : '';

    return sprintf(
        '<section id="reads-hero-flash-section" class="reads-hero-flash-section" aria-label="%s" data-swf-src="%s" data-default-open="%s"%s>%s</section>',
        esc_attr__('Modern Publishing Flash Hero', 'mwp_reads'),
        esc_url($movie['src']),
        $hero_default_open ? 'true' : 'false',
        $hero_default_open ? '' : ' hidden',
        $player_html
    );
}

add_action('wp_body_open', static function (): void {
    echo mwp_reads_hero_flash_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
}, 5);

/**
 * Render the Flash Hero (<flash-player>) section via shortcode if not already output.
 */
add_shortcode('mwp_reads_hero_flash', static function (): string {
    return mwp_reads_hero_flash_html();
});

/**
 * Render the Publishing Flash Banner (<flash-player>) at the top of every page.
 */
add_shortcode('mwp_reads_flash_banner', static function ($atts = []): string {
    $parsed = shortcode_atts([
        'movie' => '',
    ], is_array($atts) ? $atts : [], 'mwp_reads_flash_banner');

    $movie = sanitize_key((string) $parsed['movie']);
    if ($movie === '') {
        $hide_banner = is_front_page()
            || ('1' === (string) get_query_var('mwp_become_author'))
            || ('1' === (string) get_query_var('mwp_submissions'))
            || ('1' === (string) get_query_var('mwp_account'))
            || is_page('upload')
            || is_page('membership');
        if ($hide_banner) {
            return '';
        }

        $is_author_page = ('1' === (string) get_query_var('mwp_authors_index'))
            || ('' !== (string) get_query_var('mwp_author_slug'));
        $movie = $is_author_page ? 'author-flash-banner' : 'publishing-flash-banner';
    }

    $swf_rel  = 'dist/movies/' . $movie . '.swf.js';
    $swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . $swf_rel
        : WP_PLUGIN_DIR . '/mwp-flash/' . $swf_rel;
    $swf_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . $swf_rel
        : content_url('plugins/mwp-flash/' . $swf_rel);

    if (!is_readable($swf_path)) {
        return '';
    }

    $swf_src = add_query_arg('ver', (string) filemtime($swf_path), $swf_url);
    $label   = $movie === 'author-flash-banner'
        ? __('Author Flash Banner', 'mwp_reads')
        : __('Publishing Flash Banner', 'mwp_reads');

    return sprintf(
        '<section class="reads-flash-banner" hidden aria-label="%s"><flash-player class="reads-flash-banner__player" src="%s" scale-mode="exactFit" autoplay="true" loop="true"></flash-player></section>',
        esc_attr($label),
        esc_url($swf_src)
    );
});

/**
 * Determine whether a book is marked LIVE.
 */
function mwp_reads_is_book_live(int $book_id): bool {
    if ($book_id <= 0) {
        return false;
    }
    return (bool) filter_var(get_post_meta($book_id, '_mwp_book_live', true), FILTER_VALIDATE_BOOLEAN);
}

/**
 * Return 404 when a visitor opens a book or chapter that is not marked live.
 */
add_action('template_redirect', static function (): void {
    $book_id = 0;
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $book_id = (int) get_post_meta(get_queried_object_id(), '_mwp_chapter_book_id', true);
    }

    if ($book_id <= 0 || mwp_reads_is_book_live($book_id) || current_user_can('edit_post', $book_id)) {
        return;
    }

    global $wp_query;
    if ($wp_query instanceof WP_Query) {
        $wp_query->set_404();
    }
    status_header(404);
    nocache_headers();
});

/**
 * Query published books from Modern Publishing.
 *
 * @return WP_Post[]
 */
function mwp_reads_get_books(int $limit = 12): array {
    $query = new WP_Query([
        'post_type'                 => 'book',
        'post_status'               => 'publish',
        'posts_per_page' => $limit,
        'orderby'        => [
            'menu_order' => 'ASC',
            'modified'   => 'DESC',
            'date'       => 'DESC',
        ],
        'meta_query'     => [
            [
                'key'     => '_mwp_book_live',
                'value'   => '1',
                'compare' => '=',
            ],
        ],
        'no_found_rows'  => true,
    ]);

    return $query->posts;
}

/**
 * Resolve the primary OG / cover image URL for the current request.
 */
function mwp_reads_get_og_image(): string {
    if (is_singular()) {
        $post_id = get_queried_object_id();
        $thumb   = get_the_post_thumbnail_url($post_id, 'full');
        if ($thumb) {
            return $thumb;
        }
    }

    return mwp_reads_asset_url('images/default-og.png');
}

/**
 * Emit Open Graph and Twitter Card meta tags when not handled by a plugin.
 */
add_action('wp_head', static function (): void {
    if (is_singular('book') && class_exists('ModernWordPress\\Publishing\\Plugin')) {
        return;
    }

    $og_image = mwp_reads_get_og_image();
    $og_title = is_singular() ? get_the_title() : get_bloginfo('name');
    $og_desc  = is_singular()
        ? wp_strip_all_tags(get_the_excerpt())
        : get_bloginfo('description');
    if (!$og_desc) {
        $og_desc = 'Modern Publishing reader community: book discussions, ratings, and notes.';
    }
    $og_url = is_singular() ? get_permalink() : home_url(add_query_arg([]));

    echo '<meta property="og:title" content="' . esc_attr($og_title) . '" />' . "\n";
    echo '<meta property="og:description" content="' . esc_attr(wp_trim_words($og_desc, 28)) . '" />' . "\n";
    echo '<meta property="og:type" content="' . (is_singular() ? 'article' : 'website') . '" />' . "\n";
    echo '<meta property="og:url" content="' . esc_url($og_url) . '" />' . "\n";
    echo '<meta property="og:image" content="' . esc_url($og_image) . '" />' . "\n";
    echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";
    echo '<meta name="twitter:image" content="' . esc_url($og_image) . '" />' . "\n";
}, 5);

/**
 * Evaluate shortcodes inside FSE shortcode blocks and template parts.
 */
add_filter('render_block_core/shortcode', static function (string $block_content): string {
    return do_shortcode(trim($block_content));
});

add_filter('render_block_core/template-part', static function (string $block_content): string {
    return do_shortcode($block_content);
});

/**
 * Helper to render accessible star ratings.
 */
function mwp_reads_stars_html(int $rating): string {
    return '';
}

function mwp_reads_clean_html(string $html): string {
    return trim((string) preg_replace('/\s*\R+\s*/u', ' ', $html));
}

/**
 * Header user pill shortcode.
 */
add_shortcode('mwp_reads_user_pill', static function (): string {
    $avatar = mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
    return sprintf(
        '<a class="reads-user-pill" href="%s"><img src="%s" alt="Reader profile avatar" width="28" height="28" /><span>My Shelf</span></a>',
        esc_url(home_url('/books/')),
        esc_url($avatar)
    );
});

/**
 * Recursively render a nested category list for the sidebar.
 *
 * @param array<int, array<int, object>> $by_parent Categories grouped by parent term ID.
 * @param int                            $parent_id Current parent term ID.
 * @param string                         $ul_class  CSS class for the list element.
 */
/**
 * Fetch categories that contain at least one live book or published post.
 *
 * @return array<int, object>
 */
function mwp_reads_get_live_categories(): array {
    global $wpdb;

    $categories = $wpdb->get_results(
        "SELECT t.term_id, t.name, t.slug, tt.parent, COUNT(DISTINCT p.ID) AS live_count
         FROM {$wpdb->terms} t
         INNER JOIN {$wpdb->term_taxonomy} tt ON tt.term_id = t.term_id AND tt.taxonomy = 'category'
         INNER JOIN {$wpdb->term_relationships} tr ON tr.term_taxonomy_id = tt.term_taxonomy_id
         INNER JOIN {$wpdb->posts} p ON p.ID = tr.object_id AND p.post_status = 'publish'
         LEFT JOIN {$wpdb->postmeta} pm ON pm.post_id = p.ID AND pm.meta_key = '_mwp_book_live'
         WHERE p.post_type = 'post'
            OR (p.post_type = 'book' AND pm.meta_value = '1')
         GROUP BY t.term_id, t.name, t.slug, tt.parent
         HAVING live_count > 0
         ORDER BY t.name ASC"
    );

    return is_array($categories) ? $categories : [];
}

function mwp_reads_render_category_tree(array $by_parent, int $parent_id = 0, string $ul_class = 'reads-shelf-list reads-shelf-list--nested', string $active_slug = ''): void {
    if (empty($by_parent[$parent_id])) {
        return;
    }
    ?>
    <ul class="<?php echo esc_attr($ul_class); ?>">
      <?php foreach ($by_parent[$parent_id] as $cat) : ?>
        <?php
        $term_id   = (int) $cat->term_id;
        $cat_slug  = (string) $cat->slug;
        $is_active = '' !== $active_slug && $active_slug === $cat_slug;
        $cat_url   = home_url('/?category=' . rawurlencode($cat_slug));
        ?>
        <li>
          <div class="reads-shelf-row">
            <a href="<?php echo esc_url($cat_url); ?>"<?php echo $is_active ? ' class="is-active" aria-current="true"' : ''; ?>><?php echo esc_html((string) $cat->name); ?></a>
            <span class="reads-shelf-count"><?php echo esc_html((string) $cat->live_count); ?></span>
          </div>
          <?php mwp_reads_render_category_tree($by_parent, $term_id, 'reads-shelf-sublist', $active_slug); ?>
        </li>
      <?php endforeach; ?>
    </ul>
    <?php
}

/**
 * Render the Categories sidebar panel.
 */
function mwp_reads_categories_panel_html(): string {
    $categories = mwp_reads_get_live_categories();

    if (empty($categories)) {
        return '';
    }

    $active_slug = isset($_GET['category']) ? sanitize_title(wp_unslash($_GET['category'])) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended

    $present_ids = [];
    foreach ($categories as $cat) {
        $present_ids[(int) $cat->term_id] = true;
    }

    $by_parent = [];
    foreach ($categories as $cat) {
        $parent_id = (int) $cat->parent;
        if ($parent_id > 0 && !isset($present_ids[$parent_id])) {
            $parent_id = 0;
        }
        $by_parent[$parent_id][] = $cat;
    }

    ob_start();
    ?>
    <section class="reads-panel" aria-label="Categories">
      <h2 class="reads-section-title">Categories</h2>
      <?php mwp_reads_render_category_tree($by_parent, 0, 'reads-shelf-list reads-shelf-list--nested', $active_slug); ?>
    </section>
    <?php
    return (string) ob_get_clean();
}

/**
 * Render the Authors sidebar panel, ordered by published book count.
 */
function mwp_reads_authors_panel_html(): string {
    $authors = array_values(array_filter(
        mwp_reads_all_authors(),
        static fn (array $author): bool => !empty($author['books'])
    ));

    if (empty($authors)) {
        return '';
    }

    usort($authors, static function (array $a, array $b): int {
        $cmp = count($b['books']) <=> count($a['books']);
        return 0 !== $cmp ? $cmp : strcasecmp($a['name'], $b['name']);
    });

    $authors       = array_slice($authors, 0, 5);
    $active_author = sanitize_title((string) get_query_var('mwp_author_slug'));

    ob_start();
    ?>
    <section class="reads-panel" aria-label="Authors">
      <h2 class="reads-section-title">Authors</h2>
      <ul class="reads-shelf-list reads-shelf-list--nested">
        <?php foreach ($authors as $author) : ?>
          <?php
          $is_active = '' !== $active_author && $active_author === $author['slug'];
          $url       = mwp_reads_author_url($author['name']);
          $count     = count($author['books']);
          ?>
          <li>
            <div class="reads-shelf-row">
              <a href="<?php echo esc_url($url); ?>"<?php echo $is_active ? ' class="is-active" aria-current="true"' : ''; ?>><?php echo esc_html($author['name']); ?></a>
              <span class="reads-shelf-count"><?php echo esc_html((string) $count); ?></span>
            </div>
          </li>
        <?php endforeach; ?>
      </ul>
    </section>
    <?php
    return (string) ob_get_clean();
}

/**
 * Left Sidebar: Reading Challenge, Sponsored Banner, Categories, Authors.
 */
add_shortcode('mwp_reads_sidebar_left', static function (): string {
    ob_start();
    ?>
    <aside class="reads-col-left" aria-label="Reading progress and bookshelves">
      <?php // echo mwp_reads_reading_challenge_html(); ?>

      <?php // echo mwp_reads_reader_pulse_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

      <?php echo mwp_reads_categories_panel_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

      <?php echo mwp_reads_authors_panel_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

    </aside>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Centre Column: Catalogue Grid with Pagination.
 */
add_shortcode('mwp_reads_feed', static function (): string {
    $current_page = isset($_GET['catalogue_page']) ? max(1, absint(wp_unslash($_GET['catalogue_page']))) : 1; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
    $selected_cat = isset($_GET['category']) ? sanitize_title(wp_unslash($_GET['category'])) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
    $categories   = mwp_reads_get_live_categories();

    $query_args = [
        'post_type'      => 'book',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'no_found_rows'  => true,
        'orderby'        => [
            'menu_order' => 'ASC',
            'modified'   => 'DESC',
            'date'       => 'DESC',
        ],
        'meta_query'     => [
            [
                'key'     => '_mwp_book_live',
                'value'   => '1',
                'compare' => '=',
            ],
        ],
    ];
    if ('' !== $selected_cat) {
        $query_args['category_name'] = $selected_cat;
    }

    $catalogue_query = new WP_Query($query_args);
    $books           = $catalogue_query->posts;

    ob_start();
    ?>
    <div class="reads-col-centre">
      <section class="reads-panel" aria-label="Library">
        <div class="reads-panel-header">
          <h2 class="reads-section-title">Library</h2>
          <?php if (!empty($categories)) : ?>
            <form class="reads-library-filter" method="get" action="<?php echo esc_url(home_url('/')); ?>">
              <label class="screen-reader-text" for="reads-library-category">Filter library by category</label>
              <select id="reads-library-category" name="category" class="reads-library-select" onchange="if(this.value){this.form.submit();}else{window.location.href=this.form.action;}">
                <option value="">All Categories</option>
                <?php foreach ($categories as $cat) : ?>
                  <option value="<?php echo esc_attr((string) $cat->slug); ?>" <?php selected($selected_cat, (string) $cat->slug); ?>>
                    <?php echo esc_html((string) $cat->name . ' (' . (int) $cat->live_count . ')'); ?>
                  </option>
                <?php endforeach; ?>
              </select>
              <noscript><button type="submit" class="reads-btn">Filter</button></noscript>
            </form>
          <?php endif; ?>
        </div>
        <?php if (empty($books)) : ?>
          <p style="margin:0;color:#59524C;">No books found in this category.</p>
        <?php else : ?>
        <div class="reads-shelf-strip" data-responsive-library="1" data-current-page="<?php echo esc_attr((string) $current_page); ?>">
          <?php foreach ($books as $book) :
              $cover       = get_the_post_thumbnail_url($book->ID, 'medium') ?: mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
              $author      = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
              $price       = mwp_reads_book_price($book->ID);
              $currency    = mwp_reads_book_currency($book->ID);
              $price_label = mwp_reads_format_price($price, $currency);
              ?>
            <article class="reads-shelf-item" data-book-id="<?php echo esc_attr((string) $book->ID); ?>">
              <a class="reads-shelf-item__cover-wrap" href="<?php echo esc_url(get_permalink($book->ID)); ?>">
                <img class="reads-shelf-item__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" decoding="async" />
                <?php if ($price > 0) : ?>
                  <span class="reads-shelf-item__price"><?php echo esc_html($price_label); ?></span>
                <?php endif; ?>
                <?php echo mwp_reads_customise_pill_html($book->ID); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
              </a>
              <a class="reads-shelf-item__title" href="<?php echo esc_url(get_permalink($book->ID)); ?>"><?php echo esc_html($book->post_title); ?></a>
              <div class="reads-shelf-item__meta"><span class="reads-shelf-item__author"><a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></span></div>
            </article>
          <?php endforeach; ?>
        </div>
        <nav class="reads-pagination" aria-label="Library pagination" hidden>
          <div class="reads-pagination__pages"></div>
          <div class="reads-pagination__size">
            <label class="reads-pagination__size-label" for="reads-library-per-page">Per page</label>
            <select id="reads-library-per-page" class="reads-library-select"></select>
          </div>
        </nav>
        <?php endif; ?>
      </section>
    </div>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Right Sidebar.
 */
add_shortcode('mwp_reads_sidebar_ads', static function ($atts = []): string {
    $parsed = shortcode_atts([
        'movie'       => 'publishing-skyscraper',
        'label'       => '',
        'always_show' => '0',
    ], is_array($atts) ? $atts : [], 'mwp_reads_sidebar_ads');

    $movie = sanitize_key((string) $parsed['movie']);
    if ($movie === '') {
        $movie = 'publishing-skyscraper';
    }

    $label = (string) $parsed['label'];
    if ($label === '') {
        if ($movie === 'membership-skyscraper') {
            $label = __('Membership Skyscraper', 'mwp_reads');
        } elseif ($movie === 'reads-skyscraper') {
            $label = __('Reads Skyscraper', 'mwp_reads');
        } elseif ($movie === 'techstack-skyscraper') {
            $label = __('Techstack Skyscraper', 'mwp_reads');
        } else {
            $label = __('Publishing Skyscraper', 'mwp_reads');
        }
    }

    $swf_rel  = 'dist/movies/' . $movie . '.swf.js';
    $swf_path = defined('MODERN_FLASH_DIR')
        ? MODERN_FLASH_DIR . $swf_rel
        : WP_PLUGIN_DIR . '/mwp-flash/' . $swf_rel;
    $swf_url = defined('MODERN_FLASH_URL')
        ? MODERN_FLASH_URL . $swf_rel
        : content_url('plugins/mwp-flash/' . $swf_rel);

    if (!is_readable($swf_path)) {
        return '';
    }

    $swf_src     = add_query_arg('ver', (string) filemtime($swf_path), $swf_url);
    $always_show = in_array(strtolower((string) $parsed['always_show']), ['1', 'true', 'yes'], true);
    $aside_attrs = $always_show ? ' data-reads-always-show="1"' : ' hidden';

    return sprintf(
        '<aside class="reads-col-right"%s aria-label="%s"><flash-player class="reads-flash-skyscraper__player" src="%s" scale-mode="exactFit" autoplay="true" loop="true"></flash-player></aside>',
        $aside_attrs,
        esc_attr($label),
        esc_url($swf_src)
    );
});

/**
 * Render an inline Sign in / Account panel for right-column sidebars.
 */
add_shortcode('mwp_reads_inline_signin_panel', static function (): string {
    ob_start();
    ?>
    <aside class="reads-col-right" aria-label="<?php esc_attr_e('Account Sign In', 'mwp_reads'); ?>">
      <section class="reads-panel" style="padding:1.25rem;max-width:360px;width:100%;" data-mwp-inline-signin-panel hidden>
        <div data-mts-inline-signed-out hidden>
          <h2 class="reads-section-title" style="margin:0 0 0.5rem;" data-mts-dialog-title>Sign in</h2>
          <p class="reads-signin-dialog__copy" style="margin:0 0 0.85rem;font-size:0.875rem;" data-mts-dialog-copy>Sign in with your Modern account to submit a manuscript or manage your books.</p>
          <form class="reads-signin-form" data-mts-email-form>
            <label class="reads-signin-form__label" for="mts-side-email">Email</label>
            <input id="mts-side-email" class="reads-signin-form__input" type="email" name="email" required autocomplete="email" />
            <label class="reads-signin-form__label" for="mts-side-password">Password</label>
            <div class="reads-password-wrap">
              <input id="mts-side-password" class="reads-signin-form__input" type="password" name="password" required minlength="6" autocomplete="current-password" />
              <button type="button" class="reads-password-toggle" data-mts-password-toggle aria-label="Show password" aria-pressed="false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <p class="reads-signin-form__error" data-mts-signin-error hidden></p>
            <button type="submit" class="reads-btn reads-btn--primary" style="width:100%;justify-content:center;" data-mts-email-submit>Sign in</button>
          </form>
          <div class="reads-signin-dialog__divider"><span>or</span></div>
          <div style="display:flex;flex-direction:column;gap:0.55rem;">
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-google-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Continue with Google</span>
            </button>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-github-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>
              <span>Continue with GitHub</span>
            </button>
          </div>
          <p class="reads-signin-dialog__foot">
            <span data-mts-mode-prompt>New to Modern Publishing?</span>
            <button type="button" class="reads-signin-mode-btn" data-mts-mode-toggle>Create an account</button>
          </p>
        </div>

        <div data-mts-inline-signed-in hidden>
          <h2 class="reads-section-title" style="margin:0 0 0.5rem;">Author Account</h2>
          <p class="reads-signin-dialog__copy" style="margin:0 0 0.9rem;">Signed in as <strong data-mts-inline-email></strong></p>
          <div style="display:flex;flex-direction:column;gap:0.55rem;">
            <a class="reads-btn reads-btn--ghost" style="width:100%;justify-content:flex-start;" href="<?php echo esc_url(home_url('/account/')); ?>">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>Account</span>
            </a>
            <a class="reads-btn reads-btn--ghost" style="width:100%;justify-content:flex-start;" href="<?php echo esc_url(home_url('/upload/')); ?>">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>Upload</span>
            </a>
            <a class="reads-btn reads-btn--ghost" style="width:100%;justify-content:flex-start;" href="<?php echo esc_url(home_url('/submissions/')); ?>">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              <span>Submissions</span>
            </a>
            <button type="button" class="reads-btn reads-btn--ghost" style="width:100%;justify-content:flex-start;" data-mts-inline-signout>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </section>
    </aside>
    <?php
    return (string) ob_get_clean();
});

/**
 * Resolve a book's Table of Contents entries with links to corresponding chapter pages.
 *
 * @return array<int, array{title: string, url: string}>
 */
function mwp_reads_resolve_book_toc(int $book_id): array {
    if ($book_id <= 0) {
        return [];
    }

    $chapters_raw  = json_decode((string) get_post_meta($book_id, '_mwp_book_chapters', true), true);
    $chapter_posts = get_posts([
        'post_type'      => 'chapter',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'meta_key'       => '_mwp_chapter_book_id',
        'meta_value'     => (string) $book_id,
        'orderby'        => [
            'menu_order' => 'ASC',
            'ID'         => 'ASC',
        ],
        'no_found_rows'  => true,
    ]);

    $by_file     = [];
    $by_basename = [];
    $by_title    = [];

    if (is_array($chapter_posts)) {
        foreach ($chapter_posts as $chapter_post) {
            $url = (string) get_permalink($chapter_post->ID);
            if ('' === $url) {
                continue;
            }

            $source_file = trim((string) get_post_meta($chapter_post->ID, '_mwp_chapter_source_file', true));
            if ('' !== $source_file) {
                $by_file[$source_file]               = $url;
                $by_basename[basename($source_file)] = $url;
            }

            $post_title = strtolower(trim((string) get_the_title($chapter_post->ID)));
            if ('' !== $post_title) {
                $by_title[$post_title] = $url;
            }
        }
    }

    $toc = [];

    if (is_array($chapters_raw) && !empty($chapters_raw)) {
        foreach ($chapters_raw as $chapter) {
            $chapter_file  = is_array($chapter) ? trim((string) ($chapter['file'] ?? '')) : '';
            $chapter_title = is_array($chapter)
                ? (string) ($chapter['title'] ?? 'Untitled Chapter')
                : (string) $chapter;

            $url = '';
            if ('' !== $chapter_file && isset($by_file[$chapter_file])) {
                $url = $by_file[$chapter_file];
            } elseif ('' !== $chapter_file && isset($by_basename[basename($chapter_file)])) {
                $url = $by_basename[basename($chapter_file)];
            } else {
                $title_key = strtolower(trim($chapter_title));
                if ('' !== $title_key && isset($by_title[$title_key])) {
                    $url = $by_title[$title_key];
                }
            }

            $toc[] = [
                'title' => $chapter_title,
                'url'   => $url,
            ];
        }
    } elseif (is_array($chapter_posts) && !empty($chapter_posts)) {
        foreach ($chapter_posts as $chapter_post) {
            $toc[] = [
                'title' => (string) get_the_title($chapter_post->ID),
                'url'   => (string) get_permalink($chapter_post->ID),
            ];
        }
    }

    return $toc;
}

/**
 * Chapter Header: Book Title + Author link back to the parent book page.
 */
add_shortcode('mwp_reads_chapter_book_header', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    if ($book_id <= 0) {
        return '';
    }

    $book_title = get_the_title($book_id);
    $book_url   = get_permalink($book_id);
    if ('' === $book_title || !$book_url) {
        return '';
    }

    $author = (string) get_post_meta($book_id, '_mwp_book_author', true) ?: 'Modern Publishing';

    ob_start();
    ?>
    <div class="reads-chapter-book-meta">
      <a class="reads-chapter-book-link" href="<?php echo esc_url($book_url); ?>">
        <span class="reads-chapter-book-link__title"><?php echo esc_html($book_title); ?></span>
        <span class="reads-chapter-book-link__author">by <?php echo esc_html($author); ?></span>
      </a>
    </div>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Build data attributes for triggering the MWP Reader dialog for a book.
 */
function mwp_reads_book_reader_attrs_html(int $book_id): string {
    $slug     = (string) get_post_field('post_name', $book_id);
    $title    = (string) get_the_title($book_id);
    $author   = (string) get_post_meta($book_id, '_mwp_book_author', true) ?: 'Modern Publishing';
    $can_read = mwp_reads_can_open_reader($book_id);
    $pdf_id   = $can_read ? (int) get_post_meta($book_id, '_mwp_book_interior_pdf_id', true) : 0;
    $pdf_url  = $pdf_id > 0 ? (string) wp_get_attachment_url($pdf_id) : '';
    $epub_id  = $can_read ? (int) get_post_meta($book_id, '_mwp_book_epub_id', true) : 0;
    $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';

    return sprintf(
        'data-book-id="%1$s" data-book-slug="%2$s" data-book-title="%3$s" data-book-author="%4$s" data-pdf-url="%5$s" data-epub-url="%6$s"',
        esc_attr((string) $book_id),
        esc_attr($slug),
        esc_attr($title),
        esc_attr($author),
        esc_url($pdf_url),
        esc_url($epub_url)
    );
}

/**
 * Render the "Share" button that launches the MWP Reader modal for a book.
 */
function mwp_reads_read_button_html(int $book_id): string {
    if ($book_id <= 0) {
        return '';
    }

    ob_start();
    ?>
    <button type="button" class="reads-btn reads-sidebar-inline-btn mwp-book-reader-trigger" <?php echo mwp_reads_book_reader_attrs_html($book_id); ?>>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
      </svg>
      Share
    </button>
    <?php
    return (string) ob_get_clean();
}

/**
 * Render the GitHub ("Code") button used on book and chapter sidebars.
 */
function mwp_reads_repo_button_html(string $repo): string
{
    if (!$repo) {
        return '';
    }

    ob_start();
    ?>
    <a class="reads-btn reads-btn--secondary" href="<?php echo esc_url($repo); ?>" target="_blank" rel="noopener noreferrer">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
      Code
    </a>
    <?php
    return (string) ob_get_clean();
}

/**
 * Return the per-book character customiser configuration if enabled.
 *
 * @return array{title: string, description: string, fields: array<int, array{key: string, label: string, defaultName: string, target: string, placeholder: string}>}|null
 */
function mwp_reads_get_book_customiser(int $book_id): ?array
{
    if ($book_id <= 0) {
        return null;
    }

    $raw = (string) get_post_meta($book_id, '_mwp_book_customiser', true);
    if ('' === trim($raw)) {
        return null;
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || empty($decoded['enabled']) || empty($decoded['fields']) || !is_array($decoded['fields'])) {
        return null;
    }

    $fields = [];
    foreach ($decoded['fields'] as $field) {
        if (!is_array($field)) {
            continue;
        }
        $key         = sanitize_key((string) ($field['key'] ?? ''));
        $label       = trim((string) ($field['label'] ?? 'Character name'));
        $target      = trim((string) ($field['target'] ?? $field['defaultName'] ?? ''));
        $defaultName = trim((string) ($field['defaultName'] ?? $target));
        $placeholder = trim((string) ($field['placeholder'] ?? ''));
        if ('' === $key || '' === $target) {
            continue;
        }
        $fields[] = [
            'key'         => $key,
            'label'       => $label,
            'defaultName' => $defaultName,
            'target'      => $target,
            'placeholder' => $placeholder,
        ];
    }

    if (empty($fields)) {
        return null;
    }

    return [
        'title'       => trim((string) ($decoded['title'] ?? 'Personalise this story')),
        'description' => trim((string) ($decoded['description'] ?? 'Change character names before you read.')),
        'fields'      => $fields,
    ];
}

/**
 * Return the gold CUSTOMISE pill HTML for customisable book thumbnails.
 */
function mwp_reads_customise_pill_html(int $book_id): string
{
    if ($book_id <= 0 || null === mwp_reads_get_book_customiser($book_id)) {
        return '';
    }

    return '<span class="reads-customise-pill">CUSTOMISE</span>';
}

add_shortcode('mwp_reads_customise_pill', static function (): string {
    $book_id = 0;
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $book_id = (int) get_post_meta(get_queried_object_id(), '_mwp_chapter_book_id', true);
    }

    return mwp_reads_customise_pill_html($book_id);
});

/**
 * Render the inline per-book customiser card on the book detail page.
 */
function mwp_reads_book_customiser_html(int $book_id): string
{
    $customiser = mwp_reads_get_book_customiser($book_id);
    if (null === $customiser) {
        return '';
    }

    $config_json = (string) wp_json_encode($customiser);

    ob_start();
    ?>
    <section class="reads-panel reads-panel--cream reads-customiser" data-reads-customiser data-book-id="<?php echo (int) $book_id; ?>" data-customiser-config="<?php echo esc_attr($config_json); ?>">
      <div class="reads-customiser__head">
        <div>
          <h2 class="reads-section-title" style="margin:0 0 0.25rem;"><?php echo esc_html($customiser['title']); ?></h2>
          <?php if ('' !== $customiser['description']) : ?>
            <p class="reads-customiser__desc"><?php echo esc_html($customiser['description']); ?></p>
          <?php endif; ?>
        </div>
        <button type="button" class="reads-btn reads-btn--secondary reads-customiser__reset" data-customiser-reset>Reset</button>
      </div>
      <div class="reads-customiser__fields">
        <?php foreach ($customiser['fields'] as $field) :
            $input_id = 'reads-customiser-' . $book_id . '-' . $field['key'];
        ?>
          <label class="reads-customiser__field" for="<?php echo esc_attr($input_id); ?>">
            <span class="reads-customiser__label"><?php echo esc_html($field['label']); ?> <small>(replaces <?php echo esc_html($field['target']); ?>)</small></span>
            <input
              id="<?php echo esc_attr($input_id); ?>"
              type="text"
              class="reads-customiser__input"
              data-customiser-key="<?php echo esc_attr($field['key']); ?>"
              value=""
              placeholder="<?php echo esc_attr('' !== $field['placeholder'] ? $field['placeholder'] : $field['defaultName']); ?>"
              maxlength="60"
              autocomplete="off"
            />
          </label>
        <?php endforeach; ?>
      </div>
      <?php if (mwp_reads_can_open_reader($book_id)) : ?>
        <div class="reads-kindle-customiser-actions reads-customiser__actions">
          <button type="button" class="reads-kindle-customiser-ok-btn" data-customiser-ok data-reads-open-reader>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>OK</span>
          </button>
        </div>
      <?php endif; ?>
    </section>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
}

/**
 * Render inline PDF and EPUB download buttons for a book.
 */
function mwp_reads_download_buttons_html(int $book_id, bool $force_allow = false): string
{
    if ($book_id <= 0 || (!$force_allow && !mwp_reads_can_open_reader($book_id))) {
        return '';
    }

    $pdf_id   = (int) get_post_meta($book_id, '_mwp_book_interior_pdf_id', true);
    $pdf_url  = $pdf_id > 0 ? (string) wp_get_attachment_url($pdf_id) : '';
    $epub_id  = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
    $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';

    if ($pdf_url === '' && $epub_url === '') {
        return '';
    }

    $icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' .
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' .
        '<polyline points="7 10 12 15 17 10"></polyline>' .
        '<line x1="12" y1="15" x2="12" y2="3"></line>' .
        '</svg>';

    $title    = trim((string) get_the_title($book_id));
    $safe_name = $title !== '' ? $title : 'book';

    $items = '';
    if ($epub_url !== '') {
        $items .= sprintf(
            '<a class="reads-download-menu__item" role="menuitem" href="%s" download="%s">EPUB</a>',
            esc_url($epub_url),
            esc_attr($safe_name . '.epub')
        );
    }
    if ($pdf_url !== '') {
        $items .= sprintf(
            '<a class="reads-download-menu__item" role="menuitem" href="%s" download="%s">PDF</a>',
            esc_url($pdf_url),
            esc_attr($safe_name . '.pdf')
        );
    }

    return sprintf(
        '<div class="reads-download-dropdown" data-reads-download>'
        . '<button type="button" class="reads-btn reads-btn--secondary reads-sidebar-inline-btn reads-download-toggle" data-reads-download-toggle aria-haspopup="menu" aria-expanded="false">%s Download</button>'
        . '<div class="reads-download-menu" role="menu" hidden>%s</div>'
        . '</div>',
        $icon,
        $items
    );
}

/**
 * Render unlocked Read + Download + Buy on Amazon buttons for a book.
 */
function mwp_reads_book_unlocked_actions_html(int $book_id, bool $force_allow = false): string {
    if ($book_id <= 0) {
        return '';
    }

    $epub_id       = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
    $epub_url      = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';
    $amazon        = (string) get_post_meta($book_id, '_mwp_book_amazon_url', true);
    $repo          = (string) get_post_meta($book_id, '_mwp_book_repo', true);
    $is_preview    = mwp_reads_is_book_preview($book_id);
    $can_read      = $force_allow || mwp_reads_can_open_reader($book_id);
    $has_chapters  = !empty(mwp_reads_resolve_book_toc($book_id));
    $download_html = mwp_reads_download_buttons_html($book_id, $force_allow);
    $repo_html     = $can_read ? mwp_reads_repo_button_html($repo) : '';
    if ((!$can_read || ('' === $epub_url && !$has_chapters)) && '' === $download_html && '' === $repo_html && '' === $amazon) {
        return '';
    }

    $read_icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>'
        . '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>'
        . '</svg>';

    $amazon_icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . '<path d="M4 15c4.5 3.5 11.5 3.5 16 0"></path>'
        . '<polyline points="17 13 20.5 15 18.5 18.5"></polyline>'
        . '<path d="M15.5 11.5V8.8c0-2-1.3-3.3-3.5-3.3-1.6 0-2.8.6-3.4 1.7"></path>'
        . '<path d="M15.5 10.2c-1.1-.6-2.4-.8-3.8-.5-1.5.3-2.5 1.2-2.5 2.4 0 1.3 1.1 2.2 2.6 2.2 1.6 0 2.9-.8 3.7-2"></path>'
        . '</svg>';

    $read_label = 'Read';

    ob_start();
    if ($can_read && ('' !== $epub_url || $has_chapters)) : ?>
      <button type="button" class="reads-btn" data-reads-open-reader><?php echo $read_icon; ?> <?php echo esc_html($read_label); ?></button>
      <button type="button" class="reads-btn reads-btn--secondary" data-reads-stop-reading data-book-id="<?php echo (int) $book_id; ?>" data-home-url="<?php echo esc_url(home_url('/')); ?>" hidden>Stop reading</button>
    <?php endif;
    echo $download_html;
    echo $repo_html;
    if ('' !== $amazon) : ?>
      <a class="reads-btn reads-btn--secondary" style="margin-left:0.35rem;" href="<?php echo esc_url($amazon); ?>" target="_blank" rel="noopener noreferrer"><?php echo $amazon_icon; ?> Buy</a>
    <?php endif;
    return mwp_reads_clean_html((string) ob_get_clean());
}

/**
 * Render the Read + Download + Buy on Amazon action row for a book.
 */
function mwp_reads_book_action_row_html(int $book_id): string {
    if ($book_id <= 0) {
        return '';
    }

    $price           = mwp_reads_book_price($book_id);
    $can_open_reader = mwp_reads_can_open_reader($book_id);

    if ($price > 0 && !$can_open_reader) {
        $book_slug          = (string) get_post_field('post_name', $book_id);
        $product_slug       = '' !== $book_slug ? 'book-' . $book_slug : 'pro';
        $unlock_url         = rest_url('mwp-reads/v1/book/' . $book_id . '/actions');
        $currency           = mwp_reads_book_currency($book_id);
        $buy_label          = sprintf('Buy for %s', mwp_reads_format_price($price, $currency));
        $exclude_membership = mwp_reads_book_excludes_membership($book_id);
        $requires_coder     = mwp_reads_book_requires_coder($book_id);

        $read_icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
            . '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>'
            . '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>'
            . '</svg>';

        ob_start();
        ?>
        <div class="reads-book-actions" data-mts-gate="<?php echo esc_attr($product_slug); ?>" data-mts-unlock-url="<?php echo esc_url($unlock_url); ?>"<?php echo $exclude_membership ? ' data-mts-exclude-membership="1"' : ''; ?><?php echo $requires_coder ? ' data-mts-requires-coder="1"' : ''; ?> style="margin-bottom:1rem;">
          <div data-mts-lock style="display:flex;flex-wrap:wrap;align-items:center;gap:0.35rem;">
            <button type="button" class="reads-btn" data-reads-open-reader><?php echo $read_icon; ?> Read</button>
            <button type="button" class="reads-btn reads-btn--secondary" data-mts-buy="<?php echo esc_attr($product_slug); ?>" data-mts-book="<?php echo esc_attr($product_slug); ?>"<?php echo $exclude_membership ? ' data-mts-exclude-membership="1"' : ''; ?><?php echo $requires_coder ? ' data-mts-requires-coder="1"' : ''; ?> data-mts-owned-label="Unlocked"><?php echo esc_html($buy_label); ?></button>
          </div>
          <div data-mts-unlocked hidden style="display:flex;flex-wrap:wrap;align-items:center;gap:0.35rem;"></div>
        </div>
        <?php
        return mwp_reads_clean_html((string) ob_get_clean());
    }

    $inner_html = mwp_reads_book_unlocked_actions_html($book_id);
    if ('' === $inner_html) {
        return '';
    }

    return '<div class="reads-book-actions" style="display:flex;flex-wrap:wrap;align-items:center;gap:0.35rem;margin-bottom:1rem;">' . $inner_html . '</div>';
}

/**
 * Record an author onboarding / "Become an Author" intent event.
 *
 * @param array<string, mixed> $meta
 */
function mwp_reads_record_author_intent_event(string $event, array $meta = []): void {
    $allowed_events = ['become_author_click', 'become_author_view', 'become_author_step'];
    $event_key      = sanitize_key($event);
    if (!in_array($event_key, $allowed_events, true)) {
        return;
    }

    $remote_addr = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
    $entry       = [
        'event'     => $event_key,
        'source'    => sanitize_key((string) ($meta['source'] ?? 'direct')),
        'step'      => sanitize_key((string) ($meta['step'] ?? '')),
        'referrer'  => esc_url_raw((string) ($_SERVER['HTTP_REFERER'] ?? '')),
        'user_id'   => get_current_user_id(),
        'ip_hash'   => $remote_addr !== '' ? substr(hash('sha256', $remote_addr . wp_salt('auth')), 0, 12) : '',
        'timestamp' => gmdate('c'),
    ];

    $log = get_option('mwp_reads_author_intent_events', []);
    if (!is_array($log)) {
        $log = [];
    }
    $log[] = $entry;
    if (count($log) > 200) {
        $log = array_slice($log, -200);
    }
    update_option('mwp_reads_author_intent_events', $log, false);

    do_action('mwp_reads_author_intent_event', $entry);
}

add_action('rest_api_init', static function (): void {
    register_rest_route('mwp-reads/v1', '/reading-progress', [
        'methods'             => WP_REST_Server::CREATABLE,
        'permission_callback' => '__return_true',
        'callback'            => static function (WP_REST_Request $request) {
            $body = $request->get_json_params();
            if (!is_array($body)) {
                $decoded = json_decode((string) $request->get_body(), true);
                $body    = is_array($decoded) ? $decoded : [];
            }

            $book_id = absint($body['bookId'] ?? 0);
            if ($book_id <= 0 || 'book' !== get_post_type($book_id)) {
                return new WP_Error('mwp_reads_invalid_book', 'Invalid book ID.', ['status' => 400]);
            }

            $remote_addr = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
            $entry       = [
                'book_id'       => $book_id,
                'section_index' => max(0, (int) ($body['sectionIndex'] ?? 0)),
                'page_index'    => max(0, (int) ($body['pageIndex'] ?? 0)),
                'page_count'    => max(1, (int) ($body['pageCount'] ?? 1)),
                'section_count' => max(1, (int) ($body['sectionCount'] ?? 1)),
                'percent'       => max(0, min(100, (int) ($body['percent'] ?? 0))),
                'pages_read'    => max(0, (int) ($body['pagesRead'] ?? 0)),
                'user_id'       => get_current_user_id(),
                'ip_hash'       => $remote_addr !== '' ? substr(hash('sha256', $remote_addr . wp_salt('auth')), 0, 12) : '',
                'timestamp'     => gmdate('c'),
            ];

            $log = get_option('mwp_reads_reading_progress_events', []);
            if (!is_array($log)) {
                $log = [];
            }
            $log[] = $entry;
            if (count($log) > 500) {
                $log = array_slice($log, -500);
            }
            update_option('mwp_reads_reading_progress_events', $log, false);

            $total_pages = (int) get_post_meta($book_id, '_mwp_book_pages_read_total', true);
            update_post_meta($book_id, '_mwp_book_pages_read_total', $total_pages + 1);

            if ($entry['percent'] >= 100) {
                $reader_key    = $entry['user_id'] > 0 ? 'u_' . $entry['user_id'] : 'ip_' . ($entry['ip_hash'] !== '' ? $entry['ip_hash'] : 'anon');
                $transient_key = 'mwp_reads_finished_' . $book_id . '_' . $reader_key;
                if (!get_transient($transient_key)) {
                    set_transient($transient_key, 1, DAY_IN_SECONDS);
                    $admin_email = (string) get_option('admin_email');
                    if (is_email($admin_email)) {
                        $book_title = wp_strip_all_tags((string) get_the_title($book_id));
                        $book_url   = (string) get_permalink($book_id);
                        $reader     = 'Guest reader';
                        if ($entry['user_id'] > 0) {
                            $user_obj = get_userdata($entry['user_id']);
                            if ($user_obj instanceof WP_User) {
                                $reader = $user_obj->display_name !== '' ? $user_obj->display_name . ' (' . $user_obj->user_email . ')' : $user_obj->user_email;
                            }
                        }
                        $subject = sprintf('[Modern Publishing] Book finished: %s', $book_title);
                        $message = sprintf(
                            "A reader has finished reading \"%s\".\n\nBook: %s\nReader: %s\nFinished at: %s\n",
                            $book_title,
                            $book_url,
                            $reader,
                            $entry['timestamp']
                        );
                        wp_mail($admin_email, $subject, $message);
                    }
                }
            }

            do_action('mwp_reads_reading_progress_event', $entry);

            return rest_ensure_response(['ok' => true]);
        },
    ]);

    register_rest_route('mwp-reads/v1', '/telemetry/reset', [
        'methods'             => WP_REST_Server::CREATABLE,
        'permission_callback' => '__return_true',
        'callback'            => static function (WP_REST_Request $request) {
            $body = $request->get_json_params();
            if (!is_array($body)) {
                $decoded = json_decode((string) $request->get_body(), true);
                $body    = is_array($decoded) ? $decoded : [];
            }

            if (!current_user_can('manage_options')) {
                return rest_ensure_response(['ok' => true, 'serverReset' => false]);
            }

            $events   = get_option('mwp_reads_reading_progress_events', []);
            $book_ids = get_posts([
                'post_type'      => 'book',
                'post_status'    => 'any',
                'posts_per_page' => -1,
                'fields'         => 'ids',
            ]);
            $totals = [];
            foreach ($book_ids as $bid) {
                $val = get_post_meta((int) $bid, '_mwp_book_pages_read_total', true);
                if ($val !== '') {
                    $totals[(string) $bid] = (int) $val;
                }
            }

            $archives = get_option('mwp_reads_telemetry_archives', []);
            if (!is_array($archives)) {
                $archives = [];
            }
            $archives[] = [
                'archived_at' => gmdate('c'),
                'user_id'     => get_current_user_id(),
                'events'      => is_array($events) ? $events : [],
                'book_totals' => $totals,
                'client'      => isset($body['client']) && is_array($body['client']) ? $body['client'] : [],
            ];
            if (count($archives) > 10) {
                $archives = array_slice($archives, -10);
            }
            update_option('mwp_reads_telemetry_archives', $archives, false);

            update_option('mwp_reads_reading_progress_events', [], false);
            foreach ($book_ids as $bid) {
                delete_post_meta((int) $bid, '_mwp_book_pages_read_total');
            }

            return rest_ensure_response(['ok' => true, 'serverReset' => true]);
        },
    ]);

    register_rest_route('mwp-reads/v1', '/author-intent', [
        'methods'             => WP_REST_Server::CREATABLE,
        'permission_callback' => '__return_true',
        'callback'            => static function (WP_REST_Request $request) {
            $body = $request->get_json_params();
            if (!is_array($body)) {
                $decoded = json_decode((string) $request->get_body(), true);
                $body    = is_array($decoded) ? $decoded : [];
            }

            $event  = (string) ($body['event'] ?? 'become_author_click');
            $source = (string) ($body['source'] ?? 'banner');
            $step   = (string) ($body['step'] ?? '');

            mwp_reads_record_author_intent_event($event, [
                'source' => $source,
                'step'   => $step,
            ]);

            return rest_ensure_response(['ok' => true]);
        },
    ]);

    register_rest_route('mwp-reads/v1', '/book/(?P<id>\d+)/actions', [
        'methods'             => WP_REST_Server::READABLE,
        'permission_callback' => '__return_true',
        'callback'            => static function (WP_REST_Request $request) {
            $book_id = (int) $request->get_param('id');
            if ($book_id <= 0 || 'book' !== get_post_type($book_id) || 'publish' !== get_post_status($book_id)) {
                return new WP_Error('mwp_reads_book_not_found', 'Book not found.', ['status' => 404]);
            }
            if (!mwp_reads_is_book_live($book_id) && !current_user_can('edit_post', $book_id)) {
                return new WP_Error('mwp_reads_book_not_found', 'Book not found.', ['status' => 404]);
            }

            $book_price     = mwp_reads_book_price($book_id);
            $requires_coder = mwp_reads_book_requires_coder($book_id);
            if ($book_price > 0.0 && ($requires_coder || !current_user_can('edit_post', $book_id))) {
                $auth_header = (string) $request->get_header('authorization');
                $token       = (0 === strpos($auth_header, 'Bearer ')) ? trim(substr($auth_header, 7)) : '';
                if ('' === $token) {
                    return new WP_Error('mwp_reads_unauthorized', 'Sign in required.', ['status' => 401]);
                }

                $cache_key = 'mwp_ent_' . md5($token);
                $ent_data  = get_transient($cache_key);
                if (!is_array($ent_data)) {
                    $ent_url  = (string) apply_filters('mwp_entitlements_url', 'https://us-central1-goldlabel-pr0.cloudfunctions.net/getEntitlements');
                    $ent_resp = wp_remote_get($ent_url, [
                        'timeout' => 8,
                        'headers' => ['Authorization' => 'Bearer ' . $token],
                    ]);
                    $ent_data = (!is_wp_error($ent_resp) && 200 === (int) wp_remote_retrieve_response_code($ent_resp))
                        ? json_decode((string) wp_remote_retrieve_body($ent_resp), true)
                        : null;
                    if (is_array($ent_data) && !empty($ent_data['uid'])) {
                        set_transient($cache_key, $ent_data, 60);
                    }
                }

                if (!is_array($ent_data) || empty($ent_data['uid'])) {
                    return new WP_Error('mwp_reads_unauthorized', 'Invalid or expired session.', ['status' => 401]);
                }

                if (!mwp_reads_entitlement_grants_book($ent_data, $book_id)) {
                    return new WP_Error('mwp_reads_forbidden', 'Coder account and book entitlement required.', ['status' => 403]);
                }
            }

            return new WP_REST_Response(['html' => mwp_reads_book_unlocked_actions_html($book_id, true)], 200);
        },
    ]);
});

/**
 * Chapter Body Actions: Download + Buy on Amazon row for the parent book.
 */
add_shortcode('mwp_reads_chapter_book_actions', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    return mwp_reads_book_action_row_html($book_id);
});

/**
 * Chapter Sidebar Actions: GitHub ("Code") button under the chapter cover art.
 */
add_shortcode('mwp_reads_chapter_actions', static function (): string {
    return '';
});

/**
 * Chapter Sidebar Navigation: Prev/Next controls and full book TOC.
 */
add_shortcode('mwp_reads_chapter_nav', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    if ($book_id <= 0) {
        return '';
    }

    $toc_chapters = mwp_reads_resolve_book_toc($book_id);
    if (empty($toc_chapters)) {
        return '';
    }

    $current_url   = untrailingslashit((string) get_permalink($chapter_id));
    $current_title = strtolower(trim((string) get_the_title($chapter_id)));
    $current_index = null;

    foreach ($toc_chapters as $idx => $chapter) {
        if ('' !== $chapter['url'] && untrailingslashit($chapter['url']) === $current_url) {
            $current_index = $idx;
            break;
        }
    }

    if (null === $current_index && '' !== $current_title) {
        foreach ($toc_chapters as $idx => $chapter) {
            if (strtolower(trim($chapter['title'])) === $current_title) {
                $current_index = $idx;
                break;
            }
        }
    }

    $prev_chapter = null;
    $next_chapter = null;
    if (null !== $current_index) {
        for ($i = $current_index - 1; $i >= 0; $i--) {
            if ('' !== $toc_chapters[$i]['url']) {
                $prev_chapter = $toc_chapters[$i];
                break;
            }
        }
        $count = count($toc_chapters);
        for ($i = $current_index + 1; $i < $count; $i++) {
            if ('' !== $toc_chapters[$i]['url']) {
                $next_chapter = $toc_chapters[$i];
                break;
            }
        }
    }

    $total_chapters = count($toc_chapters);
    $nav_heading    = null !== $current_index
        ? sprintf('Chapter %d of %d', $current_index + 1, $total_chapters)
        : sprintf('Chapters (%d)', $total_chapters);

    ob_start();
    ?>
    <nav class="reads-panel reads-panel--cream reads-chapter-nav" aria-label="Chapter navigation">
      <h2 class="reads-section-title"><?php echo esc_html($nav_heading); ?></h2>
      <?php if (null !== $prev_chapter || null !== $next_chapter) : ?>
        <div class="reads-chapter-nav__pager">
          <?php if (null !== $prev_chapter) : ?>
            <a class="reads-btn reads-btn--secondary reads-chapter-nav__btn" href="<?php echo esc_url($prev_chapter['url']); ?>" rel="prev" title="<?php echo esc_attr($prev_chapter['title']); ?>">← Prev</a>
          <?php endif; ?>
          <?php if (null !== $next_chapter) : ?>
            <a class="reads-btn reads-btn--secondary reads-chapter-nav__btn reads-chapter-nav__btn--next" href="<?php echo esc_url($next_chapter['url']); ?>" rel="next" title="<?php echo esc_attr($next_chapter['title']); ?>">Next →</a>
          <?php endif; ?>
        </div>
      <?php endif; ?>
      <ol class="reads-chapter-list reads-chapter-nav__list">
        <?php foreach ($toc_chapters as $idx => $chapter) : ?>
          <?php $is_current = ($idx === $current_index); ?>
          <li class="<?php echo $is_current ? 'is-active' : ''; ?>">
            <?php if ('' !== $chapter['url']) : ?>
              <a class="reads-chapter-link<?php echo $is_current ? ' is-active' : ''; ?>" href="<?php echo esc_url($chapter['url']); ?>"<?php echo $is_current ? ' aria-current="page"' : ''; ?>><?php echo esc_html($chapter['title']); ?></a>
            <?php else : ?>
              <span><?php echo esc_html($chapter['title']); ?></span>
            <?php endif; ?>
          </li>
        <?php endforeach; ?>
      </ol>
    </nav>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Book Sidebar Actions: GitHub ("Code") button under the book cover art.
 */
add_shortcode('mwp_reads_book_actions', static function (): string {
    return '';
});

/**
 * Single Book Detail + Chapters + Community Reviews.
 */
add_shortcode('mwp_reads_book_detail', static function (): string {
    $post_id = get_queried_object_id();
    if (!$post_id) {
        return '';
    }

    $title        = get_the_title($post_id);
    $subtitle     = (string) get_post_meta($post_id, '_mwp_book_subtitle', true);
    $author       = (string) get_post_meta($post_id, '_mwp_book_author', true) ?: 'Modern Publishing';
    $year         = (string) get_post_meta($post_id, '_mwp_book_year', true) ?: '2026';
    $actions_html = mwp_reads_book_action_row_html($post_id);
    $toc_chapters = mwp_reads_resolve_book_toc($post_id);
    $cover_html   = has_post_thumbnail($post_id)
        ? get_the_post_thumbnail($post_id, 'medium', ['alt' => $title . ' cover'])
        : '';

    ob_start();
    ?>
    <article class="reads-panel" style="padding:1.5rem;">
      <?php echo mwp_reads_book_customiser_html($post_id); ?>
      <div class="reads-mobile-header">
        <?php if ('' !== $cover_html) : ?>
          <div class="reads-chapter-cover reads-mobile-cover">
            <figure class="wp-block-post-featured-image"><?php echo $cover_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></figure>
            <?php echo mwp_reads_customise_pill_html($post_id); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
          </div>
        <?php endif; ?>
        <div class="reads-mobile-header__text">
          <h1 class="reads-book-hero__title"><?php echo esc_html($title); ?></h1>
          <?php if ($subtitle) : ?>
            <p class="reads-book-hero__subtitle"><?php echo esc_html($subtitle); ?></p>
          <?php endif; ?>
          <p class="reads-book-hero__author">by <strong><a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></strong> · <?php echo esc_html($year); ?></p>
          <?php echo mwp_reads_book_badges_html($post_id); ?>
        </div>
      </div>
      <?php echo $actions_html; ?>

      <?php
      $raw_book_content   = (string) get_post_field('post_content', $post_id);
      $plain_book_content = trim(wp_strip_all_tags($raw_book_content));
      if ('' !== $plain_book_content && 0 !== strcasecmp($plain_book_content, trim($title))) :
      ?>
        <div class="reads-book-content">
          <?php echo apply_filters('the_content', $raw_book_content); ?>
        </div>
      <?php endif; ?>

      <?php if (!empty($toc_chapters)) : ?>
        <section class="reads-panel reads-panel--cream" style="margin-top:1.25rem;">
          <h2 class="reads-section-title">Chapters (<?php echo count($toc_chapters); ?>)</h2>
          <ol class="reads-chapter-list">
            <?php foreach ($toc_chapters as $chapter) : ?>
              <li>
                <?php if ('' !== $chapter['url']) : ?>
                  <a class="reads-chapter-link" href="<?php echo esc_url($chapter['url']); ?>" data-reads-chapter-title="<?php echo esc_attr($chapter['title']); ?>"><?php echo esc_html($chapter['title']); ?></a>
                <?php else : ?>
                  <?php echo esc_html($chapter['title']); ?>
                <?php endif; ?>
              </li>
            <?php endforeach; ?>
          </ol>
        </section>
      <?php endif; ?>
    </article>

    <?php // echo mwp_reads_community_reviews_html(); ?>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Fullscreen cover dialog for single book and single chapter templates.
 */
add_shortcode('mwp_reads_cover_dialog', static function (): string {
    $book_id       = 0;
    $chapter_title = '';
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $chapter_id    = get_queried_object_id();
        $chapter_title = (string) get_the_title($chapter_id);
        $book_id       = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    }

    if ($book_id <= 0 || (!mwp_reads_is_book_live($book_id) && !current_user_can('edit_post', $book_id))) {
        return '';
    }

    $book_title = (string) get_the_title($book_id);
    if ('' === $book_title) {
        return '';
    }

    $can_read     = mwp_reads_can_open_reader($book_id);
    $epub_id      = $can_read ? (int) get_post_meta($book_id, '_mwp_book_epub_id', true) : 0;
    $epub_url     = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';
    $epub_path    = $epub_id > 0 ? (string) get_attached_file($epub_id) : '';
    $epub_mtime   = ('' !== $epub_path && file_exists($epub_path)) ? (int) filemtime($epub_path) : 0;
    $post_mtime   = (int) get_post_modified_time('U', true, $book_id);
    $book_version = sprintf('%d-%d', $epub_mtime, $post_mtime);
    $requires_auth = mwp_reads_book_price($book_id) > 0.0;
    $cover_url    = (string) get_the_post_thumbnail_url($book_id, 'full');
    $customiser   = mwp_reads_get_book_customiser($book_id);
    $rest_url     = rest_url('mwp-reads/v1/book/' . $book_id . '/epub');
    if (!$requires_auth) {
        $rest_url = add_query_arg('v', $book_version, $rest_url);
    }

    static $rendered = false;
    if (!$rendered) {
        $rendered = true;
        add_action('wp_footer', static function () use ($book_id, $book_title, $rest_url, $epub_url, $cover_url, $chapter_title, $book_version, $requires_auth, $customiser): void {
            $prev_btn = '<button type="button" class="reads-kindle-frame__nav-btn" data-kindle-prev aria-label="Previous page" title="Previous page">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<polyline points="15 18 9 12 15 6"></polyline>'
                . '</svg>'
                . '</button>';

            $next_btn = '<button type="button" class="reads-kindle-frame__nav-btn" data-kindle-next aria-label="Next page" title="Next page">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<polyline points="9 18 15 12 9 6"></polyline>'
                . '</svg>'
                . '</button>';

            $close_btn = '<button type="button" class="reads-kindle-frame__tool-btn reads-kindle-frame__close-btn" data-kindle-close aria-label="Close" title="Close">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<line x1="18" y1="6" x2="6" y2="18"></line>'
                . '<line x1="6" y1="6" x2="18" y2="18"></line>'
                . '</svg>'
                . '</button>';

            $chapter_attr = '' !== $chapter_title
                ? sprintf(' data-chapter-title="%s"', esc_attr($chapter_title))
                : '';

            $meta_html = '<div class="reads-kindle-frame__meta">'
                . '<span class="reads-kindle-frame__chapter" data-kindle-chapter>' . esc_html($book_title) . '</span>'
                . '<span class="reads-kindle-frame__progress" data-kindle-progress></span>'
                . '</div>';

            $reader_share_url = add_query_arg('read', '1', (string) get_permalink($book_id));
            $share_btn        = sprintf(
                '<button type="button" class="reads-kindle-frame__tool-btn mwp-book-reader-trigger" %1$s data-share-url="%2$s" aria-haspopup="dialog" aria-controls="mwp-reader-dialog" aria-label="%3$s" title="%3$s">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<circle cx="18" cy="5" r="3"></circle>'
                . '<circle cx="6" cy="12" r="3"></circle>'
                . '<circle cx="18" cy="19" r="3"></circle>'
                . '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>'
                . '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>'
                . '</svg>'
                . '</button>',
                mwp_reads_book_reader_attrs_html($book_id),
                esc_url($reader_share_url),
                esc_attr(sprintf('Share: %s', $book_title))
            );

            $customiser_btn = '';
            $customiser_panel_html = '';
            if (null !== $customiser) {
                $customiser_btn = '<button type="button" class="reads-customise-pill reads-kindle-customise-banner" data-kindle-customiser-toggle aria-label="Customise story names" aria-expanded="false" title="Customise story names (C)">'
                    . '<span>CUSTOMISE</span>'
                    . '</button>';

                $fields_html = '';
                foreach ($customiser['fields'] as $field) {
                    $fields_html .= sprintf(
                        '<div class="reads-kindle-setting-row reads-kindle-customiser-row">'
                        . '<label class="reads-kindle-setting-label" for="kindle-cust-%1$s">%2$s</label>'
                        . '<input id="kindle-cust-%1$s" type="text" class="reads-kindle-search-input reads-kindle-customiser-input" data-kindle-customiser-key="%1$s" placeholder="%3$s" maxlength="60" autocomplete="off" />'
                        . '</div>',
                        esc_attr($field['key']),
                        esc_html($field['label']),
                        esc_attr('' !== $field['placeholder'] ? $field['placeholder'] : $field['defaultName'])
                    );
                }

                $customiser_panel_html = '<div class="reads-kindle-panel reads-kindle-customiser-panel" data-kindle-customiser-panel hidden role="dialog" aria-label="Personalise story names">'
                    . '<div class="reads-kindle-panel__bar" style="justify-content:space-between;margin-bottom:0.5rem;">'
                    . '<strong style="font-size:0.85rem;">' . esc_html($customiser['title']) . '</strong>'
                    . '<button type="button" class="reads-kindle-panel__close" data-kindle-panel-close aria-label="Close">&times;</button>'
                    . '</div>'
                    . $fields_html
                    . '<div class="reads-kindle-customiser-actions">'
                    . '<button type="button" class="reads-kindle-customiser-reset-btn" data-kindle-customiser-reset aria-label="Reset customisations" title="Reset">'
                    . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>'
                    . '</button>'
                    . '<button type="button" class="reads-kindle-customiser-ok-btn" data-kindle-panel-close data-kindle-customiser-ok>'
                    . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                    . '<span>OK</span>'
                    . '</button>'
                    . '</div>'
                    . '</div>';
            }

            $header_html = $customiser_btn
                . '<div class="reads-kindle-frame__actions">'
                . '<button type="button" class="reads-kindle-frame__tool-btn" data-kindle-toc aria-label="Table of contents" title="Contents (T)">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>'
                . '</button>'
                . '<button type="button" class="reads-kindle-frame__tool-btn" data-kindle-search-toggle aria-label="Search in book" aria-expanded="false" title="Search (/)">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>'
                . '</button>'
                . '<button type="button" class="reads-kindle-frame__tool-btn" data-kindle-bookmark aria-label="Bookmark page" aria-pressed="false" title="Bookmark (B)">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>'
                . '</button>'
                . '<button type="button" class="reads-kindle-frame__tool-btn reads-kindle-frame__tool-btn--aa" data-kindle-settings-toggle aria-label="Display settings" aria-expanded="false" title="Display settings (A)">Aa</button>'
                . $share_btn
                . $close_btn
                . '</div>';

            $panels_html = '<div class="reads-kindle-progress-bar" aria-hidden="true"><div class="reads-kindle-progress-bar__fill" data-kindle-progress-fill></div></div>'
                . '<div class="reads-kindle-panel reads-kindle-search-panel" data-kindle-search-panel hidden role="dialog" aria-label="Search book">'
                . '<div class="reads-kindle-panel__bar">'
                . '<input type="search" class="reads-kindle-search-input" data-kindle-search-input placeholder="Search chapters..." aria-label="Search chapters" />'
                . '<button type="button" class="reads-kindle-panel__close" data-kindle-panel-close aria-label="Close search">&times;</button>'
                . '</div>'
                . '<ul class="reads-kindle-search-results" data-kindle-search-results></ul>'
                . '</div>'
                . '<div class="reads-kindle-panel reads-kindle-settings-panel" data-kindle-settings-panel hidden role="dialog" aria-label="Display settings">'
                . '<div class="reads-kindle-setting-row"><span class="reads-kindle-setting-label">Theme</span>'
                . '<div class="reads-kindle-seg" data-kindle-pref-group="theme">'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="paper">Paper</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="sepia">Sepia</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="night">Night</button>'
                . '</div></div>'
                . '<div class="reads-kindle-setting-row"><span class="reads-kindle-setting-label">Font</span>'
                . '<div class="reads-kindle-seg" data-kindle-pref-group="font">'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="serif">Serif</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="sans">Sans</button>'
                . '</div></div>'
                . '<div class="reads-kindle-setting-row"><span class="reads-kindle-setting-label">Size (<span data-kindle-font-size-val>17px</span>)</span>'
                . '<div class="reads-kindle-seg">'
                . '<button type="button" class="reads-kindle-seg__btn" data-kindle-font-dec aria-label="Decrease font size">A-</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-kindle-font-inc aria-label="Increase font size">A+</button>'
                . '</div></div>'
                . '<div class="reads-kindle-setting-row"><span class="reads-kindle-setting-label">Spacing</span>'
                . '<div class="reads-kindle-seg" data-kindle-pref-group="spacing">'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="compact">Tight</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="normal">Normal</button>'
                . '<button type="button" class="reads-kindle-seg__btn" data-pref-val="relaxed">Wide</button>'
                . '</div></div>'
                . '</div>'
                . $customiser_panel_html;

            $cover_attr = '' !== $cover_url
                ? sprintf(' data-cover-url="%s"', esc_url($cover_url))
                : '';
            $version_attr    = sprintf(' data-book-version="%s"', esc_attr($book_version));
            $auth_attr       = $requires_auth ? ' data-book-requires-auth="1"' : '';
            $customiser_attr = null !== $customiser
                ? sprintf(' data-customiser="%s"', esc_attr((string) wp_json_encode($customiser)))
                : '';

            printf(
                '<dialog id="reads-cover-dialog" class="reads-cover-dialog" aria-label="%s" data-book-id="%d" data-rest-url="%s" data-rest-nonce="%s" data-epub-url="%s"%s%s%s%s%s>'
                . '<div class="reads-kindle-frame">'
                . '<header class="reads-kindle-frame__header">%s</header>'
                . '<div class="reads-kindle-frame__body">'
                . '<div class="reads-kindle-frame__side reads-kindle-frame__side--left">%s</div>'
                . '<div class="reads-kindle-frame__screen">'
                . '%s'
                . '<div class="reads-kindle-page-clip"><div class="reads-kindle-page-track"><p class="reads-kindle-status" role="status" aria-label="Loading book">'
                . '<svg class="reads-kindle-preloader__icon" width="48" height="40" viewBox="0 0 54 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
                . '<path d="M0 0H14.667C20.534 0 25.334 4.8 25.334 10.667V42.667C22.4 41.067 18.667 40 14.667 40H0V0Z" fill="currentColor"/>'
                . '<path d="M53.334 0H38.667C32.8 0 28 4.8 28 10.667V42.667C30.934 41.067 34.667 40 38.667 40H53.334V0Z" fill="currentColor"/>'
                . '</svg>'
                . '<span class="reads-kindle-preloader__text" data-kindle-preloader-text>Loading&hellip;</span>'
                . '</p></div></div>'
                . '</div>'
                . '<div class="reads-kindle-frame__side reads-kindle-frame__side--right">%s</div>'
                . '</div>'
                . '<footer class="reads-kindle-frame__footer">%s</footer>'
                . '</div>'
                . '</dialog>' . "\n",
                esc_attr($book_title),
                $book_id,
                esc_url($rest_url),
                esc_attr(wp_create_nonce('wp_rest')),
                esc_url($epub_url),
                $chapter_attr,
                $cover_attr,
                $version_attr,
                $auth_attr,
                $customiser_attr,
                $header_html,
                $prev_btn,
                $panels_html,
                $next_btn,
                $meta_html
            );
        });
    }

    return '';
});

/**
 * Render a compact top-right share icon button that triggers the MWP Reader dialog on books/chapters,
 * or the MWP Share Action Dialog on other pages.
 */
function mwp_reads_share_icon_btn_html(): string
{
    $svg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' .
        '<circle cx="18" cy="5" r="3"></circle>' .
        '<circle cx="6" cy="12" r="3"></circle>' .
        '<circle cx="18" cy="19" r="3"></circle>' .
        '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>' .
        '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>' .
        '</svg>';

    $book_id = 0;
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $book_id = (int) get_post_meta(get_queried_object_id(), '_mwp_chapter_book_id', true);
    }

    if ($book_id > 0 && mwp_reads_can_open_reader($book_id)) {
        $book_title = (string) get_the_title($book_id);
        return sprintf(
            '<button type="button" class="reads-panel-share-btn mwp-book-reader-trigger" %1$s aria-haspopup="dialog" aria-controls="mwp-reader-dialog" aria-label="%2$s" title="%2$s">%3$s</button>',
            mwp_reads_book_reader_attrs_html($book_id),
            esc_attr(sprintf('Share: %s', $book_title)),
            $svg
        );
    }

    $current_path = isset($_SERVER['REQUEST_URI']) ? (string) wp_unslash($_SERVER['REQUEST_URI']) : '/';
    $url          = is_singular() ? (string) get_permalink() : home_url($current_path);
    $title        = is_singular() ? (string) get_the_title() : wp_get_document_title();

    return sprintf(
        '<button type="button" class="reads-panel-share-btn mwp-share-trigger-btn" data-url="%1$s" data-title="%2$s" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-share-dialog" aria-label="%3$s" title="%3$s">%4$s</button>',
        esc_url($url),
        esc_attr($title),
        esc_attr(sprintf('Share: %s', $title)),
        $svg
    );
}

add_action('wp_footer', static function (): void {
    if (is_admin() || '1' === (string) get_query_var('mwp_signin')) {
        return;
    }
    $site_host      = (string) wp_parse_url(home_url('/'), PHP_URL_HOST);
    $is_local       = in_array($site_host, ['localhost', '127.0.0.1'], true);
    $techstack_base = $is_local ? 'http://localhost:3840' : 'https://modern-techstack.pro';
    ?>
    <dialog class="reads-signin-dialog" data-mts-signin-dialog aria-label="Modern Account">
      <div class="reads-signin-dialog__inner">
        <div class="reads-signin-dialog__head">
          <h2 class="reads-signin-dialog__title" data-mts-dialog-title>Sign in</h2>
          <button type="button" class="reads-signin-dialog__close" data-mts-signin-close aria-label="Close">&times;</button>
        </div>

        <div data-mts-signed-out-view>
          <p class="reads-signin-dialog__copy" data-mts-dialog-copy>Sign in with your Modern account to read purchased books or submit a manuscript.</p>
          <form class="reads-signin-form" data-mts-email-form>
            <label class="reads-signin-form__label" for="mts-signin-email">Email</label>
            <input id="mts-signin-email" class="reads-signin-form__input" type="email" name="email" required autocomplete="email" />
            <label class="reads-signin-form__label" for="mts-signin-password">Password</label>
            <div class="reads-password-wrap">
              <input id="mts-signin-password" class="reads-signin-form__input" type="password" name="password" required minlength="6" autocomplete="current-password" />
              <button type="button" class="reads-password-toggle" data-mts-password-toggle aria-label="Show password" aria-pressed="false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <p class="reads-signin-form__error" data-mts-signin-error hidden></p>
            <button type="submit" class="reads-btn reads-btn--primary" style="width:100%;justify-content:center;" data-mts-email-submit>Sign in</button>
          </form>
          <div class="reads-signin-dialog__divider"><span>or</span></div>
          <div style="display:flex;flex-direction:column;gap:0.6rem;">
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-google-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Continue with Google</span>
            </button>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-github-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>
              <span>Continue with GitHub</span>
            </button>
          </div>
          <p class="reads-signin-dialog__foot">
            <span data-mts-mode-prompt>New to Modern Publishing?</span>
            <button type="button" class="reads-signin-mode-btn" data-mts-mode-toggle>Create an account</button>
          </p>
        </div>

        <div data-mts-signed-in-view hidden>
          <p class="reads-signin-dialog__copy">Signed in as <strong data-mts-user-email></strong></p>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-portal-btn>Manage billing &amp; library</button>
            <button type="button" class="reads-btn reads-btn--secondary" style="width:100%;justify-content:center;" data-mts-signout-btn><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span>Sign out</span></button>
          </div>
        </div>
      </div>
    </dialog>
    <?php
});

add_shortcode('mwp_reads_share_icon_btn', static function (): string {
    return mwp_reads_share_icon_btn_html();
});

/**
 * Social Share Bar for Pages & Posts styled for the Reads Theme.
 */
add_filter('mwp_share_should_auto_inject', static function (bool $allow): bool {
    return $allow && !is_page(['government-standard', 'readers', 'membership', 'e-reader', 'proposition']);
});

add_filter('mwp_display_featured_images', static function (bool $display): bool {
    return $display && !is_page(['government-standard', 'readers', 'membership', 'e-reader', 'proposition']);
});

add_shortcode('mwp_reads_share_bar', static function (): string {
    $url         = is_singular() ? (string) get_permalink() : home_url('/');
    $title       = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');
    $encoded_url = rawurlencode($url);
    $encoded_ttl = rawurlencode($title);

    $x_url        = 'https://x.com/intent/tweet?url=' . $encoded_url . '&text=' . $encoded_ttl;
    $linkedin_url = 'https://www.linkedin.com/sharing/share-offsite/?url=' . $encoded_url;
    $email_url    = 'mailto:?subject=' . $encoded_ttl . '&body=' . $encoded_url;

    ob_start();
    ?>
    <nav class="reads-share-bar" aria-label="Share this page">
      <span class="reads-share-bar__label">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Share
      </span>
      <span class="reads-share-bar__actions">
        <button type="button" class="reads-share-btn" data-reads-copy-btn data-share-url="<?php echo esc_url($url); ?>">Copy Link</button>
        <button type="button" class="reads-share-btn" data-reads-share-btn data-share-url="<?php echo esc_url($url); ?>" data-share-title="<?php echo esc_attr($title); ?>">Share…</button>
        <a class="reads-share-btn" href="<?php echo esc_url($x_url); ?>" target="_blank" rel="noopener noreferrer">X</a>
        <a class="reads-share-btn" href="<?php echo esc_url($linkedin_url); ?>" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a class="reads-share-btn" href="<?php echo esc_url($email_url); ?>">Email</a>
      </span>
    </nav>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

/**
 * Resolve the canonical URL for an author profile page.
 */
function mwp_reads_author_url(string $author): string
{
    $slug = sanitize_title($author);
    if ('' === $slug) {
        $slug = 'modern-publishing';
    }

    return home_url('/authors/' . $slug . '/');
}

/**
 * Resolve the avatar URL for an author slug.
 */
function mwp_reads_author_avatar(string $slug): string
{
    $slug   = sanitize_title($slug);
    $synced = get_option('mwp_publishing_authors', []);
    if (is_array($synced) && isset($synced[$slug]) && is_array($synced[$slug])) {
        $avatar_id = (int) ($synced[$slug]['avatar_id'] ?? 0);
        if ($avatar_id > 0) {
            $url = wp_get_attachment_image_url($avatar_id, 'medium');
            if (is_string($url) && '' !== $url) {
                return add_query_arg('v', (string) $avatar_id, $url);
            }
        }
        $avatar_url = (string) ($synced[$slug]['avatar_url'] ?? '');
        if ('' !== $avatar_url) {
            return $avatar_url;
        }
    }

    $known = [
        'chris-dorward' => mwp_reads_asset_url('images/sixsixone.jpeg'),
        'grace-liang'   => mwp_reads_asset_url('images/grace_liang_author.jpg'),
        'wei-zang'      => mwp_reads_asset_url('images/伟张-(Wei-Zang)-color.jpg'),
    ];
    if (isset($known[$slug])) {
        return $known[$slug];
    }

    $webp_rel = 'assets/images/authors/' . $slug . '.webp';
    if ('' !== $slug && file_exists(get_theme_file_path($webp_rel))) {
        return get_theme_file_uri($webp_rel);
    }

    return mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
}

/**
 * Resolve profile metadata and books for an author slug.
 *
 * @return array{slug: string, name: string, bio: string, avatar: string, books: WP_Post[]}
 */
function mwp_reads_author_profile(string $slug): array
{
    $slug   = sanitize_title($slug);
    $synced = get_option('mwp_publishing_authors', []);
    $entry  = (is_array($synced) && isset($synced[$slug]) && is_array($synced[$slug])) ? $synced[$slug] : [];

    $known = [
        'chris-dorward' => [
            'name'   => 'Chris Dorward',
            'bio'    => 'Agentic Software Engineer and technical author',
        ],
        'grace-liang' => [
            'name'   => 'Grace Liang',
            'bio'    => 'British-Chinese family carer and author of Dementia for People Who Don\'t Have It.',
        ],
        'wei-zang' => [
            'name'   => 'Wei Zang',
            'bio'    => 'Author of Why Not to Work with Vibe Coders',
        ],
    ];

    $all_books = mwp_reads_get_books(100);
    $matched   = [];
    $resolved  = (string) ($entry['name'] ?? $known[$slug]['name'] ?? '');

    foreach ($all_books as $book) {
        $book_author = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
        if (sanitize_title($book_author) === $slug) {
            $matched[] = $book;
            if ('' === $resolved) {
                $resolved = $book_author;
            }
        }
    }

    $bio = trim((string) ($entry['bio'] ?? ''));
    if ('' === $bio) {
        $bio = $known[$slug]['bio'] ?? 'Author at Modern Publishing.';
    }

    return [
        'slug'   => $slug,
        'name'   => '' !== $resolved ? $resolved : ucwords(str_replace('-', ' ', $slug)),
        'bio'    => $bio,
        'avatar' => mwp_reads_author_avatar($slug),
        'books'  => $matched,
    ];
}

/**
 * Return all authors (from published books and synced author profiles), sorted by name.
 *
 * @return array<int, array{slug: string, name: string, bio: string, avatar: string, books: WP_Post[]}>
 */
function mwp_reads_all_authors(): array
{
    $slugs     = [];
    $all_books = mwp_reads_get_books(100);
    foreach ($all_books as $book) {
        $book_author = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
        $slug        = sanitize_title($book_author);
        if ('' !== $slug) {
            $slugs[$slug] = true;
        }
    }

    $synced = get_option('mwp_publishing_authors', []);
    if (is_array($synced)) {
        foreach (array_keys($synced) as $raw_slug) {
            $slug = sanitize_title((string) $raw_slug);
            if ('' !== $slug) {
                $slugs[$slug] = true;
            }
        }
    }

    $authors = [];
    foreach (array_keys($slugs) as $slug) {
        $authors[] = mwp_reads_author_profile($slug);
    }

    usort($authors, static function (array $a, array $b): int {
        return strcasecmp($a['name'], $b['name']);
    });

    return $authors;
}

add_action('init', static function (): void {
    add_rewrite_rule('^authors/?$', 'index.php?mwp_authors_index=1', 'top');
    add_rewrite_rule('^authors/([^/]+)/?$', 'index.php?mwp_author_slug=$matches[1]', 'top');
    add_rewrite_rule('^search/?$', 'index.php?mwp_live_search=1', 'top');
    add_rewrite_rule('^sign-in/?$', 'index.php?mwp_signin=1', 'top');
    add_rewrite_rule('^submissions/?$', 'index.php?mwp_submissions=1', 'top');
    add_rewrite_rule('^account/?$', 'index.php?mwp_account=1', 'top');
    add_rewrite_rule('^become-an-author/?$', 'index.php?mwp_become_author=1', 'top');
    add_rewrite_rule('^e-reader/([a-z0-9-]+)/?$', 'index.php?mwp_e_reader_device=$matches[1]', 'top');

    if ('1.6' !== get_option('mwp_reads_rewrite_version')) {
        flush_rewrite_rules(false);
        update_option('mwp_reads_rewrite_version', '1.6', true);
    }
});

add_filter('query_vars', static function (array $vars): array {
    $vars[] = 'mwp_authors_index';
    $vars[] = 'mwp_author_slug';
    $vars[] = 'mwp_live_search';
    $vars[] = 'mwp_signin';
    $vars[] = 'mwp_submissions';
    $vars[] = 'mwp_account';
    $vars[] = 'mwp_become_author';
    $vars[] = 'mwp_e_reader_device';
    return $vars;
});

add_filter('get_the_archive_title_prefix', static function (string $prefix): string {
    if (is_category()) {
        return '';
    }
    return $prefix;
});

add_action('template_redirect', static function (): void {
    if ('1' === (string) get_query_var('mwp_signin')) {
        wp_safe_redirect(home_url('/account/'), 301);
        exit;
    }
});

add_filter('document_title_parts', static function (array $parts): array {
    if ('1' === (string) get_query_var('mwp_become_author')) {
        $parts['title'] = 'Become an Author';
        return $parts;
    }
    if ('1' === (string) get_query_var('mwp_submissions')) {
        $parts['title'] = 'Submissions';
        return $parts;
    }
    if ('1' === (string) get_query_var('mwp_account')) {
        $parts['title'] = 'Account';
        return $parts;
    }
    $device_slug = sanitize_title((string) get_query_var('mwp_e_reader_device'));
    if ('' !== $device_slug) {
        $catalog = mwp_reads_e_reader_catalog();
        if (isset($catalog[$device_slug])) {
            $parts['title'] = $catalog[$device_slug]['title'] . ' | E-Reader Guide';
            return $parts;
        }
    }
    if ('1' === (string) get_query_var('mwp_live_search')) {
        $parts['title'] = 'Search';
        return $parts;
    }
    if ('1' === (string) get_query_var('mwp_authors_index')) {
        $parts['title'] = 'Authors';
        return $parts;
    }
    $author_slug = (string) get_query_var('mwp_author_slug');
    if ('' !== $author_slug) {
        $profile        = mwp_reads_author_profile($author_slug);
        $parts['title'] = $profile['name'];
    }
    return $parts;
});

add_filter('template_include', static function (string $template): string {
    if ('1' === (string) get_query_var('mwp_submissions')) {
        $custom = get_theme_file_path('templates/submissions.php');
        if (file_exists($custom)) {
            $js_rel  = 'assets/js/submit-manuscript.js';
            $js_path = get_theme_file_path($js_rel);
            $js_ver  = file_exists($js_path) ? (string) filemtime($js_path) : '1.0.0';
            wp_enqueue_script(
                'mwp-reads-submit-manuscript',
                get_theme_file_uri($js_rel),
                ['mwp-mts-account'],
                $js_ver,
                true
            );
            return $custom;
        }
    }
    if ('1' === (string) get_query_var('mwp_account')) {
        $custom = get_theme_file_path('templates/account.php');
        if (file_exists($custom)) {
            $js_rel  = 'assets/js/submit-manuscript.js';
            $js_path = get_theme_file_path($js_rel);
            $js_ver  = file_exists($js_path) ? (string) filemtime($js_path) : '1.0.0';
            wp_enqueue_script(
                'mwp-reads-submit-manuscript',
                get_theme_file_uri($js_rel),
                ['mwp-mts-account'],
                $js_ver,
                true
            );
            return $custom;
        }
    }
    $device_slug = sanitize_title((string) get_query_var('mwp_e_reader_device'));
    if ('' !== $device_slug) {
        $catalog = mwp_reads_e_reader_catalog();
        if (isset($catalog[$device_slug])) {
            $custom = get_theme_file_path('templates/e-reader-device.php');
            if (file_exists($custom)) {
                return $custom;
            }
        }
    }
    if ('1' === (string) get_query_var('mwp_become_author')) {
        $custom = get_theme_file_path('templates/become-an-author.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if (is_page('upload')) {
        $custom = get_theme_file_path('templates/upload.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if ('1' === (string) get_query_var('mwp_live_search')) {
        $custom = get_theme_file_path('templates/live-search.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if ('1' === (string) get_query_var('mwp_authors_index')) {
        $custom = get_theme_file_path('templates/authors-index.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    $author_slug = (string) get_query_var('mwp_author_slug');
    if ('' !== $author_slug) {
        $custom = get_theme_file_path('templates/author-profile.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if (is_tag()) {
        $custom = get_theme_file_path('templates/tag-archive.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if (is_search()) {
        $custom = get_theme_file_path('templates/search-results.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    return $template;
});

function mwp_reads_is_course_book(int $book_id): bool {
    if ($book_id <= 0) {
        return false;
    }
    $slug = (string) get_post_field('post_name', $book_id);
    return in_array($slug, ['modern-flash', 'modern-wordpress'], true);
}

function mwp_reads_book_excludes_membership(int $book_id): bool {
    if ($book_id <= 0) {
        return false;
    }
    if (mwp_reads_is_course_book($book_id)) {
        return true;
    }
    return (bool) filter_var(get_post_meta($book_id, '_mwp_book_exclude_membership', true), FILTER_VALIDATE_BOOLEAN);
}

function mwp_reads_book_requires_coder(int $book_id): bool {
    if ($book_id <= 0) {
        return false;
    }
    if (mwp_reads_is_course_book($book_id)) {
        return true;
    }
    return (bool) filter_var(get_post_meta($book_id, '_mwp_book_requires_coder', true), FILTER_VALIDATE_BOOLEAN);
}

function mwp_reads_entitlement_grants_book(array $ent_data, int $book_id): bool {
    $role           = isset($ent_data['role']) ? (string) $ent_data['role'] : 'customer';
    $requires_coder = mwp_reads_book_requires_coder($book_id);
    $entitlements   = isset($ent_data['entitlements']) && is_array($ent_data['entitlements'])
        ? $ent_data['entitlements']
        : [];
    $book_slug      = (string) get_post_field('post_name', $book_id);
    $product_slug   = '' !== $book_slug ? 'book-' . $book_slug : '';

    if ($requires_coder) {
        return 'coder' === $role && '' !== $product_slug && !empty($entitlements[$product_slug]);
    }

    if (in_array($role, ['admin', 'superadmin'], true)) {
        return true;
    }

    $exclude_membership = mwp_reads_book_excludes_membership($book_id);
    if ('' !== $product_slug && !empty($entitlements[$product_slug])) {
        return true;
    }

    if (!$exclude_membership) {
        if (in_array($role, ['pro', 'member', 'viewer'], true)) {
            return true;
        }
        if (!empty($entitlements['pro']) || !empty($entitlements['membership'])) {
            return true;
        }
    }

    return false;
}

/**
 * Book pricing, preview mode, and paywall helpers.
 */
function mwp_reads_book_price(int $book_id): float {
    if ($book_id <= 0) {
        return 0.0;
    }
    $price = max(0.0, (float) get_post_meta($book_id, '_mwp_book_price', true));
    if ($price <= 0.0 && mwp_reads_is_course_book($book_id)) {
        return 25.0;
    }
    return $price;
}

function mwp_reads_book_currency(int $book_id): string {
    $currency = strtoupper(trim((string) get_post_meta($book_id, '_mwp_book_currency', true)));
    return '' !== $currency ? $currency : 'GBP';
}

function mwp_reads_format_price(float $price, string $currency = 'GBP'): string {
    if ($price <= 0) {
        return 'Read';
    }
    $symbols = [
        'GBP' => '£',
        'USD' => '$',
        'EUR' => '€',
    ];
    $symbol    = $symbols[$currency] ?? ($currency . ' ');
    $formatted = (abs($price - round($price)) < 0.005)
        ? (string) (int) round($price)
        : number_format($price, 2);
    return $symbol . $formatted;
}

function mwp_reads_book_status(int $book_id): string {
    if ($book_id <= 0) {
        return '';
    }
    return strtolower(trim((string) get_post_meta($book_id, '_mwp_book_status', true)));
}

function mwp_reads_is_book_preview(int $book_id): bool {
    return $book_id > 0 && (bool) get_post_meta($book_id, '_mwp_book_preview', true);
}

function mwp_reads_commerce_base_url(): string {
    $site_host = (string) wp_parse_url(home_url('/'), PHP_URL_HOST);
    $is_local  = in_array($site_host, ['localhost', '127.0.0.1'], true);
    $default   = defined('MWP_COMMERCE_URL')
        ? (string) MWP_COMMERCE_URL
        : ($is_local ? 'http://localhost:3840' : 'https://modern-techstack.pro');
    return rtrim((string) apply_filters('mwp_reads_commerce_base_url', $default), '/');
}

function mwp_reads_checkout_url(int $book_id): string {
    $slug         = (string) get_post_field('post_name', $book_id);
    $product_slug = '' !== $slug ? 'book-' . $slug : 'pro';
    return add_query_arg(
        [
            'product'   => $product_slug,
            'book'      => $product_slug,
            'returnUrl' => get_permalink($book_id) ?: home_url('/'),
        ],
        mwp_reads_commerce_base_url() . '/checkout'
    );
}

function mwp_reads_pro_url(int $book_id = 0): string {
    $args = ['product' => 'pro'];
    if ($book_id > 0) {
        $slug = (string) get_post_field('post_name', $book_id);
        if ('' !== $slug) {
            $args['book'] = 'book-' . $slug;
        }
        $args['returnUrl'] = get_permalink($book_id) ?: home_url('/');
    }
    return add_query_arg($args, mwp_reads_commerce_base_url() . '/checkout');
}

function mwp_reads_user_has_book_access(int $book_id): bool {
    if ($book_id <= 0 || mwp_reads_book_price($book_id) <= 0) {
        return true;
    }

    if (is_user_logged_in() && !mwp_reads_book_requires_coder($book_id)) {
        return true;
    }

    return (bool) apply_filters('mwp_reads_user_has_book_access', false, $book_id);
}

function mwp_reads_can_open_reader(int $book_id): bool {
    if ($book_id <= 0) {
        return false;
    }

    if (!mwp_reads_is_book_live($book_id) && !current_user_can('edit_post', $book_id)) {
        return false;
    }

    if (is_user_logged_in() && !mwp_reads_book_requires_coder($book_id)) {
        return true;
    }

    return mwp_reads_user_has_book_access($book_id);
}

function mwp_reads_book_badges_html(int $book_id): string {
    $price      = mwp_reads_book_price($book_id);
    $is_preview = mwp_reads_is_book_preview($book_id);

    if ($price > 0 || !$is_preview) {
        return '';
    }

    return '<div class="reads-book-badges"><span class="reads-badge reads-badge--preview">Preview Edition · In Progress</span></div>';
}

function mwp_reads_truncate_html_words(string $html, int $max_words = 560): string {
    $tokens     = preg_split('/(<[^>]+>|\s+)/u', $html, -1, PREG_SPLIT_DELIM_CAPTURE | PREG_SPLIT_NO_EMPTY);
    if (!is_array($tokens)) {
        return wp_trim_words(wp_strip_all_tags($html), $max_words, '…');
    }

    $out        = '';
    $word_count = 0;
    foreach ($tokens as $token) {
        if ('<' === ($token[0] ?? '')) {
            $out .= $token;
            continue;
        }
        if ('' === trim($token)) {
            $out .= $token;
            continue;
        }
        $word_count++;
        if ($word_count > $max_words) {
            break;
        }
        $out .= $token;
    }

    return force_balance_tags($out);
}

function mwp_reads_paywall_cta_html(int $book_id): string {
    $book_title         = get_the_title($book_id);
    $price              = mwp_reads_book_price($book_id);
    $currency           = mwp_reads_book_currency($book_id);
    $price_text         = mwp_reads_format_price($price, $currency);
    $is_preview         = mwp_reads_is_book_preview($book_id);
    $exclude_membership = mwp_reads_book_excludes_membership($book_id);
    $requires_coder     = mwp_reads_book_requires_coder($book_id);
    if ($requires_coder) {
        $copy = 'This course book requires signing in to Modern Techstack with a Coder (GitHub) account and purchasing entitlement via Stripe.';
    } elseif ($is_preview) {
        $copy = 'This book is currently in preview while it is being written. Buy access now to read all available chapters and receive every future chapter automatically.';
    } else {
        $copy = 'Buy single-book access to read every chapter online and download the EPUB and PDF editions.';
    }

    ob_start();
    ?>
    <section class="reads-paywall-cta" aria-label="Book access">
      <?php if ($is_preview && $price <= 0) : ?>
        <span class="reads-badge reads-badge--preview">Preview Edition · In Progress</span>
      <?php endif; ?>
      <h2 class="reads-paywall-cta__title">Continue reading <?php echo esc_html($book_title); ?></h2>
      <p class="reads-paywall-cta__copy"><?php echo esc_html($copy); ?></p>
      <div class="reads-paywall-cta__actions">
        <a class="reads-btn" href="<?php echo esc_url(mwp_reads_checkout_url($book_id)); ?>">Buy this book · <?php echo esc_html($price_text); ?></a>
        <?php if (!$exclude_membership) : ?>
          <a class="reads-btn reads-btn--secondary" href="<?php echo esc_url(mwp_reads_pro_url($book_id)); ?>">Unlock all books with Membership</a>
        <?php endif; ?>
      </div>
    </section>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
}

add_filter('the_content', static function (string $content): string {
    if (!is_singular('chapter') || !in_the_loop() || !is_main_query()) {
        return $content;
    }

    $chapter_id = get_queried_object_id();
    $book_id    = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    if ($book_id <= 0 || mwp_reads_user_has_book_access($book_id)) {
        return $content;
    }

    if (mwp_reads_book_requires_coder($book_id) || mwp_reads_book_excludes_membership($book_id)) {
        return mwp_reads_paywall_cta_html($book_id);
    }

    $excerpt = mwp_reads_truncate_html_words($content, 560);
    return '<div class="reads-paywall-excerpt">' . $excerpt . '</div>' . mwp_reads_paywall_cta_html($book_id);
}, 20);

add_shortcode('mwp_reads_footer', static function (): string {
    $site_host       = (string) wp_parse_url(home_url('/'), PHP_URL_HOST);
    $is_local        = in_array($site_host, ['localhost', '127.0.0.1'], true);
    $ecosystem_links = [
        [
            'label' => 'Modern WordPress',
            'url'   => $is_local ? 'http://localhost:8080/' : 'https://modern-wordpress.pro/',
        ],
        [
            'label' => 'Modern Flash',
            'url'   => $is_local ? 'http://localhost:3830/' : 'https://modern-flash.pro/',
        ],
        [
            'label' => 'Modern Techstack',
            'url'   => $is_local ? 'http://localhost:3840/' : 'https://modern-techstack.pro/',
        ],
    ];

    $footer_books = get_posts([
        'post_type'           => 'book',
        'post_status'         => 'publish',
        'posts_per_page'      => 5,
        'orderby'             => 'date',
        'order'               => 'DESC',
        'no_found_rows'       => true,
        'ignore_sticky_posts' => true,
        'meta_query'          => [
            [
                'key'   => '_mwp_book_live',
                'value' => '1',
            ],
        ],
    ]);

    ob_start();
    ?>
    <footer class="reads-footer" role="contentinfo">
      <div class="reads-footer__inner">
        <div>
          <h2 class="reads-footer__heading">Community</h2>
          <ul class="reads-footer__links">
            <li><a href="/readers/">Readers</a></li>
            <li><a href="/authors/">Authors</a></li>
            <li><a href="/membership/">Membership</a></li>
            <li><a href="/e-reader/">E-Reader</a></li>
            <li><a href="/how-it-works/">How It Works</a></li>
            <li><a href="/upload/">Upload</a></li>
          </ul>
        </div>
        <div>
          <h2 class="reads-footer__heading">Books</h2>
          <ul class="reads-footer__links">
            <?php foreach ($footer_books as $f_book) : ?>
              <li><a href="<?php echo esc_url(get_permalink($f_book->ID)); ?>"><?php echo esc_html(get_the_title($f_book->ID)); ?></a></li>
            <?php endforeach; ?>
          </ul>
        </div>
        <div>
          <h2 class="reads-footer__heading">Ecosystem</h2>
          <ul class="reads-footer__links">
            <?php foreach ($ecosystem_links as $item) : ?>
              <li><a href="<?php echo esc_url($item['url']); ?>"><?php echo esc_html($item['label']); ?></a></li>
            <?php endforeach; ?>
          </ul>
        </div>
      </div>
      <div class="reads-footer__legal">
        <a class="reads-footer__brand" href="<?php echo esc_url(home_url('/')); ?>">
          <svg width="30" height="26" viewBox="20 24 60 52" fill="none" aria-hidden="true" focusable="false" style="display:block;flex-shrink:0;">
            <g transform="translate(23.3334, 28.6668)" fill="currentColor">
              <path d="M0,0 L14.66685,0 C20.53359,0 25.33365,4.80006 25.33365,10.6668 L25.33365,42.6672 C22.40028,41.06718 18.6669,40.0005 14.66685,40.0005 L0,40.0005 L0,0 Z"/>
              <path d="M53.334,0 L38.66715,0 C32.80041,0 28.00035,4.80006 28.00035,10.6668 L28.00035,42.6672 C30.93372,41.06718 34.6671,40.0005 38.66715,40.0005 L53.334,40.0005 L53.334,0 Z"/>
            </g>
          </svg>
          <span><?php echo esc_html(get_bloginfo('name') ?: 'Modern Publishing'); ?></span>
        </a>
        <span class="reads-footer__tagline">Code is Free.</span>
        <a href="/government-standard/" aria-label="Government Standard: Compliant" style="display:inline-flex;align-items:center;"><img src="<?php echo esc_url(mwp_reads_asset_url('images/government-standard-badge.svg')); ?>" width="215" height="20" alt="government standard: compliant" decoding="async" style="display:block;height:20px;width:auto;" /></a>
      </div>
    </footer>
    <?php
    $html = mwp_reads_clean_html((string) ob_get_clean());
    return (string) preg_replace('/>\s+</u', '><', $html);
});

add_filter('mwp_share_should_auto_inject', '__return_false');

add_filter('mwp_featured_image_fallback_enabled', static function (bool $enabled): bool {
    if (is_page(['upload', 'submit-book', 'how-it-works'])) {
        return false;
    }
    return $enabled;
});

add_action('template_redirect', static function (): void {
    $req_path = (string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    if ('/submit-book' === untrailingslashit($req_path)) {
        wp_safe_redirect(home_url('/upload/'), 301);
        exit;
    }
});

add_shortcode('mwp_reads_submit_manuscript', static function (): string {
    $js_rel  = 'assets/js/submit-manuscript.js';
    $js_path = get_theme_file_path($js_rel);
    $js_ver  = file_exists($js_path) ? (string) filemtime($js_path) : '1.0.0';

    wp_enqueue_script(
        'mwp-reads-submit-manuscript',
        get_theme_file_uri($js_rel),
        ['mwp-mts-account'],
        $js_ver,
        true
    );

    ob_start();
    ?>
    <style>
      .mwp-submit-gate,.mwp-submit-form,.mwp-submissions-history{margin-top:1.5rem}
      .mwp-submit-field{display:flex;flex-direction:column;gap:.4rem;margin-bottom:1rem}
      .mwp-submit-field label{font-weight:600;font-size:.9375rem}
      .mwp-submit-optional,.mwp-submit-muted{color:var(--wp--preset--color--muted,#64748b);font-weight:400}
      .mwp-submit-field input,.mwp-submit-field textarea{width:100%;padding:.65rem .8rem;border:1px solid #cbd5e1;border-radius:6px;font:inherit;background:#fff;color:#0f172a;box-sizing:border-box}
      .mwp-submit-upload{position:relative;display:flex;align-items:center;gap:.9rem;padding:1rem 1.1rem;border:1.5px dashed #cbd5e1;border-radius:10px;background:#f8fafc;cursor:pointer;transition:border-color .15s ease,background-color .15s ease,box-shadow .15s ease}
      .mwp-submit-upload:hover,.mwp-submit-upload:focus-within,.mwp-submit-upload.is-dragover{border-color:#3858e9;background:#eff6ff;box-shadow:0 0 0 3px rgba(56,88,233,.12)}
      .mwp-submit-upload.is-selected{border-style:solid;border-color:#3858e9;background:#f8faff}
      .mwp-submit-upload__input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0;padding:0}
      .mwp-submit-upload__icon{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:8px;background:#eff2ff;color:#3858e9;flex-shrink:0}
      .mwp-submit-upload__text{display:flex;flex-direction:column;gap:.15rem;min-width:0;flex:1}
      .mwp-submit-upload__text strong{font-size:.9375rem;font-weight:600;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .mwp-submit-upload__text span{font-size:.8125rem;color:#64748b}
      .mwp-submit-upload__cta{display:inline-flex;align-items:center;padding:.4rem .8rem;border-radius:6px;background:#fff;border:1px solid #cbd5e1;font-size:.8125rem;font-weight:600;color:#0f172a;flex-shrink:0}
      .mwp-submit-upload:hover .mwp-submit-upload__cta{border-color:#3858e9;color:#3858e9}
      .mwp-submit-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}
      .mwp-submit-actions{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:.75rem}
      .mwp-submit-btn{background:#0f172a;color:#fff;border:0;border-radius:6px;padding:.7rem 1.25rem;font:inherit;font-weight:600;cursor:pointer}
      .mwp-submit-btn:disabled{opacity:.6;cursor:not-allowed}
      .mwp-submit-link{font-weight:600;text-decoration:underline}
      .mwp-submit-progress{height:8px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin:.75rem 0}
      .mwp-submit-progress__bar{height:100%;background:#3858e9;transition:width .15s ease}
      .mwp-submit-feedback{margin:.5rem 0;font-size:.9375rem}
      .mwp-submit-feedback.is-error{color:#b91c1c}
      .mwp-submit-feedback.is-success{color:#15803d}
      .mwp-submit-banner{display:flex;align-items:flex-start;gap:.75rem;margin:1rem 0;padding:1rem 1.1rem;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a}
      .mwp-submit-banner[hidden]{display:none}
      .mwp-submit-banner__icon{flex-shrink:0;margin-top:.1rem}
      .mwp-submit-banner__body{display:flex;flex-direction:column;gap:.25rem;font-size:.9375rem;line-height:1.5}
      .mwp-submit-banner__body p{margin:0}
      .mwp-submit-banner--success{background:#f0fdf4;border-color:#86efac;color:#14532d}
      .mwp-submit-banner--success .mwp-submit-banner__icon{color:#16a34a}
      .mwp-submit-banner--error{background:#fef2f2;border-color:#fca5a5;color:#7f1d1d}
      .mwp-submit-banner--error .mwp-submit-banner__icon{color:#dc2626}
      .mwp-submit-banner--info{background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a}
      .mwp-submissions-history{padding-top:1.5rem;border-top:1px solid #e2e8f0}
      .mwp-submission-list{list-style:none;padding:0;margin:.75rem 0 0;display:grid;gap:.75rem}
      .mwp-submission-item{display:flex;flex-direction:column;gap:.65rem;padding:.85rem 1rem;border:1px solid #e2e8f0;border-radius:8px}
      .mwp-submission-item__top{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap}
      .mwp-pub-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem;margin-top:.25rem}
      .mwp-pub-card{position:relative;display:flex;flex-direction:column;gap:.35rem;padding:.9rem 1rem;border:1.5px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer;transition:border-color .15s ease,background-color .15s ease,box-shadow .15s ease}
      .mwp-pub-card:hover{border-color:#94a3b8}
      .mwp-pub-card.is-selected{border-color:#3858e9;background:#f8faff;box-shadow:0 0 0 3px rgba(56,88,233,.1)}
      .mwp-pub-card input[type="radio"]{position:absolute;opacity:0;pointer-events:none}
      .mwp-pub-card__title{font-weight:700;font-size:.9375rem;color:#0f172a;display:flex;align-items:center;justify-content:space-between;gap:.5rem}
      .mwp-pub-card__tag{font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:.15rem .45rem;border-radius:999px;background:#eff2ff;color:#3858e9}
      .mwp-pub-card__desc{font-size:.8125rem;line-height:1.45;color:#475569;margin:0}
      .mwp-pub-subpanel{margin-top:.75rem;padding:1rem;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;display:grid;gap:.85rem}
      .mwp-pub-subpanel[hidden]{display:none}
      .mwp-pub-price-row{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}
      .mwp-pub-price-wrap{position:relative;display:inline-flex;align-items:center;width:140px}
      .mwp-pub-price-prefix{position:absolute;left:.75rem;font-weight:600;color:#475569;pointer-events:none}
      .mwp-pub-price-wrap input{padding-left:1.65rem!important;font-weight:600}
      .mwp-pub-royalty{font-size:.875rem;color:#334155;line-height:1.4}
      .mwp-pub-pro-check{display:flex;align-items:flex-start;gap:.6rem;cursor:pointer;font-size:.875rem;line-height:1.45;color:#1e293b}
      .mwp-pub-pro-check input[type="checkbox"]{width:auto;margin:.2rem 0 0;flex-shrink:0;cursor:pointer}
      .mwp-submission-actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap}
      .mwp-submission-delete-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;background:#fff;color:#b91c1c;border:1px solid #fecaca;border-radius:6px;cursor:pointer;transition:background-color .15s ease,border-color .15s ease,color .15s ease}
      .mwp-submission-delete-btn:hover{background:#fef2f2;border-color:#fca5a5;color:#991b1b}
      .mwp-submission-delete-btn:focus-visible{outline:2px solid #b91c1c;outline-offset:2px}
      .mwp-submission-delete-btn:disabled{opacity:.55;cursor:not-allowed}
      .mwp-confirm-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:1rem}
      .mwp-confirm-dialog{width:100%;max-width:440px;background:#fff;border-radius:10px;padding:1.5rem;box-shadow:0 20px 45px rgba(15,23,42,.22);border:1px solid #e2e8f0}
      .mwp-confirm-dialog h2{margin:0 0 .5rem;font-size:1.125rem;color:#0f172a}
      .mwp-confirm-dialog p{margin:0 0 1.25rem;font-size:.9375rem;line-height:1.55;color:#475569}
      .mwp-confirm-dialog__actions{display:flex;justify-content:flex-end;gap:.65rem;flex-wrap:wrap}
      .mwp-confirm-cancel{background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;padding:.55rem 1rem;font:inherit;font-size:.875rem;font-weight:600;cursor:pointer}
      .mwp-confirm-danger{display:inline-flex;align-items:center;gap:.45rem;background:#b91c1c;color:#fff;border:0;border-radius:6px;padding:.55rem 1rem;font:inherit;font-size:.875rem;font-weight:600;cursor:pointer}
      .mwp-confirm-danger:disabled{opacity:.6;cursor:not-allowed}
      .mwp-submission-item__main{display:flex;flex-direction:column;gap:.2rem}
      .mwp-submission-item__subtitle{font-size:.875rem;color:#334155}
      .mwp-submission-item__meta{font-size:.8125rem;color:#64748b}
      .mwp-submission-item__file{font-size:.8125rem;color:#475569}
      .mwp-submission-item__pitch{margin:0;padding:.6rem .75rem;border-left:2px solid #cbd5e1;background:#f8fafc;border-radius:0 6px 6px 0;font-size:.875rem;line-height:1.5;color:#334155;white-space:pre-wrap}
      .mwp-submission-emails{display:flex;flex-direction:column;gap:.45rem;padding-top:.6rem;border-top:1px solid #e2e8f0}
      .mwp-submission-emails__label{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#64748b}
      .mwp-submission-emails__list{list-style:none;padding:0;margin:0;display:grid;gap:.5rem}
      .mwp-submission-email{padding:.6rem .75rem;border:1px solid #e2e8f0;border-radius:6px;background:#f8fafc}
      .mwp-submission-email__head{display:flex;justify-content:space-between;align-items:baseline;gap:.75rem;flex-wrap:wrap;font-size:.875rem;color:#0f172a}
      .mwp-submission-email__date{font-size:.75rem;color:#64748b}
      .mwp-submission-email__body{margin:.35rem 0 0;font-size:.8125rem;line-height:1.5;color:#334155;white-space:pre-wrap}
      .mwp-submission-status{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:.25rem .6rem;border-radius:999px;background:#f1f5f9;color:#334155}
      .mwp-submission-status--agreed,.mwp-submission-status--published{background:#dcfce7;color:#166534}
      .mwp-submission-status--declined{background:#fee2e2;color:#991b1b}
    </style>
    <div id="mwp-submit-manuscript">
      <p class="mwp-submit-muted">Loading submission portal...</p>
    </div>
    <?php
    return (string) ob_get_clean();
});

/**
 * Return the 6 recommended Amazon e-reader devices ordered from lowest price up.
 *
 * @return array<string, array<string, mixed>>
 */
function mwp_reads_e_reader_catalog(): array {
    return [
        'pocketbook-basic-lux-4' => [
            'slug'    => 'pocketbook-basic-lux-4',
            'badge'   => 'Lowest Price',
            'title'   => 'PocketBook Basic Lux 4',
            'spec'    => '6" E Ink Carta · Frontlight · Physical buttons · 8 GB + SD',
            'summary' => 'The absolute minimum you want for reading books away from a phone or laptop. Real E-Ink paper contrast, physical page buttons, and native EPUB support.',
            'query'   => 'PocketBook+Basic+Lux+4',
            'prices'  => ['uk' => '£89.99', 'us' => '$99.00', 'ca' => 'CA$129.00', 'au' => 'A$169.00', 'de' => '€99.00', 'fr' => '€99.00', 'es' => '€99.00', 'it' => '€99.00', 'nl' => '€99.00', 'jp' => '¥16,800', 'in' => '₹9,499'],
            'specs'   => [
                'Display'      => '6-inch E Ink Carta (758 × 1024, 212 ppi)',
                'Lighting'     => 'Integrated frontlight',
                'Controls'     => 'Touchscreen + 4 physical front buttons',
                'Storage'      => '8 GB internal + microSD card slot (up to 32 GB)',
                'Connectivity' => 'Wi-Fi + USB-C',
                'Waterproof'   => 'No',
                'Weight'       => '155 g',
                'Formats'      => 'EPUB, PDF, MOBI, FB2, TXT, DjVu (25 formats natively)',
            ],
            'why'     => 'If you simply want to get off your phone and read Modern Publishing books on genuine E-Ink without paying for extras you do not need, the Basic Lux 4 is the cleanest entry point.',
            'loading' => 'Download any DRM-free EPUB or PDF from your Modern Publishing account and copy it over USB-C, microSD, or Send-to-PocketBook email.',
            'pros'    => [
                'Lowest cost of entry for a reputable E-Ink reader',
                'Physical page-turn buttons along the bottom chin',
                'Opens DRM-free EPUB and PDF files natively with zero conversion',
                'Featherweight 155 g body that fits easily in a coat pocket',
            ],
            'tradeoffs' => [
                '212 ppi screen is slightly softer than 300 ppi models',
                'Cool-only frontlight (no warm amber night tint) and not waterproof',
            ],
        ],
        'amazon-kindle' => [
            'slug'    => 'amazon-kindle',
            'badge'   => 'Lowest-Priced Kindle',
            'title'   => 'Amazon Kindle (16 GB)',
            'spec'    => '6" 300 ppi E Ink · Frontlight · 16 GB · Weeks of battery',
            'summary' => 'The entry-level Kindle from Amazon: crisp 300 ppi text, compact frame, and effortless wireless delivery via Send to Kindle.',
            'query'   => 'Amazon+Kindle+16GB+2024',
            'prices'  => ['uk' => '£94.99', 'us' => '$109.99', 'ca' => 'CA$144.99', 'au' => 'A$199.00', 'de' => '€109.99', 'fr' => '€109.99', 'es' => '€109.99', 'it' => '€109.99', 'nl' => '€109.99', 'jp' => '¥19,980', 'in' => '₹9,999'],
            'specs'   => [
                'Display'      => '6-inch 300 ppi glare-free E Ink',
                'Lighting'     => 'Adjustable frontlight (4 LEDs)',
                'Controls'     => 'Touchscreen',
                'Storage'      => '16 GB internal',
                'Connectivity' => 'Wi-Fi + USB-C',
                'Waterproof'   => 'No',
                'Weight'       => '158 g',
                'Formats'      => 'Kindle format, EPUB via Send to Kindle, PDF',
            ],
            'why'     => 'The lowest-priced Kindle gives you sharp 300 ppi typography and Amazon’s reliable Send to Kindle email and web uploader for Modern Publishing EPUBs.',
            'loading' => 'Download the DRM-free EPUB from Modern Publishing and drop it into Amazon’s Send to Kindle page or email it to your Kindle address.',
            'pros'    => [
                'Sharp 300 ppi screen at an entry-level price',
                '16 GB holds thousands of books',
                'Compact, light, and widely available on every Amazon store',
            ],
            'tradeoffs' => [
                'No warm light adjustment and not waterproof',
                'Requires Send to Kindle or USB transfer for EPUBs rather than direct drag-and-drop',
            ],
        ],
        'pocketbook-verse' => [
            'slug'    => 'pocketbook-verse',
            'badge'   => 'Open-Format + Buttons',
            'title'   => 'PocketBook Verse (8 GB + SD)',
            'spec'    => '6" E Ink Carta · SMARTlight warm/cool · Physical buttons',
            'summary' => 'Adds warm SMARTlight for evening reading and a refined two-tone chassis while keeping physical page buttons and open EPUB support.',
            'query'   => 'PocketBook+Verse+e-reader',
            'prices'  => ['uk' => '£119.00', 'us' => '$129.00', 'ca' => 'CA$169.00', 'au' => 'A$229.00', 'de' => '€129.00', 'fr' => '€129.00', 'es' => '€129.00', 'it' => '€129.00', 'nl' => '€129.00', 'jp' => '¥21,800', 'in' => '₹13,999'],
            'specs'   => [
                'Display'      => '6-inch E Ink Carta (758 × 1024, 212 ppi)',
                'Lighting'     => 'SMARTlight (adjustable warm + cool frontlight)',
                'Controls'     => 'Touchscreen + 4 physical front buttons',
                'Storage'      => '8 GB internal + microSD card slot (up to 128 GB)',
                'Connectivity' => 'Wi-Fi + USB-C',
                'Waterproof'   => 'No',
                'Weight'       => '182 g',
                'Formats'      => 'EPUB, PDF, AZW, MOBI, CBZ, CBR (25 formats natively)',
            ],
            'why'     => 'A step up from the Basic Lux 4 if you read at night and want warm amber lighting alongside tactile page buttons and zero ecosystem lock-in.',
            'loading' => 'Copy Modern Publishing EPUB or PDF files over USB-C, microSD, PocketBook Cloud, or Send-to-PocketBook email.',
            'pros'    => [
                'Warm and cool SMARTlight reduces eye strain in bed',
                'Physical page buttons plus microSD expansion',
                'Zero account lock-in and native EPUB/PDF handling',
            ],
            'tradeoffs' => [
                '212 ppi resolution rather than 300 ppi',
                'Not waterproof',
            ],
        ],
        'kobo-clara-bw' => [
            'slug'    => 'kobo-clara-bw',
            'badge'   => 'Lowest-Priced Kobo',
            'title'   => 'Kobo Clara BW (16 GB)',
            'spec'    => '6" Carta 1300 (300 ppi) · Warm light · IPX8 waterproof',
            'summary' => 'The lowest-priced Kobo combines a crisp E Ink Carta 1300 screen, ComfortLight PRO warm lighting, waterproofing, and native EPUB support.',
            'query'   => 'Kobo+Clara+BW',
            'prices'  => ['uk' => '£129.99', 'us' => '$139.99', 'ca' => 'CA$159.99', 'au' => 'A$239.00', 'de' => '€139.99', 'fr' => '€139.99', 'es' => '€139.99', 'it' => '€139.99', 'nl' => '€139.99', 'jp' => '¥20,980', 'in' => '₹14,999'],
            'specs'   => [
                'Display'      => '6-inch E Ink Carta 1300 (1072 × 1448, 300 ppi)',
                'Lighting'     => 'ComfortLight PRO (brightness + warm colour temperature)',
                'Controls'     => 'Touchscreen',
                'Storage'      => '16 GB internal',
                'Connectivity' => 'Wi-Fi + Bluetooth + USB-C',
                'Waterproof'   => 'IPX8 (up to 2 metres for 60 minutes)',
                'Weight'       => '174 g',
                'Formats'      => 'EPUB, EPUB3, FlePub, PDF, MOBI, CBZ, CBR',
            ],
            'why'     => 'For many readers, the Clara BW is the sweet spot: native EPUB support without conversion, a top-tier 300 ppi Carta 1300 panel, warm light, and full waterproofing.',
            'loading' => 'Plug into your computer via USB-C and drag Modern Publishing EPUB files straight onto the Kobo drive, or sync via Pocket/Calibre.',
            'pros'    => [
                'New-generation E Ink Carta 1300 gives noticeably darker blacks and faster page turns',
                'IPX8 waterproof and repairable design',
                'Native EPUB3 support matches Modern Publishing editions cleanly',
            ],
            'tradeoffs' => [
                'No physical page-turn buttons',
                'No microSD slot (16 GB fixed internal storage)',
            ],
        ],
        'kindle-paperwhite' => [
            'slug'    => 'kindle-paperwhite',
            'badge'   => 'Step-Up Kindle',
            'title'   => 'Kindle Paperwhite (16 GB)',
            'spec'    => '7" 300 ppi flush display · Warm light · IPX8 waterproof',
            'summary' => 'Amazon’s most popular step-up reader: a larger 7-inch flush-front screen, adjustable warm light, waterproofing, and up to 12 weeks of battery.',
            'query'   => 'Kindle+Paperwhite+16GB',
            'prices'  => ['uk' => '£159.99', 'us' => '$159.99', 'ca' => 'CA$184.99', 'au' => 'A$299.00', 'de' => '€169.99', 'fr' => '€169.99', 'es' => '€169.99', 'it' => '€169.99', 'nl' => '€169.99', 'jp' => '¥27,980', 'in' => '₹16,999'],
            'specs'   => [
                'Display'      => '7-inch 300 ppi flush-front glare-free E Ink',
                'Lighting'     => 'Adjustable warm light + brightness',
                'Controls'     => 'Touchscreen',
                'Storage'      => '16 GB internal',
                'Connectivity' => 'Wi-Fi + USB-C',
                'Waterproof'   => 'IPX8 (up to 2 metres for 60 minutes)',
                'Weight'       => '211 g',
                'Formats'      => 'Kindle format, EPUB via Send to Kindle, PDF',
            ],
            'why'     => 'The extra inch of screen height fits noticeably more prose per page, making long non-fiction and classic novels feel closer to a trade paperback.',
            'loading' => 'Download the DRM-free EPUB from Modern Publishing and send it wirelessly using Amazon’s Send to Kindle web tool or email.',
            'pros'    => [
                '7-inch flush-front screen with rapid page turns',
                'Warm light and IPX8 waterproofing',
                'Up to 12 weeks of battery life per charge',
            ],
            'tradeoffs' => [
                'Costs more than entry 6-inch readers',
                'Requires Send to Kindle for EPUBs',
            ],
        ],
        'kobo-libra-colour' => [
            'slug'    => 'kobo-libra-colour',
            'badge'   => 'Colour & Buttons',
            'title'   => 'Kobo Libra Colour (32 GB)',
            'spec'    => '7" Kaleido 3 colour E Ink · Side grip buttons · IPX8 waterproof',
            'summary' => 'Asymmetric ergonomic grip with two physical page-turn buttons and a 7-inch colour E-Ink display that brings book covers and diagrams to life.',
            'query'   => 'Kobo+Libra+Colour',
            'prices'  => ['uk' => '£199.99', 'us' => '$219.99', 'ca' => 'CA$249.99', 'au' => 'A$359.00', 'de' => '€229.99', 'fr' => '€229.99', 'es' => '€229.99', 'it' => '€229.99', 'nl' => '€229.99', 'jp' => '¥34,800', 'in' => '₹22,999'],
            'specs'   => [
                'Display'      => '7-inch E Ink Kaleido 3 colour (300 ppi B&W / 150 ppi colour)',
                'Lighting'     => 'ComfortLight PRO (brightness + warm colour temperature)',
                'Controls'     => 'Touchscreen + 2 ergonomic page-turn buttons',
                'Storage'      => '32 GB internal',
                'Connectivity' => 'Wi-Fi + Bluetooth + USB-C + Google Drive / Dropbox',
                'Waterproof'   => 'IPX8 (up to 2 metres for 60 minutes)',
                'Weight'       => '199.5 g',
                'Formats'      => 'EPUB, EPUB3, FlePub, PDF, MOBI, CBZ, CBR',
            ],
            'why'     => 'Ideal if you read illustrated editions, technical manuals with diagrams, or simply want the comfort of an asymmetric grip with physical page buttons.',
            'loading' => 'Drag DRM-free EPUBs over USB-C, or drop them into your linked Google Drive or Dropbox folder to sync wirelessly.',
            'pros'    => [
                'Ergonomic side bezel with physical page-turn buttons and auto-rotate',
                'Colour E-Ink renders book covers, charts, and highlights in colour',
                '32 GB storage plus built-in Google Drive and Dropbox sync',
            ],
            'tradeoffs' => [
                'Colour filter layer makes the unlit background slightly darker than monochrome Carta 1300',
                'Highest price in this lineup',
            ],
        ],
    ];
}

/**
 * Render a brand-forward SVG lockup for a specific e-reader model.
 */
function mwp_reads_e_reader_svg(string $slug, int $width = 240, int $height = 110): string {
    $brands = [
        'pocketbook-basic-lux-4' => [
            'bg1'     => '#1E293B',
            'bg2'     => '#0F172A',
            'accent'  => '#38BDF8',
            'brand'   => 'PocketBook',
            'model'   => 'Basic Lux 4',
            'tagline' => '6" E Ink Carta · 155 g',
        ],
        'amazon-kindle' => [
            'bg1'     => '#232F3E',
            'bg2'     => '#131921',
            'accent'  => '#FF9900',
            'brand'   => 'amazon kindle',
            'model'   => 'Kindle 16 GB',
            'tagline' => '6" 300 ppi · Glare-Free',
        ],
        'pocketbook-verse' => [
            'bg1'     => '#292524',
            'bg2'     => '#1C1917',
            'accent'  => '#F59E0B',
            'brand'   => 'PocketBook',
            'model'   => 'Verse',
            'tagline' => 'SMARTlight · USB-C',
        ],
        'kobo-clara-bw' => [
            'bg1'     => '#0F172A',
            'bg2'     => '#1E3A5F',
            'accent'  => '#38BDF8',
            'brand'   => 'Rakuten kobo',
            'model'   => 'Clara BW',
            'tagline' => 'Carta 1300 · Waterproof',
        ],
        'kindle-paperwhite' => [
            'bg1'     => '#1E293B',
            'bg2'     => '#111827',
            'accent'  => '#FF9900',
            'brand'   => 'amazon kindle',
            'model'   => 'Paperwhite',
            'tagline' => '7" Flush · Warm Light',
        ],
        'kobo-libra-colour' => [
            'bg1'     => '#1E1B4B',
            'bg2'     => '#0F172A',
            'accent'  => '#F43F5E',
            'brand'   => 'Rakuten kobo',
            'model'   => 'Libra Colour',
            'tagline' => 'Kaleido 3 · Page Buttons',
        ],
    ];

    $cfg  = $brands[$slug] ?? $brands['kobo-libra-colour'];
    $grad = 'ereader-grad-' . preg_replace('/[^a-z0-9-]/', '', $slug);

    $extra = '';
    if (false !== strpos($slug, 'kindle')) {
        $extra = '<path d="M84 44 Q120 55 156 42" stroke="' . $cfg['accent'] . '" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M151 39 L158 41.5 L153 47" stroke="' . $cfg['accent'] . '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    } elseif ('kobo-libra-colour' === $slug) {
        $extra = '<circle cx="198" cy="24" r="4" fill="#38BDF8"/><circle cx="209" cy="24" r="4" fill="#FACC15"/><circle cx="220" cy="24" r="4" fill="#F43F5E"/>';
    }

    return sprintf(
        '<svg viewBox="0 0 240 110" width="%1$d" height="%2$d" style="width:100%%;height:auto;display:block;" fill="none" role="img" aria-label="%3$s">
          <defs>
            <linearGradient id="%4$s" x1="0" y1="0" x2="240" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%%" stop-color="%5$s"/>
              <stop offset="100%%" stop-color="%6$s"/>
            </linearGradient>
          </defs>
          <rect width="240" height="110" rx="6" fill="url(#%4$s)"/>
          <rect x="0" y="0" width="240" height="4" fill="%7$s"/>
          <text x="20" y="34" fill="%7$s" font-size="11" font-weight="800" font-family="system-ui, -apple-system, sans-serif" letter-spacing="0.08em" text-transform="uppercase">%8$s</text>
          %9$s
          <text x="20" y="68" fill="#FFFFFF" font-size="22" font-weight="700" font-family="Georgia, serif">%10$s</text>
          <text x="20" y="90" fill="#CBD5E1" font-size="10.5" font-weight="600" font-family="system-ui, -apple-system, sans-serif">%11$s</text>
        </svg>',
        $width,
        $height,
        esc_attr($cfg['brand'] . ' ' . $cfg['model']),
        esc_attr($grad),
        esc_attr($cfg['bg1']),
        esc_attr($cfg['bg2']),
        esc_attr($cfg['accent']),
        esc_html(strtoupper($cfg['brand'])),
        $extra,
        esc_html($cfg['model']),
        esc_html($cfg['tagline'])
    );
}

/**
 * Return supported Amazon storefronts keyed by short code.
 *
 * @return array<string, array{key: string, domain: string, label: string, currency: string, symbol: string}>
 */
function mwp_reads_amazon_stores(): array {
    return [
        'uk' => ['key' => 'uk', 'domain' => 'amazon.co.uk', 'ebay' => 'ebay.co.uk', 'backmarket' => 'backmarket.co.uk/en-gb', 'label' => 'Amazon UK', 'currency' => 'GBP', 'symbol' => '£'],
        'us' => ['key' => 'us', 'domain' => 'amazon.com', 'ebay' => 'ebay.com', 'backmarket' => 'backmarket.com/en-us', 'label' => 'Amazon US', 'currency' => 'USD', 'symbol' => '$'],
        'ca' => ['key' => 'ca', 'domain' => 'amazon.ca', 'ebay' => 'ebay.ca', 'backmarket' => 'backmarket.com/en-us', 'label' => 'Amazon Canada', 'currency' => 'CAD', 'symbol' => 'CA$'],
        'au' => ['key' => 'au', 'domain' => 'amazon.com.au', 'ebay' => 'ebay.com.au', 'backmarket' => 'backmarket.com/en-us', 'label' => 'Amazon Australia', 'currency' => 'AUD', 'symbol' => 'A$'],
        'de' => ['key' => 'de', 'domain' => 'amazon.de', 'ebay' => 'ebay.de', 'backmarket' => 'backmarket.de/de-de', 'label' => 'Amazon Germany', 'currency' => 'EUR', 'symbol' => '€'],
        'fr' => ['key' => 'fr', 'domain' => 'amazon.fr', 'ebay' => 'ebay.fr', 'backmarket' => 'backmarket.fr/fr-fr', 'label' => 'Amazon France', 'currency' => 'EUR', 'symbol' => '€'],
        'es' => ['key' => 'es', 'domain' => 'amazon.es', 'ebay' => 'ebay.es', 'backmarket' => 'backmarket.es/es-es', 'label' => 'Amazon Spain', 'currency' => 'EUR', 'symbol' => '€'],
        'it' => ['key' => 'it', 'domain' => 'amazon.it', 'ebay' => 'ebay.it', 'backmarket' => 'backmarket.it/it-it', 'label' => 'Amazon Italy', 'currency' => 'EUR', 'symbol' => '€'],
        'nl' => ['key' => 'nl', 'domain' => 'amazon.nl', 'ebay' => 'ebay.nl', 'backmarket' => 'backmarket.nl/nl-nl', 'label' => 'Amazon Netherlands', 'currency' => 'EUR', 'symbol' => '€'],
        'jp' => ['key' => 'jp', 'domain' => 'amazon.co.jp', 'ebay' => 'ebay.com', 'backmarket' => 'backmarket.com/en-us', 'label' => 'Amazon Japan', 'currency' => 'JPY', 'symbol' => '¥'],
        'in' => ['key' => 'in', 'domain' => 'amazon.in', 'ebay' => 'ebay.com', 'backmarket' => 'backmarket.com/en-us', 'label' => 'Amazon India', 'currency' => 'INR', 'symbol' => '₹'],
    ];
}

/**
 * Resolve default Amazon storefront metadata from request headers.
 *
 * @return array{key: string, domain: string, label: string, currency: string, symbol: string}
 */
function mwp_reads_detect_amazon_store(): array {
    $stores = mwp_reads_amazon_stores();

    $country = strtoupper(trim((string) ($_SERVER['HTTP_CF_IPCOUNTRY'] ?? $_SERVER['HTTP_X_COUNTRY_CODE'] ?? '')));
    $country_map = [
        'GB' => 'uk', 'UK' => 'uk', 'IE' => 'uk',
        'US' => 'us',
        'CA' => 'ca',
        'AU' => 'au', 'NZ' => 'au',
        'DE' => 'de', 'AT' => 'de', 'CH' => 'de',
        'FR' => 'fr', 'BE' => 'fr',
        'ES' => 'es',
        'IT' => 'it',
        'NL' => 'nl',
        'JP' => 'jp',
        'IN' => 'in',
    ];
    if ('' !== $country && isset($country_map[$country])) {
        return $stores[$country_map[$country]];
    }

    $accept = strtolower((string) ($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? ''));
    if (preg_match('/\b([a-z]{2})-([a-z]{2})\b/', $accept, $m)) {
        $region = strtoupper($m[2]);
        if (isset($country_map[$region])) {
            return $stores[$country_map[$region]];
        }
    }
    if (preg_match('/\b(de|fr|es|it|nl|ja)\b/', $accept, $m)) {
        $lang_map = ['de' => 'de', 'fr' => 'fr', 'es' => 'es', 'it' => 'it', 'nl' => 'nl', 'ja' => 'jp'];
        if (isset($lang_map[$m[1]])) {
            return $stores[$lang_map[$m[1]]];
        }
    }

    return $stores['uk'];
}

/**
 * Render the client-side Amazon storefront detector/switcher script.
 */
function mwp_reads_amazon_store_script(): string {
    $stores = [];
    foreach (mwp_reads_amazon_stores() as $key => $info) {
        $stores[$key] = [
            'domain'     => $info['domain'],
            'ebay'       => $info['ebay'],
            'backmarket' => $info['backmarket'],
            'label'      => $info['label'] . ' (' . $info['currency'] . ')',
            'currency'   => $info['currency'],
        ];
    }
    $stores_json = wp_json_encode($stores);

    ob_start();
    ?>
    <script>
    (function(){
      var root = document.querySelector('[data-amazon-readers]');
      if (!root) return;
      var stores = <?php echo $stores_json; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>;
      var selectEl = root.querySelector('[data-amazon-store-select]');
      var labelEl = root.querySelector('[data-amazon-store-label]');
      var cards = root.querySelectorAll('[data-amazon-card]');

      function detectStoreKey() {
        try {
          var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
          var tzMap = [
            [/^(europe\/london|europe\/belfast|europe\/dublin|europe\/guernsey|europe\/jersey|europe\/isle_of_man)/, 'uk'],
            [/^(america\/(new_york|chicago|denver|los_angeles|phoenix|anchorage|detroit)|pacific\/honolulu)/, 'us'],
            [/^(america\/(toronto|vancouver|montreal|edmonton|winnipeg|halifax|st_johns))/, 'ca'],
            [/^(australia\/|pacific\/auckland)/, 'au'],
            [/^(europe\/(berlin|vienna|zurich))/, 'de'],
            [/^(europe\/(paris|brussels))/, 'fr'],
            [/^(europe\/madrid)/, 'es'],
            [/^(europe\/rome)/, 'it'],
            [/^(europe\/amsterdam)/, 'nl'],
            [/^(asia\/tokyo)/, 'jp'],
            [/^(asia\/kolkata|asia\/calcutta)/, 'in']
          ];
          for (var i = 0; i < tzMap.length; i += 1) {
            if (tzMap[i][0].test(tz)) return tzMap[i][1];
          }
        } catch (e) {}

        var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).slice(0, 3);
        var regionMap = { GB:'uk', UK:'uk', IE:'uk', US:'us', CA:'ca', AU:'au', NZ:'au', DE:'de', AT:'de', CH:'de', FR:'fr', BE:'fr', ES:'es', IT:'it', NL:'nl', JP:'jp', IN:'in' };
        var langMap = { de:'de', fr:'fr', es:'es', it:'it', nl:'nl', ja:'jp' };
        for (var j = 0; j < langs.length; j += 1) {
          var parts = String(langs[j] || '').split(/[-_]/);
          if (parts[1] && regionMap[parts[1].toUpperCase()]) return regionMap[parts[1].toUpperCase()];
          if (parts[0] && langMap[parts[0].toLowerCase()]) return langMap[parts[0].toLowerCase()];
        }
        return root.getAttribute('data-default-store') || 'uk';
      }

      function applyStore(key) {
        var s = stores[key] || stores.uk;
        if (selectEl && selectEl.value !== key) selectEl.value = key;
        if (labelEl) labelEl.textContent = s.label;
        for (var i = 0; i < cards.length; i += 1) {
          var card = cards[i];
          var query = card.getAttribute('data-query') || '';
          var prices = {};
          try { prices = JSON.parse(card.getAttribute('data-prices') || '{}'); } catch (e) {}
          var est = prices[key] ? prices[key] : '';
          var priceEl = card.querySelector('[data-amazon-price]');
          var btnPriceEl = card.querySelector('[data-amazon-btn-price]');
          var linkEl = card.querySelector('[data-amazon-link]');
          var ebayEl = card.querySelector('[data-ebay-link]');
          var bmEl = card.querySelector('[data-backmarket-link]');
          if (priceEl && est) priceEl.textContent = est;
          if (btnPriceEl && est) btnPriceEl.textContent = est;
          if (linkEl) linkEl.href = 'https://www.' + s.domain + '/s?k=' + query;
          if (ebayEl) ebayEl.href = 'https://www.' + (s.ebay || 'ebay.co.uk') + '/sch/i.html?_nkw=' + query;
          if (bmEl) bmEl.href = 'https://www.' + (s.backmarket || 'backmarket.co.uk/en-gb') + '/search?q=' + query;
        }
      }

      applyStore(detectStoreKey());
      if (selectEl) {
        selectEl.addEventListener('change', function () {
          applyStore(selectEl.value);
        });
      }
    })();
    </script>
    <?php
    return (string) ob_get_clean();
}

/**
 * Render the 6-product Amazon e-reader recommendation grid with store matching.
 */
add_shortcode('mwp_reads_amazon_readers', static function (): string {
    $store   = mwp_reads_detect_amazon_store();
    $catalog = mwp_reads_e_reader_catalog();

    ob_start();
    ?>
    <div class="reads-amazon-wrap" data-amazon-readers data-default-store="<?php echo esc_attr($store['key']); ?>">
      <div class="reads-amazon-grid">
        <?php foreach ($catalog as $item) :
            $url            = 'https://www.' . $store['domain'] . '/s?k=' . $item['query'];
            $ebay_url       = 'https://www.' . $store['ebay'] . '/sch/i.html?_nkw=' . $item['query'];
            $backmarket_url = 'https://www.' . $store['backmarket'] . '/search?q=' . $item['query'];
            $price          = $item['prices'][$store['key']] ?? $item['prices']['uk'];
            $prices_attr    = wp_json_encode($item['prices']);
            $detail_url     = home_url('/e-reader/' . $item['slug'] . '/');
        ?>
        <article class="reads-amazon-card" data-amazon-card data-query="<?php echo esc_attr($item['query']); ?>" data-prices="<?php echo esc_attr((string) $prices_attr); ?>">
          <div class="reads-amazon-card__top">
            <span class="reads-amazon-card__badge"><?php echo esc_html($item['badge']); ?></span>
            <span class="reads-amazon-card__price" data-amazon-price><?php echo esc_html($price); ?></span>
          </div>
          <div class="reads-amazon-card__device" aria-hidden="true">
            <?php echo mwp_reads_e_reader_svg($item['slug']); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
          </div>
          <h2 class="reads-amazon-card__title"><a href="<?php echo esc_url($detail_url); ?>"><?php echo esc_html($item['title']); ?></a></h2>
          <p class="reads-amazon-card__spec"><?php echo esc_html($item['spec']); ?></p>
          <div class="reads-amazon-card__actions">
            <a class="reads-amazon-card__cta" data-amazon-link href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer">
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
        </article>
        <?php endforeach; ?>
      </div>
    </div>
    <?php echo mwp_reads_amazon_store_script(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    <?php
    return (string) ob_get_clean();
});
