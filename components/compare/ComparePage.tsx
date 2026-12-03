import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE, staticBookingUrl } from '@/lib/links';
import { READ_DATE, READ_DATE_ISO, READ_DATE_SHORT, type ComparePageData } from '@/lib/compareData';

/**
 * One comparison page (/compare/ad-creative-agencies, /compare/ai-search-services).
 *
 * Server component. The only client code is the booking button island. The
 * visual language follows app/what-is-echopulse-media/page.tsx (cream page,
 * ink type, orange accent, hairline rules), scoped under `cp-` so it cannot
 * collide with that page's `wi-` classes.
 *
 * Order matters for answer engines: the H1 is followed directly by a
 * two-sentence quick answer with the numbers and the read date, then the
 * method, then the table. Every row's figure lives in lib/compareData.ts.
 */

const SITE_URL = 'https://echopulse.media';
const ACCENT = '#E8541A';

export default function ComparePage({ data }: { data: ComparePageData }) {
  const pageUrl = `${SITE_URL}${data.path}`;
  const t = data.trackPrefix;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: data.h1,
        description: data.quickAnswer,
        datePublished: READ_DATE_ISO,
        dateModified: READ_DATE_ISO,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        author: { '@type': 'Person', name: 'Lakshya Soni', url: `${SITE_URL}/about/lakshya-soni` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#list` },
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#list`,
        name: data.h1,
        description: `Providers read on their own websites on ${READ_DATE}. Not ranked.`,
        itemListOrder: 'https://schema.org/ItemListUnordered',
        numberOfItems: data.providers.length,
        itemListElement: data.providers.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.name,
          url: p.url.startsWith('/') ? `${SITE_URL}${p.url}` : p.url,
          ...(p.isEchoPulse ? { item: { '@id': `${SITE_URL}/#organization` } } : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        isPartOf: { '@id': `${pageUrl}#webpage` },
        mainEntity: data.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: data.breadcrumbService.label, item: `${SITE_URL}${data.breadcrumbService.href}` },
          { '@type': 'ListItem', position: 4, name: data.h1, item: pageUrl },
        ],
      },
    ],
  };

  const publishedCount = data.providers.filter((p) => !p.isEchoPulse && p.published).length;
  const otherCount = data.providers.filter((p) => !p.isEchoPulse).length;

  return (
    <>
      <Nav />

      <main id="main" className="cp-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        {/* ── Answer first ───────────────────────────────────────────────── */}
        <section className="cp-hero">
          <nav aria-label="Breadcrumb" className="cp-crumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <Link href={data.breadcrumbService.href}>{data.breadcrumbService.label}</Link>
            <span aria-hidden="true">/</span>
            <span>Compared</span>
          </nav>
          <p className="cp-eyebrow">{data.eyebrow}</p>
          <h1 className="cp-h1">{data.h1}</h1>
          <div className="cp-answer" role="note" aria-label="Quick answer">
            <p className="cp-answer-label">Quick answer</p>
            <p className="cp-answer-text">{data.quickAnswer}</p>
          </div>
          <ul className="cp-stats" aria-label="At a glance">
            <li><strong>{otherCount}</strong><span>providers read on their own sites</span></li>
            <li><strong>{publishedCount}</strong><span>print a price on the page</span></li>
            <li><strong>{otherCount - publishedCount}</strong><span>publish no figure</span></li>
            <li><strong>{READ_DATE_SHORT}</strong><span>date every page was read</span></li>
          </ul>
          <div className="cp-cta-row">
            <a href="#table" className="cp-ghost-btn">See the table</a>
            <ICPBookButton label={BOOK_CALL_LABEL} location={`${t}_hero`} accent={ACCENT} size="lg" fullWidthMobile />
          </div>
          <p className="cp-reassure">{BOOK_CALL_REASSURANCE}</p>
          <p className="cp-meta">
            By <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media. Prices read on {READ_DATE}.
          </p>
        </section>

        {/* ── Method ─────────────────────────────────────────────────────── */}
        <section className="cp-method" aria-labelledby="method-heading">
          <p className="cp-eyebrow">Method</p>
          <h2 id="method-heading" className="cp-h2">How we compared</h2>
          <ol className="cp-steps">
            {data.method.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
        </section>

        {/* ── Table ──────────────────────────────────────────────────────── */}
        <section className="cp-table-sec" id="table" aria-labelledby="table-heading">
          <p className="cp-eyebrow">The comparison</p>
          <h2 id="table-heading" className="cp-h2">Every provider, as its own site states it</h2>
          <p className="cp-intro">
            Not a ranking. Each name links to the exact page we read on {READ_DATE}. Prices change, so check the page before you buy.
          </p>
          <div className="cp-table-wrap">
            <table className="cp-table">
              <caption className="cp-sr">
                {data.h1}. Read on {READ_DATE}.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Provider</th>
                  <th scope="col">Who it is for</th>
                  <th scope="col">Published price</th>
                  <th scope="col">What is included</th>
                  <th scope="col">Minimum term</th>
                </tr>
              </thead>
              <tbody>
                {data.providers.map((p) => (
                  <tr key={p.name} className={p.isEchoPulse ? 'cp-row-us' : undefined}>
                    <th scope="row" data-label="Provider">
                      {p.url.startsWith('/') ? (
                        <Link href={p.url}>{p.name}</Link>
                      ) : (
                        <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
                      )}
                      <span className="cp-type">{p.type}</span>
                      {p.isEchoPulse ? <span className="cp-us-tag">Our row. We sell this.</span> : null}
                    </th>
                    <td data-label="Who it is for">{p.forWho}</td>
                    <td data-label="Published price" className={p.published ? 'cp-price' : 'cp-price cp-price-none'}>{p.price}</td>
                    <td data-label="What is included">{p.included}</td>
                    <td data-label="Minimum term">{p.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cp-note">All pages read on {READ_DATE}. Figures are as written by each provider; where a page used a dash between two numbers we wrote &quot;to&quot;.</p>
        </section>

        {/* ── Types ──────────────────────────────────────────────────────── */}
        <section className="cp-types" aria-labelledby="types-heading">
          <p className="cp-eyebrow">Who each type is for</p>
          <h2 id="types-heading" className="cp-h2">Pick the type before the provider</h2>
          <ul className="cp-type-grid">
            {data.types.map((ty) => {
              const names = data.providers.filter((p) => p.type === ty.key).map((p) => p.name);
              return (
                <li key={ty.key}>
                  <h3>{ty.label}</h3>
                  <p>{ty.forWho}</p>
                  <p className="cp-watch"><b>Watch for:</b> {ty.watch}</p>
                  {names.length ? <p className="cp-type-names">On this page: {names.join(', ')}</p> : null}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Checklist ──────────────────────────────────────────────────── */}
        <section className="cp-check" aria-labelledby="check-heading">
          <p className="cp-eyebrow">How to choose</p>
          <h2 id="check-heading" className="cp-h2">A {data.checklist.length}-point checklist before you sign</h2>
          <ol className="cp-check-list">
            {data.checklist.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── EchoPulse, honestly ────────────────────────────────────────── */}
        <section className="cp-us" aria-labelledby="us-heading">
          <p className="cp-eyebrow">EchoPulse Media</p>
          <h2 id="us-heading" className="cp-h2">{data.echoPulse.heading}</h2>
          <div className="cp-us-grid">
            <div className="cp-us-copy">
              {data.echoPulse.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <p>
                <Link href={data.breadcrumbService.href} data-track-location={`${t}_service`}>
                  See how the {data.breadcrumbService.label} service works
                </Link>{' '}
                or <Link href="/pricing">see every plan and price</Link>.
              </p>
            </div>
            <dl className="cp-us-facts">
              {data.echoPulse.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Related ────────────────────────────────────────────────────── */}
        <section className="cp-related" aria-labelledby="related-heading">
          <p className="cp-eyebrow">Read next</p>
          <h2 id="related-heading" className="cp-h2">Related guides</h2>
          <ul className="cp-related-list">
            {data.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
                <span>{r.note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section className="cp-faq" aria-labelledby="faq-heading">
          <p className="cp-eyebrow">Questions</p>
          <h2 id="faq-heading" className="cp-h2">Frequently asked questions</h2>
          <dl className="cp-faq-list">
            {data.faq.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── CTA ────────────────────────────────────────────────────────── */}
        <section className="cp-cta">
          <h2 className="cp-h2">{data.ctaHeading}</h2>
          <p>{data.ctaText}</p>
          <div className="cp-cta-row">
            <ICPBookButton label={BOOK_CALL_LABEL} location={`${t}_footer`} accent={ACCENT} size="lg" fullWidthMobile />
            <Link href="/pricing" className="cp-text-link">See prices</Link>
          </div>
          <p className="cp-reassure cp-reassure-dark">
            Prefer a direct link?{' '}
            <a href={staticBookingUrl(`${t}_footer_link`)} data-track-location={`${t}_footer_link`} rel="noopener noreferrer" target="_blank">
              Open the booking page
            </a>
            .
          </p>
        </section>

        <style>{`
          .cp-page { background: #F2EEE7; color: #0C0C0B; font-family: Inter, sans-serif; overflow-x: clip; }
          .cp-page > section { max-width: 960px; margin: 0 auto; padding: 64px 24px; border-top: 1px solid rgba(12,12,11,0.08); }
          .cp-page > section.cp-table-sec { max-width: 1200px; }
          .cp-page p, .cp-page li, .cp-page dd { line-height: 1.7; color: #4A4740; font-size: 16px; }
          .cp-page a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; overflow-wrap: anywhere; }
          .cp-page a:hover { color: ${ACCENT}; }
          .cp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

          .cp-eyebrow { font-size: 10px !important; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: #8A867D !important; margin: 0 0 12px; }
          .cp-h1 { font-size: clamp(34px, 5vw, 58px); font-weight: 900; letter-spacing: -0.04em; line-height: 1.04; margin: 0 0 28px; max-width: 900px; }
          .cp-h2 { font-size: clamp(26px, 3.4vw, 38px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.12; margin: 0 0 20px; }
          .cp-intro { max-width: 720px; margin: 0 0 24px; }

          .cp-hero { padding-top: 140px !important; border-top: none !important; }
          .cp-crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13px; color: #8A867D; margin-bottom: 32px; }
          .cp-crumb a { color: #6E6B63; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; min-height: 44px; margin: -12px 0; }
          .cp-answer { max-width: 820px; padding: 22px 24px; border-radius: 18px; background: #fff; border: 1px solid rgba(12,12,11,0.1); border-left: 4px solid ${ACCENT}; margin: 0 0 24px; }
          .cp-answer-label { font-size: 11px !important; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: ${ACCENT} !important; margin: 0 0 6px; }
          .cp-answer-text { font-size: 18px !important; color: #2E2C28 !important; margin: 0; line-height: 1.65 !important; }
          .cp-stats { list-style: none; padding: 0; margin: 0 0 28px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; max-width: 820px; }
          .cp-stats li { display: flex; flex-direction: column; gap: 2px; padding: 16px 18px; border: 1px solid rgba(12,12,11,0.1); border-radius: 16px; background: rgba(255,255,255,0.5); }
          .cp-stats strong { font-size: 26px; font-weight: 900; letter-spacing: -0.03em; color: #0C0C0B; line-height: 1.15; }
          .cp-stats span { font-size: 13.5px; line-height: 1.45; color: #6E6B63; }
          .cp-cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
          .cp-page a.cp-ghost-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 26px; border: 1.5px solid #0C0C0B; border-radius: 999px; color: #0C0C0B; font-weight: 700; font-size: 15px; text-decoration: none; }
          .cp-page a.cp-ghost-btn:hover { background: #0C0C0B; color: #F2EEE7; }
          .cp-reassure { font-size: 14px !important; color: #6E6B63 !important; margin: 12px 0 0; }
          .cp-meta { font-size: 13.5px !important; color: #8A867D !important; margin: 24px 0 0; }
          .cp-meta a { font-weight: 500; color: #6E6B63; }

          .cp-steps { margin: 0; padding: 0; list-style: none; counter-reset: cp; display: flex; flex-direction: column; gap: 10px; max-width: 780px; }
          .cp-steps li { counter-increment: cp; position: relative; padding: 16px 18px 16px 62px; border: 1px solid rgba(12,12,11,0.1); border-radius: 16px; background: rgba(255,255,255,0.5); font-size: 15.5px; }
          .cp-steps li::before { content: counter(cp); position: absolute; left: 18px; top: 16px; width: 30px; height: 30px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-weight: 800; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; }

          .cp-table-wrap { border: 1px solid rgba(12,12,11,0.1); border-radius: 20px; background: #fff; overflow: hidden; }
          .cp-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
          .cp-table thead th { background: #0C0C0B; color: #F2EEE7; font-size: 11.5px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; text-align: left; padding: 14px 16px; }
          .cp-table thead th:nth-child(1) { width: 17%; }
          .cp-table thead th:nth-child(2) { width: 20%; }
          .cp-table thead th:nth-child(3) { width: 19%; }
          .cp-table thead th:nth-child(4) { width: 28%; }
          .cp-table thead th:nth-child(5) { width: 16%; }
          .cp-table tbody th, .cp-table tbody td { text-align: left; vertical-align: top; padding: 18px 16px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 14px; line-height: 1.6; color: #4A4740; overflow-wrap: anywhere; }
          .cp-table tbody th { font-weight: 700; color: #0C0C0B; }
          .cp-table tbody th a { font-size: 15.5px; font-weight: 800; }
          .cp-type { display: block; margin-top: 6px; font-size: 12px; font-weight: 600; color: #8A867D; letter-spacing: 0.2px; }
          .cp-price { color: #0C0C0B !important; font-weight: 700; }
          .cp-price-none { color: #8A867D !important; font-weight: 600; }
          .cp-row-us { background: #FBEDE5; }
          .cp-us-tag { display: inline-block; margin-top: 8px; padding: 3px 10px; border-radius: 999px; background: ${ACCENT}; color: #fff; font-size: 11px; font-weight: 800; letter-spacing: 0.4px; }
          .cp-note { font-size: 13.5px !important; color: #8A867D !important; margin: 14px 0 0; }

          .cp-type-grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .cp-type-grid li { padding: 24px; border: 1px solid rgba(12,12,11,0.1); border-radius: 20px; background: rgba(255,255,255,0.5); display: flex; flex-direction: column; gap: 8px; }
          .cp-type-grid li:last-child:nth-child(odd) { grid-column: 1 / -1; }
          .cp-type-grid h3 { font-size: 19px; font-weight: 800; letter-spacing: -0.02em; margin: 0; color: #0C0C0B; }
          .cp-type-grid p { margin: 0; font-size: 15px; line-height: 1.6; }
          .cp-watch b { color: #0C0C0B; }
          .cp-type-names { margin-top: auto !important; padding-top: 10px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 13.5px !important; color: #6E6B63 !important; }

          .cp-check-list { margin: 0; padding: 0; list-style: none; counter-reset: ck; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
          .cp-check-list li { counter-increment: ck; position: relative; padding: 18px 18px 18px 60px; border-radius: 16px; background: #fff; border: 1px solid rgba(12,12,11,0.08); }
          .cp-check-list li::before { content: counter(ck); position: absolute; left: 18px; top: 18px; width: 28px; height: 28px; border-radius: 8px; background: ${ACCENT}; color: #fff; font-weight: 800; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; }
          .cp-check-list h3 { font-size: 16.5px; font-weight: 800; margin: 0 0 4px; color: #0C0C0B; letter-spacing: -0.01em; }
          .cp-check-list p { margin: 0; font-size: 15px; line-height: 1.6; }

          .cp-us-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 28px; align-items: start; }
          .cp-us-copy p { margin: 0 0 16px; }
          .cp-us-facts { margin: 0; padding: 22px; border-radius: 20px; background: #0C0C0B; display: flex; flex-direction: column; gap: 14px; }
          .cp-us-facts dt { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${ACCENT}; }
          .cp-us-facts dd { margin: 2px 0 0; color: #F2EEE7 !important; font-size: 15px; line-height: 1.55; }

          .cp-related-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
          .cp-related-list li { display: flex; flex-direction: column; gap: 2px; padding: 16px 18px; border: 1px solid rgba(12,12,11,0.1); border-radius: 16px; background: rgba(255,255,255,0.5); }
          .cp-related-list a { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; }
          .cp-related-list span { font-size: 14px; color: #6E6B63; line-height: 1.5; }

          .cp-faq-list { margin: 0; }
          .cp-faq-list > div { padding: 20px 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
          .cp-faq-list > div:last-child { border-bottom: none; }
          .cp-faq-list dt { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 6px; }
          .cp-faq-list dd { margin: 0; }

          .cp-page > .cp-cta { max-width: none; background: #0C0C0B; border-top: none; padding: 80px max(24px, calc((100% - 912px) / 2)) 120px; }
          .cp-cta .cp-h2 { color: #F2EEE7; }
          .cp-cta p { max-width: 640px; color: rgba(242,238,231,0.75); margin: 0 0 24px; }
          .cp-page .cp-cta a.cp-text-link, .cp-page .cp-reassure-dark a { color: #F2EEE7; }
          .cp-text-link { display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; }
          .cp-page .cp-reassure-dark { color: rgba(242,238,231,0.6) !important; margin: 16px 0 0; }

          @media (max-width: 900px) {
            .cp-table-wrap { border: none; background: transparent; border-radius: 0; }
            .cp-table, .cp-table tbody, .cp-table tr, .cp-table th, .cp-table td { display: block; width: 100% !important; }
            .cp-table thead { display: none; }
            .cp-table tbody tr { margin: 0 0 14px; padding: 18px; border: 1px solid rgba(12,12,11,0.1); border-radius: 18px; background: #fff; }
            .cp-table tbody tr.cp-row-us { background: #FBEDE5; }
            .cp-table tbody th, .cp-table tbody td { padding: 10px 0 0; border-top: none; font-size: 15px; }
            .cp-table tbody th { padding-top: 0; padding-bottom: 6px; border-bottom: 1px solid rgba(12,12,11,0.08); }
            .cp-table tbody td::before { content: attr(data-label); display: block; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #8A867D; margin-bottom: 2px; }
            .cp-us-grid { grid-template-columns: 1fr; }
          }
          @media (max-width: 760px) {
            .cp-page > section { padding: 48px 16px; }
            .cp-hero { padding-top: 110px !important; }
            .cp-answer { padding: 18px; }
            .cp-answer-text { font-size: 16.5px !important; }
            .cp-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .cp-type-grid, .cp-check-list, .cp-related-list { grid-template-columns: 1fr; }
            .cp-type-grid li:last-child:nth-child(odd) { grid-column: auto; }
            .cp-type-grid li { padding: 18px; }
            .cp-steps li { padding: 14px 14px 14px 56px; }
            .cp-steps li::before { left: 14px; top: 14px; }
            .cp-cta-row { align-items: stretch; flex-direction: column; gap: 8px; }
            .cp-text-link { justify-content: center; }
            .cp-page > .cp-cta { padding: 56px 16px 112px; }
          }
        `}</style>
      </main>

      <Footer />
    </>
  );
}
