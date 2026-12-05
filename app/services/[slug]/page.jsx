import { ServiceDetail } from '../../../components/ServicePage.jsx';
import { serviceList, serviceFaqs } from '../../../components/content.js';
import { SITE_URL } from '../../../components/data.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = serviceList.find((x) => x.slug === slug);
  return {
    title: s.seo,
    description: `${s.lead.split('. ')[0]}. ${s.title} in Dubai, Abu Dhabi and across the UAE.`.slice(0, 160),
    alternates: { canonical: `/services/${slug}/` },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = serviceList.find((x) => x.slug === slug);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: s.title, serviceType: s.title, description: s.lead, areaServed: ['Dubai', 'Abu Dhabi', 'United Arab Emirates'], provider: { '@type': 'Organization', name: 'DeviceBee Technologies', url: SITE_URL } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
        { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE_URL}/services/${slug}/` },
      ] },
      { '@type': 'FAQPage', mainEntity: serviceFaqs(s.title).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ServiceDetail slug={slug} />
    </>
  );
}
