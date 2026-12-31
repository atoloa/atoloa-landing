# Design System: Atoloa marketing site ("Tactical Sonar")

The public marketing site at **https://atoloa.com/** (English primary at `/`, global Chinese at `/zh/`, USD billing via Stripe) uses a **Pure Carbon Tactical Sonar** instrument aesthetic grounded in Atoloa's brand etymology (*Atoll* — a ring reef with a single outbound channel) and manta mark geometry (`static/images/atoloa-icon.svg`). It deliberately rejects generic dark-navy glassmorphism, multi-color gradient buttons/headlines, and bubbly SaaS shadows.

- **Pure carbon surfaces (`#07090d` / `#0a0d13` / `#0d1016` / `#121720`)** separated by sharp `1px` hairline grids (`#1f2735` / `#2e3a4e`) and `2–4px` instrument radii, with a beveled `.chamfer` closing panel echoing the manta mark.
- **High-contrast bone-white actions (`#f8fafc` on `#07090d`)** paired with hairline wire secondary buttons and electric sonar cyan (`#22d3ee`) telemetry markers.
- **Bathymetric Atoll Sonar motif**: top telemetry instrument rail, bracketed coordinate tags (`[ EDGE & LINUX FLEET CONTROL PLANE // ... ]`), and an interactive bathymetric sonar display showing blocked inbound scans and the single Northeast outbound channel.

## 1. Tokens (`assets/css/main.css` `:root`)

| Token | Value | Use |
|---|---|---|
| `--bg` / `--bg-alt` / `--rail-bg` | `#07090d` / `#0a0d13` / `#040608` | Pure carbon canvas, alternating bands, telemetry rail & footer |
| `--panel` / `--panel-2` / `--panel-3` | `#0d1016` / `#121720` / `#181f2c` | Matte carbon instrument panels, cards, active tabs |
| `--line` / `--line-2` / `--line-3` | `#1f2735` / `#2e3a4e` / `#43536e` | Hairline 1px grid boundaries and wire borders |
| `--ink` / `--ink-2` / `--ink-3` | `#f4f6f9` / `#9aa7ba` / `#8292aa` | Headings / body / muted monospace metadata |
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

## 3. Core Homepage Architecture (8-Screen Dual-Engine Blueprint)

1. **Top Telemetry Rail & Sticky Header (`header.html`)**: Engineering rail (`INBOUND_PORTS: 0`, `FREE_TIER: 10_NODES`, `MCP_TOOLS: 38_HITL`, `B2B2X_ISOLATION: FAIL_CLOSED`, `WATCHDOG: 180S_ROLLBACK`).
2. **Hero (`home/hero.html`)**: *"Tailscale connects your machines. Atoloa actually runs them."* — dual CTAs (`Start free · 10 active nodes` + `Book 15-min Fleet Pilot`), 3 pillars, and interactive **Bathymetric Atoll Sonar** deck.
3. **01 // Dual-Audience Switcher (`home/audiences.html`)**: Accessible segmented switcher (`hidden="until-found"` + `beforematch`) separating **Engine 1: Developers & AI Ops** and **Engine 2: Hardware, Robotics & On-Prem Delivery Teams**.
4. **02 // Field Stress Test (`home/incidents.html`)**: Four concrete production failure scenarios contrasting stitched single-purpose tools vs one binary.
5. **03 // One Agent · Six Built-In Plugins (`home/agent.html`)**: 2×3 plugin matrix (including live `plugin.proxy` with SSO & custom domains and `plugin.container` host security policy), copyable 1-command install, OS compatibility chip strip, and 4-tools-replaced bar.
6. **04 // Live Console Workbench (`home/workbench.html`)**: Interactive 4-tab workflow preview leading with MCP AI Ops + Approval Queue, Custom-Domain Proxy & B2B2X Portal, Container Rollouts & Host Policy, and Browser Terminal & Telemetry.
7. **05 // Competitor Comparison Matrix (`home/compare-matrix.html`)**: Direct 7-row comparison table across Atoloa, Tailscale, balena, and Teleport with links to full compare pages.
8. **06 // Verifiable Zero Trust (`home/security.html`)**: 3×2 code-verifiable matrix including `ML-DSA-65` + `X25519MLKEM768`, fail-closed storage-enforced tenant/fleet isolation, OIDC & SAML 2.0 SSO, Append-Only + Real-Time SIEM streaming, Dual-Enforced Container Host Policy, and SHA-256 + AES-256-GCM.
9. **07 // Catalog v6 + Phase 2 Pricing (`home/pricing.html`)**: 3-item billing commitments strip (P2P free, archived free, 10 free active nodes & 38 MCP tools), live USD **Fleet Cost Estimator** (`1–300 active devices`), 4-card grid (`Free`, `Starter`, `Pro [Recommended]`, `Business`), and Enterprise Cloud/Self-Hosted row.
10. **08 // FAQ (`components/faq.html`) & Dual-Track Chamfered CTA (`components/cta.html`)**.

## 4. Progressive Enhancement & Crawlers

All copy is rendered into static HTML by Hugo for search engines and `/llms.txt` / `/llms-full.txt`. `assets/js/site.js` (fingerprinted, `defer`) adds only progressive enhancements: mobile nav toggle, copy-to-clipboard, accessible keyboard/searchable tabs (`hidden="until-found"` + `beforematch`) synced with Bathymetric Sonar SVG nodes and the dual-audience switcher, and the catalog-driven fleet cost slider.

## 5. Content & Truthfulness Rules

- **Claim only what ships** in the current Atoloa production release: Catalog v6 (10 active nodes free, archived free, P2P direct free, legacy `Plus` retired from public catalog), live Proxy-Edge HTTPS links + custom domains (ACME/BYO TLS on Business+), 38 MCP tools on Free with human approval queue, OIDC & SAML 2.0 SSO (Business+), Custom RBAC & B2B2X Fleet-Scoped isolated portals (Business+), Real-Time SIEM streaming (Business+), dual-enforced Container Host Security Policy, console member invitations, and auto-provisioned Default Mesh.
- **Honest limitations**: desktop/mobile client apps remain in development (`atoloa-cli` + browser console ship today), no MagicDNS, no SOC 2 / ISO 27001 badges, no "tamper-proof" audit wording, no third-party plugin marketplace.
- **Global-only site (`atoloa.com`, USD)**: keep copy strictly scoped to Atoloa's global product brand, USD pricing, and supported global integrations.
- **Responsive**: zero horizontal scroll on narrow mobile viewports in both English and Chinese.
