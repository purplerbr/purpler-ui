import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { marketingNavLinkVariants } from '../MarketingHeader/MarketingHeader.variants';
import {
  StorefrontHeader,
  type StorefrontHeaderProps,
  type StorefrontShortcut,
} from './StorefrontHeader';
import {
  STOREFRONT_HEADER_SURFACES,
  STOREFRONT_HEADER_VARIANTS,
} from './StorefrontHeader.variants';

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

const SHORTCUTS: readonly StorefrontShortcut[] = [
  { href: '/produtos', label: 'Todos os produtos', imageSrc: '/atalhos/produtos.webp' },
  { href: '/minha-conta/downloads', label: 'Fazer download', imageSrc: '/atalhos/download.webp' },
  { href: '/carrinho', label: 'Abrir carrinho', imageSrc: '/atalhos/carrinho.webp' },
  { href: '/contato', label: 'Fale comigo', imageSrc: '/atalhos/contato.webp' },
];

const ILLUSTRATED: StorefrontHeaderProps = {
  ...PROPS,
  variant: 'illustrated',
  instagramHref: 'https://instagram.example/fiodeseda',
  whatsappHref: 'https://wa.example/5500000000000',
  patternImageSrc: '/padrao/640.webp',
  shortcuts: SHORTCUTS,
};

const STITCHED: StorefrontHeaderProps = {
  ...PROPS,
  variant: 'stitched',
  logoSrc: '/logo.webp',
  mascotImageSrc: '/mascote.webp',
  contactEmail: 'contato@fiodeseda.example',
  registerHref: '/cadastro',
  facebookHref: '/Facebook',
  instagramHref: '/Instagram',
  youtubeHref: '/YouTube',
  pinterestHref: '/Pinterest',
  tiktokHref: '/TikTok',
  whatsappHref: '/WhatsApp',
};

// jsdom ignores the md: classes, so the bar nav and the mobile menu nav are both in the tree.
const barNav = () => screen.getAllByRole('navigation', { name: 'Principal' })[1] as HTMLElement;

describe('StorefrontHeader', () => {
  it.each(STOREFRONT_HEADER_VARIANTS)('has no search without searchHref (%s)', (variant) => {
    render(<StorefrontHeader {...PROPS} searchHref={undefined} variant={variant} />);

    expect(screen.queryByRole('search')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Pesquisar produtos' })).not.toBeInTheDocument();
  });

  it('lists the variants the API validates against', () => {
    expect(STOREFRONT_HEADER_VARIANTS).toEqual([
      'classic',
      'centered',
      'minimal',
      'illustrated',
      'stitched',
    ]);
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

  it('keeps the logo without srcset, sizes or dimensions when the store gives none', () => {
    render(<StorefrontHeader {...PROPS} logoSrc="/logo.webp" />);
    const logo = screen.getByRole('img', { name: 'Ateliê Fio de Seda' });

    expect(logo).not.toHaveAttribute('srcset');
    expect(logo).not.toHaveAttribute('sizes');
    expect(logo).not.toHaveAttribute('width');
    expect(logo).toHaveAttribute('decoding', 'async');
  });

  it('sizes the logo by the ratio at its fixed height, with the box reserved', () => {
    const { rerender } = render(
      <StorefrontHeader
        {...PROPS}
        logoSrc="/logo/640.webp"
        logoSrcSet="/logo/320.webp 320w, /logo/640.webp 640w"
        logoWidth={640}
        logoHeight={320}
      />
    );
    const logo = () => screen.getByRole('img', { name: 'Ateliê Fio de Seda' });

    expect(logo()).toHaveAttribute('srcset', '/logo/320.webp 320w, /logo/640.webp 640w');
    expect(logo()).toHaveAttribute('sizes', '(min-width: 48rem) 6rem, 5rem');
    expect(logo()).toHaveAttribute('width', '640');
    expect(logo()).toHaveAttribute('height', '320');
    expect(logo()).not.toHaveAttribute('loading');

    rerender(
      <StorefrontHeader
        {...ILLUSTRATED}
        logoSrc="/logo/640.webp"
        logoSrcSet="/logo/320.webp 320w, /logo/640.webp 640w"
        logoWidth={640}
        logoHeight={556}
        logoSizes="8rem"
      />
    );
    expect(logo()).toHaveAttribute('sizes', '8rem');
  });

  it('illustrated sizes the logo for its 7rem and 10rem heights', () => {
    render(
      <StorefrontHeader
        {...ILLUSTRATED}
        logoSrc="/logo/640.webp"
        logoSrcSet="/logo/320.webp 320w, /logo/640.webp 640w"
        logoWidth={640}
        logoHeight={640}
      />
    );

    expect(screen.getByRole('img', { name: 'Ateliê Fio de Seda' })).toHaveAttribute(
      'sizes',
      '(min-width: 48rem) 10rem, 7rem'
    );
  });

  it('illustrated shortcut photos take srcset and sizes only when given, never lazily', () => {
    render(
      <StorefrontHeader
        {...ILLUSTRATED}
        shortcuts={[
          { href: '/a', label: 'A', imageSrc: '/a/640.webp', imageSrcSet: '/a/320.webp 320w' },
          { href: '/b', label: 'B', imageSrc: '/b.webp' },
        ]}
      />
    );
    const [first, second] = screen
      .getAllByRole('link', { name: /^[AB]$/ })
      .map((link) => link.querySelector('img'));

    expect(first).toHaveAttribute('srcset', '/a/320.webp 320w');
    expect(first).toHaveAttribute('sizes', '(min-width: 48rem) 6rem, 5rem');
    expect(first).toHaveAttribute('decoding', 'async');
    expect(first).toHaveAttribute('fetchpriority', 'low');
    expect(first).not.toHaveAttribute('loading');
    expect(second).not.toHaveAttribute('srcset');
    expect(second).not.toHaveAttribute('sizes');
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

  it('centers the menu icon in its trigger, not at the top of the summary', () => {
    render(<StorefrontHeader {...PROPS} />);
    const trigger = screen.getByText('Menu').closest('summary');

    expect(trigger).toHaveClass('items-center', 'justify-center');
    expect(trigger).not.toHaveClass('items-start');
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

  it('illustrated shows the welcome strip with the account pill and the social icons', () => {
    render(<StorefrontHeader {...ILLUSTRATED} />);
    const header = screen.getByRole('banner');

    expect(within(header).getByText('Bem-vindo(a)')).toBeInTheDocument();
    // One pill on the strip (desktop) and one on the menu bar (phone).
    const accounts = within(header).getAllByRole('link', { name: 'Faça login ou Cadastre-se' });
    expect(accounts).toHaveLength(2);
    for (const account of accounts) expect(account).toHaveAttribute('href', '/minha-conta');
    expect(within(header).getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.example/fiodeseda'
    );
    expect(within(header).getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.example/5500000000000'
    );
  });

  it('illustrated takes the strip text and the signed-in name from props', () => {
    render(
      <StorefrontHeader
        {...ILLUSTRATED}
        topBarText="Frete grátis acima de R$ 150"
        accountLabel="Ana"
      />
    );

    expect(screen.getByText('Frete grátis acima de R$ 150')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Ana' })).toHaveLength(2);
  });

  it('illustrated shows each social icon only when its link is given', () => {
    const { instagramHref = '', whatsappHref = '', ...withoutIcons } = ILLUSTRATED;
    const { rerender } = render(<StorefrontHeader {...withoutIcons} />);
    expect(screen.queryByRole('link', { name: 'Instagram' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'WhatsApp' })).not.toBeInTheDocument();

    rerender(<StorefrontHeader {...withoutIcons} instagramHref={instagramHref} />);
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'WhatsApp' })).not.toBeInTheDocument();

    rerender(<StorefrontHeader {...withoutIcons} whatsappHref={whatsappHref} />);
    expect(screen.queryByRole('link', { name: 'Instagram' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toBeInTheDocument();
  });

  it('illustrated shows at most three shortcuts, each named by its label', () => {
    const { container } = render(<StorefrontHeader {...ILLUSTRATED} />);

    expect(screen.getByRole('link', { name: 'Todos os produtos' })).toHaveAttribute(
      'href',
      '/produtos'
    );
    expect(screen.getByRole('link', { name: 'Abrir carrinho' })).toHaveAttribute(
      'href',
      '/carrinho'
    );
    expect(screen.queryByRole('link', { name: 'Fale comigo' })).not.toBeInTheDocument();
    const photo = container.querySelector('img[src="/atalhos/produtos.webp"]');
    expect(photo).toHaveAttribute('alt', '');
  });

  it('illustrated leaves out the shortcut list when there is none', () => {
    const { rerender } = render(<StorefrontHeader {...ILLUSTRATED} />);
    const lists = screen.getAllByRole('list').length;

    rerender(<StorefrontHeader {...ILLUSTRATED} shortcuts={[]} />);
    expect(screen.queryByRole('link', { name: 'Todos os produtos' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('list')).toHaveLength(lists - 1);
  });

  it('illustrated repeats the pattern as hidden tiles, without a style attribute, only when given', () => {
    const { container, rerender } = render(<StorefrontHeader {...ILLUSTRATED} />);
    const tile = container.querySelector('pattern image[href="/padrao/640.webp"]');
    const pattern = tile?.closest('pattern');
    const art = tile?.closest('svg');
    expect(pattern).toHaveAttribute('patternUnits', 'userSpaceOnUse');
    expect(art).toHaveAttribute('aria-hidden', 'true');
    expect(art?.querySelector(':scope > rect')).toHaveAttribute(
      'fill',
      `url(#${pattern?.id ?? 'missing'})`
    );
    expect(container.querySelector('[style]')).not.toBeInTheDocument();

    const { patternImageSrc, ...withoutPattern } = ILLUSTRATED;
    expect(patternImageSrc).toBe('/padrao/640.webp');
    rerender(<StorefrontHeader {...withoutPattern} />);
    expect(container.querySelector('pattern')).not.toBeInTheDocument();
  });

  it('illustrated gives each header its own pattern id and hydrates it without a style attribute', async () => {
    const { container } = render(
      <>
        <StorefrontHeader {...ILLUSTRATED} />
        <StorefrontHeader {...ILLUSTRATED} />
      </>
    );
    const patterns = [...container.querySelectorAll('pattern')];
    const fills = patterns.map((pattern) =>
      pattern.closest('svg')?.querySelector(':scope > rect')?.getAttribute('fill')
    );
    expect(new Set(patterns.map(({ id }) => id)).size).toBe(2);
    expect(fills).toEqual(patterns.map(({ id }) => `url(#${id})`));

    const element = <StorefrontHeader {...ILLUSTRATED} />;
    const html = renderToString(element);
    expect(html).not.toContain('style=');
    const host = document.createElement('div');
    host.innerHTML = html;
    document.body.append(host);
    const onRecoverableError = vi.fn();
    const root = await act(() => hydrateRoot(host, element, { onRecoverableError }));
    expect(onRecoverableError).not.toHaveBeenCalled();
    act(() => {
      root.unmount();
    });
    host.remove();
  });

  it('illustrated puts the text store name on a solid surface only over the pattern', () => {
    const { rerender } = render(<StorefrontHeader {...ILLUSTRATED} />);
    const home = () => screen.getByRole('link', { name: 'Ateliê Fio de Seda' });
    expect(home()).toHaveClass('bg-background');

    rerender(<StorefrontHeader {...ILLUSTRATED} logoSrc="/logo.webp" />);
    expect(home()).not.toHaveClass('bg-background');

    const { patternImageSrc, ...withoutPattern } = ILLUSTRATED;
    expect(patternImageSrc).toBe('/padrao/640.webp');
    rerender(<StorefrontHeader {...withoutPattern} />);
    expect(home()).not.toHaveClass('bg-background');
  });

  it('lists the logo row surfaces the API validates against', () => {
    expect(STOREFRONT_HEADER_SURFACES).toEqual([
      'background',
      'primary-soft',
      'secondary',
      'accent',
      'muted',
    ]);
  });

  it('illustrated fills the logo row with the background by default', () => {
    const { container } = render(<StorefrontHeader {...ILLUSTRATED} />);

    expect(container.querySelector('[data-surface]')).toHaveAttribute('data-surface', 'background');
  });

  it.each(STOREFRONT_HEADER_SURFACES)(
    'illustrated on %s pairs the row fill with its AA text, under the pattern, without a style attribute',
    async (surface) => {
      const text = surface === 'background' ? 'foreground' : `${surface}-foreground`;
      const { container } = render(<StorefrontHeader {...ILLUSTRATED} surface={surface} />);
      const row = container.querySelector(`[data-surface="${surface}"]`);

      expect(row).toHaveClass(`bg-${surface}`, `text-${text}`);
      if (surface !== 'background') expect(row).toHaveClass(`[&_input]:border-${text}`);
      expect(row?.querySelector('pattern image')).toHaveAttribute('href', '/padrao/640.webp');
      expect(container.querySelector('[style]')).not.toBeInTheDocument();
      expect(renderToString(<StorefrontHeader {...ILLUSTRATED} surface={surface} />)).not.toContain(
        'style='
      );
      expect(await axe(container)).toHaveNoViolations();
    }
  );

  it('illustrated lets the plain store name and its focus take the row text color', () => {
    const { patternImageSrc, ...withoutPattern } = ILLUSTRATED;
    expect(patternImageSrc).toBe('/padrao/640.webp');
    render(<StorefrontHeader {...withoutPattern} surface="secondary" />);
    const home = screen.getByRole('link', { name: 'Ateliê Fio de Seda' });

    expect(home).toHaveClass('focus-visible:outline-current');
    expect(home).not.toHaveClass('text-foreground', 'focus-visible:outline-ring');
  });

  it('illustrated keeps the GET search, the big logo, the current page and the cart count', () => {
    render(<StorefrontHeader {...ILLUSTRATED} logoSrc="/logo.webp" cartCount={2} />);

    expect(screen.getByRole('search')).toHaveAttribute('action', '/busca');
    expect(screen.getByRole('searchbox', { name: 'Pesquisar produtos' })).toHaveAttribute(
      'name',
      'q'
    );
    expect(screen.getByRole('link', { name: 'Ateliê Fio de Seda' })).toHaveAttribute('href', '/');
    expect(within(barNav()).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('link', { name: 'Carrinho, 2 itens' })).toHaveAttribute(
      'href',
      '/carrinho'
    );
  });

  it('illustrated hides its scalloped edge from assistive technology', () => {
    const { container } = render(<StorefrontHeader {...ILLUSTRATED} />);

    expect(container.querySelector('[data-slot="decorative-edge"]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('illustrated with shortcuts, icons and pattern has no accessibility violations', async () => {
    const { container } = render(<StorefrontHeader {...ILLUSTRATED} cartCount={2} />);

    expect(await axe(container)).toHaveNoViolations();
  });

  it('stitched shows the e-mail, every profile, the sign-up and account pills and the mascot', async () => {
    const { container } = render(<StorefrontHeader {...STITCHED} />);

    expect(screen.getByRole('link', { name: 'contato@fiodeseda.example' })).toHaveAttribute(
      'href',
      'mailto:contato@fiodeseda.example'
    );
    for (const name of ['Facebook', 'Instagram', 'YouTube', 'Pinterest', 'TikTok', 'WhatsApp'])
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', `/${name}`);
    expect(screen.getByRole('link', { name: 'Cadastre-se' })).toHaveAttribute('href', '/cadastro');
    expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/minha-conta');
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(container.querySelector('img[src="/mascote.webp"]')).toHaveAttribute('alt', '');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('stitched turns the mascot into the only cart link, with its item count', () => {
    render(<StorefrontHeader {...STITCHED} cartCount={2} />);
    const links = screen.getAllByRole('link', { name: 'Carrinho, 2 itens' });
    expect(links).toHaveLength(1);
    expect(links[0]?.querySelector('img')).not.toBeNull();
    expect(links[0]).toHaveTextContent('2');
  });

  it('stitched leaves out what is not given and shows the signed-in name', () => {
    const { container } = render(
      <StorefrontHeader {...PROPS} variant="stitched" accountLabel="Ana" />
    );

    expect(screen.getByRole('link', { name: 'Ana' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Cadastre-se' })).not.toBeInTheDocument();
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
    // Without a logo the name shows once, as the home link.
    expect(screen.getByText('Ateliê Fio de Seda')).toHaveAttribute('href', '/');
  });

  it('stitched names the home link by the logo and keeps the store name visible', () => {
    render(<StorefrontHeader {...STITCHED} />);

    expect(screen.getByRole('link', { name: 'Ateliê Fio de Seda' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Ateliê Fio de Seda', { selector: 'p' })).toBeInTheDocument();
  });

  it('stitched swaps the logo below md through a picture source and drops the pill', () => {
    const { container } = render(
      <StorefrontHeader
        {...STITCHED}
        secondaryLogoSrc="/claro.webp"
        secondaryLogoImage={{ logoSrcSet: '/claro-320.webp 320w', logoWidth: 100, logoHeight: 100 }}
      />
    );

    const source = container.querySelector('picture > source');
    expect(source).toHaveAttribute('media', '(max-width: 47.999rem)');
    expect(source).toHaveAttribute('srcset', '/claro-320.webp 320w');
    expect(source).toHaveAttribute('sizes', '5rem');
    const home = screen.getByRole('link', { name: 'Ateliê Fio de Seda' });
    expect(home.querySelector('img')).toHaveAttribute('src', '/logo.webp');
    expect(home).toHaveClass('max-md:bg-transparent', 'max-md:p-0');
  });

  it('stitched uses the secondary file alone and ignores an unsafe one', () => {
    const { container, rerender } = render(
      <StorefrontHeader {...STITCHED} secondaryLogoSrc="/claro.webp" />
    );
    expect(container.querySelector('source')).toHaveAttribute('srcset', '/claro.webp');

    rerender(<StorefrontHeader {...STITCHED} secondaryLogoSrc="javascript:alert(1)" />);
    expect(container.querySelector('source')).toBeNull();

    rerender(<StorefrontHeader {...STITCHED} />);
    expect(container.querySelector('picture')).toBeNull();
  });

  it('stitched keeps the e-mail from adding headers to the mailto link', () => {
    render(<StorefrontHeader {...STITCHED} contactEmail="a@b.example?bcc=c@d.example" />);

    expect(screen.getByRole('link', { name: /bcc/ })).toHaveAttribute(
      'href',
      'mailto:a@b.example%3Fbcc%3Dc%40d.example'
    );
  });

  // illustrated must not restyle the others: these links keep the exact classes they had before it.
  it.each(['classic', 'centered', 'minimal'] as const)(
    '%s keeps the menu link classes it had before illustrated',
    (variant) => {
      render(<StorefrontHeader {...PROPS} variant={variant} />);
      const sheet = marketingNavLinkVariants({ layout: 'sheet' });
      const phoneNav = screen.getAllByRole('navigation', { name: 'Principal' })[0] as HTMLElement;

      for (const link of within(phoneNav).getAllByRole('link')) expect(link.className).toBe(sheet);
      for (const name of ['Início', 'Contato'])
        expect(within(barNav()).getByRole('link', { name }).className).toBe(
          marketingNavLinkVariants({ layout: 'bar' })
        );
      expect(within(barNav()).getByRole('link', { name: 'Florais' }).className).toBe(sheet);
    }
  );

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

  it.each(STOREFRONT_HEADER_VARIANTS)(
    'opens the subcategories from an arrow beside the category link (%s)',
    async (variant) => {
      const user = userEvent.setup();
      // A variable, not a literal: data with a third level gets past the type and must not render.
      const deep = {
        href: '/categoria/bichinhos',
        label: 'Bichinhos',
        links: [{ href: '/terceiro', label: 'Terceiro nível' }],
      };
      const menu: StorefrontHeaderProps['menu'] = [
        {
          label: 'Categorias',
          links: [
            {
              href: '/categoria/infantil',
              label: 'Infantil',
              links: [deep],
            },
            { href: '/categoria/florais', label: 'Florais', links: [] },
          ],
        },
      ];
      const { container } = render(<StorefrontHeader {...PROPS} variant={variant} menu={menu} />);
      // The phone sheet and the desktop dropdown each render the whole menu.
      const arrows = container.querySelectorAll('[aria-label="Ver subcategorias de Infantil"]');
      expect(arrows).toHaveLength(2);

      for (const arrow of arrows) {
        const item = arrow.closest('details') as HTMLDetailsElement;
        const row = item.parentElement as HTMLElement;
        expect(row.querySelector('a')).toHaveAttribute('href', '/categoria/infantil');
        await user.click(arrow);
        expect(item).toHaveAttribute('open');
        expect(item.querySelector('a')).toHaveAttribute('href', '/categoria/bichinhos');
      }
      expect(
        container.querySelector('[aria-label="Ver subcategorias de Florais"]')
      ).not.toBeInTheDocument();
      expect(screen.queryByRole('link', { name: 'Terceiro nível' })).not.toBeInTheDocument();
      expect(await axe(container)).toHaveNoViolations();
    }
  );

  it.each(STOREFRONT_HEADER_VARIANTS)('takes the arrow name from a prop (%s)', (variant) => {
    const menu: StorefrontHeaderProps['menu'] = [
      {
        label: 'Categorias',
        links: [{ href: '/a', label: 'Infantil', links: [{ href: '/b', label: 'Bichinhos' }] }],
      },
    ];
    render(
      <StorefrontHeader {...PROPS} variant={variant} menu={menu} subcategoriesLabel="Abrir" />
    );

    expect(screen.getAllByLabelText('Abrir Infantil')).toHaveLength(2);
  });

  it('closes only the subcategories on Escape and every menu on a subcategory click', async () => {
    const user = userEvent.setup();
    const menu: StorefrontHeaderProps['menu'] = [
      {
        label: 'Categorias',
        links: [
          {
            href: '/categoria/infantil',
            label: 'Infantil',
            links: [{ href: '#bichinhos', label: 'Bichinhos' }],
          },
        ],
      },
    ];
    render(<StorefrontHeader {...PROPS} menu={menu} />);
    const sheet = screen.getByText('Menu').closest('details') as HTMLDetailsElement;
    const [arrow] = screen.getAllByLabelText('Ver subcategorias de Infantil');
    const item = (arrow as HTMLElement).closest('details') as HTMLDetailsElement;

    await user.click(screen.getByText('Menu'));
    await user.click(arrow as HTMLElement);
    await user.keyboard('{Escape}');
    expect(item).not.toHaveAttribute('open');
    expect(sheet).toHaveAttribute('open');
    expect(arrow).toHaveFocus();

    await user.click(arrow as HTMLElement);
    await user.click(within(item).getByRole('link', { name: 'Bichinhos' }));
    expect(sheet).not.toHaveAttribute('open');
  });
});

describe('StorefrontHeader stitching', () => {
  const markup = (props: Partial<StorefrontHeaderProps>) =>
    renderToString(<StorefrontHeader {...PROPS} shortcuts={SHORTCUTS} {...props} />).replace(
      /_R_\w*_/g,
      'id'
    );

  it.each(STOREFRONT_HEADER_VARIANTS)('keeps the %s markup unless turned off', (variant) => {
    const initial = markup({ variant });

    expect(markup({ variant, buttonStitching: true, headerStitching: true })).toBe(initial);
    expect(initial).not.toContain('border-transparent');
  });

  it.each(['illustrated', 'stitched'] as const)('hides the seams of %s', (variant) => {
    const html = markup({ variant, headerStitching: false });
    const seams = html.match(/class="[^"]*border-dotted[^"]*"/g) ?? [];

    expect(seams.length).toBeGreaterThan(0);
    expect(seams.every((seam) => seam.includes('border-transparent'))).toBe(true);
  });

  it('makes only the illustrated shortcut labels solid', () => {
    const html = markup({ variant: 'illustrated', buttonStitching: false });
    const labels = html.match(/class="[^"]*border-dashed[^"]*"/g) ?? [];

    expect(labels).toHaveLength(3);
    expect(labels.every((label) => label.includes('border-transparent'))).toBe(true);
    expect(html.match(/border-transparent/g)).toHaveLength(3);
  });
});
