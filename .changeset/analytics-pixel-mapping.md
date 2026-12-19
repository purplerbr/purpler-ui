---
'@purplerbr/analytics': minor
---

Fix the Meta Pixel mapping: `select_item` (was `Lead`) and `view_item_list` (was `ViewContent`) now go to GA4 only, so `ViewContent` means a product page view. New events `sign_up` (GA4 `sign_up`, Pixel `CompleteRegistration`) and `login` (GA4 `login`, no Pixel event), both with `method`. Pixel `contents` carry `item_price` in BRL, and `view_item` and `add_to_cart` add `content_name`.
