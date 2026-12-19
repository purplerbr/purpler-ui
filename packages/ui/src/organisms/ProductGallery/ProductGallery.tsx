import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type RefObject,
} from 'react';
import { cn } from '../../utils/cn';
import {
  DEFAULT_PRODUCT_GALLERY_LABELS,
  srcSetOf,
  type ProductGalleryImage,
  type ProductGalleryLabels,
} from './ProductGallery.labels';
import {
  productGalleryCounterVariants,
  productGalleryImageVariants,
  productGalleryLinkVariants,
  productGalleryMoreVariants,
  productGalleryPlaceholderVariants,
  productGallerySlideVariants,
  productGalleryStripVariants,
  productGalleryThumbsVariants,
  productGalleryThumbVariants,
  productGalleryVariants,
} from './ProductGallery.variants';
import { ProductGalleryViewer } from './ProductGalleryViewer';

export type ProductGalleryProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Photos already in display order; the first one is the LCP image. */
  images: readonly ProductGalleryImage[];
  /** Product name: names the gallery and is the alt of the first photo. */
  name: string;
  /** `sizes` of the main photo, the same the page preloads for the cover. */
  sizes: string;
  /** Shown when there is no photo or a photo fails to load. */
  placeholderSrc: string;
  /** Pt-BR texts; pass only the ones to override. */
  labels?: Partial<ProductGalleryLabels>;
};

const MAX_THUMBS = 5;
const THUMB_SIZES = '(min-width: 48rem) 100px, 20vw';
const SCROLL_DEBOUNCE_MS = 250;
const ACTIVE_RATIO = 0.6;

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

export function ProductGallery({
  images,
  name,
  sizes,
  placeholderSrc,
  labels: labelOverrides,
  className,
  ...props
}: ProductGalleryProps) {
  const labels = { ...DEFAULT_PRODUCT_GALLERY_LABELS, ...labelOverrides };
  const uid = useId();
  const hydrated = useHydrated();
  const total = images.length;
  const multiple = total > 1;
  const strip = useRef<HTMLUListElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useActiveSlide(strip, total, hydrated && multiple);
  const announced = useAnnouncement(active, hydrated && multiple);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState<ReadonlySet<string>>(new Set());
  const [brokenThumbs, setBrokenThumbs] = useState<ReadonlySet<string>>(new Set());

  // An image can fail before React attaches `onError`; its `complete` flag still tells.
  useEffect(() => {
    for (const img of root.current?.querySelectorAll('img[data-photo]') ?? []) {
      if (!(img instanceof HTMLImageElement) || !img.complete || img.naturalWidth > 0) continue;
      const id = img.dataset.photo ?? '';
      const mark = img.dataset.kind === 'thumb' ? setBrokenThumbs : setBroken;
      mark((current) => new Set(current).add(id));
    }
  }, [images]);

  if (total === 0) {
    return (
      <div
        data-slot="product-gallery"
        className={cn(productGalleryVariants(), className)}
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
      left: position * list.clientWidth,
      behavior: instant ? 'instant' : reducedMotion() ? 'auto' : 'smooth',
    });
  };
  const openViewer = (position: number) => {
    setViewerIndex(position);
    setViewerOpen(true);
  };
  const restoreFocus = (event: Event) => {
    event.preventDefault();
    setActive(viewerIndex);
    scrollTo(viewerIndex, true);
    links.current[viewerIndex]?.focus({ preventScroll: true });
  };
  const shown = total > MAX_THUMBS ? MAX_THUMBS - 1 : total;
  const hiddenCount = total - shown;

  return (
    <div
      ref={root}
      data-slot="product-gallery"
      className={cn(productGalleryVariants(), className)}
      {...props}
    >
      <section
        aria-roledescription={multiple ? labels.carousel : undefined}
        aria-label={labels.gallery(name)}
        className="relative"
      >
        <ul
          ref={strip}
          role="list"
          // A scrolling region must take the focus, so keyboard users can move it with the arrows.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={multiple ? 0 : undefined}
          className={productGalleryStripVariants({ hydrated })}
        >
          {images.map((image, position) => (
            <li
              key={image.id}
              id={slideId(position)}
              data-index={position}
              aria-roledescription={multiple ? labels.slideRole : undefined}
              aria-label={multiple ? labels.slide(position + 1, total) : undefined}
              className={productGallerySlideVariants()}
            >
              <a
                ref={(node) => {
                  links.current[position] = node;
                }}
                href={image.urls[1280]}
                tabIndex={hydrated && position !== active ? -1 : undefined}
                className={productGalleryLinkVariants()}
                onClick={(event) => {
                  event.preventDefault();
                  openViewer(position);
                }}
              >
                {broken.has(image.id) ? (
                  <Placeholder src={placeholderSrc} label={labels.unavailable} />
                ) : (
                  <img
                    src={image.urls[1280]}
                    srcSet={srcSetOf(image, [320, 640, 1280])}
                    sizes={sizes}
                    data-photo={image.id}
                    data-kind="slide"
                    alt={image.alt ?? labels.photoAlt(name, position + 1)}
                    width={image.width ?? 1280}
                    height={image.height ?? 1280}
                    loading={position === 0 ? 'eager' : 'lazy'}
                    fetchPriority={position === 0 ? 'high' : undefined}
                    decoding="async"
                    className={productGalleryImageVariants()}
                    onError={() => {
                      setBroken((current) => new Set(current).add(image.id));
                    }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        {hydrated && multiple ? (
          <>
            <p aria-hidden="true" className={productGalleryCounterVariants()}>
              {labels.counter(active + 1, total)}
            </p>
            <p role="status" className="sr-only">
              {announced === null ? null : labels.status(announced + 1, total)}
            </p>
          </>
        ) : null}
      </section>
      {multiple ? (
        <ul role="list" className={productGalleryThumbsVariants()}>
          {images.slice(0, shown).map((image, position) => (
            <li key={image.id}>
              <a
                href={`#${slideId(position)}`}
                aria-label={labels.thumbnail(position + 1, total)}
                aria-current={hydrated && position === active ? 'true' : undefined}
                className={productGalleryThumbVariants({ active: hydrated && position === active })}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(position);
                  scrollTo(position);
                }}
              >
                <img
                  src={brokenThumbs.has(image.id) ? placeholderSrc : image.urls[320]}
                  srcSet={brokenThumbs.has(image.id) ? undefined : srcSetOf(image, [320, 640])}
                  sizes={THUMB_SIZES}
                  data-photo={image.id}
                  data-kind="thumb"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                  className={productGalleryImageVariants()}
                  onError={() => {
                    setBrokenThumbs((current) => new Set(current).add(image.id));
                  }}
                />
              </a>
            </li>
          ))}
          {hiddenCount > 0 ? (
            <li>
              <a
                href={`#${slideId(shown)}`}
                aria-label={labels.viewAll(total)}
                className={productGalleryMoreVariants()}
                onClick={(event) => {
                  event.preventDefault();
                  openViewer(shown);
                }}
              >
                {`+${hiddenCount}`}
              </a>
            </li>
          ) : null}
        </ul>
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
