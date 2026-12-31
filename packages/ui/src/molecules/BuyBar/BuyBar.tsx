import type { ComponentProps, ReactNode } from 'react';
import { Text } from '../../atoms/Text/Text';
import { cn } from '../../utils/cn';
import { buyBarVariants } from './BuyBar.variants';

export type BuyBarProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Such as “Preço” or “Plano mensal”. */
  caption: string;
  /** Already formatted by the app, such as “R$ 29,90/mês”. */
  price: string;
  /** The buy button. */
  action: ReactNode;
};

/** Price and buy button stuck to the bottom on mobile: the last child of the page content. */
export function BuyBar({ className, caption, price, action, ...props }: BuyBarProps) {
  return (
    <div data-slot="buy-bar" className={cn(buyBarVariants(), className)} {...props}>
      <div className="min-w-0">
        <Text size="small" tone="muted">
          {caption}
        </Text>
        <p className="text-title-3 font-bold text-primary">{price}</p>
      </div>
      {action}
    </div>
  );
}
