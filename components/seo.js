// Builds one complete metadata object per page so title, description, canonical,
// Open Graph and Twitter tags are all page-specific (nothing is inherited from the home page).
export function pageMeta({ title, description, path, type = 'website' }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: 'DeviceApps', title, description, url: path, images: ['/deviceapps-logo.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
