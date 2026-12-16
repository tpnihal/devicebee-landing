import App from '../components/App.jsx';
import { jsonld } from '../components/jsonld.js';

export const metadata = { alternates: { canonical: '/' }, openGraph: { type: 'website', siteName: 'DeviceApps', title: 'Mobile App Development Company in Dubai, UAE | DeviceApps', description: 'iOS, Android, cross-platform and AI apps built by a local Dubai and Abu Dhabi team. 700+ projects delivered for 150+ clients.', url: '/', images: ['/deviceapps-logo.png'] } };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <App />
    </>
  );
}
