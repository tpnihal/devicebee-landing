'use client';

import Icon from './Icon.jsx';
import { Shell, Head, Faq, Contact, Connect } from './shared.jsx';
import { stats, reasons, industries, process, PHONE, PHONE_LINK, WHATSAPP } from './data.js';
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
      <Hero crumb="About" kw="Mobile app development company in Dubai" title={<>A Dubai team that builds apps <em>people love to use.</em></>}
        lead="DeviceBee is a licensed UAE app development company with 13+ years of experience. We design and build mobile, web and AI products for startups, enterprises and government in Dubai, Abu Dhabi and across the UAE." />
      <section className="section">
        <div className="wrap">
          <ul className="about-stats">
            {stats.map((s, i) => <li key={s.label}><span className="as-i"><Icon name={['rocket', 'users', 'clock', 'star'][i]} size={20} /></span><b>{s.value}{s.suffix}</b><span>{s.label}</span></li>)}
          </ul>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <Head center kicker="Why DeviceBee" title={<>Why teams in the UAE <em>choose us.</em></>} />
          <div className="why-grid">
            {reasons.map((r, i) => (
              <div key={r.title} className="why-card" data-spot data-reveal style={{ '--d': `${i * 80}ms` }}>
                <span className="b-icon"><Icon name={r.icon} size={24} /></span>
                <h2>{r.title}</h2>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Head center kicker="How we work" title={<>A clear path <em>from idea to launch.</em></>} />
          <ol className="steps-row" data-progress data-steps>
            {process.map((p, i) => (
              <li key={p.n} data-reveal style={{ '--d': `${i * 70}ms` }}><span className="sr-n">{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <Head center kicker="Industries" title={<>Industries we <em>serve.</em></>} />
          <ul className="stack-chips" data-reveal>{industries.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>
      <Connect />
    </Shell>
  );
}

export function ContactPage() {
  return (
    <Shell active="Contact">
      <Hero crumb="Contact" kw="App development company in the UAE" center title={<>Let’s build your <em>next app.</em></>}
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
      <Hero crumb="Blog" kw="Mobile app development company in Dubai" center title={<>Guides for building <em>apps in the UAE.</em></>}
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
  return (
    <Shell active="Blog">
      <section className="s-hero" data-glow>
        <div className="wrap s-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog/">Blog</a><span>/</span><b>{p.tag}</b></nav>
          <h1>{p.title}</h1>
          <p className="lead">{p.desc}</p>
          <p className="meta">{p.date} · {p.read} · By DeviceBee team</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap post-body">
          {p.body.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
          <a className="btn btn-primary" href="#contact">Talk to our team <Icon name="arrow" size={18} /></a>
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
