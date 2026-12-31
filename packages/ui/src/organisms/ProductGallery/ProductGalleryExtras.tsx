import type { ReactNode, RefObject } from 'react';
import { cn } from '../../utils/cn';
import type { ProductGalleryVariant } from './ProductGallery';
import type { ProductGalleryImage, ProductGalleryLabels } from './ProductGallery.labels';
import {
  productGalleryAllPhotosVariants,
  productGalleryCounterVariants,
  productGalleryDotMarkVariants,
  productGalleryDotsVariants,
  productGalleryDotVariants,
  productGalleryMoreVariants,
  productGalleryThumbsVariants,
  productGalleryThumbVariants,
} from './ProductGallery.variants';

const MOSAIC_TILES = 3;
const MAX_THUMBS = 5;

export function GalleryOverlay({
  variant,
  total,
  active,
  announced,
  labels,
  allPhotos,
  onViewAll,
}: {
  variant: ProductGalleryVariant;
  total: number;
  active: number;
  announced: number | null;
  labels: ProductGalleryLabels;
  allPhotos: RefObject<HTMLButtonElement | null>;
  onViewAll: (position: number) => void;
}) {
  if (variant === 'grid' || total < 2) return null;
  const mosaic = variant === 'mosaic';
  const hidden = total - MOSAIC_TILES;
  return (
    <>
      {mosaic && hidden > 0 ? (
        <button
          ref={allPhotos}
          type="button"
          aria-label={labels.viewAll(total, hidden)}
          className={productGalleryAllPhotosVariants()}
          onClick={() => {
            onViewAll(MOSAIC_TILES);
          }}
        >
          {`+${hidden}`}
        </button>
      ) : null}
      <p aria-hidden="true" className={cn(productGalleryCounterVariants(), mosaic && 'md:hidden')}>
        {labels.counter(active + 1, total)}
      </p>
      <p role="status" className="sr-only">
        {announced === null ? null : labels.status(announced + 1, total)}
      </p>
    </>
  );
}

export function GalleryDots({
  total,
  current,
  labels,
  hrefOf,
  onSelect,
}: {
  total: number;
  current: number | null;
  labels: ProductGalleryLabels;
  hrefOf: (position: number) => string;
  onSelect: (position: number) => void;
}) {
  return (
    <ul role="list" className={productGalleryDotsVariants()}>
      {Array.from({ length: total }, (_, position) => (
        <li key={position}>
          <a
            href={hrefOf(position)}
            aria-label={labels.thumbnail(position + 1, total)}
            aria-current={position === current ? 'true' : undefined}
            className={productGalleryDotVariants()}
            onClick={(event) => {
              event.preventDefault();
              onSelect(position);
            }}
          >
            <span className={productGalleryDotMarkVariants({ active: position === current })} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function GalleryThumbs({
  images,
  rail,
  current,
  labels,
  hrefOf,
  onSelect,
  onViewAll,
  thumb,
}: {
  images: readonly ProductGalleryImage[];
  rail: boolean;
  current: number | null;
  labels: ProductGalleryLabels;
  hrefOf: (position: number) => string;
  onSelect: (position: number) => void;
  onViewAll: (position: number) => void;
  thumb: (image: ProductGalleryImage) => ReactNode;
}) {
  const total = images.length;
  const shown = total > MAX_THUMBS ? MAX_THUMBS - 1 : total;
  const hidden = total - shown;
  return (
    <ul role="list" className={productGalleryThumbsVariants({ rail })}>
      {images.slice(0, shown).map((image, position) => (
        <li key={image.id}>
          <a
            href={hrefOf(position)}
            aria-label={labels.thumbnail(position + 1, total)}
            aria-current={position === current ? 'true' : undefined}
            className={productGalleryThumbVariants({ active: position === current })}
            onClick={(event) => {
              event.preventDefault();
              onSelect(position);
            }}
          >
            {thumb(image)}
          </a>
        </li>
      ))}
      {hidden > 0 ? (
        <li>
          <a
            href={hrefOf(shown)}
            aria-label={labels.viewAll(total, hidden)}
            className={productGalleryMoreVariants()}
            onClick={(event) => {
              event.preventDefault();
              onViewAll(shown);
            }}
          >
            {`+${hidden}`}
          </a>
        </li>
      ) : null}
    </ul>
  );
}
