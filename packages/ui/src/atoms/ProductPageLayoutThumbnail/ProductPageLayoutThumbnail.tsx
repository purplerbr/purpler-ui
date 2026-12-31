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

const CLUB_BLOCKS: Record<ProductPageLayout, readonly Block[]> = {
  standard: [
    [8, 8, 68, 56],
    [84, 8, 68, 8],
    [84, 22, 68, 5],
    [84, 32, 50, 16],
    [84, 52, 40, 10, 'P'],
    [8, 72, 9, 9],
    [21, 74, 131, 5],
    [8, 86, 9, 9],
    [21, 88, 131, 5],
  ],
  showcase: [
    [0, 0, 25, 25],
    [27, 0, 25, 25],
    [54, 0, 25, 25],
    [81, 0, 25, 25],
    [108, 0, 25, 25],
    [135, 0, 25, 25],
    [8, 32, 80, 8],
    [108, 30, 44, 30, 'S'],
    [114, 48, 32, 8, 'P'],
    [8, 68, 33, 28],
    [45, 68, 33, 28],
    [82, 68, 33, 28],
    [119, 68, 33, 28],
  ],
  focused: [
    [62, 6, 36, 30],
    [45, 40, 70, 6],
    [40, 50, 80, 8],
    [40, 61, 80, 11, 'P'],
    [40, 76, 80, 9],
    [40, 88, 80, 9],
  ],
  sales: [
    [0, 0, 160, 48, 'P'],
    [10, 9, 70, 8, 'I'],
    [10, 22, 55, 5, 'I'],
    [10, 32, 45, 10, 'I'],
    [108, 8, 42, 36],
    [8, 56, 92, 11],
    [8, 70, 92, 11],
    [8, 84, 92, 11],
    [108, 56, 44, 40, 'S'],
    [113, 83, 34, 9, 'P'],
  ],
  catalog: [
    [8, 6, 90, 8],
    [8, 22, 30, 8, 'S'],
    [8, 34, 30, 6],
    [8, 44, 30, 6],
    [46, 22, 9, 9],
    [59, 24, 49, 5],
    [46, 36, 9, 9],
    [59, 38, 49, 5],
    [46, 50, 9, 9],
    [59, 52, 49, 5],
    [46, 64, 9, 9],
    [59, 66, 49, 5],
    [116, 22, 36, 36],
    [116, 62, 36, 12],
    [116, 78, 36, 10, 'P'],
  ],
};

export type ProductPageLayoutThumbnailProps = Omit<ComponentProps<'svg'>, 'children'> & {
  layout: ProductPageLayout;
  /** Which page the wireframe draws. */
  page?: 'product' | 'club';
};

/** A wireframe of a product or club page layout; decorative, so name the choice beside it. */
export function ProductPageLayoutThumbnail({
  className,
  layout,
  page = 'product',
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
      {(page === 'club' ? CLUB_BLOCKS : BLOCKS)[layout].map(([x, y, width, height, tone]) => (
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
