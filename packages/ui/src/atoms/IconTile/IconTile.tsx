import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { iconTileVariants, type IconTileVariants } from './IconTile.variants';

export type IconTileProps = ComponentProps<'span'> & IconTileVariants;

/** A decorative icon on a tinted square; the name next to it says what it is. */
export function IconTile({ className, size, ...props }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="icon-tile"
      className={cn(iconTileVariants({ size }), className)}
      {...props}
    />
  );
}
