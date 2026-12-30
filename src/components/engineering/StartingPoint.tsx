'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import styles from './engineering.module.css';
import {
  BookingPortalExample,
  OnboardingExample,
  SchedulingBillingExample,
} from './starting-examples';

type ChoiceId = 'build' | 'improve' | 'connect';

const ORDER: ChoiceId[] = ['build', 'improve', 'connect'];

const HASH_TO_CHOICE: Record<string, ChoiceId> = {
  'new-product': 'build',
  'existing-product': 'improve',
  systems: 'connect',
};

const CHOICE_HASH: Record<ChoiceId, string> = {
  build: 'new-product',
  improve: 'existing-product',
  connect: 'systems',
};

const choices: {
  id: ChoiceId;
  label: string;
  deliver: string;
  situation: string;
  name: string;
  detail: string;
  preview: ReactNode;
}[] = [
  {
    id: 'build',
    label: 'Build a product',
    deliver: 'What we can build',
    situation: 'Your team takes bookings by email and checks availability in a spreadsheet.',
    name: 'A customer booking portal',
    detail:
      'Customers see available times, book online and get a confirmation. Staff use a dashboard to view bookings and manage changes.',
    preview: <BookingPortalExample />,
  },
  {
    id: 'improve',
    label: 'Improve a product',
    deliver: 'What we can improve',
    situation:
      'Customers already use your portal, but onboarding stalls when documents are missing. Staff chase updates by email.',
    name: 'A clearer onboarding flow inside your existing portal',
    detail:
      'Customers see what’s outstanding and can upload it in the portal. Staff see which applications need review.',
    preview: <OnboardingExample />,
  },
  {
    id: 'connect',
    label: 'Connect systems',
    deliver: 'What we can connect',
    situation:
      'Staff mark jobs as complete in scheduling, then enter the same details again in billing.',
    name: 'A scheduling-to-billing integration',
    detail:
      'Approved job details flow into billing as a draft invoice. A mismatch is held for review before invoicing.',
    preview: <SchedulingBillingExample />,
  },
];

export function StartingPoint() {
  const [choice, setChoice] = useState<ChoiceId>('build');
  const buttons = useRef<Record<ChoiceId, HTMLButtonElement | null>>({
    build: null,
    improve: null,
    connect: null,
  });
  const baseId = useId();

  useEffect(() => {
    const apply = () => {
      const next = HASH_TO_CHOICE[window.location.hash.replace('#', '')];
      if (next) setChoice(next);
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  function select(next: ChoiceId, focus = false) {
    setChoice(next);
    const hash = `#${CHOICE_HASH[next]}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
    if (focus) buttons.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = ORDER.indexOf(choice);
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % ORDER.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (index - 1 + ORDER.length) % ORDER.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = ORDER.length - 1;
    else return;
    event.preventDefault();
    select(ORDER[next], true);
  }

  return (
    <section className={styles.start} id="starting-point" aria-labelledby="starting-heading">
      <div id="new-product" className={styles.jump} />
      <div id="existing-product" className={styles.jump} />
      <div id="systems" className={styles.jump} />
      <div className="wrap">
        <h2 className="h2" id="starting-heading">
          Find your starting point
        </h2>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Find your starting point"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
        >
          {choices.map(item => {
            const selected = choice === item.id;
            return (
              <button
                key={item.id}
                ref={node => {
                  buttons.current[item.id] = node;
                }}
                className={styles.tab}
                id={`${baseId}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-${item.id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {choices.map(item => {
          const selected = choice === item.id;
          return (
            <div
              key={item.id}
              className={styles.panel}
              role="tabpanel"
              id={`${baseId}-${item.id}-panel`}
              aria-labelledby={`${baseId}-${item.id}`}
              hidden={!selected}
            >
              <div className={styles.stage}>
                <div className={styles.situation}>
                  <h3 className={styles.colLabel}>Current situation</h3>
                  <p>{item.situation}</p>
                </div>
                <div className={styles.offer}>
                  <h3 className={styles.colLabel}>{item.deliver}</h3>
                  <p className={styles.solution}>
                    <strong>{item.name}</strong>
                  </p>
                  <p className={styles.detail}>{item.detail}</p>
                  <div className={styles.preview}>
                    <p className={styles.caption}>Illustrative example</p>
                    {item.preview}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
