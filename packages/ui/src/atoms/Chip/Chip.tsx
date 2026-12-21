import { X } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { chipRemoveVariants, chipVariants, type ChipVariants } from './Chip.variants';

export type ChipProps = Omit<ComponentProps<'span'>, 'onClick'> &
  Pick<ChipVariants, 'variant'> & {
    /** Shows the remove button; reaching it by keyboard removes with Enter or Space. */
    onRemove?: () => void;
    /** Accessible name of the remove button, such as “Remover Moda”; the app owns the copy. */
    removeLabel?: string;
  };

/** A selected value that the user can take away, such as a chosen category. */
export function Chip({
  className,
  variant,
  onRemove,
  removeLabel = 'Remover',
  children,
  ...props
}: ChipProps) {
  return (
    <span
      data-slot="chip"
      className={cn(chipVariants({ variant, removable: Boolean(onRemove) }), className)}
      {...props}
    >
      <span className="min-w-0 wrap-anywhere">{children}</span>
      {onRemove ? (
        <button
          type="button"
          data-slot="chip-remove"
          aria-label={removeLabel}
          onClick={onRemove}
          className={chipRemoveVariants()}
        >
          <X aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}
