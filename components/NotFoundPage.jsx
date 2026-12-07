'use client';
import { Shell } from './shared.jsx';
import Icon from './Icon.jsx';

export default function NotFoundPage() {
  return (
    <Shell>
      <section className="nf" aria-labelledby="nf-h">
        <svg className="nf-bot" viewBox="0 0 460 190" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nf-head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#dbe9ff" stopOpacity=".7" /></linearGradient>
            <linearGradient id="nf-visor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#272780" /><stop offset="1" stopColor="#1e4fc0" /></linearGradient>
            <radialGradient id="nf-eye"><stop offset="0" stopColor="#bfeaff" /><stop offset=".5" stopColor="#4fc3ff" /><stop offset="1" stopColor="#2b9be6" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="160" y="44" width="140" height="96" rx="30" fill="url(#nf-head)" stroke="#272780" strokeOpacity=".85" strokeWidth="2.4" />
          <rect x="144" y="76" width="12" height="38" rx="6" fill="#272780" fillOpacity=".85" /><rect x="304" y="76" width="12" height="38" rx="6" fill="#272780" fillOpacity=".85" />
          <rect x="176" y="62" width="108" height="46" rx="20" fill="url(#nf-visor)" />
          <g className="bt-eyes"><circle cx="206" cy="85" r="15" fill="url(#nf-eye)" /><circle cx="254" cy="85" r="15" fill="url(#nf-eye)" /><circle cx="206" cy="85" r="5.5" fill="#e8f7ff" /><circle cx="254" cy="85" r="5.5" fill="#e8f7ff" /></g>
          <path d="M214 128c5-5 27-5 32 0" stroke="#2b9be6" strokeWidth="3" strokeLinecap="round" />
          <path d="M230 44V24" stroke="#272780" strokeWidth="2.4" strokeLinecap="round" /><circle cx="230" cy="18" r="6.5" fill="#2b9be6" /><circle className="bt-ping" cx="230" cy="18" r="11" fill="#2b9be6" fillOpacity=".3" />
          
        </svg>
        <p className="nf-code" aria-hidden="true">404</p>
        <h1 id="nf-h">Page not found</h1>
        <p className="nf-sub">The page you are looking for does not exist or has moved.</p>
        <div className="nf-cta"><a className="btn btn-primary" href="/">Back to home <Icon name="arrow" size={16} /></a></div>
      </section>
    </Shell>
  );
}
