import type { ComponentProps } from 'react';
import { Skeleton } from '../../atoms/Skeleton/Skeleton';
import { cn } from '../../utils/cn';
import { loadingBlockVariants } from './LoadingBlock.variants';

export type LoadingBlockProps = ComponentProps<'div'> & {
  /** What is loading, read by screen readers only. */
  label: string;
};

/** A busy section: the label for screen readers and skeletons; `children` replaces the default lines. */
export function LoadingBlock({ className, label, children, ...props }: LoadingBlockProps) {
  return (
    <div
      data-slot="loading-block"
      aria-busy="true"
      className={cn(loadingBlockVariants(), className)}
      {...props}
    >
      <span role="status" className="sr-only">
        {label}
      </span>
      {children ?? (
        <>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
        </>
      )}
    </div>
  );
}
