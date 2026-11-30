import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { StorefrontHeader, type StorefrontHeaderProps } from './StorefrontHeader';
import { STOREFRONT_HEADER_VARIANTS } from './StorefrontHeader.variants';

const PROPS: StorefrontHeaderProps = {
  storeName: 'Ateliê Fio de Seda',
  homeHref: '/',
  searchHref: '/busca',
  accountHref: '/minha-conta',
  cartHref: '/carrinho',
  socialLinks: [
    { href: 'https://instagram.example/fiodeseda', label: 'Instagram' },
    { href: 'https://wa.example/5500000000000', label: 'WhatsApp' },
  ],
  menu: [
    { href: '/', label: 'Início', current: true },
    {
      label: 'Loja',
      links: [
        { href: '/categoria/infantil', label: 'Matrizes infantis' },
        { href: '/categoria/florais', label: 'Florais' },
      ],
    },
    { href: '/contato', label: 'Contato' },
  ],
};

// jsdom ignores the md: classes, so the bar nav and the mobile menu nav are both in the tree.
const barNav = () => screen.getAllByRole('navigation', { name: 'Principal' })[1] as HTMLElement;

describe('StorefrontHeader', () => {
  it('lists the variants the API validates against', () => {
    expect(STOREFRONT_HEADER_VARIANTS).toEqual(['classic', 'centered', 'minimal']);
  });

  it('classic shows the contact strip, the store link, a GET search and the menu', () => {
    render(<StorefrontHeader {...PROPS} />);
    const header = screen.getByRole('banner');

    expect(within(header).getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.example/fiodeseda'
    );
    expect(within(header).getAllByRole('link', { name: 'Entrar' })).toHaveLength(2);
    expect(within(header).getByRole('link', { name: 'Ateliê Fio de Seda' })).toHaveAttribute(
      'href',
      '/'
    );
    const search = within(header).getByRole('search');
    expect(search).toHaveAttribute('action', '/busca');
    expect(search).toHaveAttribute('method', 'get');
    expect(within(search).getByRole('searchbox', { name: 'Pesquisar produtos' })).toHaveAttribute(
      'name',
      'q'
    );
    expect(within(barNav()).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(within(barNav()).getByRole('link', { name: 'Contato' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('uses the logo image, named by the store, when there is one', () => {
    render(<StorefrontHeader {...PROPS} logoSrc="/logo.webp" />);

    expect(screen.getByRole('img', { name: 'Ateliê Fio de Seda' })).toHaveAttribute(
      'src',
      '/logo.webp'
    );
  });

  it('centered keeps the search and drops the contact strip', () => {
    render(<StorefrontHeader {...PROPS} variant="centered" />);

    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Instagram' })).not.toBeInTheDocument();
  });

  it('minimal turns the search into a link to the search page', () => {
    render(<StorefrontHeader {...PROPS} variant="minimal" />);

    expect(screen.queryByRole('search')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Pesquisar produtos' })).toHaveAttribute(
      'href',
      '/busca'
    );
  });

  it('names the cart with its item count', () => {
    const { rerender } = render(<StorefrontHeader {...PROPS} />);
    expect(screen.getByRole('link', { name: 'Carrinho' })).toHaveAttribute('href', '/carrinho');

    rerender(<StorefrontHeader {...PROPS} cartCount={1} />);
    expect(screen.getByRole('link', { name: 'Carrinho, 1 item' })).toBeInTheDocument();

    rerender(<StorefrontHeader {...PROPS} cartCount={3} />);
    expect(screen.getByRole('link', { name: 'Carrinho, 3 itens' })).toBeInTheDocument();
  });

  // jsdom does not open a summary with Enter; the Storybook e2e checks the keyboard in browsers.
  it('closes an open group on Esc and returns the focus to it', async () => {
    const user = userEvent.setup();
    render(<StorefrontHeader {...PROPS} />);
    const group = within(barNav()).getByText('Loja');

    await user.click(group);
    expect(group.closest('details')).toHaveAttribute('open');

    within(barNav()).getByRole('link', { name: 'Florais' }).focus();
    await user.keyboard('{Escape}');
    expect(group.closest('details')).not.toHaveAttribute('open');
    expect(group).toHaveFocus();
  });

  it('closes the open menus when a link is followed, as a router navigation keeps them mounted', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: Event) => {
      event.preventDefault();
    });
    render(
      <StorefrontHeader
        {...PROPS}
        renderLink={({ children, href, className, onClick: close }) => (
          <a
            href={href}
            className={className}
            onClick={(event) => {
              onClick(event.nativeEvent);
              close?.(event);
            }}
          >
            {children}
          </a>
        )}
      />
    );
    const [mobileNav] = screen.getAllByRole('navigation', { name: 'Principal' });
    const menu = (mobileNav as HTMLElement).closest('details') as HTMLDetailsElement;

    await user.click(screen.getByText('Menu'));
    expect(menu).toHaveAttribute('open');
    await user.click(within(mobileNav as HTMLElement).getByRole('link', { name: 'Florais' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(menu).not.toHaveAttribute('open');
  });

  it('passes the search submit to the app', async () => {
    const user = userEvent.setup();
    const onSearchSubmit = vi.fn((event: { preventDefault: () => void }) => {
      event.preventDefault();
    });
    render(<StorefrontHeader {...PROPS} onSearchSubmit={onSearchSubmit} />);

    await user.type(screen.getByRole('searchbox'), 'ponto cruz{Enter}');

    expect(onSearchSubmit).toHaveBeenCalledTimes(1);
  });

  it.each(STOREFRONT_HEADER_VARIANTS)(
    '%s renders on the server with every link and menu in the HTML',
    (variant) => {
      const html = renderToString(<StorefrontHeader {...PROPS} variant={variant} />);

      expect(html).toContain('<header');
      expect(html).toContain('<details');
      expect(html).toContain('href="/categoria/florais"');
    }
  );

  it.each(STOREFRONT_HEADER_VARIANTS)(
    '%s renders on the server without window or document',
    (variant) => {
      vi.stubGlobal('window', undefined);
      vi.stubGlobal('document', undefined);
      try {
        const html = renderToString(<StorefrontHeader {...PROPS} variant={variant} />);

        expect(html).toContain('href="/carrinho"');
        expect(html.includes('role="search"')).toBe(variant !== 'minimal');
        expect(html.includes('href="https://instagram.example/fiodeseda"')).toBe(
          variant === 'classic'
        );
      } finally {
        vi.unstubAllGlobals();
      }
    }
  );

  it.each(STOREFRONT_HEADER_VARIANTS)(
    '%s hydrates the server HTML without errors',
    async (variant) => {
      const element = <StorefrontHeader {...PROPS} variant={variant} logoSrc="/logo.webp" />;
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

  it.each(STOREFRONT_HEADER_VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(<StorefrontHeader {...PROPS} variant={variant} cartCount={2} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
