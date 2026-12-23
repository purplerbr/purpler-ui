---
'@purplerbr/tokens': minor
'@purplerbr/ui': minor
---

- `StorefrontHeader` (`stitched`): `secondaryLogoSrc` e `secondaryLogoImage` mostram outro logo na faixa do celular, sem a pílula branca.
- `StorefrontHeader`: `buttonStitching={false}` deixa sólidas as etiquetas dos atalhos (`illustrated`); `headerStitching={false}` esconde a costura (`illustrated` e `stitched`). Padrão ligado.
- `StorefrontFooter` (`wave` em `primary-soft`): `logoOnSurface` tira a pílula branca do logo.
- `ColorField` e `Switch`: novos componentes.
- Tema de loja: `fontSize` (`default`, `large`, `extraLarge`) e `STORE_FONT_SIZES`.
- Tema de loja: `colors` (cores próprias do lojista, só no claro, sem bloqueio por contraste), `STORE_COLOR_TOKENS` e `storeColorWarnings()`.
