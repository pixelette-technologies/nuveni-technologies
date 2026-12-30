import Link from 'next/link';

import { ClosingCta } from '@/components/sections';
import { Cta, Eyebrow, JsonLd, Section, SectionHead } from '@/components/ui';
import { breadcrumbSchema, itemListSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'AI engineering services',
  description:
    'Five routes from the engineers who build the rest of your system: How we work, Data & Integration, Production AI, Evaluation, and Support & Run.',
  path: '/ai-and-automation/services',
});

const primary = [
  {
    n: '04',
    title: 'Support & Run',
    href: '/ai-and-automation/support-and-run',
    body: 'Continuous evaluation against acceptance thresholds, drift and regression detection, incident response with defined severities, model and prompt version control, inference cost management, and a quarterly improvement cycle.',
    meta: ['Monthly retainer', 'Scoped per production system', 'Extends an existing build'],
    linkLabel: 'The run contract',
  },
];

const secondary = [
  {
    n: '01',
    title: 'How we work',
    href: '/how-we-work',
    body: 'Agree what is worth building, then review working software as it takes shape. A clear brief can move to a proposal.',
    meta: 'Discover, then deliver',
  },
  {
    n: '02',
    title: 'Data & Integration',
    href: '/ai-and-automation/data-and-integration',
    body: 'The enabling layer named as the top barrier by KPMG, Deloitte and the UK government alike. Access, entitlements, context, observability.',
    meta: 'Fixed-scope phases',
  },
  {
    n: '03',
    title: 'Production AI Systems',
    href: '/ai-and-automation/production-ai-systems',
    body: 'The build, with the workflow redesigned around it. Agentic patterns only where the task genuinely needs planning and tool use.',
    meta: 'Outcome-linked where evidenced',
  },
  {
    n: '05',
    title: 'Evaluation & Observability',
    href: '/ai-and-automation/evaluation-and-observability',
    body: 'Test sets, regression checks and monitoring, so output quality moving is something you detect rather than something your users report.',
    meta: 'Built into every engagement',
  },
];

const stack = [
  { label: 'Python', body: 'PyTorch, LangGraph, FastAPI' },
  { label: 'TypeScript', body: 'Next.js, Node, React' },
  { label: 'Cloud', body: 'AWS, Azure, GCP, Kubernetes' },
  { label: 'Distributed', body: 'Cryptographic and high-assurance systems' },
];

export default function AiServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'AI & Automation', path: '/ai-and-automation' },
          { name: 'Services', path: '/ai-and-automation/services' },
        ])}
      />
      {/*
        The five services as an ordered list, added 2026-09-15. This page is the
        AI section's index and was the odd one out against its own siblings:
        every other service page pairs serviceSchema with breadcrumbSchema and a
        FAQ, while this one emitted a breadcrumb alone.

        ItemList RATHER THAN hasOfferCatalog, which is what an external audit
        proposed. An OfferCatalog wants structured prices, and the prices on this
        page are display prose — "From £1,500 / month" sits inside a `meta`
        string array next to "Monthly retainer" and "Extends an existing build".
        Building Offers would mean parsing a figure out of a label written for a
        human, and then asserting a price shape — currency, unit, validity — that
        no register here has cleared. The real prices are published with their
        inclusions on the pages this list points at, which is where a buyer and a
        crawler should both read them.

        So: structure, no invented commercial claims. Five entries, every URL a
        page that exists.
      */}
      <JsonLd
        data={itemListSchema(
          [...primary, ...secondary].map(service => ({
            name: service.title,
            path: service.href,
          })),
        )}
      />

      <div className="hero-glow" style={{ padding: '80px 0 64px' }}>
        <div className="wrap">
          <Eyebrow>AI engineering</Eyebrow>
          <h1 className="h1" style={{ marginTop: 24, maxWidth: '22ch' }}>
            Measure it, make it reachable, build it, then keep it working
          </h1>
          <p className="lead" style={{ marginTop: 24 }}>
            {/* "Five", not the board's "Four". The board numbers only 01-04 and
                omits Evaluation & Observability, but its own later copy says
                "the five services above" and "which of the five you need", and
                boards 04 and 20 both say "Five things we do". Five is correct
                and is what the build ships. */}
            Five services delivered by the same engineers who build the rest of your system. We do
            not assess our own work. If you are here for a conventional build instead, that lives
            under Engineering.
          </p>
          <div className="btn-row" style={{ marginTop: 34 }}>
            <Cta href="/contact">Discuss a project</Cta>
            <Cta href="/software-engineering" variant="secondary">
              Engineering
            </Cta>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------- the five */}
      <Section labelledBy="services-heading">
        <h2 className="visually-hidden-heading" id="services-heading">
          AI engineering services
        </h2>

        <div className="grid grid-2">
          {primary.map(s => (
            <Link key={s.href} href={s.href} className="card service-card">
              <span className="step__n">{s.n}</span>
              <h3 className="h3">{s.title}</h3>
              <p className="body" style={{ marginTop: 12, fontSize: 15 }}>
                {s.body}
              </p>
              <div style={{ flexGrow: 1 }} />
              <div className="pill-row" style={{ marginTop: 22 }}>
                {s.meta.map(m => (
                  <span className="pill" key={m}>
                    {m}
                  </span>
                ))}
              </div>
              <p className="flink" style={{ marginTop: 16, color: 'var(--brand)' }}>
                {s.linkLabel} →
              </p>
            </Link>
          ))}

        </div>

        <div className="grid grid-4" style={{ marginTop: 18 }}>
          {secondary.map(s => (
            <Link key={s.href} href={s.href} className="card service-card">
              <span className="step__n">{s.n}</span>
              <h3 className="h4">{s.title}</h3>
              <p className="body" style={{ marginTop: 10, fontSize: 14.5 }}>
                {s.body}
              </p>
              <div style={{ flexGrow: 1 }} />
              <p className="small" style={{ marginTop: 16, color: 'var(--brand)', fontWeight: 500 }}>
                {s.meta}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------ other half */}
      <Section labelledBy="other-half-heading" style={{ background: 'var(--brand-tint)' }}>
        <div className="grid grid-2" style={{ gap: 56, alignItems: 'start' }}>
          <div>
            <SectionHead
              eyebrow="The other half of the business"
              id="other-half-heading"
              title="Software engineering is a door of its own, not a footnote"
            />
            <p className="body" style={{ marginTop: 20 }}>
              Web platforms, mobile applications, custom software and integration are still the larger
              part of what we deliver, and they have their own page, their own commercial models and
              their own proof.
            </p>
            <p className="body" style={{ marginTop: 16 }}>
              The AI practice grew out of that work. It is also what makes the five services above
              deliverable rather than theoretical.
            </p>
            <div style={{ marginTop: 28 }}>
              <Cta href="/software-engineering" variant="secondary">
                Go to Engineering
              </Cta>
            </div>
          </div>

          <div className="grid" style={{ gap: 12 }}>
            {stack.map(item => (
              <div className="tile" key={item.label}>
                <b style={{ fontSize: 15, fontFamily: 'var(--sans)' }}>{item.label}</b>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ClosingCta title="Not sure which of the five you need?">
        Start with a conversation and we will recommend only the work your requirements justify.
      </ClosingCta>
    </>
  );
}
