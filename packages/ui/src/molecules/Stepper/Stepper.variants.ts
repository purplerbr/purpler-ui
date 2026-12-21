import { cva } from 'class-variance-authority';

export const stepperVariants = cva('flex w-full gap-1');

export const stepperItemVariants = cva('min-w-0 flex-1 text-center font-sans text-small', {
  variants: {
    state: {
      upcoming: 'text-muted-foreground',
      current: 'font-bold text-foreground',
      completed: 'text-muted-foreground',
    },
  },
  defaultVariants: { state: 'upcoming' },
});

export const stepperBarVariants = cva('mb-2.5 h-1 rounded-full', {
  variants: { filled: { true: 'bg-primary', false: 'bg-border' } },
  defaultVariants: { filled: false },
});

// Each state is a semantic pair the tokens prove AA; the ring marks the current step too.
export const stepperMarkerVariants = cva(
  'mx-auto mb-1.5 grid size-8 place-items-center rounded-full border-2 font-bold',
  {
    variants: {
      state: {
        upcoming: 'border-input bg-card text-muted-foreground',
        current: 'border-primary bg-primary text-primary-foreground ring-4 ring-secondary',
        completed: 'border-success bg-success text-success-foreground',
      },
    },
    defaultVariants: { state: 'upcoming' },
  }
);

export const stepperHintVariants = cva('block text-caption font-normal');

export const stepperCompactVariants = cva('flex w-full flex-col gap-2');

export const stepperCompactHeaderVariants = cva(
  'flex items-baseline justify-between gap-2 font-sans text-small font-bold text-foreground'
);
