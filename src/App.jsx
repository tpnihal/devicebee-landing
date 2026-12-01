import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import {
  PHONE, PHONE_LINK, WHATSAPP, nav, stats, clients, services, work, process,
  industries, reasons, faqs, blogs, footerCols, socials,
} from './data.js';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="DeviceBee home">
          <img src="/devicebee-logo.png" alt="DeviceBee" width="160" height="42" />
        </a>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>
        <div className="header-cta">
          <a className="header-phone" href={PHONE_LINK}><Icon name="call" size={18} />{PHONE}</a>
          <a className="btn btn-primary btn-sm" href="#contact">Start your project</a>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

function PhoneMock({ variant }) {
  if (variant === 'a') {
    return (
      <div className="phone phone-a" aria-hidden="true">
        <div className="phone-notch" />
        <div className="screen">
          <div className="scr-top"><span className="scr-avatar" /><span className="scr-line w60" /></div>
          <div className="scr-hero">
            <span className="scr-small">Total orders</span>
            <strong>12,480</strong>
            <svg viewBox="0 0 120 40" className="scr-chart"><path d="M0 34 L15 28 L30 30 L45 20 L60 22 L75 12 L90 15 L105 6 L120 8" /></svg>
          </div>
          <div className="scr-row"><span className="scr-chip c1" /><span className="scr-chip c2" /><span className="scr-chip c3" /></div>
          <div className="scr-card"><span className="scr-dot" /><span className="scr-line w70" /><span className="scr-line w40" /></div>
          <div className="scr-card"><span className="scr-dot d2" /><span className="scr-line w60" /><span className="scr-line w30" /></div>
          <div className="scr-tab"><i /><i /><i className="on" /><i /></div>
        </div>
      </div>
    );
  }
  return (
    <div className="phone phone-b" aria-hidden="true">
      <div className="phone-notch" />
      <div className="screen screen-b">
        <div className="scr-map">
          <span className="pin p1" /><span className="pin p2" /><span className="route" />
        </div>
        <div className="scr-sheet">
          <span className="scr-line w50" />
          <div className="scr-driver"><span className="scr-avatar" /><div><span className="scr-line w70" /><span className="scr-line w40" /></div></div>
          <span className="scr-btn">Book now</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="grid-lines" /></div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" />Mobile App Development Company in Dubai, UAE</p>
          <h1>
            We build <span className="grad-text">iOS, Android</span> &amp; web apps that grow your business.
          </h1>
          <p className="lead">
            DeviceBee designs, builds and scales mobile apps, websites and AI-powered products for startups,
            enterprises and government across the UAE. 13+ years. 700+ launches. One local team.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">Get a free consultation <Icon name="arrow" size={18} /></a>
            <a className="btn btn-ghost" href="#work">See our work</a>
          </div>
          <ul className="platforms" aria-label="Platforms we build for">
            {['iOS', 'Android', 'Flutter', 'React Native', 'Web', 'AI'].map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div className="hero-visual">
          <PhoneMock variant="b" />
          <PhoneMock variant="a" />
          <div className="float-card fc-1">
            <span className="fc-icon"><Icon name="star" size={16} fill /></span>
            <div><strong>4.9 / 5</strong><small>Google rating</small></div>
          </div>
          <div className="float-card fc-2">
            <span className="fc-icon fc-green"><Icon name="arrow" size={16} /></span>
            <div><strong>1M+ downloads</strong><small>Legal Platform app</small></div>
          </div>
          <div className="float-card fc-3">
            <span className="fc-icon fc-navy"><Icon name="pin" size={16} /></span>
            <div><strong>Dubai, UAE</strong><small>Licensed local team</small></div>
          </div>
        </div>
      </div>
      <div className="container">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Clients() {
  const row = [...clients, ...clients];
  return (
    <section className="clients" aria-label="Trusted by">
      <p className="clients-title">Trusted by leading brands and government entities in the UAE</p>
      <div className="marquee">
        <ul className="marquee-track">
          {row.map((c, i) => <li key={i} aria-hidden={i >= clients.length}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, text, center }) {
  return (
    <div className={`section-head${center ? ' center' : ''}`} data-reveal>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          kicker="What we do"
          title={<>Everything you need to launch <span className="grad-text">digital products</span></>}
          text="From your first app to your next big platform. Strategy, design, engineering and support under one roof."
        />
        <div className="services-grid">
          {services.map((s, i) => (
            <a key={s.title} href={s.href} className="service-card" data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
              <span className="service-icon"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <span className="card-arrow"><Icon name="arrow" size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platforms() {
  const items = [
    { t: 'iOS apps', d: 'Swift and SwiftUI apps built to Apple guidelines, ready for the App Store.', k: 'iPhone · iPad · Apple Watch' },
    { t: 'Android apps', d: 'Kotlin apps that run smoothly across thousands of Android devices.', k: 'Phones · Tablets · Wear OS' },
    { t: 'Cross-platform', d: 'Flutter and React Native for one codebase and a faster time to market.', k: 'Flutter · React Native' },
    { t: 'Web & dashboards', d: 'Websites, admin panels and web apps that power your mobile product.', k: 'React · Next.js · Node.js' },
  ];
  return (
    <section className="section platforms-band">
      <div className="container platforms-inner">
        <div className="platforms-copy" data-reveal>
          <p className="kicker light">Built for every screen</p>
          <h2>One partner for your app, your website and everything in between.</h2>
          <p>
            Your customers move between phone, tablet and desktop. We design one connected experience and build it
            with the right technology for each platform, so it feels fast and native everywhere.
          </p>
          <a className="btn btn-light" href="#contact">Talk with an expert <Icon name="arrow" size={18} /></a>
        </div>
        <div className="platform-cards">
          {items.map((it, i) => (
            <div key={it.t} className="platform-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
              <span>{it.k}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          kicker="Featured work"
          title="Apps that real people use every day"
          text="A few of the products we have designed and built with our clients."
        />
        <div className="work-grid">
          {work.map((w, i) => (
            <article key={w.name} className={`work-card hue-${w.hue}`} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <div className="work-visual" aria-hidden="true">
                <div className="mini-phone"><span /><span /><span /><span /></div>
              </div>
              <div className="work-body">
                <p className="work-tag">{w.tag}</p>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                <dl className="work-stats">
                  {w.stats.map(([v, l]) => <div key={l}><dd>{v}</dd><dt>{l}</dt></div>)}
                </dl>
                <p className="stores">Available on App Store &amp; Google Play</p>
              </div>
            </article>
          ))}
        </div>
        <div className="center-cta" data-reveal>
          <a className="btn btn-outline" href="https://www.devicebee.com/profile/">Explore full portfolio <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section section-soft" id="process">
      <div className="container">
        <SectionHead kicker="How we work" title="A clear process from idea to launch" center />
        <ol className="process">
          {process.map((p, i) => (
            <li key={p.n} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="step-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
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
      <div className="container why-inner">
        <div>
          <SectionHead
            kicker="Why DeviceBee"
            title="A Dubai team you can meet, trust and grow with"
            text="We combine creativity, technical expertise and a process-driven approach to deliver products that work for your business."
          />
          <div className="ratings" data-reveal>
            <div className="rating"><strong>4.9</strong><span className="stars">★★★★★</span><small>Google reviews</small></div>
            <div className="rating"><strong>4.7</strong><span className="stars">★★★★★</span><small>Clutch</small></div>
            <div className="rating"><strong>UAE</strong><span className="badge-ok">Licensed</span><small>Registered with DED</small></div>
          </div>
          <div className="industries" data-reveal>
            <p className="ind-title">Industries we serve</p>
            <ul>{industries.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
        <div className="reasons">
          {reasons.map((r, i) => (
            <div key={r.title} className="reason" data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="service-icon"><Icon name={r.icon} /></span>
              <div><h3>{r.title}</h3><p>{r.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section className="section section-soft" id="insights">
      <div className="container">
        <SectionHead kicker="Latest insights" title="Guides for building apps in the UAE" />
        <div className="blog-grid">
          {blogs.map((b, i) => (
            <a key={b.title} href={b.href} className="blog-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
              <div className={`blog-cover bc-${i}`} aria-hidden="true"><span>{b.tag}</span></div>
              <div className="blog-body">
                <p className="blog-meta">{b.date} · {b.read}</p>
                <h3>{b.title}</h3>
                <span className="read-more">Read article <Icon name="arrow" size={16} /></span>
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
      <div className="container faq-inner">
        <SectionHead kicker="FAQ" title="Questions clients ask us" text="Still curious? Call us or send a message and we will answer within one business day." />
        <div className="faq-list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <div className="contact-copy" data-reveal>
          <p className="kicker light">Let&apos;s build together</p>
          <h2>Have an app idea? Let&apos;s turn it into a product.</h2>
          <p>Tell us about your project. We will reply within one business day with next steps and a free estimate.</p>
          <ul className="contact-list">
            <li><Icon name="call" size={20} /><a href={PHONE_LINK}>{PHONE}</a></li>
            <li><Icon name="heart" size={20} /><a href={WHATSAPP}>Chat on WhatsApp</a></li>
            <li><Icon name="pin" size={20} /><span>Office 817, Building 5, Dubai Outsource City, Dubai, UAE</span></li>
          </ul>
        </div>
        <form
          className="contact-form"
          data-reveal
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        >
          {sent ? (
            <div className="form-done" role="status">
              <h3>Thank you!</h3>
              <p>This is a design preview, so the form is not connected yet. On the live site it will send your enquiry to the DeviceBee team.</p>
            </div>
          ) : (
            <>
              <div className="field-row">
                <label>Full name<input name="name" required autoComplete="name" /></label>
                <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
              </div>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>What do you need?
                <select name="service" defaultValue="Mobile app (iOS & Android)">
                  <option>Mobile app (iOS &amp; Android)</option>
                  <option>Website or web app</option>
                  <option>AI solution</option>
                  <option>E-commerce</option>
                  <option>UI/UX design</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>Project details<textarea name="message" rows="4" placeholder="A few lines about your idea, timeline and budget" /></label>
              <button className="btn btn-primary btn-block" type="submit">Send my enquiry <Icon name="arrow" size={18} /></button>
              <p className="form-note">We never share your details.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/devicebee-logo-white.png" alt="DeviceBee" width="170" height="45" loading="lazy" />
          <p>Building digital experiences that connect brands with people. Proudly based in Dubai, UAE.</p>
          <ul className="socials">
            {socials.map(([n, h]) => <li key={n}><a href={h} rel="noopener" target="_blank">{n}</a></li>)}
          </ul>
        </div>
        {footerCols.map((c) => (
          <div key={c.title} className="footer-col">
            <h3>{c.title}</h3>
            <ul>{c.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <p>© 2026 DeviceBee Technologies, a brand of Soft Device Apps Web Design, registered with the Dubai Department of Economy. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Clients />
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
      <a className="wa-fab" href={WHATSAPP} aria-label="Chat with DeviceBee on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>
      </a>
    </>
  );
}
