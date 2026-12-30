import { Cta, JsonLd, Section } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our work',
  description:
    'Live systems are demonstrated privately to protect operational data. Request a private demo of workflow automation, AI agents, web platforms, or internal tools.',
  path: '/our-work',
});

const categories = [
  'Workflow and document automation',
  'AI agent and receptionist workflows',
  'Web platforms and mobile apps',
  'Internal dashboards and operational tools',
] as const;

export default function OurWorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/our-work' },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 56px' }}>
        <div className="wrap">
          <h1 className="h1" style={{ marginTop: 0, maxWidth: '18ch' }}>
            See the work in a private demo
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '52ch' }}>
            Live systems are demonstrated privately to protect real operational data. Tell us
            which kind of system you want to see and we will arrange a walkthrough.
          </p>
          <div className="btn-row" style={{ marginTop: 34 }}>
            <Cta href="/contact">Request a private demo</Cta>
          </div>
        </div>
      </div>

      <Section labelledBy="demo-categories-heading">
        <h2 className="h2" id="demo-categories-heading">
          Private demo hub
        </h2>
        <ul className="offer-panels offer-panels--quad" style={{ listStyle: 'none', padding: 0 }}>
          {categories.map(category => (
            <li className="offer-panel" key={category}>
              <h3>{category}</h3>
              <p>Demonstrated privately. No client names, screens, or operational records are published here.</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="launches-heading">
        <h2 className="h2" id="launches-heading">
          In development and upcoming launches
        </h2>
        <article className="offer-panel">
          <p className="small">In delivery — launching Feb 2027</p>
          <h3>Health and wellbeing launch platform</h3>
          <p>
            Enterprise-grade web platform, mobile application, and integrated workflow for a
            commercial product launch.
          </p>
        </article>
      </Section>

      <Section labelledBy="internal-heading">
        <h2 className="h2" id="internal-heading">
          Products and internal engineering
        </h2>
        <p className="lead" style={{ maxWidth: '52ch' }}>
          Nuveni Technologies builds and runs its own internal operational tools and agents.
          Proprietary architecture stays private.
        </p>
      </Section>
    </>
  );
}
