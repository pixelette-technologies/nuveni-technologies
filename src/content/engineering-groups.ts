/**
 * Grouped Software Engineering pages on the preview branch.
 *
 * Legacy specialist URLs stay published until a redirect map is approved.
 * AR/VR stays at /ar-vr-development-services and is not part of either group.
 *
 * Proposed map, not yet applied:
 * - /software-engineering/custom-software-saas → /software-engineering/custom-software-web-mobile#custom-software
 * - /software-engineering/web-platforms → /software-engineering/custom-software-web-mobile#web-platforms
 * - /software-engineering/mobile-applications → /software-engineering/custom-software-web-mobile#mobile-applications
 * - /software-engineering/modernisation-integration → /software-engineering/modernisation-cloud-data#modernisation
 * - /software-engineering/cloud-data-engineering → /software-engineering/modernisation-cloud-data#cloud-data
 * - /ar-vr-development-services → unchanged
 */

export const customSoftwareGroup = {
  href: '/software-engineering/custom-software-web-mobile',
  label: 'Custom Software, Web & Mobile',
  summary: 'Bespoke applications, SaaS, web platforms and mobile apps.',
  custom: 'custom-software',
  web: 'web-platforms',
  mobile: 'mobile-applications',
} as const;

export const modernisationGroup = {
  href: '/software-engineering/modernisation-cloud-data',
  label: 'Modernisation, Cloud & Data',
  summary: 'System integration, migration, cloud infrastructure and data engineering.',
  modernisation: 'modernisation',
  cloud: 'cloud-data',
} as const;

export function sectionHref(href: string, id: string) {
  return `${href}#${id}`;
}
