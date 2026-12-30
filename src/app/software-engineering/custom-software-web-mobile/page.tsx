import { HeroStill } from '@/components/HeroStill';
import { CapabilitySplit } from '@/components/engineering/CapabilitySplit';
import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { customSoftwareGroup } from '@/content/engineering-groups';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Custom Software, Web & Mobile',
  description:
    'Bespoke applications, SaaS, web platforms and mobile apps, with the testing, handover and support a release needs.',
  path: customSoftwareGroup.href,
});

export default function CustomSoftwareWebMobilePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Custom Software, Web & Mobile',
          description:
            'Bespoke business applications, subscription products, browser platforms and mobile applications.',
          path: customSoftwareGroup.href,
          serviceType: 'Custom software, web and mobile development',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Software Engineering', path: '/software-engineering' },
          { name: 'Custom Software, Web & Mobile', path: customSoftwareGroup.href },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 32px' }}>
        <div className="wrap">
          <h1 className="h1" style={{ maxWidth: '16ch' }}>
            Custom software, web and mobile
          </h1>
          <p className="lead" style={{ marginTop: 20 }}>
            Bespoke applications and subscription products, browser-based platforms, and mobile apps
            taken through the device needs and store release the product actually has.
          </p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Cta href="/contact">Discuss a software project</Cta>
            <Cta href="/software-engineering" variant="secondary">
              Software engineering
            </Cta>
          </div>
        </div>
      </div>

      <CapabilitySplit
        id={customSoftwareGroup.custom}
        title="Custom Software & SaaS"
        intro="From a blank sheet or an inherited codebase, we design and engineer products that move from specification to production. Not a prototype handed over with a wave."
        visual={
          <HeroStill src="/video/custom-software-hero-poster.webp" />
        }
        examples={[
          {
            title: 'A subscription product',
            body: 'Tenancy, entitlements, onboarding and the administration surface behind them, decided before the first customers arrive.',
          },
          {
            title: 'An internal platform',
            body: 'Scheduling, case handling, pricing or approvals that the business runs on and cannot buy off the shelf.',
          },
        ]}
      />

      <CapabilitySplit
        id={customSoftwareGroup.web}
        title="Web Platforms"
        intro="Customer portals, marketplaces, booking and workflow systems, internal tools, and the APIs behind them. A platform carries a process, not a brochure."
        visual={
          <HeroStill src="/video/web-platforms-hero-poster.webp" />
        }
        examples={[
          {
            title: 'A customer portal',
            body: 'Accounts, documents and requests, where a support call is a sign the screen did not finish the job.',
          },
          {
            title: 'Booking and scheduling',
            body: 'Availability, conflicts, cancellations and time zones, built as the product rather than added after the first demo.',
          },
          {
            title: 'The surface your team operates',
            body: 'Admin, reporting and the permissions model, so the platform can be run without calling an engineer for each change.',
          },
        ]}
      />

      <CapabilitySplit
        id={customSoftwareGroup.mobile}
        title="Mobile Applications"
        intro="Native iOS and Android where the product depends on the device, and cross-platform where both stores need the same screens and data. Store release is part of the build."
        visual={
          <img
            alt=""
            aria-hidden
            height={1024}
            sizes="(max-width: 860px) 92vw, 42vw"
            src="/hero/mobile-app-1240.webp"
            srcSet="/hero/mobile-app-820.webp 820w, /hero/mobile-app-1240.webp 1240w, /hero/mobile-app-1536.webp 1536w"
            style={{ display: 'block', width: '100%', height: 'auto' }}
            width={1536}
          />
        }
        examples={[
          {
            title: 'Native when the device matters',
            body: 'Platform behaviour, camera, biometrics, notifications or background work that a shared codebase would fight.',
          },
          {
            title: 'Cross-platform when parity matters',
            body: 'One codebase across both stores when the product is mostly screens, data and forms.',
          },
          {
            title: 'App-store release',
            body: 'Review requirements, privacy declarations, versioning and a staged rollout to people who cannot be forced to update.',
          },
        ]}
      />

      <Section labelledBy="cswm-close-heading">
        <h2 className="h2" id="cswm-close-heading">
          Testing, handover and support
        </h2>
        <p className="body" style={{ marginTop: 16 }}>
          Before launch we agree what to test: permissions, a representative journey and a release
          path someone can run again. Handover leaves the software, the decisions written down, the
          automated tests and that release path with the people who will operate it. That is usually
          your team.
        </p>
        <p className="body" style={{ marginTop: 16 }}>
          Where you want Nuveni to stay involved,{' '}
          <FLink href="/security-and-support" plain>
            Security &amp; Support
          </FLink>{' '}
          covers monitoring, investigation, retesting and improvement under an arrangement you agree.
        </p>
      </Section>
    </>
  );
}
