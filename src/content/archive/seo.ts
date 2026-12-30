/**
 * Search-result metadata for archive articles whose rankings make the rewrite
 * worthwhile (2026-10-29 audit, section 07). The original headline, standfirst
 * and migrated body remain untouched. `modifiedOn` records this real metadata
 * revision for Article schema and sitemap lastmod; it is not a freshness bump.
 */
export type ArchiveSeo = {
  title: string;
  description?: string;
  modifiedOn: '2026-10-29';
};

export const ARCHIVE_SEO: Record<string, ArchiveSeo> = {
  'best-ai-chatbot-development-services-company': {
    title: 'Chatbot Development Services',
    description:
      'Compare chatbot development services and providers, with practical guidance on features, integrations, pricing and choosing the right partner.',
    modifiedOn: '2026-10-29',
  },
  'use-ai-in-transportation': {
    title: 'AI in Transportation',
    modifiedOn: '2026-10-29',
  },
  'enterprise-blockchain-solutions-reshape-business': {
    title: 'Enterprise Blockchain Solutions',
    description:
      'Explore enterprise blockchain solutions by industry, including integration, compliance, scalability and practical uses across business operations.',
    modifiedOn: '2026-10-29',
  },
  'cryptocurrency-exchange-development-features-costs-and-tips': {
    title: 'Cryptocurrency Exchange Development',
    description:
      'Plan cryptocurrency exchange development with a practical guide to core features, security, architecture, costs and common delivery mistakes.',
    modifiedOn: '2026-10-29',
  },
  'beginners-guide-to-cryptocurrency-wallet-development': {
    title: 'Crypto Wallet App Development',
    description:
      'Learn how crypto wallet app development works, from keys and recovery to security, transactions and the choices behind a reliable first wallet.',
    modifiedOn: '2026-10-29',
  },
  'what-is-enterprise-conversational-ai-guide-a-non-technical-guide': {
    title: 'Enterprise Conversational AI',
    description:
      'Learn what enterprise conversational AI is, how it works, where it fits and what to consider before deploying it across your organisation safely.',
    modifiedOn: '2026-10-29',
  },
  'top-tools-to-develop-a-scalable-supply-chain-intelligence-platform': {
    title: 'Supply Chain Intelligence Software',
    description:
      'Compare supply chain intelligence software and analytics tools, with practical features for visibility, forecasting and faster operational decisions.',
    modifiedOn: '2026-10-29',
  },
  'natural-language-processing-techniques-for-ai-development': {
    title: 'NLP Development',
    description:
      'Learn essential NLP development techniques, including tokenisation, embeddings, classification and language models for smarter AI applications.',
    modifiedOn: '2026-10-29',
  },
  'aiops-use-cases-in-it-operations': {
    title: 'AIOps Use Cases',
    description:
      'Explore five AIOps use cases for IT operations, from alert noise reduction and incident response to anomaly detection and root-cause analysis.',
    modifiedOn: '2026-10-29',
  },
};
