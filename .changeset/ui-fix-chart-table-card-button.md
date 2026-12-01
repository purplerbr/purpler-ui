---
'@purplerbr/ui': patch
---

Fix the `DashboardLayout` sidebar stopping short of the viewport at the end of a page with a `BarChart`: the chart's screen reader table now sits inside a clipped wrapper, because a table ignores the height and overflow of `sr-only` and made the page taller than the layout. Also, the `ProductCard` add-to-cart button now wraps only between words, never inside one, even in a narrow card.
