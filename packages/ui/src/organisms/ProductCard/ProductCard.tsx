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
    /** `sizes` of the image, matching the column width where the card sits. */
    imageSizes?: string;
    saleLabel?: string | undefined;
    addToCartLabel?: string | undefined;
    /** Read before the struck price and before the current one. */
    wasLabel?: string;
    nowLabel?: string;
    /** Shown instead of the price when the product costs nothing. */
    freeLabel?: string;
  };

function formatPrice(cents: number, freeLabel: string) {
  return cents === 0 ? freeLabel : formatMoney(cents);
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
  imageSizes = layout === 'horizontal' ? '7rem' : '(min-width: 48rem) 25vw, 50vw',
  saleLabel = 'Oferta!',
  addToCartLabel = 'Adicionar ao carrinho',
  wasLabel = 'De',
  nowLabel = 'por',
  freeLabel = 'Grátis',
  ...props
}: ProductCardProps) {
  const nameId = useId();
  const { compareAtPriceCents: was, priceCents } = product;
  const onSale = priceCents > 0 && was !== undefined && was > priceCents;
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
        src={product.imageSrc}
        srcSet={product.imageSrcSet}
        sizes={imageSizes}
        alt=""
        loading="lazy"
        className={productCardImageVariants({ layout })}
      />
      {onSale && centered ? (
        // A round seal poking out of the top corner, like a sticker on the photo.
        <Badge className="absolute -top-2 -right-2 size-14 justify-center rounded-full px-1 text-center text-small whitespace-normal">
          {saleLabel}
        </Badge>
      ) : null}
      {onSale && !centered ? (
        <Badge variant="accent" className="absolute top-5 left-5">
          {saleLabel}
        </Badge>
      ) : null}
      <div className="flex grow flex-col gap-2">
        <Heading
          id={nameId}
          level={headingLevel}
          className={`font-sans text-body ${centered ? 'font-normal' : 'font-semibold'} text-pretty`}
        >
          {renderLink({
            href: product.href,
            className: productCardLinkVariants(),
            children: product.name,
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
          <span className={`${centered ? 'text-title-3' : 'text-body-lg'} font-bold text-primary`}>
            {formatPrice(priceCents, freeLabel)}
          </span>
        </p>
        {onAddToCart ? (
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
    </article>
  );
}
