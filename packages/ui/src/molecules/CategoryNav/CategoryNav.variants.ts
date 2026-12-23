import { cva } from 'class-variance-authority';

// `p-1` keeps the focus outline inside the scroll area.
export const categoryNavVariants = cva('flex gap-2 overflow-x-auto p-1 font-sans');
