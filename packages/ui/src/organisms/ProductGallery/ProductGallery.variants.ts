import { cva } from 'class-variance-authority';

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export const productGalleryVariants = cva('flex min-w-0 flex-col gap-2 self-start font-sans');

// No JS: the native scrollbar shows. Hydrated, the counter and the thumbnails show the position.
// Relative: the sr-only text of a failed photo is absolute and must not widen the page.
// The ring is inset because the strip clips an outline that sits outside it.
export const productGalleryStripVariants = cva(
  'relative flex snap-x snap-mandatory overflow-x-auto rounded-md bg-muted scroll-smooth motion-reduce:scroll-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
  { variants: { hydrated: { true: '[scrollbar-width:none]', false: '' } } }
);

export const productGallerySlideVariants = cva('aspect-square w-full shrink-0 snap-center');

export const productGalleryLinkVariants = cva(
  'block size-full rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring'
);

export const productGalleryImageVariants = cva('size-full object-cover');

export const productGalleryPlaceholderVariants = cva(
  'flex size-full items-center justify-center bg-muted'
);

export const productGalleryCounterVariants = cva(
  'absolute right-2 bottom-2 rounded-full border border-border bg-background px-2 py-0.5 text-small text-foreground'
);

export const productGalleryThumbsVariants = cva('grid grid-cols-5 gap-2');

export const productGalleryThumbVariants = cva(
  `block aspect-square overflow-hidden rounded-md ${focus}`,
  {
    variants: {
      active: {
        true: 'ring-2 ring-primary ring-offset-2 ring-offset-background',
        false: 'opacity-80 hover:opacity-100',
      },
    },
    defaultVariants: { active: false },
  }
);

export const productGalleryMoreVariants = cva(
  `flex aspect-square items-center justify-center rounded-md bg-muted text-title-3 font-bold text-foreground ${focus}`
);

// Solid surface, never an alpha overlay: each store preset proves AA for foreground on background.
export const productGalleryViewerVariants = cva(
  'fixed inset-0 z-50 flex h-dvh flex-col bg-background text-foreground outline-none'
);

export const productGalleryOverlayVariants = cva(
  'pointer-events-auto fixed inset-0 z-50 bg-background'
);

export const productGalleryViewerButtonVariants = cva([
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border',
  'bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
  focus,
]);

export const productGalleryArrowVariants = cva('absolute top-1/2 -translate-y-1/2', {
  variants: { side: { previous: 'left-2', next: 'right-2' } },
});

export const productGalleryStageVariants = cva('size-full', {
  variants: {
    zoomed: { true: 'touch-auto overflow-auto', false: 'touch-pan-y overflow-hidden' },
  },
  defaultVariants: { zoomed: false },
});

export const productGalleryViewerImageVariants = cva('', {
  variants: {
    zoomed: { true: 'h-auto w-[200%] max-w-none', false: 'mx-auto size-full object-contain' },
  },
  defaultVariants: { zoomed: false },
});

export const productGalleryViewerThumbVariants = cva(
  `size-14 shrink-0 overflow-hidden rounded-md md:size-16 ${focus}`,
  {
    variants: {
      active: {
        true: 'ring-2 ring-primary ring-offset-2 ring-offset-background',
        false: 'opacity-80 hover:opacity-100',
      },
    },
    defaultVariants: { active: false },
  }
);
