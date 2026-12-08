'use client';

import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import Icon from './Icon.jsx';
import { Shell, Connect, ProjectArt, StoreBadges } from './shared.jsx';
import { projectList } from './content.js';


const NODES = [[90,90],[210,170],[130,280],[300,70],[330,250],[210,400],[420,150],[470,330],[560,70],[600,450],[760,40],[860,120],[950,60],[1040,150],[1120,70],[1230,130],[1330,80],[1380,230],[1250,300],[1110,260],[1000,350],[900,260],[1290,430],[1150,440],[70,430],[370,460],[800,470],[690,300]];
const EDGES = (() => { const e = []; NODES.forEach((a, i) => NODES.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 235) e.push([i, j]); })); return e; })();

function HeroBg() {
  return (
    <div className="ph-bg" aria-hidden="true">
      <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" fill="none">
        <g className="ph-edges">{EDGES.map(([i, j], k) => <line key={k} x1={NODES[i][0]} y1={NODES[i][1]} x2={NODES[j][0]} y2={NODES[j][1]} className={k % 4 === 0 ? 'flow' : ''} style={{ animationDelay: `${(k % 7) * -0.6}s` }} />)}</g>
        <g className="ph-nodes">{NODES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 4.5 : 3} style={{ animationDelay: `${(i % 9) * -0.7}s` }} />)}</g>
      </svg>
      <span className="ph-chip c1">iOS</span><span className="ph-chip c2">Android</span><span className="ph-chip c3">AI</span><span className="ph-chip c4">Web</span>
      <svg className="ph-bot" viewBox="0 0 160 150" fill="none"><rect x="30" y="34" width="100" height="78" rx="26" stroke="#272780" strokeWidth="3" /><rect x="44" y="50" width="72" height="34" rx="14" fill="#272780" /><circle cx="64" cy="67" r="6" fill="#4fc3ff" className="ph-eye" /><circle cx="96" cy="67" r="6" fill="#4fc3ff" className="ph-eye" /><path d="M80 34V16" stroke="#272780" strokeWidth="3" strokeLinecap="round" /><circle cx="80" cy="12" r="6" fill="#2b9be6" className="ph-ant" /><rect x="16" y="58" width="10" height="28" rx="5" fill="#272780" /><rect x="134" y="58" width="10" height="28" rx="5" fill="#272780" /></svg>
    </div>
  );
}

export default function ProjectsPage() {
  const tags = ['All', ...new Set([...projectList.map((p) => p.tag), 'Ecommerce', 'Transportation', 'Fintech'])];
  const [tag, setTag] = useState('All');
  const list = projectList.filter((p) => tag === 'All' || p.tag === tag);
  const bar = useRef(null), sent = useRef(null), btns = useRef({});
  const [stuck, setStuck] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const place = () => {
    const b = btns.current[tag], bar_ = bar.current; if (!b || !bar_) return;
    setPill({ x: b.offsetLeft, w: b.offsetWidth });
    const l = b.offsetLeft - (bar_.clientWidth - b.offsetWidth) / 2;
    if (bar_.scrollWidth > bar_.clientWidth + 2) bar_.scrollTo({ left: l, behavior: 'smooth' });
  };
  useLayoutEffect(() => { place(); }, [tag]);
  useEffect(() => {
    place();
    const r = () => place(); window.addEventListener('resize', r);
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-96px 0px 0px 0px' });
    if (sent.current) io.observe(sent.current);
    return () => { window.removeEventListener('resize', r); io.disconnect(); };
  }, []);
  return (
    <Shell active="Projects">
      <section className="s-hero center" data-glow>
        <HeroBg />
        <div className="wrap s-hero-in">
          <p className="eyebrow" data-reveal>Our projects</p>
          <h1 className="ph-h1" aria-label="Apps built in Dubai, used across the UAE."><span aria-hidden="true"><span className="w" style={{ '--i': 0 }}>Apps</span> <span className="w" style={{ '--i': 1 }}>built</span> <span className="w" style={{ '--i': 2 }}>in</span> <span className="w" style={{ '--i': 3 }}>Dubai,</span> <em><span className="w" style={{ '--i': 4 }}>used</span> <span className="w" style={{ '--i': 5 }}>across</span> <span className="w" style={{ '--i': 6 }}>the</span> <span className="w" style={{ '--i': 7 }}>UAE.</span></em></span></h1>
          <p className="lead" data-reveal style={{ '--d': '160ms' }}>A selection of mobile apps, web platforms and AI products from our 700+ launches for startups, enterprises and government.</p>
        </div>
      </section>
      <div className="proj-wrap">
      <div ref={sent} className="fbar-sent" aria-hidden="true" />
      <div className={`fbar${stuck ? ' stuck' : ''}`}>
        <div className="fbar-in" ref={bar} role="group" aria-label="Filter projects">
          <i className="fbar-pill" aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
          {tags.map((t) => <button key={t} ref={(el) => { btns.current[t] = el; }} type="button" className={t === tag ? 'on' : ''} aria-pressed={t === tag} onClick={() => { setTag(t); const w = document.querySelector('.proj-wrap'); if (w && w.getBoundingClientRect().top < 0) w.scrollIntoView({ behavior: 'auto' }); }}>{t}</button>)}
        </div>
      </div>
      <section className="stack-sec" aria-label="Projects">
        <div className="wrap stack">
          {list.length === 0 && (
            <div className="pc-empty"><h2>{tag} projects</h2><p>New {tag.toLowerCase()} case studies are being added. Tell us about your idea and we will share relevant work.</p><a className="btn btn-primary" href="#contact">Get a free quote</a></div>
          )}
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
                      {p.appIcon && <img className="pc-app" src={p.appIcon} alt={`${p.name} app icon`} width="44" height="44" loading="lazy" />}
                    </div>
                    <p className="w-tag">{p.tag}</p>
                    <h2>{p.name}</h2>
                    <p>{p.text}</p>
                    {p.stats
                      ? <dl>{p.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
                      : <ul className="tags stack-plat">{p.platforms.map((t) => <li key={t}>{t}</li>)}</ul>}
                    <div className="stack-act"><StoreBadges /><span className="tc-link">View case study <Icon name="arrow" size={16} /></span></div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      </div>
      <Connect />
    </Shell>
  );
}
