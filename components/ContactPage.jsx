'use client';

import Icon from './Icon.jsx';
import { Shell, Head, Faq, Contact } from './shared.jsx';
import { PHONE, PHONE_LINK, WHATSAPP } from './data.js';
import '../app/contact/contact.css';

const ADDRESS = 'Office 817, Building 5, Dubai Outsource City, Dubai, UAE';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Dubai Outsource City, Dubai');

const steps = [
  ['We read your brief', 'A senior member of our Dubai team reviews your idea and replies within one working day.'],
  ['Free discovery call', 'A short call or WhatsApp chat to agree goals, users, features and budget range.'],
  ['Estimate and timeline', 'You get a written scope, fixed milestones and a clear price. NDA on request.'],
  ['Design and build', 'We start with designs you approve, then build in short cycles with regular demos.'],
];

const faqs = [
  { q: 'How fast will you reply?', a: 'We reply to every enquiry within one working day, usually sooner. For urgent projects, call or WhatsApp us directly.' },
  { q: 'Is the estimate really free?', a: 'Yes. The first call and the written estimate are free, with no obligation. We can sign an NDA before you share details.' },
  { q: 'Can we meet in person in Dubai?', a: 'Yes. Our office is in Dubai Outsource City. Book a time by phone or WhatsApp and we will meet you there, or join a video call.' },
  { q: 'Do you work with clients outside Dubai?', a: 'Yes. We work with clients across Abu Dhabi, Sharjah and the whole UAE, and run projects fully remotely when needed.' },
  { q: 'What should I include in my enquiry?', a: 'A few lines about your idea, who it is for and your rough timeline are enough. We help shape the rest together.' },
];

export function ContactPage() {
  return (
    <Shell active="Contact">
      <section className="s-hero center ct-hero" data-glow>
        <div className="wrap s-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Contact</b></nav>
          <h1><span className="eyebrow s-kw">Contact DeviceApps in Dubai</span>Let’s build your <em>next app.</em></h1>
          <p className="lead">Tell us about your idea and get a free estimate from our Dubai team. We usually reply within one working day.</p>
        </div>
      </section>

      <section className="ct-channels">
        <div className="wrap">
          <ul className="ct-cards">
            <li data-reveal data-spot>
              <a href={PHONE_LINK} className="ct-card">
                <span className="b-icon"><Icon name="call" size={22} /></span>
                <h2>Call us</h2>
                <strong>{PHONE}</strong>
                <span className="ct-go">Book a free call <Icon name="arrow" size={15} /></span>
              </a>
            </li>
            <li data-reveal data-spot style={{ '--d': '80ms' }}>
              <a href={WHATSAPP} rel="noopener" className="ct-card">
                <span className="b-icon"><Icon name="chat" size={22} /></span>
                <h2>WhatsApp</h2>
                <strong>Chat with our team</strong>
                <span className="ct-go">Start a chat <Icon name="arrow" size={15} /></span>
              </a>
            </li>
            <li data-reveal data-spot style={{ '--d': '160ms' }}>
              <a href={MAPS} rel="noopener" target="_blank" className="ct-card">
                <span className="b-icon"><Icon name="pin" size={22} /></span>
                <h2>Visit us</h2>
                <strong>{ADDRESS}</strong>
                <span className="ct-go">Open in Maps <Icon name="arrow" size={15} /></span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <Contact />

      <section className="section">
        <div className="wrap">
          <Head center kicker="What happens next" title={<>From your message to <em>a clear plan.</em></>} />
          <ol className="ct-steps">
            {steps.map(([t, p], i) => (
              <li key={t} data-reveal style={{ '--d': `${i * 80}ms` }}>
                <span className="sr-n">{i + 1}</span>
                <h3>{t}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq items={faqs} kicker="Before you write" title={<>Quick answers <em>about working with us.</em></>} />
    </Shell>
  );
}
