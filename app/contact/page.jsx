import { pageMeta } from '../../components/seo.js';
import { ContactPage } from '../../components/ContactPage.jsx';
import { SITE_URL, PHONE } from '../../components/data.js';

export const metadata = pageMeta({
  title: 'Contact DeviceApps | Get a Free App Quote in Dubai',
  description: 'Talk to DeviceApps in Dubai. Call, WhatsApp or send your idea for a free estimate on mobile, web or AI app development in the UAE.',
  path: '/contact/',
});

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ContactPage', name: 'Contact DeviceApps', url: `${SITE_URL}/contact/` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact/` } ] } ] };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><ContactPage /></>);
}
