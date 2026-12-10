const BACK = (c = '#cfe0fb') => (
  <g fill={c}>{[[10, 40, 150], [48, 30, 120], [330, 34, 138], [372, 28, 110], [408, 40, 150], [450, 34, 125]].map(([x, w, y], i) => <rect key={i} x={x} y={y} width={w} height={220 - y} rx="2" />)}</g>
);

const SKY = {
  dubai: (
    <>
      {BACK()}
      <path fill="#272780" d="M288 220V130h4v-30h3V70h2.5V40H299V8h2v32h1.5v30H305v30h3v30h4v90Z" />
      <path fill="#2b9be6" d="M110 220C120 150 135 100 150 70c10 50 20 100 25 150Z" />
      <path fill="#272780" opacity=".85" d="M200 220v-80h26v80ZM232 220v-110h20v110ZM355 220v-95h22v95Z" />
    </>
  ),
  abudhabi: (
    <>
      {BACK()}
      <g fill="#272780"><path d="M150 220v-50a50 50 0 0 1 100 0v50Z" /><path d="M110 220v-30a24 24 0 0 1 48 0v30ZM242 220v-30a24 24 0 0 1 48 0v30Z" opacity=".9" /><rect x="96" y="110" width="7" height="110" /><path d="M94 110l5.5-18 5.5 18Z" /><rect x="296" y="110" width="7" height="110" /><path d="M294 110l5.5-18 5.5 18Z" /><rect x="198.500" y="100" width="3" height="20" /></g>
      <path fill="#2b9be6" d="M340 220l14-130 14 130ZM372 220l14-100 14 100Z" />
    </>
  ),
  uae: (
    <>
      {BACK()}
      <path fill="#272780" d="M270 220V130h4v-30h3V70h2.500V40H281V8h2v32h1.500v30H287v30h3v30h4v90Z" />
      <path fill="#272780" opacity=".9" d="M130 220v-40a38 38 0 0 1 76 0v40Z" />
      <path fill="#2b9be6" d="M330 220c8-60 22-100 36-130 8 40 16 90 20 130Z" />
    </>
  ),
  sa: (
    <>
      {BACK()}
      <path fill="#272780" fillRule="evenodd" d="M236 220V70c0-30 12-46 24-46s24 16 24 46v150ZM248 40c4 22 20 22 24 0-4-10-20-10-24 0Z" />
      <path fill="#2b9be6" d="M104 220l8-120h16l8 120Z" /><circle cx="120" cy="86" r="14" fill="#2b9be6" /><rect x="119" y="52" width="2" height="22" fill="#2b9be6" />
      <path fill="#272780" opacity=".85" d="M170 220v-70h26v70ZM310 220v-90h24v90Z" />
    </>
  ),
  sg: (
    <>
      {BACK()}
      <g fill="#272780"><path d="M177 220V100h26v120ZM227 220V100h26v120ZM277 220V100h26v120Z" /><path fill="#2b9be6" d="M150 98h190l-10-10H165Z" /></g>
      <g fill="#2b9be6"><rect x="64" y="130" width="4" height="90" /><path d="M48 130c8-14 28-14 36 0Z" /><rect x="104" y="150" width="4" height="70" /><path d="M90 150c8-12 24-12 32 0Z" /></g>
    </>
  ),
  uk: (
    <>
      {BACK()}
      <g fill="#272780"><path d="M98 220V80h24v140Z" /><path d="M96 80l14-42 14 42Z" /></g><circle cx="110" cy="102" r="8" fill="#fff" />
      <g fill="none" stroke="#2b9be6" strokeWidth="3"><circle cx="290" cy="140" r="64" /><path d="M290 76v128M226 140h128M245 95l90 90M335 95l-90 90" strokeWidth="1.200" /></g><path d="M270 220l20-80 20 80" fill="none" stroke="#272780" strokeWidth="4" />
      <path fill="#272780" opacity=".9" d="M380 220 402 14l22 206Z" />
    </>
  ),
  au: (
    <>
      {BACK()}
      <path fill="none" stroke="#272780" strokeWidth="5" d="M10 190Q120 70 230 190" /><path d="M10 190h220" stroke="#272780" strokeWidth="4" />
      <g fill="#fff" stroke="#272780" strokeWidth="2"><path d="M262 220c2-50 18-78 48-90-4 40-12 76-14 90Z" /><path d="M300 220c2-40 14-64 40-76-3 36-10 62-12 76Z" /><path d="M338 220c2-30 10-46 28-54-2 26-6 42-8 54Z" /></g>
      <rect x="252" y="214" width="130" height="6" fill="#272780" />
    </>
  ),
};

const CFG = {
  sa: { cls: 'sa', city: 'Riyadh', label: 'Riyadh', chips: ['Vision 2030 ready', 'Arabic RTL'], alt: 'Riyadh skyline illustration with Kingdom Centre and Al Faisaliah Tower' },
  uae: { cls: 'uae', city: 'Dubai', label: 'Dubai', chips: ['UAE Pass', 'Arabic + English'], alt: 'Dubai skyline illustration with Burj Khalifa and a mosque dome' },
  sg: { cls: 'sg', city: 'Singapore', label: 'Singapore', chips: ['Singpass', 'PayNow'], alt: 'Singapore skyline illustration with Marina Bay Sands' },
  uk: { cls: 'uk', city: 'London', label: 'London', chips: ['UK GDPR', 'Open Banking'], alt: 'London skyline illustration with Big Ben, London Eye and The Shard' },
  au: { cls: 'au', city: 'Sydney', label: 'Australia', chips: ['PayID', 'Privacy Act'], alt: 'Sydney skyline illustration with the Opera House and Harbour Bridge' },
  abudhabi: { cls: 'abudhabi', city: 'Abu Dhabi', label: 'Abu Dhabi', chips: ['UAE Pass', 'Government ready'], alt: 'Abu Dhabi skyline illustration with a grand mosque and towers' },
  dubai: { cls: 'dubai', city: 'Dubai', label: 'Dubai', chips: ['AI assistants', 'Automation'], alt: 'Dubai skyline illustration with Burj Khalifa and Burj Al Arab' },
};
const SKYMAP = { sa: 'sa', uae: 'uae', sg: 'sg', uk: 'uk', au: 'au', abudhabi: 'abudhabi', dubai: 'dubai' };

export default function CountryBanner({ id }) {
  const c = CFG[id];
  return (
    <div className="sv">
      <div className={`cb cb-${c.cls}`} role="img" aria-label={c.alt}>
        <span className="cb-sun" /><span className="cb-cloud c1" /><span className="cb-cloud c2" />
        <span className="cb-route"><i />{c.city === 'Dubai' ? <>Based in Dubai</> : <>Dubai <b>→</b> {c.city}</>}</span>
        <svg className="cb-sky" viewBox="0 0 480 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">{SKY[SKYMAP[id]]}</svg>
        <span className="cb-chip a">{c.chips[0]}</span><span className="cb-chip b">{c.chips[1]}</span>
        <span className="cb-name">{c.label}</span>
      </div>
    </div>
  );
}
