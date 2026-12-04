import { cva } from 'class-variance-authority';

export const quantityStepperVariants = cva('inline-flex items-center gap-2');

// Fixed width, so the buttons do not move as the count grows from 9 to 10.
export const quantityStepperValueVariants = cva('min-w-8 text-center tabular-nums');
