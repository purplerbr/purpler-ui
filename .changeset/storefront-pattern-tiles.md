---
'@purplerbr/tokens': minor
'@purplerbr/ui': minor
---

New semantic pair `primary-soft` / `primary-soft-foreground`: the brand hue as a light surface. `buildStoreTheme()` derives it (lightness 0.8 and chroma up to 0.1 in light, 0.4 in dark) and fits its foreground to WCAG AA; the merchant's `foreground` sets its text color, as it does for `secondary`. Every token a store theme had before keeps its value; the CSS only gains the two new variables. Purpler: `brand-200` / `brand-900` in light, `brand-800` / `brand-100` in dark.

`StorefrontHeader` `illustrated`: the top strip, its scalloped edge, the account icon, the phone menu button and the first shortcut label use `primary-soft`, and the strip icons outline their focus in `primary-soft-foreground`. `patternImageSrc` is now a tile repeated at 120 px through an inline SVG pattern (no `style` attribute, so it passes a `style-src` CSP without `unsafe-inline`). Breaking: `patternImageSrcSet` is removed, because an SVG `<image>` takes no `srcset`; pass a single small tile in `patternImageSrc`.
