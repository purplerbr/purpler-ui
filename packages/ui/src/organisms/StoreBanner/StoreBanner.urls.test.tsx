import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StoreBanner } from './StoreBanner';

describe('StoreBanner hostile URLs', () => {
  const html = renderToString(
    <StoreBanner
      banners={[
        {
          desktopSrc: 'javascript:alert(1)',
          mobileSrc: '/\\evil.com/m.webp',
          desktopSrcSet: '/d.webp 640w, javascript:alert(1) 1280w',
          mobileSrcSet: 'data:text/html,x 320w',
          alt: '</noscript><script>alert(1)</script>',
          href: '/\\evil.com',
        },
      ]}
    />
  );

  it('emits no link, src or unsafe candidate', () => {
    expect(html).not.toContain('<a ');
    expect(html).not.toContain('javascript:');
    expect(html).not.toContain('evil.com');
    expect(html).not.toContain('data:text');
    expect(html).toContain('srcSet="/d.webp 640w"');
  });

  it('keeps the alt inert', () => {
    expect(html).not.toContain('<script>');
  });
});
