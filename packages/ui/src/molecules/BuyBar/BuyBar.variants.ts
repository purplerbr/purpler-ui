import { cva } from 'class-variance-authority';

// Sticky like the CartBar; from `md` up the page keeps the buy button in view by itself.
export const buyBarVariants = cva(
  'sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t border-border bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] font-sans text-foreground md:hidden [html:has(&)]:scroll-pb-24'
);
