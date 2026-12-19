import { describe, expect, it } from 'vitest';
import { safeImageSrc, safeSrcSet, safeSrcSetUrl, safeUrl } from './url';

const HOSTILE = [
  'javascript:alert(1)',
  'data:text/html,<script>alert(1)</script>',
  'http://insecure.example.com/a.webp',
  '//evil.example.com/a.webp',
  '/\\evil.com/x',
  '/\\/evil.com',
  '/\\\\evil',
  'https://\\evil.com/x',
  'https://user@evil.com/x',
  'https://user:pw@evil.com/x',
  'https://',
  'a b',
  'x, https://evil/x.jpg 2w',
  'relative/a.webp',
  '',
  undefined,
];

describe('safeUrl', () => {
  it.each([
    'https://cdn.example.com/a.webp',
    'https://x.com/a,b.webp',
    'https://x.com?a=1#top',
    '/img/a.webp',
    '/',
  ])('keeps %s', (url) => {
    expect(safeUrl(url)).toBe(url);
  });

  it.each(HOSTILE)('drops %s', (url) => {
    expect(safeUrl(url)).toBeUndefined();
  });
});

describe('safeImageSrc', () => {
  it.each([
    'https://cdn.example.com/a.webp',
    '/img/a.webp',
    'blob:http://localhost:5173/6b7c-1',
    'data:image/svg+xml,%3Csvg%2F%3E',
    'data:image/png;base64,AAAA',
  ])('keeps %s', (url) => {
    expect(safeImageSrc(url)).toBe(url);
  });

  it.each([...HOSTILE, 'data:text/html,hi', 'blob:javascript:1', 'data:image/svg+xml,a b'])(
    'drops %s',
    (url) => {
      expect(safeImageSrc(url)).toBeUndefined();
    }
  );
});

describe('safeSrcSetUrl', () => {
  it('shares the rule of safeUrl and also drops a comma', () => {
    expect(safeSrcSetUrl('https://x.com/a,b.webp')).toBeUndefined();
    expect(safeSrcSetUrl('https://x.com/a.webp')).toBe('https://x.com/a.webp');
    for (const url of HOSTILE) expect(safeSrcSetUrl(url)).toBeUndefined();
  });
});

describe('safeSrcSet', () => {
  it('keeps the safe candidates and drops the others', () => {
    expect(
      safeSrcSet('/a.webp 320w, javascript:alert(1) 640w, https://x.com/c.webp 1280w, //e.com/d 2x')
    ).toBe('/a.webp 320w, https://x.com/c.webp 1280w');
  });

  it('is undefined when nothing is safe or nothing was given', () => {
    expect(safeSrcSet('data:image/png;base64,AA 1x')).toBeUndefined();
    expect(safeSrcSet(undefined)).toBeUndefined();
  });
});
