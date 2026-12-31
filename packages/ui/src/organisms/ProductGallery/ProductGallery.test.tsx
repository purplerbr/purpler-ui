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

function setBoxSize(size: number) {
  Object.defineProperties(HTMLElement.prototype, {
    clientWidth: { configurable: true, get: () => size },
    clientHeight: { configurable: true, get: () => size },
  });
}

const sized = (count: number, width: number) =>
  photos(count).map((image) => ({ ...image, width, height: width }));

function loadCover() {
  const cover = document.querySelector('img[data-kind="slide"]');
  if (!cover) throw new Error('cover not found');
  act(() => {
    fireEvent.load(cover);
  });
}

// The photos after the first wait for the cover, so most tests start once it has loaded.
function renderGallery(...args: Parameters<typeof render>) {
  const result = render(...args);
  loadCover();
  return result;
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
  for (const key of ['clientWidth', 'clientHeight']) {
    Reflect.deleteProperty(HTMLElement.prototype, key);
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
    const slides = [...html.matchAll(/<img [^>]*data-kind="slide"[^>]*>/g)].map(
      (match) => match[0]
    );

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
    vi.useFakeTimers();
    const onRecoverableError = vi.fn();
    const consoleError = vi.spyOn(console, 'error');

    const root = await act(() => hydrateRoot(container, gallery(7), { onRecoverableError }));

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(within(container).getByText('1 / 7')).toBeInTheDocument();
    expect(within(container).getByRole('status')).toBeEmptyDOMElement();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(within(container).getByRole('status')).toBeEmptyDOMElement();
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
    renderGallery(gallery(7));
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
    renderGallery(gallery(7));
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
    renderGallery(gallery(3));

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
    renderGallery(gallery(count));

    expect(screen.getAllByRole('link', { name: /^Ver foto \d+ de / })).toHaveLength(thumbs);
    if (tile) {
      expect(
        screen.getByRole('link', { name: `${tile}, ver todas as ${count} fotos` })
      ).toHaveTextContent(tile);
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
    renderGallery(gallery(7));

    await user.click(screen.getByRole('link', { name: 'Ver foto 3 de 7' }));

    expect(scrollTo).toHaveBeenCalledWith({ left: 800, behavior: 'smooth' });
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
    Reflect.deleteProperty(HTMLElement.prototype, 'clientWidth');
  });

  it('swaps a photo that fails for the placeholder, still counted, with a hidden notice', () => {
    renderGallery(gallery(3));
    fireEvent.error(screen.getByRole('img', { name: 'Matriz Safari, foto 2' }));

    expect(screen.getByText('Foto indisponível')).toHaveClass('sr-only');
    expect(screen.queryByRole('img', { name: 'Matriz Safari, foto 2' })).not.toBeInTheDocument();
    expect(screen.getByRole('listitem', { name: '2 de 3' })).toBeInTheDocument();
  });

  it('keeps the big photo when only its thumbnail fails', () => {
    renderGallery(gallery(3));
    const thumb = screen.getByRole('link', { name: 'Ver foto 2 de 3' });
    fireEvent.error(within(thumb).getByRole('presentation'));

    expect(within(thumb).getByRole('presentation')).toHaveAttribute('src', '/placeholder.svg');
    expect(screen.getByRole('img', { name: 'Matriz Safari, foto 2' })).toBeInTheDocument();
  });

  it('marks a cover that failed before hydration as broken, and still shows the others', () => {
    const complete = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    render(gallery(3));

    expect(screen.getAllByText('Foto indisponível')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'Matriz Safari, foto 3' })).toBeInTheDocument();
    complete.mockRestore();
  });

  it('leaves the strip as the containing block of the hidden notice of a failed photo', () => {
    // jsdom has no layout: `relative` is what keeps the absolute sr-only text from widening the page.
    render(gallery(2));

    expect(document.querySelector('.snap-x')).toHaveClass('relative');
  });

  it('takes labels from the caller', () => {
    render(gallery(3, { labels: { counter: (n, total) => `${n}/${total} fotos` } }));

    expect(screen.getByText('1/3 fotos')).toBeInTheDocument();
  });
});

describe('ProductGallery photo loading', () => {
  const slideImgs = () => [...document.querySelectorAll('img[data-kind="slide"]')];
  const thumbImgs = () => [...document.querySelectorAll('img[data-kind="thumb"]')];

  it('keeps photos 3+ and the thumbnails out of the DOM until the cover loads', () => {
    render(gallery(7));

    expect(slideImgs()).toHaveLength(2);
    expect(thumbImgs()).toHaveLength(0);
    loadCover();
    expect(slideImgs()).toHaveLength(7);
    expect(thumbImgs()).toHaveLength(4);
  });

  it('serves the server HTML of the other photos and thumbnails inside noscript', () => {
    const html = renderToString(gallery(7));
    const hidden = [...html.matchAll(/<noscript>(.*?)<\/noscript>/g)].map((match) => match[1]);

    expect(hidden).toHaveLength(5 + 4);
    expect(hidden.filter((markup) => markup?.includes('/1280.webp"'))).toHaveLength(5);
    expect(html.split('<noscript>')[0]).toContain('/img/2/320.webp');
  });

  it('starts the other photos with the 320 file and gives the next one the full set', () => {
    renderGallery(gallery(7));
    const [cover, next, later] = slideImgs();

    expect(cover).toHaveAttribute('src', '/img/1/1280.webp');
    expect(next).toHaveAttribute('src', '/img/2/1280.webp');
    expect(next?.getAttribute('srcset')).toContain('640w');
    expect(later).toHaveAttribute('src', '/img/3/320.webp');
    expect(later).toHaveAttribute('srcset', '/img/3/320.webp 320w');
    expect(later).toHaveAttribute('fetchpriority', 'low');
  });

  it('warms the photo after the one in view and never downgrades one already warmed', () => {
    renderGallery(gallery(7));

    showSlide(3);
    expect(slideImgs()[4]).toHaveAttribute('src', '/img/5/1280.webp');
    expect(slideImgs()[5]).toHaveAttribute('src', '/img/6/320.webp');
    showSlide(0);
    expect(slideImgs()[4]).toHaveAttribute('src', '/img/5/1280.webp');
  });

  it('releases the other photos when the cover fails', () => {
    render(gallery(3));
    fireEvent.error(screen.getByRole('img', { name: 'Matriz Safari' }));

    expect(screen.getByRole('img', { name: 'Matriz Safari, foto 2' })).toBeInTheDocument();
    expect(thumbImgs()).toHaveLength(3);
  });

  it('releases the other photos after a wait when the cover never settles', () => {
    vi.useFakeTimers();
    render(gallery(3));

    expect(slideImgs()).toHaveLength(2);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(slideImgs()).toHaveLength(3);
  });

  it('puts a light real image of photo 2 in the server HTML, lazy and low priority', () => {
    const html = renderToString(gallery(7));
    const second = /<img [^>]*\/img\/2\/320\.webp"[^>]*data-kind="slide"[^>]*>/.exec(html)?.[0];

    expect(second).toContain('loading="lazy"');
    expect(second).toContain('fetchPriority="low"');
    expect(second).not.toContain('1280.webp');
  });

  it('names every link of a photo that has no image yet, so no Tab stop is unnamed', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    container.innerHTML = renderToString(gallery(7));
    // jsdom has no scripting: drop the noscript copies, as a browser with JS would ignore them.
    for (const copy of container.querySelectorAll('noscript')) copy.replaceChildren();

    const names = [...container.querySelectorAll('[data-gallery-link]')].map((link) =>
      link.getAttribute('aria-label')
    );
    expect(names.slice(2)).toEqual([3, 4, 5, 6, 7].map((n) => `Matriz Safari, foto ${n}`));
    expect(await axe(container)).toHaveNoViolations();
    container.remove();
  });

  it('opens the viewer on the photo tapped before hydration', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    container.innerHTML = renderToString(gallery(3));
    container.querySelectorAll('[data-gallery-link]')[1]?.setAttribute('data-pending', '');

    const root = await act(() => hydrateRoot(container, gallery(3)));

    expect(screen.getByRole('dialog', { name: 'Fotos de Matriz Safari' })).toBeInTheDocument();
    expect(container.querySelector('[data-pending]')).toBeNull();
    expect(container.querySelector('[data-slot="product-gallery"]')).toHaveAttribute(
      'data-hydrated',
      'true'
    );
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('gives every thumbnail a box before it loads', () => {
    renderGallery(gallery(3));

    for (const thumb of thumbImgs()) {
      expect(thumb).toHaveAttribute('width', '320');
      expect(thumb).toHaveAttribute('height', '320');
    }
  });

  it('names the +N tile with its visible text', () => {
    renderGallery(gallery(7));
    const tile = screen.getByRole('link', { name: /^\+3/ });

    expect(tile).toHaveTextContent('+3');
    expect(tile.getAttribute('aria-label')).toContain(tile.textContent);
  });
});

describe('ProductGallery hostile URLs', () => {
  const HOSTILE = [
    'javascript:alert(1)',
    'x, https://evil.example/x.jpg 2w',
    'a b',
    'data:image/svg+xml,<svg onload=alert(1)>',
  ];
  const evil = (url: string): ProductGalleryImage => ({
    id: 'e1',
    urls: { 320: url, 640: url, 1280: url },
    alt: '</noscript><script>alert(1)</script>',
  });

  it.each(HOSTILE)('emits no href, src or candidate for %s', (url) => {
    const html = renderToString(gallery(2, { images: [evil(url), { ...evil(url), id: 'e2' }] }));

    expect(html).not.toMatch(/\shref="(?!#)/);
    expect(html).not.toContain('javascript:');
    expect(html).not.toContain('evil.example');
    expect(html).not.toContain('data:image');
    expect(html).not.toMatch(/\ssrc="(?!\/placeholder)/);
    expect(html).not.toMatch(/srcSet="/);
  });

  it('keeps the safe candidates of a photo and drops only the hostile one', () => {
    const image: ProductGalleryImage = {
      id: 'm',
      urls: { 320: '/img/m/320.webp', 640: 'a, b 2w', 1280: 'https://cdn.example/m/1280.webp' },
    };
    const html = renderToString(gallery(1, { images: [image] }));

    expect(html).toContain('srcSet="/img/m/320.webp 320w, https://cdn.example/m/1280.webp 1280w"');
  });

  it('keeps a hostile name or alt inert in the server HTML', () => {
    const html = renderToString(gallery(3, { name: '</noscript><script>alert(1)</script>' }));

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('</noscript><script');
  });
});

describe('ProductGallery loading state', () => {
  const skeletons = () => document.querySelectorAll('[data-slot="skeleton"]');

  it('shows a skeleton per unloaded photo and thumbnail and keeps it until that image loads', () => {
    render(gallery(7));

    expect(skeletons()).toHaveLength(5 + 4);
    loadCover();
    expect(skeletons()).toHaveLength(9);
    for (const img of document.querySelectorAll('img[data-kind="slide"], img[data-kind="thumb"]')) {
      fireEvent.load(img);
    }
    expect(skeletons()).toHaveLength(0);
  });

  it('paints every photo above its skeleton, so a skeleton never covers an image', () => {
    const html = renderToString(gallery(7));

    for (const tag of html.match(/<img [^>]*>/g) ?? []) {
      expect(tag).toMatch(/class="[^"]*\brelative\b/);
    }
    expect(html).toMatch(/data-slot="skeleton"[^>]*class="[^"]*\babsolute\b/);
  });
});

describe('ProductGallery viewer', () => {
  const dialog = () => screen.getByRole('dialog', { name: 'Fotos de Matriz Safari' });
  const position = () => within(dialog()).getByRole('status');

  it('opens on the photo clicked, announces its position and names the image', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(7));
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
    renderGallery(gallery(3));
    screen.getByRole('link', { name: 'Matriz Safari' }).focus();
    await user.keyboard('{Enter}');

    expect(dialog()).toBeInTheDocument();
  });

  it('opens on the first photo without a thumbnail from the +N tile', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(7));
    await user.click(screen.getByRole('link', { name: '+3, ver todas as 7 fotos' }));

    expect(position()).toHaveTextContent('Foto 5 de 7');
  });

  it('moves with the arrows, wrapping around, and with Home and End', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(4));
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
    renderGallery(gallery(4));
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
    renderGallery(gallery(4));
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
    renderGallery(gallery(7));
    await user.click(screen.getByRole('link', { name: '+3, ver todas as 7 fotos' }));
    await user.keyboard('{ArrowRight}');
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Matriz Safari, foto 6' })).toHaveFocus();
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'instant' }));
  });

  it('traps the Tab inside while open', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(2));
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
    renderGallery(gallery(1));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    expect(
      within(dialog()).queryByRole('button', { name: 'Próxima foto' })
    ).not.toBeInTheDocument();
    await user.keyboard('{ArrowRight}');
    expect(position()).toHaveTextContent('Foto 1 de 1');
    await user.click(screen.getByRole('button', { name: 'Fechar galeria' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('offers zoom from the file width, and resets it on the next photo', async () => {
    const user = userEvent.setup();
    setBoxSize(800);
    renderGallery(gallery(3, { images: sized(3, 1280) }));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    const zoom = within(dialog()).getByRole('button', { name: 'Ampliar foto' });
    expect(zoom).toHaveAttribute('aria-pressed', 'false');
    await user.click(zoom);
    expect(within(dialog()).getByRole('button', { name: 'Reduzir foto' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 3/ })).toHaveClass('w-[200%]');

    await user.keyboard('{ArrowRight}');
    expect(within(dialog()).getByRole('button', { name: 'Ampliar foto' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(within(dialog()).getByRole('img', { name: /foto 2 de 3/ })).not.toHaveClass('w-[200%]');
  });

  it('starts the focus on Close even when the zoom button comes first', async () => {
    const user = userEvent.setup();
    setBoxSize(800);
    renderGallery(gallery(2, { images: sized(2, 1280) }));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    expect(within(dialog()).getByRole('button', { name: 'Ampliar foto' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fechar galeria' })).toHaveFocus();
  });

  it('does not undo the zoom when the image fires load again', async () => {
    const user = userEvent.setup();
    setBoxSize(800);
    renderGallery(gallery(2, { images: sized(2, 1280) }));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    await user.click(within(dialog()).getByRole('button', { name: 'Ampliar foto' }));

    for (let load = 0; load < 3; load += 1) {
      fireEvent.load(within(dialog()).getByRole('img', { name: /foto 1 de 2/ }));
      expect(within(dialog()).getByRole('img', { name: /foto 1 de 2/ })).toHaveClass('w-[200%]');
      expect(within(dialog()).getByRole('button', { name: 'Reduzir foto' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    }
  });

  it('hides zoom for a small file and toggles it with a double click when it fits', () => {
    setBoxSize(800);
    const { unmount } = renderGallery(gallery(2, { images: sized(2, 900) }));
    fireEvent.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    expect(
      within(dialog()).queryByRole('button', { name: 'Ampliar foto' })
    ).not.toBeInTheDocument();
    unmount();

    renderGallery(gallery(2, { images: sized(2, 1280) }));
    fireEvent.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    const stage = dialog().querySelector('[data-slot="product-gallery-stage"]');
    if (!stage) throw new Error('stage not found');
    fireEvent.doubleClick(stage);
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 2/ })).toHaveClass('w-[200%]');
  });

  it('keeps only the current thumbnail of the viewer in the tab order', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(3));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));

    const thumbs = within(dialog()).getAllByRole('button', { name: /^Ver foto/ });
    expect(thumbs.map((thumb) => thumb.getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);

    await user.keyboard('{ArrowRight}');
    const moved = within(dialog()).getAllByRole('button', { name: /^Ver foto/ });
    expect(moved.map((thumb) => thumb.getAttribute('tabindex'))).toEqual(['-1', '0', '-1']);
  });

  it('marks only the thumbnail broken when a 320 px file fails in the viewer', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(3));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    const thumb = within(dialog()).getByRole('button', { name: 'Ver foto 2 de 3' });
    fireEvent.error(within(thumb).getByRole('presentation'));

    expect(within(thumb).getByRole('presentation')).toHaveAttribute('src', '/placeholder.svg');
    expect(within(dialog()).getByRole('img', { name: /foto 1 de 3/ })).toHaveAttribute(
      'src',
      '/img/1/1280.webp'
    );
  });

  it('shows a visible message and the placeholder when the photo fails', async () => {
    const user = userEvent.setup();
    renderGallery(gallery(3));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    fireEvent.error(within(dialog()).getByRole('img', { name: /foto 1 de 3/ }));

    expect(within(dialog()).getByText('Não foi possível carregar esta foto.')).toBeVisible();
    await user.keyboard('{ArrowRight}');
    expect(within(dialog()).getByRole('img', { name: /foto 2 de 3/ })).toBeInTheDocument();
  });

  it('locks the page scroll through CSSOM only, and releases it on close', async () => {
    const user = userEvent.setup();
    const { container } = renderGallery(gallery(2));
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
    const { container } = renderGallery(gallery(7));
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole('link', { name: '+3, ver todas as 7 fotos' }));
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it.each([0, 1])('has no axe violations with %i photos', async (count) => {
    const { container } = render(gallery(count));

    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations with a broken photo', async () => {
    const { container } = renderGallery(gallery(3));
    fireEvent.error(screen.getByRole('img', { name: 'Matriz Safari, foto 2' }));

    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations in the viewer with the zoom on', async () => {
    const user = userEvent.setup();
    setBoxSize(800);
    renderGallery(gallery(3, { images: sized(3, 1280) }));
    await user.click(screen.getByRole('link', { name: 'Matriz Safari' }));
    await user.click(screen.getByRole('button', { name: 'Ampliar foto' }));

    expect(await axe(document.body)).toHaveNoViolations();
  });
});

describe('ProductGallery variants', () => {
  it('swaps the thumbnails for one dot per photo', async () => {
    const user = userEvent.setup();
    const { container } = renderGallery(gallery(7, { variant: 'dots' }));

    const dots = screen.getAllByRole('link', { name: /^Ver foto \d/ });
    expect(dots).toHaveLength(7);
    expect(container.querySelector('img[data-kind="thumb"]')).toBeNull();
    await user.click(screen.getByRole('link', { name: /^Ver foto 3/ }));
    expect(scrollTo).toHaveBeenCalled();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('keeps every mosaic photo reachable and opens the hidden ones', async () => {
    const user = userEvent.setup();
    const { container } = renderGallery(gallery(5, { variant: 'mosaic' }));

    expect(container.querySelectorAll('a[data-gallery-link][tabindex="-1"]')).toHaveLength(0);
    expect(container.querySelector('img[data-kind="thumb"]')).toBeNull();
    await user.click(screen.getByRole('button', { name: /5 fotos/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('shows the grid as plain tiles, without carousel or thumbnails', async () => {
    const { container } = renderGallery(gallery(4, { variant: 'grid' }));

    expect(container.querySelector('[aria-roledescription]')).toBeNull();
    expect(screen.queryByRole('link', { name: /^Ver foto \d/ })).not.toBeInTheDocument();
    expect(container.querySelectorAll('a[data-gallery-link]')).toHaveLength(4);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('keeps the thumbnails in the rail', () => {
    const { container } = renderGallery(gallery(3, { variant: 'rail' }));

    expect(container.querySelectorAll('img[data-kind="thumb"]')).toHaveLength(3);
  });
});
