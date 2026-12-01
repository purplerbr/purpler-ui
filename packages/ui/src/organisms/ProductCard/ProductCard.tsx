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
    renderLink?: StorefrontRenderLink | undefined;
    headingLevel?: HeadingLevel;
    /** `sizes` of the image, matching the column width where the card sits. */
    imageSizes?: string;
    saleLabel?: string | undefined;
    addToCartLabel?: string | undefined;
    /** Read before the struck price and before the current one. */
    wasLabel?: string;
    nowLabel?: string;
  };

/** One product: image, name, price (with the offer when there is one) and add-to-cart, all from props. */
export function ProductCard({
  className,
  layout = 'vertical',
  product,
  onAddToCart,
  renderLink = renderStorefrontAnchor,
  headingLevel = 3,
  imageSizes = layout === 'vertical' ? '(min-width: 48rem) 25vw, 50vw' : '7rem',
  saleLabel = 'Oferta!',
  addToCartLabel = 'Adicionar ao carrinho',
  wasLabel = 'De',
  nowLabel = 'por',
  ...props
}: ProductCardProps) {
  const nameId = useId();
  const { compareAtPriceCents: was, priceCents } = product;
  const onSale = was !== undefined && was > priceCents;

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
      {onSale ? (
        <Badge variant="accent" className="absolute top-5 left-5">
          {saleLabel}
        </Badge>
      ) : null}
      <div className="flex grow flex-col gap-2">
        <Heading
          id={nameId}
          level={headingLevel}
          className="font-sans text-body font-semibold text-pretty"
        >
          {renderLink({
            href: product.href,
            className: productCardLinkVariants(),
            children: product.name,
          })}
        </Heading>
        <p className="flex flex-wrap items-baseline gap-x-2">
          {onSale ? (
            <>
              <span className="sr-only">{wasLabel}</span>
              <s className="text-small text-muted-foreground">{formatMoney(was)}</s>
              <span className="sr-only">{nowLabel}</span>
            </>
          ) : null}
          <span className="text-body-lg font-bold text-primary">{formatMoney(priceCents)}</span>
        </p>
        {onAddToCart ? (
          <Button
            // Above the stretched name link, so it takes its own clicks. Breaks only between words,
            // never inside one, also in a narrow card (the Button default breaks anywhere).
            className={cn('relative px-3 wrap-normal', layout === 'vertical' && 'mt-auto w-full')}
            size={layout === 'vertical' ? 'md' : 'sm'}
            aria-describedby={nameId}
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
