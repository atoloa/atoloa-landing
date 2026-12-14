# Atoloa marketing site

Hugo source for **https://atoloa.com/**, the global public marketing site of **Atoloa** — the zero-trust device network and fleet control plane (English at `/`, global Chinese at `/zh/`, USD pricing via Stripe).

Requires Hugo **v0.158+ extended**.

## Quick start

```bash
hugo server --renderToMemory   # preview atoloa.com → http://localhost:1313/
hugo --minify                  # build atoloa.com into ./public
```

## Layout

```
config/_default/   hugo.toml (languages, outputs), params.toml (atoloa.com)
content/{en,zh}/   pages; homepage, pricing and FAQs are front-matter driven
data/pricing.json  commercial catalog snapshot (shape of GET /api/v1/pricing)
i18n/{en,zh}.toml  UI strings
layouts/
  home.html, page.html, section.html, pricing/section.html, 404.html
  solutions/page.html, security/section.html   landing pages built from blocks
  compare/page.html   comparison pages: short answer, when to choose each,
                      table, guide with dated sources, FAQ (hub: section.html)
  home.llms.txt, home.llmsfull.txt   → /llms.txt and /llms-full.txt per language
  robots.txt
  _markup/render-link.html           language-neutral internal links
  _partials/head/   meta (canonical, hreflang, OG), JSON-LD, assets, analytics
  _partials/home/   homepage-only sections (hero, pricing)
  _partials/blocks/ front-matter sections shared by the homepage and landing pages
  _partials/components/  topology, terminal, plans, matrix, FAQ, CTA, icons…
  _partials/func/   helpers: alternates, prices, money, bytes, docs URL, fill
assets/css/main.css   design system (see DESIGN.md)
static/fonts          self-hosted Inter Tight / Inter / JetBrains Mono (OFL)
static/images         icon, favicons, OG cards (1200×630, en + zh)
scripts/sync-pricing.sh   refresh data/pricing.json from the live catalog
```

## Pricing

Plan cards, the limits table, JSON-LD offers and `llms.txt` all render in USD from `data/pricing.json`. Refresh after a catalog change:

```bash
scripts/sync-pricing.sh
```

In copy, write price tokens instead of hardcoded amounts — `{price:starter:month}`, `{price:enterprise:year}`, `{addon:scale}`.

## SEO and answer engines

- Per-page title/description, canonical, `en` / `zh-Hans` / `x-default` hreflang, Open Graph and Twitter cards.
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication` with live USD offers, `BreadcrumbList`, `FAQPage`, `BlogPosting`.
- `/llms.txt` and `/llms-full.txt` per language, generated from the same content and catalog as the HTML pages.
- No client-side rendering required: all copy is in the static HTML.
