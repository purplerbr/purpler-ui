import { cva } from 'class-variance-authority';

// `p-1` keeps the focus outline inside the scroll area.
export const categoryNavVariants = cva('flex gap-2 overflow-x-auto p-1 font-sans');

export const categoryNavIndexLinkVariants = cva([
  'inline-flex min-h-11 shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-md px-3',
  'text-small font-semibold text-foreground hover:bg-secondary hover:text-secondary-foreground',
  'md:whitespace-normal focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
]);
