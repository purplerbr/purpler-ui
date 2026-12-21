import { cva, type VariantProps } from 'class-variance-authority';

// Native <progress> keeps the fill free of inline styles, which the store CSP blocks.
export const progressVariants = cva(
  [
    'block h-2 w-full appearance-none overflow-hidden rounded-full border border-input bg-border',
    '[&::-webkit-progress-bar]:bg-border [&::-webkit-progress-value]:rounded-full',
    '[&::-webkit-progress-value]:transition-all motion-reduce:[&::-webkit-progress-value]:transition-none',
    '[&::-moz-progress-bar]:rounded-full',
  ],
  {
    variants: {
      tone: {
        default: '[&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary',
        // bg-warning is 1.48:1 on the track in light; foreground clears 3:1 in both schemes.
        warning: '[&::-webkit-progress-value]:bg-foreground [&::-moz-progress-bar]:bg-foreground',
      },
    },
    defaultVariants: { tone: 'default' },
  }
);

export type ProgressVariants = VariantProps<typeof progressVariants>;
