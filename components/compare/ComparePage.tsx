import Link from '@/components/IntentLink';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { BOOK_CALL_LABEL } from '@/lib/links';
import { FUNNEL_CSS } from '@/components/icp/funnelStyles';
import { READ_DATE, READ_DATE_ISO, type ComparePageData } from '@/lib/compareData';

/**
 * One comparison page (/compare/ad-creative-agencies, /compare/ai-search-services).
 *
 * Server component. The only client code is the booking button island. The
 * visual language follows app/what-is-echopulse-media/page.tsx (cream page,
 * ink type, orange accent, hairline rules), scoped under `cp-` so it cannot
 * collide with that page's `wi-` classes.
 *
 * Buyer first: H1 and one ask, then the table, then how to choose. The quick
 * answer stays in the WebPage schema description. Every row's figure lives in
 * lib/compareData.ts. Layout classes come from the shared funnel layer
 * (components/icp/funnelStyles.ts), so the left edge matches the service pages.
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

      <main id="main" className="fn cp-page" style={{ ['--fn-accent' as string]: ACCENT }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <style>{FUNNEL_CSS}</style>
        <style>{CSS}</style>

        {/* Hero: the H1, one line on what the page is, the booking button and a
            jump link. Centred on phones. The free sample is not offered here. */}
        <section className="cp-hero">
          <div className="fn-container">
            <h1 className="fn-h1 cp-h1">{data.h1}</h1>
            <p className="cp-lede">
              We read {otherCount} providers&apos; own websites on {READ_DATE} and put their prices, terms and what you get side by side. EchoPulse is one labelled row.
            </p>
            <div className="cp-asks cp-hero-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location={`${t}_hero`} accent={ACCENT} className="fn-btn" />
              <a href="#table" className="cp-quiet">Jump to the table</a>
            </div>
          </div>
        </section>

        {/* Table first: it is what the buyer came for. */}
        <section className="cp-sec cp-table-sec" id="table" aria-labelledby="table-heading">
          <div className="fn-container">
            <h2 id="table-heading" className="fn-h2 cp-h2">{otherCount} providers, side by side</h2>
            <p className="cp-intro">
              {publishedCount} of {otherCount} print a price. Each name links to the page we read on {READ_DATE}. Not a ranking.
            </p>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <caption className="cp-sr">
                  {data.h1}. Read on {READ_DATE}.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Provider</th>
                    <th scope="col">Published price</th>
                    <th scope="col">Minimum term</th>
                    <th scope="col">Who it is for</th>
                    <th scope="col">What is included</th>
                  </tr>
                </thead>
                <tbody>
                  {data.providers.map((p) => (
                    <tr key={p.name} className={p.isEchoPulse ? 'cp-row-us' : undefined}>
                      <th scope="row">
                        {p.url.startsWith('/') ? (
                          <Link href={p.url}>{p.name}</Link>
                        ) : (
                          <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
                        )}
                        <span className="cp-type">{p.isEchoPulse ? `${p.type}. Our row, we sell this.` : p.type}</span>
                      </th>
                      <td data-label="Price" className={p.published ? 'cp-price' : 'cp-price cp-price-none'}>{p.price}</td>
                      <td data-label="Term">{p.term}</td>
                      <td data-label="Who it is for">{p.forWho}</td>
                      <td data-label="What is included">{p.included}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cp-note">
              Read by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media, on {READ_DATE}. Figures are as each provider writes them; where a page used a dash between two numbers we wrote &quot;to&quot;.
            </p>
            {data.slug === 'ai-search-services' && (
              <p className="cp-audit">
                Before you pick a provider, see where you stand: a{' '}
                <Link href="/free-audit?from=compare_ai_search">free AI search audit with Lakshya Soni</Link>.
              </p>
            )}
          </div>
        </section>

        {/* Types */}
        <section className="cp-sec" aria-labelledby="types-heading">
          <div className="fn-container">
            <h2 id="types-heading" className="fn-h2 cp-h2">Pick the type before the provider</h2>
            <ul className="cp-rows">
              {data.types.map((ty) => {
                const names = data.providers.filter((p) => p.type === ty.key).map((p) => p.name);
                return (
                  <li key={ty.key}>
                    <h3 className="cp-h3">{ty.label}</h3>
                    <div>
                      <p>{ty.forWho}</p>
                      <p><b>Watch for:</b> {ty.watch}</p>
                      {names.length ? <p className="cp-names">{names.join(', ')}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Checklist */}
        <section className="cp-sec" aria-labelledby="check-heading">
          <div className="fn-container">
            <h2 id="check-heading" className="fn-h2 cp-h2">Before you sign</h2>
            <ol className="cp-check">
              {data.checklist.map((c) => (
                <li key={c.title}>
                  <h3 className="cp-h3">{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* EchoPulse */}
        <section className="cp-sec" aria-labelledby="us-heading">
          <div className="fn-container cp-us">
            <div>
              <h2 id="us-heading" className="fn-h2 cp-h2">{data.echoPulse.heading}</h2>
              {data.echoPulse.paragraphs.map((para) => (
                <p key={para} className="cp-p">{para}</p>
              ))}
              <p className="cp-p">
                <Link href={data.breadcrumbService.href} data-track-location={`${t}_service`}>
                  See the {data.breadcrumbService.label} service
                </Link>{' '}
                or <Link href="/pricing">every plan and price</Link>.
              </p>
            </div>
            <dl className="cp-facts">
              {data.echoPulse.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Method */}
        <section className="cp-sec" aria-labelledby="method-heading">
          <div className="fn-container">
            <h2 id="method-heading" className="fn-h2 cp-h2">How we compared</h2>
            <ol className="cp-method">
              {data.method.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ: native details, so every answer is in the HTML and the schema. */}
        <section className="cp-sec" aria-labelledby="faq-heading">
          <div className="fn-container">
            <h2 id="faq-heading" className="fn-h2 cp-h2">Questions</h2>
            <div className="fn-faq cp-faq">
              {data.faq.map((f) => (
                <details key={f.q}>
                  <summary><h3 className="cp-faq-q">{f.q}</h3></summary>
                  <div><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="cp-sec" aria-labelledby="related-heading">
          <div className="fn-container">
            <h2 id="related-heading" className="fn-h2 cp-h2">Read next</h2>
            <ul className="cp-related">
              {data.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="cp-sec cp-cta" data-dark-bg="true">
          <div className="fn-container">
            <h2 className="fn-h2 cp-h2">{data.ctaHeading}</h2>
            <p className="cp-cta-p">{data.ctaText}</p>
            <div className="cp-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location={`${t}_footer`} accent={ACCENT} className="fn-btn" />
              <Link href="/pricing" className="cp-quiet">See prices</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/* Global CSS gives every <section> padding with !important on phones, so the
   section paddings here carry !important too; the side gutter lives on
   .fn-container alone, the same edge as the service pages. */
const CSS = `
.cp-page { background: #F2EEE7; color: #0C0C0B; overflow-x: clip; }
.cp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.cp-page a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; overflow-wrap: anywhere; }
.cp-page a:hover { color: #C9440F; }

.cp-hero { padding: 200px 0 112px !important; }
.cp-h1 { max-width: 18ch; margin: 0; }
.cp-lede { margin: 24px 0 0; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 56ch; }
.cp-asks { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 40px; }
.cp-page a.cp-quiet { font-size: 15px; font-weight: 600; color: #4A4740; text-decoration-color: rgba(12,12,11,0.3); text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }
.cp-page a.cp-quiet:hover { color: #0C0C0B; text-decoration-color: ${ACCENT}; }

.cp-sec { padding: 112px 0 !important; }
.cp-h2 { margin: 0 0 40px; max-width: 22ch; }
.cp-h3 { font-size: 19px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.3; margin: 0; }
.cp-intro { margin: -24px 0 32px; font-size: 17px; line-height: 1.6; color: #3E3D3A; max-width: 64ch; }
.cp-p { margin: 0 0 16px; font-size: 17px; line-height: 1.65; color: #3E3D3A; max-width: 60ch; }
.cp-audit { margin: 16px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; }
.cp-audit a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; padding: 12px 0; margin: -12px 0; }
.cp-note { margin: 20px 0 0; font-size: 14px; line-height: 1.6; color: #6E6B63; max-width: 80ch; }
.cp-page .cp-note a { font-weight: 500; color: #4A4740; }

/* Table: name, price and term first, so the eye can run down the money. */
.cp-table-wrap { border: 1px solid rgba(12,12,11,0.12); border-radius: 16px; background: #fff; overflow: hidden; }
.cp-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
.cp-table thead th { background: rgba(12,12,11,0.04); font-size: 13px; font-weight: 800; text-align: left; padding: 14px 18px; }
.cp-table thead th:nth-child(1) { width: 17%; }
.cp-table thead th:nth-child(2) { width: 18%; }
.cp-table thead th:nth-child(3) { width: 16%; }
.cp-table thead th:nth-child(4) { width: 20%; }
.cp-table thead th:nth-child(5) { width: 29%; }
.cp-table tbody th, .cp-table tbody td { text-align: left; vertical-align: top; padding: 18px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 14px; line-height: 1.55; color: #4A4740; overflow-wrap: anywhere; }
.cp-table tbody th a { font-size: 16px; font-weight: 800; }
.cp-type { display: block; margin-top: 4px; font-size: 13px; font-weight: 500; color: #6E6B63; }
.cp-price { color: #0C0C0B !important; font-weight: 700; }
.cp-price-none { color: #6E6B63 !important; font-weight: 500; }
.cp-row-us { background: #FBEDE5; }

/* Types: ruled rows, label left, text right */
.cp-rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
.cp-rows > li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 8px 48px; padding: 28px 0; border-bottom: 1px solid rgba(12,12,11,0.12); }
.cp-rows p { margin: 0 0 8px; font-size: 16px; line-height: 1.6; color: #3E3D3A; max-width: 64ch; }
.cp-rows p:last-child { margin-bottom: 0; }
.cp-rows b { color: #0C0C0B; }
.cp-page .cp-rows .cp-names { font-size: 14px; color: #6E6B63; }

/* Checklist: two ruled columns */
.cp-check { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 56px; border-top: 1px solid rgba(12,12,11,0.12); }
.cp-check > li { padding: 24px 0; border-bottom: 1px solid rgba(12,12,11,0.12); }
.cp-check p { margin: 6px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; }

.cp-us { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 40px 64px; align-items: start; }
.cp-facts { margin: 0; padding: 28px; border-radius: 16px; background: #0C0C0B; display: flex; flex-direction: column; gap: 18px; }
.cp-facts dt { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${ACCENT}; }
.cp-facts dd { margin: 4px 0 0; color: #F2EEE7; font-size: 16px; line-height: 1.5; }

.cp-method { margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 12px; max-width: 72ch; }
.cp-method li { font-size: 16px; line-height: 1.6; color: #3E3D3A; padding-left: 4px; }

.cp-faq { max-width: 860px; }
.cp-faq-q { margin: 0; font: inherit; letter-spacing: inherit; }

.cp-related { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); max-width: 860px; }
.cp-related li { border-bottom: 1px solid rgba(12,12,11,0.12); }
.cp-page .cp-related a { display: flex; align-items: center; min-height: 60px; font-size: 17px; text-decoration: none; }
.cp-page .cp-related a::after { content: '\\2192'; margin-left: auto; padding-left: 16px; color: ${ACCENT}; }

.cp-cta { background: #0C0C0B; color: #F2EEE7; }
.cp-cta .cp-h2 { color: #F2EEE7; margin-bottom: 16px; }
.cp-cta-p { margin: 0; font-size: 18px; line-height: 1.6; color: rgba(242,238,231,0.72); max-width: 56ch; }
.cp-page .cp-cta a.cp-quiet { color: rgba(242,238,231,0.8); text-decoration-color: rgba(242,238,231,0.35); }

@media (max-width: 1024px) {
  .cp-hero { padding: 168px 0 88px !important; }
  .cp-sec { padding: 88px 0 !important; }
  .cp-us { grid-template-columns: minmax(0, 1fr); }
}
/* Phones and small tablets: one card per provider. Name, then the price
   large, then term, who it is for and what is included, each labelled. */
@media (max-width: 900px) {
  .cp-table-wrap { border: none; background: transparent; border-radius: 0; overflow: visible; }
  .cp-table, .cp-table tbody, .cp-table tr, .cp-table th, .cp-table td { display: block; width: 100% !important; }
  .cp-table thead { display: none; }
  .cp-table tbody tr { margin: 0 0 12px; padding: 20px; border: 1px solid rgba(12,12,11,0.12); border-radius: 16px; background: #fff; }
  .cp-table tbody tr.cp-row-us { background: #FBEDE5; }
  .cp-table tbody th, .cp-table tbody td { padding: 0; border-top: none; font-size: 15px; }
  .cp-table tbody th { margin-bottom: 12px; }
  .cp-table tbody td { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 12px; padding-top: 10px; }
  .cp-table tbody td::before { content: attr(data-label); font-size: 13px; font-weight: 600; color: #6E6B63; line-height: 1.6; }
  .cp-table tbody td.cp-price { font-size: 17px; padding-top: 0; }
  /* The long cells stack under a small label, full card width, quieter. */
  .cp-table tbody td:nth-child(4), .cp-table tbody td:nth-child(5) { display: block; font-size: 14px; color: #6E6B63; padding-top: 14px; }
  .cp-table tbody td:nth-child(4)::before, .cp-table tbody td:nth-child(5)::before { display: block; color: #0C0C0B; font-weight: 700; line-height: 1.5; }
  .cp-table tbody td:nth-child(4) { margin-top: 14px; border-top: 1px solid rgba(12,12,11,0.08); }
}
@media (max-width: 768px) {
  /* Hero centred on phones; every section below keeps the left edge. */
  .cp-hero { padding: 128px 0 72px !important; text-align: center; }
  .cp-h1 { margin: 0 auto; }
  .cp-lede { margin: 20px auto 0; font-size: 17px; }
  .cp-hero-asks { align-items: center !important; gap: 12px !important; margin-top: 36px !important; }
  .cp-hero-asks .fn-btn { max-width: 340px; min-height: 58px; padding: 0 28px; white-space: normal; text-align: center; line-height: 1.25; }
  .cp-page .cp-hero-asks a.cp-quiet { align-self: center; }
  .cp-sec { padding: 64px 0 !important; }
  .cp-h2 { margin-bottom: 28px; }
  .cp-intro { margin: -12px 0 24px; font-size: 16px; }
  .cp-asks { flex-direction: column; align-items: stretch; gap: 8px; margin-top: 32px; }
  .cp-asks .fn-btn { width: 100%; }
  .cp-page a.cp-quiet { align-self: flex-start; }
  .cp-rows > li { grid-template-columns: minmax(0, 1fr); padding: 24px 0; }
  .cp-check { grid-template-columns: minmax(0, 1fr); }
  .cp-facts { padding: 24px; }
}
`;
