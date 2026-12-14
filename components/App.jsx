'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import DuoIcon from './DuoIcon.jsx';
import { Shell, Phone, Head, Faq, Connect, WhyRail, Counter, StoreBadges } from './shared.jsx';
import { serviceList, clientLogos } from './content.js';
import { techPaths } from './techIcons.js';
import {
  PHONE, PHONE_LINK, WHATSAPP, SITE, nav, stats, clients, services, work, process,
  industries, reasons, faqs, blogs, footerCols, socials,
} from './data.js';

const ROTATE = ['iOS apps', 'Android apps', 'web platforms', 'AI products'];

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
function Hero() {
  const words = ['We', 'design', '&', 'build'];
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /><span className="dots" /><span className="hero-mark" /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="badge" data-reveal><span className="live" />Mobile App Development Company in Dubai, UAE</span>
            <span className="line">{words.map((w, i) => <span key={w} className="word" style={{ '--i': i }}>{w}&nbsp;</span>)}</span>
            <span className="line"><RotatingWord /></span>
            <span className="line"><span className="word" style={{ '--i': 5 }}>people love to use.</span></span>
          </h1>
          <p className="lead" data-reveal style={{ '--d': '300ms' }}>
            DeviceApps builds AI-powered mobile apps and custom digital solutions for startups, enterprises and government
            across Dubai and the UAE. 13+ years. 700+ launches. One local team.
          </p>
          <div className="hero-actions" data-reveal style={{ '--d': '420ms' }}>
            <a className="btn btn-primary" href="#contact" data-magnet>Start your project <Icon name="arrow" size={18} /></a>
            <a className="btn btn-glass" href="#work">Explore our work</a>
          </div>
          <div className="proof" data-reveal style={{ '--d': '540ms' }}>
            <div className="proof-logos" aria-hidden="true">
              <i><svg viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg></i>
              <i><img src="/clutch-icon.png" alt="" width="18" height="20" /></i>
            </div>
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
  const half = Math.ceil(clientLogos.length / 2);
  const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];
  return (
    <section className="clients" id="clients" aria-label="Trusted by" data-progress>
      <span className="cl-edge" aria-hidden="true"><i /><i /><i />
        <svg className="cl-arch" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path className="ca-1" d="M-3000 66H330C400 66 410 6 480 6H960C1030 6 1040 66 1110 66H4440" />
          <path className="ca-2" d="M-3000 80H330C400 80 410 20 480 20H960C1030 20 1040 80 1110 80H4440" />
        </svg>
        <svg className="cl-bot" viewBox="0 0 460 170" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bt-head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#dbe9ff" stopOpacity=".55" /></linearGradient>
            <linearGradient id="bt-visor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#272780" /><stop offset="1" stopColor="#1e4fc0" /></linearGradient>
            <radialGradient id="bt-eye"><stop offset="0" stopColor="#bfeaff" /><stop offset=".5" stopColor="#4fc3ff" /><stop offset="1" stopColor="#2b9be6" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="160" y="44" width="140" height="96" rx="30" fill="url(#bt-head)" stroke="#272780" strokeOpacity=".85" strokeWidth="2.4" />
          <rect x="144" y="76" width="12" height="38" rx="6" fill="#272780" fillOpacity=".85" /><rect x="304" y="76" width="12" height="38" rx="6" fill="#272780" fillOpacity=".85" />
          <rect x="176" y="62" width="108" height="46" rx="20" fill="url(#bt-visor)" />
          <g className="bt-eyes"><circle cx="206" cy="85" r="15" fill="url(#bt-eye)" /><circle cx="254" cy="85" r="15" fill="url(#bt-eye)" /><circle cx="206" cy="85" r="5.5" fill="#e8f7ff" /><circle cx="254" cy="85" r="5.5" fill="#e8f7ff" /></g>
          <path d="M214 124h32" stroke="#2b9be6" strokeWidth="3" strokeLinecap="round" /><path d="M222 131h16" stroke="#2b9be6" strokeOpacity=".6" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M230 44V24" stroke="#272780" strokeWidth="2.4" strokeLinecap="round" /><circle cx="230" cy="18" r="6.5" fill="#2b9be6" /><circle className="bt-ping" cx="230" cy="18" r="11" fill="#2b9be6" fillOpacity=".3" />
        </svg>
      </span>
      <h2 className="eyebrow center"><TypeLine parts={[{ t: 'Trusted by leading brands & government entities in the UAE' }]} /></h2>
      {rows.map((r, k) => (
        <div key={k} className={`marquee logos${k ? ' rev' : ''}`}>
          <ul>{[...r, ...r].map(([n, f, w], i) => (
            <li key={i} aria-hidden={i >= r.length}><span className="logo-m" role="img" aria-label={n} style={{ '--src': `url(/logos/${f}.webp)`, '--ar': w / 64 }} /></li>
          ))}</ul>
        </div>
      ))}
    </section>
  );
}

const TRUST = [
  { icon: 'rocket', value: 700, suffix: '+', label: 'Projects delivered' },
  { icon: 'users', value: 150, suffix: '+', label: 'Happy clients' },
  { icon: 'badge', value: 13, suffix: '+', label: 'Years of experience' },
  { icon: 'pin', big: 'UAE based', label: 'Local Dubai company' },
  { brand: 'Google', stars: 5, label: '4.9/5 rating' },
  { brand: 'Clutch', stars: 5, label: '4.7 rating' },
  { icon: 'shield', big: 'UAE licensed', label: 'Registered business' },
];

function TrustItem({ t, live }) {
  return (
    <li className="tr-item" aria-hidden={!live}>
      {t.brand ? (
        <span className="tr-brand"><b>{t.brand}</b><span className="tr-stars">{'★'.repeat(t.stars)}</span></span>
      ) : (
        <span className="tr-icon"><Icon name={t.icon} size={26} /></span>
      )}
      <span className="tr-txt">
        {!t.brand && <b>{t.big || (live ? <Counter value={t.value} suffix={t.suffix} /> : `${t.value}${t.suffix}`)}</b>}
        <small>{t.label}</small>
      </span>
    </li>
  );
}

function Stats() {
  return (
    <section className="trust-band" aria-label="DeviceApps in numbers">
      <div className="trust-scroll">
        <ul className="trust-track">
          {TRUST.map((t) => <TrustItem key={t.label} t={t} live />)}
          {TRUST.map((t) => <TrustItem key={`b-${t.label}`} t={t} />)}
          {TRUST.map((t) => <TrustItem key={`c-${t.label}`} t={t} />)}
        </ul>
      </div>
    </section>
  );
}

const AWARDS = [
  { k: 'clutch', u: 'https://clutch.co/profile/devicebee-technologies', p: 'Clutch', t: 'Top Development Company', y: '2020' },
  { k: 'superbcompanies', u: 'https://superbcompanies.com/organizations/devicebee-technologies-1649/', p: 'SuperbCompanies', t: 'Top Software Development Company', y: '2024' },
  { k: 'goodfirms', u: 'https://www.goodfirms.co/company/devicebee-technologies', p: 'GoodFirms', t: 'Top Mobile App Development Company' },
  { k: 'designrush', u: 'https://www.designrush.com/agency/profile/devicebee-technologies', p: 'DesignRush', t: 'Accredited Agency', y: '2023' },
  { k: 'manifest', u: 'https://themanifest.com/company/devicebee-technologies', p: 'The Manifest', t: 'Most Reviewed Mobile App Developers' },
  { k: 'appfutura', u: 'https://www.appfutura.com/developers/devicebee', p: 'AppFutura', t: 'Top App Development Company' },
  { k: 'techbehemoths', u: 'https://techbehemoths.com/company/devicebee-technologies', p: 'TechBehemoths', t: 'Top Mobile App Developers, 2023 Winner', dark: true },
  { k: 'sortlist', u: 'https://www.sortlist.com/agency/devicebee-technologies', p: 'Sortlist', t: 'Verified Agency' },
  { k: 'trustpilot', u: 'https://www.trustpilot.com/review/devicebee.com', p: 'Trustpilot', t: 'Rated Excellent by Clients' },
  { k: 'softwaresuggest', u: 'https://www.softwaresuggest.com/services/devicebee-technologies', p: 'SoftwareSuggest', t: 'Reviewed by Real Clients' },
];

function TypeLine({ parts }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('tw-ready');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('tw-go'); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  let n = 0;
  return (
    <span ref={ref} className="tw" aria-label={parts.map((x) => x.t).join('')}>
      {parts.map((x, i) => {
        const chars = [...x.t].map((c, j) => <span key={j} className="tw-c" aria-hidden="true" style={{ '--n': n++ }}>{c}</span>);
        return x.em ? <em key={i}>{chars}</em> : <span key={i}>{chars}</span>;
      })}
    </span>
  );
}

function Awards() {
  const tr = useRef(null);
  const hold = useRef(false), vis = useRef(false), last = useRef(0);
  const [pg, setPg] = useState(0);
  const go = (d, auto) => {
    const el = tr.current; if (!el) return;
    if (!auto) last.current = Date.now();
    const c = el.querySelector('.aw-card');
    const w = c ? c.offsetWidth + 20 : 300;
    const max = el.scrollWidth - el.clientWidth;
    if (d > 0 && el.scrollLeft >= max - 6) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (d < 0 && el.scrollLeft <= 6) el.scrollTo({ left: max, behavior: 'smooth' });
    else el.scrollBy({ left: d * w, behavior: 'smooth' });
  };
  useEffect(() => {
    const el = tr.current; if (!el) return;
    const sc = () => setPg(el.scrollWidth > el.clientWidth ? el.scrollLeft / (el.scrollWidth - el.clientWidth) : 0);
    el.addEventListener('scroll', sc, { passive: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => el.removeEventListener('scroll', sc);
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(el);
    const t = setInterval(() => { if (vis.current && !hold.current && !document.hidden && Date.now() - last.current > 4500) go(1, true); }, 3200);
    return () => { clearInterval(t); io.disconnect(); el.removeEventListener('scroll', sc); };
  }, []);
  return (
    <section className="section aw" id="awards" aria-label="Awards and recognition">
      <div className="wrap">
        <div className="head-row">
          <Head kicker="Awards &amp; recognition" title={<>Ranked, reviewed and</>} text="Independent platforms have recognised our mobile, AI and software work. Here is where DeviceApps stands." />
          <div className="aw-nav" data-reveal>
            <button type="button" aria-label="Previous awards" onClick={() => go(-1)}><Icon name="arrow" size={18} /></button>
            <button type="button" aria-label="Next awards" onClick={() => go(1)}><Icon name="arrow" size={18} /></button>
          </div>
        </div>
        <ul className="aw-track" ref={tr} onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; }} onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }} onTouchStart={() => { last.current = Date.now(); }}>
          {AWARDS.map((a, i) => (
            <li key={a.k} className={`aw-card${a.dark ? ' dark' : ''}`}>
              <span className="aw-no">{String(i + 1).padStart(2, '0')}</span>
              {a.y && <span className="aw-yr">{a.y}</span>}
              <a className="aw-badge" href={a.u} target="_blank" rel="noopener noreferrer" aria-label={`${a.p} profile`}><img src={`/awards/${a.k}.webp`} alt={`${a.p} badge: ${a.t}`} width="120" height="120" loading="lazy" decoding="async" /></a>
              <h3>{a.t}</h3>
              <p>{a.p}</p>
              <a className="aw-link" href={a.u} target="_blank" rel="noopener noreferrer">View profile <Icon name="arrow" size={13} /></a>
            </li>
          ))}
        </ul>
        <div className="aw-bar" aria-hidden="true"><i style={{ width: `${22 + pg * 78}%` }} /></div>
        <p className="aw-note">Recognition shown as awarded. Visit each platform for its latest profile and reviews.</p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services"><span className="sec-mark" aria-hidden="true" />
      <div className="wrap">
        <Head kicker="What we do" title={<>Mobile app and AI development in Dubai, <em>built for what’s next.</em></>} text="From your first app to your next chapter. We design, build and scale digital products for ambitious businesses in Dubai and beyond." />
        <div className="bento">
          {services.map((s, i) => (
            <a key={s.title} href={`/services/${serviceList[i].slug}/`} className={`bento-card bc-${i}`} data-spot data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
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
  { t: 'iOS app development', d: 'Swift and SwiftUI apps built to Apple’s guidelines, polished down to the last pixel and ready for the App Store.', k: ['iPhone', 'iPad', 'Apple Watch'], kind: 'dash' },
  { t: 'Android app development', d: 'Kotlin apps that run smoothly across thousands of Android devices and shine on Google Play.', k: ['Phones', 'Tablets', 'Wear OS'], kind: 'shop' },
  { t: 'Cross-platform app development', d: 'Flutter and React Native for one codebase, both stores and a faster, leaner launch.', k: ['Flutter', 'React Native', 'MVPs'], kind: 'ride' },
  { t: 'Web development & dashboards', d: 'Fast websites, admin panels and web apps that power your mobile product end to end.', k: ['React', 'Next.js', 'Node.js'], kind: 'web' },
];

function Platforms() {
  return (
    <section className="pin-wrap" data-pin aria-label="Platforms">
      <div className="pin-sticky">
        <div className="wrap pin-head">
          <p className="eyebrow">Built for every screen</p>
          <h2>One app development company in the UAE <em>for every screen.</em></h2>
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
        <Head kicker="Featured work" title={<>Mobile apps built in Dubai that <em>real people use every day.</em></>} text="A few of the products we have designed, built and launched with our clients." />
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
                <StoreBadges />
              </div>
            </article>
          ))}
        </div>
        <div className="center-cta" data-reveal>
          <a className="btn btn-outline" href="/projects/" data-magnet>Explore full portfolio <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  );
}

const PROC_ICONS = ['search', 'pen', 'code', 'rocket', 'chart'];
const PROC_HEAD = [['Our', 0], ['app', 0], ['development', 0], ['process,', 0], ['from', 1], ['idea', 1], ['to', 1], ['launch.', 1]];

function Process() {
  const n = PROC_HEAD.length;
  return (
    <section className="section soft proc" id="process">
      <div className="wrap process-grid" data-progress>
        <div className="process-intro">
          <div className="head">
            <p className="eyebrow" data-reveal>How we work</p>
            <h2 className="proc-h" aria-label="Our app development process, from idea to launch.">
              {PROC_HEAD.map(([w, hl], i) => <span key={w} className={`fw${hl ? ' hl' : ''}`} style={{ '--i': i, '--n': n }} aria-hidden="true">{w} </span>)}
            </h2>
            <p className="sub" data-reveal style={{ '--d': '160ms' }}>Combining creativity, technical expertise and a process-driven approach, so you always know what happens next.</p>
          </div>
          <a className="btn btn-primary" href="#contact" data-magnet data-reveal>Book a discovery call <Icon name="arrow" size={18} /></a>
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

function Why() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <Head center kicker="Why DeviceApps" title={<>A Dubai app development team you can <em>meet, trust and grow with.</em></>} />
        <WhyRail items={reasons} level="h3" />
        <div className="trust-row" data-reveal>
          <div><b>4.9</b><span className="stars">★★★★★</span><small>Google reviews</small></div>
          <div><b>4.7</b><span className="stars">★★★★★</span><small>Clutch</small></div>
          <div><b>UAE</b><span className="ok">Licensed &amp; registered</span><small>Local company</small></div>
          <div><b>13+</b><span className="ok">Years</span><small>Building in Dubai</small></div>
        </div>
      </div>
    </section>
  );
}

const IND = [
  { t: 'Healthcare', href: '/services/mobile-app-development/', ic: 'shield', tags: ['Appointment Booking', 'Telemedicine', 'Patient Records', 'AI Analytics'] },
  { t: 'Finance', href: '/services/enterprise-software/', ic: 'chart', tags: ['Digital Wallets', 'Payments & Banking', 'Fraud Alerts', 'Dashboards'] },
  { t: 'Restaurant', href: '/services/ecommerce-solutions/', ic: 'cart', tags: ['Online Ordering', 'Table Reservations', 'Loyalty Programs', 'Menu Management'] },
  { t: 'eCommerce', href: '/services/ecommerce-solutions/', ic: 'grid', tags: ['Online Storefronts', 'Marketplaces', 'Inventory Sync', 'Secure Checkout'] },
  { t: 'Logistics', href: '/services/cloud-devops/', ic: 'rocket', tags: ['Fleet Tracking', 'Delivery Apps', 'Route Optimization', 'Driver Apps'] },
  { t: 'Real Estate', href: '/services/web-development/', ic: 'globe', tags: ['Property Listings', 'Virtual Tours', 'CRM & Leads', 'Tenant Portals'] },
];

const SCENES = {
  shield: <><path d="M0 150h90l22-54 30 92 34-130 26 78 18-30h180" /><rect x="260" y="20" width="14" height="46" rx="3" /><rect x="244" y="36" width="46" height="14" rx="3" /><circle cx="60" cy="60" r="26" /><path d="M48 60h24M60 48v24" /></>,
  chart: <><path d="M0 170 70 130 130 150 210 80 270 100 360 30" /><path d="M330 30h30v30" /><rect x="40" y="150" width="22" height="50" rx="4" /><rect x="110" y="120" width="22" height="80" rx="4" /><rect x="180" y="100" width="22" height="100" rx="4" /><rect x="250" y="70" width="22" height="130" rx="4" /><circle cx="300" cy="150" r="22" /><path d="M300 140v20M293 147h14" /></>,
  cart: <><circle cx="90" cy="110" r="52" /><circle cx="90" cy="110" r="32" /><path d="M180 70v100M168 70v34a12 12 0 0 0 24 0V70M300 70c-22 18-22 60 0 70v30M300 70v100" /><path d="M60 40c0-14 14-14 14-28M90 40c0-14 14-14 14-28" /></>,
  grid: <><rect x="30" y="90" width="86" height="86" rx="14" /><rect x="132" y="50" width="86" height="126" rx="14" /><rect x="234" y="110" width="86" height="66" rx="14" /><path d="M50 118h46M50 138h30M152 78h46M152 98h30M254 132h46" /><path d="M330 40c0-16 24-16 24 0v22h-24z" /></>,
  rocket: <><path d="M0 170c60 0 70-60 130-60s70 50 130 20 60-80 110-80" strokeDasharray="6 8" /><circle cx="130" cy="110" r="9" /><circle cx="370" cy="50" r="9" /><rect x="170" y="40" width="96" height="48" rx="8" /><path d="M266 56h30l20 22v10h-50z" /><circle cx="196" cy="98" r="10" /><circle cx="284" cy="98" r="10" /></>,
  globe: <><rect x="40" y="70" width="60" height="110" rx="4" /><rect x="116" y="30" width="70" height="150" rx="4" /><rect x="204" y="90" width="56" height="90" rx="4" /><path d="M0 180h400M60 92h20M60 116h20M60 140h20M136 56h30M136 82h30M136 108h30M136 134h30M222 112h20M222 136h20" /><path d="M300 180v-60l40-30 40 30v60" /><rect x="330" y="140" width="20" height="40" /></>,
};
function IndScene({ k }) {
  return <svg className="ind-scene" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SCENES[k]}</svg>;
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
  const hold = useRef(false), vis = useRef(false), last = useRef(0);
  const go = (d, auto) => {
    const el = tr.current; if (!el) return;
    if (!auto) last.current = Date.now();
    const c = el.querySelector('li'), step = c ? c.offsetWidth + 20 : 360;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (auto && end) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: d * step, behavior: 'smooth' });
  };
  useEffect(() => {
    const el = tr.current; if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(el);
    const t = setInterval(() => { if (vis.current && !hold.current && !document.hidden && Date.now() - last.current > 4000) go(1, true); }, 3500);
    let rel; const touch = () => { hold.current = true; last.current = Date.now(); clearTimeout(rel); rel = setTimeout(() => { hold.current = false; }, 6000); };
    el.addEventListener('touchstart', touch, { passive: true }); el.addEventListener('wheel', touch, { passive: true });
    return () => { clearInterval(t); io.disconnect(); clearTimeout(rel); el.removeEventListener('touchstart', touch); el.removeEventListener('wheel', touch); };
  }, []);
  return (
    <section className="section ind" id="industries" aria-label="Industries we build for">
      <div className="wrap">
        <Head kicker="Industries" title={<>Mobile apps and AI built for <em>every industry in the UAE.</em></>} text="From hospitals and banks to restaurants, shops and fleets, we build app and software solutions around how your industry really works." />
      </div>
      <div className="ind-wrap" onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }} onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>
        <ul className="ind-track" ref={tr} onScroll={upd} tabIndex={0} aria-label="Industry cards, scroll sideways">
          {IND.map((x, i) => (
            <li key={x.t} className={`ind-card ic-${i % 3}`}>
              <span className="ind-art" aria-hidden="true"><DuoIcon name={x.ic} size={200} /></span>
              <IndScene k={x.ic} />
              <div className="ind-top"><h3><a href={x.href} title={`${x.t} app development`}>{x.t}</a></h3><a href="#contact" className="ind-go" aria-label={`Start a ${x.t} project`}><Icon name="arrow" size={18} /></a></div>
              <ul className="ind-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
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

function Insights() {
  return (
    <section className="section soft" id="insights">
      <div className="wrap">
        <div className="head-row">
          <Head kicker="Latest insights" title={<>Guides for building <em>apps in the UAE.</em></>} />
          <a className="link-more" href="/blog/" data-reveal>All articles <Icon name="arrow" size={16} /></a>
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

const SOL = [
  { id: 'mobile', tab: 'Mobile Apps', sub: 'iOS, Android & cross-platform', icon: 'phone', href: '/services/mobile-app-development/',
    title: 'iOS & Android apps in Dubai',
    text: 'Native iOS and Android apps and fast cross-platform builds for startups, enterprises and government entities across Dubai, Abu Dhabi and the UAE.',
    feats: [['rocket', 'Launch on App Store & Google Play'], ['shield', 'Secure, scalable architecture'], ['clock', 'Support and updates after launch']],
    tools: [['Swift', 'Swift & SwiftUI'], ['Kotlin', 'Kotlin & Compose'], ['Flutter', 'Flutter'], ['React Native', 'React Native'], ['Firebase', 'Firebase']] },
  { id: 'ai', tab: 'AI & Automation', sub: 'Assistants, agents & workflows', icon: 'spark', href: '/services/ai-automation/',
    title: 'AI & automation in Dubai',
    text: 'AI assistants, chatbots and automated workflows built around your data, so your team saves time and your customers get faster answers.',
    feats: [['spark', 'Custom AI features inside your app'], ['chat', 'Chatbots and AI agents'], ['layers', 'Workflows connected to your tools']],
    tools: [['LLMs', 'LLMs'], ['RAG', 'RAG & Search'], ['Python', 'Python'], ['n8n', 'n8n Automation'], ['Chatbots', 'AI Chatbots', 'chat']] },
  { id: 'web', tab: 'Web & Enterprise', sub: 'Portals, CRMs & platforms', icon: 'globe', href: '/services/web-development/',
    title: 'Web & enterprise in the UAE',
    text: 'Fast websites, customer portals and enterprise software with UAE Pass, payments and integrations, built for security and scale.',
    feats: [['globe', 'SEO-friendly, fast websites'], ['grid', 'CRMs, portals and dashboards'], ['shield', 'Role-based access and audit trails']],
    tools: [['Next.js', 'Next.js'], ['React', 'React'], ['Node.js', 'Node.js'], ['PostgreSQL', 'PostgreSQL'], ['.NET', '.NET']] },
  { id: 'startup', tab: 'Startups & MVP', sub: 'Idea to first customers', icon: 'rocket', href: '/services/ui-ux-design/',
    title: 'Startup MVPs & product design',
    text: 'From wireframes to a working MVP in weeks. We design, build and launch the first version so you can test your idea with real users.',
    feats: [['pen', 'UI/UX design and prototypes'], ['rocket', 'MVP launched in weeks'], ['cloud', 'Cloud setup that grows with you']],
    tools: [['Figma', 'Figma'], ['Supabase', 'Supabase'], ['Stripe', 'Stripe'], ['Docker', 'Docker'], ['Vercel', 'Vercel']] },
];

function SolMark({ n, fb }) {
  const d = techPaths[n];
  return d
    ? <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><path d={d} fill="url(#sol-grad)" /></svg>
    : <DuoIcon name={fb || 'spark'} size={34} />;
}

function Solutions() {
  const [a, setA] = useState(0);
  const cur = SOL[a];
  const tabsRef = useRef(null);
  useEffect(() => {
    const box = tabsRef.current;
    const el = box && box.children[a];
    if (!el || box.scrollWidth <= box.clientWidth + 2) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) * 0.38, behavior: 'smooth' });
  }, [a]);
  return (
    <section className="section sol" id="solutions" aria-label="Solutions and tools">
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}><defs><linearGradient id="sol-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b9be6" /><stop offset=".55" stopColor="#1e7bff" /><stop offset="1" stopColor="#272780" /></linearGradient></defs></svg>
      <div className="wrap">
        <Head center kicker="Solutions" title={<>Full-spectrum app &amp; AI solutions, <em>built for the UAE.</em></>} text="Pick what you need. Every solution comes with the tools and team to take it from idea to launch." />
        <div className="sol-grid">
          <div className="sol-tabs" role="tablist" aria-label="Solutions" ref={tabsRef}>
            {SOL.map((x, i) => (
              <button key={x.id} role="tab" id={`sol-t-${x.id}`} aria-selected={a === i} aria-controls="sol-panel" className={`sol-tab${a === i ? ' on' : ''}`} onClick={() => setA(i)}>
                <span className="sol-ti"><DuoIcon name={x.icon} size={30} /></span>
                <span><b>{x.tab}</b><small>{x.sub}</small></span>
              </button>
            ))}
          </div>
          <div className="sol-panel" id="sol-panel" role="tabpanel" aria-labelledby={`sol-t-${cur.id}`} key={cur.id}>
            <div className="sol-top">
              <div>
                <h3>{cur.title}</h3>
                <p>{cur.text}</p>
              </div>
              <a className="sol-go" href={cur.href} aria-label={`Learn more: ${cur.title}`}><Icon name="arrow" size={22} /></a>
            </div>
            <ul className="sol-feats">
              {cur.feats.map(([ic, t]) => <li key={t}><span><DuoIcon name={ic} size={26} /></span>{t}</li>)}
            </ul>
            <ul className="sol-tools">
              {cur.tools.map(([n, label, fb]) => <li key={label}><SolMark n={n} fb={fb} /><span>{label}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const WB = [
  { n: '01', t: 'Local Dubai team', d: 'A licensed UAE company in Dubai Outsource City. Meet us in person, in your time zone.', ic: 'pin', tags: ['Licensed in UAE', 'Dubai office', 'Same time zone'], tone: 'navy', wide: 1, href: '/about/' },
  { n: '02', t: 'Skilled & certified', d: 'Senior designers, engineers and QA who have shipped apps for enterprise and government.', ic: 'shield', tags: ['Senior engineers', 'QA tested'], tone: 'white', href: '/about/' },
  { n: '03', t: 'On-time delivery', d: 'Clear milestones and fixed timelines. We value your launch date as much as you do.', ic: 'clock', tags: ['Fixed timelines', 'Biweekly demos'], tone: 'sky', href: '/services/mobile-app-development/' },
  { n: '04', t: 'Support that stays', d: 'Maintenance, monitoring and updates after launch, so your app keeps getting better.', ic: 'heart', tags: ['Monitoring', 'Updates', 'Priority support'], tone: 'ice', wide: 1, href: '#contact' },
];
const WB_STATS = [['4.9', 'Google'], ['4.7', 'Clutch'], ['13+', 'Years'], ['700+', 'Projects']];

function WhyBento() {
  return (
    <section className="section wy" id="choose" aria-label="Why DeviceApps">
      <div className="wrap">
        <div className="wy-top">
          <div className="head">
            <p className="eyebrow" data-reveal>Why DeviceApps</p>
            <h2 data-reveal style={{ '--d': '80ms' }}>Why Dubai teams choose <em>DeviceApps for app development.</em></h2>
          </div>
          <ul className="wy-stats" data-reveal>
            {WB_STATS.map(([b, l]) => <li key={l}><b>{b}</b><span>{l}</span></li>)}
          </ul>
        </div>
        <div className="wy-grid" data-progress>
          {WB.map((x, i) => (
            <a key={x.t} href={x.href} data-spot className={`wy-card t-${x.tone}${x.wide ? ' wide' : ''}`} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <span className="wy-n" aria-hidden="true">{x.n}</span>
              <span className="wy-ic"><DuoIcon name={x.ic} size={42} /></span>
              <span className="wy-go" aria-hidden="true"><Icon name="arrow" size={16} /></span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <ul className="wy-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const RAIL = [['#top', 'Home'], ['#clients', 'Trusted by'], ['#awards', 'Awards'], ['#services', 'What we do'], ['.pin-wrap', 'Platforms'], ['#work', 'Our work'], ['#solutions', 'Solutions'], ['#process', 'How we work'], ['#industries', 'Industries'], ['#insights', 'Insights'], ['#choose', 'Why DeviceApps'], ['#faq', 'FAQ'], ['.cta-band', 'Let’s talk']];

const RAIL_COLORS = [[39, 39, 128], [43, 155, 230], [255, 255, 255], [30, 123, 255]];
const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

function SectionRail() {
  const [label, setLabel] = useState('Home');
  const [show, setShow] = useState(false);
  const rail = useRef(null);
  useEffect(() => {
    const els = RAIL.map(([q, n]) => [document.querySelector(q), n]).filter(([e]) => e);
    let raf = 0;
    const upd = () => {
      raf = 0;
      const mid = window.innerHeight * 0.45;
      let cur = null;
      for (const [e, n] of els) { const r = e.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { cur = n; break; } }
      if (cur) setLabel(cur);
      setShow(window.scrollY > 240);
      const el = rail.current;
      if (el) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const f = (window.scrollY / max) * RAIL_COLORS.length * 2.2;
        const i = Math.floor(f) % RAIL_COLORS.length;
        const c = mixc(RAIL_COLORS[i], RAIL_COLORS[(i + 1) % RAIL_COLORS.length], f - Math.floor(f));
        const lum = (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
        el.style.setProperty('--rc', c.join(','));
        el.style.setProperty('--rt', lum > 0.62 ? '#272780' : '#fff');
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={rail} className={`sec-rail${show ? ' on' : ''}`} aria-hidden="true">
      <span key={label} className="sr-label">{label}</span>
    </div>
  );
}

export default function App() {
  return (
    <Shell active="Home">
      <div className="home">
      <SectionRail />
      <Hero />
      <Clients />
      <Stats />
      <Awards />
      <Services />
      <Work />
      <Platforms />
      <Solutions />
      <Process />
      <Industries />
      <WhyBento />
      <Faq />
      <Insights />
      <Connect />
      </div>
    </Shell>
  );
}
