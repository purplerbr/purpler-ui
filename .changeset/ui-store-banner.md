---
'@purplerbr/ui': minor
---

Add `StoreBanner` (`@purplerbr/ui/store-banner`), the banners of the store home, in three styles listed in `STORE_BANNER_VARIANTS` (`single`, `carousel`, `grid`; default `single`). Each banner is `{ desktopSrc, mobileSrc, desktopSrcSet?, mobileSrcSet?, alt, href? }`, rendered as a `<picture>` (desktop 3:1 from 48rem, mobile 4:3); the first one loads with high priority and the others lazily. The carousel scrolls with CSS scroll-snap and works without JS; its arrows and dots need JS and hide without it. Links go through `renderLink`. Also add `formatMoney(cents)`, which formats integer cents as BRL in pt-BR and throws on anything else.
