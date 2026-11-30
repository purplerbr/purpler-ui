import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import type { ProductCardProduct } from '../ProductCard/ProductCard';
import { ProductShowcase } from './ProductShowcase';
import { PRODUCT_SHOWCASE_VARIANTS } from './ProductShowcase.variants';

const product = (slug: string, name: string, priceCents: number): ProductCardProduct => ({
  name,
  priceCents,
  compareAtPriceCents: priceCents + 500,
  imageSrc: `/products/${slug}/640.webp`,
  href: `/produto/${slug}`,
});

const PRODUCTS = [
  product('ursinho', 'Matriz Ursinho com Balões', 1490),
  product('guirlanda', 'Matriz Guirlanda de Natal', 1990),
  product('monograma', 'Monograma Floral A a Z', 2990),
  product('passaros', 'Matriz Casal de Passarinhos', 1290),
];
const TITLE = 'Confira nossos lançamentos ♥';

describe('ProductShowcase', () => {
  it('lists the variants the API validates against', () => {
    expect(PRODUCT_SHOWCASE_VARIANTS).toEqual(['grid', 'carousel', 'compact']);
  });

  it('titles the section and lists every product, one heading level below', () => {
    render(<ProductShowcase title={TITLE} products={PRODUCTS} />);
    const section = screen.getByRole('region', { name: TITLE });

    expect(within(section).getByRole('heading', { level: 2, name: TITLE })).toBeInTheDocument();
    expect(
      within(screen.getByRole('list', { name: TITLE }))
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent)
    ).toEqual(PRODUCTS.map((item) => item.name));
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });

  it('passes the cart handler, the labels and the link renderer to every card', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    render(
      <ProductShowcase
        title={TITLE}
        products={PRODUCTS}
        headingLevel={3}
        onAddToCart={onAddToCart}
        saleLabel="Promoção"
        addToCartLabel="Comprar"
        renderLink={({ children, href, className }) => (
          <a href={href} className={className} data-router="">
            {children}
          </a>
        )}
      />
    );

    await user.click(screen.getAllByRole('button', { name: 'Comprar' })[1] as HTMLElement);
    expect(onAddToCart).toHaveBeenCalledWith(PRODUCTS[1]);
    expect(screen.getAllByText('Promoção')).toHaveLength(4);
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Matriz Ursinho com Balões' })).toHaveAttribute(
      'data-router'
    );
  });

  it('makes only the carousel row a focusable scrolling region', () => {
    const { rerender } = render(<ProductShowcase title={TITLE} products={PRODUCTS} />);
    expect(screen.getByRole('list', { name: TITLE })).not.toHaveAttribute('tabindex');

    rerender(<ProductShowcase title={TITLE} products={PRODUCTS} variant="carousel" />);
    expect(screen.getByRole('list', { name: TITLE })).toHaveAttribute('tabindex', '0');
  });

  it('sizes the photos for each layout', () => {
    const { rerender } = render(
      <ProductShowcase title={TITLE} products={PRODUCTS} variant="compact" />
    );
    const sizes = () =>
      screen.getAllByRole('article')[0]?.querySelector('img')?.getAttribute('sizes');
    expect(sizes()).toBe('7rem');

    rerender(<ProductShowcase title={TITLE} products={PRODUCTS} variant="grid" />);
    expect(sizes()).toBe('(min-width: 48rem) 15rem, 50vw');
  });

  it('renders nothing without products', () => {
    const { container } = render(<ProductShowcase title={TITLE} products={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it.each(PRODUCT_SHOWCASE_VARIANTS)('%s renders on the server with every product', (variant) => {
    const html = renderToString(
      <ProductShowcase title={TITLE} products={PRODUCTS} variant={variant} onAddToCart={vi.fn()} />
    );

    expect(html).toContain(TITLE);
    for (const item of PRODUCTS) expect(html).toContain(`href="${item.href}"`);
  });

  it.each(PRODUCT_SHOWCASE_VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(
      <ProductShowcase title={TITLE} products={PRODUCTS} variant={variant} onAddToCart={vi.fn()} />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
