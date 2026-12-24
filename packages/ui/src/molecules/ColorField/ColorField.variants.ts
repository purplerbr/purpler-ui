import { cva } from 'class-variance-authority';

export const colorFieldVariants = cva(
  'grid grid-cols-[3rem_1fr_7rem] items-center gap-x-3 gap-y-1 text-foreground'
);

export const colorFieldSwatchVariants = cva([
  'size-12 cursor-pointer rounded-md border border-input bg-background p-1',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  'disabled:cursor-not-allowed disabled:opacity-50',
]);
