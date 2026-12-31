# Luis Felipe Henao: personal site

The personal site of Luis Felipe Henao, Senior Data Engineer: a home page, project pages and a training dashboard. It is written in React and TypeScript and built with Vite. The home and project pages are in Spanish, English and French.

**Live:** https://felipeache.github.io (https://henao.me once the custom domain is active)

## Pages

| Address | Contents | Source |
|---|---|---|
| `/` | Home page | `web/src/pages/home/` |
| `/projects/*.html` | Deduplication, validation, customer identity delivery, retail point-of-sale ingestion, and the PDF Toolkit Android app (APK `assets/PdfToolkit-1.3.apk`; update the file name, MD5 and SHA-256 together for a new version) | `web/src/pages/project/`, one text file per project in `content/` |
| `/training.html` | Training dashboard | `web/src/pages/training/` |
| `/metro.html`, `/404.html` | Not migrated yet: plain HTML, published as they are | repository root |
| `CNAME` | Custom domain used by GitHub Pages (`henao.me`) | |

Every React page has one HTML file under `web/` (title and link preview tags), an entry in `web/src/entries/`, and uses the shared header and footer in `web/src/layout/`.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` checks the code (lint, types, tests) and writes the site to `dist/`; `npm run preview` serves that. `.github/workflows/deploy.yml` runs the same build and publishes `dist/` to GitHub Pages from `main`.

## Edit the content and styles

Page text lives in typed files, one entry per language (`en`, `es`, `fr`): `web/src/pages/home/content/` and `web/src/pages/project/content/`. The header's words are in `web/src/layout/strings.ts`. Styles shared by all pages are in `web/src/layout/base.css`; each page has its own CSS file beside it. Tailwind is used by the training page only.

To add a page, list its HTML file in `PAGES` in `scripts/legacy-files.js`.

## Themes and languages

- **Theme:** dark is the default. The button in the header switches to light mode, and the choice is saved in `localStorage` under `site-theme`.
- **Language:** the flags switch between Spanish, English, and French. The first visit uses the browser language, falling back to English. The choice is saved under `site-lang`.

## Private projects

The detail pages describe private work. Keep them at a high level, use only facts you have confirmed, and do not add repository links, internal names, bucket or project IDs, or customer and partner names.

## Analytics

The site uses [Umami Cloud](https://cloud.umami.is) via `https://cloud.umami.is/script.js` with website id `a1116ae4-e920-4ce0-a14b-6a8459cb377e`. Custom events go through `assets/analytics.js` (`siteTrack`).

What it records automatically:
- page views and unique visitors
- referrers (LinkedIn, Google, direct), countries, browsers, OS, and devices, in aggregate

Custom events (via `siteTrack`):
- time on page, as buckets (under 10 s, 10–60 s, 1–3 min, over 3 min), sent when the visitor leaves a page
- navigation paths, as `nav/<from> > <to>` when a visit comes from another page on the site
- entry pages, as `entry/<path>` when a visit has no referrer from the site (direct or external links)
- link clicks, as `click/<label>`: `linkedin`, `github`, `strava`, `email`, `cv-en`, `cv-es`, `cv-fr` (from the CV file name), `contact-button`, `project-deduplication`, `project-validation`, `project-customer-identity`, `project-retail-pos`, `training`, `back`, `section/<name>`, or `other`
- language switch: `click/lang-en` / `click/lang-es` / `click/lang-fr` (flag clicks only)
- theme toggle: `click/theme-light` / `click/theme-dark`
- Christmas toggle: `click/christmas-on` / `click/christmas-off`

CV downloads: `click/cv-xx` is sent as Umami event `cv-download` with data `{ language: "en" | "es" | "fr" }`, so the Events view shows which CV was downloaded. Middle-clicks on the CV button are counted too. A CV opened from a direct link to the PDF outside the site (for example a shared `https://henao.me/assets/CV_Luis_Felipe_Henao_EN.pdf`) cannot be counted, because analytics scripts only run on HTML pages.

What it does not record: names, email addresses, IP addresses, or anything that identifies a person. Each page loads the Umami script and `assets/analytics.js` in `<head>`. In the React pages, `web/src/lib/analytics.ts` counts visits, clicks and time on page; `metro.html` and `404.html` still do it with inline scripts.

The training charts use [Chart.js](https://www.chartjs.org) 4.5.1, stored in `vendor/chart.umd.min.js` (MIT licence, copy in `vendor/CHART_JS_LICENSE.md`).

## Training page (Garmin and Strava)

`training.html` (English only) shows all-time personal bests, the race plan for the Paris Marathon 2027 with a week-by-week view of past training, a training calendar, a summary, the latest run and training load. It is built with the rest of the site, and reads `data/athlete.js` and `data/training.js` when it opens.

How it works:
- `scripts/athlete_garmin.py` fetches activities and recovery data from Garmin, and `scripts/athlete_dashboard_build.py` writes `data/athlete.js`, which is **public**. Activity names and routes are not included. `scripts/athlete_plan.py` holds the plan's weekly volumes and race dates.
- Recovery data (sleep, HRV, resting heart rate, stress) goes only to `athlete-private.js`, which is gitignored. The Recovery card appears only where that file exists. The snapshot `athlete-activities.json` is gitignored too: never commit it.
- `.github/workflows/athlete-sync.yml` runs daily at 20:30 UTC and commits `data/athlete.js`. It needs the `GARMIN_API_KEY` secret (a Garmin Connect personal API key).
- On your own computer, `athlete.command` refreshes both files and opens the page through the development server (it needs Node), which is the only place `athlete-private.js` is served. The key is read from `~/.config/garmin/connect-personal-api-key`.
- `scripts/sync_strava.py` still writes `data/training.js`, for the personal bests on `training.html`. Routes, maps, coordinates and activity names are never saved.
- `.github/workflows/strava-sync.yml` runs it once a day at 20:00 UTC.

One-time setup:
1. Create a Strava API application at https://www.strava.com/settings/api. Note the Client ID and Client Secret.
2. Authorise the app once in a browser, with the `activity:read` scope (use `activity:read_all` if private activities should be included): `https://www.strava.com/oauth/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http://localhost&approval_prompt=force&scope=activity:read`. Copy the `code` value from the address you are redirected to.
3. Exchange the code for a refresh token: `curl -X POST https://www.strava.com/oauth/token -d client_id=CLIENT_ID -d client_secret=CLIENT_SECRET -d code=CODE -d grant_type=authorization_code`. Keep the `refresh_token` from the response.
4. In the repository's Settings → Secrets and variables → Actions, add `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, and `STRAVA_REFRESH_TOKEN`.
5. Run the workflow once from the Actions tab.

Strava's API agreement limits how its data may be stored and shown. Check that a public display of these aggregates is allowed before publishing, and keep the "Data from Strava" credit on the page.

## Metro dashboard (WIP)

`metro.html` shows live Paris metro line status (normal / info / disrupted / blocked), per-line disruption counts by month and year, and the longest clear-day streak. It is **not linked from the home page yet**—open `/metro.html` directly while developing.

How it works:
- `scripts/sync_metro.py` calls the Île-de-France Mobilités [PRIM](https://prim.iledefrance-mobilites.fr) metro `line_reports` API and writes `data/metro.js` plus `data/metro_state.json` (daily flags and first-seen disruption IDs).
- `.github/workflows/metro-sync.yml` runs every 10 minutes from **07:00 to 21:00 Europe/Paris** (cron padded in UTC; the script skips PRIM outside that window). Manual `workflow_dispatch` / push to `main` always sync. Commits only when data files change. GitHub schedule delivery can lag under load.
- History starts at go-live: PRIM has no multi-year archive, so monthly/yearly counts and streaks grow as the sync runs.
- Information-only alerts do not count as a disruption day; perturbed/blocked statuses do.

One-time setup:
1. Create a PRIM account and subscribe to the Messages Info Trafic API at https://prim.iledefrance-mobilites.fr.
2. Copy your API token.
3. In the repository's Settings → Secrets and variables → Actions, add `PRIM_API_KEY`.
4. Locally: `PRIM_API_KEY=... python3 scripts/sync_metro.py` (Python 3.9+ recommended; CI uses 3.12).
5. Run the **Sync metro disruptions** workflow once from the Actions tab.

Credit Île-de-France Mobilités / PRIM on the page. This project is not affiliated with RATP or IDFM.

## Pre-rendered English content

Crawlers and link previews often do not run JavaScript, so the build writes the English home and project pages into their HTML (`web/src/entry-server.tsx` and `scripts/postbuild.js`). Nothing to do by hand.

## Languages

The hero of the home page shows the spoken languages as flag pills, from `languages` in `web/src/pages/home/content/`. Levels are self-assessed, so keep the site, the CVs and LinkedIn wording the same.

## CV downloads

The home page offers the CV as a PDF in each language (`assets/CV_Luis_Felipe_Henao_EN.pdf`, `_FR.pdf`, `_ES.pdf`). The text lives in `cv/CV_EN.md`, `cv/CV_FR.md` and `cv/CV_ES.md`, and the PDFs are generated from it:

```bash
pip install fpdf2 pymupdf   # PyMuPDF is optional, used only for the sanity check
python3 scripts/build_cv.py        # all three, or e.g. `python3 scripts/build_cv.py fr`
```

The script uses the macOS Arial fonts. The public CV has no phone number or street address, per "Checks before publishing". Edit the markdown, rebuild, and commit both the markdown and the PDFs. The download link is analytics label `cv-en` / `cv-es` / `cv-fr` (Umami: `cv-download` + `language`).

## Christmas mode

A tree button in the header (next to the theme toggle) turns on a Christmas look. It is off by default and the choice is saved in `localStorage` under `site-xmas`.

- `assets/christmas.js` and `assets/christmas.css` hold everything. Each page links the CSS in `<head>`; the React pages load the script after rendering (`web/src/hooks/useChristmas.ts`).
- The button is festive red while off (it pulses until a first use) and green while on, with a hover/focus tooltip in EN/ES/FR.
- When on: red and green accent colours (both themes), slow, time-based snow in red, white and green, a string of lights under the header, a greeting line, a Santa hat on the portrait (home page), and three emoji characters floating in each bottom corner (snowman, Santa and gift on the left; gift, reindeer and tree on the right). The snow, the twinkling and the bobbing stop for visitors who prefer reduced motion.
- When off, all of it is removed, and the page is the normal site. The pre-rendered HTML is always the normal site.
- Analytics labels: `click/christmas-on` and `click/christmas-off`.
- To remove the feature, delete the two asset files, the `<head>` tags and `useChristmas`.

## Deploy

Merging to `main` runs `.github/workflows/deploy.yml`, which checks, builds and publishes the site. The data jobs start the same workflow when they commit new data.

## Custom domain

The `CNAME` file holds `henao.me`. The DNS records at the domain registrar are:

- four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`
- a `CNAME` record for `www` pointing to `felipeache.github.io`

Keep the existing Zoho mail records (MX, SPF, verification, and DKIM), or email will stop working.

Once the certificate is issued, enable **Enforce HTTPS** in the repository's Settings → Pages.

## Checks before publishing

- No phone number, street address, or date of birth appears in any page.
- No internal project names, repository links, or customer names appear on the detail pages.
- Every link works, and the pages read correctly in all three languages.
