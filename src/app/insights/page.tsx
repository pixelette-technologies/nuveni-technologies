import Link from 'next/link';

import { FLink, JsonLd } from '@/components/ui';
import { publishedInsights } from '@/content/insights';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import './insights.css';

/*
 * Insights hub. Two published pieces, then the archive.
 * Hub summaries are the December review lines. Article standfirsts stay on
 * the articles. Covers are separate files, one per piece.
 */

export const metadata = pageMetadata({
  title: 'Insights',
  description:
    'Where an agent should act, where a person should review, and when simpler automation is enough. What we test before an AI system is ready for real work.',
  path: '/insights',
});

const STORIES = [
  {
    slug: 'where-ai-agents-should-work',
    category: 'AI & Automation',
    title: 'Where should AI agents actually work?',
    body: 'Where an agent should act, where a person should review, and when simpler automation is enough.',
    cta: 'Read the article',
  },
  {
    slug: 'how-we-evaluate-ai-systems',
    category: null,
    title: 'How we evaluate AI systems, and why we use pass or fail',
    body: 'What we test before an AI system is ready for real work.',
    cta: 'Read the methodology',
  },
] as const;

export default function InsightsPage() {
  const feature = storyBySlug('where-ai-agents-should-work');
  const method = storyBySlug('how-we-evaluate-ai-systems');

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ])}
      />

      <div className="insights-hub">
        <div className="wrap">
          <header className="insights-hub__mast">
            <h1 className="h1">Insights</h1>
            <hr className="insights-hub__rule" />
          </header>

          {feature ? (
            <article className="insights-story insights-feature" aria-labelledby="featured-heading">
              <StoryCopy story={feature} headingId="featured-heading" level="h2" />
              <Cover story={feature} />
            </article>
          ) : null}

          {method ? (
            <section className="insights-more" aria-labelledby="more-heading">
              <div className="insights-hub__band">
                <h2 className="insights-archive__title" id="more-heading">
                  More from Insights
                </h2>
                <hr className="insights-hub__rule" />
              </div>
              <article className="insights-story insights-story--media-left">
                <StoryCopy story={method} headingId="method-heading" level="h3" />
                <Cover story={method} />
              </article>
            </section>
          ) : null}

        </div>
      </div>
    </>
  );
}

type Story = Omit<(typeof STORIES)[number], 'title'> & {
  title: string;
  href: string;
  image: string;
  width: number;
  height: number;
};

function storyBySlug(slug: (typeof STORIES)[number]['slug']): Story | null {
  const copy = STORIES.find(item => item.slug === slug);
  const article = publishedInsights.find(item => item.slug === slug);
  if (!copy || !article?.cover) return null;
  return {
    ...copy,
    title: article.title,
    href: `/blog/${article.slug}`,
    image: article.cover.src,
    width: article.cover.width,
    height: article.cover.height,
  };
}

function StoryCopy({
  story,
  headingId,
  level,
}: {
  story: Story;
  headingId: string;
  level: 'h2' | 'h3';
}) {
  const Title = level;
  return (
    <div className="insights-story__copy">
      {story.category ? <p className="insights-hub__cat">{story.category}</p> : null}
      <Title className="h2 insights-story__title" id={headingId}>
        <Link href={story.href}>{story.title}</Link>
      </Title>
      <p className="body insights-story__summary">{story.body}</p>
      <p className="insights-story__cta">
        <FLink href={story.href}>{story.cta}</FLink>
      </p>
    </div>
  );
}

function Cover({ story }: { story: Story }) {
  return (
    <Link className="insights-story__cover" href={story.href} aria-label={story.title}>
      <img
        src={story.image}
        alt=""
        width={story.width}
        height={story.height}
      />
    </Link>
  );
}
