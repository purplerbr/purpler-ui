import { cva } from 'class-variance-authority';

export const businessHoursEditorVariants = cva('flex flex-col divide-y rounded-lg border');

export const businessHoursEditorDayVariants = cva(
  'flex flex-col gap-2 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between'
);

// background × destructive is a semantic pair that the tokens prove AA as text.
export const businessHoursEditorErrorVariants = cva('font-semibold text-destructive sm:basis-full');
