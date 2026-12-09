#!/usr/bin/env node
/**
 * Submit every URL in the sitemap to IndexNow (Bing, Yandex, Seznam, Naver
 * and the other IndexNow engines share submissions). Bing's index feeds
 * Copilot and ChatGPT search, so this is the fast path after a deploy that
 * changes many pages at once. New blog posts are already pinged one by one by
 * /api/revalidate and scripts/publish-blog.mjs.
 *
 * Dry run by default: prints what it would send and sends nothing.
 *
 *   node scripts/indexnow-submit.mjs                     # dry run, live sitemap
 *   node scripts/indexnow-submit.mjs --sitemap http://localhost:3342/sitemap.xml
 *   node scripts/indexnow-submit.mjs --since 2026-12-01  # only lastmod on or after
 *   node scripts/indexnow-submit.mjs --send              # really submit
 *
 * Only submit URLs that changed. IndexNow is for "this URL was added, updated
 * or deleted", and re-submitting unchanged URLs on every deploy wastes the
 * signal. Use --since with the date of the change.
 *
 * Key: the same key as lib/indexnow.ts. IndexNow checks ownership by fetching
 * https://echopulse.media/<key>.txt, which is public/<key>.txt.
 */

const HOST = 'echopulse.media';
const KEY = '51b5233bccc8313b62c781e4d56e2753';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const send = args.includes('--send');
const sitemapUrl = arg('--sitemap') ?? `https://${HOST}/sitemap.xml`;
const since = arg('--since');

const res = await fetch(sitemapUrl);
if (!res.ok) {
  console.error(`Could not read ${sitemapUrl}: HTTP ${res.status}`);
  process.exit(1);
}
const xml = await res.text();

const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim(),
  lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim(),
}));

// The sitemap may come from localhost; IndexNow only takes this host's URLs.
const urls = entries
  .filter((e) => e.loc && (!since || (e.lastmod && e.lastmod.slice(0, 10) >= since)))
  .map((e) => e.loc.replace(/^https?:\/\/[^/]+/, `https://${HOST}`));

console.log(`${urls.length} URL(s) from ${sitemapUrl}${since ? ` with lastmod on or after ${since}` : ''}.`);
if (urls.length === 0) process.exit(0);

if (!send) {
  for (const u of urls.slice(0, 20)) console.log(`  ${u}`);
  if (urls.length > 20) console.log(`  ... and ${urls.length - 20} more`);
  console.log('Dry run. Add --send to submit to IndexNow.');
  process.exit(0);
}

// The protocol takes up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000);
  const r = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch }),
  });
  // 200 and 202 both mean accepted; 403 means the key file did not verify.
  console.log(`IndexNow: HTTP ${r.status} for ${batch.length} URL(s)`);
  if (r.status !== 200 && r.status !== 202) process.exitCode = 1;
}
