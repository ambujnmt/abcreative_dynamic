import { getPages } from '@/lib/api';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

/** All published pages from the CMS (Pages → "Include in sitemap.xml"). */
export default async function sitemap() {
  try {
    const pages = await getPages();
    return pages
      .filter((p) => p.in_sitemap)
      .map((p) => ({
        url: `${SITE_URL}${p.path === '/' ? '/' : p.path}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
        changeFrequency: 'monthly',
        priority: p.is_homepage ? 1 : 0.7,
      }));
  } catch {
    return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
  }
}
