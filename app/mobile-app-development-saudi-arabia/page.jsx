import { pageMeta } from '../../components/seo.js';
import { locationList } from '../../components/locations.jsx';
import { ServiceDetail } from '../../components/ServicePage.jsx';
import { SITE_URL } from '../../components/data.js';

const slug = 'mobile-app-development-saudi-arabia';
const s = locationList.find((x) => x.slug === slug);

export const metadata = pageMeta({ title: s.seo, description: s.desc, path: `/${slug}/` });

export default function Page() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: s.kw, serviceType: 'Mobile app development', description: s.desc, areaServed: s.crumb, provider: { '@type': 'Organization', name: 'DeviceApps Technologies', url: SITE_URL } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: s.crumb, item: `${SITE_URL}/${slug}/` },
      ] },
      { '@type': 'FAQPage', mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ServiceDetail slug={slug} />
    </>
  );
}
