import type { PlannedIcon } from '@/lib/resources';

/**
 * Small illustrations for the /resources cards, built in CSS and SVG (no
 * stock images). All decorative: aria-hidden, the card text carries the
 * meaning.
 */

function OffcutGraphic() {
  return (
    <div className="rs-g rs-g-offcut" aria-hidden="true">
      <div className="rs-win">
        <div className="rs-win-bar">
          <i />
          <i />
          <i />
          <span>Saved script</span>
        </div>
        <div className="rs-seg rs-seg-hook">
          <span className="rs-seg-tag">Hook</span>
          <span className="rs-seg-lines">
            <b style={{ width: '92%' }} />
            <b style={{ width: '64%' }} />
          </span>
        </div>
        <div className="rs-seg">
          <span className="rs-seg-tag">Body</span>
          <span className="rs-seg-lines">
            <b style={{ width: '100%' }} />
            <b style={{ width: '86%' }} />
            <b style={{ width: '94%' }} />
          </span>
        </div>
        <div className="rs-seg rs-seg-cta">
          <span className="rs-seg-tag">CTA</span>
          <span className="rs-seg-lines">
            <b style={{ width: '58%' }} />
          </span>
        </div>
      </div>
    </div>
  );
}

function ShotListGraphic() {
  const rows = [
    { y: 58, done: true, w: 52 },
    { y: 82, done: true, w: 40 },
    { y: 106, done: true, w: 58 },
    { y: 130, done: false, w: 46 },
    { y: 154, done: false, w: 36 },
  ];
  return (
    <div className="rs-g rs-g-shot" aria-hidden="true">
      <svg viewBox="0 0 320 196" role="presentation" focusable="false">
        {/* Phone with the shot list */}
        <rect x="40" y="14" width="124" height="176" rx="18" fill="#0C0C0B" />
        <rect x="48" y="22" width="108" height="160" rx="12" fill="#FBF9F5" />
        <rect x="88" y="27" width="28" height="5" rx="2.5" fill="#0C0C0B" />
        <rect x="60" y="40" width="44" height="6" rx="3" fill="#0C0C0B" />
        <text x="144" y="46" textAnchor="end" fontSize="9" fontWeight="800" fill="#C9440F" fontFamily="Inter, sans-serif">3/24</text>
        {rows.map((r) => (
          <g key={r.y}>
            <circle cx="66" cy={r.y + 4} r="6" fill={r.done ? '#E8541A' : 'none'} stroke={r.done ? '#E8541A' : 'rgba(12,12,11,0.3)'} strokeWidth="1.5" />
            {r.done ? <path d={`M63 ${r.y + 4} l2 2.2 l4 -4.4`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /> : null}
            <rect x="78" y={r.y + 1} width={r.w} height="6" rx="3" fill={r.done ? 'rgba(12,12,11,0.28)' : 'rgba(12,12,11,0.14)'} />
            <rect x="136" y={r.y + 1} width="12" height="6" rx="3" fill="rgba(12,12,11,0.1)" />
          </g>
        ))}
        {/* Viewfinder on the house */}
        <g transform="translate(184 40)">
          <rect x="0" y="0" width="112" height="84" rx="12" fill="#FBF9F5" stroke="rgba(12,12,11,0.14)" />
          <path d="M10 18 V10 H18 M94 10 H102 V18 M10 66 V74 H18 M102 66 V74 H94" stroke="#0C0C0B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M34 62 V40 L56 24 L78 40 V62 Z" fill="none" stroke="#0C0C0B" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="50" y="46" width="12" height="16" fill="#0C0C0B" />
          <circle cx="92" cy="18" r="4" fill="#E8541A" />
        </g>
        <g transform="translate(184 136)">
          <rect x="0" y="0" width="52" height="40" rx="9" fill="#FBF9F5" stroke="rgba(12,12,11,0.14)" />
          <rect x="60" y="0" width="52" height="40" rx="9" fill="#FBF9F5" stroke="rgba(12,12,11,0.14)" />
          <path d="M12 28 l10 -10 l8 7 l10 -9" fill="none" stroke="rgba(12,12,11,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 12 v16 M74 12 h22 M96 12 v16" fill="none" stroke="rgba(12,12,11,0.4)" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

export function LiveGraphic({ kind }: { kind: 'offcut' | 'shotlist' }) {
  return kind === 'offcut' ? <OffcutGraphic /> : <ShotListGraphic />;
}

const ICONS: Record<PlannedIcon, React.ReactNode> = {
  ai: (
    <>
      <path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  post: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M7.5 9h9M7.5 12.5h9M7.5 16h5" />
    </>
  ),
  hook: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 9.5v5l4-2.5z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M8 17h2" />
    </>
  ),
  brief: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 15.5h6M9 9h2" />
    </>
  ),
  home: (
    <>
      <path d="M4 11l8-7 8 7v9.5H4z" />
      <path d="M10 20.5v-6h4v6" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="4" width="6" height="5" rx="1.5" />
      <rect x="15" y="4" width="6" height="5" rx="1.5" />
      <rect x="9" y="15" width="6" height="5" rx="1.5" />
      <path d="M9 6.5h6M18 9v2.5a1.5 1.5 0 01-1.5 1.5H12v2" />
    </>
  ),
};

export function PlannedGlyph({ icon }: { icon: PlannedIcon }) {
  return (
    <svg className="rs-glyph" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[icon]}
    </svg>
  );
}
