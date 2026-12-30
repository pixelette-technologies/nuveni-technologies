'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import styles from './support.module.css';

export type WorkflowState = {
  id: string;
  title: string;
  carrier: string;
  result: string;
  tone: 'late' | 'transit';
  body: string;
};

/**
 * One order, two readings. The carrier status stays put. Only the workflow
 * result and the explanation change, so the comparison is the point.
 */
export function WorkflowChange({ states }: { states: readonly WorkflowState[] }) {
  const [activeId, setActiveId] = useState(states[0]?.id ?? '');
  const [flash, setFlash] = useState(false);
  const [reduce, setReduce] = useState(false);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = states.find(state => state.id === activeId) ?? states[0];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  if (!active) return null;

  function select(id: string, moveFocus: boolean) {
    if (id === activeId) {
      if (moveFocus) tabs.current[id]?.focus();
      return;
    }
    setActiveId(id);
    if (reduce) {
      setFlash(false);
    } else {
      setFlash(false);
      requestAnimationFrame(() => setFlash(true));
    }
    if (moveFocus) tabs.current[id]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = states.findIndex(state => state.id === activeId);
    if (index < 0) return;
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % states.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + states.length) % states.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = states.length - 1;
    else return;
    event.preventDefault();
    const id = states[next]?.id;
    if (id) select(id, true);
  }

  return (
    <div className={styles.panel}>
      <div
        aria-label="Shipment status example"
        className={styles.tabs}
        onKeyDown={onKeyDown}
        role="tablist"
      >
        {states.map(state => {
          const selected = state.id === active.id;
          return (
            <button
              key={state.id}
              ref={node => {
                tabs.current[state.id] = node;
              }}
              aria-controls="support-example-panel"
              aria-selected={selected}
              className={styles.tab}
              id={`support-tab-${state.id}`}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
              onClick={() => select(state.id, false)}
            >
              {state.title}
            </button>
          );
        })}
      </div>
      <div
        aria-labelledby={`support-tab-${active.id}`}
        aria-live="polite"
        className={styles.panelBody}
        id="support-example-panel"
        role="tabpanel"
      >
        <p className={styles.note}>{active.body}</p>
        <div className={styles.compare}>
          <div>
            <p className={styles.fieldLabel}>Carrier status</p>
            <p className={`${styles.chip} ${styles.chipCarrier}`}>{active.carrier}</p>
          </div>
          <svg aria-hidden className={styles.arrow} viewBox="0 0 24 24">
            <path
              d="M4 12h14M14 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.75"
            />
          </svg>
          <div>
            <p className={styles.fieldLabel}>Workflow result</p>
            <p
              className={`${styles.chip} ${active.tone === 'late' ? styles.chipLate : styles.chipTransit} ${flash ? styles.chipFlash : ''}`}
              onAnimationEnd={() => setFlash(false)}
            >
              {active.result}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
