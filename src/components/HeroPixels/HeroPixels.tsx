'use client';

/**
 * Homepage hero artwork. The finished still is in the first paint. Motion
 * covers it only when the visitor has not asked for reduced motion, and only
 * after the first frame has drawn. A lost context puts the still back.
 */

import dynamic from 'next/dynamic';
import { Component, useEffect, useState, type ReactNode } from 'react';

const HeroPixelsMark = dynamic(() => import('./HeroPixelsMark'), { ssr: false });

class AssemblyBoundary extends Component<{ children: ReactNode; onError: () => void }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function HeroPixels({ compact = false }: { compact?: boolean }) {
  const [motion, setMotion] = useState<'pending' | 'play' | 'still'>('pending');
  const [live, setLive] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const next = media.matches ? 'still' : 'play';
      document.documentElement.dataset.heroMotion = next;
      setMotion(next);
      if (next === 'still') setLive(false);
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const showCanvas = motion === 'play';
  const className = [
    'hero-offer__art',
    compact ? 'hero-offer__art--compact' : '',
    live && motion === 'play' ? 'hero-offer__art--live' : '',
    motion === 'still' ? 'hero-offer__art--still' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className} aria-hidden="true">
      <img
        alt=""
        className="hero-offer__still"
        decoding="async"
        height={490}
        src="/hero/pixel-assembly.png"
        width={612}
      />
      {showCanvas ? (
        <AssemblyBoundary onError={() => setMotion('still')}>
          <div className="hero-offer__stage">
            <HeroPixelsMark
              onFail={() => setMotion('still')}
              onLive={() => setLive(true)}
              onSettled={() => undefined}
            />
          </div>
        </AssemblyBoundary>
      ) : null}
    </div>
  );
}

export default HeroPixels;
