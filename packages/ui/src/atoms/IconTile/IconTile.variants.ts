import { cva, type VariantProps } from 'class-variance-authority';

export const iconTileVariants = cva(
  'flex shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-1/2',
  {
    variants: { size: { sm: 'size-8', md: 'size-10' } },
    defaultVariants: { size: 'md' },
  }
);

export type IconTileVariants = VariantProps<typeof iconTileVariants>;
