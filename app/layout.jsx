import './globals.css';
import { jsonld } from '../components/jsonld.js';
import { SITE_URL } from '../components/data.js';

const title = 'Mobile App Development Company in Dubai, UAE | DeviceBee';
const defaultTitle = title;
const description = 'Mobile app development company in Dubai and Abu Dhabi. iOS, Android, Flutter, AI and web apps for UAE businesses. 700+ projects, 13+ years.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: '%s' },
  description,
  // Demo on a temporary domain: keep it out of search engines. Remove before going live.
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  openGraph: {
    type: 'website',
    siteName: 'DeviceBee',
    title,
    description: 'iOS, Android, cross-platform and web apps built by a local Dubai team. 700+ projects delivered for 150+ clients.',
    url: '/',
    images: ['/devicebee-logo.png'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#272780' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap" />
        <link rel="preload" as="image" href="/devicebee-logo.png" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
