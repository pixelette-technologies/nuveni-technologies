'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

type Stage = {
  name: string;
  body: string;
  href: string;
  link: string;
};

const METHOD_STATES = [
  [
    { x: 0.14, y: 0.78 },
    { x: 0.36, y: 0.22 },
    { x: 0.64, y: 0.64 },
    { x: 0.86, y: 0.3 },
  ],
  [
    { x: 0.12, y: 0.68 },
    { x: 0.38, y: 0.32 },
    { x: 0.62, y: 0.6 },
    { x: 0.88, y: 0.24 },
  ],
  [
    { x: 0.18, y: 0.64 },
    { x: 0.4, y: 0.24 },
    { x: 0.66, y: 0.64 },
    { x: 0.84, y: 0.3 },
  ],
] as const;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Discover / Deliver / Run from the homepage revamp preview.
 *
 * Desktop pins the section and steps the highlight with scroll. The canvas
 * morphs a process drawing across the three stages. Narrow viewports unpin
 * and still step the highlight as the section crosses the viewport.
 */
export function HomeMethod({ stages }: { stages: readonly Stage[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const canvas = canvasRef.current;
    const stepsEl = stepsRef.current;
    if (!pin || !canvas || !stepsEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const steps = [...stepsEl.querySelectorAll('li')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 900px)');
    let progress = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const methodNodes = (p: number, w: number, h: number) => {
      const scaled = Math.min(Math.max(p, 0), 0.999) * 2;
      const from = Math.floor(scaled);
      const t = scaled - from;
      const a = METHOD_STATES[from];
      const b = METHOD_STATES[Math.min(from + 1, 2)];
      return a.map((node, i) => ({
        x: lerp(node.x, b[i].x, t) * w,
        y: lerp(node.y, b[i].y, t) * h,
      }));
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const p = progress;
      const nodes = methodNodes(p, w, h);
      const stage = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;

      ctx.strokeStyle = '#2a3330';
      ctx.lineWidth = 1;
      const rows = Math.max(4, Math.floor((h - 64) / 56));
      for (let i = 0; i < rows; i++) {
        const y = 36 + i * ((h - 72) / Math.max(rows - 1, 1));
        ctx.beginPath();
        ctx.moveTo(28, y);
        ctx.lineTo(w - 28, y);
        ctx.stroke();
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = stage === 0 ? '#6f8f80' : '#52B788';
      ctx.lineWidth = stage === 0 ? 2.4 : 3.2;
      ctx.setLineDash(stage === 0 ? [8, 10] : []);
      ctx.beginPath();
      nodes.forEach((n, i) => {
        if (i === 0) ctx.moveTo(n.x, n.y);
        else ctx.lineTo(n.x, n.y);
      });
      if (stage === 2) ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      nodes.forEach((n, i) => {
        const on = stage === 0 ? i < 2 : stage === 1 ? i < 4 : true;
        ctx.beginPath();
        ctx.fillStyle = on ? '#52B788' : '#2a3330';
        ctx.arc(n.x, n.y, on ? 11 : 7, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const setStep = (next: number) => {
      progress = next;
      draw();
      const idx = next < 0.34 ? 0 : next < 0.67 ? 1 : 2;
      steps.forEach((step, i) => {
        step.classList.toggle('is-active', i === idx);
        step.classList.toggle('is-done', i < idx);
      });
    };

    const onScroll = () => {
      if (reduce.matches) {
        setStep(1);
        steps.forEach(step => step.classList.add('is-active'));
        return;
      }
      if (!narrow.matches) {
        const rect = pin.getBoundingClientRect();
        const span = pin.offsetHeight - window.innerHeight;
        const raw = span > 0 ? -rect.top / span : 0;
        setStep(Math.min(1, Math.max(0, raw)));
        return;
      }
      const section = pin.closest('#how-we-work') ?? pin;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.75;
      const end = window.innerHeight * 0.35;
      const raw = (start - rect.top) / (start - end + rect.height);
      setStep(Math.min(1, Math.max(0, raw)));
    };

    resize();
    onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [stages]);

  return (
    <div className="method-pin" id="methodPin" ref={pinRef}>
      <div className="method-sticky">
        <div className="wrap method-layout">
          <div className="method-copy">
            <h2 id="how-we-work-heading">Discover, Deliver, Run</h2>
            <ol className="method-steps" id="methodSteps" ref={stepsRef}>
              {stages.map((stage, i) => (
                <li className={i === 0 ? 'is-active' : undefined} key={stage.name}>
                  <h3>{stage.name}</h3>
                  <p>{stage.body}</p>
                  <Link href={stage.href}>{stage.link}</Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="method-canvas-wrap">
            <canvas id="process" ref={canvasRef} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
