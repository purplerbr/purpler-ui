import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { ProductGallery, type ProductGalleryProps } from './ProductGallery';
import type { ProductGalleryImage } from './ProductGallery.labels';

type Callback = (entries: { isIntersecting: boolean; target: Element }[]) => void;
const observers: { callback: Callback }[] = [];

class FakeIntersectionObserver {
  constructor(callback: Callback) {
    observers.push({ callback });
  }
  observe = vi.fn();
  disconnect = vi.fn();
}

const photo = (position: number): ProductGalleryImage => ({
  id: `p${position}`,
  urls: {
    320: `/img/${position}/320.webp`,
    640: `/img/${position}/640.webp`,
    1280: `/img/${position}/1280.webp`,
  },
});
const photos = (count: number) => Array.from({ length: count }, (_, index) => photo(index + 1));

function gallery(count: number, props: Partial<ProductGalleryProps> = {}) {
  return (
    <ProductGallery
      name="Matriz Safari"
      images={photos(count)}
      sizes="(min-width: 48rem) 536px, 100vw"
      placeholderSrc="/placeholder.svg"
      {...props}
    />
  );
}

const scrollTo = vi.fn();

function showSlide(position: number) {
  const target = document.querySelector(`[data-index="${position}"]`);
  const observer = observers.at(-1);
  if (!target || !observer) throw new Error('slide or observer not found');
  act(() => {
    observer.callback([{ isIntersecting: true, target }]);
  });
}

function setNaturalSize(width: number, height: number, shown: number) {
  Object.defineProperties(HTMLImageElement.prototype, {
    naturalWidth: { configurable: true, get: () => width },
    naturalHeight: { configurable: true, get: () => height },
    clientWidth: { configurable: true, get: () => shown },
    clientHeight: { configurable: true, get: () => shown },
  });
}

beforeEach(() => {
  observers.length = 0;
  scrollTo.mockClear();
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  Element.prototype.scrollTo = scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  for (const key of ['naturalWidth', 'naturalHeight', 'clientWidth', 'clientHeight']) {
    Reflect.deleteProperty(HTMLImageElement.prototype, key);
  }
});

describe('ProductGallery server HTML', () => {
  const html = renderToString(gallery(7));

  it('renders every photo and no style attribute, for the store CSP', () => {
    expect(html.match(/<img /g)).toHaveLength(7 + 4);
    expect(html).not.toMatch(/\sstyle=/);
    for (let position = 1; position <= 7; position += 1) {
      expect(html).toContain(`/img/${position}/1280.webp`);
    }
  });

  it('loads the first photo eagerly with high priority and the others lazily', () => {
    const slides = [...html.matchAll(/<img [^>]*\/1280\.webp"[^>]*>/g)].map((match) => match[0]);

    expect(slides).toHaveLength(7);
    expect(slides[0]).toContain('loading="eager"');
    expect(slides[0]).toContain('fetchPriority="high"');
    for (const slide of slides.slice(1)) expect(slide).toContain('loading="lazy"');
  });

  it('gives each photo a box before it loads, and works as plain links without JS', () => {
    expect(html).toContain('width="1280" height="1280"');
    expect(html).toContain('href="/img/3/1280.webp"');
    expect(html).toMatch(/href="#[^"]*-foto-3"/);
    expect(html).toContain('+3');
  });

  it('leaves out what only makes sense with JavaScript', () => {
    expect(html).not.toContain('role="status"');
    expect(html).not.toContain('1 / 7');
    expect(html).not.toContain('scrollbar-width');
    expect(html).not.toContain('tabindex="-1"');
  });
});

describe('ProductGallery hydration', () => {
  it('hydrates the server HTML without a mismatch and then adds the counter', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    container.innerHTML = renderToString(gallery(7));
    const onRecoverableError = vi.fn();
    const consoleError = vi.spyOn(console, 'error');

    const root = await act(() => hydrateRoot(container, gallery(7), { onRecoverableError }));

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(within(container).getByText('1 / 7')).toBeInTheDocument();
    act(() => {
      root.unmount();
    });
    container.remove();
    consoleError.mockRestore();
  });
});

describe('ProductGallery showcase', () => {
  it('shows the counter and follows the photo in view, announcing it after the scroll stops', () => {
    vi.useFakeTimers();
    render(gallery(7));
    const status = screen.getByRole('status');

    expect(screen.getByText('1 / 7')).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();

    showSlide(2);
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(status).toHaveTextContent('Foto 3 de 7');
  });

  it('keeps only the photo in view in the tab order, and marks its thumbnail', () => {
    render(gallery(7));
    showSlide(1);

    const links = screen.getAllByRole('link', { name: /Matriz Safari/ });
    expect(links.map((link) => link.getAttribute('tabindex'))).toEqual([
      '-1',
      null,
      '-1',
      '-1',
      '-1',
      '-1',
      '-1',
    ]);
    expect(screen.getByRole('link', { name: 'Ver foto 2 de 7' })).toHaveAttribute(
      'aria-current',
      'true'
    );
    expect(screen.getByRole('link', { name: 'Ver foto 1 de 7' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('names the photos: product name first, then “name, foto n”', () => {
    render(gallery(3));

    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
      'Matriz Safari',
      'Matriz Safari, foto 2',
      'Matriz Safari, foto 3',
    ]);
    expect(screen.getByRole('region', { name: 'Fotos de Matriz Safari' })).toHaveAttribute(
      'aria-roledescription',
      'carrossel'
    );
    expect(screen.getByRole('listitem', { name: '2 de 3' })).toBeInTheDocument();
  });

  it.each([
    [2, 2, null],
    [5, 5, null],
    [6, 4, '+2'],
    [25, 4, '+21'],
  ])('with %i photos shows %i thumbnails and the tile %s', (count, thumbs, tile) => {
    render(gallery(count));

    expect(screen.getAllByRole('link', { name: /^Ver foto \d+ de / })).toHaveLength(thumbs);
    if (tile) {
      expect(screen.getByRole('link', { name: `Ver todas as ${count} fotos` })).toHaveTextContent(
        tile
      );
    } else {
      expect(screen.queryByRole('link', { name: /Ver todas/ })).not.toBeInTheDocument();
    }
  });

  it('with one photo shows only the slide: no counter, thumbnails or carousel semantics', () => {
    render(gallery(1));

    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.queryByText('1 / 1')).not.toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByRole('listitem', { name: /\d de \d/ })).not.toBeInTheDocument();
    expect(screen.getByRole('region')).not.toHaveAttribute('aria-roledescription');
  });

  it('with no photo shows the placeholder without a name', () => {
    render(gallery(0));

    expect(screen.getByRole('presentation')).toHaveAttribute('src', '/placeholder.svg');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('scrolls the strip to the photo of a thumbnail without following its link', async () => {
    const user = userEvent.setup();
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 400 });
    render(gallery(7));

    await user.click(screen.getByRole('link', { name: 'Ver foto 3 de 7' }));

    expect(scrollTo).toHaveBeenCalledWith({ left: 800, behavior: 'smooth' });
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
    Reflect.deleteProperty(HTMLElement.prototype, 'clientWidth');
  });

  it('swaps a photo that fails for the placeholder, still counted, with a hidden notice', () => {
    render(gallery(3));
    fireEvent.error(screen.getByRole('img', { name: 'Matriz Safari, foto 2' }));

    expect(screen.getByText('Foto indisponível')).toHaveClass('sr-only');
    expect(screen.queryByRole('img', { name: 'Matriz Safari, foto 2' })).not.toBeInTheDocument();
    expect(screen.getByRole('listitem', { name: '2 de 3' })).toBeInTheDocument();
  });

  it('takes labels from the caller', () => {
    render(gallery(3, { labels: { counter: (n, total) => `${n}/${total} fotos` } }));

    expect(screen.getByText('1/3 fotos')).toBeInTheDocument();
  });
});

describe('ProductGallery viewer', () => {
  const dialog = () => screen.getByRole('dialog', { name: 'Fotos de Matriz Safari' });
  const position = () => within(dialog()).getByRole('status');

  it('opens on the photo clicked, announces its position and names the image', async () => {
    const user = userEvent.setup();
    render(gallery(7));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari, foto 3' }));

    expect(dialog()).toHaveAccessibleDescription(/setas do teclado/);
    expect(position()).toHaveTextContent('Foto 3 de 7');
    expect(
      within(dialog()).getByRole('img', { name: 'Matriz Safari, foto 3 de 7' })
    ).toHaveAttribute('src', '/img/3/1280.webp');
    expect(screen.getByRole('button', { name: 'Fechar galeria' })).toHaveFocus();
  });

  it('opens from the keyboard with Enter on the photo', async () => {
    const user = userEvent.setup();
    render(gallery(3));
    screen.getByRole('link', { name: 'Matriz Safari' }).focus();
    await user.keyboard('{Enter}');

    expect(dialog()).toBeInTheDocument();
  });

  it('opens on the first photo without a thumbnail from the +N tile', async () => {
    const user = userEvent.setup();
    render(gallery(7));
    await user.click(screen.getByRole('link', { name: 'Ver todas as 7 fotos' }));

    expect(position()).toHaveTextContent('Foto 5 de 7');
  });

  it('moves with the arrows, wrapping around, and with Home and End', async () => {
    const user = userEvent.setup();
    render(gallery(4));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    await user.keyboard('{ArrowLeft}');
    expect(position()).toHaveTextContent('Foto 4 de 4');
    await user.keyboard('{ArrowRight}');
    expect(position()).toHaveTextContent('Foto 1 de 4');
    await user.keyboard('{End}');
    expect(position()).toHaveTextContent('Foto 4 de 4');
    await user.keyboard('{Home}');
    expect(position()).toHaveTextContent('Foto 1 de 4');
    expect(within(dialog()).getByText('1 de 4')).toBeInTheDocument();
  });

  it('moves with the buttons and the thumbnails of the viewer', async () => {
    const user = userEvent.setup();
    render(gallery(4));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    await user.click(within(dialog()).getByRole('button', { name: 'Próxima foto' }));
    expect(position()).toHaveTextContent('Foto 2 de 4');
    await user.click(within(dialog()).getByRole('button', { name: 'Foto anterior' }));
    await user.click(within(dialog()).getByRole('button', { name: 'Foto anterior' }));
    expect(position()).toHaveTextContent('Foto 4 de 4');
    await user.click(within(dialog()).getByRole('button', { name: 'Ver foto 2 de 4' }));
    expect(position()).toHaveTextContent('Foto 2 de 4');
    expect(within(dialog()).getByRole('button', { name: 'Ver foto 2 de 4' })).toHaveAttribute(
      'aria-current',
      'true'
    );
  });

  it('swipes horizontally, ignoring short and mostly vertical moves', () => {
    render(gallery(4));
    fireEvent.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    const stage = dialog().querySelector('[data-slot="product-gallery-stage"]');
    if (!stage) throw new Error('stage not found');
    const swipe = (from: [number, number], to: [number, number]) => {
      fireEvent.pointerDown(stage, { clientX: from[0], clientY: from[1] });
      fireEvent.pointerUp(stage, { clientX: to[0], clientY: to[1] });
    };

    swipe([200, 100], [170, 100]);
    swipe([200, 100], [100, 250]);
    expect(position()).toHaveTextContent('Foto 1 de 4');
    swipe([200, 100], [100, 110]);
    expect(position()).toHaveTextContent('Foto 2 de 4');
    swipe([100, 100], [220, 100]);
    expect(position()).toHaveTextContent('Foto 1 de 4');
  });

  it('closes with Esc and returns the focus to the photo where the user stopped', async () => {
    const user = userEvent.setup();
    render(gallery(7));
    await user.click(screen.getByRole('link', { name: 'Ver todas as 7 fotos' }));
    await user.keyboard('{ArrowRight}');
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Matriz Safari, foto 6' })).toHaveFocus();
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }));
  });

  it('traps the Tab inside while open', async () => {
    const user = userEvent.setup();
    render(gallery(2));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    for (let press = 0; press < 12; press += 1) {
      await user.tab();
      expect(dialog()).toContainElement(document.activeElement as HTMLElement);
    }
    await user.tab({ shift: true });
    expect(dialog()).toContainElement(document.activeElement as HTMLElement);
  });

  it('with one photo has no arrows or thumbnails but still opens and closes', async () => {
    const user = userEvent.setup();
    render(gallery(1));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    expect(
      within(dialog()).queryByRole('button', { name: 'Próxima foto' })
    ).not.toBeInTheDocument();
    await user.keyboard('{ArrowRight}');
    expect(position()).toHaveTextContent('Foto 1 de 1');
    await user.click(screen.getByRole('button', { name: 'Fechar galeria' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('offers zoom only when the file has the resolution, and resets it on the next photo', async () => {
    const user = userEvent.setup();
    setNaturalSize(1280, 1280, 800);
    render(gallery(3));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    fireEvent.load(within(dialog()).getByRole('img', { name: /foto 1 de 3/ }));

    const zoom = within(dialog()).getByRole('button', { name: 'Ampliar foto' });
    expect(zoom).toHaveAttribute('aria-pressed', 'false');
    await user.click(zoom);
    expect(within(dialog()).getByRole('button', { name: 'Reduzir foto' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 3/ })).toHaveClass('w-[200%]');

    await user.keyboard('{ArrowRight}');
    expect(
      within(dialog()).queryByRole('button', { name: /ampliar|reduzir/i })
    ).not.toBeInTheDocument();
    expect(within(dialog()).getByRole('img', { name: /foto 2 de 3/ })).not.toHaveClass('w-[200%]');
  });

  it('hides zoom for a small file and toggles it with a double click', () => {
    setNaturalSize(900, 900, 800);
    render(gallery(2));
    fireEvent.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    fireEvent.load(within(dialog()).getByRole('img', { name: /foto 1 de 2/ }));
    const stage = dialog().querySelector('[data-slot="product-gallery-stage"]');
    if (!stage) throw new Error('stage not found');

    expect(
      within(dialog()).queryByRole('button', { name: 'Ampliar foto' })
    ).not.toBeInTheDocument();
    fireEvent.doubleClick(stage);
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 2/ })).not.toHaveClass('w-[200%]');

    setNaturalSize(1280, 1280, 800);
    fireEvent.load(within(dialog()).getByRole('img', { name: /foto 1 de 2/ }));
    fireEvent.doubleClick(stage);
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 2/ })).toHaveClass('w-[200%]');
  });

  it('shows a visible message and the placeholder when the photo fails', async () => {
    const user = userEvent.setup();
    render(gallery(3));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    fireEvent.error(within(dialog()).getByRole('img', { name: /foto 1 de 3/ }));

    expect(within(dialog()).getByText('Não foi possível carregar esta foto.')).toBeVisible();
    await user.keyboard('{ArrowRight}');
    expect(within(dialog()).getByRole('img', { name: /foto 2 de 3/ })).toBeInTheDocument();
  });

  it('locks the page scroll through CSSOM only, and releases it on close', async () => {
    const user = userEvent.setup();
    const { container } = render(gallery(2));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.querySelector('style')).toBeNull();
    expect(container).toHaveAttribute('aria-hidden', 'true');
    await user.keyboard('{Escape}');
    expect(document.documentElement.style.overflow).toBe('');
  });
});

describe('ProductGallery accessibility', () => {
  it('has no axe violations on the showcase or in the viewer', async () => {
    const user = userEvent.setup();
    const { container } = render(gallery(7));
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole('link', { name: 'Ver todas as 7 fotos' }));
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
