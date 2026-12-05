'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { Shell, Phone, Head, Faq, Contact } from './shared.jsx';
import { serviceList, clientLogos } from './content.js';
import {
  PHONE, PHONE_LINK, WHATSAPP, SITE, nav, stats, clients, services, work, process,
  industries, reasons, faqs, blogs, footerCols, socials,
} from './data.js';

const ROTATE = ['iOS apps', 'Android apps', 'web platforms', 'AI products'];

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
  const half = Math.ceil(clientLogos.length / 2);
  const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];
  return (
    <section className="clients" id="clients" aria-label="Trusted by">
      <p className="eyebrow center">Trusted by leading brands &amp; government entities in the UAE</p>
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
    <section className="trust-band" aria-label="DeviceBee in numbers">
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

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <Head kicker="What we do" title={<>Digital products, <em>built for what’s next.</em></>} text="From your first app to your next chapter. We design, build and scale digital products for ambitious businesses in Dubai and beyond." />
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
                <img className="work-img" src={w.image} alt="" width="480" height="500" loading="lazy" decoding="async" />
              </div>
              <div className="work-body">
                <p className="w-tag">{w.tag}</p>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                {w.stats
                  ? <dl>{w.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
                  : <ul className="tags">{w.platforms.map((t) => <li key={t}>{t}</li>)}</ul>}
                <p className="stores"><span>App Store</span><span>Google Play</span></p>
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

export default function App() {
  return (
    <Shell active="Home">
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
    </Shell>
  );
}
