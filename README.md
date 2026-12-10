# ABCreative website – static Next.js (JavaScript)

The original static ABCreative site (`index.html` + Bootstrap 5), rebuilt as a **static Next.js site**:

* Next.js 16 (App Router) · React 19 · **plain JavaScript (no TypeScript)** · HTML5 · CSS3
* **No backend, no API, no database, no admin panel.** `npm run build` produces plain HTML/CSS/JS files.
* All content lives in **local JSON files** (`src/data/`).
* English / Dutch switching runs in the browser, exactly like the original (choice saved in `localStorage`).
* The design is unchanged: compared with the original at 1440 px, 768 px and 390 px, in English and Dutch,
  the pages match **pixel for pixel** (0 differing pixels). See `MIGRATION_CHECKLIST.md`.

---

## Getting started

Requirements: Node.js 20 or newer (only needed to develop and build, not on the web server).

```bash
npm install
npm run dev        # development server → http://localhost:3000
```

## Building the website

```bash
npm run build      # writes the finished website to the out/ folder
npm run preview    # optional: view out/ locally at http://localhost:3000
```

`out/` contains everything: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `css/`, `images/`, `_next/`.

The public address used in the canonical URL, Open Graph tags, `sitemap.xml` and `robots.txt` defaults to
`https://abcreative.nl`. To build for another address (e.g. a staging site):

```bash
SITE_URL=https://staging.example.com npm run build
```

## Deployment

Upload the **contents of `out/`** to any web server or static host: the existing VPS (nginx/Apache),
cPanel/FTP hosting, Netlify, Vercel, Cloudflare Pages, GitHub Pages and so on. No Node.js is needed on the server.

Example nginx server block:

```nginx
server {
    listen 443 ssl http2;
    server_name abcreative.nl;
    root /var/www/abcreative/out;

    ssl_certificate     /etc/letsencrypt/live/abcreative.nl/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/abcreative.nl/privkey.pem;

    location / { try_files $uri $uri.html $uri/ =404; }
    error_page 404 /404.html;

    location ~* ^/(_next/static|images|css)/ { expires 30d; add_header Cache-Control "public"; }
    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
```

For Apache/cPanel hosting, add `ErrorDocument 404 /404.html` to `.htaccess`.

---

## Project structure

```
├── public/
│   ├── css/
│   │   ├── bootstrap-5.3.3.min.css   Bootstrap 5.3.3 (same version as the original CDN link)
│   │   └── style.css                 the original style.css, unchanged
│   └── images/                       all 55 original images
├── src/
│   ├── app/
│   │   ├── layout.jsx                <head>: fonts, stylesheets, SEO metadata
│   │   ├── page.jsx                  homepage (all sections) + JSON-LD
│   │   ├── not-found.jsx             404 page
│   │   ├── robots.js / sitemap.js
│   ├── components/                   one component per section of the original page
│   ├── data/                         ← ALL WEBSITE CONTENT (JSON)
│   └── lib/
│       ├── content.js                loads the JSON files
│       ├── bootstrap.js              loads Bootstrap's JavaScript in the browser
│       ├── languages.js              ['en', 'nl']
│       └── site.js                   public site URL
├── next.config.mjs                   output: 'export' (static site)
├── jsconfig.json                     "@/…" import alias
└── package.json
```

### Original → component

| Original (`index.html` / `main.js` / `i18n.js`) | Component |
|---|---|
| Navbar, mobile menu, EN/NL buttons, close menu after a click | `Header.jsx` |
| `i18n.js` + language switch | `LanguageProvider.jsx` (`<T k="…">` for UI texts, `<L v={…}>` for content) |
| Hero video | `Hero.jsx`, `HeroVideo.jsx` |
| Client logo strip (slides left, then right) | `ClientLogos.jsx` |
| Our work: filters, Show more (9 at a time), lightbox, ←/→ keys | `WorkGallery.jsx` |
| What we do | `Services.jsx` |
| Specialised services | `SpecialisedServices.jsx` |
| Next steps | `NextSteps.jsx` |
| Testimonials carousel (8 s) | `Testimonials.jsx` |
| Contact details + form | `Contact.jsx`, `ContactForm.jsx` |
| Footer | `Footer.jsx` |

---

## Editing content (`src/data/`)

| File | Contents |
|---|---|
| `settings.json` | Page title + meta description, logo, hero video + poster, e-mail, phone, social links, © line, link targets |
| `translations.json` | All interface texts, `{ "en": {…}, "nl": {…} }` (same keys in both) |
| `projects.json` | "Our work" items: `category`, `vimeoId` (or `null` for an image), `image`, `alt`, `title`, `description` |
| `categories.json` | Gallery filter buttons (Ports, Products, Large-Scale) |
| `clients.json` | Client logos |
| `services.json` | "What we do" cards |
| `specialised-services.json` | "Specialised services" cards (also listed in the footer) |
| `testimonials.json` | Client quotes (kept in their original language, as on the original site) |

Texts that differ per language are written as `{ "en": "Snow village", "nl": "Sneeuwdorp" }`.
The order in each file is the order on the page. New images go in `public/images/` and are referenced as
`"/images/file-name.jpg"`. After editing, run `npm run build` and upload `out/` again.

**Adding a portfolio item:** copy an object in `projects.json`, give it a unique `id`, set `category` to
`ports`, `products` or `large` (an `id` from `categories.json`), and set `vimeoId` to the Vimeo number for a
video or `null` for an image.

---

## Contact form

The form keeps the original layout and fields (name, e-mail, message, hidden spam trap) and validates
in the browser:

1. The browser's own checks, as in the original (`required`, e-mail format).
2. Extra checks (name at least 2 characters, a valid e-mail address with a domain, message at least
   5 characters). Invalid fields are highlighted with a message in English or Dutch.

There is no backend, so after validation the **visitor's e-mail program opens** with a ready-to-send
message to the address in `settings.json` (`contact.email`). A note under the button tells the visitor
to press Send there, with a direct e-mail link as a fallback. Nothing is stored or sent by the website
itself, and no request leaves the page.

If you later want the form to send messages directly, change only `onSubmit` in
`src/components/ContactForm.jsx`, for example to post to a form service such as Formspree or Web3Forms.

---

## Notes

* **Links that were `#` in the original stay `#`**: Services, Specialised services and their five pages,
  "All services on one page", "See all on one page", the service cards, Privacy Policy and Terms.
  Those pages are not in the original ZIP. Their targets are in `settings.json` (`links`) and in each
  card's `link`.
* **Phone number:** the original shows the placeholder `[CONFIRM PHONE NUMBER]`, kept in `settings.json`.
  A real number automatically becomes a clickable `tel:` link.
* **Stylesheets** are served as static files in their original form. Next.js's CSS bundler re-minifies
  Bootstrap and rounds its grid widths, which shifts the layout by fractions of a pixel.
* The hero video (`https://abcreative.nl/assets/img/hero-vdo.mp4`), the Vimeo videos and the Poppins font
  (Google Fonts) load from the same places as in the original.
