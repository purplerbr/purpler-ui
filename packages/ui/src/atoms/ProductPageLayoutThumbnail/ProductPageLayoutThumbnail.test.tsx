import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { RadioGroup, RadioGroupItem } from '../RadioGroup/RadioGroup';
import { ProductPageLayoutThumbnail } from './ProductPageLayoutThumbnail';

describe('ProductPageLayoutThumbnail', () => {
  it('is a silent picture inside a layout choice card', async () => {
    const { container } = render(
      <RadioGroup aria-label="Página do produto" variant="card">
        <RadioGroupItem
          value="sales"
          label="Página de vendas"
          media={<ProductPageLayoutThumbnail layout="sales" />}
        />
      </RadioGroup>
    );

    expect(screen.getByRole('radio', { name: 'Página de vendas' })).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('draws a different wireframe for each layout', () => {
    const drawings = (['product', 'club'] as const).flatMap((page) =>
      (['standard', 'showcase', 'focused', 'sales', 'catalog'] as const).map(
        (layout) =>
          render(<ProductPageLayoutThumbnail page={page} layout={layout} />).container.innerHTML
      )
    );

    expect(new Set(drawings).size).toBe(10);
  });
});
