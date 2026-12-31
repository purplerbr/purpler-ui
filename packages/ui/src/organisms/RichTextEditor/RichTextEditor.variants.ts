import { cva } from 'class-variance-authority';

export const richTextEditorVariants = cva(
  'min-w-0 rounded-md border border-input bg-background text-foreground has-aria-invalid:border-destructive has-aria-disabled:opacity-50'
);

export const richTextEditorContentVariants = cva([
  'max-h-128 min-h-48 overflow-y-auto rounded-b-md px-3 py-2 text-body wrap-anywhere',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  '[&>*:not(:last-child)]:mb-3 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4',
  '[&_li]:mt-2 [&_li:first-child]:mt-0 [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:list-disc [&_ul]:ps-6',
  '[&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_:is(td,th)]:min-w-24',
  '[&_:is(td,th)]:border [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-2 [&_:is(td,th)]:text-start [&_:is(td,th)]:align-top',
  '[&_th]:bg-muted [&_th]:font-semibold [&_.selectedCell]:bg-accent',
]);

export const richTextEditorToolbarVariants = cva('flex flex-wrap items-center gap-x-3 gap-y-1 p-1');

export const richTextEditorPanelVariants = cva('flex flex-col gap-3 border-t p-3');
