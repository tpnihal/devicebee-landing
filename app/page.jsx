import App from '../components/App.jsx';
import { jsonld } from '../components/jsonld.js';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <App />
    </>
  );
}
