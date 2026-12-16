import { pageMeta } from '../../components/seo.js';
import LegalPage from '../../components/LegalPage.jsx';
import { SITE_URL } from '../../components/data.js';

export const metadata = pageMeta({
  title: 'Terms & Conditions and Privacy Policy | DeviceApps',
  description: 'DeviceApps Terms & Conditions and Privacy Policy: how we work with clients, protect your data and handle ownership of your app, website or AI project in the UAE.',
  path: '/legal/',
});

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Terms & Conditions and Privacy Policy', url: `${SITE_URL}/legal/` };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><LegalPage /></>);
}
