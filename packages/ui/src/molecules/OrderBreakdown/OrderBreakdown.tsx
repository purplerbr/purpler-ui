import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { formatMoney } from '../../utils/money';
import { orderBreakdownRowVariants, orderBreakdownVariants } from './OrderBreakdown.variants';

export type OrderBreakdownProps = ComponentProps<'dl'> & {
  subtotalCents: number;
  /** Label of the subtotal line, such as "Plano" for a club order. */
  itemsLabel?: string;
  /** Omit to hide the line (digital-only); `null` is not quoted yet; `0` reads as free. */
  shippingCents?: number | null | undefined;
  couponCode: string | null;
  couponDiscountCents: number;
  paymentDiscountCents: number;
  interestCents: number;
  /** `null` while there is no total yet. */
  totalCents: number | null;
  /** Next to the coupon line, such as the checkout "Remover" button. */
  couponAction?: ReactNode;
};

const MINUS = '−';

function Row({
  label,
  value,
  emphasis,
  action,
}: {
  label: string;
  value: string;
  emphasis?: 'total';
  action?: ReactNode;
}) {
  return (
    <div data-slot="order-breakdown-row" className={orderBreakdownRowVariants({ emphasis })}>
      <dt className="flex flex-wrap items-center gap-2">
        {label}
        {action}
      </dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

const discount = (cents: number) => `${cents > 0 ? MINUS : ''}${formatMoney(cents)}`;

/** Shows the order totals the API returned; it never adds or deduces anything. */
export function OrderBreakdown({
  className,
  subtotalCents,
  itemsLabel = 'Produtos',
  shippingCents,
  couponCode,
  couponDiscountCents,
  paymentDiscountCents,
  interestCents,
  totalCents,
  couponAction,
  ...props
}: OrderBreakdownProps) {
  let shipping = 'A calcular';
  if (shippingCents !== null && shippingCents !== undefined)
    shipping = shippingCents === 0 ? 'Grátis' : formatMoney(shippingCents);

  return (
    <dl data-slot="order-breakdown" className={cn(orderBreakdownVariants(), className)} {...props}>
      <Row label={itemsLabel} value={formatMoney(subtotalCents)} />
      {shippingCents === undefined ? null : <Row label="Frete" value={shipping} />}
      {couponCode || couponDiscountCents > 0 ? (
        <Row
          label={couponCode ? `Cupom ${couponCode}` : 'Cupom'}
          value={discount(couponDiscountCents)}
          action={couponAction}
        />
      ) : null}
      {paymentDiscountCents > 0 ? (
        <Row label="Desconto do meio de pagamento" value={discount(paymentDiscountCents)} />
      ) : null}
      {interestCents > 0 ? (
        <Row label="Juros do parcelamento" value={formatMoney(interestCents)} />
      ) : null}
      <Row
        emphasis="total"
        label="Total"
        value={totalCents === null ? 'A calcular' : formatMoney(totalCents)}
      />
    </dl>
  );
}
