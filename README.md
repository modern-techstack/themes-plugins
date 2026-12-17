# Modern WordPress (`themes-plugins`)

Starter repository for building a **Modern WordPress** site from scratch with Docker, Full Site Editing (`mwp_baseline`), PSR-4 plugins, and an AI-ready agentic control surface (`AGENTS.md`).

## Requirements

- [Docker](https://docs.docker.com/get-docker/) (Docker Desktop or Docker Engine with `docker compose`)
- [Git](https://git-scm.com/)
- A free account at [modern-techstack.pro](https://modern-techstack.pro/account) for your API key

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/modern-techstack/themes-plugins.git
cd themes-plugins
```

### 2. Connect your AI tool to the Agentic Control Surface

Open this folder in your coding tool so it reads [`AGENTS.md`](AGENTS.md):

- **Google Antigravity**: Open the `themes-plugins` folder; `AGENTS.md` is loaded automatically.
- **Claude Code**: Run `claude` inside `themes-plugins/` (or point it at `AGENTS.md`).
- **Codex CLI**: Run `codex` inside `themes-plugins/`; `AGENTS.md` is loaded automatically.
- **Cursor / Windsurf**: Open `themes-plugins/` and reference `@AGENTS.md` in your prompt.

### 3. Boot WordPress

Run the bootstrap script (or ask your AI agent to run it):

```bash
./bin/up
```

Docker will start WordPress (`6.7`, PHP `8.2`), MariaDB (`10.11`), and Mailpit, install WordPress, activate `mwp_baseline` and the core plugins, and seed starter content explaining how to use the site.

### 4. Log in and add your API key

- **Site**: `http://localhost:8080`
- **WP-Admin**: `http://localhost:8080/wp-admin`
- **Username**: `admin`
- **Password**: `admin` (configurable in `.env`)

To activate the Modern WordPress plugin suite:

1. Create a free account at [modern-techstack.pro/account](https://modern-techstack.pro/account).
2. Copy your `mwp_live_...` API key.
3. Paste it into **WP-Admin -> Modern Tech -> API Key** (or set `MWP_API_KEY=` in `.env`).

---

## Contents

### Themes (`themes/`)
- `mwp_baseline`: Primary Full Site Editing (FSE) block theme.
- `mwp_brutalist`: High-contrast brutalist FSE block theme.
- `mwp_govmint`: GOV.UK Design System FSE block theme.
- `mwp_reads`: Reading-focused FSE block theme.
- `mpw_wordpress`: Classic/hybrid reference theme.

### Plugins (`plugins/`)
- `mwp-core`: Core settings, `modern-techstack.pro` API key validation, mail, and SVG helpers.
- `mwp-agentic-browsing`: Machine discovery endpoints (`/llms.txt`, markdown feeds) and WebMCP tools.
- `mp-svg-sanitiser`: Strict XML/DOM allowlist sanitiser for Media Library SVG uploads.
- `mwp-pwa`: Progressive Web App manifest and service worker support.
- `mwp-share`: Social and direct sharing controls.
- `mwp-lingua`: Multilingual content and translation support.
- `mwp-flash`: Flash stage and MovieClip integration.
- `mwp-multiplayer`: Multiplayer presence and collaboration features.
- `mwp-publishing`: Book and editorial publishing support.
- `mwp-reader`: Reader view and formatting support.

---

## Local Verification (Optional)

If you have PHP 8.2+ and Composer installed locally:

```bash
composer install
composer run lint
composer run analyse
composer test
```

## Licence

GPL-2.0-or-later.
