import { SITE_URL } from '@/lib/site';

export const viewport = { width: 'device-width', initialScale: 1 };

// Per-page title, description and social tags come from the CMS (see generateMetadata in each page).
export const metadata = { metadataBase: new URL(SITE_URL), applicationName: 'ABCreative' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Font – identical to the original (Google Fonts, Poppins 300–700) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        {/* Same stylesheets, same order as the original. Served as static files (not bundled) so the
            browser receives the exact original CSS – bundling re-minifies Bootstrap's percentages. */}
        <link href="/css/bootstrap-5.3.3.min.css" rel="stylesheet" />
        <link href="/css/style.css" rel="stylesheet" />
        {/* Styles for the new CMS section types only (text / image + text / cards) – no effect on existing sections. */}
        <link href="/css/cms.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
