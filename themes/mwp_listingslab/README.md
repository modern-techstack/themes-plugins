# Listingslab (`mwp_listingslab`)

WordPress 6.7+ Full Site Editing theme for the **Listingslab** directory (`http://localhost:8085/`), powered by the `listing` custom post type (`inc/listing-fields.php`).

---

## Creating & Updating Listings

Listings are created and updated via [`modern-wordpress/bin/create-listing`](../../modern-wordpress/bin/create-listing) (or `make create-listing ARGS="..."` from `modern-wordpress/`).

### Featured Image Resolution Order

When creating a listing or refreshing its featured image, `create-listing` resolves the image in this order:

1. **Explicit override** (`--image=/path/or/url`) if supplied.
2. **Open Graph image** from the target website's `<head>`:
   * `meta[property="og:image:secure_url"]`
   * `meta[property="og:image"]`
   * `meta[property="og:image:url"]`
3. **Twitter Card image** fallback:
   * `meta[name="twitter:image"]`
   * `meta[name="twitter:image:src"]`
4. **Headless screenshot fallback**: If no valid `og:image` or `twitter:image` is found (or the download fails validation), `create-listing` falls back to a `1200×630` Playwright Chromium screenshot if available.

Downloaded images are validated (minimum 512 bytes, valid image magic bytes or `image/*` content type), imported into the `listingslab` Media Library via `wp media import`, and attached as `_thumbnail_id`. When refreshing an existing listing's image, the previous attachment is deleted cleanly.

---

## Usage Examples

### Create a new listing

```bash
cd modern-wordpress
./bin/create-listing \
  --url="https://example.com" \
  --title="Example Business" \
  --email="hello@example.com" \
  --country="United Kingdom" \
  --city="London" \
  --wp-version="6.4.3" \
  --theme="Divi" \
  --techstack="WordPress on Apache, Divi, jQuery" \
  --plugins="contact-form-7, wordpress-seo" \
  --excerpt="Short directory summary."
```

If `--title` is omitted on creation, `create-listing` uses the fetched page `<title>` (or hostname).

### Refresh a single listing's OG image

```bash
./bin/create-listing --id=29 --refresh-image
```

### Refresh OG images across all listings

```bash
./bin/create-listing --refresh-all-images
```

### List existing listings

```bash
./bin/create-listing --list
```

---

## Structured Listing Fields (`_listing_*`)

Defined in `inc/listing-fields.php` and exposed in both the classic wp-admin meta box and the WordPress REST API:

| Meta Key | CLI Flag | Type | Description |
| :--- | :--- | :--- | :--- |
| `_listing_website_url` | `--url` | `url` | Target WordPress site URL |
| `_listing_contact_email` | `--email` | `email` | Verified business contact email |
| `_listing_country` | `--country` | `text` | Country |
| `_listing_city` | `--city` | `text` | City or region |
| `_listing_wp_version` | `--wp-version` | `text` | Detected WordPress version |
| `_listing_theme_name` | `--theme` | `text` | Active theme name |
| `_listing_techstack` | `--techstack` | `textarea` | Detected stack summary |
| `_listing_plugins_detected` | `--plugins` | `textarea` | Detected plugins list |
| `_listing_outreach_status` | `--outreach-status` | `select` | `new`, `emailed`, `unlocked`, or `in_conversation` |
| `_listing_unlocked` | `--unlocked` | `checkbox` | Whether the full modernisation report is unlocked |
