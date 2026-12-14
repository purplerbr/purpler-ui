---
'@purplerbr/analytics': minor
---

Store events (ADR 0031): `view_item`, `search`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`, translated to the GA4 recommended events and, when mapped, to the Meta Pixel standard events (`Purchase` carries the order id as `eventID`). `AnalyticsItem` takes an optional `quantity` (1 by default), now sent in every GA4 item.
