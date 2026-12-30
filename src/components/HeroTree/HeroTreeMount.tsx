'use client';

/**
 * Loads the 3D hero tree after hydration.
 *
 * The flat mark stays in the ring. This layer covers it only after the meshes
 * exist. Delete this mount from the homepage and the SVG tree is the hero
 * mark again. Reduced motion never covers it.
 */

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';

const HeroTreeMark = dynamic(() => import('./HeroTreeMark'), { ssr: false });

export function HeroTreeMount() {
  const host = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(true);
  const [active, setActive] = useState(true);
  const [live, setLive] = useState(false);
  const markLive = useCallback(() => setLive(true), []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowed(!motion.matches);
    sync();
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const node = host.current;
    if (!node || !allowed) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, [allowed]);

  return (
    <div
      ref={host}
      className={live ? 'hero-tree hero-tree--live' : 'hero-tree'}
      aria-hidden="true"
    >
      {allowed ? <HeroTreeMark active={active} onLive={markLive} /> : null}
    </div>
  );
}

export default HeroTreeMount;
