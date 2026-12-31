import Link from 'next/link';

import { ConnectedPathway } from '@/components/ConnectedPathway';
import { HeroPixels } from '@/components/HeroPixels/HeroPixels';
import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { SITE_URL } from '@/content/company';
import { publishedInsights } from '@/content/insights';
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

      <section className="hero-offer" aria-labelledby="home-hero-title">
        <div className="hero-offer__layout">
          <div className="hero-offer__copy">
            <h1 className="h1" id="home-hero-title">
              <span className="hero-offer__line">Technology built for real operations.</span>{' '}
              <span className="hero-offer__line">Software engineered to last.</span>
            </h1>
            <p className="lead">
              Bespoke software, AI-powered automation and connected digital systems that help
              businesses operate more efficiently, grow and serve their customers better.
            </p>
            <div className="btn-row">
              <Cta
                href="/contact"
                analytics={analyticsAttrs(ANALYTICS_EVENTS.HERO_PRIMARY_CTA, {
                  route: BUYER_ROUTES.AI_AUTOMATION,
                  surface: ANALYTICS_SURFACES.HOMEPAGE_HERO,
                })}
              >
                Discuss a project
              </Cta>
              <Cta
                href="#core-offer"
                variant="secondary"
                analytics={analyticsAttrs(ANALYTICS_EVENTS.HERO_SECONDARY_CTA, {
                  surface: ANALYTICS_SURFACES.HOMEPAGE_HERO,
                  detail: 'core-offer',
                })}
              >
                Explore our services
              </Cta>
            </div>
          </div>
          <ConnectedPathway />
        </div>
      </section>

      <Section id="core-offer" labelledBy="core-offer-heading">
        <h2 className="h2" id="core-offer-heading">
          Three ways we help
        </h2>
        <div className="offer-panels">
          {offers.map(offer => (
            <article className="offer-panel" key={offer.title}>
              {offer.title === 'AI & Automation' ? <HeroPixels compact /> : null}
              <h3>{offer.title}</h3>
              <p>{offer.body}</p>
              {offer.sublinks.length > 0 ? (
                <ul className="offer-panel__subs">
                  {offer.sublinks.map(item => (
                    <li key={item.href}>
                      <FLink href={item.href}>{item.label}</FLink>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="offer-panel__link">
                <FLink
                  href={offer.href}
                  analytics={analyticsAttrs(ANALYTICS_EVENTS.BUYER_TRIGGER_ROUTE, {
                    route: offer.route,
                    surface: ANALYTICS_SURFACES.HOMEPAGE_BUYER_TRIGGERS,
                  })}
                >
                  {offer.link}
                </FLink>
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="centre" labelledBy="centre-heading">
        <h2 className="h2" id="centre-heading">
          Your business, at the centre
        </h2>
        <p className="lead">
          We start by understanding what you want to achieve, then bring together strategic thinking
          and technical expertise to develop the right technology solution for your business.
        </p>
        <div className="offer-panels">
          {centre.map(item => (
            <article className="offer-panel" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <p className="offer-panel__link">
                <FLink href={item.href}>Read more</FLink>
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="how-we-work" labelledBy="how-we-work-heading" className="home-method">
        <h2 className="h2" id="how-we-work-heading">
          Discover, Deliver, Run
        </h2>
        <ol className="method-line">
          {stages.map(stage => (
            <li key={stage.name}>
              <h3>{stage.name}</h3>
              <p>{stage.body}</p>
              <p className="method-line__link">
                <FLink href={stage.href}>{stage.link}</FLink>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {publishedInsights.length > 0 ? (
        <Section id="latest-insights" labelledBy="insights-heading">
          <div className="home-insights__head">
            <h2 className="h2" id="insights-heading">
              Latest insights
            </h2>
            <FLink href="/insights">View all insights</FLink>
          </div>
          <div className="home-insights home-insights--grid">
            {publishedInsights.slice(0, 2).map(item => (
              <Link className="home-insights__card" href={`/blog/${item.slug}`} key={item.slug}>
                {item.cover ? (
                  <span className="home-insights__viz" aria-hidden>
                    <img
                      alt=""
                      height={item.cover.height}
                      src={item.cover.src}
                      width={item.cover.width}
                    />
                  </span>
                ) : null}
                <time dateTime={item.publishedOn}>{insightDate(item.publishedOn)}</time>
                <h3 className="home-insights__feature-title">{item.title}</h3>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <section className="home-close" aria-labelledby="contact-heading">
        <div className="home-close__mark" aria-hidden />
        <div className="wrap home-close__inner">
          <div>
            <h2 className="h2" id="contact-heading">
              Talk through your idea
            </h2>
            <p>Tell us what you want to automate, build or improve.</p>
          </div>
          <Cta
            href="/contact"
            analytics={analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
              route: BUYER_ROUTES.AI_AUTOMATION,
              surface: ANALYTICS_SURFACES.HOMEPAGE_CLOSE,
            })}
          >
            Discuss a project
          </Cta>
        </div>
      </section>
    </div>
  );
}
