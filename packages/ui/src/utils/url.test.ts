import { describe, expect, it } from 'vitest';
import { safeSrcSetUrl, safeUrl } from './url';

describe('safeUrl', () => {
  it.each(['https://cdn.example.com/a.webp', '/img/a.webp', 'https://x.com/a,b.webp'])(
    'keeps %s',
    (url) => {
      expect(safeUrl(url)).toBe(url);
    }
  );

  it.each([
    'javascript:alert(1)',
    'data:image/svg+xml,<svg/>',
    'http://insecure.example.com/a.webp',
    '//evil.example.com/a.webp',
    'a b',
    'x, https://evil/x.jpg 2w',
    'relative/a.webp',
    '',
    undefined,
  ])('drops %s', (url) => {
    expect(safeUrl(url)).toBeUndefined();
  });
});

describe('safeSrcSetUrl', () => {
  it('also drops a URL with a comma', () => {
    expect(safeSrcSetUrl('https://x.com/a,b.webp')).toBeUndefined();
    expect(safeSrcSetUrl('https://x.com/a.webp')).toBe('https://x.com/a.webp');
  });
});
