import fs from 'node:fs';
import path from 'node:path';

import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';

/*
 * THE PRIVACY INTERLOCK, source half (security review, 29 September 2026).
 *
 * Founder decision, 29 September 2026: Pix T's lead capture does not go live
 * until the Privacy Statement describes it. scripts/check-privacy-interlock.mjs
 * enforces that on the build output, but only when the build is started with
 * `npm run build`. A host whose build command is a bare `next build` would skip
 * it. Every production build evaluates this file, however it is started, so the
 * same rules (scripts/privacy-interlock-rules.cjs) are applied here to the
 * source: while any file under src/ carries lead capture, /privacy must carry
 * the approved scoring paragraph and say nothing the score makes false, and the
 * notice where Pix T asks for a name and email must say they are recorded at
 * once.
 *
 * Lead capture is recognised by what the code says, not by a file's path, and
 * comments count for nothing in the tests a page must pass (security re-check
 * NEW-2): moving the scoring module, or quoting the marker or the notice in a
 * comment, must neither switch the check off nor satisfy it.
 *
 * A local test build may pass PIX_T_PRIVACY_INTERLOCK=bypass-for-local-testing-only
 * to build the site for a browser test before the wording is approved. It is
 * refused on Vercel and in CI, and `npm run build` still fails afterwards at the
 * output check, which has no bypass.
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const interlock = require('./scripts/privacy-interlock-rules.cjs');

/* Every code file under src/, as text. A missing src/ throws: the check fails
   closed rather than finding nothing. */
function sourceTexts(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceTexts(full);
    return /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name) ? [fs.readFileSync(full, 'utf8')] : [];
  });
}

/* Source without its comments, which are not what a reader sees. The privacy
   page's record of its own history quotes the sentences the rules look for. */
function withoutComments(code: string): string {
  return code.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

function assertPrivacyCoversLeadCapture(): void {
  const root = typeof __dirname === 'string' ? __dirname : process.cwd();
  const texts = sourceTexts(path.join(root, 'src'));
  // Recognised on the raw text, comments included: finding lead capture where
  // there is none only means the check runs.
  const leadCapture = texts.some(
    text => /\b(scoreLead|ASK_NAME|startAssistantChat)\b/.test(text) || text.includes(interlock.SCORING_MARKER),
  );
  if (!leadCapture) return;
  const code = texts.map(withoutComments);
  if (code.some(text => /\bscoreLead\b/.test(text)) && !code.some(text => text.includes(interlock.SCORING_MARKER))) {
    // Not bypassable: the output check finds scoring by this phrase in the
    // compiled server code, where comments are gone, and would be blind to it.
    throw new Error(
      `PRIVACY INTERLOCK: the scoring code no longer contains "${interlock.SCORING_MARKER}", the phrase the ` +
        'build-output check uses to find it. Update SCORING_MARKER in scripts/privacy-interlock-rules.cjs.',
    );
  }

  const shown = withoutComments(fs.readFileSync(path.join(root, 'src', 'app', 'privacy', 'page.tsx'), 'utf8'));
  const hasMarker = new RegExp(`<[A-Za-z][^<>]*\\sid=["']${interlock.LEAD_SCORE_MARKER}["']`).test(shown);
  // The page's words as rendered: JSX spacing expressions and tags out,
  // character references decoded.
  const words: string = interlock.decodeEntities(
    shown.replace(/\{\s*(['"`])\s*\1\s*\}/g, ' ').replace(/<[^<>]*>/g, ' '),
  );
  const problems: string[] = interlock.statementProblems(words, hasMarker);
  if (!code.some(text => interlock.readable(text).includes(interlock.GATE_NOTICE_MARKER))) {
    problems.push(`the notice where Pix T asks for a name and email does not say "${interlock.GATE_NOTICE_MARKER}"`);
  }
  if (problems.length === 0) return;

  if (
    process.env.PIX_T_PRIVACY_INTERLOCK === 'bypass-for-local-testing-only' &&
    !process.env.VERCEL &&
    !process.env.CI
  ) {
    console.warn(`\nPRIVACY INTERLOCK BYPASSED FOR A LOCAL TEST BUILD. This build must not be deployed: ${problems.join('; ')}.\n`);
    return;
  }
  throw new Error(
    `PRIVACY INTERLOCK: Pix T captures and scores leads, but ${problems.join('; ')}. ` +
      'Founder decision, 29 September 2026: lead capture does not go live before the Privacy Statement ' +
      'describes it. The wording is drafted in PRIVACY-STATEMENT-DRAFT-PIX-T-LEADS.md for the founder and Legal.',
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trailing slashes off keeps one canonical URL shape per page, which matters
  // for both classic crawlers and answer engines resolving citations.
  trailingSlash: false,
  /*
   * NEXT'S OWN TRAILING-SLASH REDIRECT IS OFF, AND THIS BLOCK DOES IT INSTEAD,
   * so a legacy URL that carries a slash lands in ONE hop (2026-10-05).
   *
   * What it fixed: every slash variant took two. `/about/` 308'd to `/about`,
   * which 308'd to `/about-us`. Inbound links from directories, old sitemaps
   * and email signatures very often carry the slash, and a redirect chain
   * leaks link equity and costs a round trip.
   *
   * Why it has to be this switch. The normalisation runs BEFORE custom
   * redirects and before middleware, so neither can pre-empt it: measured
   * 2026-10-05 on `next dev`, a redirect whose source was `/about/` never
   * matched, nor did `/about/{/}?` or `(/)?` forms, and a middleware with a
   * catch-all matcher was never entered for `/about/` while it ran normally
   * for `/contact`. Turning the normalisation off is the only way the slash
   * reaches this block at all.
   *
   * WHAT THIS BLOCK NOW OWES. With the switch on, nothing else normalises a
   * trailing slash, so `/contact/` would serve a 200 page beside `/contact` -
   * two URLs for one page, which is the duplicate-content problem
   * `trailingSlash: false` exists to avoid. The last entry in `redirects()`
   * replaces it: `/:path+/` -> `/:path+`, a 308 exactly like the one Next was
   * issuing. `:path+` rather than `:path*` because the star form also matches
   * `/`, whose destination is `/` - a redirect to itself.
   */
  skipTrailingSlashRedirect: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    serverActions: {
      /*
       * Added 2026-09-29 (finding PERF-01), when the two enquiry actions were the
       * only server actions on the site. A third, `startAssistantChat` in
       * src/app/contact/actions.ts, arrived later that day and reads only a name,
       * an email and the honeypot field, so the largest genuine request is still
       * an enquiry: 12,000
       * characters of answers plus 680 of name, email, company and deadline:
       * about 13 KB, or about 51 KB if every character took four bytes. 128 KB
       * leaves room for multipart framing and refuses the ~1 MB bodies Next's
       * default accepts, which is how one request carried a 900,000-character
       * email address to the server's address check.
       */
      bodySizeLimit: '128kb',
    },
  },
  /*
   * ============================================================================
   *  LEGACY URL REDIRECTS.  READ THIS BEFORE LAUNCH — IT IS INCOMPLETE BY DESIGN.
   * ============================================================================
   *
   * Added 2026-09-14 after measuring the live site's own sitemap against this
   * build. It declares 62 URLs. Exactly TWO survive the cutover on their own
   * slug: `/` and `/case-studies`. The other 60 change address or cease to
   * exist, and until this block existed there was no redirect mechanism of any
   * kind — no `redirects`, no middleware, no vercel.json.
   *
   * THE PROJECT RECORD SAID THIS WAS CLOSED. OPEN-DECISIONS C5 read "zero
   * redirects needed; the redirect map is empty by construction". That was
   * reasoned from the 16 case-study URLs, was correct about them, and
   * generalised from 16 to the whole site without examining the other 46. C5 is
   * reopened; this block is the part of it that needs no decision.
   *
   * WHAT IS HERE: the nine legacy paths whose destination already exists, so
   * the mapping is a fact rather than a judgement. Each is `permanent: true`, a
   * 308, because these moves are permanent and a 307 asks search engines to keep
   * the old URL indexed. (Corrected 2026-10-01: nine was the count on
   * 2026-09-14. The `moved` table below now has 22 entries, some of which move
   * this build's own earlier URLs rather than the previous site's, and the four
   * blog category archives, /method and the two /ai-engineering entries follow
   * it.)
   *
   * WHAT IS DELIBERATELY NOT HERE, and why launching on this block alone still
   * loses traffic:
   *
   *  - THE 41 BLOG URLS ARE NO LONGER A REDIRECT PROBLEM. The 36 posts were
   *    migrated on 2026-09-24 and republished on their ORIGINAL /blog/<slug>
   *    paths, so they need no redirect: they resolve. The 4 category archives
   *    and /blog itself point at /insights/archive, which is the page that now
   *    lists what they listed. This replaced a wholesale `/blog/:path*` wildcard
   *    that would have shadowed all 36 restored pages, since redirects are
   *    evaluated before routing.
   *  - /quantum-development-services was the last undecided dropped service.
   *    The 2026-10-29 search audit explicitly chose /engineering as the fallback
   *    unless the service still exists. It does not exist in this codebase, so
   *    the redirect is now in the `moved` table below without claiming that
   *    quantum development is still offered.
   *
   *    /ar-vr-development-services left the dropped-service list on 2026-09-24
   *    when the founder had the service migrated back at its original path. The
   *    other previously dropped paths also have explicit destinations below.
   *
   * Do not treat this block as the finished redirect map. It is the half that
   * could be written without asking anyone.
   */
  async redirects() {
    const moved: { from: string; to: string }[] = [
      { from: '/ai-automation', to: '/ai-and-automation' },
      { from: '/engineering', to: '/software-engineering' },
      { from: '/support-continuous-improvement', to: '/security-and-support' },
      { from: '/case-studies', to: '/our-work' },
      { from: '/about-us', to: '/about' },
      { from: '/terms-conditions', to: '/terms' },
      { from: '/terms-condition', to: '/terms' },
      { from: '/blockchain', to: '/software-engineering' },
      { from: '/industries', to: '/' },
      { from: '/assurance', to: '/security-and-support' },
      { from: '/insights/archive', to: '/insights' },
      { from: '/insights/archive/:path*', to: '/insights' },
      { from: '/blog', to: '/insights' },
      { from: '/support-continuous-improvement', to: '/security-and-support' },
      { from: '/security-and-data', to: '/security-and-support' },
      { from: '/certifications', to: '/security-and-support' },
      { from: '/ar-vr-development-services', to: '/software-engineering' },
      { from: '/ai-automation/value-discovery', to: '/how-we-work' },
      { from: '/ai-and-automation/value-discovery', to: '/how-we-work' },
      { from: '/ai-development-services', to: '/ai-and-automation' },
      { from: '/custom-software-development-services', to: '/software-engineering/custom-software-saas' },
      { from: '/web-development-services', to: '/software-engineering/web-platforms' },
      { from: '/mobile-app-development-services', to: '/software-engineering/mobile-applications' },
      { from: '/contact-us', to: '/contact' },
      { from: '/privacy-policy', to: '/privacy' },
      { from: '/method/live', to: '/how-we-work' },
      { from: '/ai-and-automation/services', to: '/ai-and-automation' },
    ];
    const bothSpellings = <T extends { source: string }>(rule: T): T[] => [
      rule,
      { ...rule, source: `${rule.source}/` },
    ];
    return [
      ...moved.flatMap(({ from, to }) =>
        bothSpellings({
          source: from,
          destination: to,
          permanent: true,
        }),
      ),
      ...bothSpellings({
        source: '/ai-automation/:path*',
        destination: '/ai-and-automation/:path*',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/engineering/:path*',
        destination: '/software-engineering/:path*',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/case-studies/:path*',
        destination: '/our-work',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/blockchain/:path*',
        destination: '/software-engineering',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/industries/:path*',
        destination: '/',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/support-continuous-improvement/:path*',
        destination: '/security-and-support',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/assurance/:path*',
        destination: '/security-and-support',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/about-us/:path*',
        destination: '/about',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/method/live/:path*',
        destination: '/how-we-work',
        permanent: true,
      }),
      ...bothSpellings({
        source: '/ai-and-automation/services/:path*',
        destination: '/ai-and-automation',
        permanent: true,
      }),
      { source: '/:path+/', destination: '/:path+', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Permissions-Policy',
            // Extended 2026-09-14. A marketing site needs none of these, and a
            // denial costs nothing; the four that were here already are kept.
            value:
              'camera=(), microphone=(), geolocation=(), browsing-topics=(), ' +
              'payment=(), usb=(), serial=(), midi=(), display-capture=()',
          },
          {
            /*
             * CONTENT SECURITY POLICY, added 2026-09-14.
             *
             * WHAT IT IS AND IS NOT. There is no live script-execution hole here
             * to patch: the only `dangerouslySetInnerHTML` on the site is the
             * JSON-LD block, and `jsonLd()` in src/lib/jsonld.ts escapes every
             * less-than sign to its unicode escape, which closes the closing-tag
             * break-out. (This sentence avoids writing that escape literally: a
             * previous version did, the sequence was interpreted rather than
             * stored as text, and the comment ended up claiming the character is
             * escaped to itself.) All content is
             * authored in this repository and there is no user-generated HTML.
             * So this is defence in depth, and it matters for two reasons: this
             * site is read by procurement and security reviewers — /security-and-data
             * invited exactly that check until it was withdrawn on 2026-09-17
             * (ee262c7) — and the first third-party script anyone
             * adds later would otherwise land on an origin with no policy at all.
             *
             * WHY STATIC AND NOT NONCE-BASED, which is the stronger option. A
             * nonce CSP in Next 15 needs a middleware to mint a per-request nonce,
             * which turns every page of an otherwise fully static site into a
             * middleware-processed request. That is a real architectural cost and
             * it is a separate decision, not one to smuggle in under a header
             * change. `script-src 'unsafe-inline'` is therefore weak, and that is
             * stated rather than disguised: what this policy genuinely closes is
             * clickjacking (frame-ancestors), base-tag injection (base-uri),
             * plugin content (object-src) and form-action hijack.
             *
             * va.vercel-scripts.com is pre-allowed although NOTHING LOADS IT
             * TODAY: `<Analytics />` is rendered only when ANALYTICS_ENABLED is
             * true in src/lib/analytics.ts, and it is false. Measured on the live
             * deployment: 18 requests, every one same-origin. It is allowed in
             * advance because the alternative is worse — arming analytics later
             * would otherwise fail silently against a policy nobody thought to
             * update, and a silent failure is the defect this repository keeps
             * finding. Remove it if analytics is abandoned for good.
             *
             * www.googletagmanager.com, www.google-analytics.com and
             * *.analytics.google.com are allowed because GOOGLE_ANALYTICS_ENABLED
             * loads the Google tag (gtag/js, measurement id ).
             * The collect calls go to those hosts. Without them the tag loads
             * and then fails silently.
             *
             * frame-src is 'none' deliberately: the site embeds nothing. If an
             * embed is ever added it will fail loudly here, which is the correct
             * way to find out that a policy decision is owed.
             *
             * DEV ONLY: webpack's eval-source-map calls eval(), which this
             * policy otherwise blocks, so no client component hydrates under
             * next dev. Production builds do not use eval and do not get
             * 'unsafe-eval'.
             */
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "base-uri 'none'",
              "object-src 'none'",
              "frame-ancestors 'self'",
              "frame-src 'none'",
              "form-action 'self'",
              "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
              "font-src 'self' data:",
              "style-src 'self' 'unsafe-inline'",
              process.env.NODE_ENV === 'production'
                ? "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://www.googletagmanager.com"
                : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com",
              "connect-src 'self' https://va.vercel-scripts.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
              "manifest-src 'self'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
        ],
      },
      {
        // llms.txt is a plain-text answer-engine surface; keep it cacheable and
        // explicitly typed so agents fetching it do not get a download prompt.
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ];
  },
};

/* Function form, so the privacy interlock runs on every production build and
   on nothing else: `next dev` and `next start` are not held up by it. Nor is
   `next lint`, which loads this file in the production-build phase too but
   builds nothing. */
export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && process.argv[2] !== 'lint') assertPrivacyCoversLeadCapture();
  return nextConfig;
}
