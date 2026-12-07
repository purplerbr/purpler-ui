---
'@purplerbr/ui': minor
---

`StorefrontHeader` `illustrated`: new `surface` prop fills the logo row (search, logo and shortcuts) with a store theme surface: `background` (default, as before), `primary-soft`, `secondary`, `accent` or `muted`, each with its AA foreground. `patternImageSrc` still tiles over the chosen fill. `STOREFRONT_HEADER_SURFACES` and `StorefrontHeaderSurface` list the names for the API and the apps; `storefrontIllustratedLogoRowVariants` holds the classes. The text store name, the logo and the shortcuts now outline their focus in the row text color, and the pill search draws its focus inside the field, since `ring` is not AA on every surface.
