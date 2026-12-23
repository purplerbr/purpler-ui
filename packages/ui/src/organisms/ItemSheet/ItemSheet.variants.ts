import { cva } from 'class-variance-authority';

export const itemSheetVariants = cva('gap-0 font-sans');
export const itemSheetFooterVariants = cva(
  'sticky bottom-0 mt-auto flex items-center gap-3 border-t border-border bg-background p-4'
);
