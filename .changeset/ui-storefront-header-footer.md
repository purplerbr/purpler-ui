---
'@purplerbr/ui': minor
---

Add `StorefrontHeader` (`@purplerbr/ui/storefront-header`) and `StorefrontFooter` (`@purplerbr/ui/storefront-footer`), the header and footer of the store home, each with three styles listed in `STOREFRONT_HEADER_VARIANTS` (`classic`, `centered`, `minimal`; default `classic`) and `STOREFRONT_FOOTER_VARIANTS` (`columns`, `centered`, `minimal`; default `columns`). They take only data: store name and logo, the menu (links and groups such as "Loja" with the categories), the search page, account and cart links, the cart count, social links and the footer columns. Colors come from the store theme. Menus open on native `<details>`, the search is a GET form, and links go through `renderLink` (default `renderStorefrontAnchor`), so the server render works without JS; with JS, Esc closes an open group and following a link closes the menu.
