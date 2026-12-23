import { cva } from 'class-variance-authority';

/** Header styles a merchant can pick; the API validates against this same list. */
export const STOREFRONT_HEADER_VARIANTS = [
  'classic',
  'centered',
  'minimal',
  'illustrated',
  'stitched',
] as const;
export type StorefrontHeaderVariant = (typeof STOREFRONT_HEADER_VARIANTS)[number];

/** Fills of the `illustrated` logo row a merchant can pick: theme surfaces with an AA text pair. */
export const STOREFRONT_HEADER_SURFACES = [
  'background',
  'primary-soft',
  'secondary',
  'accent',
  'muted',
] as const;
export type StorefrontHeaderSurface = (typeof STOREFRONT_HEADER_SURFACES)[number];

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

// `illustrated`: the pills sit on the light primary strip or the secondary bar and outline their
// focus in the foreground of that surface, a pair the tokens prove AA.
export const storefrontAccountPillVariants = cva(
  [
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-background py-1 ps-1 pe-4',
    'text-small font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2',
  ],
  {
    variants: {
      surface: {
        primary: 'focus-visible:outline-primary-soft-foreground',
        secondary: 'focus-visible:outline-secondary-foreground',
      },
    },
    defaultVariants: { surface: 'primary' },
  }
);

export const storefrontSocialIconVariants = cva([
  'grid size-11 place-items-center rounded-md bg-background text-foreground [&_svg]:size-6',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground',
]);

export const storefrontIllustratedLogoVariants = cva(
  [
    'inline-flex min-h-11 items-center justify-center justify-self-center rounded-sm text-center',
    'font-display text-title-2 font-bold wrap-break-word md:text-title-1 focus-visible:outline-2',
    '[&_img]:h-28 [&_img]:w-auto md:[&_img]:h-40',
  ],
  {
    variants: {
      // plain takes the row's text color, so its name and focus keep the AA pair of any row surface.
      surface: {
        plain: 'focus-visible:outline-offset-2 focus-visible:outline-current',
        pattern:
          'bg-background px-3 py-2 text-foreground focus-visible:-outline-offset-2 focus-visible:outline-ring',
      },
    },
    defaultVariants: { surface: 'plain' },
  }
);

// The logo row: its links inherit the text color, the foreground paired with the chosen fill.
// border-input is only 3:1 on background, so on a colored row the search border takes the row text.
export const storefrontIllustratedLogoRowVariants = cva('relative isolate overflow-hidden', {
  variants: {
    surface: {
      background: 'bg-background text-foreground',
      'primary-soft':
        'bg-primary-soft text-primary-soft-foreground [&_input]:border-primary-soft-foreground',
      secondary: 'bg-secondary text-secondary-foreground [&_input]:border-secondary-foreground',
      accent: 'bg-accent text-accent-foreground [&_input]:border-accent-foreground',
      muted: 'bg-muted text-muted-foreground [&_input]:border-muted-foreground',
    },
  },
  defaultVariants: { surface: 'background' },
});

export const storefrontShortcutLinkVariants = cva([
  'grid w-full justify-items-center rounded-md text-center',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
  '[&_img]:aspect-square [&_img]:w-full [&_img]:max-w-20 [&_img]:object-contain md:[&_img]:max-w-24',
]);

// The three shortcuts take three AA pairs in turn, like the pink, blue and yellow labels of a craft shop.
export const storefrontShortcutLabelVariants = cva(
  '-mt-2 rounded-full border-2 border-dashed border-current px-2 py-0.5 text-small font-bold',
  {
    variants: {
      tone: {
        primary: 'bg-primary-soft text-primary-soft-foreground',
        accent: 'bg-accent text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
      },
    },
    defaultVariants: { tone: 'primary' },
  }
);

export const storefrontIllustratedBarVariants = cva(
  'border-y-2 border-dotted border-primary bg-secondary text-secondary-foreground'
);

// Separators are empty boxes, not "|" text, so screen readers never read them.
export const storefrontIllustratedNavListVariants = cva([
  'gap-x-0 [&>li]:flex [&>li]:items-center',
  "[&>li+li]:before:mx-2 [&>li+li]:before:h-4 [&>li+li]:before:w-px [&>li+li]:before:bg-current [&>li+li]:before:content-['']",
]);

export const storefrontIllustratedNavLinkVariants = cva([
  'rounded-full px-4 text-body font-normal text-secondary-foreground hover:text-secondary-foreground hover:underline',
  'aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground aria-[current=page]:no-underline',
  'focus-visible:outline-secondary-foreground',
]);

// `stitched`: a soft primary band with dotted seams in the page background.
export const storefrontStitchedSeamVariants = cva('border-y-3 border-dotted border-background');

export const storefrontStitchedSocialVariants = cva([
  'grid size-11 place-items-center rounded-full bg-primary-soft text-primary-soft-foreground md:size-12 [&_svg]:size-6',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
]);

// The ringed pills of the search, the account links and the cart.
export const storefrontStitchedRingVariants = cva([
  'h-14 items-center justify-center rounded-full border-4 border-primary-soft bg-secondary text-body font-semibold',
  'text-secondary-foreground md:h-16 md:border-6',
]);

export const storefrontStitchedNavLinkVariants = cva([
  'rounded-full px-2 text-body font-semibold text-primary-soft-foreground hover:text-primary-soft-foreground [&>svg]:text-current',
  'aria-[current=page]:font-extrabold aria-[current=page]:text-primary-soft-foreground aria-[current=page]:no-underline',
  'focus-visible:outline-primary-soft-foreground',
]);

export const storefrontStitchedBadgeVariants = cva(
  'absolute top-0 right-0 grid min-h-6 min-w-6 place-items-center rounded-full bg-primary px-1 text-caption text-primary-foreground'
);
