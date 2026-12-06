'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import DuoIcon from './DuoIcon.jsx';
import { Shell, Head, Connect } from './shared.jsx';
import { stats, reasons, industries, process } from './data.js';

const PROC_ICONS = ['search', 'pen', 'code', 'rocket', 'chart'];
const STAT_ICONS = ['rocket', 'users', 'clock', 'star'];

/* Each pillar keeps the original reason text; tags are short supporting facts. */
const PILLARS = [
  { tone: 'navy', tags: ['Licensed in UAE', 'Dubai office', 'Same time zone'] },
  { tone: 'white', tags: ['Senior engineers', 'QA tested', 'Enterprise & government'] },
  { tone: 'sky', tags: ['Fixed timelines', 'Biweekly demos', 'Clear milestones'] },
  { tone: 'ice', tags: ['Monitoring', 'Updates', 'Priority support'] },
];

const IND_ICONS = ['globe', 'shield', 'shield', 'cart', 'cart', 'heart', 'rocket', 'pen', 'grid', 'chart', 'cart', 'pin'];
const IND_TAGS = {
  'Real Estate': ['Property listings', 'CRM & leads', 'Tenant portals'],
  Healthcare: ['Appointments', 'Telemedicine', 'Patient records'],
  Insurance: ['Claims', 'Policy management', 'UAE Pass'],
  Retail: ['Loyalty programs', 'Omnichannel', 'Inventory'],
  'E-commerce': ['Storefronts', 'Marketplaces', 'Secure checkout'],
  Hospitality: ['Bookings', 'Guest apps', 'Concierge'],
  Logistics: ['Fleet tracking', 'Delivery apps', 'Route planning'],
  Education: ['Learning apps', 'Portals', 'Live classes'],
  Government: ['Citizen services', 'UAE Pass', 'Secure platforms'],
  Fintech: ['Digital wallets', 'Payments', 'Dashboards'],
  'Food Delivery': ['Online ordering', 'Driver apps', 'Live tracking'],
  'Mobility & Taxi': ['Ride booking', 'Driver apps', 'Live maps'],
};
const HEAD = [['Why', 0], ['Dubai', 0], ['teams', 0], ['choose', 0], ['DeviceBee', 1], ['for', 1], ['app', 1], ['development.', 1]];
const PHEAD = [['Our', 0], ['app', 0], ['development', 0], ['process,', 0], ['from', 1], ['idea', 1], ['to', 1], ['launch.', 1]];

function Count({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        setV(value * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

function TrustPanel() {
  const [proj, clients, years, rating] = stats;
  return (
    <section className="ab-trust" aria-label="DeviceBee in numbers">
      <div className="wrap">
        <div className="ab-panel" data-reveal>
          <span className="ab-dots" aria-hidden="true" />
          <div className="ab-g">
            <p className="ab-lbl"><span className="ab-gmark" aria-hidden="true">G</span> Google rating</p>
            <div className="ab-score"><b><Count value={4.9} decimals={1} /></b><span>/ 5</span></div>
            <p className="ab-stars" role="img" aria-label="4.9 out of 5 stars">★★★★★</p>
            <p className="ab-note">Trusted by clients across Dubai, Abu Dhabi and the UAE. Also rated 4.7 on Clutch.</p>
          </div>
          <div className="ab-ring">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="52" className="r-bg" />
              <circle cx="60" cy="60" r="52" className="r-fg" pathLength="100" />
            </svg>
            <div><b><Count value={years.value} suffix={years.suffix} /></b><span>Years in Dubai</span></div>
          </div>
          <ul className="ab-nums">
            {[proj, clients].map((s, i) => (
              <li key={s.label}>
                <span className="ab-ni"><DuoIcon name={['rocket', 'heart'][i]} size={30} /></span>
                <b><Count value={s.value} suffix={s.suffix} /></b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const n = HEAD.length;
  return (
    <section className="section ab-why" id="why">
      <div className="wrap ab-why-grid" data-progress>
        <div className="ab-sticky">
          <p className="eyebrow" data-reveal>Why DeviceBee</p>
          <h2 className="proc-h" aria-label="Why Dubai teams choose DeviceBee for app development.">
            {HEAD.map(([w, hl], i) => <span key={w} className={`fw${hl ? ' hl' : ''}`} style={{ '--i': i, '--n': n }} aria-hidden="true">{w} </span>)}
          </h2>
          <p className="sub" data-reveal style={{ '--d': '120ms' }}>A licensed UAE company with a senior team, fixed timelines and support that continues after launch.</p>
          <a className="btn btn-primary" href="#contact" data-reveal>Talk to our team <Icon name="arrow" size={18} /></a>
        </div>
        <div className="ab-cards">
          {reasons.map((r, i) => (
            <article key={r.title} className={`ab-card t-${PILLARS[i].tone}`} data-reveal>
              <span className="ab-cn" aria-hidden="true">0{i + 1}</span>
              <span className="ab-ci"><DuoIcon name={r.icon} size={40} /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <ul className="wy-tags">{PILLARS[i].tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const n = PHEAD.length;
  return (
    <section className="section soft proc" id="process">
      <div className="wrap process-grid" data-progress>
        <div className="process-intro">
          <div className="head">
            <p className="eyebrow" data-reveal>How we work</p>
            <h2 className="proc-h" aria-label="Our app development process, from idea to launch.">
              {PHEAD.map(([w, hl], i) => <span key={w} className={`fw${hl ? ' hl' : ''}`} style={{ '--i': i, '--n': n }} aria-hidden="true">{w} </span>)}
            </h2>
            <p className="sub" data-reveal style={{ '--d': '160ms' }}>A clear path from idea to launch, so you always know what happens next.</p>
          </div>
          <a className="btn btn-primary" href="#contact" data-reveal>Book a discovery call <Icon name="arrow" size={18} /></a>
        </div>
        <ol className="proc-list">
          {process.map((p, i) => (
            <li key={p.n} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="pl-ic"><DuoIcon name={PROC_ICONS[i]} size={46} /></span>
              <div><span className="pl-n">{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Industries() {
  const tr = useRef(null);
  const [pg, setPg] = useState({ x: 0, w: 30 });
  const upd = () => {
    const el = tr.current; if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const w = Math.min(100, (el.clientWidth / el.scrollWidth) * 100);
    setPg({ w, x: (el.scrollLeft / max) * (100 - w) });
  };
  useEffect(() => { upd(); window.addEventListener('resize', upd); return () => window.removeEventListener('resize', upd); }, []);
  const go = (d) => { const el = tr.current; if (!el) return; const c = el.querySelector('li'); el.scrollBy({ left: d * (c ? c.offsetWidth + 20 : 360), behavior: 'smooth' }); };
  return (
    <section className="section ind ab-ind" id="industries" aria-label="Industries we serve">
      <div className="wrap">
        <Head kicker="Industries" title={<>Industries we <em>serve.</em></>} text="Mobile apps, web platforms and AI products built around how each industry really works." />
      </div>
      <div className="ind-wrap">
        <ul className="ind-track" ref={tr} onScroll={upd} tabIndex={0} aria-label="Industry cards, scroll sideways">
          {industries.map((name, i) => (
            <li key={name} className={`ind-card ic-${i % 3}`}>
              <span className="ind-art" aria-hidden="true"><DuoIcon name={IND_ICONS[i]} size={190} /></span>
              <div className="ind-top"><h3>{name}</h3><a href="#contact" className="ind-go" aria-label={`Start a ${name} project`}><Icon name="arrow" size={18} /></a></div>
              <ul className="ind-tags">{IND_TAGS[name].map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ul>
        <div className="ind-ctrl">
          <button type="button" onClick={() => go(-1)} aria-label="Previous industries"><Icon name="arrow" size={18} /></button>
          <button type="button" className="nx" onClick={() => go(1)} aria-label="Next industries"><Icon name="arrow" size={18} /></button>
          <span className="ind-bar" aria-hidden="true"><i style={{ width: `${pg.w}%`, left: `${pg.x}%` }} /></span>
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <Shell active="About">
      <section className="s-hero ab-hero" data-glow>
        <div className="wrap s-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>About</b></nav>
          <h1><span className="eyebrow s-kw">Mobile app development company in Dubai</span>A Dubai team that builds apps <em>people love to use.</em></h1>
          <p className="lead">DeviceBee is a licensed UAE app development company with 13+ years of experience. We design and build mobile, web and AI products for startups, enterprises and government in Dubai, Abu Dhabi and across the UAE.</p>
          <div className="hero-actions ab-actions">
            <a className="btn btn-primary" href="#contact">Start your project <Icon name="arrow" size={18} /></a>
            <a className="btn btn-glass" href="/projects/">See our work</a>
          </div>
        </div>
      </section>
      <TrustPanel />
      <Why />
      <Process />
      <Industries />
      <Connect />
    </Shell>
  );
}

