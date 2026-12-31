import Link from 'next/link';

import { HeroStill } from '@/components/HeroStill';
import styles from '@/components/engineering/engineering.module.css';
import { StartingPoint } from '@/components/engineering/StartingPoint';
import { ArrowRight, Cloud, Database, Mobile, Shield, Window } from '@/components/Icons';
import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Bespoke software, web and mobile development',
  description:
    'Build, improve and connect software, including bespoke business systems, web platforms, native iOS and Android apps, SaaS, API integration and legacy modernisation.',
  path: '/software-engineering',
});

export default function EngineeringPage() {
  return (
    <div>
      <JsonLd
        data={serviceSchema({
          name: 'Software engineering',
          description:
            'New products, the next release of an existing product, and the integrations that join systems a team already uses.',
          path: '/software-engineering',
          serviceType: 'Software engineering',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Software Engineering', path: '/software-engineering' },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 64px' }}>
        <div className="wrap hero-split hero-split--wide-viz">
          <div className="hero-split__copy">
            <h1 className="h1">Software built to last</h1>
            <p className="lead" style={{ marginTop: 24 }}>
              Build a new product, get an existing one ready for its next release or connect the
              systems your team relies on. We’ll help you decide what to keep, what to change and
              what to build.
            </p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Cta href="/contact">Discuss a software project</Cta>
              <Cta href="#starting-point" variant="secondary">
                Find your starting point
              </Cta>
            </div>
          </div>
          <div className="hero-split__viz">
            <HeroStill src="/video/engineering-hero-poster.webp" />
          </div>
        </div>
      </div>

      <StartingPoint />

      <Section id="ai-features" className={styles.anchor}>
        <div className={styles.featureSplit}>
          <section aria-labelledby="ai-features-heading">
            <h2 className="h2" id="ai-features-heading">
              Add AI features to your software
            </h2>
            <p className="body" style={{ marginTop: 16 }}>
              We can add AI to software your customers or staff already use, or build it into a new
              product. For example, a customer could ask what their support agreement covers inside
              your portal, see the clause behind the answer and contact your team if the available
              documents don’t answer the question.
            </p>
            <p className="body" style={{ marginTop: 16 }}>
              The answer uses only documents the customer is allowed to see, and it links to the
              passage it came from.
            </p>
            <p style={{ marginTop: 22 }}>
              <Cta href="/contact">Discuss an AI product feature</Cta>
            </p>
          </section>

          <section aria-labelledby="specialist-heading">
            <h2 className="h2" id="specialist-heading">
              Explore specialist capabilities
            </h2>
            <ul className={styles.specList}>
              {[
                {
                  href: '/software-engineering/custom-software-saas',
                  title: 'Bespoke business systems',
                  body: 'Software built around the way the business actually works.',
                  icon: <Database />,
                },
                {
                  href: '/software-engineering/web-platforms',
                  title: 'Web platforms',
                  body: 'Customer portals, workflow systems, and the APIs behind them.',
                  icon: <Window />,
                },
                {
                  href: '/software-engineering/mobile-applications',
                  title: 'Native iOS and Android',
                  body: 'Native mobile apps taken through store submission.',
                  icon: <Mobile />,
                },
                {
                  href: '/software-engineering/custom-software-saas',
                  title: 'SaaS and product engineering',
                  body: 'SaaS products and the engineering needed to take them through release.',
                  icon: <Database />,
                },
                {
                  href: '/software-engineering/modernisation-integration',
                  title: 'API and systems integration',
                  body: 'Connect the tools, data, and systems the team already relies on.',
                  icon: <Cloud />,
                },
                {
                  href: '/software-engineering/modernisation-integration',
                  title: 'Legacy modernisation',
                  body: 'Improve and replace ageing systems without stopping the work they support.',
                  icon: <Cloud />,
                },
                {
                  href: '/software-engineering/custom-software-saas',
                  title: 'Specialist product engineering',
                  body: 'Focused engineering for products that need more than a generic build.',
                  icon: <Window />,
                },
                {
                  href: '/software-engineering#handover',
                  title: 'Testing and handover support',
                  body: 'Tests, a release path, and a documented handover before launch.',
                  icon: <Shield />,
                },
              ].map(item => (
                <li key={item.title}>
                  <Link className={styles.spec} href={item.href}>
                    <span className={styles.icon}>{item.icon}</span>
                    <span>
                      <span className={styles.specTitle}>{item.title}</span>
                      <span className={styles.specBody}>{item.body}</span>
                    </span>
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Section>

      <Section id="handover" labelledBy="handover-heading">
        <h2 className="h2" id="handover-heading">
          Handover and ongoing support
        </h2>
        <p className="body" style={{ marginTop: 16 }}>
          Handover includes the software, the decisions written down, the tests and a release path.
          After launch, your team operates it. Where you want Nuveni to stay involved, Security
          &amp; Support covers monitoring, investigation, retesting and improvement. The
          arrangement, including what you own and how we respond, is agreed with you.
        </p>
        <div className={styles.handoverActions}>
          <FLink href="/security-and-support">Security &amp; Support</FLink>
        </div>
      </Section>
    </div>
  );
}
