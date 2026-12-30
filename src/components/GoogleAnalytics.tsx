'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { GOOGLE_ANALYTICS_ENABLED, GOOGLE_ANALYTICS_ID } from '@/lib/analytics';
import { PRIVACY_CHANGE_EVENT, googleAnalyticsAllowed } from '@/lib/privacy';

/**
 * The Google tag. No measurement id is configured.
 *
 * Loaded only after the visitor has not objected. Privacy choices writes
 * `pt-analytics = off` and broadcasts `PRIVACY_CHANGE_EVENT`; this listens
 * and stops further hits on that same visit. The script is `gtag/js`. The
 * pasted snippet used `gtm.js` and omitted `gtag('config')`, which would not
 * measure anything.
 *
 * The first page view is the config call in the inline tag. Later client
 * navigations call config again, because the tag does not see Next's router.
 * The first effect is skipped so that view is not sent twice.
 *
 * Advertising storage stays denied. This is site measurement, not an ads tag.
 */

type Gtag = (...args: unknown[]) => void;

const DISABLE_KEY = `ga-disable-${GOOGLE_ANALYTICS_ID}`;

function readGtag(): Gtag | undefined {
  return (window as Window & { gtag?: Gtag }).gtag;
}

function applyConsent(on: boolean) {
  (window as unknown as Record<string, boolean>)[DISABLE_KEY] = !on;
  const gtag = readGtag();
  if (!gtag) return;
  gtag('consent', 'update', {
    analytics_storage: on ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  const skipFirstView = useRef(true);

  useEffect(() => {
    if (!GOOGLE_ANALYTICS_ENABLED) return;
    const sync = () => {
      const next = googleAnalyticsAllowed();
      applyConsent(next);
      setOn(next);
    };
    sync();
    window.addEventListener(PRIVACY_CHANGE_EVENT, sync);
    return () => window.removeEventListener(PRIVACY_CHANGE_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!on) return;
    if (skipFirstView.current) {
      skipFirstView.current = false;
      return;
    }
    readGtag()?.('config', GOOGLE_ANALYTICS_ID, { page_path: pathname });
  }, [on, pathname]);

  if (!GOOGLE_ANALYTICS_ENABLED || !on) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ANALYTICS_ID}');
        `}
      </Script>
    </>
  );
}
