import { cva, type VariantProps } from 'class-variance-authority';

// `@container` lets the x axis drop labels when the chart is narrow, whatever the viewport.
// `relative` keeps the sr-only table inside the chart instead of widening the page.
export const barChartVariants = cva(
  '@container relative grid w-full grid-cols-[auto_1fr] gap-x-2 gap-y-1 font-sans text-caption text-muted-foreground tabular-nums'
);

export const barChartPlotVariants = cva('w-full overflow-visible', {
  variants: { size: { sm: 'h-40', md: 'h-56', lg: 'h-72' } },
  defaultVariants: { size: 'md' },
});

export type BarChartVariants = VariantProps<typeof barChartPlotVariants>;
