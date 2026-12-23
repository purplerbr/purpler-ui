import { Star } from 'lucide-react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { starRatingStarVariants } from '../StarRating/StarRating.variants';
import {
  ratingInputErrorVariants,
  ratingInputLegendVariants,
  ratingInputOptionVariants,
  ratingInputVariants,
} from './RatingInput.variants';

const STARS = [1, 2, 3, 4, 5];

export type RatingInputProps = Omit<ComponentProps<'fieldset'>, 'children' | 'onChange'> & {
  /** Visible name of the group. */
  label: ReactNode;
  /** Chosen rating, from 1 to 5; `null` while nothing is chosen. */
  value: number | null;
  onValueChange: (value: number) => void;
  name?: string;
  error?: ReactNode;
};

/** Native radios drawn as stars: arrow keys, forms and SSR work without extra script. */
export function RatingInput({
  label,
  value,
  onValueChange,
  name,
  error,
  className,
  'aria-describedby': describedBy,
  ...props
}: RatingInputProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;

  return (
    <fieldset
      data-slot="rating-input"
      aria-describedby={[describedBy, errorId].filter(Boolean).join(' ') || undefined}
      className={cn(ratingInputVariants(), className)}
      {...props}
    >
      <legend className={ratingInputLegendVariants()}>{label}</legend>
      {/* WebKit drops :focus-visible when the arrows move between radios. */}
      <div
        role="presentation"
        className="flex"
        onKeyDown={(event) => {
          event.currentTarget.dataset.keyboard = '';
        }}
        onPointerDown={(event) => {
          delete event.currentTarget.dataset.keyboard;
        }}
      >
        {STARS.map((star) => (
          <label key={star} className={ratingInputOptionVariants()}>
            <input
              type="radio"
              className="sr-only"
              name={name ?? id}
              value={star}
              checked={value === star}
              onChange={() => {
                onValueChange(star);
              }}
            />
            <Star
              aria-hidden="true"
              className={starRatingStarVariants({ filled: value !== null && star <= value })}
            />
            <span className="sr-only">{star} de 5 estrelas</span>
          </label>
        ))}
      </div>
      {errorId ? (
        <p id={errorId} role="alert" className={ratingInputErrorVariants()}>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
