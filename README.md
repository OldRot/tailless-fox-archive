# TAILLESS FOX — Software, Apps & Project Archive

Personal software and project archive by Rot (OldRot), published as a static site on Render:
**https://tailless-fox-archive.onrender.com**

## Projects

| Code | Project | Live |
|------|---------|------|
| TF-001 | İkinci His — Two-Person Compatibility Test | https://ikinci-his.onrender.com |
| TF-002 | Pano — Personal Nutrition Tracking Application | https://nutrition-pwa.onrender.com |

## Structure

```
index.html          Page shell (loads assets/app.css + assets/app.js)
projects.json       Project data (edit this file to add/update projects)
assets/
  main.css          CSS source (Tailwind directives + custom theme)
  app.css           Generated, minified CSS (committed; no build step on Render)
  app.js            Application script (i18n EN/TR, filters, modal, deep links)
  theme-init.js     Pre-paint light/dark theme bootstrap
  projects/         Project cover artwork (SVG)
privacy.html        Privacy information (EN/TR)
404.html            Custom not-found page
sw.js               Service worker (offline cache)
profile.png/.webp   Site owner profile image (favicon, avatar, social preview)
```

## Adding or updating a project

1. Add/edit the entry in `projects.json` (keep the EN/TR title, description and notes complete).
2. Optionally add cover artwork to `assets/projects/` and reference it in the `image` field.
3. Commit and push — Render auto-deploys.

If `projects.json` cannot be loaded, the site falls back to the embedded copy in `assets/app.js`.

## CSS build

Tailwind is compiled locally and the output is committed, so Render needs no build step:

```bash
npm install
npm run build:css
```

## Notes

- Languages: English (default) / Türkçe, switched in the top bar; the choice is stored locally.
- Theme: light/dark toggle in the top bar; follows the operating system on first visit.
- Privacy: no cookies, no tracking — see `privacy.html`.
- Security headers (CSP, X-Frame-Options, etc.) are codified in `render.yaml`.
  If this service is not connected as a Render Blueprint, paste the same headers into
  the Render Dashboard under the service's **Headers** settings; Render does not read
  Netlify-style `_headers` files. CSP notes: scripts/fonts/images are same-origin only
  (fonts are self-hosted); `style-src-attr 'unsafe-inline'` remains because existing
  markup uses inline `style=` attributes, while inline `<style>` elements are blocked.
- Local development: use `python serve.py` (blocks dot-paths such as `.git/`/`.env`,
  disables directory listing, sends the same security headers) instead of
  `python -m http.server`.
- Dependencies are pinned by `package-lock.json`; production builds use `npm ci`.
