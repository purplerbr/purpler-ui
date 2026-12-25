import { cva } from 'class-variance-authority';

export const tabsVariants = cva('w-full font-sans text-foreground');

// Sideways scroll only: the divider is an inset shadow, so no trigger overflows it by a pixel.
export const tabsListVariants = cva(
  'flex w-full items-center gap-1 overflow-x-auto overflow-y-hidden inset-shadow-[0_-1px_0_0] inset-shadow-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
);

export const tabsTriggerVariants = cva([
  'relative inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap',
  // Square bottom: a rounded border-b curves into a "smile" under the label.
  'rounded-t-sm rounded-b-none border-b-2 border-transparent px-3 text-small font-semibold text-muted-foreground',
  'transition-colors motion-reduce:transition-none hover:text-foreground',
  'data-[state=active]:border-primary data-[state=active]:text-foreground',
  // Inset: the list scrolls (overflow clips both axes), so an outside outline would be cut.
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
  'disabled:cursor-not-allowed disabled:opacity-50',
]);

// A forced-mounted panel is only hidden by CSS, so the inactive state needs `hidden`.
export const tabsContentVariants = cva([
  'pt-4 text-body rounded-sm data-[state=inactive]:hidden',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);
