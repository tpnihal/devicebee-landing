import { faqs, PHONE, SITE_URL } from './data.js';

export const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'DeviceApps Technologies',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/deviceapps-logo.png`,
      telephone: PHONE,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Office 817, Building 5, Al Manama St, Dubai Outsource City',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['Dubai', 'Abu Dhabi', 'United Arab Emirates'],
      knowsAbout: ['Mobile app development', 'iOS app development', 'Android app development', 'AI development', 'Flutter', 'React Native'],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', bestRating: '5', reviewCount: '150' },
      sameAs: [
        'https://www.linkedin.com/company/devicebee',
        'https://www.instagram.com/devicebee/',
        'https://www.facebook.com/devicebee',
        'https://x.com/devicebee',
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};
