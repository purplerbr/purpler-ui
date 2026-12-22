import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import {
  descriptionListItemVariants,
  descriptionListValueVariants,
  descriptionListVariants,
  type DescriptionListVariants,
} from './DescriptionList.variants';

/** `label` is also the key, so it must not repeat. */
export type DescriptionListItem = { label: string; value: ReactNode };

export type DescriptionListProps = Omit<ComponentProps<'dl'>, 'children'> &
  DescriptionListVariants & { items: readonly DescriptionListItem[] };

/** Read-only pairs of name and value. */
export function DescriptionList({ className, items, layout, ...props }: DescriptionListProps) {
  return (
    <dl
      data-slot="description-list"
      className={cn(descriptionListVariants({ layout }), className)}
      {...props}
    >
      {items.map(({ label, value }) => (
        <div key={label} className={descriptionListItemVariants({ layout })}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd className={descriptionListValueVariants({ layout })}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
