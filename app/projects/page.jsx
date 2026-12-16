import { pageMeta } from '../../components/seo.js';
import ProjectsPage from '../../components/ProjectsPage.jsx';

export const metadata = pageMeta({
  title: 'Our Portfolio | Mobile Apps Built in the UAE | DeviceApps',
  description: 'Browse mobile apps, web platforms and AI products DeviceApps designed and built for brands in Dubai, Abu Dhabi and across the UAE.',
  path: '/projects/',
});

export default function Page() {
  return <ProjectsPage />;
}
