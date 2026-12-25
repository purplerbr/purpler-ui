import { useId, type ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { buttonVariants } from '../../atoms/Button/Button.variants';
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
  /** Short text under the name, cut after two lines, such as the ingredients of a dish. */
  description?: string | undefined;
  priceCents: number;
  /** Price before the offer; the card shows it struck through only when it is above `priceCents`. */
  compareAtPriceCents?: number;
  imageSrc: string;
  /** Widths of the pipeline, such as `…/320.webp 320w, …/640.webp 640w`. */
  imageSrcSet?: string;
  href: string;
  /** Subscription period, such as `mês` or `3 meses`: “A partir de R$ X/mês”, no offer, no cart button. */
  pricePeriod?: string | undefined;
  /** Variants differ in price and `priceCents` is the lowest: “A partir de R$ X”, without the offer. */
  priceFrom?: boolean | undefined;
  /** Out of stock: shows the sold-out tag, no offer seal and no cart button; the link still opens the product. */
  soldOut?: boolean | undefined;
  /** Has options (size, color…): the card shows “Escolher opção”, a link to the product, in place of the cart button. */
  hasVariants?: boolean | undefined;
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
    /** Text of the link of a `hasVariants` product; read as “label de name”. */
    chooseOptionLabel?: string | undefined;
    /** `centered` only: a solid primary button instead of the dashed label. */
    solidAction?: boolean | undefined;
    /** Read before the struck price and before the current one. */
    wasLabel?: string;
    nowLabel?: string;
    /** Shown instead of the price when the product costs nothing. */
    freeLabel?: string;
    /** Read before the price of a product with `pricePeriod` or `priceFrom`. */
    fromLabel?: string;
  };

function formatPrice(
  { priceCents, pricePeriod, priceFrom }: ProductCardProduct,
  freeLabel: string
) {
  if (!pricePeriod) return priceCents === 0 && !priceFrom ? freeLabel : formatMoney(priceCents);
  // In a narrow card the period moves to the next line whole, instead of splitting “3 meses”.
  return (
    <>
      {formatMoney(priceCents)}
      <wbr />
      <span className="whitespace-nowrap">/{pricePeriod}</span>
    </>
  );
}

// Horizontal uses `sm`: 44px target on mobile (guide), back to 32px from `md`.
const HORIZONTAL_TARGET = 'min-h-11 md:min-h-8';

// A cart add would lack the option, so a product with options links to its page instead.
function CardAction({
  product,
  addToCart,
  addToCartDisabled,
  addToCartLabel,
  chooseOptionLabel,
  renderLink,
  describedBy,
  stacked,
  centered,
  solidAction,
}: {
  product: ProductCardProduct;
  addToCart: ProductCardProps['onAddToCart'];
  addToCartDisabled: boolean;
  addToCartLabel: string;
  chooseOptionLabel: string;
  renderLink: StorefrontRenderLink;
  describedBy: string;
  stacked: boolean;
  centered: boolean;
  solidAction: boolean;
}) {
  if (!addToCart) return null;
  if (product.hasVariants)
    return renderLink({
      href: product.href,
      'aria-label': `${chooseOptionLabel} de ${product.name}`,
      className: cn(
        buttonVariants({
          variant: solidAction ? 'primary' : 'outline',
          size: stacked ? 'md' : 'sm',
        }),
        // Same slot as the cart button, above the stretched name link.
        'relative px-3 wrap-normal',
        stacked ? 'mt-auto w-full' : HORIZONTAL_TARGET,
        // `centered`: dashed like the cart label, but secondary: no beige fill.
        centered &&
          (solidAction ? 'w-auto self-center px-5' : 'w-auto self-center border-dashed px-5')
      ),
      children: chooseOptionLabel,
    });
  return (
    <Button
      // Above the stretched name link, so it takes its own clicks. Breaks only between words,
      // never inside one, also in a narrow card (the Button default breaks anywhere).
      className={cn(
        'relative px-3 wrap-normal',
        stacked ? 'mt-auto w-full' : HORIZONTAL_TARGET,
        // `centered`: a dashed label, like a stitched tag; a pill under the `full` radius.
        centered &&
          (solidAction
            ? 'w-auto self-center px-5'
            : 'w-auto self-center border border-dashed border-accent-foreground bg-accent px-5 text-accent-foreground hover:bg-accent hover:underline')
      )}
      size={stacked ? 'md' : 'sm'}
      aria-describedby={describedBy}
      disabled={addToCartDisabled}
      onClick={() => {
        addToCart(product);
      }}
    >
      {addToCartLabel}
    </Button>
  );
}

function soldOutName(name: string, label: string) {
  return (
    <>
      {name}
      <span className="sr-only">, {label.toLowerCase()}</span>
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
  chooseOptionLabel = 'Escolher opção',
  wasLabel = 'De',
  nowLabel = 'por',
  freeLabel = 'Grátis',
  fromLabel = 'A partir de',
  solidAction = false,
  ...props
}: ProductCardProps) {
  const nameId = useId();
  const { compareAtPriceCents: was, priceCents, pricePeriod } = product;
  const soldOut = product.soldOut === true;
  // The old price belongs to one variant, so it is never struck beside a “from” price.
  const fromPrice = Boolean(pricePeriod) || product.priceFrom === true;
  const onSale = !soldOut && !fromPrice && priceCents > 0 && was !== undefined && was > priceCents;
  const centered = layout === 'centered';
  const stacked = layout !== 'horizontal';
  const addToCart = pricePeriod || soldOut ? undefined : onAddToCart;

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
            children: soldOut ? soldOutName(product.name, soldOutLabel) : product.name,
          })}
        </Heading>
        {product.description ? (
          <p className="line-clamp-2 text-small wrap-anywhere text-muted-foreground">
            {product.description}
          </p>
        ) : null}
        <p className={cn('flex flex-wrap items-baseline gap-x-2', centered && 'justify-center')}>
          {onSale ? (
            <>
              <span className="sr-only">{wasLabel}</span>
              <s className="text-small text-muted-foreground">{formatMoney(was)}</s>
              <span className="sr-only">{nowLabel}</span>
            </>
          ) : null}
          {fromPrice ? <span className="text-small text-muted-foreground">{fromLabel}</span> : null}
          <span className={`${centered ? 'text-title-3' : 'text-body-lg'} font-bold text-primary`}>
            {formatPrice(product, freeLabel)}
          </span>
        </p>
        <CardAction
          product={product}
          addToCart={addToCart}
          addToCartDisabled={addToCartDisabled}
          addToCartLabel={addToCartLabel}
          chooseOptionLabel={chooseOptionLabel}
          renderLink={renderLink}
          describedBy={nameId}
          stacked={stacked}
          centered={centered}
          solidAction={solidAction}
        />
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
