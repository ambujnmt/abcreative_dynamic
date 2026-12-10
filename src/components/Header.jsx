'use client';

import { useEffect, useRef } from 'react';
import { loadBootstrap } from '@/lib/bootstrap';
import { L, useLang } from './LanguageProvider';

/**
 * Navigation bar. Links: admin → Navigation menus → "Header navigation".
 * The link of the current page gets the "active" class (on the homepage: Home, as in the original).
 */
export default function Header({ settings, items = [], currentPath = '/' }) {
  const { lang, setLang, languages } = useLang();
  const menuRef = useRef(null);

  // Loads Bootstrap JS (collapse toggler, modal, carousel data API) for the whole page.
  useEffect(() => {
    loadBootstrap();
  }, []);

  /* Close the mobile menu after a click (original main.js step 5) */
  const closeMenu = async () => {
    const { Collapse } = await loadBootstrap();
    if (menuRef.current) Collapse.getInstance(menuRef.current)?.hide();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-menu sticky-top">
      <div className="container">
        <a className="navbar-brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={settings.logo} alt={settings.siteName} className="logo" width={260} height={52} />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Open menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav" ref={menuRef}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 py-3 py-lg-0">
            {items.map((item) =>
              item.children?.length ? (
                <li className="nav-item dropdown" key={item.id}>
                  <a className={`nav-link dropdown-toggle${item.url === currentPath ? ' active' : ''}`} href={item.url} role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <L v={item.label} />
                  </a>
                  <ul className="dropdown-menu">
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <a className="dropdown-item" href={child.url} target={child.target === '_blank' ? '_blank' : undefined} rel={child.target === '_blank' ? 'noopener' : undefined} onClick={closeMenu}>
                          <L v={child.label} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={item.id}>
                  <a
                    className={`nav-link${item.url === currentPath ? ' active' : ''}`}
                    href={item.url}
                    target={item.target === '_blank' ? '_blank' : undefined}
                    rel={item.target === '_blank' ? 'noopener' : undefined}
                    onClick={closeMenu}
                  >
                    <L v={item.label} />
                  </a>
                </li>
              ),
            )}
            <li className="nav-item">
              <div className="btn-group btn-group-sm" role="group" aria-label="Language">
                {languages.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`btn btn-outline-light${lang === code ? ' active' : ''}`}
                    data-lang={code}
                    onClick={() => setLang(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
