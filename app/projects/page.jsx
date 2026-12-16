import { pageMeta } from '../../components/seo.js';
import ProjectsPage from '../../components/ProjectsPage.jsx';

export const metadata = pageMeta({
  title: 'Our Projects | Mobile App Development Company in Dubai | DeviceApps',
  description: 'Mobile apps, web platforms and AI products designed and built in Dubai by DeviceApps for brands across the UAE.',
  path: '/projects/',
});

export default function Page() {
  return <ProjectsPage />;
}
