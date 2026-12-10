import { getSite } from '@/lib/api';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

/** SEO settings → "Allow search engines" switches the whole site to noindex (e.g. for staging). */
export default async function robots() {
  let index = true;
  try {
    index = (await getSite()).settings.robots_index !== false;
  } catch {
    /* keep the default */
  }
  return {
    rules: [index ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
