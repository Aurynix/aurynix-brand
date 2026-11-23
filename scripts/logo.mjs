#!/usr/bin/env node
// Generates every SVG in logo/ and social/ — the mark, glyph, wordmark, lockups and OG card.
// The mark matches aurynix.dev's public/brand/logo.png; the wordmark is "Aurynix" in
// Inter ExtraBold with -0.025em tracking (the site header: font-extrabold tracking-tight),
// converted to outlines so it renders without the font installed.
// Run: npm run logo   (needs dev deps: opentype.js, @fontsource/inter)
import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const opentype = require("opentype.js");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fontFile = (w) => require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`);
const fonts = Object.fromEntries([400, 500, 700, 800].map((w) => [w, opentype.loadSync(fontFile(w))]));

// ── Brand constants (keep in sync with tokens/tokens.json) ──
const C = {
  m1: "#8f80ff", m2: "#5f4fd6",          // mark gradient
  accent: "#5b46e2", accentDark: "#6a58ec",
  ink: "#15122b", inkDark: "#f4f2ff", white: "#ffffff",
  bg: "#fbfaff", muted: "#4a4570", accentText: "#4b36d9",
};
// The "A": outer triangle, counter, and the cut between the legs (32-unit grid).
const A = "M16 7 L26 25 H6 Z M16 13.6 L18.4 19.4 H13.6 Z M12.4 22.9 H19.6 L21.2 25 H10.8 Z";
const RX = 8; // tile corner radius on the 32 grid (25%) — measured against the site logo

// Same gradient as the site's logo.png / app icon.svg: top-left → 50% across the bottom (≈153°).
// CSS equivalent for UI: linear-gradient(153deg, #8f80ff 0%, #5f4fd6 82%).
const cssGrad = (id) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="${C.m1}"/><stop offset="1" stop-color="${C.m2}"/></linearGradient>`;

// Text → outlined path, with tracking (em) and kerning.
function outline(text, weight, size, trackingEm = 0) {
  const font = fonts[weight], scale = size / font.unitsPerEm, tr = trackingEm * size;
  const glyphs = font.stringToGlyphs(text);
  const path = new opentype.Path();
  let x = 0;
  glyphs.forEach((g, i) => {
    path.extend(g.getPath(x, 0, size));
    x += g.advanceWidth * scale;
    if (i < glyphs.length - 1) x += tr + font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  const bb = path.getBoundingBox();
  return { d: path.toPathData(2), bb, width: x, cap: (font.tables.os2.sCapHeight * size) / font.unitsPerEm };
}

const svg = (vb, body, title = "Aurynix") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}">\n<title>${title}</title>\n${body}\n</svg>\n`;
const out = (f, s) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), s); };
const glyph = (fill) => `<path fill="${fill}" fill-rule="evenodd" d="${A}"/>`;
const tile = (id) => `<defs>${cssGrad(id)}</defs><rect width="32" height="32" rx="${RX}" fill="url(#${id})"/>${glyph("#fff")}`;
const flatTile = (bg, fg) => `<rect width="32" height="32" rx="${RX}" fill="${bg}"/>${glyph(fg)}`;

// ── Mark ──
out("logo/mark.svg", svg("0 0 32 32", tile("aurynix-mark")));
out("logo/mark-ink.svg", svg("0 0 32 32", flatTile(C.ink, "#fff")));
out("logo/mark-white.svg", svg("0 0 32 32", flatTile("#fff", C.accent)));
out("logo/mark-maskable.svg", svg("0 0 32 32",
  `<defs>${cssGrad("aurynix-mask")}</defs><rect width="32" height="32" fill="url(#aurynix-mask)"/><g transform="translate(16 16) scale(.72) translate(-16 -16)">${glyph("#fff")}</g>`));

// ── Glyph only ──
for (const [n, fill] of [["glyph", C.accent], ["glyph-ink", C.ink], ["glyph-white", C.white]])
  out(`logo/${n}.svg`, svg("6 7 20 18", glyph(fill)));
out("logo/glyph-gradient.svg", svg("6 7 20 18",
  `<defs><linearGradient id="aurynix-glyph" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${C.m1}"/><stop offset="1" stop-color="${C.m2}"/></linearGradient></defs><path fill="url(#aurynix-glyph)" fill-rule="evenodd" d="${A}"/>`));

// ── Wordmark ──
const wm = outline("Aurynix", 800, 100, -0.025);
const { bb } = wm;
const wmVB = [bb.x1, bb.y1, bb.x2 - bb.x1, bb.y2 - bb.y1].map((n) => n.toFixed(2)).join(" ");
for (const [n, fill] of [["wordmark", C.ink], ["wordmark-white", C.white], ["wordmark-dark", C.inkDark], ["wordmark-accent", C.accent]])
  out(`logo/${n}.svg`, svg(wmVB, `<path fill="${fill}" d="${wm.d}"/>`));

// ── Horizontal lockup: 64px mark, cap height = half the mark, gap 0.3 × mark ──
const s = 32 / wm.cap, gx = 64 + 19, base = 32 + 16;
const lw = Math.ceil(gx + bb.x2 * s + 2);
const lockup = (markBody, txt) => svg(`0 0 ${lw} 64`,
  `<g transform="scale(2)">${markBody}</g><path fill="${txt}" transform="translate(${gx} ${base}) scale(${s.toFixed(4)})" d="${wm.d}"/>`);
out("logo/lockup.svg", lockup(tile("aurynix-lockup"), C.ink));
out("logo/lockup-dark.svg", lockup(tile("aurynix-lockup-dark"), C.inkDark));
out("logo/lockup-white.svg", lockup(flatTile("#fff", C.ink), C.white));
out("logo/lockup-ink.svg", lockup(flatTile(C.ink, "#fff"), C.ink));

// ── Stacked lockup ──
const s2 = 22 / wm.cap, tw = bb.x2 * s2, SW = Math.ceil(Math.max(tw + 4, 64));
out("logo/lockup-stacked.svg", svg(`0 0 ${SW} 112`,
  `<g transform="translate(${(SW - 64) / 2} 0) scale(2)">${tile("aurynix-stack")}</g><path fill="${C.ink}" transform="translate(${((SW - tw) / 2).toFixed(2)} 104) scale(${s2.toFixed(4)})" d="${wm.d}"/>`));

// ── Social card 1200×630, in the aurynix.dev style (all text outlined) ──
const line = (text, weight, size, track, x, y, fill) => {
  const o = outline(text, weight, size, track);
  return { svg: `<path fill="${fill}" transform="translate(${x} ${y})" d="${o.d}"/>`, width: o.width };
};
const h1a = line("AI systems that", 800, 96, -0.045, 72, 268, C.ink);
const h1b = line("ship.", 800, 96, -0.045, 72, 360, C.ink);
const h1c = line("Not demos.", 800, 96, -0.045, 72 + h1b.width + 20, 360, C.accent);
const sub1 = line("Production AI products for sales and", 400, 30, 0, 72, 430, C.muted);
const sub2 = line("business teams.", 400, 30, 0, 72, 472, C.muted);
const url = line("aurynix.dev", 700, 28, 0, 72, 566, C.accentText);
const ogWm = (48 * 0.62) / wm.cap; // wordmark beside a 64px mark, like the site header
out("social/og-default.svg", svg("0 0 1200 630", `<defs>
<radialGradient id="og-glow-a" cx="0.92" cy="0.02" r="0.55"><stop offset="0" stop-color="#ede9fe"/><stop offset="1" stop-color="#ede9fe" stop-opacity="0"/></radialGradient>
<radialGradient id="og-glow-b" cx="0.1" cy="1" r="0.5"><stop offset="0" stop-color="#f4f2fe"/><stop offset="1" stop-color="#f4f2fe" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="${C.bg}"/><rect width="1200" height="630" fill="url(#og-glow-a)"/><rect width="1200" height="630" fill="url(#og-glow-b)"/>
<g transform="translate(72 64) scale(2)">${tile("og-mark")}</g>
<path fill="${C.ink}" transform="translate(154 ${64 + 32 + (wm.cap * ogWm) / 2}) scale(${ogWm.toFixed(4)})" d="${wm.d}"/>
${[h1a, h1b, h1c, sub1, sub2, url].map((l) => l.svg).join("\n")}`, "Aurynix — AI systems that ship. Not demos."));

console.log(`Wrote logo/*.svg and social/og-default.svg (lockup ${lw}×64).`);
