'use client';

import { useEffect, useRef, useState } from 'react';
import { loadBootstrap } from '@/lib/bootstrap';
import { L, useLang } from './LanguageProvider';

/**
 * Menu item with sub-items (e.g. "Specialised services"): the custom dropdown of the new design.
 * Desktop: opens on hover or click, closes when the mouse leaves. Mobile: opens/closes on tap inside the
 * collapsed menu. A click outside or closing the mobile menu closes it too.
 */
function NavDropdown({ item, menuRef, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const outside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const nav = menuRef.current;
    const close = () => setOpen(false);
    document.addEventListener('click', outside);
    nav?.addEventListener('hidden.bs.collapse', close);
    return () => {
      document.removeEventListener('click', outside);
      nav?.removeEventListener('hidden.bs.collapse', close);
    };
  }, [menuRef]);

  return (
    <li
      className={`nav-item custom-dropdown${open ? ' open' : ''}`}
      ref={ref}
      onMouseLeave={() => {
        if (window.innerWidth >= 992) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nav-link custom-dropdown-toggle"
        aria-expanded={open ? 'true' : 'false'}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((o) => !o);
        }}
      >
        <L v={item.label} /> <span className="dropdown-arrow">▼</span>
      </button>
      <ul className="custom-dropdown-menu">
        {item.children.map((child) => (
          <li key={child.id}>
            <a
              href={child.url}
              target={child.target === '_blank' ? '_blank' : undefined}
              rel={child.target === '_blank' ? 'noopener' : undefined}
              onClick={() => {
                setOpen(false);
                onNavigate();
              }}
            >
              <L v={child.label} />
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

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
                <NavDropdown key={item.id} item={item} menuRef={menuRef} onNavigate={closeMenu} />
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
