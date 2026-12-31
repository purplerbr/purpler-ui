import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { List, ListItem } from '../../atoms/List/List';
import { cn } from '../../utils/cn';
import {
  clubProductActionVariants,
  clubProductImageVariants,
  clubProductItemVariants,
  clubProductListVariants,
} from './ClubProductList.variants';
import { safeImageSrc, safeSrcSet } from '../../utils/url';

export interface ClubProductListItem {
  id: string;
  name: string;
  /** Already in pt-BR, such as `Digital` or `Curso`. */
  typeLabel: string;
  /** Short plain text; cut after three lines. */
  description?: string | undefined;
  /** Already in pt-BR, such as `12 aulas`. */
  detail?: string | undefined;
  imageSrc: string;
  imageSrcSet?: string;
  /** For subscribers, such as a download button; name the product in its `aria-label`. */
  action?: ReactNode;
}

export type ClubProductListProps = Omit<ComponentProps<'ul'>, 'children'> & {
  products: readonly ClubProductListItem[];
  /** Names the list for screen readers. */
  label?: string;
  /** `sizes` of the thumbnails. */
  imageSizes?: string;
  /** `grid` shows large covers, two per row on phones and four from `md` up. */
  variant?: 'list' | 'grid';
};

/** The products a club plan includes: thumbnail, name, type and short facts, with no gallery. */
export function ClubProductList({
  className,
  products,
  label = 'Produtos do plano',
  imageSizes = '4rem',
  variant = 'list',
  ...props
}: ClubProductListProps) {
  return (
    <List
      marker="none"
      aria-label={label}
      data-slot="club-product-list"
      className={cn(clubProductListVariants({ variant }), className)}
      {...props}
    >
      {products.map((product) => {
        const info = (
          <span
            className={cn(
              'flex min-w-0 flex-col wrap-anywhere',
              variant === 'list' ? 'flex-1' : 'w-full'
            )}
          >
            <span className="text-body font-semibold text-pretty">{product.name}</span>
            {product.description ? (
              <span className="line-clamp-3 text-small text-muted-foreground">
                {product.description}
              </span>
            ) : null}
            {product.detail ? (
              <span className="text-small font-semibold">{product.detail}</span>
            ) : null}
          </span>
        );
        const type = (
          <Badge variant="secondary" className="min-w-20 justify-center">
            {product.typeLabel}
          </Badge>
        );
        return (
          <ListItem key={product.id} className={clubProductItemVariants({ variant })}>
            <img
              src={safeImageSrc(product.imageSrc)}
              srcSet={safeSrcSet(product.imageSrcSet)}
              sizes={imageSizes}
              alt=""
              loading="lazy"
              className={clubProductImageVariants({ variant })}
            />
            {variant === 'grid' ? type : info}
            {variant === 'grid' ? info : type}
            {product.action ? (
              <div className={clubProductActionVariants({ variant })}>{product.action}</div>
            ) : null}
          </ListItem>
        );
      })}
    </List>
  );
}
