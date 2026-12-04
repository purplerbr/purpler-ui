import { useEffect } from 'react';

/** Locks the page scroll while mounted, only through CSSOM: the `<style>` that Radix injects for
 * the same job is blocked by a strict CSP (`style-src 'self'`), and CSSOM writes are not. */
export function useScrollLock(): void {
  useEffect(() => {
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    // Keeps the scrollbar's room, so the page does not shift sideways when it goes away.
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, []);
}
