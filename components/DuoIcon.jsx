import Icon from './Icon.jsx';

/* Custom two-tone icons (navy + sky blue), drawn for DeviceApps. 48x48 grid. */
const N = 'var(--navy, #272780)';
const S = 'var(--sky, #2b9be6)';
const art = {
  phone: <><rect x="14" y="4" width="20" height="40" rx="6" fill={N} /><rect x="17.5" y="10" width="13" height="26" rx="2.5" fill="#fff" /><path d="M20 30v-5M24 30v-9M28 30v-6.5" stroke={S} strokeWidth="3" strokeLinecap="round" /><circle cx="24" cy="40" r="1.4" fill="#fff" /><circle cx="37" cy="12" r="5" fill={S} /></>,
  layers: <><path d="m24 5 19 10-19 10L5 15 24 5Z" fill={S} /><path d="m5 24 19 10 19-10" fill="none" stroke={N} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><path d="m5 33 19 10 19-10" fill="none" stroke={N} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" opacity=".55" /></>,
  globe: <><rect x="4" y="8" width="40" height="32" rx="6" fill={N} /><path d="M4 18h40" stroke="#fff" strokeWidth="2" opacity=".35" /><circle cx="10" cy="13" r="1.6" fill={S} /><circle cx="15" cy="13" r="1.6" fill="#fff" opacity=".6" /><circle cx="29" cy="29" r="8.5" fill={S} /><path d="M20.5 29h17M29 20.5c-3 3-3 14 0 17M29 20.5c3 3 3 14 0 17" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" /></>,
  spark: <><path d="M24 3.5 28 9.5l7-1.5 1.5 7 6 4-4 6 1.5 7-7 1.5-4 6-6-3.5-6 3.5-4-6-7-1.5L7 25.5l-4-6 6-4 1.5-7 7 1.5L24 3.5Z" fill={N} /><path d="m24 14 2.8 6.2L33 23l-6.2 2.8L24 32l-2.8-6.2L15 23l6.2-2.8L24 14Z" fill={S} /><circle cx="24" cy="23" r="2.2" fill="#fff" /></>,
  pen: <><path d="M6 36 31 11l8 8L14 44H6v-8Z" fill={N} /><path d="m31 11 4.5-4.5a3 3 0 0 1 4.2 0l3.8 3.8a3 3 0 0 1 0 4.2L39 19l-8-8Z" fill={S} /><path d="M10 40l3-3" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /><path d="M26 44h16" stroke={S} strokeWidth="3.5" strokeLinecap="round" /></>,
  cart: <><path d="M3 6h6l4.4 22.5a3 3 0 0 0 3 2.5h18.4a3 3 0 0 0 2.9-2.3L42 14H11" fill="none" stroke={N} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" /><path d="M13 16h27l-3.2 12H16.2L13 16Z" fill={S} opacity=".92" /><circle cx="18" cy="39" r="4" fill={N} /><circle cx="33" cy="39" r="4" fill={N} /></>,
  grid: <><rect x="5" y="5" width="16" height="16" rx="4.5" fill={N} /><rect x="27" y="5" width="16" height="16" rx="4.5" fill={S} /><rect x="5" y="27" width="16" height="16" rx="4.5" fill={S} /><rect x="27" y="27" width="16" height="16" rx="4.5" fill={N} /><circle cx="13" cy="13" r="3" fill="#fff" /><circle cx="35" cy="35" r="3" fill="#fff" /></>,
  cloud: <><path d="M13 38a10 10 0 0 1-1.6-19.9A13 13 0 0 1 37 15.5 11.3 11.3 0 0 1 36 38H13Z" fill={N} /><path d="M24 33V21M18.5 26.5 24 21l5.5 5.5" stroke={S} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" /></>,
  rocket: <><path d="M25 4c8 1.5 15 9 16 19l-9 9-14-14 7-14Z" fill={N} /><circle cx="30" cy="17" r="4" fill="#fff" /><path d="M16 21 8 24l-3 8 9-2M27 32l-3 8-8 3 2-9" fill={S} /><path d="M8 40c-2 0-3-1-3-3 2-.5 4 0 5 1.5" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" /></>,
  shield: <><path d="M24 4 8 10v12c0 10 6.5 17.5 16 22 9.5-4.5 16-12 16-22V10L24 4Z" fill={N} /><path d="m16 24 6 6 11-12" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
  clock: <><circle cx="24" cy="24" r="19" fill={N} /><path d="M24 11v13l9 5.5" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 6l-4.5 4.5M6 6l4.5 4.5" stroke={S} strokeWidth="4" strokeLinecap="round" /></>,
  search: <><circle cx="21" cy="21" r="14" fill={N} /><circle cx="21" cy="21" r="8" fill="#fff" /><path d="M31.5 31.5 42 42" stroke={S} strokeWidth="6" strokeLinecap="round" /><path d="M17 21h8M21 17v8" stroke={S} strokeWidth="3" strokeLinecap="round" /></>,
  code: <><rect x="4" y="7" width="40" height="34" rx="7" fill={N} /><path d="m19 18-7 6 7 6M29 18l7 6-7 6" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M26 15 22 33" stroke={S} strokeWidth="3.6" strokeLinecap="round" /></>,
  chart: <><rect x="5" y="26" width="9" height="16" rx="3" fill={N} /><rect x="19.5" y="17" width="9" height="25" rx="3" fill={N} /><rect x="34" y="8" width="9" height="34" rx="3" fill={S} /><path d="m6 18 12-8 9 4 14-9" fill="none" stroke={S} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></>,
  pin: <><path d="M24 3C14.6 3 8 9.8 8 18.5 8 30 24 45 24 45s16-15 16-26.5C40 9.8 33.4 3 24 3Z" fill={N} /><circle cx="24" cy="18.5" r="7.5" fill="#fff" /><circle cx="24" cy="18.5" r="3.6" fill={S} /></>,
  heart: <><path d="M24 43S5 32 5 17.5A9.5 9.5 0 0 1 24 13a9.5 9.5 0 0 1 19 4.5C43 32 24 43 24 43Z" fill={N} /><path d="M12 19.5c0-3 2.2-5.2 5-5.2" stroke={S} strokeWidth="3.4" strokeLinecap="round" fill="none" /><path d="M14 28l6 5M24 36l-1-1" stroke={S} strokeWidth="3" strokeLinecap="round" /></>,
  chat: <><path d="M9 6h30a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5H24l-9 8v-8H9a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z" fill={N} /><circle cx="15" cy="20" r="2.8" fill={S} /><circle cx="24" cy="20" r="2.8" fill="#fff" /><circle cx="33" cy="20" r="2.8" fill={S} /></>,
};

export default function DuoIcon({ name, size = 40, className = '' }) {
  const a = art[name];
  if (!a) return <Icon name={name} size={size} className={className} />;
  return <svg className={`duo ${className}`.trim()} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">{a}</svg>;
}
