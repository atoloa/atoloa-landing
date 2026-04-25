# Design System: Weave

## 1. Visual Theme & Atmosphere

Weave's portal is a dark-mode-native enterprise IoT platform website built on a deep slate canvas (`#0f172a`) — a navy-black that evokes the cool precision of infrastructure software and network dashboards. The design communicates technical authority and enterprise reliability while remaining approachable through a distinctive three-color brand gradient that flows from teal (`#2DD4BF`) through blue (`#3B82F6`) to indigo (`#6366F1`). This gradient is the visual heartbeat of the brand — appearing on CTAs, accent borders, stat values, hero text, and the logo's hexagonal mark.

The typography uses the system font stack with Inter as the preferred face, supplemented by Noto Sans SC and PingFang SC for Chinese (zh-Hans) content — Weave is fully bilingual (English/Chinese). Display headlines use aggressive sizing (3.75rem/60px) with tight letter-spacing (-0.03em) and weight 800 for maximum authority. Body copy sits at 0.9375rem (15px) in the secondary text color (`#94a3b8`), creating a comfortable reading hierarchy against the dark backgrounds.

The component system is built on cards with slate backgrounds (`#1e293b`), 1px borders in `#334155`, and generous 16px border-radius. Hover states subtly lighten the card background and lift with translateY(-2px) + shadow. Feature cards gain a gradient top-border on hover via `::before` pseudo-elements. Screenshot placeholders use a browser-chrome motif with traffic-light dots and a shimmer animation, ready for real product images.

**Key Characteristics:**
- Dark-mode-native: `#0f172a` (page), `#1e293b` (cards), `#1a2332` (alternating sections)
- Three-stop brand gradient: `#2DD4BF` → `#3B82F6` → `#6366F1` at 135deg (diagonal) and 90deg (horizontal)
- System font stack with Inter preferred, CJK fallbacks for bilingual support
- Weight 800 for display headings, 700 for section headings, 600 for card titles, 500 for nav
- Gradient text effect on hero brand name and stat values via `-webkit-background-clip: text`
- Cards with `#334155` borders, 16px radius, hover lift with gradient top-accent
- No JavaScript — all interactions (tabs, accordions, mobile nav) are CSS-only
- Screenshot placeholders with browser chrome and CSS shimmer animation
- Frosted-glass sticky header with `backdrop-filter: blur(16px)` at 85% opacity

## 2. Color Palette & Roles

### Brand Gradient
- **Teal** (`#2DD4BF`): Gradient start, used for security checkmarks, success accents
- **Blue** (`#3B82F6`): Gradient midpoint, primary interactive color, focus borders, icon backgrounds
- **Indigo** (`#6366F1`): Gradient end, button glow shadows, deepest brand accent
- **Gradient (135deg)**: `linear-gradient(135deg, #2DD4BF 0%, #3B82F6 50%, #6366F1 100%)` — primary CTA buttons, hero text, stat values, card hover accents
- **Gradient (horizontal)**: `linear-gradient(90deg, ...)` — step connecting lines, card top borders, pricing featured accent

### Background Surfaces
- **Page** (`#0f172a`): The deepest canvas — slate-900 from Tailwind's palette. All page backgrounds.
- **Surface** (`#1a2332`): Alternating section background. Slightly warmer than page, used for stats bar, solutions, FAQ sections.
- **Card / Elevated** (`#1e293b`): Card backgrounds, header dropdowns, footer. Slate-800.
- **Card Hover** (`#253449`): Active/hover state for interactive cards. One luminance step up.
- **Input** (`#0f172a`): Form inputs match page background for a sunken effect.
- **Code** (`#0d1117`): Code blocks — GitHub-dark-style near-black.

### Text
- **Primary** (`#f1f5f9`): Headings, card titles, nav links on hover. Slate-100 — warm near-white.
- **Secondary** (`#94a3b8`): Body copy, descriptions, taglines. Slate-400 — readable silver.
- **Muted** (`#64748b`): Timestamps, stat labels, footer text, quaternary content. Slate-500.
- **Inverse** (`#0f172a`): Text on light/gradient backgrounds (rarely used).
- **Link** (`#60a5fa`): Hyperlinks, "Learn more" text, email links. Blue-400.

### Borders
- **Default** (`#334155`): Standard card borders, input borders, dividers. Slate-700.
- **Subtle** (`#1e293b`): Header bottom border, footer top border, section dividers. Same as card bg.
- **Focus** (`#3B82F6`): Focus ring on inputs. Brand blue.

### Status & Feedback
- **Success/Check**: `#2DD4BF` (teal) — security checkmarks, positive indicators
- **Glow**: `rgba(59,130,246,0.15)` — hero screenshot glow, featured card shadow
- **CTA Glow**: `rgba(99,102,241,0.3)` — button box-shadow at rest, 0.5 on hover

## 3. Typography Rules

### Font Families
- **Primary**: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans SC', 'PingFang SC', sans-serif`
- **Monospace**: `'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace`
- **CJK Handling**: `lang="zh-Hans"` triggers `word-break: break-all; overflow-wrap: break-word` for proper Chinese line-breaking

### Hierarchy

| Role | Size | Weight | Line Height | Letter Spacing | Color | Notes |
|------|------|--------|-------------|----------------|-------|-------|
| Hero Title | 3.75rem (60px) | 800 | 1.08 | -0.03em | `#f1f5f9` | Homepage hero headline |
| Page Hero Title | 2.75rem (44px) | 800 | — | -0.02em | `#f1f5f9` | Subpage hero headlines |
| Section Heading | 2.25rem (36px) | 700 | — | -0.02em | `#f1f5f9` | Section titles, centered |
| CTA Title | 2.25rem (36px) | 700 | — | -0.02em | `#f1f5f9` | Bottom CTA banner |
| Card Title / H3 | 1.25rem (20px) | 600 | — | — | `#f1f5f9` | Solution cards, pricing names |
| Feature Title | 1.125rem (18px) | 600 | — | — | `#f1f5f9` | Feature card titles |
| Hero Subtitle | 1.25rem (20px) | 400 | 1.7 | — | `#94a3b8` | Hero description text |
| Section Subheading | 1.0625rem (17px) | 400 | 1.7 | — | `#94a3b8` | Below section headings, max-width 600px |
| Body / Details | 0.9375rem (15px) | 400 | 1.65 | — | `#94a3b8` | Feature details, solution descriptions |
| Small Body | 0.875rem (14px) | 400–500 | 1.6 | — | `#94a3b8` | Step descriptions, security item descriptions |
| Nav Link | 0.875rem (14px) | 500 | — | — | `#94a3b8` → `#f1f5f9` | Header navigation |
| Stat Value | 2rem (32px) | 800 | — | -0.02em | gradient text | Stats bar numbers |
| Stat Label | 0.875rem (14px) | 500 | — | — | `#64748b` | Stats bar labels |
| Button | 0.9375rem (15px) | 600 | — | — | `#fff` / `#f1f5f9` | CTA buttons |
| Button Small | 0.8125rem (13px) | 600 | — | — | `#fff` | Console button in header |
| Footer Column Title | 0.8125rem (13px) | 600 | — | 0.05em | `#64748b` | Uppercase, tracked-out |
| Footer Links | 0.875rem (14px) | 400 | — | — | `#94a3b8` | Footer navigation |
| Copyright | 0.8125rem (13px) | 400 | — | — | `#64748b` | Footer bottom bar |
| Blog Post Body | 1.0625rem (17px) | 400 | 1.8 | — | `#94a3b8` | Long-form prose |
| Code Inline | 0.875em | 400 | — | — | inherit | Monospace, `#0d1117` bg |

### Principles
- **Weight 800 is the display signature**: Hero and section headings use extra-bold for commanding authority on the dark canvas.
- **Negative tracking at display sizes**: `-0.03em` at hero (60px), `-0.02em` at section headings (36px), normal below 20px.
- **Bilingual-first**: Font stack includes CJK fonts. Chinese text gets `word-break: break-all` via `:lang(zh-Hans)` selector.
- **Gradient text for emphasis**: Brand gradient applied via `background-clip: text` on hero name and stat values — the only "colored" text in the system.

## 4. Component Stylings

### Buttons

**Primary (Gradient)**
- Background: `linear-gradient(135deg, #2DD4BF 0%, #3B82F6 50%, #6366F1 100%)`
- Text: `#ffffff`, weight 600
- Padding: 0.75rem 1.75rem
- Radius: 10px
- Shadow: `0 2px 12px rgba(99,102,241,0.3)`
- Hover: shadow intensifies to `0 4px 20px rgba(99,102,241,0.5)`, translateY(-1px)
- Use: Primary CTAs — "Get Started", "Start Free Trial"

**Secondary (Ghost)**
- Background: `rgba(255,255,255,0.06)`
- Text: `#f1f5f9`, weight 600
- Border: `1px solid #334155`
- Padding: 0.75rem 1.75rem
- Radius: 10px
- Hover: border lightens to `#64748b`, bg to `rgba(255,255,255,0.1)`
- Use: Secondary CTAs — "Contact Sales", "View on GitHub"

**Ghost (Text-only)**
- Background: transparent
- Text: `#60a5fa`, weight 400
- Padding: 0.5rem 1rem
- Use: "Learn more" links in feature cards

**Small**
- Same as primary/secondary but padding: 0.5rem 1.25rem, font: 0.8125rem
- Use: Header "Console" button

### Cards

**Feature Card**
- Background: `#1e293b`
- Border: `1px solid #334155`
- Radius: 16px
- Padding: 2rem
- Hover: bg `#253449`, border `#64748b`, translateY(-2px), shadow `0 4px 16px rgba(0,0,0,0.3)`
- Top accent: `::before` gradient line (height 2px, opacity 0→1 on hover)

**Solution Card**
- Same base as feature card
- Padding: 2.5rem
- Contains: icon (48px), title (1.25rem/600), description, link

**Pricing Card**
- Same base as feature card
- Padding: 2.5rem
- Featured variant: border `#3B82F6`, shadow `0 0 30px rgba(59,130,246,0.1)`, overflow hidden, gradient top line

**Blog Card**
- Same border/radius as feature card
- Image area: 16:9 aspect ratio with gradient placeholder
- Body padding: 1.5rem

### Icons
- Feature icons: 44x44px container, `rgba(59,130,246,0.1)` background, 10px radius
- Inner SVG: 24x24px, stroke with brand gradient via `<linearGradient>` defs
- Solution icons: 48x48px container, same treatment
- Security checks: 24x24px circle, `rgba(45,212,191,0.1)` bg, teal color

### Screenshot Placeholder
- Browser chrome: 40px height, `#1e293b` bg, traffic-light dots (red/yellow/green at 0.6 opacity)
- Body: 16:9 aspect ratio, subtle gradient bg, shimmer animation (3s infinite translateX)
- Border: `1px solid #334155`, radius 24px
- Shadow: `var(--shadow-lg)` + `var(--shadow-glow)` on hero

### Navigation
- Sticky header at 72px height
- Background: `rgba(15,23,42,0.85)` with `backdrop-filter: blur(16px)`
- Bottom border: `1px solid #1e293b`
- Logo: 32x32 SVG + brand name at 1.25rem/700
- Nav links: 0.875rem/500, `#94a3b8`, 6px radius hover bg
- Language switcher: 9999px radius pill, `rgba(255,255,255,0.06)` bg, `#334155` border
- Console button: gradient primary, small size
- Mobile: hamburger at 768px breakpoint

### Footer
- Background: `#1a2332`
- 4-column grid: brand (2fr) + 3 link columns (1fr each)
- Column titles: uppercase, 0.05em tracking, `#64748b`
- Bottom bar: copyright left, privacy/terms/language right
- Top border: `1px solid #1e293b`

### Tabs (CSS-only)
- Container: `#1e293b` bg, 16px radius, 1px border, 0.375rem padding
- Tab labels: 0.875rem/500, `#94a3b8`, 10px radius
- Active: `#1e293b` bg (matches container for inset effect), `#f1f5f9` text, `var(--shadow-sm)`
- Mechanism: hidden radio inputs + `:checked` sibling selectors

### FAQ Accordion (CSS-only)
- Items: `#1e293b` bg, `#334155` border, 10px radius
- Question: full-width button, 0.9375rem/600, `#f1f5f9`
- Answer: max-height 0→300px transition on `:checked`
- Arrow: rotates 180deg on open

## 5. Layout Principles

### Spacing System
- Base unit: 4px (0.25rem)
- Section padding: 6rem (96px) vertical, 1.5rem horizontal
- Card padding: 2rem–2.5rem (32–40px)
- Card gap: 1.5rem (24px)
- Header height: 72px
- Container max-width: 1200px

### Grid Patterns
- **Features**: 3-column, 1.5rem gap → 2-column at 1024px → 1-column at 768px
- **Solutions**: 2-column, 1.5rem gap → 1-column at 768px
- **Pricing**: 3-column, 1.5rem gap → 1-column at 1024px (max-width 420px centered)
- **Steps**: 4-column with connecting gradient line → 2-column at 768px → 1-column at 480px
- **Stats**: 4-column → 2-column at 768px → 1-column at 480px
- **Blog**: auto-fit minmax(340px, 1fr)
- **Contact**: 2-column, max-width 900px → 1-column at 768px
- **Footer**: 2fr + 3×1fr → 2-column at 1024px → 1-column at 768px

### Whitespace Philosophy
- **Dark space is breathing room**: The `#0f172a` background is the primary separator between sections — no visible dividers needed.
- **Alternating surface tones**: Sections alternate between `#0f172a` and `#1a2332` to create visual rhythm without explicit separators.
- **Generous section padding**: 96px (6rem) vertical padding gives each section room to breathe.
- **Centered content with constraints**: Section headings centered, subheadings capped at 600px, content areas at 1200px max.

### Border Radius Scale
- Small (6px): buttons, nav link hovers, inputs, badge
- Medium (10px): buttons, icon containers, blog code blocks
- Large (16px): cards, feature tabs container, accordion items
- XL (24px): screenshot placeholders, hero screenshot
- Full (9999px): pills, language switcher, badges, showcase tabs

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Base | `#0f172a` flat, no shadow | Page background |
| Surface | `#1a2332` flat | Alternating sections, footer |
| Card | `#1e293b` bg + `1px solid #334155` | Cards, header, elevated panels |
| Card Hover | `#253449` bg + `0 4px 16px rgba(0,0,0,0.3)` + translateY(-2px) | Interactive cards on hover |
| Featured | `#3B82F6` border + `0 0 30px rgba(59,130,246,0.1)` | Pricing featured card |
| Hero Screenshot | `0 12px 32px rgba(0,0,0,0.4)` + `0 0 40px rgba(59,130,246,0.15)` | Hero product screenshot |
| Header | `backdrop-filter: blur(16px)` on `rgba(15,23,42,0.85)` | Sticky navigation |
| Button Primary | `0 2px 12px rgba(99,102,241,0.3)` → `0 4px 20px rgba(99,102,241,0.5)` hover | Gradient CTA buttons |

**Depth Philosophy**: Elevation on the dark canvas is communicated through three channels: (1) background luminance stepping (`#0f172a` → `#1a2332` → `#1e293b` → `#253449`), (2) border visibility (`#334155` solid borders make cards "pop"), and (3) colored glow shadows for emphasis (blue glow on hero, indigo glow on buttons). Traditional dark-on-dark drop shadows provide subtle lift, but the primary depth cue is the luminance ladder.

## 7. Do's and Don'ts

### Do
- Use the three-stop gradient (`#2DD4BF` → `#3B82F6` → `#6366F1`) for all primary CTAs and brand accents
- Apply gradient text via `background-clip: text` for hero names and stat values only
- Build on `#0f172a` base with `#1e293b` cards — never use pure black (`#000`)
- Use `#f1f5f9` for headings — it's warm near-white, not harsh pure white
- Use `#94a3b8` for body text — it provides comfortable reading contrast on dark backgrounds
- Include CJK font fallbacks (Noto Sans SC, PingFang SC) in every font declaration
- Set `word-break: break-all` on `:lang(zh-Hans)` elements for proper Chinese line-breaking
- Use CSS-only interactions (radio tabs, checkbox accordions) — zero JavaScript is a design constraint
- Apply `backdrop-filter: blur(16px)` on the sticky header at 85% bg opacity
- Use 16px radius for cards and containers, 10px for buttons, 6px for small elements
- Add a gradient `::before` top accent on feature cards (visible on hover)
- Use the shimmer animation on screenshot placeholders until real images are added

### Don't
- Don't use the brand gradient decoratively on non-interactive elements — reserve it for CTAs, accents, and brand moments
- Don't use pure white (`#ffffff`) for body text — `#f1f5f9` prevents eye strain on the dark canvas
- Don't use solid colored borders lighter than `#334155` — they will look harsh against the slate backgrounds
- Don't introduce warm accent colors (orange, yellow, red) — the palette is cool slate with teal-blue-indigo gradient only
- Don't use opaque card backgrounds — cards should always be `#1e293b` (slate-800), not lighter
- Don't add JavaScript for interactions — tabs, accordions, and mobile nav must remain CSS-only
- Don't skip the hero background glow (`radial-gradient` at low opacity) — it adds dimensionality to the dark canvas
- Don't use inconsistent border-radius — follow the 6/10/16/24/9999 scale strictly
- Don't make section padding less than 4rem on mobile — the dark theme needs breathing room

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <480px | Single column, stacked CTAs (full-width buttons), brand name hidden, 1-column stats/steps |
| Tablet | 480–768px | Single column grids, 2-column stats/steps, compact section padding (4rem) |
| Desktop Small | 768–1024px | 2-column features, 1-column pricing (centered 420px), footer collapses |
| Desktop | 1024–1280px | Full 3-column features, 3-column pricing, 4-column footer |
| Large Desktop | >1280px | Full layout, 1200px max-width container, generous margins |

### Collapsing Strategy
- **Hero**: 3.75rem → 2.5rem → 2rem title, padding reduces from 7rem to 4rem
- **Navigation**: horizontal links + Console button → hamburger toggle at 768px, nav becomes vertical dropdown
- **Feature cards**: 3-column → 2-column (1024px) → 1-column (768px)
- **Stats bar**: 4-column → 2-column (768px) → 1-column (480px)
- **Steps flow**: 4-column with connecting line → 2-column without line (768px) → 1-column (480px)
- **Solutions**: 2-column → 1-column (768px)
- **Pricing**: 3-column → 1-column centered (1024px)
- **Contact**: 2-column → 1-column (768px)
- **Footer**: 4-column → 2-column (1024px) → 1-column (768px), bottom bar stacks centered
- **Buttons**: maintain min-width, go full-width (max 300px) on mobile
- **Section padding**: 6rem → 4rem (768px), horizontal 1.5rem → 1.25rem

### Touch & Mobile
- Nav toggle button visible at 768px, opens full-width dropdown nav
- Buttons maintain comfortable 0.75rem vertical padding
- Cards maintain 2rem padding — no cramping on mobile
- WeChat safe area supported via `env(safe-area-inset-bottom)` on footer

## 9. Agent Prompt Guide

### Quick Color Reference
- Page Background: `#0f172a`
- Surface/Alt Section: `#1a2332`
- Card Background: `#1e293b`
- Card Hover: `#253449`
- Card Border: `#334155`
- Heading Text: `#f1f5f9`
- Body Text: `#94a3b8`
- Muted Text: `#64748b`
- Link Text: `#60a5fa`
- Brand Teal: `#2DD4BF`
- Brand Blue: `#3B82F6`
- Brand Indigo: `#6366F1`
- Gradient: `linear-gradient(135deg, #2DD4BF 0%, #3B82F6 50%, #6366F1 100%)`
- Button Glow: `rgba(99,102,241,0.3)` / `rgba(99,102,241,0.5)` hover
- Hero Glow: `rgba(59,130,246,0.15)`

### Example Component Prompts
- "Create a hero section on `#0f172a`. Badge pill: `rgba(99,102,241,0.1)` bg, `rgba(99,102,241,0.2)` border, `#6366F1` text, 9999px radius. Headline at 3.75rem weight 800, letter-spacing -0.03em, `#f1f5f9`. Subtitle at 1.25rem weight 400, `#94a3b8`, max-width 640px. Two buttons: gradient primary (10px radius, `0 2px 12px rgba(99,102,241,0.3)` shadow) and ghost secondary (`rgba(255,255,255,0.06)` bg, `#334155` border)."
- "Design a feature card: `#1e293b` bg, `1px solid #334155` border, 16px radius, 2rem padding. Icon: 44px container, `rgba(59,130,246,0.1)` bg, 10px radius, 24px SVG with gradient stroke. Title: 1.125rem/600 `#f1f5f9`. Details: 0.9375rem/400 `#94a3b8`. 'Learn more' link: 0.8125rem/600 `#60a5fa` with arrow SVG. Hover: bg `#253449`, border `#64748b`, translateY(-2px), gradient top-border fades in."
- "Build a pricing card: `#1e293b` bg, `#334155` border, 16px radius, 2.5rem padding. Featured variant: `#3B82F6` border, `0 0 30px rgba(59,130,246,0.1)` shadow, overflow hidden, 2px gradient top line. Name: 1.25rem/700. Price: 2.5rem/800. Features list with teal (`#2DD4BF`) checkmark SVGs. Full-width CTA button at bottom."
- "Create a stats bar on `#1a2332` bg with top/bottom `#1e293b` borders. 4-column grid. Values at 2rem/800 with gradient text (`background-clip: text`). Labels at 0.875rem/500 in `#64748b`."
- "Design a dark sticky header: 72px height, `rgba(15,23,42,0.85)` bg, `backdrop-filter: blur(16px)`, bottom border `#1e293b`. Logo 32px left, nav links center (0.875rem/500 `#94a3b8`), right side: GitHub icon + gradient Console button (small)."

### Iteration Guide
1. Start every page on `#0f172a` — the dark slate canvas is non-negotiable
2. Use `#1a2332` for alternating sections to create visual rhythm
3. All cards use `#1e293b` bg with `#334155` border and 16px radius
4. The brand gradient appears ONLY on: primary buttons, hero text (gradient-clip), stat values, card hover accents, badge/pill borders, featured pricing top line
5. Three text tiers: `#f1f5f9` (headings), `#94a3b8` (body), `#64748b` (muted) — never mix
6. Include CJK fallback fonts and `word-break` rules — every page serves both English and Chinese
7. Interactions must be CSS-only: radio inputs for tabs, checkbox inputs for accordions, class toggle for mobile nav
8. Section padding is always 6rem (desktop) / 4rem (mobile) — generous spacing on dark backgrounds
9. Border-radius scale: 6 → 10 → 16 → 24 → 9999 — no exceptions
10. Screenshots use browser-chrome placeholder with shimmer until real images are provided
