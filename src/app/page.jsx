import PageShell from '@/components/PageShell';
import SectionRenderer from '@/components/SectionRenderer';
import { adaptSettings } from '@/lib/adapt';
import { getHomePage, getSite } from '@/lib/api';
import { jsonLdScript, organizationJsonLd, pageMetadata } from '@/lib/seo';

// Rendered from the Laravel API and cached; refreshed instantly when the admin saves (see /api/revalidate).
export const revalidate = 60;

export async function generateMetadata() {
  const [site, page] = await Promise.all([getSite(), getHomePage()]);
  return pageMetadata(site, page);
}

export default async function HomePage() {
  const [site, page] = await Promise.all([getSite(), getHomePage()]);
  return (
    <PageShell site={site} currentPath="/">
      <SectionRenderer sections={page.sections} settings={adaptSettings(site)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd(site, page))} />
    </PageShell>
  );
}


