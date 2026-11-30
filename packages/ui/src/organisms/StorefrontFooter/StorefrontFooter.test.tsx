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

describe('StorefrontFooter', () => {
  it('lists the variants the API validates against', () => {
    expect(STOREFRONT_FOOTER_VARIANTS).toEqual(['columns', 'centered', 'minimal']);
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
        expect(html.includes('<h2')).toBe(variant === 'columns');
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
