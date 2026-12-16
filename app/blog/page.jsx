import { pageMeta } from '../../components/seo.js';
import { BlogIndex } from '../../components/InfoPages.jsx';
import { SITE_URL } from '../../components/data.js';

export const metadata = pageMeta({
  title: 'App Development Blog: Guides for Dubai & Abu Dhabi | DeviceApps',
  description: 'Guides on mobile app development, MVPs and AI for businesses in Dubai, Abu Dhabi and the UAE, written by the DeviceApps team.',
  path: '/blog/',
});

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` } ] };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><BlogIndex /></>);
}
