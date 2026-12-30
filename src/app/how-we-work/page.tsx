import { Cta, Eyebrow, FLink, JsonLd } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

import './how.css';

/*
 * Shared process for Software Engineering and AI & Automation.
 * Replaces /ai-and-automation/value-discovery, which redirects here.
 *
 * The hero is the process photograph. The sample review still uses the
 * illustrative booking screen, which is an example of the work, not the hero.
 */

export const metadata = pageMetadata({
  title: 'How we work',
  description:
    'We help you decide what to build, review working software with you as it takes shape, and test it before launch.',
  path: '/how-we-work',
});

const discovery = {
  title: 'Agree what’s worth building',
  body: 'A clear brief may only need a scoping conversation before we can prepare a proposal. Where questions remain about users, systems, data or feasibility, we agree what to investigate and how much work that needs.',
} as const;

const delivery = {
  title: 'See the work take shape',
  body: 'Review working software with us as it takes shape, make decisions on key details and test it against what we agreed. Before launch, we agree the release plan, what we’ll hand over and who will look after the live system.',
} as const;

const discoveryRows = [
  { label: 'Goal', value: 'Let customers book online' },
  { label: 'First release', value: 'Live availability, online booking and confirmation' },
  { label: 'Decision made', value: 'Use the existing scheduling system for availability' },
  { label: 'Success check', value: 'Customers can only book slots that are still available' },
] as const;

const reviewRows = [
  { label: 'Ready to review', value: 'Choose a slot and confirm a booking' },
  { label: 'Decision needed', value: 'How late can customers cancel online?' },
  { label: 'Next check', value: 'Test what happens when two customers try to book the same slot' },
] as const;

const milestones = ['Review the build', 'Test together', 'Launch and hand over'] as const;

const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'] as const;

export default function HowWeWorkPage() {
  return (
    <div className="hww">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'How we work', path: '/how-we-work' },
        ])}
      />

      <section className="hww-hero" aria-labelledby="hww-title">
        <div className="wrap hww-hero__grid">
          <div className="hww-hero__copy">
            <Eyebrow>How we work</Eyebrow>
            <h1 className="h1" id="hww-title">
              From first conversation to launch
            </h1>
            <p className="lead">
              We help you decide what to build, review working software with you as it takes
              shape, and test it before launch.
            </p>
            <div className="btn-row">
              <Cta href="/contact">Discuss your project</Cta>
            </div>
          </div>
          <figure className="hww-hero__shot">
            <img
              src="/how-we-work/process.jpg"
              alt="Three forest tiles labelled Discover, Deliver and Run, joined in a row by arrows."
              width={1024}
              height={621}
            />
          </figure>
        </div>
      </section>

      <section className="hww-block" aria-labelledby="hww-discover-title">
        <div className="wrap hww-split">
          <div className="hww-copy">
            <Eyebrow>Discover</Eyebrow>
            <h2 className="h2" id="hww-discover-title">
              {discovery.title}
            </h2>
            <p className="body">{discovery.body}</p>
          </div>
          <aside className="hww-panel" aria-labelledby="hww-outcome-title">
            <h3 id="hww-outcome-title">Example discovery outcome</h3>
            <dl className="hww-rows">
              {discoveryRows.map(row => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="hww-decision" aria-label="Decision point">
        <p>Review the scope, cost and delivery plan before deciding whether to go ahead.</p>
      </section>

      <section className="hww-block hww-deliver" id="deliver" aria-labelledby="hww-deliver-title">
        <div className="wrap">
          <div className="hww-split">
            <div className="hww-copy">
              <Eyebrow>Deliver</Eyebrow>
              <h2 className="h2" id="hww-deliver-title">
                {delivery.title}
              </h2>
              <p className="body">{delivery.body}</p>
            </div>
            <aside className="hww-panel" aria-labelledby="hww-review-title">
              <h3 id="hww-review-title">Sample client review</h3>
              <BookingScreen compact />
              <dl className="hww-rows hww-rows--review">
                {reviewRows.map(row => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <ol className="hww-milestones">
            {milestones.map(step => (
              <li key={step}>
                <span className="hww-milestones__mark" aria-hidden />
                {step}
              </li>
            ))}
          </ol>

          <div className="hww-close">
            <FLink href="/security-and-support">Optional support after launch</FLink>
            <Cta href="/contact">Discuss your project</Cta>
          </div>
        </div>
      </section>
    </div>
  );
}

function BookingScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'hww-screen hww-screen--compact' : 'hww-screen'} aria-hidden>
      <div className="hww-screen__bar">
        <strong>Riverside Studio</strong>
        <span>Book</span>
        <span>Classes</span>
        <span>About</span>
      </div>
      <p className="hww-screen__title">Book a session</p>
      <div className="hww-screen__fields">
        <label>
          <span>Choose a date</span>
          <b>
            <CalendarIcon />
            Tue 14 Jan
            <ChevronIcon />
          </b>
        </label>
        <div>
          <span>Choose a time</span>
          <div className="hww-times">
            {times.map(time => (
              <span className={time === '15:00' ? 'is-selected' : undefined} key={time}>
                {time}
              </span>
            ))}
          </div>
        </div>
      </div>
      <span className="hww-screen__action">Book this slot</span>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <rect x="1.5" y="2.5" width="13" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M1.5 6.5h13M5 1.5v2.5M11 1.5v2.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
