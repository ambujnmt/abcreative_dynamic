# ABCreative – Migration Checklist (static HTML → static Next.js, JavaScript)

Status: **all items migrated and verified** (9 Dec 2026). Frontend only: no backend, API, database or admin panel.

## 1. Source inventory (`abcreative_1.zip`)

| File | Role | Migrated to |
|---|---|---|
| `index.html` (643 lines) | The whole site: one page, 10 sections + lightbox | `src/app/page.jsx` + `src/components/*.jsx` |
| `css/style.css` | Custom styles on Bootstrap 5.3.3 | `public/css/style.css` (unchanged, byte for byte) |
| Bootstrap 5.3.3 CSS/JS (CDN) | Framework | `public/css/bootstrap-5.3.3.min.css`, `bootstrap` npm package (JS) |
| `js/i18n.js` | EN/NL texts | `src/data/translations.json` + texts inside the content JSON files |
| `js/main.js` | Language switch, gallery, lightbox, logo slider, menu | React components (see README) |
| `images/` (55 files) | All images | `public/images/` (unchanged) |
| Google Fonts Poppins 300–700 | Font | Same `<link>` in `layout.jsx` |
| `.vscode/settings.json` | Editor setting | not needed |

The original has **one page**. All other menu/footer links point to `#` and are kept that way.

## 2. Sections and features

| # | Section / feature | Component | Status |
|---|---|---|---|
| 1 | `<head>`: title, description, viewport (+ canonical, Open Graph, Twitter, JSON-LD, robots.txt, sitemap.xml) | `layout.jsx`, `page.jsx`, `robots.js`, `sitemap.js` | ✅ |
| 2 | Sticky navbar, logo, 5 links, mobile collapse | `Header.jsx` | ✅ |
| 3 | EN/NL switch, saved as `abc-lang` in localStorage, `<html lang>` | `LanguageProvider.jsx` | ✅ |
| 4 | Mobile menu closes after a link click | `Header.jsx` | ✅ |
| 5 | Hero: autoplay muted looping video, poster, overlay, CTA | `Hero.jsx`, `HeroVideo.jsx` | ✅ |
| 6 | Client logo strip, animated left/right, pauses on hover, recalculated on resize | `ClientLogos.jsx` | ✅ |
| 7 | Gallery filters All / Ports / Products / Large-Scale | `WorkGallery.jsx` | ✅ |
| 8 | 20 portfolio items, badges, play buttons, hover zoom | `WorkGallery.jsx` | ✅ |
| 9 | Show more (9 at a time), resets on filter change | `WorkGallery.jsx` | ✅ |
| 10 | Lightbox: image / Vimeo autoplay, prev/next, ←/→, wrap-around, caption (n / N), video stops on close | `WorkGallery.jsx` | ✅ |
| 11 | What we do (4 cards) | `Services.jsx` | ✅ |
| 12 | Specialised services (5 cards) | `SpecialisedServices.jsx` | ✅ |
| 13 | Next steps | `NextSteps.jsx` | ✅ |
| 14 | Testimonials carousel, 5 slides × 2, 8 s autoplay, prev/next | `Testimonials.jsx` | ✅ |
| 15 | Contact details + social links | `Contact.jsx` | ✅ |
| 16 | Contact form: same UI, frontend validation, spam trap, no backend | `ContactForm.jsx` | ✅ |
| 17 | Footer | `Footer.jsx` | ✅ |
| 18 | All EN/NL texts | `src/data/*.json` | ✅ |
| 19 | Responsive (Bootstrap breakpoints, 1260 px container) | original CSS | ✅ |

## 3. Removed (as requested)

Express backend, REST API, MongoDB/Mongoose, API key auth, database/seed scripts, Docker files,
nginx/PM2 configs for the API, ISR/revalidation route, TypeScript (all files are `.js`/`.jsx`, no
`tsconfig.json`, no TypeScript packages).

## 4. Verification results

The original and the exported static site (`out/`, served by a plain static file server) were run side
by side in headless Chrome.

| Check | Result |
|---|---|
| Full-page pixel diff, 1440 px | 0 differing pixels (page height 5318 px on both) |
| Full-page pixel diff, 768 px | 0 differing pixels (7432 px) |
| Full-page pixel diff, 390 px | 0 differing pixels (10844 px) |
| Full-page pixel diff in Dutch | 0 differing pixels |
| Language switch, `<html lang>`, saved choice kept after reload | identical |
| Filters: All 9 (+Show more), Ports 8, Products 5, Large-Scale 7 | identical |
| Show more 9 → 18 → 20, then button hidden | identical |
| Lightbox: Vimeo URL, image items, captions, buttons, arrow keys, wrap-around, cleared on close | identical |
| Carousel: buttons, autoplay after 8 s | identical |
| Mobile menu: opens, closes after a link click | identical |
| Logo slider timing (35 s at 1440 px) | identical |
| All 59 links: targets, texts, `target` | identical |
| JavaScript console errors | none |
| Form: empty submit blocked by the browser | ✅ |
| Form: frontend validation, per-field messages in EN and NL, error clears while typing | ✅ |
| Form: valid → e-mail program opens with subject + message + name/e-mail prefilled | ✅ |
| Form: spam trap filled → nothing happens | ✅ |
| Form: no network requests at all (no API) | ✅ |
| `next build` static export, 404.html, robots.txt, sitemap.xml, canonical, JSON-LD | ✅ |

Differences that are not visible: image URLs are root-relative (`/images/…`) instead of relative
(`images/…`), and the lightbox caption is cleared when the lightbox closes (the original left the
old, invisible caption in the page). The only visible addition is the note under the contact form
after submitting.
