// Render an EchoPulse post or carousel (HTML with one or more .slide elements)
// to upload-ready PNGs, a carousel PDF, a contact sheet and feed-size previews,
// and report anything that overflows a slide.
//
// Usage: node render.js <in.html> <out-dir> [--scale 1|2] [--no-pdf]
//   PNGs are written as <name>-01.png, <name>-02.png ... at 1x (upload size).
//   --scale 2 also writes @2x copies for crisp previews.
//   A multi-slide file also becomes <name>.pdf (a LinkedIn document carousel).
//   <name>-sheet.png is every slide side by side; <name>-feed.png is slide 1 at
//   the size it shows in a phone feed (about 360px wide): check it reads there.
// Env: in the cloud sandbox run with NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt
const path = require('path');
const fs = require('fs');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node-tools/node_modules/playwright'); }

const args = process.argv.slice(2);
const inArg = args[0], outArg = args[1];
if (!inArg || !outArg) { console.error('Usage: node render.js <in.html> <out-dir> [--scale 2] [--no-pdf]'); process.exit(1); }
const scale = args.includes('--scale') ? Number(args[args.indexOf('--scale') + 1]) || 1 : 1;
const wantPdf = !args.includes('--no-pdf');
const input = path.resolve(inArg);
const outDir = path.resolve(outArg);
const name = path.basename(input, path.extname(input));
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 2000 }, deviceScaleFactor: 1 });
  await page.goto('file://' + input, { waitUntil: 'networkidle' }).catch(() => page.goto('file://' + input));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const info = await page.evaluate(() => {
    const fontOk = document.fonts.check('900 80px "Inter Display"') || document.fonts.check('900 80px Inter');
    const slides = [...document.querySelectorAll('.slide')].map((s, i) => {
      const r = s.getBoundingClientRect();
      const issues = [];
      s.querySelectorAll('*').forEach((el) => {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) return;
        if (el.closest('.mark')) return;
        if (b.right > r.right + 1 || b.bottom > r.bottom + 1 || b.left < r.left - 1) {
          issues.push(`<${el.tagName.toLowerCase()}> "${(el.textContent || '').trim().slice(0, 48)}" runs off the slide`);
        }
        // Text cut by its own box (fixed heights, line clamps).
        if (el.scrollHeight > el.clientHeight + 2 && getComputedStyle(el).overflow === 'hidden' && !el.classList.contains('slide') && !el.classList.contains('photo')) {
          issues.push(`<${el.tagName.toLowerCase()}> "${(el.textContent || '').trim().slice(0, 48)}" is clipped`);
        }
      });
      // Body content must stay clear of the footer.
      const foot = s.querySelector('.foot');
      const bodyEl = s.querySelector('.body');
      if (foot && bodyEl) {
        const kids = [...bodyEl.querySelectorAll('*')].map((k) => k.getBoundingClientRect().bottom);
        const lowest = Math.max(0, ...kids);
        if (lowest > foot.getBoundingClientRect().top - 8) issues.push('content collides with the footer');
      }
      // Dashes are banned in EchoPulse copy.
      if (/[–—]/.test(s.textContent)) issues.push('contains an em or en dash');
      return { i, w: Math.round(r.width), h: Math.round(r.height), issues };
    });
    return { fontOk, slides };
  });

  if (!info.slides.length) { console.error('No .slide elements found.'); process.exit(1); }
  if (!info.fontOk) console.warn('WARNING: Inter did not load. Install Inter / Inter Display or allow fonts.googleapis.com, then render again.');

  const handles = await page.$$('.slide');
  const files = [];
  for (let i = 0; i < handles.length; i++) {
    const n = String(i + 1).padStart(2, '0');
    const f = path.join(outDir, `${name}-${n}.png`);
    await handles[i].screenshot({ path: f });
    files.push(f);
  }
  if (scale > 1) {
    const p2 = await browser.newPage({ viewport: { width: 1400, height: 2000 }, deviceScaleFactor: scale });
    await p2.goto('file://' + input, { waitUntil: 'networkidle' }).catch(() => p2.goto('file://' + input));
    await p2.evaluate(() => document.fonts.ready);
    await p2.waitForTimeout(300);
    const hs = await p2.$$('.slide');
    for (let i = 0; i < hs.length; i++) await hs[i].screenshot({ path: path.join(outDir, `${name}-${String(i + 1).padStart(2, '0')}@${scale}x.png`) });
  }

  // Contact sheet and feed preview, drawn in the browser from the PNGs.
  const sheet = await browser.newPage({ viewport: { width: 400, height: 400 } });
  const imgs = files.map((f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'));
  const { w, h } = info.slides[0];
  const thumbW = 360, thumbH = Math.round((h / w) * thumbW);
  await sheet.setContent(`<body style="margin:0;background:#1a1a19;padding:24px;display:flex;gap:16px;flex-wrap:wrap;width:${Math.min(files.length, 5) * (thumbW + 16) + 32}px">${imgs.map((s, i) => `<div style="color:#999;font:600 13px Inter,sans-serif"><img src="${s}" style="display:block;width:${thumbW}px;height:${thumbH}px;border-radius:6px"><div style="margin-top:6px">${i + 1}</div></div>`).join('')}</body>`);
  await sheet.waitForTimeout(200);
  await sheet.screenshot({ path: path.join(outDir, `${name}-sheet.png`), fullPage: true });
  await sheet.setViewportSize({ width: thumbW, height: thumbH });
  await sheet.setContent(`<body style="margin:0"><img src="${imgs[0]}" style="display:block;width:${thumbW}px;height:${thumbH}px"></body>`);
  await sheet.screenshot({ path: path.join(outDir, `${name}-feed.png`) });

  if (wantPdf && files.length > 1) {
    const pdfPage = await browser.newPage();
    await pdfPage.setContent(`<style>@page{size:${w}px ${h}px;margin:0}body{margin:0}img{display:block;width:${w}px;height:${h}px;page-break-after:always}</style>${imgs.map((s) => `<img src="${s}">`).join('')}`);
    await pdfPage.waitForTimeout(300);
    await pdfPage.pdf({ path: path.join(outDir, `${name}.pdf`), width: `${w}px`, height: `${h}px`, printBackground: true });
  }

  await browser.close();
  let problems = 0;
  for (const s of info.slides) {
    for (const msg of s.issues) { console.log(`SLIDE ${s.i + 1}: ${msg}`); problems++; }
  }
  console.log(`${files.length} slide(s), ${info.slides[0].w}x${info.slides[0].h}, written to ${outDir}`);
  console.log(problems ? `${problems} problem(s) to fix before posting.` : 'No overflow, clipping or dash problems found.');
})();
