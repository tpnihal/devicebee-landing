import { serviceList } from '../components/content.js';
import { SITE_URL } from '../components/data.js';

export const dynamic = 'force-static';

export default function sitemap() {
  const paths = ['/', '/services/', '/projects/', ...serviceList.map((s) => `/services/${s.slug}/`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.8 }));
}
