import { PILOT, PRESENCE, GROWTH } from '@/lib/pricing';

/**
 * The hero's right side: a plain price anchor for the two ways to start,
 * cheapest first (the free sample stays out of the hero, owner rule). No links
 * or buttons in here: the hero has one ask, the book-a-call button. Every
 * price is read from lib/pricing.ts.
 */
const STEPS = [
  {
    key: 'pilot',
    title: `The ${PILOT.name}`,
    price: `${PILOT.priceLabel} one-off`,
    line: '14 days of real work on your brand before any monthly plan. You keep everything made.',
  },
  {
    key: 'plans',
    title: 'Monthly plans',
    price: `From ${PRESENCE.priceLabel}/mo`,
    line: `${PRESENCE.name} or ${GROWTH.name}, month to month.`,
  },
];

export default function StartPanel() {
  return (
    <aside className="sx-start" aria-labelledby="sx-start-h">
      <p id="sx-start-h" className="sx-start-h">Two ways to start</p>
      <ol className="sx-steps">
        {STEPS.map((s, i) => (
          <li key={s.key} className="sx-step">
            <span className="sx-step-n" aria-hidden="true">{i + 1}</span>
            <span className="sx-step-body">
              <span className="sx-step-row">
                <span className="sx-step-title">{s.title}</span>
                <span className="sx-step-price">{s.price}</span>
              </span>
              <span className="sx-step-line">{s.line}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="sx-start-foot">Websites, automations and software are fixed-price builds, quoted in writing before you pay.</p>
    </aside>
  );
}
