import { cva } from 'class-variance-authority';

// Fullscreen through the API sizes the element itself; the window mode (no API, as on iPhone) covers the page.
export const videoPlayerVariants = cva(
  'flex w-full flex-col overflow-hidden border-border bg-card font-sans text-card-foreground',
  {
    variants: {
      mode: {
        inline: 'rounded-lg border',
        fullscreen: 'h-full',
        window: 'fixed inset-0 z-50',
      },
    },
    defaultVariants: { mode: 'inline' },
  }
);

export const videoPlayerStageVariants = cva('relative grid min-h-0 place-items-center bg-muted', {
  variants: {
    expanded: { true: 'flex-1', false: 'aspect-video' },
  },
  defaultVariants: { expanded: false },
});

export const videoPlayerControlsVariants = cva(
  'flex flex-col gap-1 border-t border-border px-2 pt-2 pb-1'
);

export const videoPlayerRangeVariants = cva([
  'h-6 cursor-pointer accent-primary',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);

// No zoom animation, as in Select: the tokens have no keyframes, and an instant menu honors reduced motion.
export const videoPlayerMenuVariants = cva(
  'z-50 min-w-32 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md'
);

export const videoPlayerMenuItemVariants = cva([
  'relative flex min-h-10 cursor-pointer items-center rounded-sm py-2 ps-3 pe-9',
  'text-body outline-none select-none',
  'data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground',
]);
