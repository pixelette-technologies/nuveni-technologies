'use client';

import { useEffect } from 'react';

/**
 * Toggles the scrolled pill treatment on the site header.
 *
 * The header itself stays a Server Component. This island only reads scroll
 * position and writes a class, matching the homepage revamp preview: the bar
 * is a full-width paper strip at rest, then a dark floating pill after 48px.
 */
export function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector('.site-header');
    if (!(header instanceof HTMLElement)) return;

    const set = () => {
      header.classList.toggle('is-pill', window.scrollY > 48);
    };

    set();
    window.addEventListener('scroll', set, { passive: true });
    return () => window.removeEventListener('scroll', set);
  }, []);

  return null;
}
