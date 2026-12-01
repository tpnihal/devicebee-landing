import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { faqs, PHONE } from './data.js';

export function render() {
  return renderToString(<App />);
}

export const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'DeviceBee Technologies',
      url: 'https://www.devicebee.com/',
      logo: 'https://www.devicebee.com/wp-content/uploads/2021/11/devicebee-logo.png',
      telephone: PHONE,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Office 817, Building 5, Al Manama St, Dubai Outsource City',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['Dubai', 'Abu Dhabi', 'United Arab Emirates'],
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
