import { pageMeta } from '../../components/seo.js';
import { ServicesIndex } from '../../components/ServicePage.jsx';

export const metadata = pageMeta({
  title: 'App, Web & AI Development Services in Dubai | DeviceApps',
  description: 'Explore DeviceApps services in Dubai: iOS and Android apps, Flutter, web, e-commerce, enterprise software, AI, cloud and UI/UX design.',
  path: '/services/',
});

export default function Page() {
  return <ServicesIndex />;
}
