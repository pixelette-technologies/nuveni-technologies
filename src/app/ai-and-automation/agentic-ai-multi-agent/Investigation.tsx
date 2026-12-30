'use client';

import { useState } from 'react';

type PathId = 'delivery' | 'revenue';

const paths: Record<
  PathId,
  {
    label: string;
    sources: readonly string[];
    activity: string;
    finding: string;
  }
> = {
  delivery: {
    label: 'Check delivery costs',
    sources: [
      'Carrier invoices show what was charged.',
      'Dispatch records show the shipping service used.',
      'Customer terms set out which costs may be passed on.',
    ],
    activity:
      'Compared carrier invoices with dispatch records. When expedited shipping appeared more often, checked the customer’s terms for surcharge provisions.',
    finding:
      'Expedited shipping increased delivery costs. Review the flagged shipments against the customer’s terms to decide whether any charges can be passed on.',
  },
  revenue: {
    label: 'Check billed revenue',
    sources: [
      'Billing records show what was invoiced.',
      'Agreed pricing terms show the rates the customer should have been charged.',
      'Credit notes show recorded adjustments.',
    ],
    activity:
      'Compared invoices with agreed pricing. When several invoice lines came in below the agreed rate, checked the credit notes for an explanation.',
    finding:
      'Several invoice lines were billed below the agreed rate. The agent found no matching credit notes in the records it checked. Confirm whether a discount was authorised before deciding whether to correct the invoices.',
  },
};

const order: PathId[] = ['delivery', 'revenue'];

export function Investigation() {
  const [selected, setSelected] = useState<PathId>('delivery');
  const check = paths[selected];

  return (
    <div className="ax-study" id="investigation" aria-labelledby="investigation-heading">
      <div className="ax-study__head">
        <h2 className="h2" id="investigation-heading">
          Why did this account’s margin fall?
        </h2>
        <span className="ax-pill">Illustrative example</span>
      </div>
      <p className="ax-when">
        <b>When an agent helps</b> What it checks next depends on what it finds. When the steps are
        repeatable, a workflow is usually simpler.
      </p>
      <div className="ax-choices" role="group" aria-label="What the agent checks">
        {order.map(id => (
          <button
            key={id}
            type="button"
            className="ax-choice"
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
          >
            {paths[id].label}
          </button>
        ))}
      </div>
      <div className="ax-panes">
        <section className="ax-pane" aria-label="Approved sources">
          <h3>Approved sources</h3>
          <p className="ax-lock">
            <LockIcon />
            Read-only access
          </p>
          <ul>
            {check.sources.map(line => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <section className="ax-pane" aria-label="Agent activity">
          <h3>Agent activity</h3>
          <p className="ax-copy">{check.activity}</p>
        </section>
        <section className="ax-pane ax-pane--finding" aria-label="Findings for Finance">
          <h3>Findings for Finance</h3>
          <p className="ax-copy">{check.finding}</p>
        </section>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="6" y="11" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 11V8a3.5 3.5 0 017 0v3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
