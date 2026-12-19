import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Dialog } from 'radix-ui';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type SyntheticEvent,
} from 'react';
import { Text } from '../../atoms/Text/Text';
import { useScrollLock } from '../../utils/scrollLock';
import {
  productGalleryArrowVariants,
  productGalleryImageVariants,
  productGalleryOverlayVariants,
  productGalleryStageVariants,
  productGalleryViewerButtonVariants,
  productGalleryViewerImageVariants,
  productGalleryViewerThumbVariants,
  productGalleryViewerVariants,
} from './ProductGallery.variants';
import {
  srcSetOf,
  type ProductGalleryImage,
  type ProductGalleryLabels,
} from './ProductGallery.labels';

const SWIPE_DISTANCE = 50;
const SWIPE_RATIO = 1.5;
// Below this ratio of natural to shown width, zooming only blurs the photo.
const ZOOM_MIN_RATIO = 1.25;

export interface ProductGalleryViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: readonly ProductGalleryImage[];
  name: string;
  index: number;
  onIndexChange: (index: number) => void;
  labels: ProductGalleryLabels;
  placeholderSrc: string;
  onCloseAutoFocus: (event: Event) => void;
}

type ContentProps = Omit<ProductGalleryViewerProps, 'open' | 'onOpenChange'>;

function wrap(index: number, total: number) {
  return (index + total) % total;
}

function preload(image: ProductGalleryImage) {
  const probe = new Image();
  probe.sizes = '100vw';
  probe.srcset = srcSetOf(image, [640, 1280]);
  probe.src = image.urls[1280];
}

function canZoomImage(img: HTMLImageElement) {
  const { naturalWidth, naturalHeight, clientWidth, clientHeight } = img;
  if (!naturalWidth || !naturalHeight) return false;
  // object-contain: the photo is shown at the smaller of the two fits, not at the box width.
  const shown = Math.min(clientWidth, (clientHeight * naturalWidth) / naturalHeight);
  return naturalWidth >= ZOOM_MIN_RATIO * shown;
}

function ViewerContent({
  images,
  name,
  index,
  onIndexChange,
  labels,
  placeholderSrc,
  onCloseAutoFocus,
}: ContentProps) {
  useScrollLock();
  const total = images.length;
  const [zoomed, setZoomed] = useState(false);
  const [canZoom, setCanZoom] = useState(false);
  const [failed, setFailed] = useState<ReadonlySet<number>>(new Set());
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const image = images[index];

  const go = (target: number) => {
    setZoomed(false);
    setCanZoom(false);
    onIndexChange(wrap(target, total));
  };

  useEffect(() => {
    if (total < 2) return;
    for (const neighbor of [index - 1, index + 1]) {
      const photo = images[wrap(neighbor, total)];
      if (photo) preload(photo);
    }
    thumbs.current[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [images, index, total]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (total < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
  };

  const onPointerUp = (event: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || zoomed || total < 2) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) <= SWIPE_RATIO * Math.abs(dy)) return;
    go(dx < 0 ? index + 1 : index - 1);
  };

  const toggleZoom = () => {
    setZoomed((value) => !value);
  };
  const broken = failed.has(index);
  const isZoomed = zoomed && canZoom;

  return (
    <Dialog.Portal>
      <div
        data-slot="product-gallery-overlay"
        aria-hidden="true"
        className={productGalleryOverlayVariants()}
      />
      <Dialog.Content
        data-slot="product-gallery-viewer"
        className={productGalleryViewerVariants()}
        onKeyDown={onKeyDown}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <Dialog.Title className="sr-only">{labels.viewerTitle(name)}</Dialog.Title>
        <Dialog.Description className="sr-only">{labels.viewerDescription}</Dialog.Description>
        <header className="flex items-center justify-between gap-2 p-3">
          <p aria-hidden="true" className="text-small text-foreground">
            {labels.viewerCounter(index + 1, total)}
          </p>
          <div className="flex items-center gap-2">
            {canZoom ? (
              <button
                type="button"
                aria-pressed={isZoomed}
                aria-label={isZoomed ? labels.zoomOut : labels.zoomIn}
                className={productGalleryViewerButtonVariants()}
                onClick={toggleZoom}
              >
                {isZoomed ? (
                  <ZoomOut aria-hidden="true" className="size-5" />
                ) : (
                  <ZoomIn aria-hidden="true" className="size-5" />
                )}
              </button>
            ) : null}
            <Dialog.Close
              className={productGalleryViewerButtonVariants()}
              aria-label={labels.close}
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>
        </header>
        <div className="relative min-h-0 flex-1">
          {/* The zoom button is the keyboard path; double click and swipe are pointer shortcuts. */}
          {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
          <div
            data-slot="product-gallery-stage"
            className={productGalleryStageVariants({ zoomed: isZoomed })}
            onPointerDown={(event) => {
              swipe.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipe.current = null;
            }}
            onDoubleClick={() => {
              if (canZoom) toggleZoom();
            }}
          >
            {image && broken ? (
              <div className="flex size-full flex-col items-center justify-center gap-2">
                <img src={placeholderSrc} alt="" className="size-1/2 object-contain" />
                <Text tone="muted">{labels.loadError}</Text>
              </div>
            ) : null}
            {image && !broken ? (
              <img
                key={image.id}
                src={image.urls[1280]}
                srcSet={srcSetOf(image, [640, 1280])}
                sizes={isZoomed ? '200vw' : '100vw'}
                alt={labels.viewerPhotoAlt(name, index + 1, total)}
                decoding="async"
                draggable={false}
                className={productGalleryViewerImageVariants({ zoomed: isZoomed })}
                onLoad={(event: SyntheticEvent<HTMLImageElement>) => {
                  setCanZoom(canZoomImage(event.currentTarget));
                }}
                onError={() => {
                  setFailed((current) => new Set(current).add(index));
                }}
              />
            ) : null}
          </div>
          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label={labels.previous}
                className={`${productGalleryViewerButtonVariants()} ${productGalleryArrowVariants({ side: 'previous' })}`}
                onClick={() => {
                  go(index - 1);
                }}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label={labels.next}
                className={`${productGalleryViewerButtonVariants()} ${productGalleryArrowVariants({ side: 'next' })}`}
                onClick={() => {
                  go(index + 1);
                }}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          ) : null}
        </div>
        {total > 1 ? (
          <ul role="list" className="flex gap-2 overflow-x-auto p-3">
            {images.map((item, position) => (
              <li key={item.id} className="shrink-0">
                <button
                  type="button"
                  ref={(node) => {
                    thumbs.current[position] = node;
                  }}
                  aria-label={labels.thumbnail(position + 1, total)}
                  aria-current={position === index ? 'true' : undefined}
                  className={productGalleryViewerThumbVariants({ active: position === index })}
                  onClick={() => {
                    go(position);
                  }}
                >
                  <img
                    src={failed.has(position) ? placeholderSrc : item.urls[320]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={productGalleryImageVariants()}
                  />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <p role="status" className="sr-only">
          {labels.status(index + 1, total)}
        </p>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export function ProductGalleryViewer({ open, onOpenChange, ...props }: ProductGalleryViewerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {open ? <ViewerContent {...props} /> : null}
    </Dialog.Root>
  );
}
