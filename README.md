# Cryndal

Brand home for the Cryndal Android app family.

- **Site:** https://cryndal.xyz/
- **Apps:** Cryndal Browser, Cryndal Tube, Cryndal Files, Cryndal PDF
- **Contact:** contact.cryndal@gmail.com

This repository only holds the landing site. Each app keeps its own repository.

| App | Repo |
| --- | --- |
| Cryndal Browser | https://github.com/cryndal-software/cryndal-browser |
| Cryndal Tube | https://github.com/cryndal-software/skyble-tube |
| Cryndal Files | https://github.com/cryndal-software/cryndal-files |
| Cryndal PDF | https://github.com/cryndal-software/cryndal-pdf |

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, app cards, how it is built, install steps, FAQ |
| `browser.html` | Cryndal Browser: download box, screenshots, full feature list, requirements |
| `tube.html` | Cryndal Tube: features, install, intent API, licence |
| `files.html` | Cryndal Files: download box, screenshots, transfer modes, notes |
| `pdf.html` | Cryndal PDF: download box, screenshots, features, requirements |
| `about.html` | Story, rules the apps follow, how they are built |
| `privacy.html` | Site and app privacy, in plain words |
| `report.html` | Bug report form: pick an app, describe it, attach a file, leave an email |
| `thanks.html` | Shown after a report is sent (`noindex`) |
| `404.html` | Not-found page (Cloudflare serves this automatically) |

## Files

- `assets/style.css` — the whole design. One file, no framework, no build step.
- `assets/logo.png` — brand mark, 512 px, transparent background.
- `assets/icon-192.png`, `assets/icon-512.png`, `assets/apple-touch-icon.png`, `favicon.ico` — site icons.
- `assets/browser-icon.png`, `assets/tube-icon.png`, `assets/files-icon.png`, `assets/pdf-icon.png` — app icons.
- `assets/shots/1-4.png` — Cryndal Browser screenshots.
- `assets/shots/files-1-5.png` — Cryndal Files screenshots.
- `assets/shots/pdf-1-4.png` — Cryndal PDF screenshots.
- `robots.txt`, `sitemap.xml` — update the sitemap `lastmod` when a page changes.

## SEO

Every page keeps, in its `<head>`:

- a unique `<title>` and `<meta name="description">`
- a canonical URL, `robots` and the Search Console verification tag
- Open Graph and Twitter card tags, with an `og:image:alt`
- JSON-LD: `Organization` + `WebSite` + `SoftwareApplication` on the home page,
  `SoftwareApplication` + `BreadcrumbList` on each app page, and `FAQPage` on the
  home page. Keep the JSON valid (no trailing commas) when editing.

## Editing

No build. Edit a file, commit, push to `main`, and Cloudflare Pages deploys it.
The `skyble-software/skyble` repository is the Pages source for
https://cryndal.xyz/.