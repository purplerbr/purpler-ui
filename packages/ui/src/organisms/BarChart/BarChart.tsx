import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { barChartPlotVariants, barChartVariants, type BarChartVariants } from './BarChart.variants';

export interface BarChartDatum {
  label: string;
  /** Non-negative; negative values draw as zero. */
  value: number;
}

export type BarChartProps = Omit<ComponentProps<'div'>, 'children'> &
  BarChartVariants & {
    /** Names the chart image and its data table for screen readers. */
    caption: string;
    data: readonly BarChartDatum[];
    /** Formats the y ticks, the bar titles and the table values, such as `formatMoney`. */
    formatValue?: ((value: number) => string) | undefined;
    /** Header of the label column in the accessible table. */
    labelHeader?: string | undefined;
    /** Header of the value column in the accessible table. */
    valueHeader?: string | undefined;
  };

const TARGET_TICKS = 4;
const MAX_X_LABELS = 6;
const BAR_GAP = 0.15;
const NUMBER = new Intl.NumberFormat('pt-BR');
const formatNumber = (value: number) => NUMBER.format(value);

/** Evenly spaced ticks from 0 on a 1-2-5 step; all zeros give only the baseline. */
function niceTicks(max: number, integers: boolean): number[] {
  if (max <= 0) return [0];
  const rough = max / TARGET_TICKS;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const nice = ([1, 2, 5, 10].find((n) => n * magnitude >= rough) ?? 10) * magnitude;
  const step = integers ? Math.max(1, nice) : nice;
  const count = Math.ceil(max / step);
  // toPrecision drops float noise such as 0.6000000000000001.
  return Array.from({ length: count + 1 }, (_, index) => Number((index * step).toPrecision(12)));
}

/** Simple SVG bar chart for a daily series, with an sr-only table holding the same data. */
export function BarChart({
  className,
  caption,
  data,
  formatValue = formatNumber,
  labelHeader = 'Data',
  valueHeader = 'Valor',
  size,
  ...props
}: BarChartProps) {
  const values = data.map((datum) => Math.max(0, datum.value));
  const ticks = niceTicks(Math.max(0, ...values), values.every(Number.isInteger));
  const top = ticks.at(-1) || 1;
  const width = Math.max(data.length, 1);
  const labelEvery = Math.ceil(data.length / MAX_X_LABELS);

  return (
    <div data-slot="bar-chart" className={cn(barChartVariants(), className)} {...props}>
      <div
        data-slot="bar-chart-y-axis"
        aria-hidden="true"
        className="flex flex-col-reverse justify-between text-end"
      >
        {ticks.map((tick) => (
          <div key={tick} className="flex h-0 items-center justify-end">
            {formatValue(tick)}
          </div>
        ))}
      </div>
      <svg
        role="img"
        aria-label={caption}
        viewBox={`0 0 ${String(width)} 100`}
        preserveAspectRatio="none"
        className={barChartPlotVariants({ size })}
      >
        {ticks.map((tick) => {
          const y = 100 - (tick / top) * 100;
          return (
            <line
              key={tick}
              x1={0}
              x2={width}
              y1={y}
              y2={y}
              vectorEffect="non-scaling-stroke"
              className={tick === 0 ? 'stroke-muted-foreground' : 'stroke-border'}
            />
          );
        })}
        {data.map((datum, index) => {
          const height = ((values[index] ?? 0) / top) * 100;
          return (
            <rect
              key={index}
              x={index + BAR_GAP}
              y={100 - height}
              width={1 - 2 * BAR_GAP}
              height={height}
              className="fill-primary"
            >
              <title>{`${datum.label}: ${formatValue(datum.value)}`}</title>
            </rect>
          );
        })}
      </svg>
      <div data-slot="bar-chart-x-axis" aria-hidden="true" className="col-start-2 flex">
        {data.map((datum, index) => (
          // Centered on its bar; the last label keeps half a step free so it never overflows.
          <div key={index} className="flex min-w-0 flex-1 justify-center whitespace-nowrap">
            {index % labelEvery === 0 && index + labelEvery / 2 < data.length ? (
              <span className={cn((index / labelEvery) % 2 === 1 && '@max-sm:hidden')}>
                {datum.label}
              </span>
            ) : null}
          </div>
        ))}
      </div>
      {/* A table ignores height and overflow, so a sr-only table would still grow the page below the
          chart; the wrapper clips it. */}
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
