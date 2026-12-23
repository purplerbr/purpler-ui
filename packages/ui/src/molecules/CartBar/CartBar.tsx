import { ShoppingBag } from 'lucide-react';
import type { ComponentProps } from 'react';
import { buttonVariants } from '../../atoms/Button/Button.variants';
import { Text } from '../../atoms/Text/Text';
import {
  renderStorefrontAnchor,
  type StorefrontRenderLink,
} from '../../organisms/StorefrontHeader/StorefrontHeader';
import { cn } from '../../utils/cn';
import { formatMoney } from '../../utils/money';
import { cartBarVariants } from './CartBar.variants';

export type CartBarProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Units in the cart; with zero the bar does not show. */
  count: number;
  totalCents: number;
  href: string;
  renderLink?: StorefrontRenderLink | undefined;
  label?: string;
  /** Such as “Faltam R$ 5,00 para o pedido mínimo”, written by the app. */
  notice?: string | undefined;
};

/** The way to the cart, stuck to the bottom: put it as the last child of the page content. */
export function CartBar({
  className,
  count,
  totalCents,
  href,
  renderLink = renderStorefrontAnchor,
  label = 'Ver carrinho',
  notice,
  ...props
}: CartBarProps) {
  const units = `${String(count)} ${count === 1 ? 'item' : 'itens'}`;
  return (
    <>
      {/* Always mounted, so the first item is announced too. */}
      <p role="status" className="sr-only">
        {count > 0 ? `${units} no carrinho. ${notice ?? ''}` : ''}
      </p>
      {count > 0 ? (
        <div data-slot="cart-bar" className={cn(cartBarVariants(), className)} {...props}>
          {notice ? (
            <Text size="small" tone="muted" className="text-center" aria-hidden="true">
              {notice}
            </Text>
          ) : null}
          {renderLink({
            href,
            'aria-label': `${label}, ${units}, ${formatMoney(totalCents)}${notice ? `. ${notice}` : ''}`,
            className: cn(
              buttonVariants({ size: 'lg' }),
              'mx-auto flex w-full max-w-2xl justify-between'
            ),
            children: (
              <>
                <span className="flex items-center gap-2">
                  <ShoppingBag aria-hidden="true" className="size-5" />
                  {label} ({count})
                </span>
                <span>{formatMoney(totalCents)}</span>
              </>
            ),
          })}
        </div>
      ) : null}
    </>
  );
}
