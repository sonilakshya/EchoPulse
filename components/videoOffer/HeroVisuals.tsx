import Image from 'next/image';
import Link from 'next/link';
import { CHANNEL, COURSE_SPRINT } from '@/lib/pricing';
import { HERO_LONG, HERO_THUMBS, LESSON_THUMBS, RAW_STRIP, RAW_TAKES, SHORTS } from '@/lib/videoOfferMedia';
import { HeroTube, ShortTile } from './Players';
import { Icon } from './Icons';

/**
 * Hero visuals, built in HTML and CSS around real client frames and clips.
 *
 * MonthBoard   /youtube-video-editing: what one month on the Channel plan
 *              produces. A YouTube-style frame playing a real long-form edit,
 *              a fan of real Shorts, three designed thumbnails and the tally.
 * CourseFlow   /coaches/course-video-editing: raw takes and a timeline on
 *              top, the edit in the middle, a finished course below.
 * HeroFounder  the founder card under both hero headlines.
 *
 * Thumbnails and lesson thumbnails are code-built renders of real frames
 * (public/media). Their words come from each video's own title or header.
 * The course in CourseFlow is an example built from those same two videos,
 * and says "Example" on it.
 */

const LINKEDIN = 'https://www.linkedin.com/in/lakshyasoni/';
const PHOTO = '/lakshya-soni-founder-echopulse-media.jpg';

const TALLY = [
  { n: 5, label: 'Long-form edits', cells: 5 },
  { n: 20, label: 'Shorts', cells: 20 },
  { n: 5, label: 'Thumbnails', cells: 5 },
];

const TICK = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
);

export function MonthBoard() {
  const long = HERO_LONG;
  return (
    <figure className="vo-board" aria-label={`One month on the ${CHANNEL.name} plan: 5 long-form edits, 20 Shorts and 5 thumbnails`}>
      <div className="vo-board-head">
        <span className="vo-board-title">Your month with EchoPulse</span>
        <span className="vo-pill">{CHANNEL.priceLabel}{CHANNEL.per}</span>
      </div>

      <div className="vo-board-stage">
        <div className="vo-yt">
          <HeroTube clip={long} />
          <div className="vo-yt-info">
            <span className="vo-yt-avatar" aria-hidden="true"><Icon name="youtube" size={18} /></span>
            <span>
              <strong>{long.title}</strong>
              <span>Real client edit, with chapters and captions.</span>
            </span>
          </div>
        </div>

        <div className="vo-fan" role="group" aria-label="Shorts cut from long videos">
          {SHORTS.slice(0, 3).map((c, i) => (
            <ShortTile key={c.id} clip={c} className={`vo-fan-${i}`} sizes="150px" />
          ))}
          <span className="vo-fan-tag" aria-hidden="true"><Icon name="shorts" size={14} />Shorts</span>
        </div>
      </div>

      <div className="vo-thumbs-wrap">
        <p className="vo-thumbs-h" aria-hidden="true"><Icon name="thumb" size={15} />Thumbnails, built for the feed</p>
        <ul className="vo-thumbs" aria-label="Thumbnails made for real client videos">
          {HERO_THUMBS.map((t) => (
            <li key={t.id} className="vo-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.srcSm}
                srcSet={`${t.srcSm} 640w, ${t.src} 1280w`}
                sizes="(max-width: 768px) 72vw, 240px"
                alt={t.alt}
                loading="lazy"
                decoding="async"
                width={640}
                height={360}
              />
              <span className="vo-thumb-t">{t.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="vo-tally" aria-label="Each month">
        {TALLY.map((t) => (
          <li key={t.label}>
            <strong>{t.n}</strong>
            <span className="vo-tally-l">{t.label}</span>
            <span className={`vo-cells vo-cells-${t.cells}`} aria-hidden="true">
              {Array.from({ length: t.cells }, (_, k) => <i key={k} />)}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

const PLATFORMS = ['Kajabi', 'Skool', 'Thinkific', 'Teachable'];

/** A fixed, drawn waveform for the timeline's audio track (illustration). */
const WAVE = Array.from({ length: 120 }, (_, i) => {
  const gap = i % 37 > 31 || i % 23 === 0;
  const v = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23));
  return gap ? 0.08 : v;
});
const STEPS = ['Planned', 'Cut', 'Captioned', 'Uploaded'];

export function CourseFlow() {
  const [welcome, ...lessons] = LESSON_THUMBS;
  return (
    <figure className="vo-flow" aria-label={`Raw recordings turned into a finished course: a welcome lesson, up to 6 lessons and a workbook, uploaded to your platform, for ${COURSE_SPRINT.priceLabel} fixed`}>
      <div className="vo-raw" aria-hidden="true">
        <div className="vo-raw-top">
          <p className="vo-flow-label">Your raw recordings</p>
          <span className="vo-raw-meta">Up to 6 hours, as it is</span>
        </div>
        <div className="vo-takes">
          {RAW_TAKES.map((r, i) => (
            <div key={r.name} className={`vo-take vo-take-${i}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.src} alt="" loading="lazy" decoding="async" width={640} height={360} />
              <span className="vo-take-rec"><i />REC {r.tc}</span>
              <span className="vo-take-name">{r.name}</span>
            </div>
          ))}
        </div>
        <div className="vo-tl">
          <div className="vo-tl-track vo-tl-v">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={RAW_STRIP} alt="" loading="lazy" decoding="async" width={1280} height={90} />
          </div>
          <div className="vo-tl-track vo-tl-a">
            <svg className="vo-wave" viewBox="0 0 240 16" preserveAspectRatio="none">
              {WAVE.map((v, i) => <rect key={i} x={i * 2} y={8 - v * 7} width="1.2" height={Math.max(1, v * 14)} fill="currentColor" />)}
            </svg>
          </div>
          <span className="vo-tl-head" />
        </div>
      </div>

      <div className="vo-pipe" aria-hidden="true">
        <span className="vo-pipe-ico">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15" /><path d="M6 13l6 6 6-6" /></svg>
        </span>
        <ol className="vo-pipe-steps">
          {STEPS.map((s) => <li key={s}>{TICK}{s}</li>)}
        </ol>
      </div>

      <div className="vo-course" aria-hidden="true">
        <div className="vo-course-bar">
          <span className="vo-dots"><i /><i /><i /></span>
          <span className="vo-course-name">Your course</span>
          <span className="vo-course-ex">Example</span>
          <span className="vo-course-live"><Icon name="upload" size={14} />Uploaded</span>
        </div>
        <div className="vo-course-body">
          <div className="vo-course-main">
            <div className="vo-course-player">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={welcome.big} alt="" loading="lazy" decoding="async" width={640} height={360} />
              <span className="vo-course-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
              <span className="vo-course-prog"><i /></span>
            </div>
            <p className="vo-course-now">{welcome.t}</p>
            <div className="vo-plats">
              {PLATFORMS.map((p, i) => <span key={p} className={i === 0 ? 'is-on' : undefined}>{p}</span>)}
            </div>
          </div>
          <ol className="vo-mods">
            {lessons.map((l, i) => (
              <li key={l.t}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt="" loading="lazy" decoding="async" width={320} height={180} />
                <span className="vo-mod-t"><b>Lesson {i + 1}</b>{l.t}</span>
                <span className="vo-mod-ok">{TICK}</span>
              </li>
            ))}
            <li className="vo-mod-book">
              <span className="vo-mod-pdf"><Icon name="workbook" size={20} /><b>PDF</b></span>
              <span className="vo-mod-t"><b>Workbook</b>Course workbook</span>
              <span className="vo-mod-ok">{TICK}</span>
            </li>
          </ol>
        </div>
        <div className="vo-course-foot">
          <span>Up to 40 finished minutes</span>
          <span className="vo-pill">{COURSE_SPRINT.priceLabel} fixed</span>
        </div>
      </div>
    </figure>
  );
}

function LinkedInMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
    </svg>
  );
}

/**
 * The founder card under the hero headline, matching the one on /free-audit:
 * a face crop of the founder photo, name and role, one verified credential
 * and a LinkedIn button. Facts only from /about/lakshya-soni.
 */
export function HeroFounder() {
  return (
    <div className="vo-hf">
      <span className="vo-hf-face">
        <Image src={PHOTO} alt="Lakshya Soni" width={1487} height={1594} sizes="200px" />
      </span>
      <div className="vo-hf-copy">
        <p className="vo-hf-name">
          <Link href="/about/lakshya-soni">Lakshya Soni</Link>
          <span>Founder, EchoPulse Media</span>
        </p>
        <p className="vo-hf-cred">
          <span className="vo-hf-tick" aria-hidden="true">{TICK}</span>
          <span>Writes MagicBNB&apos;s blog, where daily Google impressions grew from 5.8 to 4,803.</span>
        </p>
        <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="vo-hf-li">
          <LinkedInMark />
          <span>Lakshya on LinkedIn</span>
        </a>
      </div>
    </div>
  );
}
