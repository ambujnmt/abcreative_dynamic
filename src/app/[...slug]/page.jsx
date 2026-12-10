import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import SectionRenderer from '@/components/SectionRenderer';
import { adaptSettings } from '@/lib/adapt';
import { getPage, getPages, getSite } from '@/lib/api';
import { pageMetadata } from '@/lib/seo';

/**
 * Every page created in the admin panel (Pages → New page) is served here at /{slug}.
 * Published pages are pre-rendered at build time; pages published later are rendered on
 * first visit and cached – no new frontend code or deployment needed.
 */
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const pages = await getPages();
    return pages.filter((p) => !p.is_homepage).map((p) => ({ slug: p.slug.split('/') }));
  } catch {
    return []; // API not reachable during the build: pages are rendered on first request instead
  }
}

const slugOf = async (params) => (await params).slug.join('/');

export async function generateMetadata({ params }) {
  const slug = await slugOf(params);
  const [site, page] = await Promise.all([getSite(), getPage(slug)]);
  if (!page || page.is_homepage) return {};
  return pageMetadata(site, page);
}

export default async function CmsPage({ params }) {
  const slug = await slugOf(params);
  const [site, page] = await Promise.all([getSite(), getPage(slug)]);
  if (!page || page.is_homepage) notFound(); // the homepage lives at "/"
  return (
    <PageShell site={site} currentPath={page.path}>
      <SectionRenderer sections={page.sections} settings={adaptSettings(site)} />
    </PageShell>
  );
}
