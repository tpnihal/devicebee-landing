import Icon from './Icon.jsx';
import { techPaths, techFallback } from './techIcons.js';

function Mark({ name }) {
  const d = techPaths[name];
  return d
    ? <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d={d} fill="url(#tech-grad)" /></svg>
    : <Icon name={techFallback[name] || 'grid'} size={16} />;
}

const POS = [['6%', '10%'], ['70%', '4%'], ['2%', '74%'], ['66%', '82%']];

function Chips({ names }) {
  return names.slice(0, 4).map((n, i) => (
    <span key={n} className="sv-chip" style={{ left: POS[i][0], top: POS[i][1], '--d': `${i * -1.3}s` }}><Mark name={n} />{n}</span>
  ));
}

const Phone = ({ children, cls = '' }) => (
  <div className={`sv-phone ${cls}`}><i className="sv-notch" />{children}</div>
);

const SCENES = {
  mobile: () => (
    <>
      <Phone cls="p1"><div className="sv-hd" /><div className="sv-card b" /><div className="sv-row"><i /><i /></div><div className="sv-line" /><div className="sv-line s" /></Phone>
      <Phone cls="p2"><div className="sv-map"><b /></div><div className="sv-line" /><div className="sv-btn" /></Phone>
      <span className="sv-badge st"><Icon name="badge" size={14} />App Store</span>
      <span className="sv-badge gp"><Icon name="badge" size={14} />Google Play</span>
    </>
  ),
  cross: () => (
    <>
      <div className="sv-code"><i /><i className="w" /><i className="m" /><i /></div>
      <svg className="sv-fork" viewBox="0 0 120 60" aria-hidden="true"><path d="M0 30 C 40 30 40 8 120 8 M0 30 C 40 30 40 52 120 52" /></svg>
      <Phone cls="p1 sm"><div className="sv-hd" /><div className="sv-card b" /><div className="sv-line" /></Phone>
      <Phone cls="p2 sm"><div className="sv-hd" /><div className="sv-card" /><div className="sv-line" /></Phone>
      <span className="sv-badge st">iOS</span><span className="sv-badge gp">Android</span>
    </>
  ),
  web: () => (
    <div className="sv-browser">
      <div className="sv-bar"><i /><i /><i /><u>deviceapps.ae</u></div>
      <div className="sv-page"><div className="sv-hero"><b /><b className="s" /><span /></div><div className="sv-cols"><i /><i /><i /></div></div>
      <div className="sv-term"><code><em>&lt;</em>Hero <em>cta</em>=<s>"Start"</s> <em>/&gt;</em></code><code>npm run build<span className="sv-caret" /></code></div>
    </div>
  ),
  ai: () => (
    <>
      <svg className="sv-flow" viewBox="0 0 400 300" aria-hidden="true">
        <path className="fl" d="M70 70 C 150 70 150 150 200 150 M70 230 C 150 230 150 150 200 150 M200 150 C 270 150 270 70 335 70 M200 150 C 270 150 270 230 335 230" />
      </svg>
      <span className="sv-node n1"><Icon name="chat" size={16} />Customer</span>
      <span className="sv-node n2"><Icon name="grid" size={16} />Data</span>
      <span className="sv-node core"><Icon name="spark" size={22} />AI</span>
      <span className="sv-node n3"><Icon name="badge" size={16} />Reply sent</span>
      <span className="sv-node n4"><Icon name="layers" size={16} />Report</span>
    </>
  ),
  ui: () => (
    <>
      <div className="sv-art"><div className="sv-frame f1"><b /><i /><i className="s" /></div><div className="sv-frame f2"><b /><i /></div><div className="sv-frame f3"><i /><i /><i /></div></div>
      <div className="sv-sw"><i style={{ background: '#272780' }} /><i style={{ background: '#1e7bff' }} /><i style={{ background: '#2b9be6' }} /><i style={{ background: '#e6f0ff' }} /></div>
      <svg className="sv-cursor" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 2l16 9-7 2-3 7z" fill="#272780" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      <span className="sv-tag">Aa  Sora</span>
    </>
  ),
  shop: () => (
    <>
      <div className="sv-shop">
        <div className="sv-prods"><div><b /><i /></div><div><b className="o" /><i /></div><div><b className="t" /><i /></div><div><b className="v" /><i /></div></div>
        <div className="sv-cart"><Icon name="cart" size={18} /><span>3 items</span><u>Pay now</u></div>
      </div>
      <span className="sv-badge st"><Icon name="badge" size={14} />Order confirmed</span>
      <span className="sv-badge gp">AED 349</span>
    </>
  ),
  ent: () => (
    <div className="sv-dash">
      <div className="sv-kpis"><span><b>1.2M</b>Records</span><span><b>98%</b>Uptime</span><span><b>24</b>Teams</span></div>
      <div className="sv-chart"><i style={{ height: '38%' }} /><i style={{ height: '58%' }} /><i style={{ height: '46%' }} /><i style={{ height: '78%' }} /><i style={{ height: '64%' }} /><i style={{ height: '92%' }} /></div>
      <div className="sv-table"><i /><i /><i /></div>
    </div>
  ),
  cloud: () => (
    <>
      <div className="sv-pipe"><span><Icon name="pen" size={16} />Commit</span><u /><span><Icon name="grid" size={16} />Build</span><u /><span><Icon name="shield" size={16} />Test</span><u /><span className="ok"><Icon name="rocket" size={16} />Deploy</span></div>
      <div className="sv-cluster"><i /><i /><i /><i /><i /><i /></div>
    </>
  ),
};

const MAP = {
  'mobile-app-development': 'mobile', 'cross-platform-apps': 'cross', 'web-development': 'web', 'ai-automation': 'ai',
  'ui-ux-design': 'ui', 'ecommerce-solutions': 'shop', 'enterprise-software': 'ent', 'cloud-devops': 'cloud',
  'mobile-app-development-abu-dhabi': 'mobile', 'ai-development-company-dubai': 'ai', 'app-development-company-uae': 'mobile',
};

export default function ServiceVisual({ slug, stack }) {
  const Scene = SCENES[MAP[slug] || 'mobile'];
  return (
    <div className="sv" aria-hidden="true">
      <svg width="0" height="0" focusable="false"><defs><linearGradient id="tech-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b9be6" /><stop offset=".55" stopColor="#1e7bff" /><stop offset="1" stopColor="#272780" /></linearGradient></defs></svg>
      <div className="sv-stage">
        <span className="sv-ring r1" /><span className="sv-ring r2" />
        <Scene />
        <Chips names={stack} />
      </div>
    </div>
  );
}
