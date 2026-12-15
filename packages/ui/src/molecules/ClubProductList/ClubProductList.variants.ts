import { cva } from 'class-variance-authority';

export const clubProductItemVariants = cva(
  'flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground'
);

export const clubProductImageVariants = cva('size-16 shrink-0 rounded-md bg-muted object-cover');
