import { cva } from 'class-variance-authority';

// Sticky, not fixed: it never covers the footer. The page gets scroll padding so focus is not hidden.
export const cartBarVariants = cva(
  'sticky bottom-0 z-30 flex flex-col gap-2 border-t border-border bg-background p-4 font-sans [html:has(&)]:scroll-pb-32'
);
