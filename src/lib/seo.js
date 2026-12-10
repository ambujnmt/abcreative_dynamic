import { adaptSettings, en } from './adapt';
import { SITE_URL } from './site';

/** Next.js metadata for a page from the CMS (meta title/description per page, defaults from SEO settings). */
export function pageMetadata(site, page) {
  const s = adaptSettings(site);
  const seo = page.seo ?? {};
  const title = en(seo.meta_title) || `${en(page.title)}${s.titleSuffix}`;
  const description = en(seo.meta_description) || s.defaultDescription;
  const image = seo.og_image?.url || s.defaultOgImage;
  const index = s.robotsIndex && seo.robots_index !== false;
  const keywords = en(seo.meta_keywords);
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: page.path },
    robots: { index, follow: index },
    openGraph: {
      type: 'website',
      url: page.path,
      siteName: s.siteName,
      title,
      description,
      locale: 'en_GB',
      alternateLocale: (site.languages ?? []).filter((l) => !l.is_default).map((l) => `${l.code}_${l.code.toUpperCase()}`),
      ...(image ? { images: [{ url: image, alt: title }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image] } : {}) },
  };
}

/** schema.org Organization (structured data for search engines). */
export function organizationJsonLd(site, page) {
  const s = adaptSettings(site);
  const services = page.sections.find((x) => x.type === 'services')?.data?.services ?? [];
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: s.siteName,
    url: SITE_URL,
    logo: s.logo,
    email: s.contact.email,
    description: en(page.seo?.meta_description) || s.defaultDescription,
    ...(s.country ? { address: { '@type': 'PostalAddress', addressCountry: s.country } } : {}),
    sameAs: s.socialLinks.map((l) => l.url),
    ...(services.length ? { makesOffer: services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: en(x.title) } })) } : {}),
  };
}

export const jsonLdScript = (data) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
