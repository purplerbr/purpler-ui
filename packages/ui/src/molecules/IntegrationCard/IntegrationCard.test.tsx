import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { IntegrationCard } from './IntegrationCard';

const BASE = {
  media: <img src="logo.svg" alt="" />,
  title: 'Pagar.me',
  status: { label: 'Conectado' },
  action: { label: 'Gerenciar', href: '/pagarme' },
};

describe('IntegrationCard', () => {
  it('names the link with the action and the integration, keeping the meta', async () => {
    const { container } = render(<IntegrationCard {...BASE} meta={<p>Pix e cartão</p>} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Pagar.me' })).toBeInTheDocument();
    expect(screen.getByText('Conectado')).toBeInTheDocument();
    expect(screen.getByText('Pix e cartão')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Gerenciar Pagar.me' })).toHaveAttribute(
      'href',
      '/pagarme'
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('renders the link of the app', () => {
    render(
      <IntegrationCard
        {...BASE}
        renderLink={({ href, children, ...props }) => (
          <a {...props} href={`/app${href}`}>
            {children}
          </a>
        )}
      />
    );

    expect(screen.getByRole('link', { name: 'Gerenciar Pagar.me' })).toHaveAttribute(
      'href',
      '/app/pagarme'
    );
  });
});
