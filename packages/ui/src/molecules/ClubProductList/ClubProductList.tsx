import type { ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { List, ListItem } from '../../atoms/List/List';
import { cn } from '../../utils/cn';
import { clubProductImageVariants, clubProductItemVariants } from './ClubProductList.variants';
import { safeImageSrc, safeSrcSet } from '../../utils/url';

export interface ClubProductListItem {
  id: string;
  name: string;
  /** Already in pt-BR, such as `Digital` or `Curso`. */
  typeLabel: string;
  imageSrc: string;
  imageSrcSet?: string;
}

export type ClubProductListProps = Omit<ComponentProps<'ul'>, 'children'> & {
  products: readonly ClubProductListItem[];
  /** Names the list for screen readers. */
  label?: string;
  /** `sizes` of the thumbnails. */
  imageSizes?: string;
};

/** The products a club plan includes: thumbnail, name and type, with no gallery. */
export function ClubProductList({
  className,
  products,
  label = 'Produtos do plano',
  imageSizes = '4rem',
  ...props
}: ClubProductListProps) {
  return (
    <List
      marker="none"
      aria-label={label}
      data-slot="club-product-list"
      className={cn('font-sans', className)}
      {...props}
    >
      {products.map((product) => (
        <ListItem key={product.id} className={clubProductItemVariants()}>
          <img
            src={safeImageSrc(product.imageSrc)}
            srcSet={safeSrcSet(product.imageSrcSet)}
            sizes={imageSizes}
            alt=""
            loading="lazy"
            className={clubProductImageVariants()}
          />
          <span className="grow text-body font-semibold text-pretty">{product.name}</span>
          <Badge variant="secondary" className="min-w-20 justify-center">
            {product.typeLabel}
          </Badge>
        </ListItem>
      ))}
    </List>
  );
}
