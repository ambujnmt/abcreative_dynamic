import PageShell from '@/components/PageShell';
import { getSite } from '@/lib/api';

export const metadata = { title: 'Page not found | ABCreative', robots: { index: false } };

const Body = () => (
  <section className="py-5">
    <div className="container py-lg-5 text-center">
      <h1 className="display-6 fw-bold">404</h1>
      <p className="text-secondary my-4">This page could not be found.</p>
      <a href="/" className="btn btn-primary px-4">
        ABCreative home
      </a>
    </div>
  </section>
);

/** 404 – uses the site's own header, footer and Bootstrap classes (no new styling). */
export default async function NotFound() {
  let site = null;
  try {
    site = await getSite();
  } catch {
    /* API unreachable: show the message without header/footer */
  }
  return site ? (
    <PageShell site={site} currentPath="">
      <Body />
    </PageShell>
  ) : (
    <Body />
  );
}
