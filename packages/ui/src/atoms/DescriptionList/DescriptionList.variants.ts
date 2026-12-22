import { cva, type VariantProps } from 'class-variance-authority';

export const descriptionListVariants = cva('font-sans text-foreground', {
  variants: {
    layout: {
      columns: 'grid gap-2 text-small sm:grid-cols-[auto_1fr] sm:gap-x-6',
      rows: 'flex w-full flex-col text-body',
    },
  },
  defaultVariants: { layout: 'columns' },
});

export const descriptionListItemVariants = cva('', {
  variants: {
    layout: {
      columns: 'contents',
      rows: 'flex justify-between gap-4 border-b border-border py-2 last:border-b-0',
    },
  },
  defaultVariants: { layout: 'columns' },
});

export const descriptionListValueVariants = cva('wrap-anywhere', {
  variants: { layout: { columns: '', rows: 'text-right font-medium' } },
  defaultVariants: { layout: 'columns' },
});

export type DescriptionListVariants = VariantProps<typeof descriptionListVariants>;
