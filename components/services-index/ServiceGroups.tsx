import Link from '@/components/IntentLink';
import type { ResolvedGroup } from './data';

/**
 * The nine services as cards, in three groups. Each card is one link: the
 * service name carries the real <a>, and its ::after stretches over the whole
 * card, so the full card is clickable while a screen reader hears only the
 * service name as the link text, not the bullets. On phones the bullets are
 * hidden, so a card reads as name, outcome, price.
 */
export default function ServiceGroups({ groups }: { groups: ResolvedGroup[] }) {
  return (
    <div className="sx-groups">
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="sx-group" aria-labelledby={`sx-g-${g.id}`}>
          <header className="sx-group-head">
            <h2 id={`sx-g-${g.id}`} className="fn-h2 sx-group-h">{g.heading}</h2>
            <p className="sx-group-intro">{g.intro}</p>
          </header>
          <div className="sx-group-body">
            <ul className="sx-cards">
              {g.items.map(({ service: s, copy: c }) => (
                <li key={s.slug} className={c.wide ? 'sx-wide' : undefined}>
                  <article className="sx-card">
                    <h3 className="sx-name">
                      <Link href={`/services/${s.slug}`} className="sx-link" data-track-location={`services_card_${s.slug}`}>
                        {s.name}
                      </Link>
                      <span className="sx-go" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </span>
                    </h3>
                    <p className="sx-outcome">{c.outcome}</p>
                    {c.gets.length ? (
                      <ul className="sx-gets">
                        {c.gets.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    ) : null}
                    <p className="sx-price">
                      <span className="sx-price-main">{c.price.label} <strong>{c.price.value}</strong></span>
                      {c.price.note ? <span className="sx-price-note">{c.price.note}</span> : null}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
            {g.also?.length ? (
              <p className="sx-also">
                Also:{' '}
                {g.also.map((a, i) => (
                  <span key={a.href}>
                    {i > 0 ? (i === g.also!.length - 1 ? ' and ' : ', ') : null}
                    <Link href={a.href} data-track-location={`services_also_${g.id}_${i}`}>{a.label}</Link>
                    {a.note ? ` (${a.note})` : null}
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}
