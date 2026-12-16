import { pageMeta } from '../../../components/seo.js';
import { ServiceDetail } from '../../../components/ServicePage.jsx';
import { allServices } from '../../../components/content.js';
import { SITE_URL } from '../../../components/data.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = allServices.find((x) => x.slug === slug);
  return pageMeta({ title: s.seo, description: s.desc, path: `/services/${slug}/` });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = allServices.find((x) => x.slug === slug);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: s.title, serviceType: s.title, description: s.desc, areaServed: ['Dubai', 'Abu Dhabi', 'United Arab Emirates'], provider: { '@type': 'Organization', name: 'DeviceApps Technologies', url: SITE_URL } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
        { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE_URL}/services/${slug}/` },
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
