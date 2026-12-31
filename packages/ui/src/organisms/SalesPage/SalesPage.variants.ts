import { cva } from 'class-variance-authority';

// The default focus outline is the primary color, invisible on a primary surface.
const onPrimary = 'bg-primary text-primary-foreground';
const focusOnPrimary =
  '[&_a:focus-visible]:outline-primary-foreground [&_button:focus-visible]:outline-primary-foreground';

export const salesHeroVariants = cva(`w-full py-8 font-sans md:py-14 ${onPrimary}`);

export const salesHeroContentVariants = cva(
  'mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-[minmax(0,1fr)_22.5rem] md:gap-10 md:px-6'
);

export const salesHeroActionVariants = cva(
  `flex w-full flex-col items-start gap-4 ${focusOnPrimary}`
);

export const salesCtaActionVariants = cva('flex w-full flex-col items-center gap-4', {
  variants: { tone: { soft: '', primary: focusOnPrimary } },
  defaultVariants: { tone: 'soft' },
});

export const salesChecklistVariants = cva('grid gap-3', {
  variants: { numbered: { false: 'md:grid-cols-2', true: '' } },
  defaultVariants: { numbered: false },
});

export const salesChecklistItemVariants = cva(
  'flex gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground'
);

export const salesCtaBandVariants = cva(
  'flex flex-col items-center gap-4 rounded-lg p-8 text-center font-sans',
  {
    variants: { tone: { soft: 'bg-secondary text-secondary-foreground', primary: onPrimary } },
    defaultVariants: { tone: 'soft' },
  }
);
