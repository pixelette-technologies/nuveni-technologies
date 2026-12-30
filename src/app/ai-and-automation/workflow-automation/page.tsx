import { HeroStill } from '@/components/HeroStill';
import { Cta, FLink, JsonLd, Section } from '@/components/ui';
import { Layers, Shield } from '@/components/Icons';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { ANALYTICS_EVENTS, ANALYTICS_SURFACES, analyticsAttrs } from '@/lib/analytics';
import { pageMetadata } from '@/lib/seo';

import '../examples.css';
import { WorkflowExamples } from './WorkflowExamples';

const talk = analyticsAttrs(ANALYTICS_EVENTS.BOOK_CONVERSATION_CTA, {
  surface: ANALYTICS_SURFACES.CLOSING_CTA,
});

export const metadata = pageMetadata({
  title: 'Workflow Automation',
  description:
    'Connect your systems so your team can see what needs attention and act with the right information. We build workflows that use AI where it helps and keep important decisions with your team.',
  path: '/ai-and-automation/workflow-automation',
});

const partnerRows = [
  {
    title: 'Connect systems that hold different parts of the answer',
    body: 'Bring together the records, rules and tools your team needs to act.',
    icon: <NodesIcon />,
  },
  {
    title: 'Build in approvals and access limits',
    body: 'Agree what an agent can read or change, who approves important actions and what happens when information is missing.',
    icon: <Shield size={22} />,
  },
  {
    title: 'Test, launch and maintain the workflow',
    body: 'Test representative cases and exceptions, agree who owns the workflow after handover and offer ongoing support as systems and rules change.',
    icon: <Layers size={22} />,
    support: true,
  },
] as const;

export default function WorkflowAutomationPage() {
  return (
    <div className="wx">
      <JsonLd
        data={serviceSchema({
          name: 'Workflow Automation',
          description:
            'Workflows that connect the systems a team already uses, apply AI where it helps, and keep important decisions with the team.',
          path: '/ai-and-automation/workflow-automation',
          serviceType: 'Business process automation',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'AI & Automation', path: '/ai-and-automation' },
          { name: 'Workflow Automation', path: '/ai-and-automation/workflow-automation' },
        ])}
      />

      <div className="wx-hero">
        <div className="wrap hero-split hero-split--wide-viz">
          <div className="hero-split__copy">
            <h1 className="h1">Automate a business workflow</h1>
            <p className="lead">
              Document intake, triage, reconciliation, approvals, and connecting the tools your
              team already uses. We build workflows that use AI where it helps and keep important
              decisions with your team.
            </p>
            <div className="btn-row">
              <Cta href="/contact" analytics={talk}>
                Discuss a workflow
              </Cta>
              <Cta href="/our-work" variant="secondary">
                Request a private demo
              </Cta>
            </div>
          </div>
          <div className="hero-split__viz">
            <HeroStill src="/video/ai-hero-poster.webp" />
          </div>
        </div>
      </div>

      <Section labelledBy="examples-heading" className="wx-examples" flush>
        <WorkflowExamples />
        <p className="wx-more">
          <FLink href="/ai-and-automation/agentic-ai-multi-agent">Explore AI agents</FLink>
        </p>
      </Section>

      <section className="wx-split">
        <div className="wrap wx-split__grid">
          <section className="wx-partner" aria-labelledby="partner-heading">
            <h2 className="h2" id="partner-heading">
              When to bring in an engineering partner
            </h2>
            <ol className="wx-rows">
              {partnerRows.map(row => (
                <li className="wx-row" key={row.title}>
                  {row.icon}
                  <div>
                    <h3 className="h3">{row.title}</h3>
                    <p>
                      {row.body}
                      {'support' in row ? (
                        <>
                          {' '}
                          <FLink href="/security-and-support" plain>
                            Support &amp; Improvement
                          </FLink>
                        </>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="wx-demo" aria-labelledby="workflow-demo-heading">
            <h2 className="h2" id="workflow-demo-heading">
              Want to see a working workflow?
            </h2>
            <p className="body">
              Tell us which process you’d like to improve. In a private session, we can show you how
              a workflow handles the steps, approvals and exceptions.
            </p>
            <div className="btn-row">
              <Cta href="/our-work" analytics={talk}>
                Request a private demo
              </Cta>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function NodesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11l8-4M8 13l8 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
