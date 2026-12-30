# Session summary — Nuveni Technologies local rebrand

Date: 29 December 2026  
Workspace: `d:\Projects\nuveni-technologies`  
Scope: local rebrand of the copied Pixelette site to **Nuveni Technologies**. No vault update, git commit, Vercel, password protection, domain/SSL, or launch-day indexing.

The public name is Nuveni Technologies. Placeholder facts stay placeholders. Nothing invented: no company number, registered office, VAT, inbox, social URLs, client names, or GA4 id.

## Outcome

The local site now presents as Nuveni Technologies: light forest palette, Nuveni lockup, handover URLs, TBC legal line, noindex staging, analytics off, and Ask Pix T rewritten for Nuveni only.

Verified locally at `http://localhost:3001` because port 3000 was already serving a different site (`nuveni-agency-inverse.svg`). Canonicals, sitemap, schema, and `llms.txt` still read `SITE_URL` from `src/content/company.ts`, which is `http://localhost:3000`.

After the rebrand, the homepage hero robot was restored at the user’s request.

## Constraints followed

- Work stayed in this folder.
- TBC placeholders for domain, company number, registered office, VAT, `hello@[domain]`, and social URLs.
- Our Work Card B held until contracted. Only Card A is published.
- Ask Pix T UI and behaviour kept. Identity, knowledge, and replies describe Nuveni only.
- Banned-word check for `trust` kept.
- Child routes kept their tails under the new parents.
- `/terms` is the public terms URL. `/terms-conditions` redirects there.
- `SITE_IN_DEVELOPMENT = true`. Google Analytics off. Old measurement id `G-XMRWC19WZ4` removed.

## Identity

Set in `src/content/company.ts`:

- Public name: Nuveni Technologies
- Short name: Nuveni
- Legal name: Nuveni Technologies Ltd
- Company number, registered office, VAT: `[TBC]`
- Contact: `hello@[domain]` (`contactEmail` / `pressEmail`)
- `incorporated: null` — `src/lib/schema.ts` omits `foundingDate` when this is null
- `offices: []` — old phone numbers removed
- Social URLs empty: `linkedin`, `social.facebook`, `social.instagram`, `social.x`
- `SITE_URL = 'http://localhost:3000'`
- Tagline: “Technology built for real operations. Software engineered to last.”
- Description: “Custom software, connected digital systems, websites, apps, and controlled automation.”
- Client-safe email mirror: `src/content/contact-address.ts` `PUBLISHED_CONTACT_EMAIL = 'hello@[domain]'`

Footer legal line in `src/components/SiteFooter.tsx` is two rows:

- Left: Nuveni Technologies Ltd | Registered in England and Wales | Company number [TBC]
- Right: Registered office [TBC] | VAT [TBC]

`src/lib/schema.ts` does not emit a company identifier while `crn` is `[TBC]`. Organization logo in schema is `${SITE_URL}/nuveni-logo-1024.png`.

Removed from the public surface: Pixelette logos and marks, founding year 2018, CRN `11716825`, Fulham Palace Road, VAT `GB 432 2377 17`, phones, Clutch, testimonials, client logos, Pixelette socials, Pixelette Group band, ISO badges, blockchain offer, and GA4 `G-XMRWC19WZ4`.

Internal registers still exist and stay unpublished:

- `src/content/claims.ts` — rows are `HELD` or `NOT_PUBLISHED`; ISO / Clutch do not render
- `src/content/company.ts` — `clutch` still stores rating `4.8`, `reviewCount` `24`, `lastVerified` `2026-09-24`, `profileUrl: ''`, `published: false`. Certification rows still hold old certificate numbers internally (`AMER37046`, `AMER800409`) with `published: false`
- `src/content/testimonials.ts` — all six rows `publication: 'WITHHELD'`
- `src/content/clients.ts` — eight rows remain `UNCONFIRMED` and still point at `/logos/...` paths even though `public/logos` was deleted. They do not render while unconfirmed
- `src/content/archive/` and `src/app/blog/[slug]/page.tsx` — historical archive articles stay unpublished; the archive branch `return null`

A bulk rename earlier in the work left some internal comments saying “Nuveni” where the original notes were about Pixelette evidence. Example: `src/content/company.ts` VAT comment still describes an old HMRC check against `[TBC]`. Those comments are not public copy. Public pages do not publish ISO, Clutch, or client identity.

## Brand, tokens, logo

Palette (Option 3+) in `src/app/globals.css` and hardcoded visuals:

| Token | Hex | Use |
| --- | --- | --- |
| Crisp Paper | `#FCFCFB` | page ground (`--paper`) |
| Ash Mist | `#EAECEB` | alternating sections, inputs, cards (`--brand-tint`) |
| Cool Hairline | `#D4D8D6` | 1px borders and hero grid (`--line`) |
| Void Ink | `#0F1110` | headlines, nav CTA (`--ink`) |
| Carbon Forest | `#181C1A` | footer (`--dark`) |
| Charcoal Mist | `#5C6360` | secondary copy (`--body`) |
| Deep Forest | `#1B4332` | hero CTA, links, badges (`--brand`) |
| Pine Shadow | `#133024` | forest hover (`--brand-hover`) |
| Sage Spark | `#52B788` | dots and pixel agent only (`--spark`) |

Also updated: `src/app/layout.tsx` `themeColor: '#1b4332'`, `src/app/opengraph-image.tsx`, and pixel-agent colours in `src/components/HeroPixels/voxels.ts` and `HeroPixelsMark.tsx`.

Logo and icons:

- Header: `public/nuveni-technologies.svg` via `src/components/BrandLogo.tsx`
- Footer: `public/nuveni-technologies-white.svg`
- Also present: `public/nuveni-mark.svg`, `public/nuveni-logo.png`, `public/nuveni-logo-1024.png`
- Favicon / app icons: `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`
- Icon build: `scripts/build-app-icons.mjs`

Header CTA in `src/content/nav.ts`: Discuss a project → `/contact`, Void Ink button.

## Routes and navigation

Top-level moves:

| Copied path | New path |
| --- | --- |
| `/ai-automation` | `/ai-and-automation` |
| `/engineering` | `/software-engineering` |
| `/support-continuous-improvement` | `/security-and-support` |
| `/case-studies` | `/our-work` |
| `/about-us` | `/about` |
| `/blockchain` | `/software-engineering` |

Child tails kept, for example `/software-engineering/web-platforms` and `/ai-and-automation/workflow-automation`.

Header (`src/content/nav.ts`):

- AI & Automation → `/ai-and-automation`
- Software Engineering → `/software-engineering`
- Security & Support → `/security-and-support`
- Our Work → `/our-work`
- About → `/about`
- CTA Discuss a project → `/contact`

Footer columns: Services (the three hubs) and Company (About, Our Work, Insights, Contact, legal). Insights is in the footer, not the header. Legal labels from `legalNav`: Privacy Statement, Cookies & analytics, Terms, Modern slavery, Accessibility. Blockchain dropped from `navSections`, nav, and footer. `groupEntities` emptied. `groupBlurb` emptied. `SHOW_GROUP_BAND = false` in `src/components/SiteFooter.tsx`. Header is direct links only (`src/components/SiteHeader.tsx`).

Legal paths unchanged: `/privacy`, `/cookies`, `/accessibility`, `/modern-slavery`. Public terms URL is `/terms`.

Sitemap routes in `src/content/nav.ts` `routes`:

- `/`
- `/software-engineering` and children: `/custom-software-web-mobile`, `/modernisation-cloud-data`, `/custom-software-saas`, `/web-platforms`, `/mobile-applications`, `/modernisation-integration`, `/cloud-data-engineering`
- `/security-and-support`
- `/ai-and-automation` and children: `/agentic-ai-multi-agent`, `/workflow-automation`, `/llm-integration-rag`, `/language-speech-vision`, `/services`, `/data-and-integration`, `/production-ai-systems`, `/support-and-run`, `/evaluation-and-observability`
- `/how-we-work`, `/method/live`
- `/our-work`, `/insights`, `/about`, `/contact`
- `/privacy`, `/cookies`, `/terms`, `/modern-slavery`, `/accessibility`

Withdrawn from the public sitemap and redirected: `/assurance`, `/blockchain`, `/case-studies`, `/industries`, `/insights/archive`, `/ar-vr-development-services`, `/certifications`, `/security-and-data`, Value Discovery.

One-hop 308 redirects in `next.config.ts`, including trailing-slash variants and wildcards:

- `/ai-automation` and `/ai-automation/:path*` → `/ai-and-automation`
- `/engineering` and `/engineering/:path*` → `/software-engineering`
- `/support-continuous-improvement` → `/security-and-support`
- `/case-studies` and `/case-studies/:path*` → `/our-work`
- `/about-us` → `/about`
- `/blockchain` → `/software-engineering`
- `/industries` → `/`
- `/assurance` → `/security-and-support`
- `/terms-conditions` and `/terms-condition` → `/terms`
- `/ar-vr-development-services` → `/software-engineering`
- `/ai-automation/value-discovery` and `/ai-and-automation/value-discovery` → `/how-we-work`
- `/insights/archive` → `/insights`
- `/blog` → `/insights`
- `/security-and-data`, `/certifications` → `/security-and-support`
- `/ai-development-services` → `/ai-and-automation`
- `/custom-software-development-services` → `/software-engineering/custom-software-saas`
- `/web-development-services` → `/software-engineering/web-platforms`
- `/mobile-app-development-services` → `/software-engineering/mobile-applications`
- `/contact-us` → `/contact`
- `/privacy-policy` → `/privacy`
- trailing-slash strip: `/:path+/` → `/:path+`

`src/lib/schema.ts` still builds a case-study Article URL as `/case-studies/${cs.slug}` if a published study ever rendered. `src/app/robots.ts` still has a comment about `/case-studies?filter=` views. Those paths currently 308 to `/our-work`.

Withdrawn page files still exist on disk (`src/app/blockchain`, `src/app/industries`, `src/app/assurance`, `src/app/case-studies`, `src/app/ar-vr-development-services`, `src/app/insights/archive`) but redirects keep them off the public path.

## Homepage

`src/app/page.tsx`:

- Hero H1: “Technology built for real operations. Software engineered to last.”
- Sub-copy: custom software, connected digital systems, websites, apps, and controlled automation
- Deep Forest “Discuss a project” and outlined “Explore our services”
- Three cards: AI & Automation, Software Engineering, Security & Support
- “Your business, at the centre”
- Discover → Deliver → Run
- Latest Insights: two published non-client pieces from `src/content/insights.ts`. `FEATURED_SLUG` is `where-ai-agents-should-work`
  - `where-ai-agents-should-work` — “Where should AI agents actually work?” (`publishedOn` `2026-09-24`)
  - `how-we-evaluate-ai-systems` — “How we evaluate AI systems, and why we use pass or fail” (`publishedOn` `2026-09-24`)
  - Other insight entries stay `pipeline` and do not link. Article URLs are `/blog/<slug>`
- Close CTA “Talk through your idea” pointing at `/contact`

Hero visual history in this session:

1. Rebrand first replaced the pixel robot with `src/components/ConnectedPathway.tsx` and moved a compact `HeroPixels` onto Card 1.
2. Later request restored the robot on the hero. `src/app/page.tsx` now renders `<HeroPixels />` in the hero. Card 1 no longer shows the compact robot, so the homepage has one canvas.
3. Live robot is forest-coloured. `public/hero/pixel-assembly.png` was regenerated from the live canvas so the still fallback matches. `src/components/HeroPixels/HeroPixels.tsx` still size updated to 612×490.
4. Compact robot remains on the agent page: `src/app/ai-and-automation/agentic-ai-multi-agent/page.tsx`.

`ConnectedPathway.tsx` is unused on the homepage after the restore.

Hero layout styles remain in `src/app/globals.css` (`.hero-offer`, `.hero-offer__art`, `.hero-offer__art--compact`).

## Inner pages

- AI hub `src/app/ai-and-automation/page.tsx`: two offers — “Automate a business workflow” and “Build an AI agent”. Private-demo CTA “Request a private demo” points at `/our-work`. Other AI pages remain under `src/app/ai-and-automation/` (LLM/RAG, language/speech/vision, services, data and integration, production AI, support and run, evaluation and observability).
- Workflow `src/app/ai-and-automation/workflow-automation/page.tsx`: intake, triage, reconciliation, approvals, existing tools. Hero video is `public/video/ai-hero.mp4` with `ai-hero-poster.webp`. Support link goes to `/security-and-support`.
- Agent page: H1 “AI agents that follow the evidence”. Copy covers bounded agents, access limits, approval checkpoints, and action logging. Compact pixel visual. CTAs: “Discuss an agent project” → `/contact` and “Explore the example”.
- Software Engineering `src/app/software-engineering/page.tsx`: starting-point flow kept (`StartingPoint`, `engineering-groups.ts`). Hero video paths corrected from missing `software-engineering-hero.*` to existing `public/video/engineering-hero.mp4` and `engineering-hero-poster.webp`. Specialist pages under `src/app/software-engineering/`. CSS imports in `StartingPoint.tsx`, `starting-examples.tsx`, and `CapabilitySplit.tsx` point at `src/components/engineering/engineering.module.css`.
- How we work `src/app/how-we-work/page.tsx`: Discover / Deliver process page. Value Discovery URLs redirect here. `/method/live` remains in the sitemap.
- Security & Support `src/app/security-and-support/page.tsx`: support layout kept; added “Security and governance by design” (access and encryption, data protection and hosting in the UK, Middle East, and US as required, human approval). No ISO badges.
- Our Work `src/app/our-work/page.tsx`: H1 “See the work in a private demo”. Four categories: workflow and document automation; AI agent and receptionist workflows; web platforms and mobile apps; internal dashboards and operational tools. CTA Request a private demo → `/contact`. Card A only: “Health and wellbeing launch platform”, “In delivery — launching Feb 2027”, enterprise-grade web platform, mobile application, and integrated workflow. Internal-tools note: Nuveni builds and runs its own operational tools and agents; proprietary architecture stays private. Old studies, logos, and testimonials removed. Card B held.
- About `src/app/about/page.tsx`: H1 “About Nuveni Technologies”. Sections: Who we are, How we are structured, Our standards, Where we work (SMEs and founders across the UK, Middle East, and US). CTAs: See our work, Discuss a project. No founding year, ISO, Clutch, or reviews.
- Contact `src/app/contact/page.tsx` and `ContactForm.tsx`: title Discuss a project. Form fields: Name, optional Company / Organisation, Work email, purpose dropdown “What are you looking to do?”, “Brief summary of the goal or problem”. Purpose options: Build a website or app; Automate a workflow or AI agent; Improve or connect existing systems; Request a private demo; Ongoing support and security. Side column: `hello@[domain]`, reply within 1 business day, Ask Pix T for quick questions. Labels shared with Pix T via `src/content/enquiry-questions.ts` (`objective`, `existing`). `src/app/contact/actions.ts` updated. Delivery left disconnected: `DELIVERY_CONNECTED = false` in `src/content/launch.ts`.
- Insights rewritten in Nuveni’s voice. Index `src/app/insights/page.tsx`. Archive `src/app/insights/archive/page.tsx` unpublished and redirected. `src/app/blog/[slug]/page.tsx` serves published insights and refuses archive bodies.
- Legal pages rewritten with TBC placeholders and the new contact / Pix T flow. Privacy interlock still requires `id="pix-t-lead-score"` and “as soon as you give them”.
  - `src/app/privacy/page.tsx`: no published social URL; analytics off; delivery not connected locally.
  - `src/app/cookies/page.tsx`: no analytics running; no Google Analytics.
  - `src/app/terms/page.tsx`: no published prices; no client names or logos.
- `public/llms.txt` rewritten for Nuveni, dated 29 December 2026.

## Ask Pix T

UI kept. Knowledge and replies now describe Nuveni only.

Touched:

- `src/lib/pix/` — `rules.ts`, `gateway.ts`, `respond.ts`, `retrieve.ts`, `context.ts`, `server-context.ts`, `branding.ts`, `allowlist.ts`, `enquiry.ts`, `limits.ts`, `session.ts`, `provider.ts`, `config.ts`
- `src/content/pix-kb.json`
- `src/content/pix-questions.json`
- `scripts/build-pix-kb.mjs`, `scripts/check-pix-kb.mjs`, `scripts/check-pix-kb-sources.mjs`, `scripts/test-pix.cjs`

Claim guards refuse unpublished ISO / Clutch answers. Client names and counts are unpublished. Security questions match `secure`. Value Discovery FAQ removed from the test script. Last Pix rebuild in the rebrand pass: 31 pages, 148 FAQs. `pix:test` passed.

Company fact reply in `src/lib/pix/rules.ts`: “Nuveni Technologies is a UK software engineering and automation company, registered in England and Wales as Nuveni Technologies Ltd. Company number, registered office, and VAT are still to be confirmed.” Path `/about`. Rating questions reply that the site does not publish client ratings or reviews. Certification questions reply that the site does not publish a certification for Nuveni Technologies.

Browser check: after name/email gate, “What does Nuveni do?” returned that identity answer. Relevant link: About. A first fill briefly entered the enquiry flow; Stop, then the identity question, produced the Nuveni reply.

## Staging, analytics, assets

- `src/content/launch.ts`: `SITE_IN_DEVELOPMENT = true` → meta `noindex, nofollow`; `src/app/robots.ts` serves `Disallow: /`
- `src/lib/analytics.ts`: `ANALYTICS_ENABLED = false`, `GOOGLE_ANALYTICS_ENABLED = false`, `GOOGLE_ANALYTICS_ID = ''`
- Deleted leftover public client assets: `public/logos`, `public/work`, `public/video/blockchain-hero-poster.webp`
- `scripts/build-work-images.mjs` exits 0 when `public/work` is empty
- `package.json` name: `nuveni-technologies`. Description: software engineering, AI and automation, and security and support
- `README.md` identity updated. README still documents `npm run dev` at `http://localhost:3000`
- ESLint added so `npm run lint` can run: `eslint@9`, `eslint-config-next@15.5.24`, `.eslintrc.json` extends `next/core-web-vitals`
- `src/app/global-error.tsx`: eslint disable for the intentional plain `<a href="/">` reload link
- Stale `.next/types` cleared during the rebrand when typecheck drifted
- Anthropic URLs that were accidentally rewritten during the identity sweep were restored

## Checks run

Passed during the rebrand:

- `npm run check-types`
- `npm run lint` (warnings only)
- `npm run check:words` — no customer-facing “trust”
- `npm run pix:build`, `npm run pix:check`, `npm run check:pix-sources`, `npm run pix:test`

Browser / curl checks:

- Home, AI hub, software engineering, security and support, Our Work, about, contact, privacy, cookies, terms, workflow automation
- Header logo, footer white lockup, forest CTAs, hairline hero grid
- Workflow video `/video/ai-hero.mp4` loaded
- Software engineering video `/video/engineering-hero.mp4` loaded after the path fix
- Mobile nav: AI & Automation, Software Engineering, Security & Support, Our Work, About, Discuss a project
- Old URLs 308 one-hop, child tails preserved
- Public HTML sweep: no Pixelette, pixelettetech, GA4 id, CRN, Fulham, VAT, ISO 9001, or ISO 27001. The only `clutch` hit is Pix context `"clutch":null`
- Pix checks that first failed and were then fixed: CSS import path `engineering.module.css`, security paraphrase regex (`secure`), removed Value Discovery FAQ
- Next “1 Issue” overlay during browser work was hydration from a browser-injected `data-cursor-ref`, not a site crash

After the hero restore, `npm run check-types` passed again. Desktop and mobile homepage both showed the live forest robot.

## Local runtime notes

- Dev server for this project: `npm run dev` → `http://localhost:3001` because port 3000 was already in use
- Port 3000 is a different local site (`nuveni-agency-inverse.svg`)
- Canonicals, sitemap, schema, and `llms.txt` still use `SITE_URL` `http://localhost:3000`
- Next.js 15.5.24
- `npm install` of ESLint reported engine warnings on Node `v23.11.1` and 5 audit findings. Those were not the rebrand task and were not force-fixed
- This folder is not a git repository (`.git` is absent). No commit, push, or Vercel deploy was made
- Vault was not updated. The connected vault index still holds older Pixelette notes from 2026-11-30 through 2026-12-09

## Left for later

- Real domain, company number, registered office, VAT, inbox, social URLs
- Point `SITE_URL` at the real host when the domain exists. Align the local port if 3000 is free
- Connect enquiry delivery (`DELIVERY_CONNECTED`) when env vars exist
- Card B on Our Work, when contracted
- Launch indexing: flip `SITE_IN_DEVELOPMENT` only when going live
- Optional cleanup: unused `src/components/ConnectedPathway.tsx`; leftover withdrawn route folders; `src/content/clients.ts` logo paths after `public/logos` was deleted; schema `/case-studies/` URL builder; `src/app/robots.ts` case-study comment; internal comments and unpublished registers that still hold old evidence notes
- README still says the dev server is `http://localhost:3000`

## File index

Identity, nav, launch, SEO:

- `src/content/company.ts`, `src/content/contact-address.ts`, `src/content/launch.ts`, `src/content/nav.ts`, `src/content/enquiry-questions.ts`, `src/lib/seo.ts`, `src/lib/schema.ts`, `src/lib/analytics.ts`, `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `public/llms.txt`

Brand and chrome:

- `src/app/globals.css`, `src/components/BrandLogo.tsx`, `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, `src/components/HeroPixels/*`, `public/nuveni-technologies.svg`, `public/nuveni-technologies-white.svg`, `public/nuveni-mark.svg`, favicon and icon files, `public/hero/pixel-assembly.png`

Pages:

- `src/app/page.tsx`, hubs and children under `src/app/ai-and-automation/`, `src/app/software-engineering/`, `src/app/security-and-support/`, `src/app/our-work/`, `src/app/about/`, `src/app/contact/`, `src/app/how-we-work/`, `src/app/insights/`, legal pages, `src/app/global-error.tsx`

Pix T:

- `src/lib/pix/*`, `src/content/pix-kb.json`, `src/content/pix-questions.json`, `scripts/build-pix-kb.mjs`, `scripts/check-pix-kb.mjs`, `scripts/check-pix-kb-sources.mjs`, `scripts/test-pix.cjs`

Housekeeping:

- `next.config.ts`, `package.json`, `README.md`, `.eslintrc.json`, `scripts/build-work-images.mjs`, `scripts/build-app-icons.mjs`, `scripts/check-banned-words.mjs`
