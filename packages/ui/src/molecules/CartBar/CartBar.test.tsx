import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { CartBar } from './CartBar';

describe('CartBar', () => {
  it('links to the cart with the units and the total', async () => {
    const { container } = render(<CartBar count={2} totalCents={4390} href="/carrinho" />);
    const link = screen.getByRole('link', { name: /^Ver carrinho, 2 itens, R\$\s43,90$/ });

    expect(link).toHaveAttribute('href', '/carrinho');
    expect(screen.getByRole('status')).toHaveTextContent('2 itens no carrinho.');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('reads the notice with the link', () => {
    render(<CartBar count={1} totalCents={700} href="#" notice="Faltam R$ 18,00" />);

    expect(screen.getByRole('link', { name: /1 item, .*Faltam R\$ 18,00$/ })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('1 item no carrinho. Faltam R$ 18,00');
  });

  it('shows nothing but the silent live region with an empty cart', () => {
    render(<CartBar count={0} totalCents={0} href="#" />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
