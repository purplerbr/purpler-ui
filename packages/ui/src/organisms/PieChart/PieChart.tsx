import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { pieChartPlotVariants, pieChartVariants, type PieChartVariants } from './PieChart.variants';

export interface PieChartDatum {
  label: string;
  /** Non-negative; negative values count as zero. */
  value: number;
}

export type PieChartProps = Omit<ComponentProps<'div'>, 'children'> &
  PieChartVariants & {
    /** Names the chart image and its data table for screen readers. */
    caption: string;
    data: readonly PieChartDatum[];
    /** Formats the slice titles, the legend and the table values, such as `formatMoney`. */
    formatValue?: ((value: number) => string) | undefined;
    /** Header of the label column in the accessible table. */
    labelHeader?: string | undefined;
    /** Header of the value column in the accessible table. */
    valueHeader?: string | undefined;
  };

// Full class names, so Tailwind sees them. Past five slices the colors repeat: group the tail.
const COLORS = [
  { stroke: 'stroke-primary', swatch: 'bg-primary' },
  { stroke: 'stroke-chart-2', swatch: 'bg-chart-2' },
  { stroke: 'stroke-chart-3', swatch: 'bg-chart-3' },
  { stroke: 'stroke-chart-4', swatch: 'bg-chart-4' },
  { stroke: 'stroke-chart-5', swatch: 'bg-chart-5' },
] as const;
const RADIUS = 40;
const NUMBER = new Intl.NumberFormat('pt-BR');
const PERCENT = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const formatNumber = (value: number) => NUMBER.format(value);

/** Donut chart in SVG with a legend and an sr-only table holding the same data. */
export function PieChart({
  className,
  caption,
  data,
  formatValue = formatNumber,
  labelHeader = 'Item',
  valueHeader = 'Valor',
  size,
  ...props
}: PieChartProps) {
  const values = data.map((datum) => Math.max(0, datum.value));
  const total = values.reduce((sum, value) => sum + value, 0);
  const shares = values.map((value) => (total > 0 ? value / total : 0));
  const starts = shares.map((_, index) => shares.slice(0, index).reduce((a, b) => a + b, 0));

  return (
    <div data-slot="pie-chart" className={cn(pieChartVariants(), className)} {...props}>
      <svg
        role="img"
        aria-label={caption}
        viewBox="0 0 100 100"
        className={pieChartPlotVariants({ size })}
      >
        <circle cx={50} cy={50} r={RADIUS} fill="none" strokeWidth={20} className="stroke-muted" />
        {/* A dash on a circle path has no arc to degenerate, so one 100% slice is a full ring. */}
        {data.map((datum, index) => {
          const share = shares[index] ?? 0;
          return share > 0 ? (
            <circle
              key={index}
              cx={50}
              cy={50}
              r={RADIUS}
              fill="none"
              strokeWidth={20}
              pathLength={100}
              strokeDasharray={`${String(share * 100)} ${String(100 - share * 100)}`}
              strokeDashoffset={-(starts[index] ?? 0) * 100}
              className={COLORS[index % COLORS.length]?.stroke}
            >
              <title>{`${datum.label}: ${formatValue(datum.value)}`}</title>
            </circle>
          ) : null;
        })}
      </svg>
      <ul data-slot="pie-chart-legend" aria-hidden="true" className="grid min-w-0 flex-1 gap-2">
        {data.map((datum, index) => (
          <li key={index} className="flex items-center gap-2">
            <span
              className={cn('size-3 shrink-0 rounded-sm', COLORS[index % COLORS.length]?.swatch)}
            />
            <span className="min-w-0 flex-1 truncate">{datum.label}</span>
            <span className="text-muted-foreground">{formatValue(datum.value)}</span>
            <span className="w-14 text-end text-muted-foreground">
              {PERCENT.format(shares[index] ?? 0)}
            </span>
          </li>
        ))}
      </ul>
      {/* A table ignores height and overflow, so the wrapper clips it. */}
      <div className="sr-only">
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{labelHeader}</th>
              <th scope="col">{valueHeader}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((datum, index) => (
              <tr key={index}>
                <th scope="row">{datum.label}</th>
                <td>{formatValue(datum.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
