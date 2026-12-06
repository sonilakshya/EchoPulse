import { CHANNEL, COURSE_SPRINT } from '@/lib/pricing';
import { FRAMES, HERO_LONG, SHORTS } from '@/lib/videoOfferMedia';
import { HeroTube, ShortTile } from './Players';
import { Icon } from './Icons';

/**
 * Hero visuals, built in HTML and CSS around real client frames and clips.
 *
 * MonthBoard  /youtube-video-editing: what one month on the Channel plan
 *             produces. A YouTube-style frame playing a real long-form edit,
 *             a fan of real Shorts, thumbnail cards and the monthly tally.
 * CourseFlow  /coaches/course-video-editing: raw recordings on the left,
 *             a finished course module list on the right.
 *
 * The thumbnail headlines and the lesson titles are illustrations of the
 * deliverable, not client work, and are marked aria-hidden.
 */

const TALLY = [
  { n: 5, label: 'Long-form edits', cells: 5 },
  { n: 20, label: 'Shorts', cells: 20 },
  { n: 5, label: 'Thumbnails', cells: 5 },
];

const THUMBS = [
  { img: FRAMES.talkA, a: 'Raise your', b: 'price' },
  { img: FRAMES.talkB, a: 'Stop giving', b: 'it away' },
  { img: FRAMES.talkC, a: 'The client', b: 'you need' },
];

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
          <div className="vo-yt-bar" aria-hidden="true">
            <span className="vo-dots"><i /><i /><i /></span>
            <span className="vo-yt-url">Long-form edit 1 of 5</span>
          </div>
          <HeroTube clip={long} />
          <div className="vo-yt-info">
            <span className="vo-yt-avatar" aria-hidden="true"><Icon name="youtube" size={18} /></span>
            <span>
              <strong>{long.title}</strong>
              <span>Real client edit. Chapters, captions and title ideas included.</span>
            </span>
          </div>
        </div>

        <div className="vo-fan" role="group" aria-label="Shorts cut from long videos">
          {SHORTS.slice(0, 3).map((c, i) => (
            <ShortTile key={c.id} clip={c} className={`vo-fan-${i}`} sizes="140px" />
          ))}
          <span className="vo-fan-tag" aria-hidden="true">Shorts: hover or tap</span>
        </div>
      </div>

      <div className="vo-thumbs" aria-hidden="true">
        {THUMBS.map((t, i) => (
          <div key={t.b} className="vo-thumb">
            <span className="vo-thumb-txt">{t.a} <em>{t.b}</em></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.img} alt="" loading="lazy" decoding="async" width={400} height={711} />
            <span className="vo-thumb-n">Thumbnail {i + 1}/5</span>
          </div>
        ))}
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

const RAW = [
  { icon: 'call' as const, name: 'Workshop replay.mp4', meta: '1:12:40' },
  { icon: 'youtube' as const, name: 'YouTube videos', meta: '14 videos' },
  { icon: 'chat' as const, name: 'Group Q and A.mp4', meta: '48:05' },
  { icon: 'film' as const, name: 'Webinar.mov', meta: '1:31:22' },
];

const LESSONS = [
  { t: 'Welcome lesson', d: '2:10', img: FRAMES.talkB },
  { t: 'Lesson 1: The problem', d: '6:40', img: FRAMES.talkA },
  { t: 'Lesson 2: The method', d: '5:55', img: FRAMES.talkC },
  { t: 'Lesson 3: First steps', d: '7:05', img: FRAMES.talkB },
  { t: 'Lesson 4: Common mistakes', d: '6:20', img: FRAMES.talkA },
  { t: 'Lesson 5: A worked example', d: '5:30', img: FRAMES.podcast },
  { t: 'Lesson 6: What to do next', d: '4:45', img: FRAMES.talkB },
];

const PLATFORMS = ['Kajabi', 'Skool', 'Thinkific', 'Teachable'];

export function CourseFlow() {
  return (
    <figure className="vo-flow" aria-label={`Raw recordings turned into a finished course: a welcome lesson, up to 6 lessons and a workbook, uploaded to your platform, for ${COURSE_SPRINT.priceLabel} fixed`}>
      <div className="vo-raw" aria-hidden="true">
        <p className="vo-flow-label">Your raw footage</p>
        <ul>
          {RAW.map((r) => (
            <li key={r.name}>
              <span className="vo-raw-ico"><Icon name={r.icon} size={18} /></span>
              <span className="vo-raw-name">{r.name}</span>
              <span className="vo-raw-meta">{r.meta}</span>
            </li>
          ))}
        </ul>
        <p className="vo-raw-foot">Up to 6 hours, as it is</p>
      </div>

      <div className="vo-pipe" aria-hidden="true">
        <svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M2 20 H108" /><path d="M100 11 L112 20 L100 29" /></svg>
        <span>Planned, cut, captioned</span>
      </div>

      <div className="vo-course" aria-hidden="true">
        <div className="vo-course-bar">
          <span className="vo-dots"><i /><i /><i /></span>
          <span className="vo-course-name">Your course</span>
          <span className="vo-course-live"><Icon name="upload" size={14} />Uploaded</span>
        </div>
        <div className="vo-plats">
          {PLATFORMS.map((p, i) => <span key={p} className={i === 0 ? 'is-on' : undefined}>{p}</span>)}
        </div>
        <ol className="vo-mods">
          {LESSONS.map((l, i) => (
            <li key={l.t} className={i === 0 ? 'is-welcome' : i > 4 ? 'vo-mod-x' : undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.img} alt="" loading="lazy" decoding="async" width={400} height={711} />
              <span className="vo-mod-t">{l.t}</span>
              <span className="vo-mod-d">{l.d}</span>
              <span className="vo-mod-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
            </li>
          ))}
          <li className="vo-mod-book">
            <span className="vo-mod-pdf"><Icon name="workbook" size={18} /></span>
            <span className="vo-mod-t">Course workbook</span>
            <span className="vo-mod-d">PDF</span>
            <span className="vo-mod-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
          </li>
        </ol>
        <div className="vo-course-foot">
          <span>Up to 40 finished minutes</span>
          <span className="vo-pill">{COURSE_SPRINT.priceLabel} fixed</span>
        </div>
      </div>
    </figure>
  );
}
