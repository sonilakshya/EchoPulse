import Link from 'next/link';
import { PILOT, PRESENCE, GROWTH } from '@/lib/pricing';

/**
 * The hero's right side: the two ways to start, cheapest first (the free sample stays out of the hero, owner rule). Every price
 * is read from lib/pricing.ts.
 */
const STEPS = [
  {
    key: 'pilot',
    title: `The ${PILOT.name}`,
    price: `${PILOT.priceLabel} one-off`,
    line: '14 days of real work on your brand before any monthly plan. You keep everything made.',
    href: '/pilot',
  },
  {
    key: 'plans',
    title: 'Monthly plans',
    price: `From ${PRESENCE.priceLabel}/mo`,
    line: `${PRESENCE.name} or ${GROWTH.name}, month to month.`,
    href: '#plans',
  },
];

export default function StartPanel() {
  return (
    <aside className="sx-start" aria-labelledby="sx-start-h">
      <h2 id="sx-start-h" className="sx-start-h">Two ways to start</h2>
      <ol className="sx-steps">
        {STEPS.map((s, i) => (
          <li key={s.key}>
            <Link href={s.href} className="sx-step" data-track-location={`services_hero_${s.key}`}>
              <span className="sx-step-n" aria-hidden="true">{i + 1}</span>
              <span className="sx-step-body">
                <span className="sx-step-row">
                  <span className="sx-step-title">{s.title}</span>
                  <span className="sx-step-price">{s.price}</span>
                </span>
                <span className="sx-step-line">{s.line}</span>
              </span>
              <span className="sx-step-go" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="sx-start-foot">Websites, automations and software are fixed-price builds, quoted in writing before you pay.</p>
    </aside>
  );
}
