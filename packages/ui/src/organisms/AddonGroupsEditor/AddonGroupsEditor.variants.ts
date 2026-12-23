import { cva } from 'class-variance-authority';

export const addonGroupsEditorVariants = cva('flex flex-col items-start gap-4 font-sans');
export const addonGroupsEditorGroupVariants = cva(
  'flex w-full min-w-0 flex-col gap-3 rounded-lg border border-border p-4'
);
