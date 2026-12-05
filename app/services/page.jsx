import { ServicesIndex } from '../../components/ServicePage.jsx';

export const metadata = {
  title: 'App Development Services in Dubai & the UAE | DeviceBee',
  description: 'Mobile app development, AI development, web and e-commerce services from a Dubai-based app development company serving Dubai, Abu Dhabi and the UAE.',
  alternates: { canonical: '/services/' },
};

export default function Page() {
  return <ServicesIndex />;
}
