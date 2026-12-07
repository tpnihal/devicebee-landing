'use client';

import { useState } from 'react';
import Icon from './Icon.jsx';
import { Shell, Connect, ProjectArt } from './shared.jsx';
import { projectList } from './content.js';

export default function ProjectsPage() {
  const tags = ['All', ...new Set(projectList.map((p) => p.tag))];
  const [tag, setTag] = useState('All');
  const list = projectList.filter((p) => tag === 'All' || p.tag === tag);
  return (
    <Shell active="Projects">
      <section className="s-hero center" data-glow>
        <div className="wrap s-hero-in">
          <p className="eyebrow" data-reveal>Our projects</p>
          <h1 data-reveal style={{ '--d': '80ms' }}>Apps built in Dubai, <em>used across the UAE.</em></h1>
          <p className="lead" data-reveal style={{ '--d': '160ms' }}>A selection of mobile apps, web platforms and AI products from our 700+ launches for startups, enterprises and government.</p>
          <div className="filters" role="group" aria-label="Filter projects" data-reveal style={{ '--d': '240ms' }}>
            {tags.map((t) => <button key={t} type="button" className={t === tag ? 'on' : ''} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>)}
          </div>
        </div>
      </section>
      <section className="stack-sec" aria-label="Projects">
        <div className="wrap stack">
          {list.map((p, i) => (
            <article key={p.slug} className="stack-card" data-stack-card style={{ '--i': i }}>
              <div className={`stack-inner hue-${p.hue}`}>
                <div className="stack-art"><ProjectArt p={p} eager={i === 0} /></div>
                <div className="stack-body">
                  <span className="stack-n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="pc-brand">
                      {p.clientLogo
                        ? <span className="pc-logo" role="img" aria-label={`${p.name} client logo`} style={{ '--src': `url(/logos/${p.clientLogo[0]}.webp)`, '--ar': p.clientLogo[1] / 64 }} />
                        : <span className="pc-logo ph" aria-hidden="true">Client logo</span>}
                      {p.appIcon
                        ? <img className="pc-app" src={p.appIcon} alt={`${p.name} app icon`} width="44" height="44" loading="lazy" />
                        : <span className="pc-app ph" aria-hidden="true"><Icon name="phone" size={18} /></span>}
                    </div>
                    <p className="w-tag">{p.tag}</p>
                    <h2>{p.name}</h2>
                    <p>{p.text}</p>
                    {p.stats
                      ? <dl>{p.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
                      : <ul className="tags stack-plat">{p.platforms.map((t) => <li key={t}>{t}</li>)}</ul>}
                    <span className="tc-link">View case study <Icon name="arrow" size={16} /></span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Connect />
    </Shell>
  );
}
