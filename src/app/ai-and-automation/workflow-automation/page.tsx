import { HeroVideo } from '@/components/HeroVideo';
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
  title: 'Workflow automation and document processing',
  description:
    'AI-powered business process automation, intelligent document processing, intake, triage and approvals, with important decisions kept with your team.',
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
            'AI-powered business process automation, intelligent document processing, intake, triage and approvals.',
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
              AI-powered business process automation and intelligent document processing, covering
              intake, triage and approvals. We explain the outcome for your team and keep important
              decisions with them.
            </p>
            <div className="btn-row">
              <Cta href="/contact" analytics={talk}>
                Discuss a workflow
              </Cta>
            </div>
          </div>
          <div className="hero-split__viz">
            <HeroVideo
              height={720}
              poster="/video/ai-hero-poster.webp"
              src="/video/ai-hero.mp4"
              variant="wide"
              width={1280}
            />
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
