import { cva } from 'class-variance-authority';

// Edge draws its own reveal button on password fields; ours replaces it.
export const passwordInputControlVariants = cva('[&::-ms-reveal]:hidden');

// 32 px target inside the 40 px field, above the 24 px minimum of WCAG 2.2.
export const passwordInputToggleVariants = cva('me-1 size-8');
