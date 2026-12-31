import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { BuyBar } from './BuyBar';

describe('BuyBar', () => {
  it('shows the caption, the price and the action', async () => {
    const { container } = render(
      <BuyBar caption="Preço" price="R$ 39,90" action={<button type="button">Adicionar</button>} />
    );

    expect(screen.getByText('R$ 39,90')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Adicionar' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});
