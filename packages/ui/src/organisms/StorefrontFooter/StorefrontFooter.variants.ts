import { cva } from 'class-variance-authority';

/** Footer styles a merchant can pick; the API validates against this same list. */
export const STOREFRONT_FOOTER_VARIANTS = ['columns', 'centered', 'minimal', 'wave'] as const;
export type StorefrontFooterVariant = (typeof STOREFRONT_FOOTER_VARIANTS)[number];

export const storefrontFooterVariants = cva(
  'border-t border-border bg-secondary font-sans text-small text-secondary-foreground'
);

export const storefrontFooterInnerVariants = cva('mx-auto grid w-full max-w-6xl px-4 md:px-6', {
  variants: {
    variant: {
      columns: 'gap-8 py-10 md:grid-cols-4',
      centered: 'justify-items-center gap-4 py-10 text-center',
      minimal: 'gap-2 py-4 md:flex md:flex-wrap md:items-center md:justify-between',
      wave: 'justify-items-center gap-8 py-10 text-center md:grid-cols-4 md:justify-items-stretch md:text-start',
    },
  },
  defaultVariants: { variant: 'columns' },
});

// On secondary the outline uses secondary-foreground, the pair the tokens prove AA.
export const storefrontFooterLinkVariants = cva([
  'inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline',
  'aria-[current=page]:font-semibold aria-[current=page]:underline',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground',
]);
