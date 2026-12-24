import { safeImageSrc, safeSrcSet } from '../../utils/url';

/** Optional extras for the store logo; the markup only gains `decoding="async"` without them. */
export interface StorefrontLogoImage {
  /** Widths of the pipeline, such as `…/320.webp 320w, …/640.webp 640w`. */
  logoSrcSet?: string | undefined;
  /** Intrinsic size of `logoSrc`; reserves the box before the file loads and drives `sizes`. */
  logoWidth?: number | undefined;
  logoHeight?: number | undefined;
  /** Overrides the `sizes` computed from the logo ratio. */
  logoSizes?: string | undefined;
}

interface LogoImageProps extends StorefrontLogoImage {
  src: string;
  alt: string;
  /** Rendered height in rem below and from the `md` breakpoint (the CSS sets the logo height). */
  heightRem: readonly [number, number];
  /** Footer logos sit below the fold, so they load lazily and with low priority. */
  lazy?: boolean | undefined;
  /** Other art below `md`, through `<picture>` so only one file downloads. */
  phone?: (StorefrontLogoImage & { src: string }) | undefined;
}

const MD = '(min-width: 48rem)';
const PHONE = '(max-width: 47.999rem)';
const rem = (value: number) => `${String(Math.round(value * 10) / 10)}rem`;
const valid = (value: number | undefined): value is number =>
  value !== undefined && Number.isFinite(value) && value > 0;

// A phone-only `<source>`; a URL a srcset cannot carry (comma or space) is left out.
function PhoneSource({
  src,
  logoSrcSet,
  logoWidth,
  logoHeight,
  logoSizes,
  height,
}: StorefrontLogoImage & { src: string; height: number }) {
  const single = safeImageSrc(src);
  const srcSet =
    safeSrcSet(logoSrcSet) ??
    (single?.startsWith('data:') || !single?.includes(',') ? single : undefined);
  if (!srcSet) return null;
  const ratio = valid(logoWidth) && valid(logoHeight) ? logoWidth / logoHeight : undefined;
  const sizes = logoSizes ?? (ratio ? rem(height * ratio) : undefined);
  return (
    <source
      media={PHONE}
      srcSet={srcSet}
      sizes={logoSrcSet ? sizes : undefined}
      width={ratio ? logoWidth : undefined}
      height={ratio ? logoHeight : undefined}
    />
  );
}

/** The logo `<img>`: it has a fixed height and an automatic width, so `sizes` follows the
 * width the ratio gives at each height. */
export function LogoImage({
  src,
  alt,
  logoSrcSet,
  logoWidth,
  logoHeight,
  logoSizes,
  heightRem: [base, md],
  lazy = false,
  phone,
}: LogoImageProps) {
  const ratio = valid(logoWidth) && valid(logoHeight) ? logoWidth / logoHeight : undefined;
  const sizes = logoSrcSet
    ? (logoSizes ?? (ratio ? `${MD} ${rem(md * ratio)}, ${rem(base * ratio)}` : undefined))
    : undefined;
  const image = (
    <img
      src={safeImageSrc(src)}
      alt={alt}
      srcSet={safeSrcSet(logoSrcSet)}
      sizes={sizes}
      width={ratio ? logoWidth : undefined}
      height={ratio ? logoHeight : undefined}
      decoding="async"
      loading={lazy ? 'lazy' : undefined}
      fetchPriority={lazy ? 'low' : undefined}
    />
  );
  if (!phone) return image;
  return (
    <picture className="contents">
      <PhoneSource {...phone} height={base} />
      {image}
    </picture>
  );
}
