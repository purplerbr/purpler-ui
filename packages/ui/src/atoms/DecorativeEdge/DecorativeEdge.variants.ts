import { cva, type VariantProps } from 'class-variance-authority';

// `scallop` hangs under a strip, `wave` tops a section; both paint with the text color,
// so `className="text-primary"` matches the strip or section they edge.
export const decorativeEdgeVariants = cva('pointer-events-none block w-full', {
  variants: {
    variant: {
      // Half circles 1.5rem wide; the mask reads only the alpha, so currentColor is no literal color.
      scallop: [
        'h-3 bg-current',
        '[mask:radial-gradient(circle_at_50%_0,currentColor_0.75rem,transparent_calc(0.75rem+1px))_0_0/1.5rem_0.75rem_repeat-x]',
      ],
      wave: 'h-6 fill-current md:h-10',
    },
  },
  defaultVariants: { variant: 'scallop' },
});

export type DecorativeEdgeVariants = VariantProps<typeof decorativeEdgeVariants>;
