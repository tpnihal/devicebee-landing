'use client';

import Icon from './Icon.jsx';
import { Shell, Head, Faq, Contact, Connect, WhyRail, Counter } from './shared.jsx';
import { stats, reasons, industries, process, PHONE, PHONE_LINK, WHATSAPP } from './data.js';
import AboutValues from './AboutValues.jsx';
import { posts } from './blogData.js';

function Hero({ crumb, kw, title, lead, center }) {
  return (
    <section className={`s-hero${center ? ' center' : ''}`} data-glow>
      <div className="wrap s-hero-in">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>{crumb}</b></nav>
        <h1><span className="eyebrow s-kw">{kw}</span>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <Shell active="About">
      <Hero crumb="About" kw="About DeviceApps" title={<>A Dubai team that builds apps <em>people love to use.</em></>}
        lead="DeviceApps is a licensed UAE app development company with 13+ years of experience. We design and build mobile, web and AI products for startups, enterprises and government in Dubai, Abu Dhabi and across the UAE." />
      <section className="section">
        <div className="wrap">
          <div className="ab-stats" data-reveal>
            <h2 className="ab-h">Building apps <span>for 150+ UAE</span> businesses, <span>since 2013</span></h2>
            <div className="ab-big"><b><Counter value={700} suffix="+" /></b><p><i><Icon name="rocket" size={18} /></i>Apps and digital products delivered</p></div>
            <ul className="ab-row">
              {[['users', 150, '+', 0, 'Happy clients across the UAE'], ['clock', 13, '+', 0, 'Years in the UAE'], ['star', 4.9, '/5', 1, 'Rated on Google'], ['badge', 4.7, '/5', 1, 'Rated on Clutch']].map(([ic, v, sf, d, l]) => (
                <li key={l}><b><Counter value={v} suffix={sf} decimals={d} /></b><p><i><Icon name={ic} size={18} /></i>{l}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <Head center kicker="Our story" title={<>Built in Dubai, <em>for the UAE.</em></>} />
          <div className="about-story">
            <p>DeviceApps started as a small mobile team in Dubai Outsource City and has grown into a full product studio. We still work the same way: a senior team close to the client, short feedback loops and honest timelines.</p>
            <p>Today we are a licensed UAE company with a certified team of designers, engineers and AI specialists. Clients choose us for Arabic and English apps, local payment and identity integrations, and support that continues after launch.</p>
          </div>
        </div>
      </section>
      <AboutValues />
      <Connect />
    </Shell>
  );
}

export function ContactPage() {
  return (
    <Shell active="Contact">
      <Hero crumb="Contact" kw="Contact DeviceApps in Dubai" center title={<>Let’s build your <em>next app.</em></>}
        lead="Tell us about your idea and get a free estimate from our Dubai team. We usually reply within one working day." />
      <section className="section">
        <div className="wrap">
          <ul className="contact-cards">
            <li data-reveal><span className="b-icon"><Icon name="call" size={22} /></span><h2>Call us</h2><a href={PHONE_LINK}>{PHONE}</a></li>
            <li data-reveal style={{ '--d': '80ms' }}><span className="b-icon"><Icon name="chat" size={22} /></span><h2>WhatsApp</h2><a href={WHATSAPP} rel="noopener">Chat with our team</a></li>
            <li data-reveal style={{ '--d': '160ms' }}><span className="b-icon"><Icon name="pin" size={22} /></span><h2>Visit us</h2><p>Office 817, Building 5, Dubai Outsource City, Dubai, UAE</p></li>
          </ul>
        </div>
      </section>
      <Contact />
    </Shell>
  );
}

export function BlogIndex() {
  return (
    <Shell active="Blog">
      <Hero crumb="Blog" kw="App development blog" center title={<>Guides for building <em>apps in the UAE.</em></>}
        lead="Practical articles on mobile app development, AI and product launches in Dubai, Abu Dhabi and the UAE." />
      <section className="section">
        <div className="wrap">
          <div className="blog-row">
            {posts.map((b, i) => (
              <a key={b.slug} href={`/blog/${b.slug}/`} className="blog-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
                <div className={`cover cv-${i}`} aria-hidden="true"><span>{b.tag}</span><i /></div>
                <div className="blog-body">
                  <p className="meta">{b.date} · {b.read}</p>
                  <h2>{b.title}</h2>
                  <span className="read">Read article <Icon name="arrow" size={16} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Connect />
    </Shell>
  );
}

export function BlogPost({ slug }) {
  const p = posts.find((x) => x.slug === slug);
  const more = posts.filter((x) => x.slug !== slug);
  const ci = Math.max(0, posts.findIndex((x) => x.slug === slug)) % 3;
  const mid = Math.ceil(p.body.length / 2);
  return (
    <Shell active="Blog">
      <section className="s-hero" data-glow>
        <div className="wrap s-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog/">Blog</a><span>/</span><b>{p.tag}</b></nav>
          <h1>{p.title}</h1>
          <p className="lead">{p.desc}</p>
          <p className="meta">{p.date} · {p.read} · By DeviceApps team</p>
        </div>
      </section>
      <div className="wrap post-banner-wrap">
        {p.banner
          ? <img className="post-banner" src={p.banner} alt={p.title} width="1920" height="800" />
          : <div className={`post-ph pb cv-${ci}`} role="img" aria-label={`${p.title} (banner placeholder)`}><i /><i className="b" /><span className="pp-tag">{p.tag}</span><strong>{p.title}</strong><small>Blog banner · 1920 × 800 px</small></div>}
      </div>
      <section className="section">
        <div className="wrap post-body">
          {p.body.map(([h, t], k) => (
            <div key={h}>
              {k === mid && (p.inline
                ? <img className="post-inline" src={p.inline} alt={p.body[k][0]} width="1280" height="720" loading="lazy" />
                : <div className={`post-ph pi cv-${(ci + 1) % 3}`} role="img" aria-label={`${h} (image placeholder)`}><i /><i className="b" /><strong>{h}</strong><small>In-article image · 16:9 (1280 × 720 px)</small></div>)}
              <h2>{h}</h2><p>{t}</p>
            </div>
          ))}
          <a className="btn btn-primary" href="#contact">Talk to our team <Icon name="arrow" size={18} /></a>
          {p.slug === posts[0].slug && <p className="lg-dev" style={{ textAlign: 'left' }}><a href="https://a1rank.com" target="_blank" rel="noopener">Developer</a></p>}
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <Head center kicker="Keep reading" title={<>More <em>guides.</em></>} />
          <div className="blog-row">
            {more.map((b, i) => (
              <a key={b.slug} href={`/blog/${b.slug}/`} className="blog-card">
                <div className={`cover cv-${i}`} aria-hidden="true"><span>{b.tag}</span><i /></div>
                <div className="blog-body"><p className="meta">{b.date} · {b.read}</p><h3>{b.title}</h3><span className="read">Read article <Icon name="arrow" size={16} /></span></div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Connect />
    </Shell>
  );
}
