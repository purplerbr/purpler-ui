import { cva } from 'class-variance-authority';

export const richTextEditorVariants = cva(
  'min-w-0 rounded-md border border-input bg-background text-foreground has-aria-invalid:border-destructive has-aria-disabled:opacity-50'
);

// The look comes from richTextContentVariants; here the whole box scrolls to a wide table.
export const richTextEditorContentVariants = cva([
  'max-h-128 min-h-48 overflow-auto rounded-b-md px-3 py-2',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  '[&_.selectedCell]:bg-accent',
]);

export const richTextEditorToolbarVariants = cva('flex flex-wrap items-center gap-x-3 gap-y-1 p-1');

export const richTextEditorPanelVariants = cva('flex flex-col gap-3 border-t p-3');
