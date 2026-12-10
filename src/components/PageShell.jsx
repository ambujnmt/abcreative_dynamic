import { adaptServices, adaptSettings } from '@/lib/adapt';
import Footer from './Footer';
import Header from './Header';
import { LanguageProvider } from './LanguageProvider';

/** Header + content + footer, with the language switch – shared by every page. */
export default function PageShell({ site, currentPath, children }) {
  const settings = adaptSettings(site);
  return (
    <LanguageProvider translations={site.translations} languages={site.languages}>
      <Header settings={settings} items={site.menus?.header ?? []} currentPath={currentPath} />
      {children}
      <Footer
        settings={settings}
        pagesMenu={site.menus?.footer_pages ?? []}
        legalMenu={site.menus?.footer_legal ?? []}
        specialised={adaptServices(site.footer_services)}
      />
    </LanguageProvider>
  );
}
