import { pageMeta } from '../../../components/seo.js';
import { BlogPost } from '../../../components/InfoPages.jsx';
import { posts } from '../../../components/blogData.js';
import { SITE_URL } from '../../../components/data.js';

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return pageMeta({ title: `${p.title} | DeviceApps`, description: p.desc, path: `/blog/${slug}/`, type: 'article' });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: p.title, description: p.desc, datePublished: new Date(p.date).toISOString().slice(0, 10), author: { '@type': 'Organization', name: 'DeviceApps Technologies' }, publisher: { '@type': 'Organization', name: 'DeviceApps Technologies' }, mainEntityOfPage: `${SITE_URL}/blog/${slug}/` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
      { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/blog/${slug}/` } ] } ] };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><BlogPost slug={slug} /></>);
}
