import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useScrollLock } from './scrollLock';

function Lock() {
  useScrollLock();
  return null;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useScrollLock', () => {
  it('hides the page overflow while mounted and restores the previous inline value', () => {
    document.documentElement.style.overflow = 'auto';
    const first = render(<Lock />);
    const nested = render(<Lock />);
    expect(document.documentElement.style.overflow).toBe('hidden');

    nested.unmount();
    expect(document.documentElement.style.overflow).toBe('hidden');
    first.unmount();
    expect(document.documentElement.style.overflow).toBe('auto');
    document.documentElement.style.overflow = '';
  });

  it('keeps the scrollbar room only when the page has a scrollbar', () => {
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(
      window.innerWidth - 15
    );
    const withBar = render(<Lock />);
    expect(document.documentElement.style.scrollbarGutter).toBe('stable');
    withBar.unmount();
    expect(document.documentElement.style.scrollbarGutter).toBe('');

    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(window.innerWidth);
    const withoutBar = render(<Lock />);
    expect(document.documentElement.style.scrollbarGutter).toBe('');
    withoutBar.unmount();
  });
});
