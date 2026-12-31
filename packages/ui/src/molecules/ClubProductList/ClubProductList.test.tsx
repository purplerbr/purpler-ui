import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { ClubProductList, type ClubProductListItem } from './ClubProductList';

const PRODUCTS: ClubProductListItem[] = [
  { id: '1', name: 'Matriz Ursinho', typeLabel: 'Digital', imageSrc: '/p/1/64.webp' },
  {
    id: '2',
    name: 'Curso de Matriz',
    typeLabel: 'Curso',
    imageSrc: '/p/2/64.webp',
    imageSrcSet: '/p/2/64.webp 64w, /p/2/128.webp 128w',
  },
];

describe('ClubProductList', () => {
  it('lists each product with its name and type', () => {
    render(<ClubProductList products={PRODUCTS} />);
    const items = within(screen.getByRole('list', { name: 'Produtos do plano' })).getAllByRole(
      'listitem'
    );

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Matriz UrsinhoDigital');
    expect(items[1]).toHaveTextContent('Curso de MatrizCurso');
  });

  it.each(['list', 'grid'] as const)('shows the description and lessons in the %s', (variant) => {
    render(
      <ClubProductList
        variant={variant}
        products={PRODUCTS.map((product) => ({
          ...product,
          description: 'Ponto a ponto.',
          detail: '12 aulas',
        }))}
      />
    );

    expect(screen.getAllByText('Ponto a ponto.')).toHaveLength(2);
    expect(screen.getAllByText('12 aulas')).toHaveLength(2);
  });

  it('gives the thumbnails the pipeline widths and no alt', () => {
    render(<ClubProductList products={PRODUCTS} />);
    const img = screen.getAllByRole('listitem')[1]?.querySelector('img');

    expect(img).toHaveAttribute('srcset', PRODUCTS[1]?.imageSrcSet);
    expect(img).toHaveAttribute('sizes', '4rem');
    expect(img).toHaveAttribute('alt', '');
  });

  it('takes the list label from props', () => {
    render(<ClubProductList products={PRODUCTS} label="Incluídos" />);
    expect(screen.getByRole('list', { name: 'Incluídos' })).toBeInTheDocument();
  });

  it.each(['list', 'grid'] as const)('shows the subscriber action in the %s', async (variant) => {
    const { container } = render(
      <ClubProductList
        variant={variant}
        products={PRODUCTS.map((product) => ({
          ...product,
          action: <button type="button">{`Abrir ${product.name}`}</button>,
        }))}
      />
    );

    expect(screen.getByRole('button', { name: 'Abrir Matriz Ursinho' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ClubProductList products={PRODUCTS} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
