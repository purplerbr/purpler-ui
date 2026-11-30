---
'@purplerbr/ui': minor
---

Add `BarChart` (`@purplerbr/ui/bar-chart`): a simple SVG bar chart for a daily series (up to about 92 points), with no chart library. It takes `data` (`{ label, value }[]`), a `caption` that names the chart image and its table, an optional `formatValue` (such as `formatMoney`) and `size` (`sm`, `md`, `lg`; default `md`). The width follows the container; bars use `primary`, gridlines `border` and labels `muted-foreground`. The y axis has a few ticks on a 1-2-5 step (whole numbers when every value is whole), the x axis labels about six points, and an all-zero series shows only the baseline. Screen readers get the same data in a visually hidden table (`labelHeader`, `valueHeader`); each bar has a native hover title.
