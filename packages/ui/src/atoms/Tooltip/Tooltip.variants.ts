import { cva } from 'class-variance-authority';

// No zoom animation, as in Sheet and Select: the tokens have no keyframes.
export const tooltipContentVariants = cva([
  'z-50 max-w-64 rounded-md border border-border bg-popover px-3 py-2 text-small',
  'text-popover-foreground shadow-md',
]);

// A 24 px target (WCAG 2.2) that shows the focus ring and the help cursor.
export const tooltipTriggerVariants = cva([
  'inline-flex min-h-6 min-w-6 cursor-help items-center justify-center rounded-sm',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);
