import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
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
    expect(PRODUCT_SHOWCASE_VARIANTS).toEqual(['grid', 'carousel', 'compact', 'centered']);
  });

  it('centered names the section with the eyebrow and the title, in reading order', () => {
    render(
      <ProductShowcase
        variant="centered"
        eyebrow="Confira nossos"
        title="Lançamentos ♥"
        products={PRODUCTS}
      />
    );
    const name = 'Confira nossos Lançamentos ♥';

    expect(screen.getByRole('region', { name })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    expect(screen.getByRole('list', { name })).not.toHaveAttribute('tabindex');
    expect(screen.getAllByText('Oferta!')).toHaveLength(4);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  });

  it('keeps the title alone without an eyebrow, and takes the eyebrow in any style', () => {
    const { rerender } = render(
      <ProductShowcase variant="centered" title="Mais vendidos! ★" products={PRODUCTS} />
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/^Mais vendidos! ★$/);

    rerender(<ProductShowcase title="Destaques" eyebrow="Conheça os" products={PRODUCTS} />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Conheça os Destaques' })
    ).toBeInTheDocument();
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

  it('turns off every add-to-cart button when addToCartDisabled', () => {
    render(
      <ProductShowcase title={TITLE} products={PRODUCTS} onAddToCart={vi.fn()} addToCartDisabled />
    );

    for (const button of screen.getAllByRole('button', { name: 'Adicionar ao carrinho' })) {
      expect(button).toBeDisabled();
    }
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
    expect(sizes()).toBe('(min-width: 48rem) 7rem, 6rem');

    rerender(<ProductShowcase title={TITLE} products={PRODUCTS} variant="grid" />);
    expect(sizes()).toBe('(min-width: 48rem) min(25vw, 15rem), calc(50vw - 2.875rem)');

    rerender(<ProductShowcase title={TITLE} products={PRODUCTS} variant="carousel" />);
    expect(sizes()).toBe('(min-width: 48rem) 13.5rem, 9.5rem');

    rerender(<ProductShowcase title={TITLE} products={PRODUCTS} variant="centered" />);
    expect(sizes()).toBe('(min-width: 48rem) 15.5rem, calc(50vw - 2.875rem)');
  });

  it('priorityCount loads only the first photos at once', () => {
    render(<ProductShowcase title={TITLE} products={PRODUCTS} priorityCount={2} />);
    const loading = screen
      .getAllByRole('article')
      .map((card) => card.querySelector('img')?.getAttribute('loading'));

    expect(loading.slice(0, 2)).toEqual(['eager', 'eager']);
    expect(loading.slice(2).every((value) => value === 'lazy')).toBe(true);
  });

  it.each([
    [1, ['grid-cols-1', 'max-w-68']],
    [2, ['grid-cols-2', 'max-w-140']],
    [3, ['@2xl:grid-cols-3', '@2xl:max-w-216']],
    [4, ['@4xl:grid-cols-4', '@4xl:max-w-6xl']],
    [5, ['@4xl:grid-cols-5', '@4xl:max-w-364']],
    [7, ['@4xl:grid-cols-5', '@4xl:max-w-364']],
  ])('centered sizes the grid for %i products', (count, columns) => {
    const products = Array.from({ length: count }, (_, index) =>
      product(`p${String(index)}`, `Produto ${String(index)}`, 1000)
    );
    render(<ProductShowcase title={TITLE} products={products} variant="centered" />);

    const list = screen.getByRole('list', { name: TITLE });
    expect(list).toHaveClass(...columns);
    expect(list.className).not.toContain('undefined');
    expect(within(list).getAllByRole('listitem')).toHaveLength(count);
  });

  it('keeps the count-based columns out of the other variants', () => {
    render(<ProductShowcase title={TITLE} products={PRODUCTS} variant="grid" />);

    expect(screen.getByRole('list', { name: TITLE }).className).not.toMatch(/@2xl|@4xl|max-w-/);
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

  it.each(PRODUCT_SHOWCASE_VARIANTS)(
    '%s renders on the server without window or document, with the prices in BRL',
    (variant) => {
      vi.stubGlobal('window', undefined);
      vi.stubGlobal('document', undefined);
      try {
        const html = renderToString(
          <ProductShowcase title={TITLE} products={PRODUCTS} variant={variant} />
        );

        expect(html.match(/<article/g)).toHaveLength(4);
        expect(html).toContain('<s class="text-small text-muted-foreground">R$ 19,90</s>');
        expect(html).toContain('R$ 14,90</span>');
        expect(html.includes('tabindex="0"')).toBe(variant === 'carousel');
      } finally {
        vi.unstubAllGlobals();
      }
    }
  );

  it.each(PRODUCT_SHOWCASE_VARIANTS)(
    '%s hydrates the server HTML without errors',
    async (variant) => {
      const element = (
        <ProductShowcase
          title={TITLE}
          products={PRODUCTS}
          variant={variant}
          onAddToCart={vi.fn()}
        />
      );
      const container = document.createElement('div');
      container.innerHTML = renderToString(element);
      document.body.append(container);
      const onRecoverableError = vi.fn();
      const consoleError = vi.spyOn(console, 'error');

      const root = await act(() => hydrateRoot(container, element, { onRecoverableError }));

      expect(onRecoverableError).not.toHaveBeenCalled();
      expect(consoleError).not.toHaveBeenCalled();
      act(() => {
        root.unmount();
      });
      container.remove();
    }
  );

  it.each(PRODUCT_SHOWCASE_VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(
      <ProductShowcase title={TITLE} products={PRODUCTS} variant={variant} onAddToCart={vi.fn()} />
    );

    expect(await axe(container)).toHaveNoViolations();
  });

  it.each(PRODUCT_SHOWCASE_VARIANTS)(
    '%s passes soldOut and soldOutLabel through to the card',
    async (variant) => {
      const user = userEvent.setup();
      const onAddToCart = vi.fn();
      const products = PRODUCTS.map((p, i) => (i === 0 ? { ...p, soldOut: true } : p));
      const { container } = render(
        <ProductShowcase
          title={TITLE}
          products={products}
          variant={variant}
          onAddToCart={onAddToCart}
          soldOutLabel="Sem estoque"
        />
      );

      expect(screen.getAllByText('Sem estoque')).toHaveLength(1);
      expect(screen.getAllByRole('button', { name: 'Adicionar ao carrinho' })).toHaveLength(3);
      expect(screen.getAllByText('Oferta!')).toHaveLength(3);
      expect(
        screen.getByRole('link', { name: 'Matriz Ursinho com Balões, sem estoque' })
      ).toBeInTheDocument();
      const [first] = screen.getAllByRole('button', { name: 'Adicionar ao carrinho' });
      if (first) await user.click(first);
      expect(onAddToCart).toHaveBeenCalledWith(PRODUCTS[1]);
      expect(await axe(container)).toHaveNoViolations();
    }
  );

  it.each(PRODUCT_SHOWCASE_VARIANTS)(
    '%s passes hasVariants and chooseOptionLabel through to the card',
    async (variant) => {
      const user = userEvent.setup();
      const onAddToCart = vi.fn();
      const products = PRODUCTS.map((p, i) => (i === 0 ? { ...p, hasVariants: true } : p));
      const { container } = render(
        <ProductShowcase
          title={TITLE}
          products={products}
          variant={variant}
          onAddToCart={onAddToCart}
          chooseOptionLabel="Ver opções"
        />
      );

      const link = screen.getByRole('link', { name: `Ver opções de ${PRODUCTS[0]?.name}` });
      expect(link).toHaveAttribute('href', PRODUCTS[0]?.href);
      expect(screen.getAllByRole('button', { name: 'Adicionar ao carrinho' })).toHaveLength(3);
      await user.click(link);
      expect(onAddToCart).not.toHaveBeenCalled();
      expect(await axe(container)).toHaveNoViolations();
    }
  );
});
