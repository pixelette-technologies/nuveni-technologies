import { Cta, Faqs, JsonLd, Section } from '@/components/ui';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Assurance boundary',
  description:
    'Nuveni Technologies engineers the system. We do not issue certificates, and we do not assess our own work.',
  path: '/assurance',
});

const faqs = [
  {
    q: 'Does Nuveni Technologies issue certificates?',
    a: 'No. We do not issue a certificate and we do not make a certification decision. Independent assessment stays independent of the team that builds the system.',
  },
  {
    q: 'Can the team that built a system also sign it off?',
    a: 'Not here. A team that writes a system and then signs off that the system is safe has produced a marketing document, not an assurance opinion. We will say that on the first conversation.',
  },
  {
    q: 'Where do I start if I want something built?',
    a: 'Start with the workflow or the software project. Assurance of that work, if you need it, is arranged separately and is not a condition of the build.',
  },
];

export default function AssurancePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Assurance', path: '/assurance' },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      <div className="hero-glow" style={{ padding: '80px 0 56px' }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h1 className="h1">We do not assess our own work</h1>
          <p className="lead" style={{ marginTop: 24 }}>
            Nuveni Technologies engineers the workflow or the product. We do not issue
            certificates, and we do not grade the system we just built.
          </p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Cta href="/contact">Discuss a project</Cta>
            <Cta href="/ai-and-automation" variant="secondary">
              Explore AI &amp; Automation
            </Cta>
          </div>
        </div>
      </div>

      <Section labelledBy="boundary-heading">
        <h2 className="h2" id="boundary-heading">
          What we will and will not say
        </h2>
        <p className="body" style={{ maxWidth: '68ch' }}>
          We can describe what we built, how it was tested, and what your team operates after
          handover. A formal assurance opinion, if you need one, comes from an independent assessor.
          Buying a build from us does not require you to buy anything else, and we will confirm that
          in writing if a procurement team asks.
        </p>
      </Section>

      <Section labelledBy="faq-heading">
        <h2 className="h2" id="faq-heading">
          Questions worth answering
        </h2>
        <Faqs items={faqs} />
      </Section>
    </>
  );
}
