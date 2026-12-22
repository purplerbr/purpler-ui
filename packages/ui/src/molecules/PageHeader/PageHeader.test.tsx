import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { PageHeader } from './PageHeader';

const BACK = { label: 'Voltar para Frete', href: '/frete' };

describe('PageHeader', () => {
  it('links back and gives the app the focusable title', async () => {
    const headingRef = createRef<HTMLHeadingElement>();
    const { container } = render(
      <PageHeader
        back={BACK}
        title="Retirada na loja"
        status={{ label: 'Ativa' }}
        headingRef={headingRef}
      />
    );

    expect(screen.getByRole('link', { name: 'Voltar para Frete' })).toHaveAttribute(
      'href',
      '/frete'
    );
    headingRef.current?.focus();
    expect(screen.getByRole('heading', { level: 1, name: 'Retirada na loja' })).toHaveFocus();
    expect(screen.getByText('Ativa')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});
