import { HeroStill } from '@/components/HeroStill';
import { Cta, JsonLd } from '@/components/ui';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import styles from './support.module.css';
import { WorkflowChange, type WorkflowState } from './WorkflowChange';

/*
 * Support & Improvement. Rebuilt 7 Dec 2026 from the support brief.
 *
 * The hero uses a forest still of the support signal on the right.
 * Below it, one split: a single order panel that switches between the two
 * readings, and the support offer. The lifecycle timeline, responsibility
 * lists, archive links and repeated close are gone.
 *
 * The order panel is a fixed sample. It states no uptime, response time or
 * coverage hour. Those stay agreed per engagement.
 */

export const metadata = pageMetadata({
  title: 'Security & Support',
  description:
    'Optional ongoing support for live software, AI workflows and agents. We investigate issues, check AI quality after changes and plan improvements. Your team can run the system, or ask us to. Coverage, support hours and response arrangements are agreed before support begins.',
  path: '/security-and-support',
});

const EXAMPLE: readonly WorkflowState[] = [
  {
    id: 'changed',
    title: 'Current Situation',
    carrier: 'Collected by carrier',
    result: 'Flagged as late',
    tone: 'late',
    body: 'Operations is asked to chase an order already on the way.',
  },
  {
    id: 'retested',
    title: 'After retesting',
    carrier: 'Collected by carrier',
    result: 'In transit',
    tone: 'transit',
    body: 'The workflow was updated and retested with both in-transit and delayed orders.',
  },
];

const LOOK_AFTER = [
  {
    title: 'Keep live systems running',
    body: 'Investigate and fix issues within agreed support arrangements, and maintain the integrations and dependencies your system relies on.',
  },
  {
    title: 'Check AI quality after changes',
    body: 'Review agreed measures, investigate unexpected results and retest when data, models or connected tools change.',
  },
  {
    title: 'Plan improvements',
    body: 'Prioritise fixes and enhancements with you, from a recurring issue to the next release.',
  },
] as const;

const START = [
  {
    title: 'For systems we built',
    body: 'At handover, we agree what your team will operate and where you’d like ongoing help.',
  },
  {
    title: 'For systems already live',
    body: 'We review the system, its dependencies and known issues before agreeing what we can take on.',
  },
] as const;

export default function SupportPage() {
  return (
    <div className={styles.page}>
      <JsonLd
        data={serviceSchema({
          name: 'Security & Support',
          description:
            'Optional ongoing support for live software, AI workflows and agents: investigating issues, checking quality after changes, maintaining integrations and planning improvements.',
          path: '/security-and-support',
          serviceType: 'Support and improvement',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Security & Support', path: '/security-and-support' },
        ])}
      />

      <div className={`wrap hero-split hero-split--wide-viz ${styles.hero}`}>
        <div className="hero-split__copy">
          <h1 className="h1">Security and support for live systems</h1>
          <p className="lead" style={{ marginTop: 20 }}>
            Keep live software and workflows reliable, fast, and protected with monitoring,
            maintenance, access controls, and ongoing care.
          </p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Cta href="/contact">Discuss ongoing support</Cta>
          </div>
          <p className={styles.optional}>Run it with your team or ask us for ongoing support.</p>
        </div>
        <div className={`hero-split__viz ${styles.film}`}>
          <HeroStill src="/video/support-hero-poster.webp" />
          <p className="visually-hidden">
            A live product&apos;s signal is disturbed when an issue appears. Monitoring detects it,
            engineering intervention follows, the fix is released and verified, and the signal
            stabilises.
          </p>
        </div>
      </div>

      <section aria-labelledby="support-change-heading" className={`wrap ${styles.section}`}>
        <div className={styles.split}>
          <div>
            <h2 className="h2" id="support-change-heading">
              When workflow performance changes
            </h2>
            <hr aria-hidden className={styles.kickerRule} />
            <p className={styles.scenario}>
              A carrier changes how it reports shipment status. The workflow still runs, but it
              starts flagging orders that are already on the way.
            </p>
            <WorkflowChange states={EXAMPLE} />
          </div>

          <div className={styles.details}>
            <div className={styles.block}>
              <h2 className="h2">What we can look after</h2>
              <ul className={styles.rows}>
                {LOOK_AFTER.map(item => (
                  <li key={item.title}>
                    <h3 className="h4">{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className="h2">How support starts</h2>
              <ul className={styles.rows}>
                {START.map(item => (
                  <li key={item.title}>
                    <h3 className="h4">{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
              <div className={styles.block}>
                <h2 className="h2">Security and governance by design</h2>
                <ul className={styles.rows}>
                  <li>
                    <h3 className="h4">Access and encryption</h3>
                    <p>Role-based access controls and encryption for the systems we build and run.</p>
                  </li>
                  <li>
                    <h3 className="h4">Data protection and hosting</h3>
                    <p>Data protection and regional hosting options in the UK, Middle East, and US as required.</p>
                  </li>
                  <li>
                    <h3 className="h4">Human approval</h3>
                    <p>Clear human approval gates for sensitive actions, with documented handover.</p>
                  </li>
                </ul>
              </div>
              <p className={styles.agree}>
                Agree coverage, support hours and response arrangements before support begins.
              </p>
              <div className={styles.discuss}>
                <Cta href="/contact">Discuss ongoing support</Cta>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
