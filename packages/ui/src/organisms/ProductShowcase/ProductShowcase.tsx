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
  productShowcaseListVariants,
  productShowcaseVariants,
  type ProductShowcaseVariant,
} from './ProductShowcase.variants';

export type ProductShowcaseProps = Omit<ComponentProps<'section'>, 'title'> & {
  variant?: ProductShowcaseVariant;
  /** Set by the merchant, such as “Confira nossos lançamentos”. */
  title: string;
  products: readonly ProductCardProduct[];
  onAddToCart?: ProductCardProps['onAddToCart'];
  renderLink?: StorefrontRenderLink | undefined;
  headingLevel?: HeadingLevel;
  saleLabel?: string | undefined;
  addToCartLabel?: string | undefined;
};

const IMAGE_SIZES = {
  grid: '(min-width: 48rem) 15rem, 50vw',
  carousel: '(min-width: 48rem) 15rem, 11rem',
  compact: '7rem',
} as const;

// Card names sit one level under the showcase title.
const CARD_LEVEL = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 6 } as const;

/** Featured products under the merchant's title, as a grid, a scrolling row or compact cards. */
export function ProductShowcase({
  className,
  variant = 'grid',
  title,
  products,
  onAddToCart,
  renderLink,
  headingLevel = 2,
  saleLabel,
  addToCartLabel,
  ...props
}: ProductShowcaseProps) {
  const titleId = useId();
  if (products.length === 0) return null;

  return (
    <section
      data-slot="product-showcase"
      data-variant={variant}
      aria-labelledby={titleId}
      className={cn(productShowcaseVariants(), className)}
      {...props}
    >
      <Heading id={titleId} level={headingLevel} size="title-2">
        {title}
      </Heading>
      <ul
        // The scrolling row must take the focus, so keyboard users can move it with the arrows.
        tabIndex={variant === 'carousel' ? 0 : undefined}
        aria-labelledby={titleId}
        className={productShowcaseListVariants({ variant })}
      >
        {products.map((product) => (
          <li key={product.href}>
            <ProductCard
              product={product}
              layout={variant === 'compact' ? 'horizontal' : 'vertical'}
              imageSizes={IMAGE_SIZES[variant]}
              headingLevel={CARD_LEVEL[headingLevel]}
              onAddToCart={onAddToCart}
              renderLink={renderLink}
              saleLabel={saleLabel}
              addToCartLabel={addToCartLabel}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
