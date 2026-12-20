import { useId, type ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Heading, type HeadingLevel } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import { formatMoney } from '../../utils/money';
import {
  renderStorefrontAnchor,
  type StorefrontRenderLink,
} from '../StorefrontHeader/StorefrontHeader';
import {
  productCardImageVariants,
  productCardLinkVariants,
  productCardVariants,
  type ProductCardVariants,
} from './ProductCard.variants';
import { safeImageSrc, safeSrcSet } from '../../utils/url';

// Photo width: half the viewport minus the section padding, the gap and the card padding.
const GRID_SIZES = '(min-width: 48rem) min(25vw, 15rem), calc(50vw - 2.875rem)';
const HORIZONTAL_SIZES = '(min-width: 48rem) 7rem, 6rem';

function defaultImageSizes(layout: ProductCardProps['layout']) {
  return layout === 'horizontal' ? HORIZONTAL_SIZES : GRID_SIZES;
}

// Below the fold the photo is lazy and low priority; the first row loads at once.
function imageLoading(priority: boolean) {
  return priority
    ? ({ loading: 'eager' } as const)
    : ({ loading: 'lazy', fetchPriority: 'low' } as const);
}

export interface ProductCardProduct {
  /** Product id in the app, handed back to `onAddToCart` with the rest of the product. */
  id?: string | undefined;
  name: string;
  priceCents: number;
  /** Price before the offer; the card shows it struck through only when it is above `priceCents`. */
  compareAtPriceCents?: number;
  imageSrc: string;
  /** Widths of the pipeline, such as `…/320.webp 320w, …/640.webp 640w`. */
  imageSrcSet?: string;
  href: string;
  /** Subscription period, such as `mês` or `3 meses`: “A partir de R$ X/mês”, no offer, no cart button. */
  pricePeriod?: string | undefined;
  /** Out of stock: shows the sold-out tag, no offer seal and no cart button; the link still opens the product. */
  soldOut?: boolean | undefined;
}

export type ProductCardProps = Omit<ComponentProps<'article'>, 'children'> &
  ProductCardVariants & {
    product: ProductCardProduct;
    /** Shows the add-to-cart button; the cart lives in the app, never in the lib. */
    onAddToCart?: ((product: ProductCardProduct) => void) | undefined;
    /** Shows the button but turns it off, such as before hydration, while the cart does not exist yet. */
    addToCartDisabled?: boolean | undefined;
    renderLink?: StorefrontRenderLink | undefined;
    headingLevel?: HeadingLevel;
    /** `sizes` of the image, matching the width the photo has where the card sits. */
    imageSizes?: string;
    /** Photo above the fold (first row): loads at once instead of lazily. Leave it off elsewhere. */
    imagePriority?: boolean;
    saleLabel?: string | undefined;
    /** Tag over the photo of a `soldOut` product; its lowercase form is read after the name. */
    soldOutLabel?: string | undefined;
    addToCartLabel?: string | undefined;
    /** Read before the struck price and before the current one. */
    wasLabel?: string;
    nowLabel?: string;
    /** Shown instead of the price when the product costs nothing. */
    freeLabel?: string;
    /** Read before the price of a product with `pricePeriod`. */
    fromLabel?: string;
  };

function formatPrice({ priceCents, pricePeriod }: ProductCardProduct, freeLabel: string) {
  if (!pricePeriod) return priceCents === 0 ? freeLabel : formatMoney(priceCents);
  // In a narrow card the period moves to the next line whole, instead of splitting “3 meses”.
  return (
    <>
      {formatMoney(priceCents)}
      <wbr />
      <span className="whitespace-nowrap">/{pricePeriod}</span>
    </>
  );
}

function SaleBadge({ centered, label }: { centered: boolean; label: string }) {
  if (!centered)
    return (
      <Badge variant="accent" className="absolute top-5 left-5">
        {label}
      </Badge>
    );
  // A round seal poking out of the top corner, like a sticker on the photo.
  return (
    <Badge className="absolute -top-2 -right-2 size-14 justify-center rounded-full px-1 text-center text-small whitespace-normal">
      {label}
    </Badge>
  );
}

/** One product: image, name, price (with the offer when there is one) and add-to-cart, all from props;
 * `centered` centers the text and shows the offer as a round seal in the corner. */
export function ProductCard({
  className,
  layout = 'vertical',
  product,
  onAddToCart,
  addToCartDisabled = false,
  renderLink = renderStorefrontAnchor,
  headingLevel = 3,
  imageSizes = defaultImageSizes(layout),
  imagePriority = false,
  saleLabel = 'Oferta!',
  soldOutLabel = 'Esgotado',
  addToCartLabel = 'Adicionar ao carrinho',
  wasLabel = 'De',
  nowLabel = 'por',
  freeLabel = 'Grátis',
  fromLabel = 'A partir de',
  ...props
}: ProductCardProps) {
  const nameId = useId();
  const { compareAtPriceCents: was, priceCents, pricePeriod } = product;
  const soldOut = product.soldOut === true;
  const onSale =
    !soldOut && !pricePeriod && priceCents > 0 && was !== undefined && was > priceCents;
  const centered = layout === 'centered';
  const stacked = layout !== 'horizontal';

  return (
    <article
      data-slot="product-card"
      aria-labelledby={nameId}
      className={cn(productCardVariants({ layout }), className)}
      {...props}
    >
      {/* The name already says what the photo shows, and it is the link text. */}
      <img
        src={safeImageSrc(product.imageSrc)}
        srcSet={safeSrcSet(product.imageSrcSet)}
        sizes={imageSizes}
        alt=""
        {...imageLoading(imagePriority)}
        decoding="async"
        className={productCardImageVariants({ layout, soldOut })}
      />
      {onSale ? <SaleBadge centered={centered} label={saleLabel} /> : null}
      <div className="flex grow flex-col gap-2">
        <Heading
          id={nameId}
          level={headingLevel}
          className={`font-sans text-body ${centered ? 'font-normal' : 'font-semibold'} text-pretty`}
        >
          {renderLink({
            href: product.href,
            className: productCardLinkVariants(),
            children: soldOut ? (
              <>
                {product.name}
                <span className="sr-only">, {soldOutLabel.toLowerCase()}</span>
              </>
            ) : (
              product.name
            ),
          })}
        </Heading>
        <p className={cn('flex flex-wrap items-baseline gap-x-2', centered && 'justify-center')}>
          {onSale ? (
            <>
              <span className="sr-only">{wasLabel}</span>
              <s className="text-small text-muted-foreground">{formatMoney(was)}</s>
              <span className="sr-only">{nowLabel}</span>
            </>
          ) : null}
          {pricePeriod ? (
            <span className="text-small text-muted-foreground">{fromLabel}</span>
          ) : null}
          <span className={`${centered ? 'text-title-3' : 'text-body-lg'} font-bold text-primary`}>
            {formatPrice(product, freeLabel)}
          </span>
        </p>
        {onAddToCart && !pricePeriod && !soldOut ? (
          <Button
            // Above the stretched name link, so it takes its own clicks. Breaks only between words,
            // never inside one, also in a narrow card (the Button default breaks anywhere).
            className={cn(
              'relative px-3 wrap-normal',
              stacked && 'mt-auto w-full',
              // `centered`: a dashed label, like a stitched tag; a pill under the `full` radius.
              centered &&
                'w-auto self-center border border-dashed border-accent-foreground bg-accent px-5 text-accent-foreground hover:bg-accent hover:underline'
            )}
            size={stacked ? 'md' : 'sm'}
            aria-describedby={nameId}
            disabled={addToCartDisabled}
            onClick={() => {
              onAddToCart(product);
            }}
          >
            {addToCartLabel}
          </Button>
        ) : null}
      </div>
      {soldOut ? (
        // The name link already reads “, esgotado”; the tag is only the visual cue over the photo.
        <Badge
          variant="secondary"
          aria-hidden="true"
          className="pointer-events-none absolute top-5 left-5"
        >
          {soldOutLabel}
        </Badge>
      ) : null}
    </article>
  );
}
