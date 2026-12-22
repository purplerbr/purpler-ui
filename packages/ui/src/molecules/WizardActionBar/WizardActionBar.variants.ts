import { cva } from 'class-variance-authority';

export const wizardActionBarVariants = cva(
  [
    'flex flex-wrap items-center justify-between gap-3',
    'border-t border-border bg-card px-4 py-3 font-sans md:px-8 md:py-3.5',
  ],
  {
    variants: {
      position: {
        // Sticky in the page from `md` up; fixed to the screen bottom on mobile, where the thumb is.
        sticky: [
          'sticky bottom-0 z-40',
          'max-md:fixed max-md:inset-x-0 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]',
        ],
        static: '',
      },
      stackOnMobile: { true: 'max-md:flex-col-reverse max-md:items-stretch', false: '' },
    },
    defaultVariants: { position: 'sticky', stackOnMobile: false },
  }
);

export const wizardActionBarStatusVariants = cva('text-small text-muted-foreground max-md:w-full', {
  variants: { stackOnMobile: { true: 'max-md:order-last', false: 'max-md:order-first' } },
  defaultVariants: { stackOnMobile: false },
});

export const wizardActionBarGroupVariants = cva('flex items-center gap-3', {
  variants: {
    stackOnMobile: {
      // The main action goes on top.
      true: 'max-md:ml-0 max-md:flex-col-reverse max-md:items-stretch max-md:[&>button]:whitespace-nowrap',
      false: 'max-md:flex-1 max-md:[&>button]:flex-1',
    },
  },
  defaultVariants: { stackOnMobile: false },
});
