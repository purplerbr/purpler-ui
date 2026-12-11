import { cva, type VariantProps } from 'class-variance-authority';

// `@container` stacks the legend under the donut when the chart is narrow, whatever the viewport.
// `relative` keeps the sr-only table inside the chart instead of widening the page.
export const pieChartVariants = cva(
  '@container relative flex w-full flex-col items-center gap-4 font-sans text-caption text-foreground tabular-nums @sm:flex-row'
);

export const pieChartPlotVariants = cva('shrink-0 -rotate-90', {
  variants: { size: { sm: 'size-32', md: 'size-44', lg: 'size-56' } },
  defaultVariants: { size: 'md' },
});

export type PieChartVariants = VariantProps<typeof pieChartPlotVariants>;
