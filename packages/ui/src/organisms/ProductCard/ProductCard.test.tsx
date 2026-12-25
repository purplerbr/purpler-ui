import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { ProductCard, type ProductCardProduct } from './ProductCard';
import type { StorefrontRenderLink } from '../StorefrontHeader/StorefrontHeader';
import baseline from './ProductCard.baseline.json';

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
  it('shows the description only when given', () => {
    const { rerender, container } = render(<ProductCard product={PRODUCT} />);
    expect(container.querySelectorAll('p')).toHaveLength(1);

    rerender(<ProductCard product={{ ...PRODUCT, description: 'Pão brioche e cheddar.' }} />);
    expect(screen.getByText('Pão brioche e cheddar.')).toBeInTheDocument();
  });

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

  it('priceFrom shows “A partir de” without the offer, keeping the cart button', () => {
    render(<ProductCard product={{ ...PRODUCT, priceFrom: true }} onAddToCart={vi.fn()} />);

    expect(screen.getByRole('article').querySelector('p')?.textContent).toBe(
      `A partir deR$${NBSP}14,90`
    );
    expect(screen.queryByText('Oferta!')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Adicionar ao carrinho' })).toBeInTheDocument();
  });

  it('priceFrom writes a zero lowest price as money, never “A partir de Grátis”', () => {
    render(<ProductCard product={{ ...FULL_PRICE, priceCents: 0, priceFrom: true }} />);

    expect(screen.getByRole('article').querySelector('p')?.textContent).toBe(
      `A partir deR$${NBSP}0,00`
    );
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

describe('ProductCard sold out', () => {
  const SOLD_OUT: ProductCardProduct = { ...PRODUCT, soldOut: true };
  const LAYOUTS = ['vertical', 'horizontal', 'centered'] as const;
  const BASELINE: Record<(typeof LAYOUTS)[number], string> = baseline;

  it.each(LAYOUTS)('%s without soldOut renders the exact markup it had before', (layout) => {
    const markup = (product: ProductCardProduct) =>
      renderToString(<ProductCard product={product} layout={layout} onAddToCart={vi.fn()} />);
    const base: ProductCardProduct = {
      name: 'Matriz Ursinho',
      priceCents: 1490,
      compareAtPriceCents: 1990,
      imageSrc: '/p/640.webp',
      href: '/produto/x',
    };

    expect(markup(base)).toBe(BASELINE[layout]);
    expect(markup({ ...base, soldOut: false })).toBe(BASELINE[layout]);
    expect(markup({ ...base, soldOut: undefined })).toBe(BASELINE[layout]);
    expect(markup({ ...base, hasVariants: false })).toBe(BASELINE[layout]);
    expect(markup({ ...base, hasVariants: undefined })).toBe(BASELINE[layout]);
  });

  it.each(LAYOUTS)('%s shows the tag over the photo after the name and price', (layout) => {
    render(<ProductCard product={SOLD_OUT} layout={layout} />);
    const card = screen.getByRole('article');
    const tag = within(card).getByText('Esgotado');

    expect(tag).toHaveAttribute('aria-hidden', 'true');
    expect(tag).toHaveAttribute('data-slot', 'badge');
    expect(tag).toHaveClass('absolute', 'top-5', 'left-5', 'bg-secondary');
    expect(card.querySelector('img')).toHaveClass('opacity-50');
    const price = card.querySelector('p');
    expect(price?.compareDocumentPosition(tag)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it.each(LAYOUTS)('%s drops the offer seal even with an old price', (layout) => {
    render(<ProductCard product={SOLD_OUT} layout={layout} />);
    const card = screen.getByRole('article');

    expect(screen.queryByText('Oferta!')).not.toBeInTheDocument();
    expect(card.querySelector('s')).not.toBeInTheDocument();
    expect(card.querySelector('p')?.textContent).toBe(`R$${NBSP}14,90`);
  });

  it.each(LAYOUTS)(
    '%s does not render the cart button and never adds to the cart',
    async (layout) => {
      const user = userEvent.setup();
      const onAddToCart = vi.fn();
      render(<ProductCard product={SOLD_OUT} layout={layout} onAddToCart={onAddToCart} />);

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      await user.tab();
      await user.keyboard('{Enter}');
      await user.click(screen.getByText('Esgotado'));
      expect(onAddToCart).not.toHaveBeenCalled();
    }
  );

  it('names the card “name, esgotado” and keeps the link to the product', () => {
    render(<ProductCard product={SOLD_OUT} />);

    expect(screen.getByRole('article', { name: `${PRODUCT.name}, esgotado` })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `${PRODUCT.name}, esgotado` })).toHaveAttribute(
      'href',
      PRODUCT.href
    );
    expect(screen.getByRole('heading', { level: 3 })).toHaveAccessibleName(
      `${PRODUCT.name}, esgotado`
    );
  });

  it('takes the label from soldOutLabel for the tag and for the accessible name', () => {
    render(<ProductCard product={SOLD_OUT} soldOutLabel="Sem estoque" />);

    expect(screen.getByText('Sem estoque')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: `${PRODUCT.name}, sem estoque` })).toBeInTheDocument();
  });

  it('keeps the tag out of the link click target', () => {
    render(<ProductCard product={SOLD_OUT} />);

    expect(screen.getByText('Esgotado')).toHaveClass('pointer-events-none');
  });

  it('shows the tag and no cart button for a free or subscription sold-out product', () => {
    const { rerender } = render(<ProductCard product={{ ...SOLD_OUT, priceCents: 0 }} />);
    expect(screen.getByText('Esgotado')).toBeInTheDocument();
    expect(screen.getByRole('article').querySelector('p')?.textContent).toBe('Grátis');

    rerender(<ProductCard product={{ ...SOLD_OUT, pricePeriod: 'mês' }} onAddToCart={vi.fn()} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('tags a sold-out subscription and reads it as esgotado, without a cart button', () => {
    render(<ProductCard product={{ ...SOLD_OUT, pricePeriod: 'mês' }} onAddToCart={vi.fn()} />);

    expect(screen.getByText('Esgotado')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: `${PRODUCT.name}, esgotado` })).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('keeps the spoken “, esgotado” inside the link and out of sight', () => {
    render(<ProductCard product={SOLD_OUT} />);
    const link = screen.getByRole('link');
    const spoken = within(link).getByText(', esgotado');

    expect(spoken).toHaveClass('sr-only');
    expect(link).toContainElement(spoken);
  });

  it.each(LAYOUTS)('%s sold out has no accessibility violations', async (layout) => {
    const { container } = render(
      <ProductCard product={SOLD_OUT} layout={layout} onAddToCart={vi.fn()} />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ProductCard with options', () => {
  const VARIANT: ProductCardProduct = { ...PRODUCT, hasVariants: true };
  const LAYOUTS = ['vertical', 'horizontal', 'centered'] as const;
  const choose = () => screen.getByRole('link', { name: `Escolher opção de ${PRODUCT.name}` });

  it.each(LAYOUTS)(
    '%s links “Escolher opção” to the product in place of the cart button',
    (layout) => {
      render(<ProductCard product={VARIANT} layout={layout} onAddToCart={vi.fn()} />);

      expect(choose()).toHaveAttribute('href', PRODUCT.href);
      expect(choose()).toHaveTextContent('Escolher opção');
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    }
  );

  it('never calls onAddToCart, by click or keyboard', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    render(<ProductCard product={VARIANT} onAddToCart={onAddToCart} />);

    await user.click(choose());
    choose().focus();
    await user.keyboard('{Enter}');
    expect(onAddToCart).not.toHaveBeenCalled();
  });

  it('takes two Tab stops: the name link, then the option link', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={VARIANT} onAddToCart={vi.fn()} />);

    await user.tab();
    expect(screen.getByRole('link', { name: PRODUCT.name })).toHaveFocus();
    await user.tab();
    expect(choose()).toHaveFocus();
  });

  it('sits above the stretched name link with the size of the cart button', () => {
    const { rerender } = render(<ProductCard product={PRODUCT} onAddToCart={vi.fn()} />);
    const add = screen.getByRole('button');
    const addClasses = ['relative', 'mt-auto', 'w-full', 'min-h-10', 'px-3', 'wrap-normal'];
    expect(add).toHaveClass(...addClasses);

    rerender(<ProductCard product={VARIANT} onAddToCart={vi.fn()} />);
    expect(choose()).toHaveClass(...addClasses, 'border', 'bg-background');

    rerender(<ProductCard product={VARIANT} layout="horizontal" onAddToCart={vi.fn()} />);
    expect(choose()).toHaveClass('relative', 'min-h-11', 'md:min-h-8');
    expect(choose()).not.toHaveClass('mt-auto', 'w-full', 'min-h-8');
  });

  it('horizontal button and link share the 44px mobile target', () => {
    const { rerender } = render(
      <ProductCard product={PRODUCT} layout="horizontal" onAddToCart={vi.fn()} />
    );
    expect(screen.getByRole('button')).toHaveClass('min-h-11', 'md:min-h-8');
    expect(screen.getByRole('button')).not.toHaveClass('min-h-8');

    rerender(<ProductCard product={VARIANT} layout="horizontal" onAddToCart={vi.fn()} />);
    expect(choose()).toHaveClass('min-h-11', 'md:min-h-8');
  });

  it('centered link is a dashed secondary label, auto width and centered', () => {
    render(<ProductCard product={VARIANT} layout="centered" onAddToCart={vi.fn()} />);

    expect(choose()).toHaveClass('w-auto', 'self-center', 'px-5', 'border', 'border-dashed');
    expect(choose()).toHaveClass('bg-background');
    expect(choose()).not.toHaveClass('w-full', 'mt-auto', 'bg-accent');
  });

  it('solidAction turns the centered button and link into solid primary buttons', () => {
    const { rerender } = render(
      <ProductCard product={PRODUCT} layout="centered" onAddToCart={vi.fn()} solidAction />
    );
    expect(screen.getByRole('button')).toHaveClass('bg-primary', 'w-auto', 'self-center');
    expect(screen.getByRole('button')).not.toHaveClass('border-dashed', 'bg-accent');

    rerender(<ProductCard product={VARIANT} layout="centered" onAddToCart={vi.fn()} solidAction />);
    expect(choose()).toHaveClass('bg-primary', 'w-auto');
    expect(choose()).not.toHaveClass('border-dashed');
  });

  it('keeps the link even when addToCartDisabled, since it only navigates', () => {
    render(<ProductCard product={VARIANT} onAddToCart={vi.fn()} addToCartDisabled />);

    expect(choose()).toHaveAttribute('href', PRODUCT.href);
    expect(choose()).not.toHaveAttribute('aria-disabled');
  });

  it('uses renderLink for the option link', () => {
    const renderLink = vi.fn<StorefrontRenderLink>(({ children, ...rest }) => (
      <a data-router="1" {...rest}>
        {children}
      </a>
    ));
    render(<ProductCard product={VARIANT} onAddToCart={vi.fn()} renderLink={renderLink} />);

    expect(choose()).toHaveAttribute('data-router', '1');
    expect(renderLink).toHaveBeenCalledTimes(2);
  });

  it('takes the text from chooseOptionLabel', () => {
    render(<ProductCard product={VARIANT} onAddToCart={vi.fn()} chooseOptionLabel="Ver opções" />);

    expect(screen.getByRole('link', { name: `Ver opções de ${PRODUCT.name}` })).toHaveTextContent(
      'Ver opções'
    );
    expect(screen.queryByText('Escolher opção')).not.toBeInTheDocument();
  });

  it('shows nothing for a sold-out product with options', () => {
    render(<ProductCard product={{ ...VARIANT, soldOut: true }} onAddToCart={vi.fn()} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByText('Escolher opção')).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('shows nothing extra for a subscription with options', () => {
    render(<ProductCard product={{ ...VARIANT, pricePeriod: 'mês' }} onAddToCart={vi.fn()} />);

    expect(screen.queryByText('Escolher opção')).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('adds no action in a context without a cart', () => {
    render(<ProductCard product={VARIANT} />);

    expect(screen.queryByText('Escolher opção')).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('keeps the cart button when hasVariants is false', () => {
    render(<ProductCard product={{ ...PRODUCT, hasVariants: false }} onAddToCart={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Adicionar ao carrinho' })).toBeInTheDocument();
    expect(screen.queryByText('Escolher opção')).not.toBeInTheDocument();
  });

  it.each(LAYOUTS)('%s with options has no accessibility violations', async (layout) => {
    const { container } = render(
      <ProductCard product={VARIANT} layout={layout} onAddToCart={vi.fn()} />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
