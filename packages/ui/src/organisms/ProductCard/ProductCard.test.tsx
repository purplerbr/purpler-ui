import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { ProductCard, type ProductCardProduct } from './ProductCard';

const NBSP = '\u00a0';
const FULL_PRICE: ProductCardProduct = {
  name: 'Matriz Ursinho com Balões',
  priceCents: 1490,
  imageSrc: '/products/ursinho/640.webp',
  imageSrcSet: '/products/ursinho/320.webp 320w, /products/ursinho/640.webp 640w',
  href: '/produto/matriz-ursinho-com-baloes',
};

const PRODUCT: ProductCardProduct = { ...FULL_PRICE, compareAtPriceCents: 1990 };

const GRID = '(min-width: 48rem) min(25vw, 15rem), calc(50vw - 2.875rem)';

describe('ProductCard', () => {
  it('links the name to the product and reads the offer as “De … por …”', () => {
    render(<ProductCard product={PRODUCT} />);
    const card = screen.getByRole('article', { name: PRODUCT.name });

    expect(within(card).getByRole('heading', { level: 3, name: PRODUCT.name })).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: PRODUCT.name })).toHaveAttribute(
      'href',
      PRODUCT.href
    );
    expect(within(card).getByText('Oferta!')).toBeInTheDocument();
    expect(card.querySelector('p')?.textContent).toBe(`DeR$${NBSP}19,90porR$${NBSP}14,90`);
    expect(within(card).getByText('R$ 19,90').tagName).toBe('S');
  });

  it('shows only the price, without the offer, when there is no higher compare-at price', () => {
    const { rerender } = render(<ProductCard product={FULL_PRICE} />);
    const price = () => screen.getByRole('article').querySelector('p')?.textContent;

    expect(price()).toBe(`R$${NBSP}14,90`);
    expect(screen.queryByText('Oferta!')).not.toBeInTheDocument();

    rerender(<ProductCard product={{ ...PRODUCT, compareAtPriceCents: 1490 }} />);
    expect(price()).toBe(`R$${NBSP}14,90`);
  });

  it('shows “Grátis” and hides the offer when the price is zero', () => {
    render(<ProductCard product={{ ...PRODUCT, priceCents: 0 }} />);
    const card = screen.getByRole('article');

    expect(card.querySelector('p')?.textContent).toBe('Grátis');
    expect(card.querySelector('s')).not.toBeInTheDocument();
    expect(screen.queryByText('Oferta!')).not.toBeInTheDocument();
  });

  it('shows a subscription as “A partir de” with the period, no offer and no cart button', async () => {
    const { container } = render(
      <ProductCard product={{ ...PRODUCT, pricePeriod: '3 meses' }} onAddToCart={vi.fn()} />
    );
    const card = screen.getByRole('article', { name: PRODUCT.name });

    expect(card.querySelector('p')?.textContent).toBe(`A partir deR$${NBSP}14,90/3 meses`);
    expect(screen.queryByText('Oferta!')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('gives the photo the pipeline widths and leaves its name to the link', () => {
    render(<ProductCard product={PRODUCT} />);
    const img = screen.getByRole('article').querySelector('img');

    expect(img).toHaveAttribute('src', PRODUCT.imageSrc);
    expect(img).toHaveAttribute('srcset', PRODUCT.imageSrcSet);
    expect(img).toHaveAttribute('sizes', GRID);
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('fetchpriority', 'low');
    expect(img).toHaveAttribute('decoding', 'async');
  });

  it('imagePriority loads the photo at once with the default fetch priority', () => {
    render(<ProductCard product={PRODUCT} imagePriority />);
    const img = screen.getByRole('article').querySelector('img');

    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).not.toHaveAttribute('fetchpriority');
    expect(img).toHaveAttribute('decoding', 'async');
  });

  it('adds to the cart with the keyboard, describing the button by the product', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    render(<ProductCard product={PRODUCT} onAddToCart={onAddToCart} />);
    const button = screen.getByRole('button', { name: 'Adicionar ao carrinho' });

    expect(button).toHaveAccessibleDescription(PRODUCT.name);
    await user.tab();
    expect(screen.getByRole('link', { name: PRODUCT.name })).toHaveFocus();
    await user.tab();
    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onAddToCart).toHaveBeenCalledWith(PRODUCT);
  });

  it('leaves out the button without a handler and takes the labels and level from props', () => {
    render(
      <ProductCard
        product={PRODUCT}
        layout="horizontal"
        headingLevel={4}
        saleLabel="Promoção"
        wasLabel="Antes"
        nowLabel="agora"
      />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4 })).toBeInTheDocument();
    expect(screen.getByText('Promoção')).toBeInTheDocument();
    expect(screen.getByRole('article').querySelector('p')?.textContent).toContain('Antes');
    expect(screen.getByRole('article').querySelector('img')).toHaveAttribute(
      'sizes',
      '(min-width: 48rem) 7rem, 6rem'
    );
  });

  it('hands the product id back to the cart handler', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    const withId = { ...PRODUCT, id: 'prod_123' };
    render(<ProductCard product={withId} onAddToCart={onAddToCart} />);

    await user.click(screen.getByRole('button', { name: 'Adicionar ao carrinho' }));
    expect(onAddToCart).toHaveBeenCalledWith(withId);
  });

  it('shows the button turned off when addToCartDisabled, as before hydration', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    render(<ProductCard product={PRODUCT} onAddToCart={onAddToCart} addToCartDisabled />);
    const button = screen.getByRole('button', { name: 'Adicionar ao carrinho' });

    expect(button).toBeDisabled();
    await user.click(button);
    expect(onAddToCart).not.toHaveBeenCalled();
  });

  it('renders on the server with the formatted prices and no style attribute', () => {
    const html = renderToString(<ProductCard product={PRODUCT} onAddToCart={vi.fn()} />);

    expect(html).toContain(`R$${NBSP}14,90`);
    expect(html).toContain('Adicionar ao carrinho');
    // The store CSP (`style-src 'self'`) blocks inline style attributes.
    expect(html).not.toContain('style=');
  });

  it('centered keeps the offer reading and the pipeline sizes of the vertical card', () => {
    render(<ProductCard product={PRODUCT} layout="centered" onAddToCart={vi.fn()} />);
    const card = screen.getByRole('article', { name: PRODUCT.name });

    expect(within(card).getByText('Oferta!')).toBeInTheDocument();
    expect(card.querySelector('p')?.textContent).toBe(`DeR$${NBSP}19,90porR$${NBSP}14,90`);
    expect(card.querySelector('img')).toHaveAttribute('sizes', GRID);
    expect(
      within(card).getByRole('button', { name: 'Adicionar ao carrinho' })
    ).toHaveAccessibleDescription(PRODUCT.name);
  });

  it.each(['vertical', 'horizontal', 'centered'] as const)(
    '%s has no accessibility violations',
    async (layout) => {
      const { container } = render(
        <ProductCard product={PRODUCT} layout={layout} onAddToCart={vi.fn()} />
      );

      expect(await axe(container)).toHaveNoViolations();
    }
  );
});
