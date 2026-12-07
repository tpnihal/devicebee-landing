import './globals.css';
import { Sora, Plus_Jakarta_Sans } from 'next/font/google';

const sora = Sora({ subsets: ['latin'], weight: ['500','600','700','800'], display: 'swap', variable: '--f-sora' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400','500','600','700','800'], display: 'swap', variable: '--f-jak' });
import { SITE_URL } from '../components/data.js';

const title = 'Mobile App Development Company in Dubai, UAE | DeviceApps';
const defaultTitle = title;
const description = 'DeviceApps is a mobile app development company in Dubai and Abu Dhabi. We build iOS, Android, Flutter and AI apps for businesses across the UAE. 700+ projects, 13+ years.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: '%s' },
  description,
  // Demo on a temporary domain: keep it out of search engines. Remove before going live.
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: 'DeviceApps',
    title,
    description: 'iOS, Android, cross-platform and web apps built by a local Dubai team. 700+ projects delivered for 150+ clients.',
    url: '/',
    images: ['/deviceapps-logo.png'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#272780' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/deviceapps-logo.png" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
