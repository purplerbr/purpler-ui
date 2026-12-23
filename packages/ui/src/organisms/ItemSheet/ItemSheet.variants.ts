import { cva } from 'class-variance-authority';

export const itemSheetVariants = cva(
  // Scroll padding keeps focus above the sticky footer; the close button stays visible on photos.
  'gap-0 scroll-pb-32 font-sans [&>button]:bg-background'
);
export const itemSheetFooterVariants = cva(
  'sticky bottom-0 mt-auto flex items-center gap-3 border-t border-border bg-background p-4'
);
