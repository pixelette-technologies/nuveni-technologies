import { Cta, JsonLd } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import './about.css';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Nuveni Technologies is a UK-led technology solutions company combining strategic business expertise with software engineering, AI and automation.',
  path: '/about',
});

const sections = [
  {
    title: 'Who we are',
    body: 'Nuveni Technologies is a UK-led technology solutions company combining strategic business expertise with software engineering, AI and automation. We help organisations identify worthwhile technology opportunities and deliver dependable solutions that support their objectives.',
  },
  {
    title: 'How we work',
    body: 'Accountable leadership and appropriate specialist engineering, quality and security capability scaled to each project. We combine business understanding and technical implementation.',
  },
  {
    title: 'Our standards',
    body: 'Clear scope, appropriate human oversight, secure delivery and documented handover.',
  },
  {
    title: 'Where we work',
    body: 'UK-led, supporting organisations wherever project scope and delivery arrangements are appropriate.',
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
