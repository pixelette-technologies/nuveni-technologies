import { Cta, JsonLd } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import './about.css';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Nuveni Technologies is a UK software engineering and automation company built to solve real operational problems.',
  path: '/about',
});

const sections = [
  {
    title: 'Who we are',
    body: 'A UK-based software engineering and automation company built to solve real operational problems without consultancy bloat or unvetted freelancers.',
  },
  {
    title: 'How we are structured',
    body: 'UK-led commercial and programme oversight, backed by specialist engineering, QA, and security capability scaled to each project.',
  },
  {
    title: 'Our standards',
    body: 'Agreed scope and ownership upfront, human-in-the-loop controls on sensitive automation, regional data residency options, and documented handover.',
  },
  {
    title: 'Where we work',
    body: 'Supporting SMEs and founders across the UK, Middle East, and US.',
  },
] as const;

export default function AboutPage() {
  return (
    <div className="about">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <section className="about-intro" aria-labelledby="about-title">
        <div className="wrap">
          <h1 className="h1" id="about-title">
            About Nuveni Technologies
          </h1>
          <p className="lead">
            Technology built for real operations. Software engineered to last.
          </p>
          <div className="btn-row">
            <Cta href="/our-work">See our work</Cta>
            <Cta href="/contact" variant="secondary">
              Discuss a project
            </Cta>
          </div>
        </div>
      </section>

      <section className="about-work" aria-labelledby="about-work-title">
        <div className="wrap">
          <h2 className="h2" id="about-work-title">
            How we work with you
          </h2>
          <div className="about-questions">
            {sections.map(item => (
              <article className="offer-panel" key={item.title}>
                <h3 className="h3">{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
