import { cva } from 'class-variance-authority';

// The bottom padding leaves room for a floating button of the app under the action bar.
export const wizardLayoutVariants = cva('flex flex-col gap-6 pb-24');

export const wizardLayoutBodyVariants = cva('', {
  variants: { editing: { true: 'grid gap-6 md:grid-cols-4', false: 'contents' } },
  defaultVariants: { editing: false },
});

export const wizardLayoutMenuVariants = cva('flex gap-1 overflow-x-auto md:col-span-1 md:flex-col');

export const wizardLayoutContentVariants = cva('', {
  variants: { editing: { true: 'min-w-0 md:col-span-3', false: '' } },
  defaultVariants: { editing: false },
});
