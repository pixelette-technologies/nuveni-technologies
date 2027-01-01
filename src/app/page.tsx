import Link from 'next/link';

import { ConnectedPathway } from '@/components/ConnectedPathway';
import { HomeMethod } from '@/components/HomeMethod';
import { HomeWorkStack } from '@/components/HomeWorkStack';
import { JsonLd } from '@/components/ui';
import { SITE_URL } from '@/content/company';
import { publishedInsights } from '@/content/insights';
import {
  displayCardCta,
  displayKicker,
  homepageCaseStudies,
} from '@/content/work';
import {
  ANALYTICS_EVENTS,
  ANALYTICS_SURFACES,
  BUYER_ROUTES,
  analyticsAttrs,
} from '@/lib/analytics';
import { homepageServiceSchema } from '@/lib/schema';
import { homepageMetadata } from '@/lib/seo';

export const metadata = homepageMetadata();

const offers = [
  {
    title: 'Software Engineering',
    body: 'Build, improve and connect software, applications and digital platforms. Focus on bespoke business systems, web platforms, mobile apps, SaaS, integration and modernisation.',
    href: '/software-engineering',
    link: 'Software Engineering',
    route: BUYER_ROUTES.BUILD_SOFTWARE,
    sublinks: [],
  },
  {
    title: 'AI & Automation',
    body: 'Transform business processes through AI-powered automation, intelligent document processing and controlled AI agents.',
    href: '/ai-and-automation',
    link: 'AI & Automation',
    route: BUYER_ROUTES.AI_AUTOMATION,
    sublinks: [
      { href: '/ai-and-automation/workflow-automation', label: 'Automate a business workflow' },
      { href: '/ai-and-automation/agentic-ai-multi-agent', label: 'Build an AI agent' },
    ],
  },
  {
    title: 'Security & Support',
    body: 'Keep technology protected, reliable and performing effectively. Focus on software maintenance, monitoring, quality improvements, security and ongoing care.',
    href: '/security-and-support',
    link: 'Security & Support',
    route: BUYER_ROUTES.RUN_IMPROVE,
    sublinks: [],
  },
] as const;

const centre = [
  {
    title: 'Improve your business performance',
    body: 'Make better use of technology, software and AI to increase productivity, improve processes and support growth.',
    href: '/ai-and-automation',
  },
  {
    title: 'Get more from your existing technology',
    body: 'Improve, connect and modernise the systems your business already depends on.',
    href: '/software-engineering',
  },
  {
    title: 'Build something new',
    body: 'Develop software, mobile applications, digital products and AI-enabled solutions.',
    href: '/software-engineering',
  },
] as const;

const stages = [
  {
    name: 'Discover',
    body: 'Understand the business problem, explore the options and agree the right solution and scope.',
    href: '/how-we-work',
    link: 'How we work',
  },
  {
    name: 'Deliver',
    body: 'Design, build, connect and test securely, with agreed outcomes before launch.',
    href: '/how-we-work#deliver',
    link: 'See how we deliver',
  },
  {
    name: 'Run',
    body: 'Keep technology effective, reliable and secure through agreed support and ongoing improvement.',
    href: '/security-and-support',
    link: 'Explore ongoing support',
  },
] as const;

function insightDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function HomePage() {
  return (
    <div className="home">
      <link rel="canonical" href={`${SITE_URL}/`} />
      <JsonLd data={homepageServiceSchema()} />

      <section className="hero" aria-labelledby="home-hero-title">
        <div className="hero__layout">
          <div className="hero__copy">
            <h1 id="home-hero-title">
              <span>Technology built for real operations.</span>
              <span>Software engineered to last.</span>
            </h1>
            <p className="lead">
              Bespoke software, AI-powered automation and connected digital systems that help
              businesses operate more efficiently, grow and serve their customers better.
            </p>
            <div className="btn-row">
              <Link
                className="btn"
                href="/contact"
                {...analyticsAttrs(ANALYTICS_EVENTS.HERO_PRIMARY_CTA, {
                  route: BUYER_ROUTES.AI_AUTOMATION,
                  surface: ANALYTICS_SURFACES.HOMEPAGE_HERO,
                })}
              >
                Discuss a project
              </Link>
              <a
                className="btn2"
                href="#core-offer"
                {...analyticsAttrs(ANALYTICS_EVENTS.HERO_SECONDARY_CTA, {
                  surface: ANALYTICS_SURFACES.HOMEPAGE_HERO,
                  detail: 'core-offer',
                })}
              >
                Explore our services
              </a>
            </div>
          </div>
          <ConnectedPathway />
        </div>
      </section>

      <section className="sec offers" id="core-offer" aria-labelledby="core-offer-heading">
        <div className="wrap">
          <h2 id="core-offer-heading">Three ways we help</h2>
          <div className="offer-list">
            {offers.map(offer => (
              <article className="offer" key={offer.title}>
                <h3>{offer.title}</h3>
                <div>
                  <p>{offer.body}</p>
                  {offer.sublinks.length > 0 ? (
                    <ul className="subs">
                      {offer.sublinks.map(item => (
                        <li key={item.href}>
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <Link
                  className="offer__go"
                  href={offer.href}
                  {...analyticsAttrs(ANALYTICS_EVENTS.BUYER_TRIGGER_ROUTE, {
                    route: offer.route,
                    surface: ANALYTICS_SURFACES.HOMEPAGE_BUYER_TRIGGERS,
                  })}
                >
                  {offer.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec centre" id="centre" aria-labelledby="centre-heading">
        <div className="wrap">
          <h2 id="centre-heading">Your business, at the centre</h2>
          <p className="lead">
            We start by understanding what you want to achieve, then bring together strategic
            thinking and technical expertise to develop the right technology solution for your
            business.
          </p>
          <div className="centre-grid">
            {centre.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Link href={item.href}>Read more</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec work" id="selected-work" aria-labelledby="work-heading">
        <div className="wrap work__intro">
          <h2 id="work-heading">Selected work, and the engineering behind it</h2>
          <p>Products and systems engineered across software, AI and connected platforms.</p>
        </div>
        <HomeWorkStack
          studies={homepageCaseStudies.map(cs => ({
            slug: cs.slug,
            kicker: displayKicker(cs),
            title: cs.title,
            summary: cs.summary,
            cta: displayCardCta(cs),
            href: `/case-studies/${cs.slug}`,
          }))}
        />
        <div className="wrap work__more">
          <Link className="btn2" href="/case-studies">
            View all case studies
          </Link>
        </div>
      </section>

      <section className="method" id="how-we-work" aria-labelledby="how-we-work-heading">
        <HomeMethod stages={stages} />
      </section>

      {publishedInsights.length > 0 ? (
        <section className="sec" id="latest-insights" aria-labelledby="insights-heading">
          <div className="wrap">
            <div className="insights-head">
              <h2 id="insights-heading">Latest insights</h2>
              <Link href="/insights">View all insights</Link>
            </div>
            <div className="insight-grid">
              {publishedInsights.slice(0, 2).map(item => (
                <Link className="insight" href={`/blog/${item.slug}`} key={item.slug}>
                  {item.cover ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      alt=""
                      height={item.cover.height}
                      src={item.cover.src}
                      width={item.cover.width}
                    />
                  ) : null}
                  <time dateTime={item.publishedOn}>{insightDate(item.publishedOn)}</time>
                  <h3>{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
