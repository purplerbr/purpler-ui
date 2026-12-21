import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { QuotaMeter, type QuotaMeterProps } from './QuotaMeter';

const BASE: QuotaMeterProps = {
  used: 62,
  limit: 100,
  label: 'Uso da IA',
  warningMessage: 'Restam só 15.',
  exhaustedMessage: 'Acabaram. Voltam no dia 1º.',
  upgradeHref: '/planos',
  upgradeLabel: 'Ver planos',
};

describe('QuotaMeter', () => {
  it('shows only the label and the bar while ok', () => {
    render(<QuotaMeter {...BASE} />);

    const bar = screen.getByRole('progressbar', { name: 'Uso da IA' });
    expect(bar).toHaveAttribute('value', '62');
    expect(bar).toHaveAttribute('max', '100');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('warns with the upgrade link from warnAt on', () => {
    render(<QuotaMeter {...BASE} used={80} />);

    expect(screen.getByRole('status')).toHaveTextContent('Restam só 15.');
    expect(screen.getByRole('link', { name: 'Ver planos' })).toHaveAttribute('href', '/planos');
  });

  it('respects a custom warnAt', () => {
    render(<QuotaMeter {...BASE} used={50} warnAt={0.5} />);

    expect(screen.getByRole('status')).toHaveTextContent('Restam só 15.');
  });

  it('shows the exhausted message, never the warning one, when the limit is reached', () => {
    render(<QuotaMeter {...BASE} used={100} />);

    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Acabaram. Voltam no dia 1º.');
    expect(status).not.toHaveTextContent('Restam');
  });

  it('treats use above the limit, or a zero limit, as exhausted', () => {
    const { rerender } = render(<QuotaMeter {...BASE} used={130} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '100');
    expect(screen.getByRole('status')).toHaveTextContent('Acabaram');

    rerender(<QuotaMeter {...BASE} used={0} limit={0} />);
    expect(screen.getByRole('status')).toHaveTextContent('Acabaram');
  });

  it('omits the link without upgradeHref', () => {
    render(<QuotaMeter {...BASE} used={100} upgradeHref="" />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('reaches the upgrade link with the keyboard', async () => {
    const user = userEvent.setup();
    render(<QuotaMeter {...BASE} used={90} />);

    await user.tab();
    expect(screen.getByRole('link', { name: 'Ver planos' })).toHaveFocus();
  });

  it('has no accessibility violations in the three states', async () => {
    const { container } = render(
      <div>
        <QuotaMeter {...BASE} label="Ok" />
        <QuotaMeter {...BASE} used={85} label="Aviso" />
        <QuotaMeter {...BASE} used={100} label="Esgotado" />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
