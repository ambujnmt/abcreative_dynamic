/**
 * Laravel API client (server side). All website content comes from the Laravel backend
 * (MySQL) – nothing is hard-coded in the frontend any more.
 *
 * Caching: responses are cached by Next.js and refreshed
 *  - immediately when the admin panel saves something (Laravel calls /api/revalidate), and
 *  - at the latest every REVALIDATE_SECONDS as a safety net.
 */
const API_URL = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');
export const CMS_TAG = 'cms';
export const REVALIDATE_SECONDS = 60;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function get(path) {
  const res = await fetch(`${API_URL}/api/v1${path}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: REVALIDATE_SECONDS, tags: [CMS_TAG] },
  });
  if (!res.ok) throw new ApiError(res.status, `API ${path} responded ${res.status}`);
  return (await res.json()).data;
}

/** Header, footer, settings, languages, interface texts. */
export const getSite = () => get('/site');

/** Published homepage with its sections. */
export const getHomePage = () => get('/pages/home');

/** Published page by slug (null when it does not exist). */
export async function getPage(slug) {
  try {
    return await get(`/pages/${slug.split('/').map(encodeURIComponent).join('/')}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

/** All published pages (sitemap, static generation). */
export const getPages = () => get('/pages');
