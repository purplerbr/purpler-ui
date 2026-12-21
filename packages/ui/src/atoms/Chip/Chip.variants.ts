import { cva, type VariantProps } from 'class-variance-authority';

export const chipVariants = cva(
  [
    'inline-flex max-w-full items-center gap-1 rounded-button border font-sans text-small font-semibold',
    'min-h-10 pl-3',
  ],
  {
    variants: {
      variant: {
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        outline: 'border-border bg-background text-foreground',
      },
      removable: { true: 'pr-1', false: 'pr-3' },
    },
    defaultVariants: { variant: 'secondary', removable: false },
  }
);

export const chipRemoveVariants = cva([
  'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-button',
  'transition-colors hover:bg-accent hover:text-accent-foreground',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  '[&_svg]:pointer-events-none [&_svg]:size-4',
]);

export type ChipVariants = VariantProps<typeof chipVariants>;
