import Link from 'next/link';

import { BrandLogo } from '@/components/BrandLogo';
import { HeaderScroll } from '@/components/HeaderScroll';
import { NavAutoClose } from '@/components/NavAutoClose';
import NavCurrentLink from '@/components/NavCurrent';
import { ArrowUpRight } from '@/components/Icons';
import { company } from '@/content/company';
import { primaryCta, primaryNav } from '@/content/nav';
import type { NavItem } from '@/content/nav';
import { ANALYTICS_EVENTS, ANALYTICS_SURFACES, analyticsAttrs } from '@/lib/analytics';

/**
 * Site header.
 *
 * Direct links only. The 2026-12-04 redesign removed the service dropdowns.
 * Specialist pages stay on their existing URLs and are linked from the hub
 * pages and the footer, not from this bar.
 *
 * Visual treatment follows the homepage revamp: paper bar at rest, dark pill
 * after scroll. HeaderScroll is the only client island besides current-page
 * marking and mobile-menu close.
 */

function TopLink({ item, className }: { item: NavItem; className?: string }) {
  if (item.external) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noopener noreferrer">
        {item.label}
        <ArrowUpRight size={12} />
      </a>
    );
  }
  return (
    <NavCurrentLink href={item.href} className={className}>
      {item.label}
    </NavCurrentLink>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <HeaderScroll />
      <NavAutoClose />
      <div className="site-header__bar">
        <Link href="/" className="brandmark" aria-label={`${company.name} home`}>
          <BrandLogo height={36} className="logo-light" />
          <BrandLogo variant="white" height={36} className="logo-dark" alt="" />
        </Link>

        <nav className="nav" aria-label="Primary">
          {primaryNav.map(item => (
            <TopLink key={item.href} item={item} />
          ))}
          <Link
            href={primaryCta.href}
            className="nav__cta"
            {...analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
              surface: ANALYTICS_SURFACES.SITE_HEADER,
            })}
          >
            {primaryCta.label}
          </Link>
        </nav>

        <details className="nav-mobile">
          <summary className="nav-toggle" aria-label="Open menu">
            Menu
          </summary>
          <nav className="nav-mobile__panel" aria-label="Primary, mobile">
            {primaryNav.map(item => (
              <TopLink key={item.href} item={item} />
            ))}
            <Link
              href={primaryCta.href}
              className="nav__cta"
              {...analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
                surface: ANALYTICS_SURFACES.SITE_HEADER_MOBILE,
              })}
            >
              {primaryCta.label}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
