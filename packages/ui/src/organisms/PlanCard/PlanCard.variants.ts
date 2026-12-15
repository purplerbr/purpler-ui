import { cva } from 'class-variance-authority';

export const planCardVariants = cva(
  'flex h-full flex-col gap-3 rounded-lg border border-border bg-card p-3 font-sans text-card-foreground'
);

export const planCardImageVariants = cva('aspect-video w-full rounded-md bg-muted object-cover');
