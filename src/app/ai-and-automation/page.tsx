import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'AI & Automation',
  description:
    'We build AI agents and automate recurring work, connected to the systems you already use.',
  path: '/ai-and-automation',
});

const offers = [
  {
    id: 'workflow',
    title: 'Automate a business workflow',
    body: 'Process documents and requests, route work for review and move approved information between systems.',
    href: '/ai-and-automation/workflow-automation',
    link: 'Explore workflow automation',
  },
  {
    id: 'agent',
    title: 'Build an AI agent',
    body: 'Give an agent a defined task, access to approved tools and clear limits on what it can do. Include human approval where it matters.',
    href: '/ai-and-automation/agentic-ai-multi-agent',
    link: 'Explore AI agents',
  },
] as const;

export default function AiAutomationPage() {
  return (
    <div className="ai-pg">
      <JsonLd
        data={serviceSchema({
          name: 'AI & Automation',
          description:
            'AI agents and workflow automation, connected to the systems an organisation already uses.',
          path: '/ai-and-automation',
          serviceType: 'Artificial intelligence engineering',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'AI & Automation', path: '/ai-and-automation' },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 64px' }}>
        <div className="wrap">
          <div className="hero-split__copy">
            <h1 className="h1" style={{ marginTop: 0, maxWidth: '18ch' }}>
              AI for your workflows, products and platforms
            </h1>
            <p className="lead" style={{ marginTop: 24, maxWidth: '46ch' }}>
              We build AI agents and automate recurring work. We can connect to the systems you
              already use or build the software a new workflow needs.
            </p>
            <div className="btn-row" style={{ marginTop: 34 }}>
              <Cta href="/contact">Discuss an AI project</Cta>
              <Cta href="#what-we-build" variant="secondary">
                Explore what we build
              </Cta>
              <Cta href="/our-work" variant="secondary">
                Request a private demo
              </Cta>
            </div>
          </div>
        </div>
      </div>

      <Section id="what-we-build" labelledBy="what-we-build-heading">
        <h2 className="h2" id="what-we-build-heading">
          What we build
        </h2>
        <div className="ai-offers">
          {offers.map(offer => (
            <article className="ai-offer" key={offer.id} id={offer.id}>
              <h3 className="h3">{offer.title}</h3>
              <p className="body">{offer.body}</p>
              <p className="ai-offer__link">
                <FLink href={offer.href} wrap>
                  {offer.link}
                </FLink>
              </p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
