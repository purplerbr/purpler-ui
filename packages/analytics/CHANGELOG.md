# @purplerbr/analytics

## 0.3.0

### Minor Changes

- 7c1e244: Fix the Meta Pixel mapping: `select_item` (was `Lead`) and `view_item_list` (was `ViewContent`) now go to GA4 only, so `ViewContent` means a product page view. New events `sign_up` (GA4 `sign_up`, Pixel `CompleteRegistration`) and `login` (GA4 `login`, no Pixel event), both with `method`. Pixel `contents` carry `item_price` in BRL, and `view_item` and `add_to_cart` add `content_name`.

## 0.2.0

### Minor Changes

- 7f0426c: Store events (ADR 0031): `view_item`, `search`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`, translated to the GA4 recommended events and, when mapped, to the Meta Pixel standard events (`Purchase` carries the order id as `eventID`). `AnalyticsItem` takes an optional `quantity` (1 by default), now sent in every GA4 item.

## 0.1.0

### Minor Changes

- e08331c: New `@purplerbr/analytics` package, with no dependencies: `createAnalytics({ hosts, ga4Id?, metaPixelId? })` runs GA4 and the Meta Pixel only on the given hosts (ADR 0015). `start()` loads the official scripts (`gtag/js` and `fbevents.js`) with the page nonce, unless the visitor refused them or sends Global Privacy Control, and then deletes any tracking cookie left behind; the bootstrap (`dataLayer`, `gtag`, the `fbq` stub) ships in the bundle, with no inline script. GA4 is forced to Consent Mode with the ad signals always denied, no Google Signals, no ad personalization and host-only cookies that last 13 months; the Pixel starts with `autoConfig` off and no Advanced Matching, and never without its ID. `grant()` stores the "Ok" of the notice and `deny()` stores the refusal, revokes both tags, deletes `_ga*`, `_fbp` and `_fbc` on the host and its parent domains and reloads a page that ran them. The choice is versioned in `localStorage`. `track()` takes the single typed event map (`page_view`, `view_item_list`, `select_item`, `generate_lead`, `contact`, `faq_open`) and translates it with `toGa4` and `toPixel`; prices go in integer cents.
