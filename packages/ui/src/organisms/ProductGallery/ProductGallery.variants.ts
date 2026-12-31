import { cva } from 'class-variance-authority';

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export const productGalleryVariants = cva('flex min-w-0 flex-col gap-2 self-start font-sans', {
  variants: {
    // `rail` puts the thumbnails in a column at the left from `md` up.
    variant: { default: '', mosaic: '', dots: '', grid: '', rail: 'md:flex-row-reverse' },
  },
  defaultVariants: { variant: 'default' },
});

// Relative: the absolute sr-only text of a failed photo must not widen the page.
// The ring is inset because the strip clips an outline that sits outside it.
export const productGalleryStripVariants = cva(
  'relative flex snap-x snap-mandatory overflow-x-auto rounded-md bg-muted scroll-smooth motion-reduce:scroll-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
  {
    variants: {
      hydrated: { true: '[scrollbar-width:none]', false: '' },
      layout: {
        carousel: '',
        // Swipeable below `md`, a fixed mosaic from there up.
        mosaic: 'gap-2 md:grid md:aspect-[2/1] md:overflow-hidden',
        grid: 'grid grid-cols-4 gap-2 overflow-visible bg-transparent',
      },
      tiles: { one: '', two: '', many: '' },
    },
    compoundVariants: [
      // A lone photo in the wide box stays whole instead of being cropped.
      { layout: 'mosaic', tiles: 'one', className: 'md:[&_img]:object-contain' },
      { layout: 'mosaic', tiles: 'two', className: 'md:grid-cols-2 md:grid-rows-1' },
      {
        layout: 'mosaic',
        tiles: 'many',
        className:
          'md:grid-cols-3 md:grid-rows-2 md:[&>li:first-child]:col-span-2 md:[&>li:first-child]:row-span-2',
      },
    ],
    defaultVariants: { layout: 'carousel' },
  }
);

export const productGallerySlideVariants = cva('', {
  variants: {
    layout: {
      carousel: 'aspect-square w-full shrink-0 snap-center',
      mosaic:
        'aspect-[4/5] w-[86%] shrink-0 snap-start only:w-full md:aspect-auto md:min-h-0 md:w-auto md:[&:nth-child(n+4)]:hidden',
      grid: 'aspect-square min-w-0',
    },
  },
  defaultVariants: { layout: 'carousel' },
});

export const productGalleryLinkVariants = cva(
  'relative block size-full rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring'
);

export const productGalleryImageVariants = cva('relative size-full object-cover');

export const productGalleryPlaceholderVariants = cva(
  'flex size-full items-center justify-center bg-muted'
);

export const productGalleryCounterVariants = cva(
  'absolute right-2 bottom-2 rounded-full border border-border bg-background px-2 py-0.5 text-small text-foreground'
);

export const productGalleryThumbsVariants = cva('grid grid-cols-5 gap-2', {
  variants: { rail: { true: 'md:w-18 md:shrink-0 md:grid-cols-1 md:self-start', false: '' } },
  defaultVariants: { rail: false },
});

export const productGalleryDotsVariants = cva('flex flex-wrap justify-center');

// A 24px target around the 8px dot (WCAG 2.5.8).
export const productGalleryDotVariants = cva(
  `group flex h-6 min-w-6 items-center justify-center rounded-full px-1 ${focus}`
);

export const productGalleryDotMarkVariants = cva('h-2 rounded-full', {
  variants: {
    active: { true: 'w-6 bg-primary', false: 'w-2 bg-input group-hover:bg-muted-foreground' },
  },
  defaultVariants: { active: false },
});

export const productGalleryAllPhotosVariants = cva(
  `absolute right-2 bottom-2 hidden min-h-11 cursor-pointer items-center rounded-full border border-border bg-background px-4 text-small font-semibold text-foreground md:inline-flex ${focus}`
);

export const productGalleryThumbVariants = cva(
  `relative block aspect-square overflow-hidden rounded-md ${focus}`,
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
