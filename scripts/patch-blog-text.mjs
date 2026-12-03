/**
 * Exact-text corrections on live blog posts, without a full refresh.
 * Usage: SANITY_WRITE_TOKEN=... node scripts/patch-blog-text.mjs <fixes.json> [--dry-run]
 * fixes.json: { "<slug>": [["old text", "new text"], ...] }
 * Each old text must appear exactly once inside a single span of the post body,
 * or the run stops before writing anything for that post.
 */
import { readFileSync } from 'node:fs';
import { createClient } from '@sanity/client';

const [file, flag] = process.argv.slice(2);
const dry = flag === '--dry-run';
const fixes = JSON.parse(readFileSync(file, 'utf8'));
const client = createClient({ projectId: 'qkz53g2a', dataset: 'production', apiVersion: '2024-01-01', token: process.env.SANITY_WRITE_TOKEN, useCdn: false, perspective: 'raw' });

for (const [slug, pairs] of Object.entries(fixes)) {
  const docs = await client.fetch('*[_type=="blog" && slug.current==$slug && !(_id in path("drafts.**"))]{_id, "body": content}', { slug });
  if (docs.length !== 1) throw new Error(`${slug}: expected 1 published post, found ${docs.length}`);
  const { _id, body } = docs[0];
  const sets = {};
  for (const [a, b] of pairs) {
    const hits = [];
    for (const block of body) for (const child of block.children || []) if (typeof child.text === 'string' && child.text.includes(a)) hits.push([block, child]);
    if (hits.length !== 1) throw new Error(`${slug}: "${a.slice(0, 60)}" found in ${hits.length} spans`);
    const [block, child] = hits[0];
    const key = `content[_key=="${block._key}"].children[_key=="${child._key}"].text`;
    child.text = child.text.replace(a, b);
    sets[key] = child.text;
  }
  console.log(`${slug} (${_id}): ${Object.keys(sets).length} span(s)`);
  if (!dry) await client.patch(_id).set(sets).commit();
}
console.log(dry ? 'dry run, nothing written' : 'done');
