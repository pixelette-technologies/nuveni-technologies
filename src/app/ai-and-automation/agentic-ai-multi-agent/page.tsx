import { HeroPixels } from '@/components/HeroPixels/HeroPixels';
import { Cta, FLink, JsonLd } from '@/components/ui';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { ANALYTICS_EVENTS, ANALYTICS_SURFACES, analyticsAttrs } from '@/lib/analytics';
import { pageMetadata } from '@/lib/seo';

import '../examples.css';
import { Investigation } from './Investigation';

const talk = analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
  surface: ANALYTICS_SURFACES.CLOSING_CTA,
});

export const metadata = pageMetadata({
  title: 'AI Agents & Multi-Agent Systems',
  description:
    'We build agents that investigate issues across your systems, show what they found and hand decisions to the right person. Agentic AI is used where the next step depends on what is found. Approved records only, a person decides, and the agent makes no change until then.',
  path: '/ai-and-automation/agentic-ai-multi-agent',
});

export default function AiAgentsPage() {
  return (
    <div className="ax">
      <JsonLd
        data={serviceSchema({
          name: 'AI Agents & Multi-Agent Systems',
          description:
            'Agents that investigate issues across approved systems, show what they found and hand the decision to the right person. Agentic AI is used where the next step depends on what is found.',
          path: '/ai-and-automation/agentic-ai-multi-agent',
          serviceType: 'AI agent engineering',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'AI & Automation', path: '/ai-and-automation' },
          {
            name: 'AI Agents & Multi-Agent Systems',
            path: '/ai-and-automation/agentic-ai-multi-agent',
          },
        ])}
      />

      <div className="ax-hero">
        <div className="wrap">
          <h1 className="h1">
            AI agents that follow the <span className="ax-em">evidence</span>
          </h1>
          <p className="lead">
            Bounded, controlled agents with clear access limits, human approval checkpoints, and
            action logging. We build agents that investigate issues across your systems, show what
            they found and hand decisions to the right person.
          </p>
          <div className="offer-panel__pixels">
            <HeroPixels compact />
          </div>
          <div className="btn-row">
            <Cta href="/contact" analytics={talk}>
              Discuss an agent project
            </Cta>
            <Cta href="#investigation" variant="secondary">
              Explore the example
            </Cta>
          </div>
          <Investigation />
          <h2 className="ax-stay" id="control-heading">
            Your team stays in control
          </h2>
          <hr className="ax-stay__rule" />
        </div>
      </div>

      <section className="ax-end" aria-labelledby="tested-heading">
        <div className="wrap ax-end__grid">
          <div>
            <h2 className="h2" id="tested-heading">
              Tested before launch
            </h2>
            <p className="body">
              We test what the agent can access, where it must stop and when your team needs to step
              in.
            </p>
            <details className="ax-disc">
              <summary>
                What we test and hand over
                <Chevron />
              </summary>
              <div className="ax-disc__body">
                <p>
                  Before launch, we test the agent on examples from your work. We check what it can
                  access, what it’s allowed to do and when it needs to stop and ask your team.
                </p>
                <p>
                  At handover, we summarise what we tested, flag any remaining limitations and agree
                  who looks after the agent once it’s live.
                </p>
              </div>
            </details>
            <p className="ax-insight">
              <FLink href="/blog/where-ai-agents-should-work" plain>
                Where should AI agents actually work?
              </FLink>
            </p>
          </div>
          <div>
            <h2 className="h2" id="agent-demo-heading">
              Want to see a working agent?
            </h2>
            <p className="body">
              Tell us what your team needs to investigate. We’ll show you a relevant example in a
              private session.
            </p>
            <div className="btn-row">
              <Cta href="/our-work" analytics={talk}>
                Request a private demo
              </Cta>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Chevron() {
  return (
    <svg className="ax-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
