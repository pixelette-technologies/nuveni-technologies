import { Cta, JsonLd, Section } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our work',
  description:
    'Live systems are demonstrated privately to protect operational data. Request a private demo when an approved demonstration is available.',
  path: '/our-work',
});

export default function OurWorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/our-work' },
        ])}
      />

      <div className="hero-glow" style={{ padding: '80px 0 56px' }}>
        <div className="wrap">
          <h1 className="h1" style={{ marginTop: 0, maxWidth: '18ch' }}>
            See the work in a private demo
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '52ch' }}>
            Demonstrations are available privately, where appropriate. Tell us what you want to see
            and we will arrange a walkthrough if an approved demonstration exists.
          </p>
          <div className="btn-row" style={{ marginTop: 34 }}>
            <Cta href="/contact?purpose=demo">Request a private demo</Cta>
          </div>
        </div>
      </div>

      <Section labelledBy="demo-hub-heading">
        <h2 className="h2" id="demo-hub-heading">
          Private demo hub
        </h2>
        <p className="lead" style={{ maxWidth: '52ch' }}>
          No client names, screens, or operational records are published here. Categories appear
          only when an approved demonstration is ready to show.
        </p>
      </Section>
    </>
  );
}
