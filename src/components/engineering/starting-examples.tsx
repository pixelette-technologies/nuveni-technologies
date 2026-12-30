/**
 * Presentational previews for Find your starting point. The words that
 * explain the example sit beside the figure, so the figure is hidden
 * from assistive technology.
 */

import { ArrowRight } from '@/components/Icons';

import styles from './engineering.module.css';

const times = [
  { label: 'Tue 09:00', selected: false },
  { label: 'Wed 14:30', selected: true },
  { label: 'Fri 11:00', selected: false },
];

export function BookingPortalExample() {
  return (
    <div aria-hidden className={styles.pair}>
      <div className={styles.mock}>
        <div className={styles.mockBar}>
          <span className={styles.mockTitle}>Book a time</span>
        </div>
        <div className={styles.mockBody}>
          <p className={styles.mockLabel}>Available times</p>
          <ul className={styles.slots}>
            {times.map(time => (
              <li key={time.label} className={time.selected ? styles.slotOn : styles.slot}>
                <span>{time.label}</span>
                {time.selected ? <span className={styles.slotState}>Selected</span> : null}
              </li>
            ))}
          </ul>
          <span className={styles.confirm}>Confirm booking</span>
        </div>
      </div>
      <div className={styles.mock}>
        <div className={styles.mockBar}>
          <span className={styles.mockTitle}>Staff</span>
        </div>
        <div className={styles.mockBody}>
          <p className={styles.mockLabel}>New booking</p>
          <p className={styles.mockFact}>Wed 14:30</p>
          <p className={styles.mockState}>Confirmed</p>
        </div>
      </div>
    </div>
  );
}

const documents = [
  { label: 'Photo ID', state: 'Received', open: false },
  { label: 'Proof of address', state: 'Still needed', open: true },
];

export function OnboardingExample() {
  return (
    <div aria-hidden className={styles.pair}>
      <div className={styles.mock}>
        <div className={styles.mockBar}>
          <span className={styles.mockTitle}>Your portal</span>
        </div>
        <div className={styles.mockBody}>
          <p className={styles.mockLabel}>Documents</p>
          <ul className={styles.slots}>
            {documents.map(item => (
              <li key={item.label} className={item.open ? styles.slotOn : styles.slot}>
                <span>{item.label}</span>
                <span className={styles.slotState}>{item.state}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.mock}>
        <div className={styles.mockBar}>
          <span className={styles.mockTitle}>Staff</span>
        </div>
        <div className={styles.mockBody}>
          <p className={styles.mockLabel}>Application</p>
          <p className={styles.mockState}>Needs review</p>
        </div>
      </div>
    </div>
  );
}

export function SchedulingBillingExample() {
  return (
    <div aria-hidden className={styles.flows}>
      <div className={styles.flow}>
        <div className={styles.flowSide}>
          <p className={styles.mockLabel}>Scheduling</p>
          <p className={styles.flowMain}>Job 1842</p>
          <p className={styles.flowState}>Complete</p>
        </div>
        <span className={styles.flowArrow}>
          <ArrowRight />
        </span>
        <div className={styles.flowSide}>
          <p className={styles.mockLabel}>Billing</p>
          <p className={styles.flowMain}>Draft invoice</p>
          <p className={styles.flowState}>Job 1842</p>
        </div>
      </div>
      <div className={styles.flow}>
        <div className={styles.flowSide}>
          <p className={styles.mockLabel}>Scheduling</p>
          <p className={styles.flowMain}>Job 1842</p>
          <p className={styles.flowState}>£480</p>
        </div>
        <span className={styles.flowArrow}>
          <ArrowRight />
        </span>
        <div className={`${styles.flowSide} ${styles.flowHeld}`}>
          <p className={styles.mockLabel}>Billing</p>
          <p className={styles.flowMain}>Amount mismatch · Needs review</p>
        </div>
      </div>
    </div>
  );
}
