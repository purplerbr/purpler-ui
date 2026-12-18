import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { barListVariants } from './BarList.variants';

export interface BarListDatum {
  label: string;
  /** Non-negative; negative values draw as the minimum bar. */
  value: number;
}

export type BarListProps = Omit<ComponentProps<'table'>, 'children'> & {
  /** Names the list for screen readers. */
  caption: string;
  data: readonly BarListDatum[];
  /** Formats the value column and the row titles, such as `formatMoney`. */
  formatValue?: ((value: number) => string) | undefined;
  /** Header of the label column (screen readers only). */
  labelHeader?: string | undefined;
  /** Header of the value column (screen readers only). */
  valueHeader?: string | undefined;
};

const MIN_BAR_PERCENT = 2;
const NUMBER = new Intl.NumberFormat('pt-BR');
const formatNumber = (value: number) => NUMBER.format(value);

/** Ranked horizontal bars for categorical data with long names; a real table underneath. */
export function BarList({
  className,
  caption,
  data,
  formatValue = formatNumber,
  labelHeader = 'Item',
  valueHeader = 'Valor',
  ...props
}: BarListProps) {
  const max = Math.max(1, ...data.map((datum) => datum.value));

  return (
    <table
      data-slot="bar-list"
      aria-label={caption}
      className={cn(barListVariants(), className)}
      {...props}
    >
      <thead className="sr-only">
        <tr>
          <th scope="col">{labelHeader}</th>
          <th scope="col">{valueHeader}</th>
        </tr>
      </thead>
      <tbody>
        {data.map((datum, index) => {
          const formatted = formatValue(datum.value);
          const percent = Math.max(MIN_BAR_PERCENT, (Math.max(0, datum.value) / max) * 100);
          return (
            <tr key={index} className="block py-1 sm:table-row sm:py-0">
              <th
                scope="row"
                className="block text-start font-normal sm:table-cell sm:w-1/3 sm:py-1 sm:pe-2"
              >
                <span
                  className="line-clamp-2 sm:line-clamp-none sm:truncate"
                  title={`${datum.label} — ${formatted}`}
                >
                  {datum.label}
                </span>
              </th>
              <td className="block sm:table-cell sm:py-1">
                <div className="flex items-center gap-2">
                  <div className="h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      data-slot="bar-list-bar"
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${String(percent)}%` }}
                    />
                  </div>
                  <span className="w-24 shrink-0 text-end tabular-nums">{formatted}</span>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
