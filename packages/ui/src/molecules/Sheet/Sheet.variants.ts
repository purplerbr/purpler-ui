import { cva, type VariantProps } from 'class-variance-authority';

// No slide animation: the tokens have no keyframes, and an instant panel already honors reduced motion.
// `pointer-events-auto`: the modal turns them off on the body; axe and clicks must still reach it.
export const sheetOverlayVariants = cva('pointer-events-auto fixed inset-0 z-50 bg-background/80');

export const sheetContentVariants = cva(
  'fixed z-50 flex flex-col gap-4 overflow-y-auto border-border bg-background text-foreground shadow-lg outline-none',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 max-h-dvh border-b',
        right: 'inset-y-0 right-0 h-dvh w-3/4 max-w-sm border-l',
        bottom: 'inset-x-0 bottom-0 max-h-dvh border-t',
        left: 'inset-y-0 left-0 h-dvh w-3/4 max-w-sm border-r',
      },
      // Right/left panels cap the width; top/bottom center and cap it from `md` up. Omitted: today's look.
      size: { sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { side: ['right', 'left'], size: 'md', className: 'max-w-lg' },
      { side: ['right', 'left'], size: 'lg', className: 'max-w-2xl' },
      { side: ['top', 'bottom'], size: 'sm', className: 'md:mx-auto md:max-w-sm' },
      { side: ['top', 'bottom'], size: 'md', className: 'md:mx-auto md:max-w-lg' },
      { side: ['top', 'bottom'], size: 'lg', className: 'md:mx-auto md:max-w-2xl' },
    ],
    defaultVariants: { side: 'right' },
  }
);

export const sheetCloseVariants = cva([
  'absolute top-3 right-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-button',
  'text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);

export type SheetContentVariants = VariantProps<typeof sheetContentVariants>;
