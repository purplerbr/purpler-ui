import { cva } from 'class-variance-authority';

export const pickupDetailsVariants = cva('grid gap-4 font-sans md:grid-cols-2');

export const pickupDetailsMapVariants = cva(
  'h-56 w-full rounded-lg border-0 md:h-full md:min-h-56'
);
