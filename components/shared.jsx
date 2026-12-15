'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { PHONE, PHONE_LINK, WHATSAPP, footerCols, socials, faqs } from './data.js';
import { serviceList, projectList } from './content.js';

/* ---------- motion hooks (all no-ops on the server) ---------- */
export function useReveal() {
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

export function useScrollVars() {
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
        if (el.hasAttribute('data-steps')) {
          const li = el.querySelectorAll(':scope > li, :scope > ol > li');
          li.forEach((n, i) => { n.classList.toggle('on', p >= (i + 0.25) / li.length); n.classList.toggle('seg', p >= (i + 1.25) / li.length); });
        }
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
}

export function usePointerFx() {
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

export function Phone({ kind, className = '' }) {
  return (
    <div className={`phone ${className}`} aria-hidden="true">
      <div className="island" />
      <div className="screen"><div className="status"><span>9:41</span><span className="sig" /></div><AppScreen kind={kind} /></div>
    </div>
  );
}

export function WhyRail({ items, level = 'h3' }) {
  const H = level;
  return (
    <div className="why-rail" data-reveal>
      {items.map((r, i) => (
        <article key={r.title} className="wr-item" tabIndex={0} style={{ '--i': i }}>
          <span className="wr-n" aria-hidden="true">0{i + 1}</span>
          <span className="wr-ic"><Icon name={r.icon} size={26} /></span>
          <div className="wr-tx">
            <H>{r.title}</H>
            <p>{r.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Head({ kicker, title, text, center }) {
  return (
    <div className={`head${center ? ' center' : ''}`}>
      <p className="eyebrow" data-reveal>{kicker}</p>
      <h2 data-reveal style={{ '--d': '80ms' }}>{title}</h2>
      {text && <p className="sub" data-reveal style={{ '--d': '160ms' }}>{text}</p>}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="f-brand">
          <img src="/deviceapps-logo.png" alt="DeviceApps" width="150" height="36" loading="lazy" />
          <p>Building digital experiences that connect brands with people in a dynamic world. Proudly based in Dubai, UAE.</p>
          <ul className="socials">{socials.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener">{n}</a></li>)}</ul>
        </div>
        {footerCols.map((c) => (
          <div key={c.title} className="f-col">
            <p className="f-title">{c.title}</p>
            <ul>{c.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap giant" aria-hidden="true">DeviceApps</div>
      <div className="wrap f-bottom">
        <p>© 2026 DeviceApps Technologies, a brand of Soft Device Apps Web Design, registered with the Dubai Department of Economy.</p>
        <p className="f-legal"><a href="/legal/#terms">Terms &amp; Conditions</a><a href="/legal/#privacy">Privacy Policy</a></p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function Faq({ items = faqs, kicker = 'FAQ', title = <>Mobile app development in Dubai: <em>questions clients ask us.</em></> }) {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <Head kicker={kicker} title={title} text="Still curious? Call or WhatsApp us and we will answer within one business day." />
        <div className="faq" data-reveal>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><h3>{f.q}</h3><span className="pm" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- glow that follows the pointer, only while moving / scrolling ---------- */
export function useGlow() {
  useEffect(() => {
    const zones = [...document.querySelectorAll('[data-glow]')];
    if (!zones.length) return;
    const timers = new Map();
    const wake = (el) => {
      el.classList.add('glow-on');
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => el.classList.remove('glow-on'), 900));
    };
    let last = null;
    const onMove = (e) => {
      const el = e.target.closest?.('[data-glow]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${e.clientX - r.left}px`);
      el.style.setProperty('--gy', `${e.clientY - r.top}px`);
      last = { x: e.clientX, y: e.clientY };
      wake(el);
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const vh = window.innerHeight;
        zones.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const x = last ? last.x - r.left : r.width / 2;
          const y = last ? last.y - r.top : Math.min(r.height - 80, Math.max(80, vh / 2 - r.top));
          el.style.setProperty('--gx', `${x}px`);
          el.style.setProperty('--gy', `${y}px`);
          wake(el);
        });
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      timers.forEach((t) => clearTimeout(t));
      cancelAnimationFrame(raf);
    };
  }, []);
}

/* ---------- stacking cards: earlier cards shrink a little as the next one slides over ---------- */
export function useStack() {
  useEffect(() => {
    const cards = [...document.querySelectorAll('[data-stack-card]')];
    if (cards.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const top = parseFloat(getComputedStyle(c).top) || 0;
        const h = c.offsetHeight || 1;
        const d = next.getBoundingClientRect().top - top;
        const p = Math.min(1, Math.max(0, 1 - d / h));
        c.style.setProperty('--sp', p.toFixed(3));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
}

/* ---------- header with hover mega menus ---------- */
const MENU = [
  { label: 'Services', href: '/services/', mega: 'services' },
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/', mega: 'projects' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export function Header({ active = '' }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState('');
  const [pill, setPill] = useState(null);
  const navRef = useRef(null);
  const closeT = useRef(0);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const esc = (e) => { if (e.key === 'Escape') setMega(''); };
    document.addEventListener('keydown', esc);
    return () => { window.removeEventListener('scroll', on); document.removeEventListener('keydown', esc); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  useEffect(() => {
    // mobile tab bar: hide while scrolling down, show again on scroll up
    const root = document.documentElement; let y = window.scrollY, tick = false;
    const on = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const n = window.scrollY, d = n - y;
        if (n < 80 || d < -6) root.classList.remove('tab-hide');
        else if (d > 6) root.classList.add('tab-hide');
        if (Math.abs(d) > 6) y = n;
        tick = false;
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); root.classList.remove('tab-hide'); };
  }, []);
  const enter = (item, e) => {
    clearTimeout(closeT.current);
    setMega(item.mega || '');
    const a = e.currentTarget; const n = navRef.current;
    if (a && n) setPill({ x: a.offsetLeft, w: a.offsetWidth });
  };
  const leave = () => { closeT.current = setTimeout(() => { setMega(''); setPill(null); }, 160); };
  const keep = () => clearTimeout(closeT.current);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${mega ? ' has-mega' : ''}`} onMouseLeave={leave}>
        <div className="header-pill">
          <a href="/" className="brand" aria-label="DeviceApps home">
            <img src="/deviceapps-logo.png" alt="DeviceApps" width="150" height="36" />
          </a>
          <nav className="main-nav" aria-label="Main" ref={navRef}>
            <span className={`nav-pill${pill ? ' on' : ''}`} style={pill ? { '--x': `${pill.x}px`, '--w': `${pill.w}px` } : undefined} aria-hidden="true" />
            {MENU.map((m) => (
              <a key={m.label} href={m.href} className={`${active === m.label ? 'is-active' : ''}${mega && mega === m.mega ? ' is-open' : ''}`}
                aria-haspopup={m.mega ? 'true' : undefined} aria-expanded={m.mega ? mega === m.mega : undefined}
                onMouseEnter={(e) => enter(m, e)} onFocus={(e) => enter(m, e)}>
                {m.label}{m.mega && <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="m2 3.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>}
              </a>
            ))}
          </nav>
          <a className="call-btn" href={PHONE_LINK} aria-label={`Call DeviceApps ${PHONE}`}><i aria-hidden="true"><Icon name="call" size={17} /></i><span>{PHONE}</span></a>
          <a className="btn btn-primary btn-sm header-cta" href="#contact" data-magnet>Start a project</a>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
        <div className={`mega${mega ? ' open' : ''}`} onMouseEnter={keep} onMouseLeave={leave}>
          <div className={`mega-panel mp-services${mega === 'services' ? ' on' : ''}`} aria-hidden={mega !== 'services'}>
            <div className="mega-grid">
              {serviceList.map((s, i) => (
                <a key={s.slug} href={`/services/${s.slug}/`} className="mega-item" style={{ '--i': i }} tabIndex={mega === 'services' ? 0 : -1}>
                  <span className="mi-icon"><Icon name={s.icon} size={20} /></span>
                  <span className="mi-txt"><b>{s.title}</b><small>{s.short}</small></span>
                  <span className="mi-go"><Icon name="arrow" size={16} /></span>
                </a>
              ))}
            </div>
            <aside className="mega-feature">
              <span className="mf-orb" aria-hidden="true" />
              <p className="mf-kicker">Not sure where to start?</p>
              <p className="mf-title">Book a free 30-minute discovery call.</p>
              <p>Tell us your idea and get a clear plan, timeline and estimate.</p>
              <a className="btn btn-white btn-sm" href="#contact" tabIndex={mega === 'services' ? 0 : -1}>Talk to an expert <Icon name="arrow" size={16} /></a>
              <a className="mf-all" href="/services/" tabIndex={mega === 'services' ? 0 : -1}>All services <Icon name="arrow" size={14} /></a>
            </aside>
          </div>
          <div className={`mega-panel mp-projects${mega === 'projects' ? ' on' : ''}`} aria-hidden={mega !== 'projects'}>
            <div className="mega-proj">
              {projectList.slice(0, 3).map((p, i) => (
                <a key={p.slug} href="/projects/" className={`mp-card hue-${p.hue}`} style={{ '--i': i }} tabIndex={mega === 'projects' ? 0 : -1}>
                  <span className="mp-art" aria-hidden="true"><ProjectArt p={p} mini /></span>
                  <span className="mp-meta"><small>{p.tag}</small><b>{p.name}</b></span>
                </a>
              ))}
            </div>
            <aside className="mega-feature">
              <span className="mf-orb" aria-hidden="true" />
              <p className="mf-kicker">700+ launches</p>
              <p className="mf-title">Apps used by millions across the UAE.</p>
              <a className="btn btn-white btn-sm" href="/projects/" tabIndex={mega === 'projects' ? 0 : -1}>View all projects <Icon name="arrow" size={16} /></a>
            </aside>
          </div>
        </div>
      </header>
      <div className={`mega-scrim${mega ? ' on' : ''}`} aria-hidden="true" />
      <div className={`sheet${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        <nav className="sheet-inner" aria-label="Mobile" onClick={(e) => e.stopPropagation()}>
          {MENU.map((m, i) => (m.mega === 'services' ? (
            <div key={m.label} className={`sheet-group${sub ? ' open' : ''}`} style={{ '--i': i }}>
              <button type="button" className="sheet-toggle" aria-expanded={sub} onClick={() => setSub(!sub)}>{m.label}<span className="st-pm" aria-hidden="true" /></button>
              <div className="sheet-sub">
                <div>
                  {serviceList.map((s) => <a key={s.slug} href={`/services/${s.slug}/`}><span className="mi-icon"><Icon name={s.icon} size={16} /></span>{s.title}</a>)}
                  <a href="/services/" className="sheet-all">All services <Icon name="arrow" size={14} /></a>
                </div>
              </div>
            </div>
          ) : (
            <a key={m.label} href={m.href} style={{ '--i': i }} onClick={() => setOpen(false)}>{m.label}<Icon name="arrow" size={20} /></a>
          )))}
          <a className="btn btn-primary btn-block" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
          <a className="sheet-phone" href={PHONE_LINK}>{PHONE}</a>
        </nav>
      </div>
      <nav className="tabbar" aria-label="Quick links">
        <a href="/"><Icon name="grid" size={22} /><span>Home</span></a>
        <a href="/services/"><Icon name="layers" size={22} /><span>Services</span></a>
        <a href="/projects/"><Icon name="phone" size={22} /><span>Projects</span></a>
        <a href={WHATSAPP}><Icon name="heart" size={22} /><span>Chat</span></a>
        <a href="#contact" className="tab-cta"><Icon name="arrow" size={22} /><span>Quote</span></a>
      </nav>
    </>
  );
}

/* placeholder art for projects until real images arrive */
export function ProjectArt({ p, mini = false, eager = false }) {
  return (
    <span className={`pa hue-${p.hue}${mini ? ' pa-mini' : ''}${p.image ? ' has-img' : ''}`}>
      <span className="pa-glow" />
      <span className="pa-grid" />
      {p.image ? (
        <img src={p.image} alt={`${p.name} app screens`} loading={eager ? 'eager' : 'lazy'} decoding="async" className="pa-img" width="480" height="500" />
      ) : (
        <>
          {!mini && <Phone kind={p.kind} className="pa-phone pa-back" />}
          <Phone kind={p.kind === 'dash' ? 'shop' : 'dash'} className="pa-phone pa-front" />
        </>
      )}
    </span>
  );
}

/* page shell: header, motion hooks, footer */
export function Counter({ value, suffix, decimals = 0 }) {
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

function ChatFab() {
  const [bubble, setBubble] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBubble(true), 5000);
    return () => clearTimeout(t);
  }, []);
  const href = `${WHATSAPP}?text=${encodeURIComponent('Hi DeviceApps, I would like to discuss an app project.')}`;
  return (
    <div className="chat-fab">
      {bubble && !gone && (
        <div className="cf-bubble" role="status">
          <button type="button" className="cf-x" aria-label="Close message" onClick={() => setGone(true)}>×</button>
          <b>DeviceApps</b>
          <span>Hi, got an app idea? Chat with our team on WhatsApp.</span>
        </div>
      )}
      <a className="cf-btn" href={href} target="_blank" rel="noopener" aria-label="Chat with DeviceApps on WhatsApp">
        <span className="cf-ring" aria-hidden="true" />
        <img src="/deviceapps-icon.png" alt="" width="34" height="34" />
        <i className="cf-wa" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="#fff"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.46 1.34-2 1.4-.52.06-1.17.09-1.9-.12a17 17 0 0 1-1.72-.64c-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38l.57.01c.19.01.43-.07.67.5.25.6.84 2.06.92 2.2.07.16.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.31 2.39 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"/></svg></i>
        <span className="cf-label">Chat with us</span>
      </a>
    </div>
  );
}

export function Shell({ active, children }) {
  useReveal();
  useScrollVars();
  usePointerFx();
  useGlow();
  useStack();
  const [quote, setQuote] = useState(false);
  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#contact"]');
      if (!a || document.querySelector('section.qs#contact')) return;
      e.preventDefault();
      setQuote(true);
    };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main">{children}</main>
      <Footer />
      <QuoteModal open={quote} onClose={() => setQuote(false)} />
      <ChatFab />
    </>
  );
}

/* ---------- inline contact section (every "Contact / Start a project" button scrolls here) ---------- */
const BUDGET_OPTS = ['Not sure yet', 'Under AED 25k', 'AED 25k–75k', 'AED 75k–200k', 'AED 200k+'];

export function Connect() {
  return (
    <section className="cta-band cta2" id="contact" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-card" data-reveal>
          <span className="cta-grid" aria-hidden="true" />
          <span className="cta2-orb o1" aria-hidden="true" /><span className="cta2-orb o2" aria-hidden="true" />
          <h2 id="cta-title"><span>Let’s put your app</span><span className="outline">idea to work.</span></h2>
          <div className="cta2-foot">
            <p className="cta-lead">Tell us your goal. We’ll map the first steps, a clear timeline and a free estimate for your business in Dubai and the UAE.</p>
            <div className="cta2-btns">
              <a className="cta2-b w" href="#contact" data-magnet>Get a free quote <Icon name="arrow" size={16} /></a>
              <a className="cta2-b d" href={WHATSAPP} rel="noopener" target="_blank">Chat on WhatsApp <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* App Store / Google Play marks (inline SVG, no external files). Pass `href` per store once real app links exist. */
const APPLE = 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701';
export function AppleMark({ size = 18 }) { return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={APPLE} fill="currentColor" /></svg>; }
export function PlayMark({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 1.6 13.4 12 3 22.4Z" fill="#00c3ff" /><path d="M3 1.6 17 9.6 13.4 12Z" fill="#00f076" />
      <path d="M17 9.6 21.5 12 17 14.4 13.4 12Z" fill="#ffd500" /><path d="M3 22.4 13.4 12 17 14.4Z" fill="#ff3a44" />
    </svg>
  );
}
export function StoreBadges({ compact = false }) {
  return (
    <p className={`stores${compact ? ' compact' : ''}`}>
      <span className="st-b" aria-label="Available on the App Store"><AppleMark size={compact ? 16 : 18} />{!compact && <span><small>Download on the</small>App Store</span>}</span>
      <span className="st-b" aria-label="Available on Google Play"><PlayMark size={compact ? 16 : 18} />{!compact && <span><small>Get it on</small>Google Play</span>}</span>
    </p>
  );
}

export function QuoteForm({ service = '', modal = false }) {
  const [picked, setPicked] = useState(service ? [service] : []);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const fd = new FormData(e.currentTarget); fd.set('page', location.pathname);
      const r = await fetch('/send.php', { method: 'POST', body: fd });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) setSent(true); else setErr(j.message || 'Could not send. Please email info@deviceapps.ae.');
    } catch { setErr('Network error. Please email info@deviceapps.ae.'); }
    setBusy(false);
  };
  const toggle = (t) => setPicked((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));
  return (
        <div className={`qs-card${modal ? ' in-modal' : ''}`} {...(modal ? {} : { 'data-reveal': true })}>
          <aside className="qs-side">
            <span className="qs-orb" aria-hidden="true" />
            <p className="mf-kicker">Free consultation</p>
            <h2 id="qs-title">Let’s build your next app.</h2>
            <p>Tell us a little about your project. A DeviceApps expert replies within one business day with next steps and a free estimate.</p>
            <ul className="qs-points">
              <li><Icon name="shield" size={18} />NDA on request, your idea stays yours</li>
              <li><Icon name="clock" size={18} />Reply within one business day</li>
              <li><Icon name="star" size={18} />4.9/5 on Google from UAE clients</li>
            </ul>
            <div className="qs-contact">
              <a href={PHONE_LINK}><Icon name="call" size={16} />{PHONE}</a>
              <a href={WHATSAPP}><Icon name="heart" size={16} />WhatsApp us</a>
              <span><Icon name="pin" size={16} />Office 817, Building 5, Dubai Outsource City</span>
            </div>
          </aside>
          <div className="qs-main">
            {sent ? (
              <div className="qs-done" role="status">
                <span className="tick"><Icon name="shield" size={34} /></span>
                <h3>Thank you! We got your request.</h3>
                <p>Your enquiry has reached the DeviceApps team. An expert will reply within one business day.</p>
                <button type="button" className="btn btn-primary" onClick={() => { setSent(false); setPicked(service ? [service] : []); }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="qs-form">
                <fieldset className="qs-svc">
                  <legend>Which services do you need? <small>Pick one or more</small></legend>
                  <div className="qs-chips">
                    {[...serviceList.map((s) => s.title), 'Something else'].map((t) => (
                      <label key={t} className={picked.includes(t) ? 'on' : ''}>
                        <input type="checkbox" name="services" value={t} checked={picked.includes(t)} onChange={() => toggle(t)} />
                        <span className="qs-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                <div className="qs-fields">
                  <label>Full name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
                  <label>Phone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" placeholder="+971 5X XXX XXXX" /></label>
                  <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
                  <label>Budget<select name="budget" defaultValue="">{['', ...BUDGET_OPTS].map((b) => <option key={b} value={b} disabled={!b}>{b || 'Select a range'}</option>)}</select></label>
                  <label className="full">Tell us about your project<textarea name="message" rows="3" placeholder="A few lines about your idea, goals or timeline" /></label>
                </div>
                <button className="btn btn-primary btn-block" type="submit" disabled={!picked.length || busy}>{busy ? 'Sending…' : 'Send my request'} <Icon name="arrow" size={18} /></button>
                {err && <p className="qs-note" role="alert" style={{ color: '#c0392b' }}>{err}</p>}
                <p className="qs-note">{picked.length ? 'By sending, you agree to be contacted about your project.' : 'Pick at least one service to continue.'}</p>
              </form>
            )}
          </div>
        </div>
  );
}

export function Contact({ service = '' }) {
  return (
    <section className="contact qs" id="contact" aria-labelledby="qs-title">
      <div className="contact-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
      <div className="wrap">
        <QuoteForm service={service} />
      </div>
    </section>
  );
}

export function QuoteModal({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="qs-modal" aria-label="Start a project" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <div className="qm-inner">
          <button type="button" className="qm-x" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
          <QuoteForm modal />
        </div>
      )}
    </dialog>
  );
}

