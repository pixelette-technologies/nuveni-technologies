'use client';

import { useEffect, useRef, useState, type AnimationEvent, type ReactNode } from 'react';

type Beat = 'run' | 'done' | 'rest';

type Step = {
  key: string;
  title: string;
  caption: string;
  detail: ReactNode;
  icon: ReactNode;
  agent?: boolean;
  human?: boolean;
};

const RUN_MS = 1000;
const DONE_MS = 420;
const REST_MS = 680;

function RobotIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3.25V6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="2.7" r="0.9" fill="currentColor" />
      <rect x="4.5" y="6.5" width="15" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9.2" cy="11.2" r="1" fill="currentColor" />
      <circle cx="14.8" cy="11.2" r="1" fill="currentColor" />
      <path d="M9 14.4h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.5 11H3M19.5 11H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.5 19.5c.8-3 2.8-4.5 5.5-4.5s4.7 1.5 5.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="wx-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.5 8.2 6.4 11.1 12.5 4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarkIcon({ children }: { children: ReactNode }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const supplySteps: Step[] = [
  {
    key: 'spot',
    title: 'Spot the delay',
    caption: 'Spot the delay',
    detail: <p>The delay is spotted before it affects the customer order.</p>,
    icon: (
      <MarkIcon>
        <path d="M4 16h10l2-4h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.6" />
      </MarkIcon>
    ),
  },
  {
    key: 'agent',
    agent: true,
    title: 'AI agent',
    caption: 'AI agent compares stock, delivery options and customer terms',
    detail: (
      <>
        <p>The agent compares stock, delivery options and customer terms.</p>
        <p>
          The alternate site can fulfil only part of the order. Both options go to Operations: split
          the shipment, or agree a new date.
        </p>
      </>
    ),
    icon: <RobotIcon />,
  },
  {
    key: 'human',
    human: true,
    title: 'Decision',
    caption: 'Operations approves a response',
    detail: (
      <>
        <p>Waiting for operations approval.</p>
        <p>The order update waits for that decision.</p>
      </>
    ),
    icon: <PersonIcon />,
  },
  {
    key: 'update',
    title: 'Update the order',
    caption: 'Update the order and record the decision',
    detail: <p>The order is updated and the decision is recorded.</p>,
    icon: (
      <MarkIcon>
        <ellipse cx="12" cy="7" rx="6" ry="2.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 7v10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V7" stroke="currentColor" strokeWidth="1.6" />
      </MarkIcon>
    ),
  },
];

const pharmacySteps: Step[] = [
  {
    key: 'flag',
    title: 'Flag the stalled request',
    caption: 'Flag the stalled request',
    detail: <p>The stalled request is flagged for the pharmacy team.</p>,
    icon: (
      <MarkIcon>
        <path d="M12 4l7 12H5L12 4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 9v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="14.5" r="0.8" fill="currentColor" />
      </MarkIcon>
    ),
  },
  {
    key: 'agent',
    agent: true,
    title: 'AI agent',
    caption: 'AI agent checks approved records',
    detail: (
      <p>
        The agent checks approved records, flags a missing piece of administrative information
        and routes the request to pharmacy team review.
      </p>
    ),
    icon: <RobotIcon />,
  },
  {
    key: 'human',
    human: true,
    title: 'Decision',
    caption: 'Pharmacy team reviews',
    detail: (
      <>
        <p>Task open pending review.</p>
        <p>The task stays open until the pharmacy team reviews it.</p>
      </>
    ),
    icon: <PersonIcon />,
  },
  {
    key: 'update',
    title: 'Update the task',
    caption: 'Update the task and log the action',
    detail: <p>The task is updated and the action is logged.</p>,
    icon: (
      <MarkIcon>
        <rect x="7" y="4" width="10" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 9h4M10 12h4M10 15h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </MarkIcon>
    ),
  },
];

function useWalk(count: number, startDelay: number) {
  const rootRef = useRef<HTMLElement>(null);
  const playingRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [beat, setBeat] = useState<Beat>('run');
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [pointerHold, setPointerHold] = useState(false);
  const [focusHold, setFocusHold] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(motion.matches);
    apply();
    setReady(true);
    motion.addEventListener('change', apply);
    return () => motion.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!visible || !ready || reduced || armed) return;
    const id = window.setTimeout(() => setArmed(true), startDelay);
    return () => window.clearTimeout(id);
  }, [visible, ready, reduced, armed, startDelay]);

  const playing =
    ready && armed && !reduced && visible && pageVisible && !pointerHold && !focusHold;
  playingRef.current = playing;

  useEffect(() => {
    if (!playing || beat === 'run') return;
    const ms = beat === 'done' ? DONE_MS : REST_MS;
    const id = window.setTimeout(() => {
      if (beat === 'done') {
        if (index >= count - 1) {
          setBeat('rest');
          return;
        }
        setIndex(index + 1);
        setBeat('run');
        return;
      }
      setIndex(0);
      setBeat('run');
    }, ms);
    return () => window.clearTimeout(id);
  }, [playing, beat, index, count]);

  useEffect(() => {
    if (!playing || beat !== 'run') return;
    const id = window.setTimeout(() => {
      if (playingRef.current) setBeat('done');
    }, RUN_MS + 120);
    return () => window.clearTimeout(id);
  }, [playing, beat, index]);

  function select(next: number) {
    setIndex(next);
    setBeat('run');
  }

  function onDrawEnd(event: AnimationEvent<HTMLElement>) {
    if (event.animationName !== 'wx-draw') return;
    if (!playingRef.current) return;
    setBeat(current => (current === 'run' ? 'done' : current));
  }

  return {
    rootRef,
    index,
    beat,
    reduced,
    paused: !playing,
    pointerHold,
    focusHold,
    setPointerHold,
    setFocusHold,
    select,
    onDrawEnd,
  };
}

function stepClass(index: number, current: number, beat: Beat, reduced: boolean) {
  if (reduced) return index === current ? 'is-active' : '';
  if (beat === 'rest' || index < current) return 'is-complete';
  if (index === current) return beat === 'run' ? 'is-active' : 'is-complete';
  return '';
}

export function WorkflowExamples() {
  const supply = useWalk(supplySteps.length, 0);
  const pharmacy = useWalk(pharmacySteps.length, 900);

  return (
    <div id="examples">
      <h2 className="h2" id="examples-heading">
        Illustrative workflows
      </h2>

      <Example
        domain="Supply chain"
        title="Resolve a supply delay before it affects a customer order"
        steps={supplySteps}
        panelId="supply-record"
        walk={supply}
      />

      <Example
        domain="Community pharmacy"
        title="Help pharmacy teams resolve stalled prescription requests"
        steps={pharmacySteps}
        panelId="pharmacy-record"
        note="Clinical queries go to a pharmacist."
        walk={pharmacy}
      />
    </div>
  );
}

function Example({
  domain,
  title,
  steps,
  panelId,
  note,
  walk,
}: {
  domain: string;
  title: string;
  steps: readonly Step[];
  panelId: string;
  note?: string;
  walk: ReturnType<typeof useWalk>;
}) {
  const headingId = `${panelId}-title`;
  const currentStep = steps[walk.index];

  return (
    <article
      className={['wx-example', walk.paused ? 'is-paused' : ''].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
      ref={walk.rootRef}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') walk.setPointerHold(true);
      }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse') walk.setPointerHold(false);
      }}
      onFocus={event => {
        const target = event.target;
        if (target instanceof HTMLElement && target.matches(':focus-visible')) {
          walk.setFocusHold(true);
        }
      }}
      onBlur={event => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        walk.setFocusHold(false);
      }}
      onAnimationEnd={walk.onDrawEnd}
    >
      <h3 className="h3" id={headingId}>
        <span className="wx-domain">{domain}</span>
        {title}
      </h3>
      <ol className="wx-flow">
        {steps.map((step, index) => {
          const state = stepClass(index, walk.index, walk.beat, walk.reduced);
          return (
            <li
              className={['wx-step', `wx-step--${index + 1}`, state, step.agent ? 'wx-step--agent' : '', step.human ? 'wx-step--human' : '']
                .filter(Boolean)
                .join(' ')}
              key={step.key}
            >
              <button
                type="button"
                className="wx-step__btn"
                aria-current={index === walk.index ? 'step' : undefined}
                aria-controls={panelId}
                onClick={() => walk.select(index)}
              >
                <span className="wx-mark">
                  <span className="wx-ring" aria-hidden="true">
                    <span className="wx-ring__track" />
                    <span className="wx-ring__draw" />
                  </span>
                  {step.icon}
                  <CheckIcon />
                </span>
                <span className="wx-step__copy">
                  {step.agent ? <span className="wx-badge">AI agent</span> : null}
                  {step.human ? <span className="wx-badge">Decision</span> : null}
                  <span className="wx-caption">{step.caption}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div
        className="wx-exception"
        id={panelId}
        aria-live={walk.reduced || walk.pointerHold || walk.focusHold ? 'polite' : 'off'}
        aria-atomic="true"
      >
        <div className="wx-exception__copy" key={currentStep.key}>
          <p className="wx-status">
            <b>{currentStep.title}</b>
          </p>
          {currentStep.detail}
        </div>
      </div>
      {note ? <p className="wx-note">{note}</p> : null}
    </article>
  );
}
