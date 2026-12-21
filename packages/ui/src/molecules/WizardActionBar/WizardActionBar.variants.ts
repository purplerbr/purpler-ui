import { cva } from 'class-variance-authority';

// Sticky in the page from `md` up; fixed to the screen bottom on mobile, where the thumb is.
export const wizardActionBarVariants = cva([
  'sticky bottom-0 z-40 flex flex-wrap items-center justify-between gap-3',
  'border-t border-border bg-card px-4 py-3 font-sans md:px-8 md:py-3.5',
  'max-md:fixed max-md:inset-x-0 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]',
]);

export const wizardActionBarStatusVariants = cva(
  'text-small text-muted-foreground max-md:order-first max-md:w-full'
);

export const wizardActionBarGroupVariants = cva(
  'flex items-center gap-3 max-md:flex-1 max-md:[&>button]:flex-1'
);
