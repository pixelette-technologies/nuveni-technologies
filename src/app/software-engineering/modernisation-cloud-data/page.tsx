import { HeroStill } from '@/components/HeroStill';
import { CapabilitySplit } from '@/components/engineering/CapabilitySplit';
import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { modernisationGroup } from '@/content/engineering-groups';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Modernisation, Cloud & Data',
  description:
    'What to keep, replace or connect, where the system runs, and how information moves so a team can operate it.',
  path: modernisationGroup.href,
});

export default function ModernisationCloudDataPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Modernisation, Cloud & Data',
          description:
            'Modernisation and integration of inherited systems, plus the cloud and data engineering a team needs to operate them.',
          path: modernisationGroup.href,
          serviceType: 'Modernisation, cloud and data engineering',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Software Engineering', path: '/software-engineering' },
          { name: 'Modernisation, Cloud & Data', path: modernisationGroup.href },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 32px' }}>
        <div className="wrap">
          <h1 className="h1" style={{ maxWidth: '16ch' }}>
            Modernisation, cloud and data
          </h1>
          <p className="lead" style={{ marginTop: 20 }}>
            What to keep, replace or connect, including a migration or a stalled build. Where the
            system runs, how information moves, and what your team needs in order to operate it.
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
        id={modernisationGroup.modernisation}
        title="Modernisation & Integration"
        intro="The work usually starts with an assessment of what you have, because the expensive decision is the one taken before anybody looked. That covers what to keep, what to replace and what to connect."
        visual={
          <HeroStill src="/video/modernisation-hero-poster.webp" />
        }
        examples={[
          {
            title: 'A stalled or inherited build',
            body: 'An assessment of the architecture, the code and the delivery risk before more money goes into it.',
          },
          {
            title: 'Replacement while the current system stays live',
            body: 'Capabilities move across one at a time, and each step is one you can stop at.',
          },
          {
            title: 'A migration you can check',
            body: 'Mapping and a comparison against the source before anything is cut over, so a loss is found rather than assumed away.',
          },
        ]}
      />

      <CapabilitySplit
        id={modernisationGroup.cloud}
        title="Cloud & Data Engineering"
        intro="Where the system runs, and what moves through it. Environments and deployment on one side. Pipelines, APIs and the systems of record on the other."
        visual={
          <HeroStill src="/video/cloud-data-hero-poster.webp" />
        }
        examples={[
          {
            title: 'A release path the team can run',
            body: 'Development, staging and production defined so an environment can be recreated, with a rollback that has been tried.',
          },
          {
            title: 'Information that moves on its own',
            body: 'A pipeline from the system that creates a record to the one that uses it, with a visible failure when a load does nothing.',
          },
          {
            title: 'A figure you can trace',
            body: 'Integration into CRM, ERP or finance, with a record of which source a number came from.',
          },
        ]}
      />

      <Section labelledBy="mcd-close-heading">
        <h2 className="h2" id="mcd-close-heading">
          Testing, handover and support
        </h2>
        <p className="body" style={{ marginTop: 16 }}>
          A change is checked against the source before cutover, and against the release path the
          team will actually run. Handover says what was kept, what was replaced, how information
          moves, and what your team needs in order to operate it.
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
