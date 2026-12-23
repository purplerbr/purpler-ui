import { cva } from 'class-variance-authority';

export const ratingInputVariants = cva('m-0 grid min-w-0 gap-1 border-0 p-0');

export const ratingInputLegendVariants = cva('mb-1 p-0 text-small font-semibold text-foreground');

export const ratingInputOptionVariants = cva([
  'relative grid size-11 cursor-pointer place-content-center rounded-md [&>svg]:size-7',
  'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
  'has-[:focus-visible]:outline-ring',
  'in-data-keyboard:has-[:focus]:outline-2 in-data-keyboard:has-[:focus]:outline-offset-2',
  'in-data-keyboard:has-[:focus]:outline-ring',
  'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50',
]);

export const ratingInputErrorVariants = cva('text-small font-semibold text-destructive');
