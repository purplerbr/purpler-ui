import { cva } from 'class-variance-authority';

export const quotaMeterVariants = cva('flex w-full flex-col gap-1.5 font-sans text-small');

export const quotaMeterMessageVariants = cva('text-small text-foreground');

export const quotaMeterLinkVariants = cva([
  'rounded-sm font-semibold text-primary underline underline-offset-2',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);
