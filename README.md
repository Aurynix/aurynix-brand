<p align="center">
  <img src="logo/lockup-light.svg#gh-light-mode-only" alt="Aurynix" height="72" />
  <img src="logo/lockup-dark.svg#gh-dark-mode-only" alt="Aurynix" height="72" />
</p>

<p align="center"><b>Aurynix brand kit</b>: the Tatreez identity from <a href="https://aurynix.dev">aurynix.dev</a> (Logo 2.0, colours, fonts and naming), packaged for every Aurynix project.</p>

---

## Contents

| Folder | What's in it |
|---|---|
| [`logo/`](logo) | Logo 2.0 SVGs from the designer: lockups (English, Arabic), wordmark, display logo, monogram, app icon. Light and dark versions, regular and small sizes |
| [`png/`](png) | Raster exports of the logos |
| [`favicon/`](favicon) | `favicon.ico`, `icon.svg`, Apple touch icon, PWA icons (192, 512 and maskable), `site.webmanifest` |
| [`social/`](social) | The aurynix.dev Open Graph cards (English and Arabic, 1200×630) and a 500 px avatar |
| [`tokens/tokens.json`](tokens/tokens.json) | **The single source** for colours, light/dark themes, fonts, type scale, radii and layout |
| [`css/`](css) | Generated CSS variables and Tailwind v4 themes in two naming styles (see below), plus `base.css` |
| [`brand.json`](brand.json) | Name, tagline and headline (EN/AR), description, links, naming rules and the product list |
| [`dist/`](dist) | JS/TS exports: `brand`, `tokens`, `logos`, `monogramSvg`, `themeScript`, `themeColor` |
| [`examples/`](examples) | Next.js layout and `<Logo />` component, plus a plain HTML page |
| [`scripts/`](scripts) | `build.mjs` (CSS and JS from the tokens) and `export.sh` (PNG exports) |

---

## Use it in a project

```bash
npm i github:Aurynix/aurynix-brand#v2.0.3
```

### Pick a naming style

Both styles use the same colours. Choose one per project.

| | **aurynix.dev names** | **shadcn/ui names** |
|---|---|---|
| For | Marketing sites and hand-built UI | Apps built on shadcn/ui |
| `globals.css` | `@import "@aurynix/brand/tailwind.css";` | `@import "@aurynix/brand/tailwind-shadcn.css";` |
| Colours | `bg-bg` `bg-sunk` `bg-surface` `bg-sand` `text-ink` `text-body` `text-muted` `text-faint` `border-line` `text-accent` `bg-accent-soft` `bg-fill` `hover:bg-fill-hover` `text-on-fill` `text-live` `bg-live-bg` … | `bg-background` `text-foreground` `bg-card` `bg-primary` `text-primary-foreground` `bg-muted` `text-muted-foreground` `bg-accent` `border-border` `bg-sidebar` … plus every site name that doesn't clash (`bg-surface`, `bg-sand`, `text-ink`, `bg-fill`, `text-live`, …) |
| Radii | `rounded-field` (10px) · `rounded-card` (20px) · `rounded-panel` (24px); buttons are pills (`rounded-full`) | the same, plus shadcn's `rounded-sm/md/lg/xl` (base 10px) |

Both also give you the palette (`bg-burgundy-700`, `text-olive-700`, `bg-cream-100`, `text-ink-800`, …), the fonts (`font-display`, `font-sans`, `font-mono`, `font-ar-display`), the type scale (`text-display`, `text-display-ar`, `text-h2`, `text-h3`, `text-lead`, `text-copy`, `text-label`), `max-w-page` (1200px) and the `label-mono` utility (mono uppercase eyebrow).

The two can't be combined because shadcn uses `--muted`, `--accent` and `--border` for different things than the site does. `tailwind.css` gives exactly the theme aurynix.dev uses: compiled against every class on the site, all 193 utilities come out with the same values (the font stacks also name each family as a fallback, so a page that loads only some of the fonts still works).

```css
/* globals.css */
@import "tailwindcss";
@import "@aurynix/brand/tailwind.css";
```

**In shadcn/ui apps:** `primary` is burgundy in light mode and pink in dark mode, so it is readable both as a button and as link text. `destructive` is a red-orange that only means delete or error (aurynix.dev names: `bg-danger`, `text-danger`). The base styles load in Tailwind's base layer, so a component's own focus ring, radius and font weight win. If the app has its own light/dark switcher, keep it and leave out `themeScript`.

### Dark mode

Like aurynix.dev: `<html data-theme="dark">`, set before paint by `themeScript`. It also sets `data-theme-mode` to `auto`, `light` or `dark`: a saved choice in `localStorage` (key `theme`) wins, otherwise `auto` and the device setting decides. `class="dark"` works too. The `dark:` variant responds to either.

### Fonts and layout (Next.js)

See [`examples/nextjs/layout.tsx`](examples/nextjs/layout.tsx). Load the five fonts with `next/font/google` under the variable names below, add `themeScript` in `<head>`, and set `viewport.themeColor` from `themeColor`. [`examples/nextjs/Logo.tsx`](examples/nextjs/Logo.tsx) draws the header logo the way the site does.

### Plain CSS (no Tailwind)

```html
<link rel="stylesheet" href="node_modules/@aurynix/brand/css/aurynix.css" />
<link rel="stylesheet" href="node_modules/@aurynix/brand/css/base.css" />
```

Then use `var(--bg)`, `var(--text)`, `var(--accent)`, `var(--fill)`, `var(--aury-radius-card)`, `var(--aury-font-sans)` and so on. See [`examples/plain-html.html`](examples/plain-html.html).

### JS / TS

```ts
import { brand, tokens, logos, monogramSvg, themeScript, themeColor } from "@aurynix/brand";

brand.tagline;                // "Built carefully. Shipped for real."
brand.products;               // [{ slug: "pulse", name: "Aurynix Pulse", tagline, url, docs, … }, …]
tokens.theme.light.accent;    // "#8b1c2c"
logos.lockupSmallDark;        // "logo/lockup-small-dark.svg"
```

### Favicons and social

Copy from [`favicon/`](favicon) into the public folder. In Next.js App Router: `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`, and `social/og-en.png` as `app/opengraph-image.png`.

### Python / other stacks

Read [`tokens/tokens.json`](tokens/tokens.json) and [`brand.json`](brand.json) directly. They are plain JSON.

---

## Logo

Logo 2.0 is a cross-stitch (tatreez) monogram: an "A" stitched in ink above its burgundy reflection, with a small cross at the centre. The wordmark is "Aurynix" with a stitched "X".

| File | Use it for | Light backgrounds | Dark backgrounds |
|---|---|---|---|
| **Lockup** `lockup-light` / `-dark` | Default logo, above 60 px tall: hero, slides, print | <img src="logo/lockup-light.svg" height="40" /> | <img src="png/lockup-dark@2x.png" height="40" /> |
| **Small lockup** `lockup-small-light` / `-dark` | Headers, footers, anything 24–60 px tall. Heavier stitches so it stays crisp | <img src="logo/lockup-small-light.svg" height="32" /> | <img src="png/lockup-small-dark@2x.png" height="32" /> |
| **Arabic small lockup** `lockup-ar-small-light` / `-dark` | Headers and footers of Arabic pages (أورينكس) | <img src="logo/lockup-ar-small-light.svg" height="32" /> | <img src="png/lockup-ar-small-dark@2x.png" height="32" /> |
| **Monogram** `monogram-light` / `-dark` | The mark on its own: hero art, stamps, watermarks | <img src="logo/monogram-light.svg" height="56" /> | <img src="png/monogram-dark-512.png" height="56" /> |
| **App icon** `monogram-app-icon` | Favicon, app icon, avatar (burgundy tile) | <img src="logo/monogram-app-icon.svg" height="56" /> | same file |
| **Wordmark** `wordmark-light` / `-dark` (+ `-small-`) | Where the monogram is already shown nearby | <img src="logo/wordmark-light.svg" height="32" /> | <img src="png/wordmark-dark@2x.png" height="32" /> |
| **Display** `display-light` / `-dark` | Large decorative headings only: covers, banners, merch | <img src="logo/display-light.svg" height="28" /> | <img src="png/display-dark@2x.png" height="28" /> |

**Colours in the logo:** ink `#18120F` and burgundy `#8C1C24` on light backgrounds; cream `#F4EEE4` and soft red `#E0646A` on dark backgrounds.

**Rules**
- Use the `-light` files on light backgrounds and the `-dark` files on dark ones.
- Small files for 24–60 px; regular files above that. Minimum size: 24 px tall for a lockup, 16 px for the app icon.
- Clear space around the logo: at least half the monogram's height on every side.
- Use the files as they are. Don't recolour, stretch, rotate, add shadows or gradients, or re-type the wordmark.
- The SVGs are the designer's files. To change the logo, replace them with new files from the designer, then run `npm run export`.

---

## Colour

Burgundy on cream paper, with olive as the second accent.

| | Light | Dark |
|---|---|---|
| Page `bg` / alternate bands `bg-sunk` | `#f6efe3` / `#fffcf7` | `#17120f` / `#201915` |
| Cards `surface` / chips `sand` | `#fffcf7` / `#ede2cf` | `#201915` / `#2b231e` |
| Lines `line` / `line-strong` | `#e3d8c6` / `#dccfb8` | `#3a2f28` / `#4b3e35` |
| Text `text` / `text-body` | `#2a211c` / `#4a3f37` | `#f2e8da` / `#ddd0bf` |
| Muted / faint text | `#5a4e45` / `#6b5e52` | `#c4b6a6` / `#a99a8a` |
| Accent (text, links) / strong | `#8b1c2c` / `#5e1019` | `#ee8f99` / `#f7b8be` |
| Accent soft (tints) | `#f4e2df` | `#3b2024` |
| Fill (buttons, one block per page) / hover | `#8b1c2c` / `#5e1019` | `#8b1c2c` / `#a42536` |
| Text on fill / muted on fill | `#fff7ee` / `#f3d9c9` | `#fff7ee` / `#f3d9c9` |
| Olive (live, section marks) on `live-bg` | `#4f6b3a` on `#e6ebdc` | `#a3c18a` on `#263020` |

Every text pair meets **WCAG AA** (4.5:1) in both themes; `npm run build` prints the check.

**Rules**
- Burgundy `accent` is for text, links, focus rings and small highlights. In dark mode it turns soft pink, because burgundy text is unreadable on near-black.
- Solid burgundy `fill` is for buttons and at most one block per page (aurynix.dev's contact box). It stays burgundy in both themes because the text on it is light.
- Olive marks "live" and status. Keep surfaces cream/paper.
- No shadows, no gradients. Depth comes from the paper tones and thin lines.

---

## Typography

| Role | Font | Weights | Variable |
|---|---|---|---|
| Latin headings | **Bricolage Grotesque** | 800 | `--font-bricolage` |
| Latin body and UI | **Instrument Sans** | 400 · 500 · 600 · 700 | `--font-instrument` |
| Labels, figures, code | **JetBrains Mono** | 500 | `--font-jetbrains` |
| Arabic headings | **Reem Kufi** | 500 · 700 | `--font-reem` |
| Arabic body and UI | **IBM Plex Sans Arabic** | 400 · 600 | `--font-plex-ar` |

All five are free on Google Fonts and self-hosted by `next/font`. Each Latin stack ends in its Arabic partner, so mixed text picks the right face per glyph. Section eyebrows use `label-mono`: JetBrains Mono, 12 px, uppercase, 0.08em tracking.

**Arabic pages** (`lang="ar" dir="rtl"`): `base.css` switches headings to Reem Kufi, resets letter-spacing to 0, loosens line-height (headings 1.3, paragraphs 1.8) and sets `label-mono` in IBM Plex Sans Arabic, because JetBrains Mono has no Arabic. Use the `text-display-ar` size for Arabic hero headlines.

---

## Naming & voice

- The company is **Aurynix**: capital A, never `AURYNIX` or `AuryNix` in prose. Lowercase only in code, URLs and package names. In Arabic copy it stays "Aurynix" in Latin script; أورينكس appears only in the Arabic logo.
- Products: **Aurynix &lt;Word&gt;**, one short word. Full name on first mention, then the short name ("Aurynix Nexus" → "Nexus").
- Repos: `aurynix-<product>` · Domains: `<product>.aurynix.dev` · npm scope: `@aurynix`.
- Keep product names and technical terms (GitHub, API, CI) in Latin script in Arabic copy. Arabic copy is formal Modern Standard Arabic.
- Voice: plain, specific and confident. Show proof (live status, metrics, real deployments) instead of hype. **"Built carefully. Shipped for real."** · *«نبني بعناية. ونُطلق فعلًا.»*

| Product | Tagline | App | API docs |
|---|---|---|---|
| Aurynix Pulse | AI lead qualification | https://pulse.aurynix.dev | https://pulse-api.aurynix.dev/docs |
| Aurynix Nexus | AI business assistant | https://nexus.aurynix.dev | |
| Aurynix Apex | ML lead scoring | https://apex.aurynix.dev | https://apex-api.aurynix.dev/docs |

---

## Changing the brand

1. Edit [`tokens/tokens.json`](tokens/tokens.json) (colours, fonts, type, radii) or [`brand.json`](brand.json) (names, copy, products).
2. `npm run build` regenerates `css/` and `dist/` and prints the contrast check.
3. New logo files from the designer go in `logo/` (same file names); `npm run export` regenerates `png/` and the PWA icons (needs `rsvg-convert`). `favicon.ico`, `apple-touch-icon.png` and `icon-512.png` are the designer's own files: replace them directly.
4. The Open Graph cards in `social/` are the ones aurynix.dev generates; re-save them from the site when its headline changes.
5. Bump `version` in `package.json`, commit, and tag (`git tag v2.1.0 && git push --tags`). Projects then update their pin.

### Upgrading from v1 (violet)

v2.0.0 replaces the violet identity, so most names changed: the colour tokens follow aurynix.dev today (`--text`, `--fill`, `--olive`, …), the fonts are new, the logo files are Logo 2.0, `markSvg` is now `monogramSvg`, and shadows/gradients are gone. The v1 kit is kept on the [`backup/v1-violet`](https://github.com/Aurynix/aurynix-brand/tree/backup/v1-violet) branch and the `v1.0.0` tag, so projects pinned to `#v1.0.0` keep working until they upgrade.

### Open item

There is no regular-size Arabic lockup yet (the designer sent only the small one). The Arabic Open Graph card uses a stand-in until it arrives; when it does, add `lockup-ar-light.svg` / `lockup-ar-dark.svg` here and update aurynix.dev.

---

## Licence

Two kinds of material, two sets of terms (full text in [`LICENSE`](LICENSE)):

- **Code** (`css/`, `dist/`, `scripts/`, `tokens/`, `examples/`, `brand.json`): MIT. Reuse the code freely.
- **Brand assets** (the Aurynix name and logos, and everything in `logo/`, `png/`, `favicon/` and `social/`): © Aurynix, all rights reserved. Not licensed for reuse outside Aurynix projects.
