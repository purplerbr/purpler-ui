import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { decorativeEdgeVariants, type DecorativeEdgeVariants } from './DecorativeEdge.variants';

export type DecorativeEdgeProps = Omit<ComponentProps<'div'>, 'children'> & DecorativeEdgeVariants;

// The wave stretches with the width; the scallop repeats, so its half circles keep their shape.
const WAVE_PATH = 'M0 24C240 0 480 0 720 24S1200 48 1440 24V48H0Z';

/** Scalloped or wavy edge drawn in the current text color; it is decoration, hidden from screen readers. */
export function DecorativeEdge({ className, variant = 'scallop', ...props }: DecorativeEdgeProps) {
  return (
    <div
      data-slot="decorative-edge"
      data-variant={variant}
      aria-hidden="true"
      className={cn(decorativeEdgeVariants({ variant }), className)}
      {...props}
    >
      {variant === 'wave' ? (
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block size-full">
          <path d={WAVE_PATH} />
        </svg>
      ) : null}
    </div>
  );
}
