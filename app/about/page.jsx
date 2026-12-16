import { pageMeta } from '../../components/seo.js';
import { AboutPage } from '../../components/InfoPages.jsx';
import { SITE_URL } from '../../components/data.js';

export const metadata = pageMeta({
  title: 'About DeviceApps | Mobile App Development Company in Dubai',
  description: 'About DeviceApps: a licensed Dubai mobile app development company with 13+ years, 700+ projects and clients across Dubai, Abu Dhabi and the UAE.',
  path: '/about/',
});

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', name: 'About DeviceApps', url: `${SITE_URL}/about/` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about/` } ] } ] };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><AboutPage /></>);
}
