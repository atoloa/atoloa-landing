# Design System: Atoloa marketing site ("Tactical Sonar")

The public marketing site at **https://atoloa.com/** (English primary at `/`, global Chinese at `/zh/`, USD billing via Stripe) uses a **Pure Carbon Tactical Sonar** instrument aesthetic grounded in Atoloa's brand etymology (*Atoll* — a ring reef with a single outbound channel) and manta mark geometry (`static/images/atoloa-icon.svg`). It deliberately rejects generic dark-navy glassmorphism, multi-color gradient buttons/headlines, and bubbly SaaS shadows.

- **Pure carbon surfaces (`#07090d` / `#0a0d13` / `#0d1016` / `#121720`)** separated by sharp `1px` hairline grids (`#1f2735` / `#2e3a4e`) and `2–4px` instrument radii, with a beveled `.chamfer` closing panel echoing the manta mark.
- **High-contrast bone-white actions (`#f8fafc` on `#07090d`)** paired with hairline wire secondary buttons and electric sonar cyan (`#22d3ee`) telemetry markers.
- **Bathymetric Atoll Sonar motif**: top telemetry instrument rail, bracketed coordinate tags (`[ ATOLL PROTOCOL // ... ]`), and an interactive bathymetric sonar display showing blocked inbound scans and the single Northeast outbound channel.

## 1. Tokens (`assets/css/main.css` `:root`)

| Token | Value | Use |
|---|---|---|
| `--bg` / `--bg-alt` / `--rail-bg` | `#07090d` / `#0a0d13` / `#040608` | Pure carbon canvas, alternating bands, telemetry rail & footer |
| `--panel` / `--panel-2` / `--panel-3` | `#0d1016` / `#121720` / `#181f2c` | Matte carbon instrument panels, cards, active tabs |
| `--line` / `--line-2` / `--line-3` | `#1f2735` / `#2e3a4e` / `#43536e` | Hairline 1px grid boundaries and wire borders |
| `--ink` / `--ink-2` / `--ink-3` | `#f4f6f9` / `#9aa7ba` / `#64738a` | Headings / body / muted monospace metadata |
| `--bone` / `--bone-hover` | `#f8fafc` / `#e2e8f0` | Flat high-contrast primary actions (zero gradient fill) |
| `--cyan` | `#22d3ee` | Coordinates, active indicators, sonar beams, `.gradient-text` accent |
| `--emerald` | `#34d399` | Live/online status, passed health gates, Atoloa advantage callouts |
| `--amber` | `#f59e0b` | Incident IDs, TCP 443 DERP relay indicators, 180s watchdogs |
| `--coral` | `#f43f5e` | Dropped inbound probes and competitor failure callouts |

Radii: `2px / 2px / 3px / 4px`. Container `1240px`. Header `60px`. `color-scheme: dark`.

## 2. Typography

- Display: **Inter Tight** 600–800 (self-hosted, Latin subset; CJK falls back to system UI fonts).
- UI/body: **Inter** 400–600.
- Mono: **JetBrains Mono** 400–500 for telemetry rail, navigation, bracketed coordinates, buttons, plugin IDs, commands, specs, and pricing tables.
- `.gradient-text` renders as crisp sonar cyan (`#22d3ee`) — never a multi-color text gradient.

## 3. Core Homepage Architecture

1. **Top Telemetry Rail & Sticky Header (`header.html`)**: Live engineering spec rail (`INBOUND_PORTS: 0`, `DATA_PLANE: USERSPACE_WIREGUARD`, `FALLBACK: DERP_TCP_443`, `WATCHDOG: 180S_ROLLBACK`, `OFFLINE_SPOOL: 32_MIB`) above a pure-carbon monospace header.
2. **Hero (`home/hero.html`)**: Asymmetric split with 3 differentiator pillars (`Zero exposed ports`, `Zero bricked upgrades`, `One bill, not four`) and the interactive **Bathymetric Atoll Sonar** display (clickable SVG nodes + ARIA tablist using `hidden="until-found"`).
3. **01 // Field Stress Test (`home/incidents.html`)**: Four concrete production failure scenarios where single-purpose tools break and Atoloa holds.
4. **02 // One Agent · Six Built-In Plugins (`home/agent.html`)**: 2×3 plugin matrix (`plugin.wireguard`, `plugin.terminal`, `plugin.container`, `plugin.telemetry`, `plugin.logs`, `plugin.proxy`), copyable 1-command install box, 4 interface tiles, and a 4-tools-replaced strip.
5. **03 // Live Console Workbench (`home/workbench.html`)**: Interactive 4-tab workflow preview using `hidden="until-found"` and `beforematch` sync (Modern Web Guidance) so every tab stays crawlable and searchable.
6. **04 // Verifiable Zero Trust (`home/security.html`)**: 3×2 code-verifiable security matrix (`0 Inbound`, `90d Cert + CRL`, `Ciphertext Relays`, `PostgreSQL RLS`, `Mandatory MFA + Append-Only Audit`, `cosign + SBOM + AES-256-GCM`).
7. **05 // Transparent Pricing (`home/pricing.html`)**: Live USD **Fleet Cost Estimator** (`1–250 devices`) driven strictly by `data/pricing.json`, paired with the five horizontally aligned plan cards (`Free`, `Plus`, `Starter`, `Pro`, `Business`).
8. **FAQ (`components/faq.html`) & Chamfered Closing CTA (`components/cta.html`)**: Native exclusive `<details name="faq">` feeding `FAQPage` JSON-LD, followed by a `.cta-band.chamfer` command panel.

## 4. Progressive Enhancement & Crawlers

All copy is rendered into static HTML by Hugo for search engines and `/llms.txt` / `/llms-full.txt`. `assets/js/site.js` (fingerprinted, `defer`) adds only progressive enhancements: mobile nav toggle, copy-to-clipboard, accessible keyboard/searchable tabs (`hidden="until-found"` + `beforematch`) synced with Bathymetric Sonar SVG nodes, and the catalog-driven fleet cost slider.

## 5. Content & Truthfulness Rules

- **Claim only what ships** (in-development desktop/mobile apps are labelled honestly; advanced mesh port exports are labelled advanced; MCP AI Ops 32 tools and public reverse-proxy URLs reflect shipped production defaults).
- **No invented numbers**: every metric comes from code or `data/pricing.json` (`0` open ports, `32 MiB` spool, `180s` watchdog, `30s` telemetry, `90d` certs, `32` MCP tools, real USD plan limits).
- **Global-only site (`atoloa.com`, USD)**: no mainland China / `weave.yun` / CNY / WeChat / Alipay / DingTalk / Feishu references anywhere on the site.
- **No forbidden claims**: no "accelerator" / 加速 wording, no certifications not held (SOC 2 / ISO 27001), no "tamper-proof" audit, no MagicDNS, no exit nodes as an Atoloa feature, no third-party plugin marketplace, no custom-CNAME vanity proxy domains, no old brand names (Weave / 织云).
- **Responsive**: zero horizontal scroll on narrow mobile viewports in both English and Chinese.
