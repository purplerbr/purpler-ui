# @purplerbr/tokens

## 0.9.0

### Minor Changes

- 402ce96: Store theme: `titleSize` and `productTitleSize` scale the store name and the product title apart from the root font size.

## 0.8.0

### Minor Changes

- 710f8d7: - `StorefrontHeader` (`stitched`): `secondaryLogoSrc` e `secondaryLogoImage` mostram outro logo na faixa do celular, sem a pílula branca.
  - `StorefrontHeader`: `buttonStitching={false}` deixa sólidas as etiquetas dos atalhos (`illustrated`); `headerStitching={false}` esconde a costura (`illustrated` e `stitched`). Padrão ligado.
  - `StorefrontFooter` (`wave` em `primary-soft`): `logoOnSurface` tira a pílula branca do logo.
  - `ColorField` e `Switch`: novos componentes.
  - Tema de loja: `fontSize` (`default`, `large`, `extraLarge`) e `STORE_FONT_SIZES`.
  - Tema de loja: `colors` (cores próprias do lojista, só no claro, sem bloqueio por contraste), `STORE_COLOR_TOKENS` e `storeColorWarnings()`.

## 0.7.0

### Minor Changes

- 1245ee8: Add the Coruja store theme. The `stitched` header turns the mascot into the cart link, and the `wave` footer takes `surface="primary-soft"` to match it.
  The wave footer shows every profile of the stitched header.

## 0.6.0

### Minor Changes

- 06ce225: Adiciona uma cor de destaque exata ao tema Algodão e usa o destaque no botão dos cards de produto centralizados.

## 0.5.0

### Minor Changes

- 8ae687d: Adiciona Fredoka One às fontes autohospedadas de loja. O botão de adicionar ao carrinho do card centralizado usa o mesmo par de cores da faixa superior do cabeçalho ilustrado.

## 0.4.0

### Minor Changes

- a91fd04: New semantic pair `primary-soft` / `primary-soft-foreground`: the brand hue as a light surface. `buildStoreTheme()` derives it (lightness 0.8 and chroma up to 0.1 in light, 0.4 in dark) and fits its foreground to WCAG AA; the merchant's `foreground` sets its text color, as it does for `secondary`. Every token a store theme had before keeps its value; the CSS only gains the two new variables. Purpler: `brand-200` / `brand-900` in light, `brand-800` / `brand-100` in dark.
  
  `StorefrontHeader` `illustrated`: the top strip, its scalloped edge, the account icon, the phone menu button and the first shortcut label use `primary-soft`, and the strip icons outline their focus in `primary-soft-foreground`. `patternImageSrc` is now a tile repeated at 120 px through an inline SVG pattern (no `style` attribute, so it passes a `style-src` CSP without `unsafe-inline`). Breaking: `patternImageSrcSet` is removed, because an SVG `<image>` takes no `srcset`; pass a single small tile in `patternImageSrc`.

## 0.3.0

### Minor Changes

- 22648b1: New `CREDIT_TOKENS` (`credit-surface`, `credit-foreground`, `credit-mark`, exported as `credit`): the "Feito com Purpler" band of the store footer, white with the light Purpler logo colors (`brand-950` text, `brand-600` mark) in light and dark. Like the logo tokens, they stay out of `SEMANTIC_TOKENS`, so a store theme or preset never writes them.
- 2811101: `buildStoreTheme()` takes two optional colors: `secondary` sets the hue of the secondary surface (and of `sidebar-accent`), and `foreground` sets the hue and chroma (up to 0.08) of the text, of `card-foreground` and of the secondary and accent foregrounds. Both are fitted to WCAG AA like the rest of the theme; without them the output of every preset is byte-for-byte the same. New preset `algodao` ("Algodão", "Infantil e artesanal"): pink `#a2586f`, yellow `#fff3b0`, light blue `#c5e6f2`, brown text `#61321e`, `full` radius and Nunito.

## 0.2.2

### Patch Changes

- ed4e7df: `DashboardLayout` gets `storeLabel`: the current store name in the top bar below `lg`, on one line cut with an ellipsis, with a skeleton and a status while the store loads. Nav group labels use `text-muted-foreground`, and the `account` slot takes the padding of the `store` slot. `SEMANTIC_PAIRS` now checks `sidebar` × `muted-foreground`, `sidebar` × `primary`, `sidebar` × `ring` and `sidebar-accent` × `sidebar-primary`; the light store theme also fits `primary` against `sidebar`.

## 0.2.1

### Patch Changes

- aba308d: `--button-radius` (and the store theme `full` preset) is now `1.5rem` instead of `9999px`: single-line buttons stay pills, and a label that wraps to several lines gets a rounded rectangle instead of an ellipse.

## 0.2.0

### Minor Changes

- b659095: Add the `skeleton` color (`--skeleton`, utility `bg-skeleton`) for loading placeholders: `neutral-300` in light and `neutral-700` in dark, at least 1.3:1 on `background` and `card`. Like the logo colors, it stays out of the store theme.

## 0.1.0

### Minor Changes

- ba8e010: Novos tokens de cor do logo da Purpler, `brand-mark` (símbolo: uva 600 no claro, uva 300 no escuro) e `brand-wordmark` (nome: uva 950 no claro, areia 50 no escuro), nas variáveis `--brand-mark`/`--brand-wordmark` e nos utilitários `fill-brand-mark`/`fill-brand-wordmark`. Ficam fora dos tokens semânticos, então o tema de loja nunca muda o logo. Exporta `BRAND_LOGO_TOKENS`, `brandLogo` e o tipo `BrandLogoToken`.
- 8dfb458: Primeira versão: tokens da marca Balcão (paleta OKLCH, tokens semânticos claro e escuro, tipografia, raios, sombras, movimento, fontes auto-hospedadas e `buildStoreTheme()` com presets de loja) e a infraestrutura de `@purplerbr/ui` com `cn` e o átomo `Button`.
