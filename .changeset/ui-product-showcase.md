---
'@purplerbr/ui': minor
---

Add `ProductCard` (`@purplerbr/ui/product-card`) and `ProductShowcase` (`@purplerbr/ui/product-showcase`), the featured products of the store home. `ProductShowcase` takes the merchant's `title` and `products` (`{ name, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href }`, in integer cents) in three styles listed in `PRODUCT_SHOWCASE_VARIANTS` (`grid`, `carousel`, `compact`; default `grid`). The carousel is a CSS scroll-snap row that works without JS. Each `ProductCard` (`layout`: `vertical` or `horizontal`) shows the photo, the name as a link that covers the card, the price formatted with `formatMoney` and, when `compareAtPriceCents` is higher, the "Oferta!" badge and the struck price, read as "De … por …". The "Adicionar ao carrinho" button shows only with `onAddToCart`, because the cart lives in the app.
