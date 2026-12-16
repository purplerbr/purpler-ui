import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { OrderBreakdown, type OrderBreakdownProps } from './OrderBreakdown';

const base: OrderBreakdownProps = {
  subtotalCents: 10000,
  shippingCents: 1590,
  couponCode: null,
  couponDiscountCents: 0,
  paymentDiscountCents: 0,
  interestCents: 0,
  totalCents: 11590,
};

const nbsp = ' ';
const money = (text: string) => text.replace('R$ ', `R$${nbsp}`);

function value(label: string) {
  const term = screen.getByText(label, { selector: 'dt' });
  return term.nextElementSibling?.textContent;
}

describe('OrderBreakdown', () => {
  it('shows products, shipping and total, in that order, from the cents it receives', () => {
    const { container } = render(<OrderBreakdown {...base} />);

    const labels = [...container.querySelectorAll('dt')].map((dt) => dt.textContent);
    expect(labels).toEqual(['Produtos', 'Frete', 'Total']);
    expect(value('Produtos')).toBe(money('R$ 100,00'));
    expect(value('Frete')).toBe(money('R$ 15,90'));
    expect(value('Total')).toBe(money('R$ 115,90'));
  });

  it('does not sum anything: a total that disagrees with the parts is shown as given', () => {
    render(<OrderBreakdown {...base} totalCents={1} />);

    expect(value('Total')).toBe(money('R$ 0,01'));
  });

  it('reads null shipping and null total as "A calcular"', () => {
    render(<OrderBreakdown {...base} shippingCents={null} totalCents={null} />);

    expect(value('Frete')).toBe('A calcular');
    expect(value('Total')).toBe('A calcular');
  });

  it('reads zero shipping as "Grátis"', () => {
    render(<OrderBreakdown {...base} shippingCents={0} />);

    expect(value('Frete')).toBe('Grátis');
  });

  it('hides the shipping line when the prop is omitted', () => {
    const { container } = render(<OrderBreakdown {...base} shippingCents={undefined} />);

    expect([...container.querySelectorAll('dt')].map((dt) => dt.textContent)).toEqual([
      'Produtos',
      'Total',
    ]);
  });

  it('uses the custom items label instead of "Produtos"', () => {
    render(<OrderBreakdown {...base} itemsLabel="Plano" />);

    expect(value('Plano')).toBe(money('R$ 100,00'));
    expect(screen.queryByText('Produtos')).toBeNull();
  });

  it('shows the coupon with its code and a textual minus sign', () => {
    render(<OrderBreakdown {...base} couponCode="BEMVINDO10" couponDiscountCents={1000} />);

    expect(value('Cupom BEMVINDO10')).toBe(`−${money('R$ 10,00')}`);
  });

  it('shows the coupon line when only the code is known, and when only the discount is', () => {
    const { rerender } = render(<OrderBreakdown {...base} couponCode="VIP" />);
    expect(value('Cupom VIP')).toBe(money('R$ 0,00'));

    rerender(<OrderBreakdown {...base} couponDiscountCents={500} />);
    expect(value('Cupom')).toBe(`−${money('R$ 5,00')}`);
  });

  it('hides the coupon line without code and discount', () => {
    render(<OrderBreakdown {...base} />);

    expect(screen.queryByText(/Cupom/)).toBeNull();
  });

  it('shows the payment discount with a minus sign only when positive', () => {
    const { rerender } = render(<OrderBreakdown {...base} />);
    expect(screen.queryByText('Desconto do meio de pagamento')).toBeNull();

    rerender(<OrderBreakdown {...base} paymentDiscountCents={450} />);
    expect(value('Desconto do meio de pagamento')).toBe(`−${money('R$ 4,50')}`);
  });

  it('shows the installment interest without a sign only when positive', () => {
    const { rerender } = render(<OrderBreakdown {...base} />);
    expect(screen.queryByText('Juros do parcelamento')).toBeNull();

    rerender(<OrderBreakdown {...base} interestCents={730} />);
    expect(value('Juros do parcelamento')).toBe(money('R$ 7,30'));
  });

  it('orders every line as products, shipping, coupon, payment discount, interest, total', () => {
    const { container } = render(
      <OrderBreakdown
        {...base}
        couponCode="X"
        couponDiscountCents={100}
        paymentDiscountCents={100}
        interestCents={100}
      />
    );

    expect([...container.querySelectorAll('dt')].map((dt) => dt.textContent)).toEqual([
      'Produtos',
      'Frete',
      'Cupom X',
      'Desconto do meio de pagamento',
      'Juros do parcelamento',
      'Total',
    ]);
  });

  it('renders the coupon action next to the coupon line only', () => {
    render(
      <OrderBreakdown
        {...base}
        couponCode="X"
        couponDiscountCents={100}
        couponAction={<button type="button">Remover</button>}
      />
    );

    const term = screen.getByText('Cupom X', { selector: 'dt' });
    expect(within(term).getByRole('button', { name: 'Remover' })).toBeVisible();
  });

  it('rejects non-integer cents instead of showing a wrong amount', () => {
    expect(() => render(<OrderBreakdown {...base} subtotalCents={10.5} />)).toThrow(RangeError);
  });

  it('is a description list and forwards native attributes', () => {
    const { container } = render(<OrderBreakdown {...base} aria-label="Resumo" id="resumo" />);

    expect(container.firstElementChild?.tagName).toBe('DL');
    expect(container.firstElementChild).toHaveAttribute('id', 'resumo');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <OrderBreakdown
        {...base}
        couponCode="X"
        couponDiscountCents={100}
        paymentDiscountCents={100}
        interestCents={100}
        couponAction={<button type="button">Remover cupom</button>}
      />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
