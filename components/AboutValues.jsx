import { Head } from './shared.jsx';

const ROWS = [
  { n: '01', t: 'Clear scope', d: 'Fixed milestones and written estimates, so you know what you pay for and when it ships.', pts: ['Written estimate before we start', 'Fixed milestones and dates', 'Demo every two weeks'], chips: ['Written estimate', 'On-time launch'], img: ['1522071820081-009f0129c71c', 'Project team planning milestones around a table with laptops'] },
  { n: '02', t: 'Local and accountable', d: 'One team in Dubai, reachable by phone or WhatsApp, in your time zone.', pts: ['Licensed UAE company', 'Office in Dubai Outsource City', 'Phone and WhatsApp access'], chips: ['Dubai, UAE', 'Same time zone'], img: ['1512453979798-5ea266f8880c', 'Dubai skyline with Burj Khalifa at sunset, home of the DeviceApps team'] },
  { n: '03', t: 'You own everything', d: 'Source code, designs and accounts are handed over to you at launch.', pts: ['Full source code', 'Design files', 'App Store and Google Play accounts'], chips: ['100% yours', 'Handed over at launch'], img: ['1555066931-4365d14bab8c', 'Laptop showing source code that is handed over to the client at launch'] },
];

export default function AboutValues() {
  return (
    <section className="section av" aria-labelledby="av-h">
      <div className="wrap">
        <Head center kicker="What we stand for" title={<span id="av-h">How we <em>treat every project.</em></span>} />
        <div className="av-list"><span className="av-spine" aria-hidden="true" />
          {ROWS.map(({ n, t, d, pts, chips, img }, i) => (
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
