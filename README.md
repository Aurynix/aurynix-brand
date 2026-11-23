<p align="center">
  <img src="logo/lockup.svg#gh-light-mode-only" alt="Aurynix" height="56" />
  <img src="logo/lockup-dark.svg#gh-dark-mode-only" alt="Aurynix" height="56" />
</p>

<p align="center"><b>Aurynix brand kit</b>: the logo, theme, fonts and naming from <a href="https://aurynix.dev">aurynix.dev</a>, packaged for every Aurynix project.</p>

---

## Contents

| Folder | What's in it |
|---|---|
| [`logo/`](logo) | SVG sources: mark, glyph, wordmark, lockups (light, dark, mono) |
| [`png/`](png) | Raster exports of the logos, 16 px to 1024 px |
| [`favicon/`](favicon) | `favicon.ico`, `icon.svg`, Apple touch icon, PWA icons (192, 512 and maskable), `site.webmanifest` |
| [`social/`](social) | Default Open Graph card (1200×630) in the site's style, and a 500 px avatar |
| [`tokens/tokens.json`](tokens/tokens.json) | **The single source** for colors, light/dark themes, fonts, radii and shadows |
| [`css/`](css) | Generated CSS variables and Tailwind v4 themes in two naming styles (see below), plus `base.css` |
| [`brand.json`](brand.json) | Name, taglines and headline (EN/AR), URLs, naming rules and the product list |
| [`dist/`](dist) | JS/TS exports: `brand`, `tokens`, `logos`, `markSvg`, `themeScript`, `themeColor` |
| [`examples/`](examples) | Next.js layout and `<Logo />` component, plus a plain HTML page |
| [`scripts/`](scripts) | `logo.mjs` (SVGs), `build.mjs` (CSS and JS), `export.sh` (PNG, ICO, social) |

---

## Use it in a project

```bash
npm i github:Aurynix/aurynix-brand#v1.0.0
```

### Pick a naming style

Both styles use the same colors. Choose one per project.

| | **aurynix.dev names** | **shadcn/ui names** |
|---|---|---|
| For | Marketing sites and hand-built UI | Apps built on shadcn/ui |
| `globals.css` | `@import "@aurynix/brand/tailwind.css";` | `@import "@aurynix/brand/tailwind-shadcn.css";` |
| Colors | `bg-bg` `bg-surface` `bg-surface-2` `border-line` `text-ink` `text-ink-2` `text-muted` `text-subtle` `bg-accent` `hover:bg-accent-hover` `text-accent-ink` `text-accent-text` `bg-accent-soft` `bg-live-soft` `text-live-text` `bg-beta-soft` `bg-inverse-bg` … | `bg-background` `text-foreground` `bg-card` `bg-primary` `text-primary-foreground` `bg-muted` `text-muted-foreground` `bg-accent` `border-border` `bg-sidebar` … plus every site name that doesn't clash (`bg-surface`, `text-ink`, `text-accent-text`, `bg-live-soft`, …) |
| Radii | `rounded-btn` (14px) · `rounded-frame` (18px) · `rounded-tile` (20px) · `rounded-card` (28px) | the same four, plus shadcn's `rounded-sm/md/lg/xl` (base 14px) |
| Shadows | `shadow-card` · `shadow-frame` · `shadow-glow` | same |

Both also give you `bg-violet-50…950`, `bg-ink-50…950`, `max-w-page` (1200px), `font-sans`, `tracking-brand`, `tracking-display`, `bg-brand-mark`, `animate-aury-fade` and `animate-aury-pulse`.

The two can't be combined because shadcn uses `--muted`, `--accent` and `--border` for different things than the site does. aurynix.dev's own `globals.css` tokens are exactly `tailwind.css`: the kit produces all 202 utilities the site uses, with identical values.

```css
/* globals.css */
@import "tailwindcss";
@import "@aurynix/brand/tailwind.css";
```

### Dark mode

Like aurynix.dev: `<html data-theme="dark">`, set before paint by `themeScript` (a saved choice wins, otherwise the device setting decides). `class="dark"` works too. The `dark:` variant responds to either.

### Fonts and layout (Next.js)

See [`examples/nextjs/layout.tsx`](examples/nextjs/layout.tsx). Load **Inter** as `--font-inter` and **Cairo** as `--font-arabic` with `next/font/google`, add `themeScript` in `<head>`, and set `viewport.themeColor` from `themeColor`. [`examples/nextjs/Logo.tsx`](examples/nextjs/Logo.tsx) draws the header logo the way the site does.

### Plain CSS (no Tailwind)

```html
<link rel="stylesheet" href="node_modules/@aurynix/brand/css/aurynix.css" />
<link rel="stylesheet" href="node_modules/@aurynix/brand/css/base.css" />
```

Then use `var(--bg)`, `var(--ink)`, `var(--accent)`, `var(--aury-radius-card)`, `var(--elev-card)`, `var(--font-sans-stack)` and so on. See [`examples/plain-html.html`](examples/plain-html.html).

### JS / TS

```ts
import { brand, tokens, logos, markSvg, themeScript, themeColor } from "@aurynix/brand";

brand.headline;               // "AI systems that ship."
brand.products;               // [{ slug: "pulse", name: "Aurynix Pulse", tagline, url, … }, …]
tokens.theme.light.accent;    // "#5b46e2"
logos.lockupDark;             // "logo/lockup-dark.svg"
```

### Favicons and social

Copy from [`favicon/`](favicon) into the public folder. In Next.js App Router: `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`, and `social/og-default.png` as `app/opengraph-image.png`.

### Python / other stacks

Read [`tokens/tokens.json`](tokens/tokens.json) and [`brand.json`](brand.json) directly. They are plain JSON.

---

## Logo

| | Light backgrounds | Dark backgrounds |
|---|---|---|
| **Lockup** (default) | <img src="logo/lockup.svg" height="32" /> | <img src="png/lockup-dark@2x.png" height="32" /> |
| **Mark**: app icon, favicon, avatar | <img src="logo/mark.svg" height="40" /> | <img src="logo/mark.svg" height="40" /> |
| **Glyph**: inline, small UI | <img src="logo/glyph.svg" height="28" /> | <img src="png/glyph-white-512.png" height="28" /> |
| **Stacked**: square spaces | <img src="logo/lockup-stacked.svg" height="72" /> | |

**The mark** is aurynix.dev's `public/brand/logo.png`, rebuilt as a vector: a geometric "A" cut out of a rounded tile (25% corner radius) with the gradient `#8f80ff → #5f4fd6`, running from the top-left corner to the middle of the bottom edge. As CSS: `linear-gradient(153deg, #8f80ff 0%, #5f4fd6 82%)`, available as `bg-brand-mark`.

**The wordmark** is "Aurynix" in Inter ExtraBold (800) with −0.025em tracking, matching the site header's `font-extrabold tracking-tight`. It's converted to outlines, so the SVGs render without Inter installed. Colors: ink `#15122b` on light, `#f4f2ff` on dark.

**Rules**
- Clear space around the logo: at least half the mark's height on every side.
- Minimum size: mark 16 px, lockup 24 px tall.
- Use the files as they are. Don't recolor the gradient, stretch, rotate, add effects or re-type the wordmark.
- On photos or busy backgrounds, use `mark-white` / `lockup-white` or `mark-ink` / `lockup-ink`.

---

## Color

The accent is **Aurynix Violet**: `#5b46e2` in light mode, `#6a58ec` in dark mode.

| | Light | Dark |
|---|---|---|
| Background `bg` | `#fbfaff` | `#0d0b1a` |
| Surface / surface-2 | `#ffffff` / `#f4f2fe` | `#15122b` / `#1f1a3d` |
| Border / border-strong | `#ece8fb` / `#e2ddf7` | `#2a2550` / `#363062` |
| Ink / ink-2 | `#15122b` / `#2c2850` | `#f4f2ff` / `#dcd7f5` |
| Muted / subtle text | `#4a4570` / `#5f5986` | `#b6afd9` / `#a39cca` |
| Accent / hover | `#5b46e2` / `#4b36d9` | `#6a58ec` / `#7c68ff` |
| Accent text / soft | `#4b36d9` / `#ede9fe` | `#b4a9ff` / `#2a2357` |
| Live (status) | `#16a34a` on `#dcfce7` | `#22c55e` on `#0f2e1d` |
| Beta (status) | `#b45309` on `#fef3c7` | `#fbbf24` on `#3a2a0a` |
| Inverse band | `#15122b` | `#08061a` |

Text on background pairs meet **WCAG AA** in both themes (`npm run build` prints the check). One exception comes from the site itself: white text on the dark-mode hover color `#7c68ff` is 3.98:1, which passes only for large or bold text.

Violet is for actions, links, focus rings and highlights. Keep surfaces neutral, and use `inverse-*` for one dark band per page.

---

## Typography

| Role | Font | Weights |
|---|---|---|
| UI, headings and body | **Inter** | 400 · 500 · 600 · 700 · 800 |
| Arabic | **Cairo** (fallback for Arabic glyphs) | 400 · 600 · 700 |
| Code | system monospace stack | |

Both are free on Google Fonts and self-hosted by `next/font`. Logo and display headlines: 800 with tight tracking (`tracking-brand` −0.025em, `tracking-display` −0.045em). In RTL, `base.css` resets letter-spacing to 0 and loosens heading line-height.

---

## Naming & voice

- The company is **Aurynix**: capital A, never `AURYNIX` or `AuryNix` in prose. Use lowercase only in code, URLs and package names.
- Products: **Aurynix &lt;Word&gt;**, one short word. Full name on first mention, then the short name ("Aurynix Nexus" → "Nexus").
- Repos: `aurynix-<product>` · Domains: `<product>.aurynix.dev` · npm scope: `@aurynix`.
- Keep product names and technical terms (GitHub, API, CI) in Latin script in Arabic copy.
- Voice: plain, specific and confident. Show proof (live status, metrics, citations, approvals) instead of hype. **"AI systems that ship. Not demos."**

| Product | Tagline | URL |
|---|---|---|
| Aurynix Pulse | AI lead qualification | https://pulse.aurynix.dev |
| Aurynix Nexus | AI business assistant | https://nexus.aurynix.dev |
| Aurynix Apex | ML lead scoring | https://aurynix-apex-demo.onrender.com |

Company tagline: **Production AI systems** · *أنظمة ذكاء اصطناعي تعمل في بيئة الإنتاج*

---

## Changing the brand

1. Edit [`tokens/tokens.json`](tokens/tokens.json) (colors, fonts, radii) or [`brand.json`](brand.json) (names, copy, products).
2. `npm run build` regenerates `css/` and `dist/` and prints the contrast check.
3. Logo or social card changes go in [`scripts/logo.mjs`](scripts/logo.mjs). Run `npm install` once (for its dev dependencies), then `npm run all`: it regenerates the SVGs, the CSS and the PNG/ICO exports. The export step needs `rsvg-convert` and ImageMagick.
4. Bump `version` in `package.json`, commit, and tag (`git tag v1.1.0 && git push --tags`). Projects then update their pin.

---

© Aurynix. All rights reserved. The Aurynix name and logo are not licensed for use outside Aurynix projects.
