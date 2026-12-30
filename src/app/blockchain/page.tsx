import Link from 'next/link';

import { HeroVideo } from '@/components/HeroVideo';
import { Cta, Eyebrow, JsonLd, MediaSlot, SIZES } from '@/components/ui';
import { company } from '@/content/company';
import { caseStudies, publishedImage } from '@/content/work';
import { ANALYTICS_EVENTS, ANALYTICS_SURFACES, analyticsAttrs } from '@/lib/analytics';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import styles from './blockchain.module.css';

/*
 * Rebuilt 8 Dec 2026 from the approved blockchain mockup.
 *
 * One page. The five capability routes that used to hang off "Three ways
 * blockchain work arrives" are gone and redirect here:
 * /blockchain/tokenisation, /blockchain/wallets-digital-assets,
 * /blockchain/smart-contracts-dapps, /blockchain/integration,
 * /blockchain/protocol-engineering.
 *
 * The judgement essay, the chain FAQ and the old close are gone with them.
 * The film is the same file, in the same slot.
 */

const DESCRIPTION =
  'We build digital asset platforms, smart contracts and blockchain integrations. We’ll help you assess whether blockchain fits your project.';

export const metadata = pageMetadata({
  title: 'Blockchain engineering',
  description:
    'We build digital asset platforms, smart contracts and blockchain integrations. We’ll help you assess whether blockchain fits your project.',
  path: '/blockchain',
});

const BUILDS = [
  {
    title: 'Tokenisation and digital assets',
    body: 'Platforms for issuing and managing digital assets, with wallets and custody integrations where needed.',
  },
  {
    title: 'Smart contracts and applications',
    body: 'Smart contracts and applications for rules such as who can transfer an asset or when a payment is released.',
  },
  {
    title: 'Blockchain integrations and protocols',
    body: 'Connect existing apps and systems to blockchain networks, or build specialist infrastructure where needed.',
  },
] as const;

const WORK = [
  { slug: 'blockguard', label: 'Fractional asset tokenisation' },
  { slug: 'chysler', label: 'Fine art provenance' },
  { slug: 'diamond-nxt', label: 'Diamond provenance tracking' },
] as const;

export default function BlockchainPage() {
  const featured = WORK.flatMap(item => {
    const study = caseStudies.find(c => c.slug === item.slug);
    return study ? [{ ...item, study }] : [];
  });

  return (
    <div className={styles.page}>
      <JsonLd
        data={serviceSchema({
          name: 'Blockchain engineering',
          description: DESCRIPTION,
          path: '/blockchain',
          serviceType: 'Blockchain engineering',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blockchain', path: '/blockchain' },
        ])}
      />

      <div className={`hero-glow ${styles.hero}`}>
        <div className="wrap hero-split">
          <div className="hero-split__copy">
            <Eyebrow>Specialist blockchain engineering</Eyebrow>
            <h1 className="h1">
              Tokenisation and blockchain engineering since {company.incorporated}
            </h1>
            <p className="lead">{DESCRIPTION}</p>
            <div className={`btn-row ${styles.actions}`}>
              <Cta href="/contact">Discuss a blockchain project</Cta>
              <a className={styles.jump} href="#selected-work">
                See selected work
              </a>
            </div>
          </div>
          <div className={`hero-split__viz ${styles.film}`}>
            <HeroVideo
              height={720}
              poster="/video/blockchain-hero-poster.webp"
              src="/video/blockchain-hero.mp4"
              variant="wide"
              width={1280}
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="bc-build-heading" className={`wrap ${styles.section}`}>
        <h2 className="h2" id="bc-build-heading">
          What we build
        </h2>
        <ul className={styles.columns}>
          {BUILDS.map(item => (
            <li key={item.title}>
              <h3 className="h3">{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="selected-work-heading"
        className={`wrap ${styles.section} ${styles.workSection}`}
        id="selected-work"
      >
        <h2 className="h2" id="selected-work-heading">
          Selected blockchain work
        </h2>
        <ul className={styles.work}>
          {featured.map(({ slug, label, study }) => (
            <li key={slug}>
              <Link href={`/case-studies/${slug}`}>
                <MediaSlot
                  alt=""
                  label={study.imageLabel}
                  sizes={SIZES.grid3}
                  src={publishedImage(study)}
                />
                <span className={styles.caption}>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bc-close-heading" className={styles.close}>
        <div className={`wrap ${styles.closeInner}`}>
          <h2 className="h2" id="bc-close-heading">
            Have a blockchain project in mind?
          </h2>
          <Cta
            analytics={analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
              surface: ANALYTICS_SURFACES.CLOSING_CTA,
            })}
            href="/contact"
          >
            Discuss a blockchain project
          </Cta>
        </div>
      </section>
    </div>
  );
}
