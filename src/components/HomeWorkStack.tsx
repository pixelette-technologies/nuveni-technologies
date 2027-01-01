'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export type HomeWorkCard = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  cta: string;
  href: string;
};

const TONES = ['card-a', 'card-b', 'card-c', 'card-d'] as const;

function CardArt({ slug }: { slug: string }) {
  if (slug === 'fusio') {
    return (
      <svg viewBox="0 0 420 260" fill="none">
        <rect x="48" y="48" width="150" height="164" rx="16" stroke="#52B788" strokeWidth="2" />
        <rect x="222" y="78" width="150" height="104" rx="12" stroke="#D5DDD8" strokeWidth="2" />
        <path d="M198 130 H222" stroke="#52B788" strokeWidth="2" />
      </svg>
    );
  }
  if (slug === 'ayni-gold') {
    return (
      <svg viewBox="0 0 420 260" fill="none">
        <circle cx="120" cy="130" r="54" stroke="#1B4332" strokeWidth="2" />
        <circle cx="250" cy="130" r="54" stroke="#1B4332" strokeWidth="2" />
        <path d="M174 130 H196" stroke="#52B788" strokeWidth="3" />
      </svg>
    );
  }
  if (slug === 'accessible-intelligence-assessment') {
    return (
      <svg viewBox="0 0 420 260" fill="none">
        <path d="M60 190 L120 80 L180 150 L240 70 L300 160 L360 110" stroke="#52B788" strokeWidth="2" />
        <circle cx="120" cy="80" r="5" fill="#52B788" />
        <circle cx="240" cy="70" r="5" fill="#52B788" />
        <circle cx="360" cy="110" r="5" fill="#52B788" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 420 260" fill="none">
      <path d="M30 190 C90 190 110 60 180 60 S280 190 340 190 S390 110 400 80" stroke="#52B788" strokeWidth="2" />
      <path d="M30 90 C100 90 130 200 200 200 S300 70 360 70 S400 140 410 160" stroke="#D8EFE3" strokeWidth="1.5" />
      <circle cx="30" cy="190" r="6" fill="#52B788" />
      <circle cx="180" cy="60" r="6" fill="#52B788" />
      <circle cx="340" cy="190" r="6" fill="#52B788" />
      <circle cx="400" cy="80" r="6" fill="#52B788" />
    </svg>
  );
}

/**
 * Selected-work stack from the homepage revamp preview.
 *
 * Desktop cards are sticky and recede as the next card covers them. Narrow
 * viewports and reduced motion keep a normal stack.
 */
export function HomeWorkStack({ studies }: { studies: HomeWorkCard[] }) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const cards = [...stack.querySelectorAll<HTMLElement>('.stack-card')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 900px)');

    const reset = () => {
      cards.forEach(card => {
        card.style.transform = '';
        card.style.opacity = '';
      });
    };

    const onScroll = () => {
      if (reduce.matches || narrow.matches) {
        reset();
        return;
      }
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.transform = '';
          card.style.opacity = '';
          return;
        }
        const nextTop = next.getBoundingClientRect().top;
        const start = window.innerHeight;
        const end = window.innerHeight * 0.18;
        const raw = (start - nextTop) / (start - end);
        const t = Math.min(1, Math.max(0, raw));
        card.style.transform = `scale(${1 - t * 0.06})`;
        card.style.opacity = String(1 - t * 0.22);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reset();
    };
  }, [studies]);

  return (
    <div className="stack" id="stack" ref={stackRef}>
      {studies.map((study, i) => (
        <article className={`stack-card ${TONES[i % TONES.length]}`} key={study.slug}>
          <div>
            <p className="kicker">{study.kicker}</p>
            <h3>{study.title}</h3>
            <p>{study.summary}</p>
            <Link className="card-link" href={study.href}>
              {study.cta}
            </Link>
          </div>
          <div className="stack-card__art" aria-hidden="true">
            <CardArt slug={study.slug} />
          </div>
        </article>
      ))}
    </div>
  );
}
