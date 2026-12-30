'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Closes the mobile menu when the page changes.
 *
 * WHY THIS CLIENT ISLAND EXISTS. The header is deliberately a Server
 * Component, and the menu is a native <details>, whose open state is DOM
 * state React never re-renders — so after a tap navigates, the open menu
 * stayed covering the new page (founder's report 2026-11-23). Closing on
 * navigation needs JavaScript; this is the smallest possible island for it,
 * and it has a direct precedent in the file: NavDropdown went client for
 * hover. Everything else about the menu stays server-rendered.
 *
 * It renders nothing. It listens only for the pathname changing — a fresh
 * page load finds the menu closed already, so the effect is a no-op there.
 */
export function NavAutoClose() {
  const pathname = usePathname();
  useEffect(() => {
    document
      .querySelectorAll<HTMLDetailsElement>('details.nav-mobile[open]')
      .forEach(menu => menu.removeAttribute('open'));
  }, [pathname]);
  return null;
}
