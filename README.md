# Weave Landing Portal

Enterprise landing site for [weave.yun](https://weave.yun) — the enterprise IoT device management platform.

Built with [Hugo](https://gohugo.io/) v0.160+. Dark theme, bilingual (English / Chinese), zero JavaScript.

## Quick Start

```bash
# Preview locally
hugo server -D

# Production build
hugo --minify
```

Requires Hugo v0.160.0+ (extended). Install via `brew install hugo` on macOS.

## Site Structure

```
/                          Homepage
/features/                 Detailed features (tabbed)
/solutions/                Solution use cases
  /iot-management/         IoT Device Management
  /edge-computing/         Edge Computing & Containers
  /remote-access/          Secure Remote Access
  /mesh-networking/        WireGuard Mesh VPN
/pricing/                  Pricing tiers + FAQ
/blog/                     Blog listing + posts
/contact/                  Contact (WeChat QR + email)
/security/                 Security overview
/zh/...                    All pages mirrored in Chinese
```

## Project Layout

```
hugo.toml                  Site config (multilingual, menus)
DESIGN.md                  Design system specification
content/
  en/                      English content (front matter driven)
  zh/                      Chinese content mirror
i18n/
  en.toml / zh.toml        UI translation strings
layouts/
  baseof.html              Base template (dark theme)
  home.html                Homepage (8 section partials)
  _partials/home/          Homepage sections (hero, stats, features, etc.)
  blog/                    Blog list + single templates
  features/                Tabbed features page
  solutions/               Solution list + single templates
  pricing/                 Pricing + FAQ accordion
  contact/                 Contact page
  security/                Security page
assets/css/main.css        Design system (all styles, no frameworks)
static/images/
  logo.svg                 Weave logo
  screenshots/             Product screenshots from console
  blog/                    Blog cover images (SVG)
  wechat-qr-placeholder.svg  WeChat QR (replace with real image)
```

## Customization

### Replace WeChat QR Code

Swap `static/images/wechat-qr-placeholder.svg` with your real QR image (PNG or SVG).

### Add Product Screenshots

Place screenshots in `static/images/screenshots/`. The homepage showcase references:
- `dashboard.png`
- `devices.png`
- `terminal.png`
- `monitoring.png`

### Add Blog Posts

Create a new file in `content/en/blog/your-post.md`:

```yaml
---
title: "Your Post Title"
date: 2026-04-06
tags: ["tag1", "tag2"]
description: "Brief description."
image: "/images/blog/your-cover.svg"
---

Post content in Markdown.
```

Mirror in `content/zh/blog/your-post.md` for Chinese.

### Baidu Verification

Update the placeholder in `layouts/_partials/head.html`:

```html
<meta name="baidu-site-verification" content="YOUR_CODE_HERE">
```

## Design System

See [DESIGN.md](DESIGN.md) for the complete specification:
- Color palette and token reference
- Typography hierarchy (16 roles)
- Component styling specs
- Layout and spacing system
- Responsive breakpoints
- Agent prompt guide for AI-assisted development

## Tech Stack

- **Hugo** v0.160+ (static site generator)
- **CSS** custom properties (no Tailwind, no frameworks)
- **Zero JavaScript** (tabs, accordions, mobile nav all CSS-only)
- **i18n** via Hugo multilingual mode (en default, zh at /zh/)
- **SEO** hreflang, canonical, Open Graph (WeChat-optimized), JSON-LD, sitemap

## License

See the main [Weave repository](https://github.com/weave-yun/weave) for license information.
