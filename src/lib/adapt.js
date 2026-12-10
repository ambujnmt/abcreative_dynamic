/**
 * Maps the Laravel API JSON to the props the existing components use.
 * (Keeps the components unchanged where possible.)
 */
const url = (media) => media?.url ?? '';

export const adaptProjects = (projects = []) =>
  projects.map((p) => ({
    id: p.slug,
    category: p.category,
    vimeoId: p.vimeo_id,
    image: url(p.image),
    alt: p.alt ?? '',
    title: p.title,
    description: p.description,
  }));

export const adaptCategories = (categories = []) => categories.map((c) => ({ id: c.slug, label: c.name }));

export const adaptClients = (clients = []) => clients.map((c) => ({ id: c.id, name: c.name, logo: url(c.logo) }));

export const adaptServices = (services = []) =>
  services.map((s) => ({ id: s.slug, image: url(s.image), link: s.url, title: s.title, description: s.description }));

export const adaptTestimonials = (items = []) =>
  items.map((t) => ({ id: t.id, name: t.name, role: t.role ?? '', image: url(t.image), quote: t.quote }));

/** Site settings in the shape the header, footer and contact section use. */
export function adaptSettings(site) {
  const s = site.settings;
  return {
    siteName: s.site_name,
    siteUrl: s.site_url,
    logo: url(s.logo),
    footerLogo: url(s.footer_logo) || url(s.logo),
    contact: { email: s.contact_email ?? '', phone: s.contact_phone ?? '' },
    socialLinks: (site.social_links ?? []).map((l) => ({ label: l.label, url: l.url })),
    copyright: s.copyright ?? '',
    defaultDescription: s.default_meta_description ?? '',
    titleSuffix: s.title_suffix ?? '',
    defaultOgImage: url(s.default_og_image),
    robotsIndex: s.robots_index !== false,
    country: s.organization_country || undefined,
  };
}

/** Text of a localized field in the default language (server-side: metadata, JSON-LD). */
export const en = (v, fallback = '') => (v && (v.en || Object.values(v)[0])) || fallback;
