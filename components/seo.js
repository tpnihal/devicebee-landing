// Per-page metadata: unique title, description, canonical, Open Graph and Twitter tags.
export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'DeviceApps', title, description, url: path, images: ['/deviceapps-logo.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
