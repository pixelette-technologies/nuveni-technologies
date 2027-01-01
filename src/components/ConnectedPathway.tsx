'use client';

import { useEffect, useRef } from 'react';

/**
 * Homepage hero visual: connected systems moving from A to B.
 *
 * Matches the approved homepage revamp preview: Deep Forest panel, two
 * pathways, travelling pulses, and nodes that grow when the pointer is near.
 * Reduced motion keeps the drawing and drops the pulses.
 */
export function ConnectedPathway() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const pathA = stage.querySelector<SVGPathElement>('#pathA');
    const pathB = stage.querySelector<SVGPathElement>('#pathB');
    const pulseA = stage.querySelector<SVGCircleElement>('#pulseA');
    const pulseB = stage.querySelector<SVGCircleElement>('#pulseB');
    const nodes = [...stage.querySelectorAll<SVGCircleElement>('.hero__node')];
    if (!pathA || !pathB || !pulseA || !pulseB) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = true;
    let start = 0;

    const placePulse = (path: SVGPathElement, pulse: SVGCircleElement, t: number) => {
      const point = path.getPointAtLength((t % 1) * path.getTotalLength());
      pulse.setAttribute('cx', String(point.x));
      pulse.setAttribute('cy', String(point.y));
    };

    const draw = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 5200;
      placePulse(pathA, pulseA, t);
      placePulse(pathB, pulseB, t + 0.38);
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(draw);
      else raf = 0;
    };

    placePulse(pathA, pulseA, 0.18);
    placePulse(pathB, pulseB, 0.56);
    if (!reduce) raf = requestAnimationFrame(draw);

    const onMove = (event: PointerEvent) => {
      if (reduce) return;
      const box = stage.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 640;
      const y = ((event.clientY - box.top) / box.height) * 520;
      nodes.forEach(node => {
        const dx = Number(node.getAttribute('cx')) - x;
        const dy = Number(node.getAttribute('cy')) - y;
        node.setAttribute('r', Math.hypot(dx, dy) < 48 ? '10' : '7');
      });
    };

    const onLeave = () => {
      nodes.forEach(node => node.setAttribute('r', '7'));
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduce && !raf) raf = requestAnimationFrame(draw);
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.05 },
    );
    const hero = stage.closest('.hero') ?? stage;
    watch.observe(hero);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      watch.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="hero__stage" id="heroStage" ref={stageRef} aria-hidden="true">
      <svg viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" role="presentation">
        <path
          id="pathA"
          d="M78 400 C 176 400, 206 92, 318 92 S 446 400, 528 400 S 578 268, 586 214"
          fill="none"
          stroke="#d8efe3"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          id="pathB"
          d="M78 248 C 188 248, 220 426, 326 426 S 448 98, 536 98 S 578 240, 586 286"
          fill="none"
          stroke="#52b788"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <g fill="#52b788">
          <circle className="hero__node" cx="78" cy="400" r="7" />
          <circle className="hero__node" cx="318" cy="92" r="7" />
          <circle className="hero__node" cx="528" cy="400" r="7" />
          <circle className="hero__node" cx="586" cy="214" r="7" />
          <circle className="hero__node" cx="78" cy="248" r="7" />
          <circle className="hero__node" cx="326" cy="426" r="7" />
          <circle className="hero__node" cx="536" cy="98" r="7" />
          <circle className="hero__node" cx="586" cy="286" r="7" />
        </g>
        <circle className="hero__pulse" id="pulseA" r="5.5" fill="#fcfcfb" />
        <circle className="hero__pulse" id="pulseB" r="5.5" fill="#d8efe3" />
      </svg>
    </div>
  );
}
