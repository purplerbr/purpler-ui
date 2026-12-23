import { Star } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import {
  starRatingStarVariants,
  starRatingVariants,
  type StarRatingVariants,
} from './StarRating.variants';

const STARS = [1, 2, 3, 4, 5];

export type StarRatingProps = Omit<ComponentProps<'span'>, 'children'> &
  StarRatingVariants & {
    /** Rating from 1 to 5; an average is read with one decimal and drawn rounded. */
    value: number;
  };

/** Read-only stars, announced as one image. */
export function StarRating({ value, size, className, ...props }: StarRatingProps) {
  const spoken = value.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

  return (
    <span
      data-slot="star-rating"
      role="img"
      aria-label={`${spoken} de 5 estrelas`}
      className={cn(starRatingVariants({ size }), className)}
      {...props}
    >
      {STARS.map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          data-filled={star <= Math.round(value)}
          className={starRatingStarVariants({ filled: star <= Math.round(value) })}
        />
      ))}
    </span>
  );
}
