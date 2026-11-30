import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { StoreBanner, type StoreBannerItem } from './StoreBanner';
import { STORE_BANNER_VARIANTS } from './StoreBanner.variants';

const banner = (name: string, href?: string): StoreBannerItem => ({
  desktopSrc: `/banners/${name}/desktop/1280.webp`,
  mobileSrc: `/banners/${name}/mobile/640.webp`,
  desktopSrcSet: `/banners/${name}/desktop/640.webp 640w, /banners/${name}/desktop/1280.webp 1280w`,
  mobileSrcSet: `/banners/${name}/mobile/320.webp 320w, /banners/${name}/mobile/640.webp 640w`,
  alt: `Coleção ${name}`,
  ...(href ? { href } : {}),
});

const BANNERS = [
  banner('natal', '/categoria/natal'),
  banner('florais'),
  banner('infantil', '/categoria/infantil'),
  banner('monogramas'),
];

const images = () => screen.getAllByRole('img');

describe('StoreBanner', () => {
  it('lists the variants the API validates against', () => {
    expect(STORE_BANNER_VARIANTS).toEqual(['single', 'carousel', 'grid']);
  });

  it('single shows the first banner in a picture with the desktop and mobile widths', () => {
    render(<StoreBanner banners={BANNERS} />);
    const region = screen.getByRole('region', { name: 'Banners' });
    const img = within(region).getByRole('img', { name: 'Coleção natal' });

    expect(images()).toHaveLength(1);
    expect(img).toHaveAttribute('src', '/banners/natal/mobile/640.webp');
    expect(img).toHaveAttribute('srcset', BANNERS[0]?.mobileSrcSet);
    expect(img).not.toHaveAttribute('loading');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    const source = img.parentElement?.querySelector('source');
    expect(source).toHaveAttribute('media', '(min-width: 48rem)');
    expect(source).toHaveAttribute('srcset', BANNERS[0]?.desktopSrcSet);
    expect(screen.getByRole('link', { name: 'Coleção natal' })).toHaveAttribute(
      'href',
      '/categoria/natal'
    );
  });

  it('uses the plain sources when there are no widths and no link without an href', () => {
    render(
      <StoreBanner banners={[{ desktopSrc: '/d.webp', mobileSrc: '/m.webp', alt: 'Bastidor' }]} />
    );
    const img = screen.getByRole('img', { name: 'Bastidor' });

    expect(img).not.toHaveAttribute('srcset');
    expect(img.parentElement?.querySelector('source')).toHaveAttribute('srcset', '/d.webp');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('grid shows the first three banners and loads only the first eagerly', () => {
    render(<StoreBanner variant="grid" banners={BANNERS} />);

    expect(images().map((img) => img.getAttribute('alt'))).toEqual([
      'Coleção natal',
      'Coleção florais',
      'Coleção infantil',
    ]);
    expect(images().map((img) => img.getAttribute('loading'))).toEqual([null, 'lazy', 'lazy']);
  });

  it('carousel names each slide and moves with the arrows and the dots', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.fn();
    render(<StoreBanner variant="carousel" banners={BANNERS} />);
    const track = screen.getByRole('list', { name: 'Banners' });
    Object.assign(track, { scrollTo });
    Object.defineProperty(track, 'clientWidth', { value: 300 });

    expect(
      within(track)
        .getAllByRole('listitem')
        .map((li) => li.getAttribute('aria-label'))
    ).toEqual(['Banner 1 de 4', 'Banner 2 de 4', 'Banner 3 de 4', 'Banner 4 de 4']);
    expect(screen.getByRole('button', { name: 'Banner anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Banner 1 de 4' })).toHaveAttribute(
      'aria-current',
      'true'
    );

    await user.click(screen.getByRole('button', { name: 'Próximo banner' }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 300 });
    await user.click(screen.getByRole('button', { name: 'Banner 4 de 4' }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 900 });

    track.scrollLeft = 900;
    track.dispatchEvent(new Event('scroll'));
    expect(await screen.findByRole('button', { name: 'Próximo banner' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Banner 4 de 4' })).toHaveAttribute(
      'aria-current',
      'true'
    );
    await user.click(screen.getByRole('button', { name: 'Banner anterior' }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 600 });
  });

  it('renders nothing without banners', () => {
    const { container } = render(<StoreBanner banners={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('takes its labels from props and links through renderLink', () => {
    render(
      <StoreBanner
        variant="carousel"
        banners={BANNERS}
        label="Novidades"
        nextLabel="Avançar"
        slideLabel={(position, total) => `${String(position)}/${String(total)}`}
        renderLink={({ children, href, className }) => (
          <a href={href} className={className} data-router="">
            {children}
          </a>
        )}
      />
    );

    expect(screen.getByRole('region', { name: 'Novidades' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Avançar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2/4' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Coleção natal' })).toHaveAttribute('data-router');
  });

  it.each(STORE_BANNER_VARIANTS)(
    '%s renders on the server with its images in the HTML',
    (variant) => {
      const html = renderToString(<StoreBanner variant={variant} banners={BANNERS} />);

      expect(html).toContain('<picture');
      expect(html).toContain('/banners/natal/desktop/1280.webp 1280w');
    }
  );

  it.each(STORE_BANNER_VARIANTS)(
    '%s renders on the server without window or document',
    (variant) => {
      vi.stubGlobal('window', undefined);
      vi.stubGlobal('document', undefined);
      try {
        const html = renderToString(<StoreBanner variant={variant} banners={BANNERS} />);

        expect(html.match(/<img/g)).toHaveLength({ single: 1, carousel: 4, grid: 3 }[variant]);
        expect(html.match(/fetchPriority="high"/g)).toHaveLength(1);
        expect(html.includes('aria-label="Próximo banner"')).toBe(variant === 'carousel');
      } finally {
        vi.unstubAllGlobals();
      }
    }
  );

  it.each(STORE_BANNER_VARIANTS)('%s hydrates the server HTML without errors', async (variant) => {
    const element = <StoreBanner variant={variant} banners={BANNERS} />;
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
  });

  it.each(STORE_BANNER_VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(<StoreBanner variant={variant} banners={BANNERS} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
