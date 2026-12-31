/**
 * Navigation and footer.
 *
 * Every href here must resolve to a real page or a real anchor on one. The
 * previous site shipped broken footer links. The sitemap is generated from
 * `routes` below; the footer renders `footerColumns`, which is listed by hand
 * and is not derived from `routes`, so nothing in this file keeps the two in
 * step. (Corrected 2026-10-01: this said both were generated from `routes`.
 * SiteFooter imports `footerColumns`, not `routes`.)
 */

export type NavItem = {
  href: string;
  label: string;
  /** Renders the outbound arrow and adds rel/target. */
  external?: boolean;
};

/**
 * Top navigation.
 *
 * The order is the one set by the 8 September 2026 implementation handoff:
 * Engineering | AI & Automation | Blockchain | Work | Insights | About, with
 * "Discuss a project" as the call to action. THE HANDOFF SPECIFIED "Book an
 * Engineering Conversation" here; the founder moved the header to the lower rung
 * on 2026-09-15, so the two CTA labels on this site are a deliberate LADDER and
 * not an inconsistency to be tidied: the header and every page-level CTA invite
 * a reader who does not yet know what they want, while the homepage close alone
 * says "Book an Engineering Conversation" for a reader who knows the problem and
 * not the fix. Before that change the header carried the UPPER rung on every
 * page, so a cold visitor met it first, 200px above a hero carrying the lower
 * one. A THIRD RUNG ARRIVED 2026-09-18 with the About
 * rework, which the founder's brief specifies twice: /about's hero and its
 * closing CTA both say "Start a conversation". It is recorded here rather than
 * silently absorbed, because this comment is the reason nobody tidies the other
 * two into agreement, and a third label that is not described here reads as
 * exactly the drift the ladder exists to prevent. If it should spread beyond
 * /about, or fold back into "Discuss a project", that is a decision to take
 * once across the site rather than page by page. Two things also changed
 * from the previous version and both were deliberate. AI moved to second and
 * is now labelled "AI & Automation", because the handoff makes it a first-class
 * buying route rather than something hidden inside Engineering or Blockchain.
 * Blockchain stays visible but sits after it, as specialist depth rather than
 * half the proposition. Insights was already a real page and was already in the
 * footer; it is in the header now because publishing it and not linking it from
 * the top of the site was simply an omission.
 *
 * The header is this company's own practices.
 */
export const primaryNav: NavItem[] = [
  { href: '/software-engineering', label: 'Software Engineering' },
  { href: '/ai-and-automation', label: 'AI & Automation' },
  /*
   * ADDED 2026-09-22 on founder instruction: the Run service gets a top-level
   * entry after Software Engineering, and its menu text is just "Support".
   *
   * THIS IS A DELIBERATE EXCEPTION TO THE RENAME BRIEF, recorded rather than
   * left to be found. That brief said the service must not be "abbreviated
   * differently in different areas of the site", and this abbreviates it: the
   * Engineering dropdown carries the same href as "Support & Continuous
   * Improvement" while this reads "Support". The founder asked for the short
   * form here specifically, and a thirty-two character item in a six-item
   * primary nav is a different constraint from a dropdown row. Do not "fix"
   * one to match the other without asking him.
   *
   * It renders as a plain link, not a dropdown, because SiteHeader resolves
   * dropdowns by matching this href against navSections and this href has no
   * section. No component change was needed.
   */
  { href: '/security-and-support', label: 'Security & Support' },
  { href: '/our-work', label: 'Our Work' },
  /*
   * INSIGHTS RESTORED TO THE NAVIGATION 2026-09-24 on founder instruction,
   * BEFORE ITS OWN RESTORE CONDITION WAS MET. That is deliberate and his call,
   * and it is recorded here rather than tidied away.
   *
   * It was withdrawn on 2026-09-16 on his instruction - "Do not launch the
   * current unfinished Insights index" - and the note then said to restore it
   * "the day a piece is actually written, dated and signed". When the item was
   * restored (52512d2), that day had not arrived: all seven entries in
   * src/content/insights.ts carried publishedOn: null and author: null, and
   * there was no /insights/[slug] route, so the index listed seven headlines
   * that could not be opened. He was shown that and chose to add the item anyway.
   *
   * CORRECTED 2026-10-01. This note went on to say that a body, a date, an
   * author and an article route were still owed, and that the menu item led to
   * a dead end. That stopped being true later the same day (4c4de80). Two
   * entries in src/content/insights.ts are now `published`, each with a body, a
   * publishedOn date and an editorial attribution (`kind: 'editorial'`, no
   * named author), and src/app/blog/[slug]/page.tsx serves them at
   * /blog/<slug>. /insights renders those two and not the pipeline entries.
   */
  { href: '/about', label: 'About' },
];

export const primaryCta = {
  href: '/contact',
  label: 'Discuss a project',
} as const;

/**
 * The three capability sections, with their sub-pages.
 *
 * One structure for both the header dropdowns and the footer, so a menu and a
 * footer column can never describe the site differently. `summary` is the
 * handoff's own BUILD / AUTOMATE / DECENTRALISE wording, quoted rather than
 * rewritten.
 *
 * The rule at the top of this file applies here with force: every href must
 * resolve. `items` therefore holds the handoff's dropdown entries that have a
 * real target today — a dedicated page where one exists, otherwise the matching
 * section anchor on the practice's own landing page — followed by that
 * section's other live pages. The handoff pages that have not been built are in
 * `PENDING_SPEC_PAGES` below, where nothing renders them.
 */
export type SectionLink = NavItem & {
  /**
   * Set where `href` points at a section anchor but the handoff asks for a
   * dedicated page. When that page ships, move this value into `href` and
   * delete the field; nothing else has to change.
   */
  plannedPath?: string;
};

export type NavSection = {
  /** The section's landing page. Always a real route. */
  href: string;
  label: string;
  /** One line on what the section covers, quoted from the handoff. */
  summary: string;
  items: SectionLink[];
};

export const engineeringSection: NavSection = {
  href: '/software-engineering',
  label: 'Engineering',
  summary:
    'Custom software, SaaS, web and mobile products, APIs, integrations, cloud architecture and modernisation.',
  items: [
    { href: '/software-engineering/custom-software-saas', label: 'Custom Software & SaaS' },
    { href: '/software-engineering/web-platforms', label: 'Web Platforms' },
    { href: '/software-engineering/mobile-applications', label: 'Mobile Applications' },
    { href: '/software-engineering/modernisation-integration', label: 'Modernisation & Integration' },
    { href: '/software-engineering/cloud-data-engineering', label: 'Cloud & Data Engineering' },
    /*
     * SUPPORT & CONTINUOUS IMPROVEMENT WAS REMOVED FROM HERE, same instruction.
     * It is a separate top-level service and was appearing in two places at
     * once. The PAGE is untouched and still lives at
     * /security-and-support; only this duplicate dropdown row went.
     * The top-level "Support" item in `primaryNav` above is the one route to it.
     */
  ],
};

export const aiAutomationSection: NavSection = {
  href: '/ai-and-automation',
  label: 'AI & Automation',
  summary:
    'AI agents and workflow automation, with specialist pages for retrieval, language and evaluation.',
  items: [
    { href: '/ai-and-automation/workflow-automation', label: 'Workflow Automation' },
    { href: '/ai-and-automation/agentic-ai-multi-agent', label: 'AI Agents & Multi-Agent Systems' },
    { href: '/ai-and-automation/llm-integration-rag', label: 'LLM Integration & RAG' },
    { href: '/ai-and-automation/language-speech-vision', label: 'NLP / Speech / Vision' },
    {
      href: '/ai-and-automation/evaluation-and-observability',
      label: 'Evaluation & Observability',
    },
  ],
};

export const blockchainSection: NavSection = {
  href: '/blockchain',
  label: 'Blockchain',
  summary:
    'Tokenisation and digital assets, smart contracts and applications, and blockchain integrations.',
  /*
   * The five capability pages were removed on 8 December 2026. Their URLs
   * redirect to /blockchain. This section has no child links.
   */
  items: [],
};

/** The three capability sections, in navigation order. */
export const navSections: NavSection[] = [
  engineeringSection,
  aiAutomationSection,
];

/**
 * TODO — handoff pages that do not exist yet.
 *
 * NOT RENDERED, NOT LINKED, and deliberately NOT in `routes`, because
 * everything in `routes` is published in the sitemap and a sitemap entry for a
 * page that does not exist is a dead link with a wider audience.
 *
 * `suggestedPath` is a proposal for whoever builds the page, not a promise that
 * the path exists — the paths that shipped on 8 September used different slugs
 * from the ones proposed here, and the links were repointed at the real ones
 * rather than the other way round. When a page becomes real, add it to `routes`
 * and point the matching item's `href` at it.
 *
 * A page listed here may still have a live dropdown entry if the handoff's
 * capability has a real section anchor to point at in the meantime; that item
 * carries `plannedPath`, and this list is what says the page itself is owed.
 */
export type PendingPage = {
  /** Which section it belongs under. */
  section: 'Engineering' | 'AI & Automation' | 'Blockchain';
  /** The handoff's own label for the page. */
  label: string;
  suggestedPath: string;
};

/**
 * Empty as at 8 September 2026: every dropdown page the handoff asks for now
 * exists and is linked. Kept, rather than deleted, because the next handoff
 * will name pages that do not exist yet and this is where they go — the
 * alternative, historically, was linking them anyway and shipping dead links.
 */
export const PENDING_SPEC_PAGES: PendingPage[] = [];

/**
 * The legal and compliance documents.
 *
 * MOVED INTO THE FOOTER'S COMPANY COLUMN ON 2026-09-17, founder instruction,
 * reversing the placement decided earlier the same day. It is composed into
 * `footerColumns` below rather than listed there by hand, so this stays the one
 * place a legal page is added and it cannot appear in one surface and not the
 * other.
 *
 * The earlier reasoning — that these are documents a reader goes to CHECK while
 * About, Work and Contact are places a reader goes to LEARN or BUY — is kept
 * here rather than deleted, because it is still the argument for the ORDER
 * below: navigation first, documents after.
 */
export const legalNav: NavItem[] = [
  /*
   * "Privacy Statement", renamed from "Privacy Notice" on 2026-09-17. It is the
   * same document; the founder's privacy-and-analytics brief names it that way
   * three times, and a footer link that disagrees with the page it opens is the
   * kind of small inconsistency a procurement reviewer notices.
   */
  { href: '/privacy', label: 'Privacy Statement' },
  { href: '/cookies', label: 'Cookies & analytics' },
  { href: '/terms', label: 'Terms' },
  { href: '/modern-slavery', label: 'Modern slavery' },
  { href: '/accessibility', label: 'Accessibility' },
];

/*
 * THE FOOTER COLUMNS, cut down 2026-09-17 on founder instruction: "I want all
 * of those links clean. It's too busy a space."
 *
 * IT CARRIED 23 SERVICE LINKS, more than the rest of the footer put together,
 * in three columns that reproduced the primary navigation. The header's
 * dropdowns already carry 16 of those 23, so most of it was a second copy of
 * the main menu competing with the first. Each section hub also lists its own
 * children, so a reader who wants depth is one click from it either way.
 *
 * WHAT WAS CHECKED BEFORE CUTTING, because "the header has these too" was only
 * true of 16 of them. Of the seven that were footer-only, six are linked from
 * four or five pages inside their own section already and lose nothing.
 *
 * THE SEVENTH IS A REAL, ACCEPTED LOSS: /software-engineering#product-design was linked
 * from NOWHERE else on the site, not even from /software-engineering's own page. The
 * anchor and its content remain — Product design is a section of /software-engineering,
 * which the Engineering link below points at — but the deep link to it is gone
 * and a reader now reaches it by reading that page. It is a section, not a
 * page; the note on the Engineering footer column that this cut removed
 * recorded that it "has no page of its own and the handoff does not ask for
 * one", so the fix is not to invent one.
 *
 * TWO COLUMNS, NOT FOUR. Three columns each holding a single link would put a
 * heading above a link that says the same thing.
 *
 * Recorded as ADR-0035. It also names the consequence: the header dropdowns are
 * now the ONLY sitewide route into the deep service pages, and each hub page is
 * the only footer route into its section — so a hub that stops listing its
 * children becomes a dead end rather than a duplicate.
 */
export const footerColumns: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Services',
    items: [
      { href: '/software-engineering', label: 'Software Engineering' },
      { href: '/ai-and-automation', label: 'AI & Automation' },
      { href: '/security-and-support', label: 'Security & Support' },
    ],
  },
  {
    /*
     * "Company", not "Company & trust". The old heading was named when this
     * column held Security & data and Certifications; both were withdrawn on
     * 17 September (ADR-0034), so the heading was describing contents that no
     * longer existed. Renaming it is a correction, not a preference.
     *
     * THE LEGAL DOCUMENTS MOVED IN HERE on founder instruction, 2026-09-17,
     * reversing the placement decided earlier the same day. They used to sit in
     * their own row beside the statutory disclosure at the foot of the footer.
     *
     * The reasoning that put them there was that a reader goes to those
     * documents to CHECK something, while About, Work and Contact are places
     * they go to LEARN or BUY. That distinction did not survive contact with
     * the actual page: with the service columns cut to three hub links, the row
     * at the bottom was carrying four links under no heading at all, which read
     * as leftovers rather than as a set. Under a heading, in one column, they
     * are findable.
     *
     * ORDER STILL CARRIES THE DISTINCTION: navigation first, documents after.
     * Composed from `legalNav` rather than retyped, so adding a legal page in
     * one place puts it here automatically.
     */
    heading: 'Company',
    items: [
      { href: '/about', label: 'About' },
      { href: '/our-work', label: 'Our Work' },
      { href: '/insights', label: 'Insights' },
      { href: '/contact', label: 'Contact' },
      ...legalNav,
    ],
  },
];

/**
 * the previous group.
 *
 * The four operating companies, presented together in the footer. Structure and
 * domains are taken from the canonical group record in the Brain Main Vault
 * (`Topics/nuveni-group.md`), not invented here.
 *
 * `role` and `what` are the four-company architecture as the 8 September 2026
 * handoff sets it out in section 13: Holdings partner and venture, Technologies
 * build and automate, Marketing grow and convert, Certified govern and assure.
 * The wording of each `what` line is the handoff's, so the group is described
 * the same way here as in the copy deck.
 *
 * The order runs Technologies first — this is its website — then the rest of
 * the group, which is a rendering decision rather than a change to the
 * architecture. Each entity gets one line saying what it actually does, because
 * the point of the block is that a visitor who landed in the wrong place can
 * find the right one.
 *
 * Do not add an assurance practice to this list. This company does not assess
 * its own work (claims.ts `certified-cross-sell`).
 */
export type GroupEntity = {
  name: string;
  /** The group role, per the handoff section 13: PARTNER & VENTURE, etc. */
  role: string;
  what: string;
  href: string;
  /** True for the company whose site this is; rendered as the current entity. */
  isThisEntity?: boolean;
};

export const groupEntities: GroupEntity[] = [];

/**
 * The group line.
 *
 * Two claims came out of this sentence on 8 September 2026 and neither is
 * coming back without evidence. "Operating across thirteen countries" is a
 * geography count, which the handoff holds outright and the 7 September legal
 * review lists among the claims it could not verify (claims.ts
 * `geography-count`). "The firm that builds your system is never the one that
 * certifies it" was a good separation-of-duties point expressed as an
 * accreditation claim: it says Certified certifies. The replacement makes the
 * same commercial point in the handoff's own approved words.
 */
export const groupBlurb = '';


/**
 * Every indexable route, with its sitemap weighting. The sitemap route reads
 * this directly, so adding a page here is the only step needed to publish it.
 */
export const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/software-engineering', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/software-engineering/custom-software-web-mobile', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/software-engineering/modernisation-cloud-data', priority: 0.8, changeFrequency: 'monthly' },
  /* The handoff's Engineering service pages, added 2026-09-08 once each page
     existed on disk. Everything in this array is published in the sitemap, so a
     path goes in only when the page is real; a handoff page that has not been
     built goes in PENDING_SPEC_PAGES above, linked from nowhere. That list is
     empty today (corrected 2026-10-01: this said it held two). */
  { path: '/software-engineering/custom-software-saas', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/software-engineering/web-platforms', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/software-engineering/mobile-applications', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/software-engineering/modernisation-integration', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/software-engineering/cloud-data-engineering', priority: 0.8, changeFrequency: 'monthly' },
  {
    path: '/security-and-support',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  { path: '/ai-and-automation', priority: 0.9, changeFrequency: 'monthly' },
  /* The handoff's AI & Automation service pages, same rule. */
  { path: '/ai-and-automation/agentic-ai-multi-agent', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/workflow-automation', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/llm-integration-rag', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/language-speech-vision', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/how-we-work', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/data-and-integration', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/production-ai-systems', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/support-and-run', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-and-automation/evaluation-and-observability', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/our-work', priority: 0.9, changeFrequency: 'weekly' },
  // Restored to the sitemap for the 2026-10-29 search-audit fix. The page is
  // indexable, linked in the main navigation and contains two published pieces.
  { path: '/insights', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/modern-slavery', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/accessibility', priority: 0.3, changeFrequency: 'yearly' },
];
