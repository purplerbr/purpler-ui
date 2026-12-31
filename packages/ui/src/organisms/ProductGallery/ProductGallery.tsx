import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type ReactNode,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from 'react';
import { cn } from '../../utils/cn';
import {
  DEFAULT_PRODUCT_GALLERY_LABELS,
  srcSetOf,
  type ProductGalleryImage,
  type ProductGalleryLabels,
} from './ProductGallery.labels';
import {
  productGalleryImageVariants,
  productGalleryLinkVariants,
  productGalleryPlaceholderVariants,
  productGallerySlideVariants,
  productGalleryStripVariants,
  productGalleryVariants,
} from './ProductGallery.variants';
import { GalleryDots, GalleryOverlay, GalleryThumbs } from './ProductGalleryExtras';
import { ProductGalleryViewer } from './ProductGalleryViewer';
import { safeUrl } from '../../utils/url';
import { Skeleton } from '../../atoms/Skeleton/Skeleton';

export type ProductGalleryVariant = 'default' | 'mosaic' | 'dots' | 'rail' | 'grid';

export type ProductGalleryProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Photos already in display order; the first one is the LCP image. */
  images: readonly ProductGalleryImage[];
  /** Product name: names the gallery and is the alt of the first photo. */
  name: string;
  /** `sizes` of the main photo, the same the page preloads for the cover. */
  sizes: string;
  /** Shown when there is no photo or a photo fails to load. */
  placeholderSrc: string;
  /**
   * `mosaic`: up to 3 large photos from `md`, swipe below. `dots`: dots instead of thumbnails.
   * `rail`: thumbnails at the left from `md`. `grid`: every photo as a tile that opens the viewer.
   */
  variant?: ProductGalleryVariant;
  /** Pt-BR texts; pass only the ones to override. */
  labels?: Partial<ProductGalleryLabels>;
};

// Photos after the first start light, so they never compete with the LCP image for bandwidth.
const LIGHT_WIDTHS = [320] as const;
const FULL_WIDTHS = [320, 640, 1280] as const;
const THUMB_SIZE = 320;
// The first photos have a real light <img> in the server HTML, so a quick swipe finds them.
const SERVER_PHOTOS = 2;
// A cover that never settles must not hold back the other photos for good.
const COVER_WAIT_MS = 3000;
const THUMB_SIZES = '(min-width: 48rem) 100px, 20vw';
const SCROLL_DEBOUNCE_MS = 250;
const ACTIVE_RATIO = 0.6;

/** Photos past the server ones have no <img> until the cover settles, only a noscript copy. */
// Sits under the photo (which is `relative`, so it paints above), until that photo has loaded.
function PhotoSkeleton({ shown }: { shown: boolean }) {
  return shown ? <Skeleton className="absolute inset-0 size-full" /> : null;
}

const isDeferred = (position: number, ready: boolean) => position >= SERVER_PHOTOS && !ready;

/** A link with no <img> yet still needs a name, or it is an unnamed Tab stop. */
function deferredLabel(
  image: ProductGalleryImage,
  position: number,
  ready: boolean,
  photoAlt: string
) {
  return isDeferred(position, ready) ? (image.alt ?? photoAlt) : undefined;
}

const subscribe = () => () => undefined;

/** False in the server HTML and in the hydration pass, true afterwards. */
function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

function Placeholder({ src, label }: { src: string; label?: string }) {
  return (
    <span className={productGalleryPlaceholderVariants()}>
      <img src={src} alt="" className="size-1/2 object-contain" />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}

// A tap before hydration is held by the boot script of the app (`data-pending`); it opens the viewer now.
function usePendingTap(
  hydrated: boolean,
  links: RefObject<(HTMLAnchorElement | null)[]>,
  open: (position: number) => void
) {
  useEffect(() => {
    if (!hydrated) return;
    const pending = links.current.findIndex((link) => link?.hasAttribute('data-pending'));
    if (pending < 0) return;
    links.current[pending]?.removeAttribute('data-pending');
    open(pending);
    // `open` only sets state; the tap is consumed once per hydration.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);
}

function useTimeout(ms: number, callback: () => void) {
  useEffect(() => {
    const timer = setTimeout(callback, ms);
    return () => {
      clearTimeout(timer);
    };
    // Runs once per mount: `callback` only sets state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ms]);
}

function useActiveSlide(
  strip: RefObject<HTMLUListElement | null>,
  total: number,
  enabled: boolean
) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const root = strip.current;
    if (!enabled || !root || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        const next = Number(hit?.target.getAttribute('data-index'));
        if (hit && Number.isInteger(next)) setActive(next);
      },
      { root, threshold: ACTIVE_RATIO }
    );
    root.querySelectorAll('[data-index]').forEach((slide) => {
      observer.observe(slide);
    });
    return () => {
      observer.disconnect();
    };
  }, [strip, total, enabled]);
  return [active, setActive] as const;
}

// Announces only a real change of photo, never the first value (mount, hydration, StrictMode).
function useAnnouncement(active: number, enabled: boolean) {
  const [announced, setAnnounced] = useState<number | null>(null);
  const previous = useRef(active);
  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    if (!enabled) return;
    const timer = setTimeout(() => {
      setAnnounced(active);
    }, SCROLL_DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [active, enabled]);
  return announced;
}

type MarkBroken = Dispatch<SetStateAction<ReadonlySet<string>>>;

function useSettledImages(
  root: RefObject<HTMLDivElement | null>,
  images: readonly ProductGalleryImage[],
  setReady: (ready: boolean) => void,
  setBroken: MarkBroken,
  setBrokenThumbs: MarkBroken
) {
  // An image can fail before React attaches `onError`; its `complete` flag still tells.
  useEffect(() => {
    for (const img of root.current?.querySelectorAll('img[data-photo]') ?? []) {
      if (!(img instanceof HTMLImageElement) || !img.complete) continue;
      const isCover = img.dataset.kind === 'slide' && img.closest('[data-index="0"]') !== null;
      if (isCover) setReady(true);
      if (img.naturalWidth > 0) continue;
      const id = img.dataset.photo ?? '';
      const mark = img.dataset.kind === 'thumb' ? setBrokenThumbs : setBroken;
      mark((current) => new Set(current).add(id));
    }
    // Only new photos need another look: the setters are stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images]);
}

function SlideContent({
  broken,
  deferred,
  ready,
  loaded,
  placeholderSrc,
  unavailable,
  photo,
}: {
  broken: boolean;
  deferred: boolean;
  ready: boolean;
  loaded: boolean;
  placeholderSrc: string;
  unavailable: string;
  photo: (full: boolean) => ReactNode;
}) {
  if (broken) return <Placeholder src={placeholderSrc} label={unavailable} />;
  if (!deferred) return photo(false);
  return (
    <>
      <PhotoSkeleton shown={!loaded} />
      {ready ? photo(false) : <noscript>{photo(true)}</noscript>}
    </>
  );
}

// Once the cover is there, the photo in view and the next one get the full-size candidates.
function useWarmed(ready: boolean, active: number, mosaic: boolean) {
  const [warmed, setWarmed] = useState(0);
  // The mosaic shows 3 photos at once, so all of them need the full size.
  const wanted = mosaic ? Math.max(active + 1, 2) : active + 1;
  if (ready && warmed < wanted) setWarmed(wanted);
  return warmed;
}

function shapeOf(variant: ProductGalleryVariant, total: number) {
  const multiple = total > 1;
  const grid = variant === 'grid';
  const mosaic = variant === 'mosaic';
  return {
    mosaic,
    swipes: multiple && !grid,
    // In a mosaic or a grid several photos are on screen, so none leaves the tab order.
    tiled: mosaic || grid,
    layout: grid ? ('grid' as const) : mosaic ? ('mosaic' as const) : ('carousel' as const),
    tiles: total > 2 ? ('many' as const) : multiple ? ('two' as const) : ('one' as const),
  };
}

// Mosaic slides are narrower than the strip, so their place comes from the DOM.
const offsetOf = (list: HTMLElement, position: number) =>
  list.querySelector<HTMLElement>(`[data-index="${position}"]`)?.offsetLeft ?? 0;

export function ProductGallery({
  images,
  name,
  sizes,
  placeholderSrc,
  labels: labelOverrides,
  variant = 'default',
  className,
  ...props
}: ProductGalleryProps) {
  const labels = { ...DEFAULT_PRODUCT_GALLERY_LABELS, ...labelOverrides };
  const uid = useId();
  const hydrated = useHydrated();
  const total = images.length;
  const multiple = total > 1;
  const { mosaic, swipes, tiled, layout, tiles } = shapeOf(variant, total);
  const allPhotos = useRef<HTMLButtonElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useActiveSlide(strip, total, hydrated && swipes);
  const announced = useAnnouncement(active, hydrated && swipes);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState<ReadonlySet<string>>(new Set());
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [brokenThumbs, setBrokenThumbs] = useState<ReadonlySet<string>>(new Set());

  useSettledImages(root, images, setReady, setBroken, setBrokenThumbs);

  useTimeout(COVER_WAIT_MS, () => {
    setReady(true);
  });

  const warmed = useWarmed(ready, active, mosaic);

  usePendingTap(hydrated, links, (position) => {
    setViewerIndex(position);
    setViewerOpen(true);
  });

  if (total === 0) {
    return (
      <div
        data-slot="product-gallery"
        className={cn(productGalleryVariants({ variant }), className)}
        {...props}
      >
        <div className="aspect-square w-full overflow-hidden rounded-md">
          <Placeholder src={placeholderSrc} />
        </div>
      </div>
    );
  }

  const slideId = (position: number) => `${uid}-foto-${position + 1}`;
  const reducedMotion = () =>
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollTo = (position: number, instant = false) => {
    const list = strip.current;
    if (!list) return;
    list.scrollTo({
      left: mosaic ? offsetOf(list, position) : position * list.clientWidth,
      behavior: instant ? 'instant' : reducedMotion() ? 'auto' : 'smooth',
    });
  };
  const show = (position: number) => {
    setActive(position);
    scrollTo(position);
  };
  const openViewer = (position: number) => {
    setViewerIndex(position);
    setViewerOpen(true);
  };
  const restoreFocus = (event: Event) => {
    event.preventDefault();
    setActive(viewerIndex);
    scrollTo(viewerIndex, true);
    const link = links.current[viewerIndex];
    link?.focus({ preventScroll: true });
    // A photo hidden by the mosaic cannot take the focus back.
    if (document.activeElement !== link) allPhotos.current?.focus();
  };
  const markLoaded = (key: string) => {
    setLoaded((current) => (current.has(key) ? current : new Set(current).add(key)));
  };
  const slideImage = (image: ProductGalleryImage, position: number, full: boolean) => (
    <img
      src={safeUrl(full ? image.urls[1280] : image.urls[320])}
      srcSet={srcSetOf(image, full ? FULL_WIDTHS : LIGHT_WIDTHS)}
      sizes={sizes}
      data-photo={image.id}
      data-kind="slide"
      alt={image.alt ?? labels.photoAlt(name, position + 1)}
      width={image.width ?? 1280}
      height={image.height ?? 1280}
      loading={position === 0 ? 'eager' : 'lazy'}
      fetchPriority={position === 0 ? 'high' : 'low'}
      decoding="async"
      className={productGalleryImageVariants()}
      onLoad={() => {
        if (position === 0) setReady(true);
        markLoaded(`slide:${image.id}`);
      }}
      onError={() => {
        if (position === 0) setReady(true);
        setBroken((current) => new Set(current).add(image.id));
      }}
    />
  );
  const thumbImage = (image: ProductGalleryImage) => (
    <img
      src={brokenThumbs.has(image.id) ? placeholderSrc : safeUrl(image.urls[320])}
      srcSet={brokenThumbs.has(image.id) ? undefined : srcSetOf(image, [320, 640])}
      sizes={THUMB_SIZES}
      data-photo={image.id}
      data-kind="thumb"
      width={THUMB_SIZE}
      height={THUMB_SIZE}
      alt=""
      loading="lazy"
      fetchPriority="low"
      decoding="async"
      className={productGalleryImageVariants()}
      onLoad={() => {
        markLoaded(`thumb:${image.id}`);
      }}
      onError={() => {
        setBrokenThumbs((current) => new Set(current).add(image.id));
      }}
    />
  );
  return (
    <div
      ref={root}
      data-slot="product-gallery"
      data-hydrated={String(hydrated)}
      className={cn(productGalleryVariants({ variant }), className)}
      {...props}
    >
      <section
        aria-roledescription={swipes ? labels.carousel : undefined}
        aria-label={labels.gallery(name)}
        className="relative min-w-0 md:flex-1"
      >
        <ul
          ref={strip}
          role="list"
          // A scrolling region must take the focus, so keyboard users can move it with the arrows.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={swipes ? 0 : undefined}
          className={productGalleryStripVariants({
            hydrated,
            layout,
            tiles,
          })}
        >
          {images.map((image, position) => (
            <li
              key={image.id}
              id={slideId(position)}
              data-index={position}
              aria-roledescription={swipes ? labels.slideRole : undefined}
              aria-label={swipes ? labels.slide(position + 1, total) : undefined}
              className={productGallerySlideVariants({ layout })}
            >
              <a
                ref={(node) => {
                  links.current[position] = node;
                }}
                href={safeUrl(image.urls[1280])}
                data-gallery-link=""
                aria-label={deferredLabel(
                  image,
                  position,
                  ready,
                  labels.photoAlt(name, position + 1)
                )}
                tabIndex={hydrated && !tiled && position !== active ? -1 : undefined}
                className={productGalleryLinkVariants()}
                onClick={(event) => {
                  event.preventDefault();
                  openViewer(position);
                }}
              >
                <SlideContent
                  broken={broken.has(image.id)}
                  deferred={position >= SERVER_PHOTOS}
                  ready={ready}
                  loaded={loaded.has(`slide:${image.id}`)}
                  placeholderSrc={placeholderSrc}
                  unavailable={labels.unavailable}
                  photo={(full) => slideImage(image, position, full || position <= warmed)}
                />
              </a>
            </li>
          ))}
        </ul>
        {hydrated ? (
          <GalleryOverlay
            variant={variant}
            total={total}
            active={active}
            announced={announced}
            labels={labels}
            allPhotos={allPhotos}
            onViewAll={openViewer}
          />
        ) : null}
      </section>
      {multiple && variant === 'dots' ? (
        <GalleryDots
          total={total}
          current={hydrated ? active : null}
          labels={labels}
          hrefOf={(position) => `#${slideId(position)}`}
          onSelect={show}
        />
      ) : null}
      {multiple && (variant === 'default' || variant === 'rail') ? (
        <GalleryThumbs
          images={images}
          rail={variant === 'rail'}
          current={hydrated ? active : null}
          labels={labels}
          hrefOf={(position) => `#${slideId(position)}`}
          onSelect={show}
          onViewAll={openViewer}
          thumb={(image) => (
            <>
              <PhotoSkeleton shown={!loaded.has(`thumb:${image.id}`)} />
              {ready ? thumbImage(image) : <noscript>{thumbImage(image)}</noscript>}
            </>
          )}
        />
      ) : null}
      <ProductGalleryViewer
        open={viewerOpen}
        onOpenChange={setViewerOpen}
        images={images}
        name={name}
        index={viewerIndex}
        onIndexChange={setViewerIndex}
        labels={labels}
        placeholderSrc={placeholderSrc}
        onCloseAutoFocus={restoreFocus}
      />
    </div>
  );
}
