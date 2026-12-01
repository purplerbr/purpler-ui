---
'@purplerbr/ui': minor
---

Add the `illustrated` style to `StorefrontHeader` (appended to `STOREFRONT_HEADER_VARIANTS`; `classic`, `centered` and `minimal` are unchanged) and the `DecorativeEdge` atom (`@purplerbr/ui/decorative-edge`, `variant`: `scallop` or `wave`, painted in the text color and hidden from screen readers). `illustrated` has a primary strip with a scalloped edge, the account pill (`accountLabel`, "Faça login ou Cadastre-se" by default), `topBarText` ("Bem-vindo(a)" by default) and the Instagram and WhatsApp icons (`instagramHref`, `whatsappHref`, each shown only when given); a logo row with a pill search, the big logo and up to 3 `shortcuts` (`{ href, label, imageSrc }`, named by the label) over an optional decorative `patternImageSrc`/`patternImageSrcSet` image; and a menu bar with dotted borders, separators and the current page in a pill. All new props are optional.
