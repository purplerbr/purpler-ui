import { cva } from 'class-variance-authority';

/** How formatted text looks, shared with the editor so that what is edited is what is seen.
 * Cells do not break inside words: a table that does not fit scrolls instead. */
export const richTextContentVariants = cva([
  'text-body wrap-anywhere [&>*:not(:last-child)]:mb-3',
  '[&_a]:rounded-xs [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4',
  '[&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-ring',
  '[&_li]:mt-2 [&_li:first-child]:mt-0 [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:list-disc [&_ul]:ps-6',
  '[&_:is(td,th)]:min-w-24 [&_:is(td,th)]:border [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-2',
  '[&_:is(td,th)]:text-start [&_:is(td,th)]:align-top [&_:is(td,th)]:wrap-normal',
  '[&_th]:bg-muted/60 [&_th]:font-semibold',
]);

export const richTextContentTableVariants = cva([
  'rich-text-scroll max-w-full overflow-x-auto',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);
