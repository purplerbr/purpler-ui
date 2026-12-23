import { render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StorefrontHeader } from './StorefrontHeader';

const PAYLOAD = 'javascript:alert(document.domain)';

// The lib passes hrefs through as given; React 19 (the peer floor) must neutralize script URLs.
function Header() {
  return (
    <StorefrontHeader
      variant="illustrated"
      storeName="Ateliê Fio de Seda"
      homeHref={PAYLOAD}
      menu={[{ href: ` ${PAYLOAD}`, label: 'Início' }]}
      searchHref="/busca"
      accountHref="JaVaScRiPt:alert(1)"
      cartHref={PAYLOAD}
      instagramHref={PAYLOAD}
      whatsappHref={`\t${PAYLOAD}`}
      shortcuts={[{ href: PAYLOAD, label: 'Todos os produtos', imageSrc: '/atalho.webp' }]}
    />
  );
}

function hrefsOf(root: ParentNode): string[] {
  return [...root.querySelectorAll('a[href]')].map((anchor) => anchor.getAttribute('href') ?? '');
}

describe('StorefrontHeader illustrated link hrefs', () => {
  it('never renders a caller-supplied javascript: URL in the client render', () => {
    const { container } = render(<Header />);
    const hrefs = hrefsOf(container).filter((href) => href !== '#conteudo');

    // Home, two menu links (bar and phone), two account pills, cart, two icons and the shortcut.
    expect(hrefs).toHaveLength(9);
    for (const href of hrefs) expect(href).not.toMatch(/alert/i);
  });

  it('never renders a caller-supplied javascript: URL in the server render', () => {
    const doc = new DOMParser().parseFromString(renderToString(<Header />), 'text/html');
    const hrefs = hrefsOf(doc).filter((href) => href !== '#conteudo');

    expect(hrefs).toHaveLength(9);
    for (const href of hrefs) expect(href).not.toMatch(/alert/i);
  });
});

describe('StorefrontHeader stitched link hrefs', () => {
  const header = (
    <StorefrontHeader
      variant="stitched"
      storeName="Ateliê Fio de Seda"
      homeHref={PAYLOAD}
      menu={[{ href: ` ${PAYLOAD}`, label: 'Início' }]}
      accountHref="JaVaScRiPt:alert(1)"
      registerHref={PAYLOAD}
      cartHref={PAYLOAD}
      facebookHref={PAYLOAD}
      instagramHref={PAYLOAD}
      youtubeHref={` ${PAYLOAD}`}
      pinterestHref={`\t${PAYLOAD}`}
      tiktokHref={'java\nscript:alert(1)'}
      whatsappHref={PAYLOAD}
    />
  );

  it('never renders a caller-supplied javascript: URL, on the client or the server', () => {
    const { container } = render(header);
    const server = new DOMParser().parseFromString(renderToString(header), 'text/html');

    for (const root of [container, server]) {
      const hrefs = hrefsOf(root).filter((href) => href !== '#conteudo');
      // Home, two menu links, register, account, cart and six profiles.
      expect(hrefs).toHaveLength(12);
      for (const href of hrefs) expect(href).not.toMatch(/alert/i);
    }
  });
});
