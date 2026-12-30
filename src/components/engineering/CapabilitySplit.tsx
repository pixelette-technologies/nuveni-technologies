import type { ReactNode } from 'react';

import styles from './engineering.module.css';

export function CapabilitySplit({
  id,
  title,
  intro,
  visual,
  examples,
}: {
  id: string;
  title: string;
  intro: string;
  visual: ReactNode;
  examples: { title: string; body: ReactNode }[];
}) {
  const headingId = `${id}-heading`;
  return (
    <section className={`sec ${styles.anchor}`} id={id} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={styles.cap}>
          <div className={styles.capCopy}>
            <h2 className="h2" id={headingId}>
              {title}
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              {intro}
            </p>
          </div>
          <div className={styles.capVisual}>{visual}</div>
          <ul className={styles.capExamples}>
            {examples.map(example => (
              <li className={styles.example} key={example.title}>
                <h3>{example.title}</h3>
                <p className="body">{example.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
