import { Head } from './shared.jsx';

const N = '#272780', S = '#2b9be6', I = '#e6f2ff';

/* Vector illustrations, navy + sky blue, drawn for DeviceBee. */
function ScopeArt() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-labelledby="av1t av1d" className="av-svg">
      <title id="av1t">Clear scope: a written estimate with fixed milestones</title>
      <desc id="av1d">A project document with a checklist above a timeline of four milestones leading to a launch flag.</desc>
      <rect x="70" y="46" width="190" height="200" rx="18" fill="#fff" stroke="#cfe1fb" strokeWidth="2" />
      <rect x="92" y="68" width="70" height="10" rx="5" fill={N} />
      {[100, 140, 180].map((y, i) => (
        <g key={y}>
          <rect x="92" y={y} width="22" height="22" rx="7" fill={i < 2 ? S : '#fff'} stroke={S} strokeWidth="2.4" />
          {i < 2 && <path d={`m97 ${y + 11} 4 4 8-9`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="126" y={y + 6} width={100 - i * 18} height="10" rx="5" fill="#c9d6ee" />
        </g>
      ))}
      <rect x="92" y="214" width="146" height="14" rx="7" fill={N} opacity=".12" />
      <rect x="92" y="214" width="98" height="14" rx="7" fill={N} />
      <g transform="translate(290 60)">
        <rect width="132" height="96" rx="18" fill={N} />
        <text x="18" y="38" fontFamily="Sora, Arial, sans-serif" fontWeight="800" fontSize="22" fill="#fff">AED</text>
        <rect x="18" y="52" width="70" height="9" rx="4.5" fill={S} />
        <rect x="18" y="68" width="48" height="9" rx="4.5" fill="#fff" opacity=".45" />
      </g>
      <path d="M70 296h340" stroke="#b7cbea" strokeWidth="6" strokeLinecap="round" />
      <path d="M70 296h236" stroke={S} strokeWidth="6" strokeLinecap="round" />
      {[70, 148, 227, 306].map((x) => <circle key={x} cx={x} cy="296" r="13" fill="#fff" stroke={N} strokeWidth="5" />)}
      <circle cx="306" cy="296" r="5" fill={S} />
      <g transform="translate(392 238)"><path d="M0 58V0" stroke={N} strokeWidth="5" strokeLinecap="round" /><path d="M2 2h40l-9 14 9 14H2Z" fill={S} /></g>
    </svg>
  );
}

function LocalArt() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-labelledby="av2t av2d" className="av-svg">
      <title id="av2t">Local and accountable: a Dubai-based team reachable by phone and WhatsApp</title>
      <desc id="av2d">The Dubai skyline with a map pin, a phone call and a chat bubble.</desc>
      <circle cx="350" cy="96" r="38" fill="#cfe6ff" />
      <g fill={N}>
        <rect x="60" y="238" width="44" height="70" rx="5" />
        <rect x="112" y="204" width="40" height="104" rx="5" />
        <rect x="214" y="222" width="46" height="86" rx="5" />
        <rect x="268" y="186" width="38" height="122" rx="5" />
        <rect x="314" y="232" width="48" height="76" rx="5" />
        <rect x="370" y="210" width="42" height="98" rx="5" />
        <path d="M166 308 178 214l6-50 4-34 4 34 6 50 12 94Z" />
        <path d="M158 308l14-62 16-22 16 22 14 62Z" />
      </g>
      <path d="M188 70v34" stroke={N} strokeWidth="4" strokeLinecap="round" />
      <g fill={S}>
        {[[72, 252], [86, 268], [124, 220], [124, 242], [226, 240], [226, 262], [280, 204], [280, 226], [326, 250], [382, 226], [382, 248]].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="10" height="10" rx="2.5" />)}
      </g>
      <rect x="40" y="308" width="400" height="9" rx="4.5" fill={N} />
      <g transform="translate(150 28)">
        <path d="M38 0C17 0 0 16.6 0 37.6 0 66 38 100 38 100s38-34 38-62.4C76 16.6 59 0 38 0Z" fill={S} />
        <circle cx="38" cy="37" r="15" fill="#fff" />
      </g>
      <g transform="translate(46 70)">
        <rect width="90" height="52" rx="18" fill="#fff" stroke="#cfe1fb" strokeWidth="2" />
        <path d="M24 52v14l16-14" fill="#fff" stroke="#cfe1fb" strokeWidth="2" strokeLinejoin="round" />
        <rect x="26" y="52" width="16" height="3" fill="#fff" />
        <circle cx="26" cy="26" r="5" fill={N} /><circle cx="45" cy="26" r="5" fill={S} /><circle cx="64" cy="26" r="5" fill={N} />
      </g>
      <g transform="translate(352 126)">
        <rect width="68" height="68" rx="22" fill={N} />
        <path d="M22 20c0 14 12 26 26 26l4-8-8-4-4 3a14 14 0 0 1-6-6l3-4-4-8-11 1Z" fill="#fff" />
        <path d="M44 16a14 14 0 0 1 8 8M44 8a22 22 0 0 1 16 16" fill="none" stroke={S} strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function OwnArt() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-labelledby="av3t av3d" className="av-svg">
      <title id="av3t">You own everything: source code, designs and accounts handed over at launch</title>
      <desc id="av3d">A laptop showing code with a folder of designs and a golden key being handed over.</desc>
      <rect x="92" y="62" width="250" height="168" rx="16" fill={N} />
      <rect x="106" y="76" width="222" height="140" rx="8" fill="#14144f" />
      <path d="m142 126-26 20 26 20M292 126l26 20-26 20" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M232 112 202 180" stroke={S} strokeWidth="9" strokeLinecap="round" />
      <path d="M60 230h314l-18 34H78Z" fill="#b7cbea" />
      <rect x="170" y="238" width="78" height="8" rx="4" fill="#8aa5d0" />
      <g transform="translate(300 196)">
        <path d="M0 18a12 12 0 0 1 12-12h34l12 14h46a12 12 0 0 1 12 12v78a12 12 0 0 1-12 12H12A12 12 0 0 1 0 110Z" fill={S} />
        <path d="M0 40h116v70a12 12 0 0 1-12 12H12A12 12 0 0 1 0 110Z" fill="#6cbcf0" />
        <rect x="22" y="62" width="48" height="8" rx="4" fill="#fff" /><rect x="22" y="80" width="72" height="8" rx="4" fill="#fff" opacity=".6" />
      </g>
      <g transform="translate(60 262)">
        <circle cx="22" cy="22" r="22" fill="#ffc94d" />
        <circle cx="22" cy="22" r="8" fill={I} />
        <rect x="40" y="17" width="96" height="10" rx="5" fill="#ffc94d" />
        <rect x="104" y="27" width="10" height="16" rx="4" fill="#ffc94d" /><rect x="122" y="27" width="10" height="12" rx="4" fill="#ffc94d" />
      </g>
      <circle cx="414" cy="86" r="30" fill="#fff" stroke="#cfe1fb" strokeWidth="2" />
      <path d="m400 87 10 10 18-20" fill="none" stroke={S} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ROWS = [
  { Art: ScopeArt, n: '01', t: 'Clear scope', d: 'Fixed milestones and written estimates, so you know what you pay for and when it ships.', pts: ['Written estimate before we start', 'Fixed milestones and dates', 'Demo every two weeks'], chips: ['Written estimate', 'On-time launch'], img: ['1522071820081-009f0129c71c', 'Project team planning milestones around a table with laptops'] },
  { Art: LocalArt, n: '02', t: 'Local and accountable', d: 'One team in Dubai, reachable by phone or WhatsApp, in your time zone.', pts: ['Licensed UAE company', 'Office in Dubai Outsource City', 'Phone and WhatsApp access'], chips: ['Dubai, UAE', 'Same time zone'], img: ['1512453979798-5ea266f8880c', 'Dubai skyline with Burj Khalifa at sunset, home of the DeviceBee team'] },
  { Art: OwnArt, n: '03', t: 'You own everything', d: 'Source code, designs and accounts are handed over to you at launch.', pts: ['Full source code', 'Design files', 'App Store and Google Play accounts'], chips: ['100% yours', 'Handed over at launch'], img: ['1555066931-4365d14bab8c', 'Laptop showing source code that is handed over to the client at launch'] },
];

export default function AboutValues() {
  return (
    <section className="section av" aria-labelledby="av-h">
      <div className="wrap">
        <Head center kicker="What we stand for" title={<span id="av-h">How we <em>treat every project.</em></span>} />
        <div className="av-list"><span className="av-spine" aria-hidden="true" />
          {ROWS.map(({ Art, n, t, d, pts, chips, img }, i) => (
            <article key={t} className={`av-row${i % 2 ? ' flip' : ''}`}>
              <div className="av-tx" data-reveal>
                <span className="av-n" aria-hidden="true">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="av-art" data-reveal style={{ '--d': '100ms' }}>
                <span className="av-ring" aria-hidden="true" />
                <img className="av-photo" src={`https://images.unsplash.com/photo-${img[0]}?auto=format&fit=crop&w=900&q=70`} width="900" height="640" alt={img[1]} loading="lazy" decoding="async" />
                <div className="av-ill"><Art /></div>
                <span className="av-chip c1">{chips[0]}</span>
                <span className="av-chip c2">{chips[1]}</span>
              </div>
              <span className="av-node" aria-hidden="true">{n}</span>
            </article>
          ))}
        </div>
        <p className="av-credit">Sample photos by Unsplash contributors, free to use under the Unsplash License.</p>
      </div>
    </section>
  );
}
