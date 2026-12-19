import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductGallery } from './ProductGallery';

const images = [1, 2].map((position) => ({
  id: `p${position}`,
  urls: { 320: `/${position}/320`, 640: `/${position}/640`, 1280: `/${position}/1280` },
}));

describe('ProductGallery viewer without the Radix overlay', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', undefined);
    Element.prototype.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('hides the page from assistive tech and turns off outside pointer events while open', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <a href="/checkout">Página</a>
        <ProductGallery images={images} name="Matriz" sizes="100vw" placeholderSrc="/p.svg" />
      </>
    );
    await user.click(screen.getByRole('link', { name: 'Matriz' }));

    const dialog = screen.getByRole('dialog');
    expect(container).toHaveAttribute('aria-hidden', 'true');
    expect(dialog.closest('[aria-hidden="true"]')).toBeNull();
    expect(document.body.style.pointerEvents).toBe('none');
    expect(document.querySelector('[data-slot$="-overlay"]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );

    await user.keyboard('{Escape}');
    expect(container).not.toHaveAttribute('aria-hidden');
    expect(document.body.style.pointerEvents).toBe('');
  });
});
