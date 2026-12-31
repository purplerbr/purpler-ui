import { cva, type VariantProps } from 'class-variance-authority';

export const radioGroupVariants = cva('grid gap-3 outline-none', {
  variants: { variant: { default: '', card: '' } },
  defaultVariants: { variant: 'default' },
});

export const radioGroupFieldVariants = cva(
  [
    'relative grid grid-cols-[auto_1fr_auto] items-start gap-x-3 text-small text-foreground',
    // The label stretches over the whole row, so clicking anywhere selects; not when disabled.
    // Disabled fades the circle and the label only, so the description and badge stay AA.
    '[&:has(:disabled)_label]:cursor-not-allowed [&:has(:disabled)_label]:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: '',
        card: [
          'group/field rounded-lg border border-input bg-card p-4 text-card-foreground transition-colors',
          'in-aria-invalid:border-destructive',
          'has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:ring-1',
          'has-[[data-state=checked]]:ring-primary',
          'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
          'has-[:focus-visible]:outline-ring',
        ],
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export const radioGroupItemVariants = cva(
  [
    'peer relative mt-0.5 grid size-5 shrink-0 place-content-center rounded-full',
    'border border-input bg-background transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'data-[state=checked]:border-primary in-aria-invalid:border-destructive',
  ],
  {
    variants: {
      variant: {
        // Invisible 40px hit area around the 20px circle; WCAG 2.5.8 asks for at least 24px.
        default: [
          'before:absolute before:-inset-2.5',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        ],
        // The card shows the focus outline around itself.
        card: 'outline-none',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

// With an icon, the card shows it beside the text on mobile and above it from `md` up.
export const radioGroupTextVariants = cva('grid gap-1', {
  variants: {
    withIcon: { true: 'grid-cols-[3.5rem_1fr] gap-x-3.5 md:grid-cols-1 md:gap-y-3', false: '' },
  },
  defaultVariants: { withIcon: false },
});

// The tile follows the card: filled when chosen, flat when the item is disabled.
export const radioGroupIconVariants = cva([
  'grid size-14 place-items-center rounded-2xl bg-secondary text-primary [&>svg]:size-7',
  'group-has-[[data-state=checked]]/field:bg-primary',
  'group-has-[[data-state=checked]]/field:text-primary-foreground',
  'group-has-[:disabled]/field:bg-border group-has-[:disabled]/field:text-muted-foreground',
]);

// Above the stretched label (z-10), so the link stays clickable inside a locked card.
export const radioGroupLockLinkVariants = cva([
  'relative z-10 w-fit rounded-sm text-small font-semibold text-primary underline underline-offset-2',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);

export const radioGroupLabelVariants = cva('cursor-pointer after:absolute after:inset-0', {
  variants: {
    variant: { default: 'font-normal', card: 'text-body font-semibold' },
  },
  defaultVariants: { variant: 'default' },
});

export const radioGroupDescriptionVariants = cva('text-small text-muted-foreground');

export const radioGroupMediaVariants = cva('col-span-full mb-3');

export type RadioGroupVariants = VariantProps<typeof radioGroupVariants>;
