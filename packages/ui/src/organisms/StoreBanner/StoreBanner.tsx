import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, type ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import {
  renderStorefrontAnchor,
  type StorefrontRenderLink,
} from '../StorefrontHeader/StorefrontHeader';
import {
  storeBannerArrowVariants,
  storeBannerDotVariants,
  storeBannerImageVariants,
  storeBannerLinkVariants,
  storeBannerTrackVariants,
  storeBannerVariants,
  type StoreBannerVariant,
} from './StoreBanner.variants';
import { safeImageSrc, safeSrcSet, safeUrl } from '../../utils/url';

export interface StoreBannerItem {
  /** Image from md up, recommended 3:1; it falls back here when there is no `desktopSrcSet`. */
  desktopSrc: string;
  /** Image below md, recommended 4:3. */
  mobileSrc: string;
  /** Widths of the pipeline, such as `…/640.webp 640w, …/1280.webp 1280w`. */
  desktopSrcSet?: string;
  mobileSrcSet?: string;
  alt: string;
  /** Where the banner leads; without it the image is not a link. */
  href?: string;
}

export type StoreBannerProps = ComponentProps<'section'> & {
  variant?: StoreBannerVariant;
  /** `single` shows the first, `grid` the first three, `carousel` all of them. */
  banners: readonly StoreBannerItem[];
  renderLink?: StorefrontRenderLink;
  /** Accessible name of the section. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Name of each slide and of its dot, such as "Banner 2 de 3". */
  slideLabel?: (position: number, total: number) => string;
};

type Shape = 'wide' | 'feature' | 'tile';

function Banner({
  banner,
  shape,
  sizes,
  priority,
  renderLink,
}: {
  banner: StoreBannerItem;
  shape: Shape;
  sizes: string;
  priority: boolean;
  renderLink: StorefrontRenderLink;
}) {
  const picture = (
    <picture className="block h-full">
      <source
        media="(min-width: 48rem)"
        srcSet={safeSrcSet(banner.desktopSrcSet) ?? safeImageSrc(banner.desktopSrc)}
        sizes={sizes}
      />
      <img
        src={safeImageSrc(banner.mobileSrc)}
        srcSet={safeSrcSet(banner.mobileSrcSet)}
        sizes="100vw"
        alt={banner.alt}
        // The first banner is the usual LCP of the home, so it loads first and never lazily.
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className={storeBannerImageVariants({ shape })}
      />
    </picture>
  );
  const href = safeUrl(banner.href);
  if (!href) return picture;
  return renderLink({ href, className: storeBannerLinkVariants(), children: picture });
}

function Carousel({
  banners,
  renderLink,
  label,
  previousLabel,
  nextLabel,
  slideLabel,
}: {
  banners: readonly StoreBannerItem[];
  renderLink: StorefrontRenderLink;
  label: string;
  previousLabel: string;
  nextLabel: string;
  slideLabel: (position: number, total: number) => string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const total = banners.length;
  const show = (target: number) => {
    const list = track.current;
    if (list) list.scrollTo({ left: target * list.clientWidth });
  };

  return (
    <>
      <div className="relative">
        <ul
          ref={track}
          // A scrolling region must take the focus, so keyboard users can move it with the arrows.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          aria-label={label}
          className={storeBannerTrackVariants()}
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            if (clientWidth > 0) setIndex(Math.round(scrollLeft / clientWidth));
          }}
        >
          {banners.map((banner, position) => (
            <li
              key={banner.desktopSrc}
              aria-label={slideLabel(position + 1, total)}
              className="w-full shrink-0 snap-start"
            >
              <Banner
                banner={banner}
                shape="wide"
                sizes="100vw"
                priority={position === 0}
                renderLink={renderLink}
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={previousLabel}
          disabled={index === 0}
          onClick={() => {
            show(index - 1);
          }}
          className={cn(storeBannerArrowVariants(), 'left-4')}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label={nextLabel}
          disabled={index === total - 1}
          onClick={() => {
            show(index + 1);
          }}
          className={cn(storeBannerArrowVariants(), 'right-4')}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="flex justify-center gap-1 py-2 noscript:hidden">
        {banners.map((banner, position) => (
          <button
            key={banner.desktopSrc}
            type="button"
            aria-label={slideLabel(position + 1, total)}
            aria-current={position === index}
            onClick={() => {
              show(position);
            }}
            className={storeBannerDotVariants()}
          />
        ))}
      </div>
    </>
  );
}

/** Home banners in three styles; the carousel scrolls with CSS snap, and its arrows and dots need JS. */
export function StoreBanner({
  className,
  variant = 'single',
  banners,
  renderLink = renderStorefrontAnchor,
  label = 'Banners',
  previousLabel = 'Banner anterior',
  nextLabel = 'Próximo banner',
  slideLabel = (position, total) => `Banner ${String(position)} de ${String(total)}`,
  ...props
}: StoreBannerProps) {
  const [first] = banners;
  if (!first) return null;

  return (
    <section
      data-slot="store-banner"
      data-variant={variant}
      aria-label={label}
      aria-roledescription={variant === 'carousel' ? 'carrossel' : undefined}
      className={cn(storeBannerVariants({ variant }), className)}
      {...props}
    >
      {variant === 'single' ? (
        <Banner banner={first} shape="wide" sizes="100vw" priority renderLink={renderLink} />
      ) : null}
      {variant === 'carousel' ? (
        <Carousel
          banners={banners}
          renderLink={renderLink}
          label={label}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          slideLabel={slideLabel}
        />
      ) : null}
      {variant === 'grid' ? (
        <ul className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {banners.slice(0, 3).map((banner, position) => (
            <li
              key={banner.desktopSrc}
              // Size containment keeps the small tiles from growing the rows the feature sets.
              className={position === 0 ? 'md:col-span-2 md:row-span-2' : 'md:contain-size'}
            >
              <Banner
                banner={banner}
                shape={position === 0 ? 'feature' : 'tile'}
                sizes={position === 0 ? '66vw' : '33vw'}
                priority={position === 0}
                renderLink={renderLink}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
