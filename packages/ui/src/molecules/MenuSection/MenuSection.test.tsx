import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { MenuSection } from './MenuSection';

describe('MenuSection', () => {
  it('is a region named by its heading, with the anchor id', async () => {
    const { container } = render(
      <MenuSection id="drinks" title="Bebidas">
        <p>Suco</p>
      </MenuSection>
    );

    expect(screen.getByRole('region', { name: 'Bebidas' })).toHaveAttribute('id', 'drinks');
    expect(screen.getByRole('heading', { level: 2, name: 'Bebidas' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});
