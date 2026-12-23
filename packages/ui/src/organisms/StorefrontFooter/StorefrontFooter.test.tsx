import { act, render, screen, within } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { StorefrontFooter, type StorefrontFooterProps } from './StorefrontFooter';
import { STOREFRONT_FOOTER_VARIANTS } from './StorefrontFooter.variants';

const PROPS: StorefrontFooterProps = {
  storeName: 'Ateliê Fio de Seda',
  homeHref: '/',
  columns: [
    {
      title: 'Páginas',
      links: [
        { href: '/', label: 'Início', current: true },
        { href: '/loja', label: 'Loja' },
      ],
    },
    {
      title: 'Ajuda',
      links: [
        { href: '/trocas', label: 'Trocas e devoluções' },
        { href: '/contato', label: 'Contato' },
      ],
    },
  ],
  socialLinks: [{ href: 'https://instagram.example/fiodeseda', label: 'Instagram' }],
  note: '© 2026 Ateliê Fio de Seda',
};

describe('StorefrontFooter logo image', () => {
  it.each([
    ['columns', '(min-width: 48rem) 6rem, 6rem'],
    ['wave', '(min-width: 48rem) 18rem, 14rem'],
  ] as const)('%s sizes the logo and loads it lazily with low priority', (variant, sizes) => {
    render(
      <StorefrontFooter
        {...PROPS}
        variant={variant}
        logoSrc="/logo/640.webp"
        logoSrcSet="/logo/320.webp 320w, /logo/640.webp 640w"
        logoWidth={640}
        logoHeight={320}
      />
    );
    const logo = screen.getByRole('img', { name: 'Ateliê Fio de Seda' });

    expect(logo).toHaveAttribute('srcset', '/logo/320.webp 320w, /logo/640.webp 640w');
    expect(logo).toHaveAttribute('sizes', sizes);
    expect(logo).toHaveAttribute('width', '640');
    expect(logo).toHaveAttribute('height', '320');
    expect(logo).toHaveAttribute('loading', 'lazy');
    expect(logo).toHaveAttribute('fetchpriority', 'low');
    expect(logo).toHaveAttribute('decoding', 'async');
  });

  it('keeps a bare logo free of srcset and sizes', () => {
    render(<StorefrontFooter {...PROPS} logoSrc="/logo.webp" />);
    const logo = screen.getByRole('img', { name: 'Ateliê Fio de Seda' });

    expect(logo).not.toHaveAttribute('srcset');
    expect(logo).not.toHaveAttribute('sizes');
    expect(logo).not.toHaveAttribute('width');
  });
});

describe('StorefrontFooter', () => {
  it('lists the variants the API validates against', () => {
    expect(STOREFRONT_FOOTER_VARIANTS).toEqual(['columns', 'centered', 'minimal', 'wave']);
  });

  it('wave shows the big logo, the columns with arrows and the round profile buttons', () => {
    render(
      <StorefrontFooter
        {...PROPS}
        variant="wave"
        logoSrc="/logo.webp"
        socialLinks={[]}
        instagramHref="https://www.instagram.com/fiodeseda"
        whatsappHref="https://wa.me/5511999999999"
      />
    );
    const nav = screen.getByRole('navigation', { name: 'Rodapé' });

    expect(screen.getByRole('img', { name: 'Ateliê Fio de Seda' })).toHaveAttribute(
      'src',
      '/logo.webp'
    );
    expect(
      within(nav)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent)
    ).toEqual(['Páginas', 'Ajuda']);
    expect(within(nav).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Redes' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/fiodeseda'
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/5511999999999'
    );
    expect(screen.getByText('© 2026 Ateliê Fio de Seda')).toBeVisible();
  });

  it('wave leaves out the Redes column and the note when there are none', () => {
    render(
      <StorefrontFooter
        storeName={PROPS.storeName}
        homeHref="/"
        columns={PROPS.columns}
        variant="wave"
      />
    );

    expect(screen.queryByRole('heading', { name: 'Redes' })).not.toBeInTheDocument();
    expect(screen.queryByText(/©/)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ateliê Fio de Seda' })).toHaveAttribute('href', '/');
  });

  it('wave shows one profile button and keeps the plain social links under it', () => {
    render(
      <StorefrontFooter {...PROPS} variant="wave" whatsappHref="https://wa.me/551130000000" />
    );

    expect(screen.queryByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.example/fiodeseda'
    );
    expect(screen.getAllByRole('link', { name: /Instagram|WhatsApp/ })).toHaveLength(2);
  });

  it('wave keeps every block on the left edge on the phone, so the arrows line up', () => {
    render(<StorefrontFooter {...PROPS} variant="wave" instagramHref="https://instagram.com/x" />);
    const grid = screen.getByRole('navigation', { name: 'Rodapé' }).parentElement;
    const social = screen.getByRole('heading', { name: 'Redes' }).parentElement;

    expect(grid).not.toHaveClass('text-center');
    expect(grid).not.toHaveClass('justify-items-center');
    expect(social).toHaveClass('justify-items-start');
    for (const list of screen.getAllByRole('list')) expect(list).not.toHaveClass('inline-grid');
  });

  it.each(STOREFRONT_FOOTER_VARIANTS)('%s ends with the “Feito com Purpler” credit', (variant) => {
    render(<StorefrontFooter {...PROPS} variant={variant} />);
    const credit = screen.getByRole('link', { name: 'Feito com Purpler' });

    expect(credit).toHaveAttribute('href', 'https://purpler.com.br');
    expect(credit).toHaveTextContent(/^Feito com/);
    expect(within(credit).getByRole('img', { name: 'Purpler' })).toBeInTheDocument();
    expect(screen.getAllByRole('link').at(-1)).toBe(credit);
  });

  it.each(STOREFRONT_FOOTER_VARIANTS)(
    '%s puts the credit on the fixed white band, last in the footer',
    (variant) => {
      render(<StorefrontFooter {...PROPS} variant={variant} />);
      const band = screen.getByRole('link', { name: 'Feito com Purpler' }).parentElement;

      expect(band).toHaveClass('bg-credit-surface', 'text-credit-foreground');
      expect(band?.parentElement).toBe(screen.getByRole('contentinfo'));
      expect(band?.nextElementSibling).toBeNull();
      expect(within(band as HTMLElement).getByRole('img', { name: 'Purpler' })).toHaveClass(
        '[&>path:first-child]:fill-credit-mark'
      );
    }
  );

  it('keeps the credit band when the store passes its own classes', () => {
    render(<StorefrontFooter {...PROPS} variant="wave" className="bg-accent text-primary" />);
    const band = screen.getByRole('link', { name: 'Feito com Purpler' }).parentElement;

    expect(band).toHaveClass('bg-credit-surface', 'text-credit-foreground');
    expect(band).not.toHaveClass('bg-secondary', 'bg-accent', 'text-primary');
  });

  it('columns titles each group and keeps the links in a named nav', () => {
    render(<StorefrontFooter {...PROPS} />);
    const nav = within(screen.getByRole('contentinfo')).getByRole('navigation', {
      name: 'Rodapé',
    });

    expect(
      within(nav)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent)
    ).toEqual(['Páginas', 'Ajuda', 'Redes']);
    expect(within(nav).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(within(nav).getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.example/fiodeseda'
    );
    expect(screen.getByRole('link', { name: 'Ateliê Fio de Seda' })).toHaveAttribute('href', '/');
    expect(screen.getByText('© 2026 Ateliê Fio de Seda')).toBeVisible();
  });

  it('centered shows the logo and the links in one row, without titles', () => {
    render(<StorefrontFooter {...PROPS} variant="centered" logoSrc="/logo.webp" />);

    expect(screen.getByRole('img', { name: 'Ateliê Fio de Seda' })).toHaveAttribute(
      'src',
      '/logo.webp'
    );
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(
      within(screen.getByRole('navigation', { name: 'Rodapé' }))
        .getAllByRole('link')
        .map((link) => link.textContent)
    ).toEqual(['Início', 'Loja', 'Trocas e devoluções', 'Contato']);
  });

  it('minimal leaves out the store link and keeps the links and the note', () => {
    render(<StorefrontFooter {...PROPS} variant="minimal" />);

    expect(screen.queryByRole('link', { name: 'Ateliê Fio de Seda' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '/contato');
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(screen.getByText('© 2026 Ateliê Fio de Seda')).toBeVisible();
  });

  it('leaves out the social links and the note when there are none', () => {
    render(<StorefrontFooter storeName={PROPS.storeName} homeHref="/" columns={PROPS.columns} />);

    expect(screen.queryByRole('heading', { name: 'Redes' })).not.toBeInTheDocument();
    expect(screen.queryByText(/©/)).not.toBeInTheDocument();
  });

  it('renders store links through renderLink and external ones as plain anchors', () => {
    render(
      <StorefrontFooter
        {...PROPS}
        renderLink={({ children, ...props }) => (
          <a {...props} data-router="">
            {children}
          </a>
        )}
      />
    );

    expect(screen.getByRole('link', { name: 'Loja' })).toHaveAttribute('data-router');
    expect(screen.getByRole('link', { name: 'Instagram' })).not.toHaveAttribute('data-router');
  });

  it.each(STOREFRONT_FOOTER_VARIANTS)('%s renders on the server with its links', (variant) => {
    const html = renderToString(<StorefrontFooter {...PROPS} variant={variant} />);

    expect(html).toContain('<footer');
    expect(html).toContain('href="/trocas"');
  });

  it.each(STOREFRONT_FOOTER_VARIANTS)(
    '%s renders on the server without window or document',
    (variant) => {
      vi.stubGlobal('window', undefined);
      vi.stubGlobal('document', undefined);
      try {
        const html = renderToString(<StorefrontFooter {...PROPS} variant={variant} />);

        expect(html).toContain('href="https://instagram.example/fiodeseda"');
        expect(html).toContain('© 2026 Ateliê Fio de Seda');
        expect(html).toContain('href="https://purpler.com.br"');
        expect(html.includes('<h2')).toBe(variant === 'columns' || variant === 'wave');
      } finally {
        vi.unstubAllGlobals();
      }
    }
  );

  it.each(STOREFRONT_FOOTER_VARIANTS)(
    '%s hydrates the server HTML without errors',
    async (variant) => {
      const element = <StorefrontFooter {...PROPS} variant={variant} logoSrc="/logo.webp" />;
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

  it.each(STOREFRONT_FOOTER_VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(<StorefrontFooter {...PROPS} variant={variant} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});

it('puts the logo on a pill only on the primary-soft wave footer', () => {
  const props = {
    variant: 'wave',
    storeName: 'Loja',
    logoSrc: '/logo.png',
    homeHref: '/',
  } as const;
  const { rerender } = render(<StorefrontFooter {...props} columns={[]} />);
  const home = () => screen.getByRole('link', { name: 'Loja' });
  expect(home()).not.toHaveClass('rounded-full');
  rerender(<StorefrontFooter {...props} columns={[]} surface="primary-soft" />);
  expect(home()).toHaveClass('rounded-full', 'bg-primary-soft-foreground');
  rerender(<StorefrontFooter {...props} columns={[]} surface="primary-soft" logoOnSurface />);
  expect(home()).not.toHaveClass('rounded-full', 'bg-primary-soft-foreground');
});

it('shows every profile of the header on the wave footer', () => {
  const hrefs = {
    facebookHref: 'https://facebook.com/loja',
    instagramHref: 'https://instagram.com/loja',
    youtubeHref: 'https://youtube.com/@loja',
    pinterestHref: 'https://pinterest.com/loja',
    tiktokHref: 'https://tiktok.com/@loja',
    whatsappHref: 'https://wa.me/5511999999999',
  };
  render(<StorefrontFooter variant="wave" storeName="Loja" homeHref="/" columns={[]} {...hrefs} />);
  for (const name of ['Facebook', 'Instagram', 'YouTube', 'Pinterest', 'TikTok', 'WhatsApp'])
    expect(screen.getByRole('link', { name })).toBeInTheDocument();
});
