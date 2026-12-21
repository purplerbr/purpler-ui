import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { progressVariants, type ProgressVariants } from './Progress.variants';

export type ProgressProps = Omit<ComponentProps<'progress'>, 'value' | 'max'> &
  ProgressVariants & {
    value: number;
    max?: number;
    /** Names the bar for screen readers, such as “Interações usadas”. */
    label: string;
  };

/** A determinate bar; the surrounding text carries the numbers, the color never does alone. */
export function Progress({ className, tone, value, max = 100, label, ...props }: ProgressProps) {
  return (
    <progress
      data-slot="progress"
      className={cn(progressVariants({ tone }), className)}
      value={Math.min(Math.max(value, 0), max)}
      max={max}
      aria-label={label}
      {...props}
    />
  );
}
