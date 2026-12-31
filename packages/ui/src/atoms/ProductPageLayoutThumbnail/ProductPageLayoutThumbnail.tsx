import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { productPageLayoutThumbnailVariants } from './ProductPageLayoutThumbnail.variants';

export type ProductPageLayout = 'standard' | 'showcase' | 'focused' | 'sales' | 'catalog';

/** `P` primary, `I` text on primary, `S` soft panel; none is a plain block. */
type Block = readonly [x: number, y: number, width: number, height: number, tone?: 'P' | 'I' | 'S'];

const FILLS = { P: 'fill-primary', I: 'fill-primary-foreground', S: 'fill-secondary' } as const;

const BLOCKS: Record<ProductPageLayout, readonly Block[]> = {
  standard: [
    [8, 8, 68, 68],
    [84, 8, 68, 8],
    [84, 22, 40, 8],
    [84, 36, 50, 10, 'P'],
    [84, 52, 68, 30],
  ],
  showcase: [
    [8, 8, 96, 54],
    [107, 8, 45, 26],
    [107, 36, 45, 26],
    [8, 68, 90, 6],
    [8, 78, 90, 6],
    [106, 68, 46, 28, 'S'],
    [112, 84, 34, 8, 'P'],
  ],
  focused: [
    [55, 6, 50, 40],
    [45, 50, 70, 6],
    [60, 59, 40, 6],
    [40, 68, 80, 11, 'P'],
    [40, 83, 80, 6],
    [40, 92, 80, 6],
  ],
  sales: [
    [0, 0, 160, 48, 'P'],
    [10, 9, 70, 8, 'I'],
    [10, 22, 55, 5, 'I'],
    [10, 32, 45, 10, 'I'],
    [8, 56, 92, 14],
    [8, 74, 92, 22],
    [108, 52, 44, 42, 'S'],
    [113, 80, 34, 9, 'P'],
  ],
  catalog: [
    [6, 8, 10, 10],
    [6, 21, 10, 10],
    [6, 34, 10, 10],
    [19, 8, 52, 52],
    [76, 8, 38, 8],
    [76, 22, 30, 20],
    [119, 8, 35, 52, 'S'],
    [123, 44, 27, 9, 'P'],
    [6, 68, 148, 3],
    [6, 77, 100, 20],
  ],
};

export type ProductPageLayoutThumbnailProps = Omit<ComponentProps<'svg'>, 'children'> & {
  layout: ProductPageLayout;
};

/** A wireframe of a product page layout; decorative, so name the choice beside it. */
export function ProductPageLayoutThumbnail({
  className,
  layout,
  ...props
}: ProductPageLayoutThumbnailProps) {
  return (
    <svg
      data-slot="product-page-layout-thumbnail"
      viewBox="0 0 160 100"
      aria-hidden="true"
      className={cn(productPageLayoutThumbnailVariants(), className)}
      {...props}
    >
      {BLOCKS[layout].map(([x, y, width, height, tone]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height={height}
          rx="3"
          className={tone ? FILLS[tone] : 'fill-border'}
        />
      ))}
    </svg>
  );
}
