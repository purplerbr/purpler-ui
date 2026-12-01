import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StorefrontFooter, type StorefrontFooterProps } from './StorefrontFooter';
import { STOREFRONT_FOOTER_VARIANTS } from './StorefrontFooter.variants';

const PAYLOAD = 'javascript:alert(document.domain)';

const PROPS: StorefrontFooterProps = {
  storeName: 'Ateliê Fio de Seda',
  homeHref: '/',
  columns: [{ title: 'Páginas', links: [{ href: '/loja', label: 'Loja' }] }],
  note: '© 2026 Ateliê Fio de Seda',
};

function creditOf(root: ParentNode): HTMLAnchorElement {
  const credit = [...root.querySelectorAll('a')].find((a) => a.textContent.includes('Feito com'));
  if (!credit) throw new Error('credit link not found');
  return credit;
}

describe('StorefrontFooter credit', () => {
  it.each(STOREFRONT_FOOTER_VARIANTS)(
    '%s links to the fixed Purpler address, same tab, with nothing about the store',
    (variant) => {
      const { container } = render(
        <StorefrontFooter {...PROPS} variant={variant} homeHref="/loja/fio-de-seda" />
      );
      const credit = creditOf(container);

      expect(credit.getAttribute('href')).toBe('https://purpler.com.br');
      expect(credit).not.toHaveAttribute('target');
      // The logo is inline SVG from the lib, so no request goes to another origin.
      expect(credit.querySelector('img')).toBeNull();
      expect(credit.querySelector('svg')).not.toBeNull();
    }
  );

  it('ignores any credit override passed as an extra prop', () => {
    const extra = { creditHref: 'https://evil.example', href: 'https://evil.example' };
    render(<StorefrontFooter {...PROPS} {...extra} variant="wave" />);

    expect(screen.getByRole('link', { name: 'Feito com Purpler' })).toHaveAttribute(
      'href',
      'https://purpler.com.br'
    );
  });
});

// The lib passes profile hrefs through as given; React 19 (the peer floor) must neutralize script URLs.
function WaveWithPayload() {
  return (
    <StorefrontFooter
      {...PROPS}
      variant="wave"
      homeHref={PAYLOAD}
      instagramHref={PAYLOAD}
      whatsappHref={`\t${PAYLOAD}`}
      columns={[{ title: 'Páginas', links: [{ href: ` ${PAYLOAD}`, label: 'Loja' }] }]}
      socialLinks={[{ href: 'JaVaScRiPt:alert(1)', label: 'TikTok' }]}
    />
  );
}

const hrefsOf = (root: ParentNode) =>
  [...root.querySelectorAll('a[href]')].map((anchor) => anchor.getAttribute('href') ?? '');

describe('StorefrontFooter wave link hrefs', () => {
  it('never renders a caller-supplied javascript: URL in the client render', () => {
    const { container } = render(<WaveWithPayload />);
    const hrefs = hrefsOf(container);

    // Home, one page, two profile buttons, one social link and the credit.
    expect(hrefs).toHaveLength(6);
    for (const href of hrefs) expect(href).not.toMatch(/alert/i);
  });

  it('never renders a caller-supplied javascript: URL in the server render', () => {
    const doc = new DOMParser().parseFromString(renderToString(<WaveWithPayload />), 'text/html');
    const hrefs = hrefsOf(doc);

    expect(hrefs).toHaveLength(6);
    for (const href of hrefs) expect(href).not.toMatch(/alert/i);
  });
});
