'use client';

import Icon from './Icon.jsx';
import { Shell, Head, Faq, Connect, ProjectArt } from './shared.jsx';
import { process } from './data.js';
import { serviceList, allServices, projectList } from './content.js';
import { techPaths, techFallback } from './techIcons.js';
import ServiceVisual from './ServiceVisual.jsx';
import CountryBanner from './CountryBanner.jsx';
import { locationList } from './locations.jsx';

const BANNERS = { 'mobile-app-development-abu-dhabi': 'abudhabi', 'ai-development-company-dubai': 'dubai', 'app-development-company-uae': 'uae' };

function TechMark({ name }) {
  const d = techPaths[name];
  return d
    ? <svg className="tech-mark" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d={d} fill="url(#tech-grad)" /></svg>
    : <span className="tech-mark tm-fb" aria-hidden="true"><Icon name={techFallback[name] || 'grid'} size={20} /></span>;
}

const TINTS = ['t-sky', 't-ice', 't-mint', 't-rose', 't-lilac', 't-sand', 't-sky', 't-ice'];

export function ServiceDetail({ slug }) {
  const s = [...allServices, ...locationList].find((x) => x.slug === slug);
  const banner = s.banner || BANNERS[slug];
  const si = Math.max(0, serviceList.findIndex((x) => x.slug === slug));
  const others = s.country ? locationList.filter((x) => x.slug !== slug).slice(0, 3) : serviceList.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <Shell active="Services">
      <section className="s-hero has-sv" data-glow>
        <div className="wrap s-hero-in">
          <div className="sv-copy">
          <nav className="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><span>/</span>{s.country ? <a href="/services/mobile-app-development/">Mobile App Development</a> : <a href="/services/">Services</a>}<span>/</span><b>{s.crumb || s.title}</b></nav>
          <h1 data-reveal style={{ '--d': '80ms' }}><span className="eyebrow s-kw">{s.kw}</span>{s.heading}</h1>
          <p className="lead" data-reveal style={{ '--d': '160ms' }}>{s.lead}</p>
          <div className="hero-actions" data-reveal style={{ '--d': '240ms' }}>
            <a className="btn btn-primary" href="#contact" data-magnet>Get a free estimate <Icon name="arrow" size={18} /></a>
            <a className="btn btn-glass" href="/projects/">See our projects</a>
          </div>
          <ul className="s-tags" data-reveal style={{ '--d': '320ms' }}>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          {banner ? <CountryBanner id={banner} /> : <ServiceVisual slug={slug} stack={s.stack} />}
        </div>
      </section>

      <section className="section s-high">
        <div className="wrap">
          <div className="hl-grid">
            {s.highlights.map((h, i) => (
              <article key={h.title} className="hl-card" data-spot data-reveal style={{ '--d': `${i * 90}ms` }}>
                <span className="hl-icon"><Icon name={h.icon} size={34} /></span>
                <h2>{h.title}</h2>
                <p>{h.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!s.country && (
      <section className="section spot-sec">
        <div className="wrap">
          <Head kicker="In practice" title={<>See how we deliver <em>{s.title.toLowerCase()}.</em></>} />
          {[0, 1].map((k) => {
            const pr = projectList[(si + k) % projectList.length];
            const feats = s.features.slice(k * 3, k * 3 + 3);
            return (
              <div key={k} className={`spot${k ? ' rev' : ''}`}>
                <figure className="spot-media" data-reveal>
                  <ProjectArt p={pr} />
                  <figcaption><b>{pr.name}</b><span>{pr.tag}</span></figcaption>
                </figure>
                <div className="spot-box" data-reveal style={{ '--d': '120ms' }}>
                  <span className="spot-n">0{k + 1}</span>
                  <h3>{k ? 'Built to scale with your business' : 'Designed around your users'}</h3>
                  <p>{k ? s.highlights[1].text : s.highlights[0].text} {k ? 'Our Dubai team stays with you after launch.' : 'Every screen is tested with real people before development.'}</p>
                  <ul className="spot-list">{feats.map((f) => <li key={f}><Icon name="shield" size={16} />{f}</li>)}</ul>
                  <a className="link-more" href="#contact">Get a free estimate <Icon name="arrow" size={16} /></a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      )}

      <section className="sx-band" aria-label="DeviceApps in numbers">
        <div className="wrap">
          <ul>
            <li><b>700+</b><span>Apps launched</span></li>
            <li><b>13+</b><span>Years in Dubai</span></li>
            <li><b>4.9★</b><span>Google rating</span></li>
            <li><b>UAE</b><span>Licensed company</span></li>
          </ul>
        </div>
      </section>

      <section className="section soft" data-glow>
        <div className="wrap feat-grid">
          <Head kicker="What we deliver" title={<>Everything you need, <em>under one roof.</em></>} text={s.country ? `Our Dubai team covers strategy, design, engineering, launch and support for clients in ${s.country}.` : `Our ${s.title} team in Dubai covers strategy, design, engineering, launch and support.`} />
          <ul className="feat-list">
            {s.features.map((f, i) => (
              <li key={f} data-reveal style={{ '--d': `${i * 50}ms` }}><span className="fl-n">0{i + 1}</span>{f}<Icon name="arrow" size={18} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head center kicker="How we work" title={<>From idea to launch <em>in five clear steps.</em></>} />
          <div className="steps-wave" data-progress data-steps>
            <svg className="sw-curve" viewBox="0 0 1000 112" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <defs><linearGradient id="sw-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2b9be6" /><stop offset="1" stopColor="#272780" /></linearGradient></defs>
              <path className="sw-base" d="M100,28 C200,28 200,84 300,84 S400,28 500,28 S600,84 700,84 S800,28 900,28" pathLength="1" />
              <path className="sw-prog" d="M100,28 C200,28 200,84 300,84 S400,28 500,28 S600,84 700,84 S800,28 900,28" pathLength="1" />
            </svg>
            <ol className="steps-row" data-progress data-steps>
              {process.map((p, i) => (
                <li key={p.n} data-reveal style={{ '--d': `${i * 70}ms` }}>
                  <span className="sr-n">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <Head center kicker="Technology" title={<>Tools we <em>build with.</em></>} />
          <svg width="0" height="0" className="tech-defs" aria-hidden="true" focusable="false"><defs><linearGradient id="tech-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b9be6" /><stop offset=".55" stopColor="#1e7bff" /><stop offset="1" stopColor="#272780" /></linearGradient></defs></svg>
          <ul className="stack-chips" data-reveal>{s.stack.map((t) => <li key={t}><TechMark name={t} />{t}</li>)}</ul>
        </div>
      </section>

      <section className="section rw-sec">
        <div className="wrap">
          <div className="head-row">
            <Head kicker="Recent work" title={<>Products we have <em>launched.</em></>} text={`Real apps shipped from our Dubai studio, the same team that will build your ${s.title.toLowerCase()}.`} />
            <a className="link-more" href="/projects/" data-reveal>All projects <Icon name="arrow" size={16} /></a>
          </div>
          <div className="rel-grid rw-grid">
            {projectList.slice(0, 3).map((p, i) => (
              <a key={p.slug} href="/projects/" className="rel-card rw-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
                <span className="rel-art"><ProjectArt p={p} /></span>
                <span className="rw-body">
                  <small className="rw-tag">{p.tag}</small>
                  <b>{p.name}</b>
                  <span className="rw-text">{p.text}</span>
                  {p.stats && <span className="rw-stats">{p.stats.map(([v, l]) => <span key={l}><b>{v}</b>{l}</span>)}</span>}
                  <span className="tc-link">View case study <Icon name="arrow" size={16} /></span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Faq items={s.faq.map(([q, a]) => ({ q, a }))} kicker="FAQ" title={<>{s.title}: <em>your questions.</em></>} />

      <section className="section soft">
        <div className="wrap">
          {s.country ? <Head center kicker="Other locations" title={<>We build apps <em>for clients worldwide.</em></>} /> : <Head center kicker="Explore more" title={<>Other ways <em>we can help.</em></>} />}
          <div className="tint-grid">
            {others.map((o, i) => (
              <a key={o.slug} href={o.country ? `/${o.slug}/` : `/services/${o.slug}/`} className={`tint-card ${TINTS[(i + 2) % TINTS.length]}`} data-reveal style={{ '--d': `${i * 80}ms` }}>
                <h3>{o.country ? `Mobile apps in ${o.crumb}` : o.title}</h3>
                <p>{o.short}</p>
                <span className="tc-link">{o.country ? `See ${o.crumb}` : `Explore ${o.title}`} <Icon name="arrow" size={16} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Connect />
    </Shell>
  );
}

export function ServicesIndex() {
  return (
    <Shell active="Services">
      <section className="s-hero center" data-glow>
        <div className="wrap s-hero-in">
          <p className="eyebrow" data-reveal>Our services</p>
          <h1 data-reveal style={{ '--d': '80ms' }}>Mobile, web &amp; AI services in Dubai, <em>for what’s next.</em></h1>
          <p className="lead" data-reveal style={{ '--d': '160ms' }}>Mobile apps, web platforms and AI solutions designed and built by one local team in Dubai, serving clients across Dubai, Abu Dhabi and the UAE.</p>
          <div className="sx-actions" data-reveal style={{ '--d': '240ms' }}>
            <a className="btn btn-primary" href="#contact">Get a free quote <Icon name="arrow" size={16} /></a>
            <a className="btn btn-outline" href="/projects/">See our work</a>
          </div>
          <ul className="sx-stats" data-reveal style={{ '--d': '320ms' }}>
            <li><b>700+</b><span>Apps launched</span></li>
            <li><b>13+</b><span>Years in Dubai</span></li>
            <li><b>4.9★</b><span>Google rating</span></li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="tint-grid">
            {serviceList.map((s, i) => (
              <a key={s.slug} href={`/services/${s.slug}/`} className={`tint-card ${TINTS[i]}`} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
                <span className="tc-icon"><Icon name={s.icon} size={24} /></span>
                <h2>{s.title}</h2>
                <p>{s.short}</p>
                <span className="tc-link">Explore {s.title} <Icon name="arrow" size={16} /></span>
              </a>
            ))}
            <a href="#contact" className="tint-card sx-cta" data-reveal style={{ '--d': '160ms' }}>
              <span className="tc-icon"><Icon name="heart" size={24} /></span>
              <h2>Not sure what you need?</h2>
              <p>Tell us your idea and we will suggest the right service and a free estimate.</p>
              <span className="tc-link">Talk to an expert <Icon name="arrow" size={16} /></span>
            </a>
          </div>
        </div>
      </section>
      <Connect />
    </Shell>
  );
}
