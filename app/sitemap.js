import { allServices } from '../components/content.js';
import { locationList } from '../components/locations.jsx';
import { posts } from '../components/blogData.js';
import { SITE_URL } from '../components/data.js';

export const dynamic = 'force-static';

export default function sitemap() {
  const paths = ['/', '/services/', '/projects/', '/about/', '/contact/', '/blog/', '/legal/', ...posts.map((x) => `/blog/${x.slug}/`), ...allServices.map((s) => `/services/${s.slug}/`), ...locationList.map((s) => `/${s.slug}/`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.8 }));
}
