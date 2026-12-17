# Modern WordPress Starter: Agentic Control Surface

This file is the operational contract for AI coding agents working in `modern-techstack/themes-plugins`.

## 1. Environment & Commands

- **Start local WordPress (Docker)**: `./bin/up`
  - Creates `.env` from `.env.example` if missing.
  - Starts `wordpress:6.7-php8.2-apache`, `mariadb:10.11`, and `mailpit`.
  - Installs WordPress, activates `mwp_baseline` and core plugins, and runs `./bin/seed`.
- **Re-run starter content seeder**: `./bin/seed`
- **Run WP-CLI**: `docker compose run --rm --no-deps wp-cli wp <command>`
- **Stop containers**: `docker compose down`
- **Reset database and WordPress volume**: `docker compose down -v && ./bin/up`
- **PHP checks** (when Composer is installed locally):
  - `composer run lint` (PHPCS / WPCS)
  - `composer run analyse` (PHPStan)
  - `composer test` (PHPUnit)

## 2. Repository Layout

- `compose.yaml`: Local Docker stack (`wordpress`, `db`, `wp-cli`, `mailpit`).
- `bin/up` and `bin/seed`: Zero-config bootstrap and idempotent starter content.
- `themes/mwp_baseline/`: Default Full Site Editing (FSE) block theme (`theme.json`, `templates/`, `parts/`, `patterns/`, `styles/`).
- `plugins/mwp-core/`: Core settings, `modern-techstack.pro` API key validation, mail, SVG helpers, and telemetry.
- `plugins/mwp-agentic-browsing/`: Machine discovery (`/llms.txt`), WebMCP tools, and markdown endpoints.
- `plugins/`: Additional modular PSR-4 plugins (`mp-svg-sanitiser`, `mwp-pwa`, `mwp-share`, `mwp-lingua`, `mwp-flash`, `mwp-multiplayer`, `mwp-publishing`, `mwp-reader`).
- `tests/`: PHPUnit unit tests.

## 3. Engineering Rules

1. **Strict British English** in all copy, comments, and documentation (*organise*, *colour*, *centre*, *licence*).
2. **No em-dashes (`—`)** anywhere in prose or docs. Use full stops, colons, semicolons, or commas.
3. **Modern PHP 8.2+**: Use `declare(strict_types=1);`, strict parameter/return types, and PSR-4 autoloading under `src/`.
4. **Block Theme Discipline**: Edit `themes/mwp_baseline/theme.json`, `templates/*.html`, and `parts/*.html` rather than adding legacy template overrides or ad-hoc inline styles.
5. **Surgical Changes**: Locate, inspect, patch, and verify only the files relevant to the task. Run `composer run lint`, `composer run analyse`, and `composer test` after PHP changes.
