# TAILLESS FOX — Software, Apps & Project Archive

Personal software and project archive by Rot (OldRot), published as a static site on Render:
**https://tailless-fox-archive.onrender.com**

## Projects

| Code | Project | Live |
|------|---------|------|
| TF-001 | İkinci His — Two-Person Compatibility Test | https://ikinci-his.onrender.com |
| TF-002 | Pano — Personal Nutrition Tracking Application | https://nutrition-pwa.onrender.com |
| TF-003 | Own Browser — Secure Focused Desktop Browser | — (development) |
| TF-004 | Arachne — Desktop Spider Pet | — (development) |
| TF-005 | Project Dusk Alpha | — (development) |
| TF-006 | OnTheRoad — Off-Road Vehicle Prototype | — (development) |
| TF-007 | Bottle Spin — Pass & Play Party Game | hidden on site (kept in archive data) |
| TF-008 | Billiards (8-Ball) — Play with Friends | [games/bilardo/](https://tailless-fox-archive.onrender.com/games/bilardo/) (+ `bilardo.apk`) |
| TF-009 | Russian Roulette Party — 3D Online (2-12 Players) | [games/rulet/](https://tailless-fox-archive.onrender.com/games/rulet/) |
| TF-010 | Zar Balot — Dice Party Game | [games/zar-balot/](https://tailless-fox-archive.onrender.com/games/zar-balot/) |

Games are under `games/` (Blender-modelled 3D assets in each game's `blender/` + `assets/`);
online rooms share the relay server in `games/bilardo/server/` (see `docs/MORNING.md` for deploy).
Night-shift history and verification results: `docs/NIGHT-LOG.md`.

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
render.yaml         Render Blueprint (build + security headers; keep CSP in sync with serve.py)
serve.py            Local dev server (same security headers as production)
games/
  bilardo/          TF-008 (Blender table, PWA + APK, relay server in server/)
  rulet/            TF-009 (Blender revolver, 2-12 players)
  zar-balot/        TF-010 (dice party game + Blender dice asset)
  sise/             TF-007 bottle asset only (entry hidden on site)
docs/
  MORNING.md        Morning account/deploy checklist (CSP paste, relay, Ko-fi wiring)
  NIGHT-LOG.md      Night-shift log: commits, bugs found/fixed, verification results
  itch-pages.md     Ready-to-paste itch.io page texts
  asset-pack/       Blender asset pack builder script + manifest
  ot-itch/          OT itch zip builder, export checklist, source-changes summary
  deadzone-props/   DEADZONE facility props production script + manifest
```

## Adding or updating a project

1. Add/edit the entry in `projects.json` (keep the EN/TR title, description and notes complete).
2. Keep the embedded fallback in `assets/app.js` (`FALLBACK_PROJECTS`) in sync with the same entry,
   then run `npm run build:js` so `assets/app.min.js` includes it.
3. Optionally add cover artwork to `assets/projects/` and reference it in the `image` field.
   Game entries may also set `url` (same-origin `games/.../` paths are allowed) and `downloadUrl` (e.g. APK).
4. Commit and push — Render auto-deploys.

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
  `connect-src 'self' ws: wss:` additionally allows the games' WebSocket connection
  to the user-configured relay server (`games/bilardo/server/`); keep the CSP strings
  in `render.yaml` and `serve.py` identical. See `docs/MORNING.md` for the paste-ready value.
- Local development: use `python serve.py` (blocks dot-paths such as `.git/`/`.env`,
  disables directory listing, sends the same security headers) instead of
  `python -m http.server`.
- Dependencies are pinned by `package-lock.json`; production builds use `npm ci`.
