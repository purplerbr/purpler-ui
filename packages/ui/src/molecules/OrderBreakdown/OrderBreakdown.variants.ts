import { cva } from 'class-variance-authority';

export const orderBreakdownVariants = cva('grid gap-2 font-sans text-body text-foreground');

export const orderBreakdownRowVariants = cva('flex items-baseline justify-between gap-4', {
  variants: {
    emphasis: {
      normal: '',
      total: 'border-t border-border pt-3 text-title-3 font-bold',
    },
  },
  defaultVariants: { emphasis: 'normal' },
});
