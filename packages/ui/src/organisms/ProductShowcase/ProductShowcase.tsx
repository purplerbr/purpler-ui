import { useId, type ComponentProps } from 'react';
import { Heading, type HeadingLevel } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import {
  ProductCard,
  type ProductCardProduct,
  type ProductCardProps,
} from '../ProductCard/ProductCard';
import type { StorefrontRenderLink } from '../StorefrontHeader/StorefrontHeader';
import {
  productShowcaseCenteredColumns,
  productShowcaseListVariants,
  productShowcaseVariants,
  type ProductShowcaseVariant,
} from './ProductShowcase.variants';

export type ProductShowcaseProps = Omit<ComponentProps<'section'>, 'title'> & {
  variant?: ProductShowcaseVariant;
  /** Set by the merchant, such as “Confira nossos lançamentos”; `centered` shows it in capitals. */
  title: string;
  /** Smaller line above the title, such as “Confira nossos” over “Lançamentos ♥”. */
  eyebrow?: string | undefined;
  products: readonly ProductCardProduct[];
  onAddToCart?: ProductCardProps['onAddToCart'];
  addToCartDisabled?: ProductCardProps['addToCartDisabled'];
  renderLink?: StorefrontRenderLink | undefined;
  headingLevel?: HeadingLevel;
  saleLabel?: string | undefined;
  soldOutLabel?: string | undefined;
  addToCartLabel?: string | undefined;
  chooseOptionLabel?: string | undefined;
  /** `centered` only: a solid primary button instead of the dashed label. */
  solidAction?: boolean | undefined;
  /** First N photos load at once; use it when the showcase is above the fold. The rest stay lazy. */
  priorityCount?: number;
};

const IMAGE_SIZES = {
  grid: '(min-width: 48rem) min(25vw, 15rem), calc(50vw - 2.875rem)',
  carousel: '(min-width: 48rem) 13.5rem, 9.5rem',
  compact: '(min-width: 48rem) 7rem, 6rem',
  centered: '(min-width: 48rem) 15.5rem, calc(50vw - 2.875rem)',
} as const;

const CARD_LAYOUT = {
  grid: 'vertical',
  carousel: 'vertical',
  compact: 'horizontal',
  centered: 'centered',
} as const;

// Card names sit one level under the showcase title.
const CARD_LEVEL = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 6 } as const;

/** Featured products under the merchant's title, as a grid, a scrolling row, compact cards or a
 * centered grid with a two-line title. */
export function ProductShowcase({
  className,
  variant = 'grid',
  title,
  eyebrow,
  products,
  onAddToCart,
  addToCartDisabled,
  renderLink,
  headingLevel = 2,
  saleLabel,
  soldOutLabel,
  addToCartLabel,
  chooseOptionLabel,
  solidAction,
  priorityCount = 0,
  ...props
}: ProductShowcaseProps) {
  const titleId = useId();
  if (products.length === 0) return null;
  const centered = variant === 'centered';
  const centeredColumns = productShowcaseCenteredColumns[Math.min(products.length, 5) - 1];

  return (
    <section
      data-slot="product-showcase"
      data-variant={variant}
      aria-labelledby={titleId}
      className={cn(productShowcaseVariants(), centered && '@container', className)}
      {...props}
    >
      <Heading
        id={titleId}
        level={headingLevel}
        size="title-2"
        className={centered ? 'text-center' : undefined}
      >
        {eyebrow ? (
          <>
            <span
              className={cn(
                'block font-sans font-normal',
                centered ? 'text-title-3' : 'text-body-lg'
              )}
            >
              {eyebrow}
            </span>{' '}
          </>
        ) : null}
        {centered ? <span className="block uppercase">{title}</span> : title}
      </Heading>
      <ul
        // The scrolling row must take the focus, so keyboard users can move it with the arrows.
        tabIndex={variant === 'carousel' ? 0 : undefined}
        aria-labelledby={titleId}
        className={cn(productShowcaseListVariants({ variant }), centered && centeredColumns)}
      >
        {products.map((product, index) => (
          <li key={product.href}>
            <ProductCard
              product={product}
              layout={CARD_LAYOUT[variant]}
              imageSizes={IMAGE_SIZES[variant]}
              imagePriority={index < priorityCount}
              headingLevel={CARD_LEVEL[headingLevel]}
              onAddToCart={onAddToCart}
              addToCartDisabled={addToCartDisabled}
              renderLink={renderLink}
              saleLabel={saleLabel}
              soldOutLabel={soldOutLabel}
              addToCartLabel={addToCartLabel}
              chooseOptionLabel={chooseOptionLabel}
              solidAction={solidAction}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
