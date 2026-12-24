import { cva } from 'class-variance-authority';

export const switchVariants = cva([
  'peer relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-input p-0.5 transition-colors',
  // Invisible 44px tall hit area around the 24px track.
  'before:absolute before:-inset-2.5',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'data-[state=checked]:bg-primary',
]);

export const switchThumbVariants = cva(
  'block size-5 rounded-full bg-background transition-transform data-[state=checked]:translate-x-5 motion-reduce:transition-none'
);

export const switchFieldVariants = cva(
  'flex items-center justify-between gap-3 rounded-md border border-border p-3 text-foreground'
);
