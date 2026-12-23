import { cva, type VariantProps } from 'class-variance-authority';

export const copyFieldVariants = cva('font-sans text-body', {
  variants: {
    layout: { row: 'flex items-center justify-between gap-3', input: 'flex flex-col gap-2' },
  },
  defaultVariants: { layout: 'row' },
});

export type CopyFieldVariants = VariantProps<typeof copyFieldVariants>;
