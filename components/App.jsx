'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import {
  PHONE, PHONE_LINK, WHATSAPP, SITE, nav, stats, clients, services, work, process,
  industries, reasons, faqs, blogs, footerCols, socials,
} from './data.js';

const ROTATE = ['iOS apps', 'Android apps', 'web platforms', 'AI products'];

/* ---------- motion hooks (all no-ops on the server) ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    document.documentElement.classList.add('ready');
    return () => io.disconnect();
  }, []);
}

function useScrollVars() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const pins = [...document.querySelectorAll('[data-pin]')];
    const lines = [...document.querySelectorAll('[data-progress]')];
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--scroll', (y / Math.max(1, max)).toFixed(4));
      root.style.setProperty('--y', `${y}px`);
      const vh = window.innerHeight;
      pins.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        el.style.setProperty('--p', p.toFixed(4));
      });
      lines.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height));
        el.style.setProperty('--p', p.toFixed(4));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
}

function usePointerFx() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (e) => {
      const card = e.target.closest?.('[data-spot]');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      if (reduce) return;
      const tilt = e.target.closest?.('[data-tilt]');
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      }
      const mag = e.target.closest?.('[data-magnet]');
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1)}px`);
        mag.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px`);
      }
    };
    const onLeave = (e) => {
      const el = e.target;
      if (el.matches?.('[data-tilt]')) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }
      if (el.matches?.('[data-magnet]')) { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onLeave, true);
    return () => { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onLeave, true); };
  }, []);
}

function Counter({ value, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROTATE.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator" aria-live="off">
      {ROTATE.map((w, k) => (
        <span key={w} className={`rot-word${k === i ? ' on' : ''}${k === (i + ROTATE.length - 1) % ROTATE.length ? ' out' : ''}`} aria-hidden={k !== i}>{w}</span>
      ))}
    </span>
  );
}

/* ---------- UI pieces ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-pill">
          <a href="#top" className="brand" aria-label="DeviceBee home">
            <img src="/devicebee-logo.png" alt="DeviceBee" width="140" height="37" />
          </a>
          <nav className="main-nav" aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <a className="btn btn-primary btn-sm header-cta" href="#contact" data-magnet>Start a project</a>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <div className={`sheet${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        <nav className="sheet-inner" aria-label="Mobile" onClick={(e) => e.stopPropagation()}>
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} style={{ '--i': i }} onClick={() => setOpen(false)}>{n.label}<Icon name="arrow" size={20} /></a>
          ))}
          <a className="btn btn-primary btn-block" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
          <a className="sheet-phone" href={PHONE_LINK}>{PHONE}</a>
        </nav>
      </div>
      <nav className="tabbar" aria-label="Quick links">
        <a href="#top"><Icon name="grid" size={22} /><span>Home</span></a>
        <a href="#services"><Icon name="layers" size={22} /><span>Services</span></a>
        <a href="#work"><Icon name="phone" size={22} /><span>Work</span></a>
        <a href={WHATSAPP}><Icon name="heart" size={22} /><span>Chat</span></a>
        <a href="#contact" className="tab-cta"><Icon name="arrow" size={22} /><span>Quote</span></a>
      </nav>
    </>
  );
}

function AppScreen({ kind }) {
  if (kind === 'ride') {
    return (
      <div className="scr scr-ride">
        <div className="map"><span className="pin a" /><span className="pin b" /><svg viewBox="0 0 200 200" className="route"><path d="M60 70 C 120 60, 90 140, 150 140" /></svg><span className="car" /></div>
        <div className="sheet-card"><b>Driver arriving</b><small>2 min · Toyota Camry</small><div className="row"><span className="ava" /><i /><span className="cta">Track</span></div></div>
      </div>
    );
  }
  if (kind === 'shop') {
    return (
      <div className="scr scr-shop">
        <div className="scr-head"><b>Discover</b><span className="ava" /></div>
        <div className="banner"><small>New season</small><b>-30% today</b></div>
        <div className="grid2">{[0, 1, 2, 3].map((k) => <div key={k} className={`prod p${k}`}><span /><i /><i className="s" /></div>)}</div>
        <div className="cartbar"><span>2 items</span><b>AED 349</b></div>
      </div>
    );
  }
  return (
    <div className="scr scr-dash">
      <div className="scr-head"><b>Good morning</b><span className="ava" /></div>
      <div className="dash-card"><small>Revenue this week</small><b>AED 84,290</b><svg viewBox="0 0 160 50"><path className="area" d="M0 44 L20 36 L40 39 L60 26 L80 30 L100 16 L120 20 L140 8 L160 10 L160 50 L0 50Z" /><path className="line" d="M0 44 L20 36 L40 39 L60 26 L80 30 L100 16 L120 20 L140 8 L160 10" /></svg></div>
      <div className="chips"><span className="c1">Orders<b>1,284</b></span><span className="c2">Users<b>9.8k</b></span></div>
      <div className="list"><span /><span /><span /></div>
      <div className="tabs"><i className="on" /><i /><i /><i /></div>
    </div>
  );
}

function Phone({ kind, className = '' }) {
  return (
    <div className={`phone ${className}`} aria-hidden="true">
      <div className="island" />
      <div className="screen"><div className="status"><span>9:41</span><span className="sig" /></div><AppScreen kind={kind} /></div>
    </div>
  );
}

function Hero() {
  const words = ['We', 'design', '&', 'build'];
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /><span className="dots" /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="badge" data-reveal><span className="live" />Mobile App Development Company in Dubai, UAE</p>
          <h1 className="hero-title">
            <span className="line">{words.map((w, i) => <span key={w} className="word" style={{ '--i': i }}>{w}&nbsp;</span>)}</span>
            <span className="line"><RotatingWord /></span>
            <span className="line"><span className="word" style={{ '--i': 5 }}>people love to use.</span></span>
          </h1>
          <p className="lead" data-reveal style={{ '--d': '300ms' }}>
            DeviceBee builds AI-powered mobile apps and custom digital solutions for startups, enterprises and government
            across Dubai and the UAE. 13+ years. 700+ launches. One local team.
          </p>
          <div className="hero-actions" data-reveal style={{ '--d': '420ms' }}>
            <a className="btn btn-primary" href="#contact" data-magnet>Start your project <Icon name="arrow" size={18} /></a>
            <a className="btn btn-glass" href="#work">Explore our work</a>
          </div>
          <div className="proof" data-reveal style={{ '--d': '540ms' }}>
            <div className="avatars" aria-hidden="true"><i /><i /><i /><i /></div>
            <p><b>4.9/5</b> on Google · <b>4.7</b> on Clutch<br /><span>Trusted by 150+ UAE businesses</span></p>
          </div>
        </div>
        <div className="hero-stage" style={{ '--d': '200ms' }}>
          <div className="ring r1" aria-hidden="true" /><div className="ring r2" aria-hidden="true" />
          <Phone kind="ride" className="ph-left" />
          <Phone kind="dash" className="ph-main" />
          <Phone kind="shop" className="ph-right" />
          <div className="chip-float f1"><span className="ic star"><Icon name="star" size={14} fill /></span><div><b>4.8 rating</b><small>App Store</small></div></div>
          <div className="chip-float f2"><span className="ic up"><Icon name="arrow" size={14} /></span><div><b>1M+ downloads</b><small>Legal Platform</small></div></div>
          <div className="chip-float f3"><span className="ic ai"><Icon name="spark" size={14} /></span><div><b>AI inside</b><small>Assistants &amp; automation</small></div></div>
        </div>
      </div>
      <a href="#clients" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  );
}

function Clients() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <section className="clients" id="clients" aria-label="Trusted by">
      <p className="eyebrow center">Trusted by leading brands &amp; government entities in the UAE</p>
      {rows.map((r, k) => (
        <div key={k} className={`marquee${k ? ' rev' : ''}`}>
          <ul>{[...r, ...r].map((c, i) => <li key={i} aria-hidden={i >= r.length}>{c}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-band">
      <div className="wrap stats">
        {stats.map((s, i) => (
          <div key={s.label} className="stat" data-reveal style={{ '--d': `${i * 90}ms` }}>
            <b><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Head({ kicker, title, text, center }) {
  return (
    <div className={`head${center ? ' center' : ''}`}>
      <p className="eyebrow" data-reveal>{kicker}</p>
      <h2 data-reveal style={{ '--d': '80ms' }}>{title}</h2>
      {text && <p className="sub" data-reveal style={{ '--d': '160ms' }}>{text}</p>}
    </div>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <Head kicker="What we do" title={<>Digital products, <em>built for what’s next.</em></>} text="From your first app to your next chapter. We design, build and scale digital products for ambitious businesses in Dubai and beyond." />
        <div className="bento">
          {services.map((s, i) => (
            <a key={s.title} href={s.href} className={`bento-card bc-${i}`} data-spot data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
              <span className="num">0{i + 1}</span>
              <span className="b-icon"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <span className="go"><Icon name="arrow" size={18} /></span>
              {i === 0 && <div className="bento-art" aria-hidden="true"><Phone kind="dash" className="ph-mini" /></div>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLATFORMS = [
  { t: 'iOS apps', d: 'Swift and SwiftUI apps built to Apple’s guidelines, polished down to the last pixel and ready for the App Store.', k: ['iPhone', 'iPad', 'Apple Watch'], kind: 'dash' },
  { t: 'Android apps', d: 'Kotlin apps that run smoothly across thousands of Android devices and shine on Google Play.', k: ['Phones', 'Tablets', 'Wear OS'], kind: 'shop' },
  { t: 'Cross-platform', d: 'Flutter and React Native for one codebase, both stores and a faster, leaner launch.', k: ['Flutter', 'React Native', 'MVPs'], kind: 'ride' },
  { t: 'Web & dashboards', d: 'Fast websites, admin panels and web apps that power your mobile product end to end.', k: ['React', 'Next.js', 'Node.js'], kind: 'web' },
];

function Platforms() {
  return (
    <section className="pin-wrap" data-pin aria-label="Platforms">
      <div className="pin-sticky">
        <div className="wrap pin-head">
          <p className="eyebrow">Built for every screen</p>
          <h2>One partner for your app, your website <em>and everything in between.</em></h2>
        </div>
        <div className="pin-track">
          {PLATFORMS.map((p, i) => (
            <article key={p.t} className="plat-card" style={{ '--i': i }}>
              <div className="plat-copy">
                <span className="plat-n">0{i + 1} / 04</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <ul className="tags">{p.k.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="plat-art" aria-hidden="true">
                {p.kind === 'web'
                  ? <div className="browser"><div className="bar"><i /><i /><i /><span /></div><div className="bw"><div className="bw-side" /><div className="bw-main"><span className="bw-h" /><div className="bw-cards"><i /><i /><i /></div><span className="bw-chart" /></div></div></div>
                  : <Phone kind={p.kind} className="ph-plat" />}
              </div>
            </article>
          ))}
        </div>
        <div className="wrap pin-bar" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Head kicker="Featured work" title={<>Apps that real people <em>use every day.</em></>} text="A few of the products we have designed, built and launched with our clients." />
        <div className="work-list">
          {work.map((w, i) => (
            <article key={w.name} className={`work-card hue-${w.hue}`} data-reveal data-tilt style={{ '--d': `${i * 90}ms` }}>
              <div className="work-art" aria-hidden="true">
                <span className="glow" />
                <Phone kind={['dash', 'shop', 'ride'][i]} className="ph-work" />
              </div>
              <div className="work-body">
                <p className="w-tag">{w.tag}</p>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                <dl>{w.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
                <p className="stores"><span>App Store</span><span>Google Play</span></p>
              </div>
            </article>
          ))}
        </div>
        <div className="center-cta" data-reveal>
          <a className="btn btn-outline" href="#" data-magnet>Explore full portfolio <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section soft" id="process">
      <div className="wrap process-grid">
        <div className="process-intro">
          <Head kicker="How we work" title={<>A clear path <em>from idea to launch.</em></>} text="Combining creativity, technical expertise and a process-driven approach, so you always know what happens next." />
          <a className="btn btn-primary" href="#contact" data-magnet data-reveal>Book a discovery call <Icon name="arrow" size={18} /></a>
        </div>
        <ol className="timeline" data-progress>
          <span className="t-line" aria-hidden="true"><span /></span>
          {process.map((p, i) => (
            <li key={p.n} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="t-dot">{p.n}</span>
              <div><h3>{p.title}</h3><p>{p.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <Head center kicker="Why DeviceBee" title={<>A Dubai team you can meet, <em>trust and grow with.</em></>} />
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={r.title} className="why-card" data-spot data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="b-icon"><Icon name={r.icon} size={24} /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
        <div className="trust-row" data-reveal>
          <div><b>4.9</b><span className="stars">★★★★★</span><small>Google reviews</small></div>
          <div><b>4.7</b><span className="stars">★★★★★</span><small>Clutch</small></div>
          <div><b>UAE</b><span className="ok">Licensed &amp; registered</span><small>Local company</small></div>
          <div><b>13+</b><span className="ok">Years</span><small>Building in Dubai</small></div>
        </div>
        <div className="industries" data-reveal>
          <p>Industries we serve</p>
          <ul>{industries.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section className="section soft" id="insights">
      <div className="wrap">
        <div className="head-row">
          <Head kicker="Latest insights" title={<>Guides for building <em>apps in the UAE.</em></>} />
          <a className="link-more" href="#" data-reveal>All articles <Icon name="arrow" size={16} /></a>
        </div>
        <div className="blog-row">
          {blogs.map((b, i) => (
            <a key={b.title} href={b.href} className="blog-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
              <div className={`cover cv-${i}`} aria-hidden="true"><span>{b.tag}</span><i /></div>
              <div className="blog-body">
                <p className="meta">{b.date} · {b.read}</p>
                <h3>{b.title}</h3>
                <span className="read">Read article <Icon name="arrow" size={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <Head kicker="FAQ" title={<>Questions clients <em>ask us.</em></>} text="Still curious? Call or WhatsApp us and we will answer within one business day." />
        <div className="faq" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const NEEDS = ['iOS & Android app', 'Website / web app', 'AI solution', 'E-commerce', 'UI/UX design', 'Something else'];
const BUDGETS = ['Under AED 25k', 'AED 25k–75k', 'AED 75k–200k', 'AED 200k+'];

function Contact() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState([]);
  const [budget, setBudget] = useState('');
  const toggle = (n) => setNeed((v) => (v.includes(n) ? v.filter((x) => x !== n) : [...v, n]));
  return (
    <section className="contact" id="contact">
      <div className="contact-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="eyebrow" data-reveal>Let’s build together</p>
          <h2 data-reveal>Have an idea? <em>Let’s make it real.</em></h2>
          <p className="sub" data-reveal>Launching an app, scaling your platform or bringing AI to your business? Tell us a little and we will reply within one business day with next steps and a free estimate.</p>
          <ul className="c-list" data-reveal>
            <li><span><Icon name="call" size={18} /></span><a href={PHONE_LINK}>{PHONE}</a></li>
            <li><span><Icon name="heart" size={18} /></span><a href={WHATSAPP}>Chat on WhatsApp</a></li>
            <li><span><Icon name="pin" size={18} /></span>Office 817, Building 5, Dubai Outsource City, Dubai</li>
          </ul>
        </div>
        <form className="wizard" data-reveal onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
          <div className="w-steps" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className={k <= step ? 'on' : ''} />)}</div>
          {step === 0 && (
            <div className="w-pane">
              <h3>What can we build for you?</h3>
              <p className="hint">Pick one or more</p>
              <div className="pick">{NEEDS.map((n) => <button type="button" key={n} className={need.includes(n) ? 'sel' : ''} aria-pressed={need.includes(n)} onClick={() => toggle(n)}>{n}</button>)}</div>
              <button type="button" className="btn btn-primary btn-block" disabled={!need.length} onClick={() => setStep(1)}>Continue <Icon name="arrow" size={18} /></button>
            </div>
          )}
          {step === 1 && (
            <div className="w-pane">
              <h3>Your estimated budget</h3>
              <p className="hint">A rough range helps us plan</p>
              <div className="pick cols">{BUDGETS.map((b) => <button type="button" key={b} className={budget === b ? 'sel' : ''} aria-pressed={budget === b} onClick={() => setBudget(b)}>{b}</button>)}</div>
              <div className="w-nav"><button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>Back</button><button type="button" className="btn btn-primary" disabled={!budget} onClick={() => setStep(2)}>Continue <Icon name="arrow" size={18} /></button></div>
            </div>
          )}
          {step === 2 && (
            <div className="w-pane">
              <h3>How do we reach you?</h3>
              <div className="fields">
                <label>Full name<input name="name" required autoComplete="name" /></label>
                <label>Phone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" /></label>
                <label className="full">Email<input name="email" type="email" required autoComplete="email" /></label>
                <label className="full">A few words about your idea<textarea name="message" rows="3" /></label>
              </div>
              <div className="w-nav"><button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>Back</button><button className="btn btn-primary" type="submit">Send enquiry <Icon name="arrow" size={18} /></button></div>
            </div>
          )}
          {step === 3 && (
            <div className="w-pane done" role="status">
              <span className="tick"><Icon name="shield" size={34} /></span>
              <h3>Thank you!</h3>
              <p>This is a design preview, so the form isn’t connected yet. On the live site your enquiry goes straight to the DeviceBee team.</p>
              <button type="button" className="btn btn-ghost" onClick={() => { setStep(0); setNeed([]); setBudget(''); }}>Start again</button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="f-brand">
          <img src="/devicebee-logo.png" alt="DeviceBee" width="150" height="40" loading="lazy" />
          <p>Building digital experiences that connect brands with people in a dynamic world. Proudly based in Dubai, UAE.</p>
          <ul className="socials">{socials.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener">{n}</a></li>)}</ul>
        </div>
        {footerCols.map((c) => (
          <div key={c.title} className="f-col">
            <h3>{c.title}</h3>
            <ul>{c.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap giant" aria-hidden="true">DeviceBee</div>
      <div className="wrap f-bottom">
        <p>© 2026 DeviceBee Technologies, a brand of Soft Device Apps Web Design, registered with the Dubai Department of Economy.</p>
        <p className="f-credit">Designed by <a href="https://a1rank.com" target="_blank" rel="noopener">A1 Rank</a></p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  useScrollVars();
  usePointerFx();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Clients />
        <Stats />
        <Services />
        <Platforms />
        <Work />
        <Process />
        <Why />
        <Insights />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
