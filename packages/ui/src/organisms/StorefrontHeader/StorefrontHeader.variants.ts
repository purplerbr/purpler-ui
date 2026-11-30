import { cva } from 'class-variance-authority';

/** Header styles a merchant can pick; the API validates against this same list. */
export const STOREFRONT_HEADER_VARIANTS = ['classic', 'centered', 'minimal'] as const;
export type StorefrontHeaderVariant = (typeof STOREFRONT_HEADER_VARIANTS)[number];

export const storefrontHeaderVariants = cva(
  'relative border-b border-border bg-background font-sans text-foreground'
);

// Contact strip on primary: its links outline in primary-foreground, the pair the tokens prove AA.
export const storefrontStripLinkVariants = cva([
  'inline-flex min-h-11 items-center rounded-sm text-small font-semibold underline-offset-4 hover:underline',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-foreground',
]);

export const storefrontHeaderBarVariants = cva(
  'mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 px-4 py-3 md:gap-x-6 md:px-6',
  {
    variants: {
      variant: {
        classic: '',
        centered: 'md:grid md:grid-cols-3',
        minimal: '',
      },
    },
    defaultVariants: { variant: 'classic' },
  }
);

// Below md the store name takes the room left by the icons and wraps instead of pushing them down.
export const storefrontHomeLinkVariants = cva(
  [
    'inline-flex min-h-11 min-w-0 flex-1 items-center rounded-sm font-display text-body-lg font-bold wrap-break-word text-foreground',
    'md:flex-none md:text-title-3',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    '[&_img]:h-10 [&_img]:w-auto md:[&_img]:h-12',
  ],
  {
    variants: {
      variant: {
        classic: '',
        centered: 'md:col-start-2 md:row-start-1 md:justify-self-center',
        minimal: '',
      },
    },
    defaultVariants: { variant: 'classic' },
  }
);

export const storefrontSearchVariants = cva('order-last flex basis-full items-center gap-1', {
  variants: {
    variant: {
      classic: 'md:order-none md:max-w-xl md:flex-1 md:basis-auto',
      centered: 'md:order-none md:col-start-1 md:row-start-1 md:max-w-xs',
      minimal: '',
    },
  },
  defaultVariants: { variant: 'classic' },
});

export const storefrontActionsVariants = cva('flex items-center gap-1', {
  variants: {
    variant: {
      classic: 'md:ml-auto',
      centered: 'md:col-start-3 md:row-start-1 md:justify-self-end',
      minimal: '',
    },
  },
  defaultVariants: { variant: 'classic' },
});

export const storefrontMenuPanelVariants = cva(
  'absolute inset-x-0 top-full z-40 border-b border-border bg-background px-4 pt-2 shadow-md'
);

export const storefrontSubmenuVariants = cva(
  'absolute top-full left-0 z-40 grid min-w-56 gap-1 rounded-md border border-border bg-background p-2 shadow-md'
);
