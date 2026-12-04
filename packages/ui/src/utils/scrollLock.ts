import { useEffect } from 'react';

// Shared by every open overlay: React may release an outer lock before an inner one.
let locks = 0;
let saved = { overflow: '', scrollbarGutter: '' };

/** Locks the page scroll while mounted, only through CSSOM: the `<style>` that Radix injects for
 * the same job is blocked by a strict CSP (`style-src 'self'`), and CSSOM writes are not. */
export function useScrollLock(): void {
  useEffect(() => {
    const root = document.documentElement;
    if (locks === 0) {
      saved = { overflow: root.style.overflow, scrollbarGutter: root.style.scrollbarGutter };
      // Keeps the scrollbar's room, so the page does not shift sideways when it goes away.
      if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
      root.style.overflow = 'hidden';
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks > 0) return;
      root.style.overflow = saved.overflow;
      root.style.scrollbarGutter = saved.scrollbarGutter;
    };
  }, []);
}
