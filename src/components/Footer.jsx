import { Fragment } from 'react';
import { L, T } from './LanguageProvider';

/**
 * Footer. Content: admin → Header & footer (logo, texts, copyright), Navigation menus
 * ("Footer – Pages", "Footer – bottom links"), Services (specialised list), Social links.
 */
export default function Footer({ settings, pagesMenu = [], legalMenu = [], specialised = [] }) {
  const target = (item) => (item.target === '_blank' ? { target: '_blank', rel: 'noopener' } : {});
  return (
    <footer className="bg-dark text-white-50 pt-5 pb-4 small">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={settings.footerLogo} alt={settings.siteName} width={200} height={40} />
            <p className="mt-3 mb-0 footer-pera">
              <T k="footer.text" />
            </p>
          </div>
          <div className="col-6 col-lg-2">
            <h4 className="h6 text-white">
              <T k="footer.pages" />
            </h4>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              {pagesMenu.map((item) => (
                <li key={item.id}>
                  <a href={item.url} className="link-light" {...target(item)}>
                    <L v={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h4 className="h6 text-white">
              <T k="footer.specialised" />
            </h4>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              {specialised.map((s) => (
                <li key={s.id}>
                  <a href={s.link} className="link-light">
                    <L v={s.title} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3">
            <h4 className="h6 text-white">
              <T k="footer.follow" />
            </h4>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              {settings.socialLinks.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className="link-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-top border-secondary mt-4 pt-3">
          {`${settings.copyright} · `}
          {legalMenu.map((item, i) => (
            <Fragment key={item.id}>
              {i > 0 && ' · '}
              <a href={item.url} className="link-light" {...target(item)}>
                <L v={item.label} />
              </a>
            </Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
}
