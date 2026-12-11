# Persona: central handoff guide

Read this first. It is the one place that says what Persona is, what the owner
decided, what is done and what comes next, so any developer or Claude session
can continue without asking again. Keep it up to date at the end of every
working session (update "State" and "Next").

Deeper documents:
* `docs/PERSONA_SPEC.md` : the full vision, modules, data model, integrations, roadmap.
* `src/3d/README.md` : how the Three.js layer works and how to add 3D elements.

## 1. What Persona is

A learning website for young people (10 to 12 first, then teenagers and
adults). A living map of the real world: know what is happening, find which
sectors need help and where, act, and leave a visible mark on the map, next
to the marks of people from history. Game feel without pressure: tasks,
cards in a Book, levels in a Circle, Mentors on the map, quizzes and
questions. English by default with a Bangla switch.

## 2. Owner decisions (must keep)

* The design to keep is **Kazi Pro**: the dark console look (this repo). An
  older first version lives at `E:\Personal Project\persona` on the owner's
  PC; do not merge its design in.
* Real world map only. An earlier fictional island version was rejected.
  "Islands" or "levels" in conversation means parts of the journey, not a
  fictional map.
* Five sections with small sub menus: Journey, World, Learn, People, Zakat.
* Teachers are **Mentors** in neutral text, each shown with the title of their
  own language and tradition (Ustadh, Guru, Sensei, Hoca, Mwalimu and so on).
* English default, Bangla switch.
* **No dash characters** (hyphen or em dash) in visible text, and none in
  messages to the owner.
* Ask the owner before big assumptions.
* The site uses **Three.js** for 3D, organised so every 3D element is easy to
  edit later (`src/3d`). It must stay fast from high end to low end PCs and
  browsers (quality tiers plus fallback).
* Must be fully responsive (phone, tablet, laptop, wide monitor).
* The owner can open `index.html` directly with a double click; keep that.
* Telegram bridge, messages and the central zakat ledger: plan only so far.
* GitHub: this repository, https://github.com/umar-vai/Persona . The owner
  asked to upload here. Do not publish anywhere public (Pages, social) until
  the owner asks.

## 3. How to run and build

```
npm install          # d3, topojson-client, world-atlas (only needed to build)
npm run build        # or: python build.py   -> writes index.html
npm run serve        # or: python -m http.server 8080, then open http://localhost:8080
```

`index.html` is committed so it works without building. Always rebuild and
commit `index.html` together with source changes.

## 4. Where things are

| Path | What |
|------|------|
| `src/persona.src.html` | the app: layout, CSS, data arrays, all views and logic |
| `worker/index.js` | Worker: `/api` for accounts and the Qard pool, serves the site |
| `src/qard/` | Qard views (`qard.js`) and styles (`qard.css`) |
| `migrations/` | D1 schema |
| `src/3d/config.js` | every 3D number and colour per quality tier |
| `src/3d/core.js` | the 3D engine `window.P3D` |
| `src/3d/scenes/*.js` | one file per 3D element (globe, backdrop) |
| `data/cities.txt` | 9,429 cities shown on the atlas |
| `vendor/three.min.js` | Three.js r128, loaded at run time (offline) |
| `build.py` | inlines libraries, cities and 3D modules into `index.html` |
| `index.html` | the built site, one file |

Inside `src/persona.src.html`, search for these comment headers:
`DATA`, `3D (Three.js) glue`, `ONBOARDING AND JOURNEY`. Hash routes and data
arrays are listed in section 5.

## 5. State (v0.10, 10 Dec 2026)

Done:
* Everything in the spec section 4 table marked Built (atlas, stations,
  threads, World watch, worship, country rooms, feed, life map, history makers,
  Compass, Book, Commons, Mentors, cities, life timeline, relations, My day,
  trending, Circle, Zakat).
* Hash routes: Journey (`#journey`, `#daily`, `#life`, `#compass`, `#passport`),
  World (`#atlas`, `#relations`, `#watch`), Learn (`#archive`, `#threads`,
  `#history`, `#commons`), People (`#feed`, `#circle`, `#rooms`, `#ostads`),
  Zakat (`#zcalc`, `#zledger`, `#zworld`), plus `#system`.
* Data arrays: `S` stations, `O` mentors and `MREC`, `MTITLE`, `MRANK`, `WS`
  worship, `WT` watch, `TH` threads, `Q` Commons, `ACC` accounts, `SP` posts,
  `LIFE`, `HIST`, `SECTORS`, `QD` Book, `KF`, `RELS`, `TREND`, `DY`, `TIERS`,
  `ZC`, `ZASNAF`, `UI` strings.
* **v0.10 (this session):**
  * Three.js code moved out of the app into `src/3d` (config, core, scenes).
  * The atlas globe is its own scene (`scenes/globe.js`), unchanged look,
    sun position now refreshes every minute.
  * New 3D backdrop behind every view except the atlas (`scenes/backdrop.js`):
    a dotted planet with an orbiting uplink, signal arcs and drifting dust,
    pointer parallax, fitted to the main column so the side panels stay clean.
  * One shared animation loop with frame caps, pause when hidden, WebGL
    context loss fallback, still frames for reduced motion.
  * Quality tiers Off, Low, Medium, High with automatic detection, slow device
    watchdog, and `body.lowfx` which turns off the scanline sweep and blur on
    weak devices.
  * Responsive fixes: atlas buttons no longer collide with zoom controls on
    phones, long rows wrap, Mentor join steps stack, status bar and layer
    picker no longer overlap on tablets, wider side column on very wide
    screens, shorter globe on short laptop screens. Checked every view at
    375, 768, 1024, 1440 and 2560 pixels wide with no sideways overflow.
  * Build script fixed to read the world map as UTF-8 (country names like
    Côte d'Ivoire were garbled on Windows).
  * Git repo set up with `.gitignore`, `.gitattributes`, this guide and
    `CLAUDE.md`.

* **v0.11 round 1 (owner feedback, 10 Dec 2026):**
  * Atlas zoom and toggles fixed: the globe svg had `z-index:1` and sat on top of
    the buttons, so clicks never reached them. Controls now sit above (`z-index:2`),
    are bigger, zoom is smooth, mouse wheel and two finger pinch zoom work, a
    reset button and a zoom readout were added, dragging speed follows zoom,
    the biggest cities show before zooming, land fills in when zoomed.
  * Background is now the person's own place (`scenes/backdrop.js`): a tilted
    street map that sways slowly, a red marker and the place name. A small card
    asks first; the browser location stays on the device (`persona.loc`).
    Without permission it shows the profile country, then the time zone city.
    Online it uses OpenStreetMap tiles (credit shown), offline it paints land,
    borders and cities from the built in data.
  * Click sounds (`src/audio/sfx.js`, Web Audio, no files) with an on/off
    switch in the status bar and in System, This device (also 3D quality and
    background map there, since phones hide the status bar).

* **v0.11 round 2 (10 Dec 2026):**
  * My Day: day score, a 24 hour dial and KPI tiles (`.dayhero`), cleaner rows.
  * My Journey: "Your road" card with progress %, km travelled and to go, a
    start, now, next, destination timeline, an add stop form (city or country
    search) and a side 3D globe (`scenes/route.js`, settings in `config.route`)
    with green arcs for the road done and dashed amber arcs for the road ahead.
    SVG fallback when 3D is off. "What I'm studying" card (`LME.study`).
  * Life map: premium stats (accent lines, coloured values), glass people pickers.

* **v0.11 rounds 3 and 4 (10 Dec 2026):**
  * Data lives in `src/data/*.js` (inlined at the `<!--DATA-->` marker by
    build.py): `knowledge.js` (domains, 30 fields, 107 people), `history.js`
    (48 past wars, names through history for about 45 countries), `trade.js`
    (26 goods, 45 country profiles), `resources.js` (118 elements, 30
    resources, regions), `giving.js` (world giving systems, ODA donors, NGO
    counts per country, 42 NGOs). Each file says its sources and year.
  * Sounds: sci fi interface palette (FM blips, noise ticks, small reverb).
  * Learn: Fields of knowledge, Places (flat map, by country and age),
    History makers by era; People > Hall of humanity with an inspiration
    graph (`INSP` list) and the user's own chain (`persona.chain`).
  * World: Wars in history (switch in World Watch), Trade (two country
    compare, goods flows, own records `persona.trade`), Resources (periodic
    table, mines map), Names in history.
  * Circle: circle value, find people by field (sample profiles), friend
    requests (`persona.friends`), kinds of circles and the ideal circle.
  * Zakat: group chips and quick amounts when adding a gift, year by year
    history, World giving comparison, NGO hub with add NGO form
    (`persona.ngos`).

* **GitHub and Cloudflare setup (10 Dec 2026):**
  * All code pushed to https://github.com/umar-vai/Persona (`main`). From now
    on all coding happens in this repo. Note: the repo is **public**.
  * `wrangler.jsonc` and `.assetsignore` added: a Worker `persona` serving
    only `index.html` and `vendor/`. Tested locally with `wrangler dev`.
    **Live at https://persona.abdullahfahad.com** (Worker Custom Domain,
    account muhammadabdullahfahad5, zone abdullahfahad.com). Checked in a
    browser: app loads, `personaGL()` tier 3 with globe and backdrop.
    Details and data proposal in `docs/DEPLOY.md`.
  * Owner decision: the preview at persona.abdullahfahad.com stays **open to
    anyone** (no Cloudflare Access). This is the owner's go ahead to publish
    there.
  * Waiting on the owner: connect the GitHub repo in Workers Builds for auto
    deploy, approve the data plan.

* **v0.12 Qard pool and accounts (11 Dec 2026, branch claude/sleepy-curie-1hqc07):**
  * New nav section **Qard** under Zakat: Pool, My requests, Account, Admin
    (`#qpool`, `#qmine`, `#qacct`, `#qadmin`). English and Bangla strings in `QT`.
  * Interest free loan pool (qard hasan). Money never touches Persona: it keeps
    a ledger only. Admin records money in, approves or rejects requests,
    presses Release (pool drops at once, in one D1 transaction, refused if the
    pool is short) and records repayments (pool rises). The pool page polls
    every 5 seconds so numbers move live.
  * Accounts: Google sign in (Google Identity Services, ID token checked in the
    Worker, session cookie `persona_sid`, hashed in D1). Admins are the emails in
    the secret `ADMIN_EMAILS`. Borrowers confirm they are 18 or older.
  * Code: `worker/index.js` (API), `migrations/0001_init.sql` (D1: users,
    sessions, loans, ledger), `src/qard/qard.js` and `qard.css` (inlined by
    build.py at markers `/*QARDJS*/` and `/*QARDCSS*/`). D1 database `persona`
    created in the owner Cloudflare account, schema applied remotely.
  * Local test: copy `.dev.vars.example` to `.dev.vars`, run
    `npx wrangler d1 migrations apply persona --local` then `npx wrangler dev`.
    `DEV_LOGIN=1` gives a test sign in box (never set it in production).
  * Tested locally end to end (deposit, request, approve, release, repay, pool
    maths, one open loan rule, admin only routes, origin check) and in the
    browser at 375, 768 and 1440 wide. Google sign in itself is NOT tested yet
    because it needs the owner's Google client id.
  * NOT deployed yet. Waiting on the owner: Google client id, admin email
    secret, go ahead to deploy (see docs/DEPLOY.md section 3).

Known gap:
* `docs/PERSONA_SPEC.md` (v0.9) describes four themes (Uplink, Aurora, Atlas,
  Obsidian), a boot sequence and other premium motion. **That code is not in
  any file the owner had on disk**: the source and the built `Persona.html`
  are both the v0.8 console theme only. Ask the owner whether that version
  exists somewhere (the old Claude artifact link in the spec could not be
  opened) or whether it should be rebuilt.

## 6. Next (suggested order)

00. Qard: after the owner makes the Google client id, put it in `wrangler.jsonc`
   vars, set `ADMIN_EMAILS`, deploy and test a real sign in. Later ideas: users
   report a payment they made, email or Telegram notice on approval, repayment
   reminders, rate limits on sign in, parent consent rules for under 18s.
0. Finish Cloudflare: after any change run `npm run build` and
   `npx wrangler deploy` (until Workers Builds is connected), then build the D1 based `/api` from
   `docs/DEPLOY.md` once the owner approves.
1. Ask the owner about the missing themes (section 5) and rebuild them on the
   token system if wanted; each theme should also set `P3D_CONFIG` colours.
2. More 3D, all as scenes in `src/3d/scenes`: 3D station markers and
   threads on the globe (move markers from SVG into Three.js with picking),
   a 3D Book of cards, a 3D life map path, a small 3D scene for each section
   header.
3. Split `src/persona.src.html` into modules (Vite) with content as JSON,
   keeping the one file build for offline use.
4. Content depth and full Bangla (spec phase 2).
5. Accounts with parent consent, Telegram bridge, real mentors (spec phase 3).

## 7. Working rules for any Claude session

* Read this file and `src/3d/README.md` first.
* Edit the source, never `index.html` by hand; run the build; test in a browser
  at phone and desktop sizes; check `personaGL()` in the console.
* No secrets in the repo. A Google Maps key, if ever used, is entered by the
  user in the app and kept in their browser only.
* Commit with clear messages. Update section 5 and 6 here before you finish.
