import { cva } from 'class-variance-authority';

export const richTextEditorVariants = cva([
  'min-w-0 rounded-md border border-input bg-background text-foreground',
  'has-aria-invalid:border-destructive has-aria-disabled:opacity-50',
  // The ring goes around the whole box: around the text alone it crossed the border.
  'has-[[contenteditable]:focus-visible]:outline-2 has-[[contenteditable]:focus-visible]:-outline-offset-1',
  'has-[[contenteditable]:focus-visible]:outline-ring',
  'has-[[contenteditable][aria-invalid=true]:focus-visible]:outline-destructive',
]);

// The look comes from richTextContentVariants; here the whole box scrolls to a wide table.
export const richTextEditorContentVariants = cva([
  'max-h-128 min-h-48 overflow-auto rounded-b-md px-3 py-2',
  'outline-none',
  '[&_.selectedCell]:bg-accent',
]);

export const richTextEditorToolbarVariants = cva('flex flex-wrap items-center gap-x-3 gap-y-1 p-1');

export const richTextEditorPanelVariants = cva('flex flex-col gap-3 border-t p-3');
