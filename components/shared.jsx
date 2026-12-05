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

export function Faq({ items = faqs, kicker = 'FAQ', title = <>Questions clients <em>ask us.</em></> }) {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <Head kicker={kicker} title={title} text="Still curious? Call or WhatsApp us and we will answer within one business day." />
        <div className="faq" data-reveal>
          {items.map((f, i) => (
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

export function Contact() {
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
  { label: 'About', href: '/#why' },
  { label: 'Projects', href: '/projects/', mega: 'projects' },
  { label: 'Blog', href: '/#insights' },
  { label: 'Contact', href: '/#contact' },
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
          <a href="/" className="brand" aria-label="DeviceBee home">
            <img src="/devicebee-logo.png" alt="DeviceBee" width="140" height="37" />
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
          <a className="btn btn-primary btn-sm header-cta" href="/#contact" data-magnet>Start a project</a>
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
              <h3>Book a free 30-minute discovery call.</h3>
              <p>Tell us your idea and get a clear plan, timeline and estimate.</p>
              <a className="btn btn-white btn-sm" href="/#contact" tabIndex={mega === 'services' ? 0 : -1}>Talk to an expert <Icon name="arrow" size={16} /></a>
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
              <h3>Apps used by millions across the UAE.</h3>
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
          <a className="btn btn-primary btn-block" href="/#contact" onClick={() => setOpen(false)}>Start a project</a>
          <a className="sheet-phone" href={PHONE_LINK}>{PHONE}</a>
        </nav>
      </div>
      <nav className="tabbar" aria-label="Quick links">
        <a href="/"><Icon name="grid" size={22} /><span>Home</span></a>
        <a href="/services/"><Icon name="layers" size={22} /><span>Services</span></a>
        <a href="/projects/"><Icon name="phone" size={22} /><span>Projects</span></a>
        <a href={WHATSAPP}><Icon name="heart" size={22} /><span>Chat</span></a>
        <a href="/#contact" className="tab-cta"><Icon name="arrow" size={22} /><span>Quote</span></a>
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
export function Shell({ active, service, children }) {
  useReveal();
  useScrollVars();
  usePointerFx();
  useGlow();
  useStack();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main">{children}</main>
      <Footer />
      <QuoteModal service={service} />
    </>
  );
}

/* ---------- contact popup: opens from every "#contact" link ---------- */
const BUDGET_OPTS = ['Not sure yet', 'Under AED 25k', 'AED 25k–75k', 'AED 75k–200k', 'AED 200k+'];

export function QuoteModal({ service = '' }) {
  const ref = useRef(null);
  const [picked, setPicked] = useState(service ? [service] : []);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const dlg = ref.current;
    const onClick = (e) => {
      const a = e.target.closest?.('a[href="#contact"], a[href="/#contact"], [data-quote]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const svc = a.getAttribute('data-quote');
      if (svc) setPicked((v) => (v.includes(svc) ? v : [...v, svc]));
      setSent(false);
      dlg.showModal();
      document.documentElement.classList.add('modal-open');
    };
    const onClose = () => document.documentElement.classList.remove('modal-open');
    const onBackdrop = (e) => { if (e.target === dlg) dlg.close(); };
    document.addEventListener('click', onClick);
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onBackdrop);
    return () => { document.removeEventListener('click', onClick); dlg.removeEventListener('close', onClose); dlg.removeEventListener('click', onBackdrop); };
  }, []);
  const toggle = (t) => setPicked((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <dialog ref={ref} className="qm" aria-labelledby="qm-title">
      <div className="qm-card">
        <aside className="qm-side">
          <span className="qm-orb" aria-hidden="true" />
          <p className="mf-kicker">Free consultation</p>
          <h2 id="qm-title">Let’s build your next app.</h2>
          <p>Tell us a little about your project. A DeviceBee expert replies within one business day with next steps and a free estimate.</p>
          <ul className="qm-points">
            <li><Icon name="shield" size={18} />NDA on request, your idea stays yours</li>
            <li><Icon name="clock" size={18} />Reply within one business day</li>
            <li><Icon name="star" size={18} />4.9/5 on Google from UAE clients</li>
          </ul>
          <div className="qm-contact">
            <a href={PHONE_LINK}><Icon name="call" size={16} />{PHONE}</a>
            <a href={WHATSAPP}><Icon name="heart" size={16} />WhatsApp us</a>
          </div>
        </aside>
        <div className="qm-main">
          <button type="button" className="qm-x" aria-label="Close" onClick={() => ref.current.close()}><Icon name="close" size={20} /></button>
          {sent ? (
            <div className="qm-done" role="status">
              <span className="tick"><Icon name="shield" size={34} /></span>
              <h3>Thank you! We got your request.</h3>
              <p>This is a design preview, so the form isn’t connected yet. On the live site your enquiry goes straight to the DeviceBee team.</p>
              <button type="button" className="btn btn-primary" onClick={() => ref.current.close()}>Close</button>
            </div>
          ) : (
            <form onSubmit={submit} className="qm-form">
              <fieldset className="qm-svc">
                <legend>Which services do you need? <small>Pick one or more</small></legend>
                <div className="qm-chips">
                  {[...serviceList.map((s) => s.title), 'Something else'].map((t) => (
                    <label key={t} className={picked.includes(t) ? 'on' : ''}>
                      <input type="checkbox" name="services" value={t} checked={picked.includes(t)} onChange={() => toggle(t)} />
                      <span className="qm-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="qm-fields">
                <label>Full name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
                <label>Phone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" placeholder="+971 5X XXX XXXX" /></label>
                <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
                <label>Budget<select name="budget" defaultValue="">{['', ...BUDGET_OPTS].map((b) => <option key={b} value={b} disabled={!b}>{b || 'Select a range'}</option>)}</select></label>
                <label className="full">Tell us about your project<textarea name="message" rows="3" placeholder="A few lines about your idea, goals or timeline" /></label>
              </div>
              <button className="btn btn-primary btn-block" type="submit" disabled={!picked.length}>Send my request <Icon name="arrow" size={18} /></button>
              <p className="qm-note">{picked.length ? 'By sending, you agree to be contacted about your project.' : 'Pick at least one service to continue.'}</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
