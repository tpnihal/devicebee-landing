'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { Shell, Connect } from './shared.jsx';
import { PHONE, PHONE_LINK } from './data.js';

const UPDATED = '8 December 2026';

const DOCS = {
  terms: {
    label: 'Terms & Conditions', icon: 'badge', intro: 'These terms explain how we work together when you use our website or hire DeviceApps to design and build a mobile app, website or AI solution. Please read them carefully.',
    sections: [
      ['Acceptance of terms', ['By using this website or engaging DeviceApps Technologies (“DeviceApps”, “we”, “us”), you agree to these Terms & Conditions. If you do not agree, please do not use the website or our services.']],
      ['Our services', ['We provide mobile app development, web development, UI/UX design, AI and automation, cloud and maintenance services. The exact scope, deliverables, timeline and price of each project are set out in a written proposal or agreement that both parties approve.']],
      ['Quotes, payment and invoices', ['Estimates shared on the website or in a first call are indicative. A fixed quote is valid for the period stated in the proposal.', 'Payments follow the milestone schedule in the agreement. Invoices are payable within the stated period, and work may pause if payments are overdue. All prices are in UAE dirhams (AED) unless stated, and exclude VAT where applicable.']],
      ['Ownership and intellectual property', ['Once all agreed fees are paid in full, you own the custom source code, designs and content we create for you, and we hand over the related accounts and files.', 'We keep ownership of our pre-existing tools, libraries and know-how, and of open-source components, which stay under their own licences. We may show non-confidential project work in our portfolio unless you ask us not to in writing.']],
      ['Client responsibilities', ['You agree to give us timely feedback, accurate information and the content, access and approvals we need. Delays in these may move the delivery dates. You confirm that content you supply does not infringe anyone else’s rights.']],
      ['Confidentiality', ['Both parties will keep the other’s non-public business, technical and financial information confidential. We are happy to sign a separate NDA before you share your idea.']],
      ['Third-party services and stores', ['Apps depend on third-party platforms such as Apple App Store, Google Play, payment gateways, cloud and map providers. Their fees, policies and review decisions are outside our control, and you are responsible for the accounts and costs they require.']],
      ['Warranty and limitation of liability', ['We deliver our work with reasonable skill and care and fix defects reported within the support period stated in your agreement. Except where the law does not allow it, we are not liable for indirect or consequential losses, lost profits or data loss, and our total liability is limited to the fees you paid for the relevant project.']],
      ['Termination', ['Either party may end a project in writing if the other materially breaches the agreement and does not fix it within a reasonable period. You will pay for work completed up to the termination date.']],
      ['Governing law', ['These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai, and the Dubai courts have jurisdiction over any dispute, unless the parties agree on another method of resolution in writing.']],
      ['Changes to these terms', ['We may update these terms from time to time. The latest version is always on this page with its update date, and continued use of the website means you accept the changes.']],
    ],
  },
  privacy: {
    label: 'Privacy Policy', icon: 'shield', intro: 'We respect your privacy. This policy explains what personal information DeviceApps collects, why we collect it and the choices you have, in line with the UAE data protection law.',
    sections: [
      ['Who we are', ['DeviceApps Technologies is a mobile app and web development company based in Dubai, UAE. We are the controller of the personal data collected through this website.']],
      ['Information we collect', ['Information you give us: your name, phone number, email address, company, budget range and project details when you fill a form, request a quote or message us on WhatsApp.', 'Information collected automatically: device and browser type, pages visited, approximate location and referral source, collected through cookies and similar technologies.']],
      ['How we use your information', ['To reply to your enquiry, prepare estimates and run your project.', 'To improve our website, services and security, and to understand which content helps visitors.', 'To send updates or newsletters only if you have agreed, and you can opt out at any time.']],
      ['Legal basis', ['We process personal data with your consent, to perform a contract or take steps you request before one, to meet legal obligations, and for our legitimate business interests such as keeping our site secure.']],
      ['Cookies and analytics', ['We use essential cookies to make the site work and analytics tools to measure traffic. You can block or delete cookies in your browser settings, though some parts of the site may not work as intended.']],
      ['Sharing your information', ['We do not sell your personal data. We share it only with trusted service providers who help us run the business, such as hosting, email, analytics and communication tools, or when the law requires us to. These providers must protect your data.']],
      ['Data retention', ['We keep personal data only for as long as needed for the purposes above or as the law requires, and then delete or anonymise it.']],
      ['Security', ['We use reasonable technical and organisational measures such as encryption in transit, access control and regular updates. No online service is completely risk free, so we also ask you not to send passwords or payment card numbers by email or chat.']],
      ['International transfers', ['Some of our providers may process data outside the UAE. Where this happens we take steps to ensure your data stays protected in line with applicable law.']],
      ['Your rights', ['Subject to UAE law, you can ask to access, correct, delete or restrict the use of your personal data, withdraw your consent, or object to certain processing. To use these rights, contact us using the details below and we will respond within a reasonable time.']],
      ['Children', ['Our website and services are not directed to children under 18, and we do not knowingly collect their data.']],
      ['Changes to this policy', ['We may update this policy from time to time. The latest version is always on this page with its update date.']],
    ],
  },
};

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function LegalPage() {
  const [tab, setTab] = useState('terms');
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const btns = useRef({});
  const bar = useRef(null);

  useEffect(() => {
    const read = () => { const h = window.location.hash.replace('#', ''); if (h === 'terms' || h === 'privacy') setTab(h); };
    read(); window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  useEffect(() => {
    const place = () => { const b = btns.current[tab]; if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth }); };
    place(); window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [tab]);

  const pick = (k) => { setTab(k); history.replaceState(null, '', `/legal/#${k}`); window.scrollTo({ top: bar.current ? bar.current.getBoundingClientRect().top + window.scrollY - 110 : 0, behavior: 'smooth' }); };
  const d = DOCS[tab];

  return (
    <Shell>
      <section className="s-hero center lg-hero" data-glow>
        <div className="wrap s-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Legal</b></nav>
          <h1><span className="eyebrow s-kw">Legal</span>Terms &amp; <em>Privacy.</em></h1>
          <p className="lead">Clear, plain-language rules for using our website and working with DeviceApps. Last updated {UPDATED}.</p>
          <div className="lg-switch" role="tablist" aria-label="Legal documents" ref={bar}>
            <i className="lg-pill" aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
            {Object.entries(DOCS).map(([k, v]) => (
              <button key={k} ref={(el) => { btns.current[k] = el; }} type="button" role="tab" id={`tab-${k}`} aria-selected={tab === k} aria-controls={`panel-${k}`} className={tab === k ? 'on' : ''} onClick={() => pick(k)}>
                <Icon name={v.icon} size={16} />{v.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section lg-sec">
        <div className="wrap lg-grid">
          <div className="lg-side"><aside className="lg-toc" aria-label="On this page">
            <p className="lg-toc-t">On this page</p>
            <ol>{d.sections.map(([t], i) => <li key={t}><a href={`#${tab}-${slug(t)}`}><b>{String(i + 1).padStart(2, '0')}</b>{t}</a></li>)}</ol>
            {tab === 'privacy' && <p className="lg-dev"><a href="https://a1rank.com" target="_blank" rel="noopener">Developer</a></p>}
          </aside></div>
          {Object.entries(DOCS).map(([k, v]) => (
            <article key={k} className="lg-doc" id={`panel-${k}`} role="tabpanel" aria-labelledby={`tab-${k}`} hidden={tab !== k}>
              <h2 className="lg-title">{v.label}</h2>
              <p className="lg-intro">{v.intro}</p>
              {v.sections.map(([t, ps], i) => (
                <div key={t} className="lg-block" id={`${k}-${slug(t)}`}>
                  <h3><span>{String(i + 1).padStart(2, '0')}</span>{t}</h3>
                  {ps.map((p) => <p key={p}>{p}</p>)}
                </div>
              ))}
              <div className="lg-contact">
                <h3>Questions about this {k === 'terms' ? 'agreement' : 'policy'}?</h3>
                <p>DeviceApps Technologies, Office 817, Building 5, Dubai Outsource City, Dubai, UAE.</p>
                <p><a href={PHONE_LINK}>{PHONE}</a> · <a href="/contact/">Contact form</a></p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Connect />
    </Shell>
  );
}
