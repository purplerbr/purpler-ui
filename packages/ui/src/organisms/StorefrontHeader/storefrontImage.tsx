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
}

const MD = '(min-width: 48rem)';
const rem = (value: number) => `${String(Math.round(value * 10) / 10)}rem`;
const valid = (value: number | undefined): value is number =>
  value !== undefined && Number.isFinite(value) && value > 0;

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
}: LogoImageProps) {
  const ratio = valid(logoWidth) && valid(logoHeight) ? logoWidth / logoHeight : undefined;
  const sizes = logoSrcSet
    ? (logoSizes ?? (ratio ? `${MD} ${rem(md * ratio)}, ${rem(base * ratio)}` : undefined))
    : undefined;
  return (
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
}
