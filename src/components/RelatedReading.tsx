import Link from 'next/link';

import { Section, SectionHead } from '@/components/ui';

export type RelatedReadingItem = {
  href: string;
  label: string;
};

/** Ordinary server-rendered links: present in the HTML without client JS. */
export function RelatedReading({ items }: { items: readonly RelatedReadingItem[] }) {
  if (items.length === 0) return null;

  return (
    <Section labelledBy="related-reading-heading" tight style={{ background: 'var(--brand-tint)' }}>
      <SectionHead
        eyebrow="From the archive"
        id="related-reading-heading"
        title="Related technical reading"
        level={3}
      />
      <ul style={{ marginTop: 20 }}>
        {items.map(item => (
          <li key={item.href} style={{ marginTop: 12 }}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <p className="small" style={{ marginTop: 20 }}>
        Historical articles are retained for reference and may not reflect current guidance.
      </p>
    </Section>
  );
}
