# Persona: full vision and system specification

Version 0.9, 10 December 2026. This document describes the whole idea so that any developer, any cloud service or any Claude session can continue the work without asking again.

## 1. The goal in one paragraph

Persona is a living map of the world. A person, starting from about 10 to 12 years old, comes here to **know** what is happening in the world, **find** which sectors need improvement and where, **act** on one of them, and **leave a mark**: a visible record on the map of where they walked, where they worked and what changed because of them. Next to their mark stand the marks of people who came before: their idea, the road they took and where their impact landed.

## 2. The core loop

1. **Know.** The atlas (a real globe), World watch (wars and crises), stations (history, beliefs, thought, society), threads (how ideas travelled) and the feed show what is going on.
2. **Find the need.** The Compass lists sectors (peace and safety, refugees and shelter, food and water, health, education, environment, rights and dignity, knowledge and culture). Each shows what is missing, where it is missing now, and who worked on it in the past.
3. **Act.** The person chooses a sector, takes its first actions, plans the places where they will work (in order), and carries tasks from the Book.
4. **Leave a mark.** Every person has a life map: origin, the road so far, current work, plans, connections, knowledge and impact. Impact appears as rings on the globe.

## 3. Principles

* Real world map only. Real places, real coordinates.
* Game feel without pressure: tasks and cards, but no scores that punish, no timers, nothing locked forever.
* Fair to every belief: each faith described in words its followers accept; people with no religion are an equal voice; common ground shown beside differences.
* Honest about conflict and contested ideas: every number has a source and a date; map areas are labelled approximate unless real control data exists.
* Child safety first: no private messages between unknown adults and children; parents approve sessions; verified mentors only, each with a public record and rank.
* English is the default language; Bangla is a switch. Content is written for young readers.
* Writing style for the owner: no dash characters in visible text.

## 4. Modules (what exists in v0.9)

The app has five sections, each with a small sub menu: **Journey** (My journey, My day, Life map, Compass, Book), **World** (Map, Relations, World watch), **Learn** (Stations, Threads, History makers, Commons), **People** (Feed, Circle, Country rooms, Mentors), **Zakat** (Calculator, My giving, World flow). New people answer 9 onboarding questions (name, origin, how they solve problems, values, where right and wrong come from, curiosity, the problem they want to help solve, how they learn, their dream); the answers build an archetype (Seeker, Bridge, Maker, Visionary) and the journey: start, where going, where arrived, impact.

| Module | What it does | Status |
|---|---|---|
| Atlas | Dot matrix globe and flat map, zoom, spin, layers, search, country click, traveller animation | Built |
| Layers | History, belief, thought, society, mentors, worship, watch, history makers | Built |
| Stations | 28 real places with what happened, why it matters, do, do not, a question | Built |
| Threads | 7 routes of ideas (out of Africa, the Americas, writing, zero, paper, Abraham, rights) | Built |
| World watch | 15 situations as of 10 Dec 2026, kind, areas, people, control share where sourced, sources | Built, hand snapshot |
| Worship | 38 notable places of worship of 11 religions with Google, Apple and OpenStreetMap links; country search links | Built |
| Country rooms | Click any country: watch status, room feed, stations there, worship search, map links | Built |
| Feed | Post, reply, repost, quote, like, bookmark, profiles, ORIGINAL and TG badges; transmission animations, live time, who is writing, queue of new posts | Built, local only |
| Life map | Origin, road, now, plan, connections, knowledge map (12 fields, 5 levels), topics, impact; globe overlay; pin drop | Built, local only |
| From history | 9 people with idea, road and impact on the same life map model | Built |
| Compass | 4 step loop and 8 sectors with needs, places, predecessors, first actions | Built |
| Book | 30 numbered card slots earned by real tasks, 3 tasks in hand, 4 event cards tied to dates | Built |
| Street level | Embedded OpenStreetMap or Google Maps (road or satellite) at any point; optional Google Maps Embed API key | Built (needs internet; some viewers block embeds) |
| Commons | 3 big questions with six worldviews and common ground, personal stance | Built |
| Mentors | Local titles per language and tradition, rank (maqam) from Guide to Elder, checks, full record | Built as sample |
| 3D globe | Three.js layer under the SVG: dotted land, live day and night, atmosphere, stars; quality Off, Low, Medium, High chosen per device with a speed watchdog; glass panels on High | Built (v0.10: `src/3d/scenes/globe.js`) |
| 3D backdrop | Dotted planet, uplink orbit, signal arcs and dust behind every view except the atlas, pointer parallax, frame caps | Built (v0.10: `src/3d/scenes/backdrop.js`) |
| Cities | 9,429 cities (all with 50,000 people or more, plus the 5 largest and the capital of every country), shown as you zoom | Built |
| Life timeline | Gantt style rows: where, from when to when, what, with whom; plans in amber dashes | Built |
| Relations | 17 country pairs with events (war, conflict, tension, normal, peace, ally, union), mediators, status; animated documentary player with a draggable year | Built, hand snapshot |
| My day | Hours per activity, faith or philosophy practice checklist, week chart, where time is lost | Built, local only |
| Trending | Topics today, this week, this month, by category (religion, philosophy, politics, science, world, culture); who said what to whom | Built with sample data |
| Circle | Levels for me, my circle, the world and history makers; circle by sector, gaps, who is doing real work, where to go next, the world at work | Built with sample data |
| Zakat | Calculator (nisab by gold or silver, one lunar year, debts), my giving by group and country, world flow map with reported numbers and sources, plan for a central ledger | Built; ledger is a plan |
| Telegram bridge, messages | Plan only | Planned |

## 5. The Book (inspired by Hunter x Hunter)

In the anime, players inside a game that is a whole real island fill a book of numbered card slots by completing tasks in different places. Persona adapts the mechanic, not the content:

* The Book has numbered slots (001 to 030 now). Each slot is a card with a name, a rank (S, A, B, C) and a category.
* A person carries at most 3 tasks at a time, takes new ones from the task board and can drop one.
* Tasks are checked automatically from real actions: visiting stations, finishing threads, saving a stance in the Commons, posting in a country room, replying to an mentor, pinning a birthplace, adding plans, setting the knowledge map, choosing a Compass sector, opening history makers, making the life map journey longer than 10,000 km.
* Event cards (rank S) can only be earned on one date: Human Rights Day (10 December, Paris), International Mother Language Day (21 February, Dhaka), International Day of Peace (21 September, Hiroshima), Moon landing day (20 July, Cape Canaveral).
* Future: cards that are earned only by meeting a real mentor in person, cards shared between friends, regional books per country.

## 5b. Circle: who you walk with

A level counts recorded work, never a person's worth. Points: impact entries (level squared times 2), places of real work (4 each), impact at those places (2 per point), knowledge (half the sum), sectors (3 each), road travelled (1 per 3,000 km, at most 10), topics (2 each), Book cards (3 each); history makers get 60 for a legacy that outlived them. Levels: Seed 0, Sprout 10, Builder 35, Changemaker 80, Landmark 150. Status: doing real work, working without impact shown yet, learning and planning, just starting, legacy. The view compares me, my circle (people I follow, my links, people I worked with), the people of the world and history makers on one ladder, shows sectors nobody in my circle works in, and suggests people further on the road in the problem I chose.

## 5c. Mentors (first named Ostads)

Every culture has its own word for a teacher, so Persona uses the neutral word Mentor and shows each mentor with the title of their own language and tradition: Ustadh or Ustadha (Arabic, Bangla and Urdu Muslim usage), Shaykh, Guru, Shikkhok, Shikshak, Hoca, Sensei, Laoshi, Seonsaengnim, Mwalimu, Maestro, Mestre, Maitre, Lehrer, Larare, Uchitel, Moreh or Rav, Giani, Acharya or Ajahn, Teacher or Pastor. The learner can choose to see the mentor's own title or one word they prefer. The title is given by the system when the mentor is approved.

Rank (maqam): Guide (checks passed, watched by a senior), Mentor (1 year, 50 learners), Senior mentor (5 years, 300 learners, 2 seniors vouch), Master mentor (15 years, recognised work, council review), Elder (lifetime work, named by the council). Each mentor has a full record: country and city, languages, tradition, qualifications, achievements, impact, road so far, four checks with dates (identity, background, subject test, child safety training), who vouches for them, limits (what they do not teach), sessions and complaints. Ranks can go down or be removed.

## 5d. Zakat

Calculator: zakat wealth is cash, bank and mobile money, gold and silver by weight, business stock, investments, money owed to you and other savings, minus debts and bills due now. Nisab is 85 grams of gold or 595 grams of silver. Zakat is 2.5 percent once the wealth stays above the nisab for one lunar year. The eight groups of Surah At Tawbah 9:60 are listed. A note says scholars differ on details.

World flow: reported numbers with sources (Indonesia national Rp 40.5 trillion in 2024; Selangor RM 1.22 billion, Perak RM 253 million, Melaka RM 120 million in 2024; ZATCA Zakaty app SAR 664 million since launch; Pakistan potential Rs 2,743 billion per year), the global potential estimate of 200 billion to 1 trillion dollars a year, at least 5.7 billion dollars collected in five countries (2015 study), 23 to 57 percent used for humanitarian help. Lines to places in need are illustrative, not tracked flows.

Plan, not built: a central zakat ledger where official zakat bodies publish collection and payouts by country, city, group of the eight and project; one live world total; every number linked to its report; personal gifts join anonymously; Persona never holds or sends money.

## 6. Data model

All content is plain data so writers can add places without code. In v0.5 it lives in arrays inside `src/persona.src.html`; in phase 2 it moves to JSON files or a database with the same fields.

* **Station** `{id, c (layer), n (name), pl (place), lat, lon, era, what, why, do, dont, ask, today?: [monthIndex, day]}`
* **Mentor** `{id, c:'ostad', n, pl, lat, lon, on, field, langs, ask}` plus a record in `MREC` `{title, native, lang, trad, rank 0 to 4, since, learn, sess, rate, creds[], ach[], limit[], end[] (who vouches), chk[] (dates of the four checks)}`; titles in `MTITLE`, ranks in `MRANK`
* **Relation** `RELS` `{a, b, ev: [[year, kind, title, note, mediator]]}`
* **Zakat** `{cur, gold, silver (price per gram), basis, hawl, a: {assets}, d: {debts}, paid: [{amt, dt, to, c (country), cat (group)}]}`; reported numbers in `ZC`
* **Daily log** `DY` hours per category per day, practice checks
* **Worship place** `{id, c:'worship', n, rel, pl, lat, lon, note}`; `REL` maps religion to a map search term.
* **Watch entry** `{id, k (war | civil | frozen | insurg | crime), n, cs (countries shaded), pl, lat, lon, since, status, areas[], human, control?: [[label, percent, colour]], cnote, zones: [[lat, lon, radius degrees]], src: [keys of SRC]}`
* **Thread** `{id, n, d, pts: [{n, lat, lon, s (caption), id?}], lines?: [[point indexes]]}`
* **Account** `{n, h (handle), orig (verified original), tg (linked Telegram), bio, loc, joined, ostad?, hist?}`
* **Post** `{id, a (account), t (time), text, tag?: [type, id], quote?: postId, reply?: postId, L (likes), R (reposts)}`
* **Life map** `{stops: [{n, lat, lon, type (born | grew | study | work | live | visit), from, to (year or 'now'), sector, impact 0 to 5, note}], plan: [{n, lat, lon, when, why}], links: [[accountId, why]], know: {field: 0 to 4}, topics: [], affects: [], impact: [{sector, level 1 to 5, area, note}], commit: [{k (sector), t}], idea?, yrs?, sector? (history makers)}`
* **Quest** `{id, no, n, r (rank), cat, task, goal, prog() (computed from state), ev?: [monthIndex, day]}`
* **Knowledge fields** Literature, History, Philosophy, Religion and belief, Mathematics, Natural science, Medicine and health, Technology, Arts and music, Languages, Society and law, Economics and work. Levels: not yet, curious, learning, knows it, works in it.

Browser storage keys (prefix `persona.`): `visited`, `notes`, `lang`, `feed`, `life`, `quests`, `street`, `profile`, `lastSub`, `cities`, `daily`, `zakat`, `mtitle`, `quality`.

## 7. Architecture

**Now (phase 1):** one self contained HTML file. All Three.js code is in `src/3d` (config, engine, one file per scene) and is inlined by the build. d3 7.9.0, topojson-client 3.1.0 and the world atlas (countries 110m) are inlined, so it opens offline. Fonts load from Google Fonts when online. `build.py` inlines the libraries and `data/cities.txt` into `index.html`. Three.js r128 loads at run time from `vendor/three.min.js`, or from cdnjs, and the page falls back to the SVG globe when WebGL is missing.

**Next:**
1. Frontend: same UI, split into modules (Vite or Astro), content as JSON, installable as a web app (PWA), then Android and iOS (Capacitor or React Native).
2. Backend: Postgres (for example Supabase) with tables for accounts, posts, life maps, quests, stations, threads, watch entries. Row level security so children only see what is allowed.
3. Hosting: GitHub repository, Cloudflare Pages or GitHub Pages for the site, the database on Supabase or similar.

## 8. Integrations (planned)

**Telegram bridge**
1. Sign in with Telegram (Login Widget) proves the TG badge.
2. One server holds every post; the site, the app and Telegram read and write the same posts.
3. Persona to Telegram: a bot (Bot API) posts to the user's linked channel when they tick "Also post to Telegram".
4. Telegram to Persona: the bot is admin of the channel; channel posts arrive by webhook and appear on the Persona profile.
5. Replies both ways through the channel's discussion group.
6. A Telegram Mini App opens Persona inside Telegram.

**Messages**
Direct messages between adults, notifications through the bot, country rooms as group chats, strict child protection, reports and moderators.

**Maps**
1. OpenStreetMap first: places of worship are tagged `amenity=place_of_worship` with `religion=*`; the Overpass API can list and count them by country, so Persona shows real counts per country instead of guesses.
2. Street level: MapLibre with OpenStreetMap tiles inside the globe view; Google Maps (Maps JavaScript or Embed API with the owner's key) and Apple MapKit JS as optional layers.
3. Open anywhere: every place keeps buttons for Google Maps, Apple Maps and OpenStreetMap.

**World watch data**
1. Conflict events from ACLED and UCDP (dates, coordinates), daily.
2. Humanitarian reports from ReliefWeb and UN OCHA.
3. Real control maps where reliable shapes exist (for example ISW for Ukraine), replacing approximate circles.
4. Human review for balance and age appropriate wording; every number with source and date.

## 9. Roadmap

1. **Phase 1, prototype (done, v0.9):** everything in section 4 marked Built.
2. **Phase 2, deep content and live data:** hundreds of stations with full six lantern talks (what, how, do, do not, why, why not), full Bangla, recorded voices, OpenStreetMap worship counts, live World watch, more history makers per sector.
3. **Phase 3, real people:** accounts with parent consent, Telegram bridge, messages, verified mentors with titles and ranks given by the server, moderated country rooms, shared life maps and circles between friends, mentor dashboards, the central zakat ledger with official zakat bodies.
4. **Phase 4, apps and launch:** installable web app, Android and iOS, public website, offline packs for schools.

## 10. Design system

Note (v0.10): only the Uplink console theme exists in the code. The other three themes and the premium motion below are described but were not found in any saved file; see docs/HANDOFF.md section 5.

Four themes on one token system: Uplink (the console below, default), Aurora (glass and northern lights), Atlas (printed paper atlas, light), Obsidian (black and champagne gold). Shared premium motion: boot sequence, scroll reveal, count up numbers, pointer spotlight, extending corner ticks, sliding indicators, circular theme reveal; all respect reduced motion.

### Uplink (console theme)

Taken from the owner's reference artifact. Near black void `#040506`, panels `#0a0d0f` and `#10161a`, thin ink lines `rgba(214,228,236,.11)` and `.26`, corner tick marks on panels, one signal red `#ff3344`, ok green `#8ff0bf`, warn amber `#ffc861`. Fonts: Chakra Petch (display, uppercase), IBM Plex Mono (tracked uppercase labels), IBM Plex Sans (text), Hind Siliguri (Bangla). Scanlines, a slow sweep, display modes NORMAL, CRT, NVG, FLIR. Layout: icon rail, top bar with search and layer tabs, stage, intel column, status bar; the rail moves to the bottom on phones.

## 11. Research notes behind World watch (snapshot, 10 Dec 2026)

Sources consulted: ISW Russian Offensive Campaign Assessments (Dec 2026), Al Jazeera, ACLED, Crisis Group CrisisWatch, The New Arab overview (Sept 2026), Sudan Tribune, The Irrawaddy and Mappr (Myanmar territory estimate), OCHA oPt, AP. Key points used: Ukraine front little changed since late May 2026; US and Israel war on Iran from 28 Feb 2026, April ceasefire, June memorandum broke down over Hormuz, frozen state in Nov 2026; Sudan army gains in Kordofan in Nov 2026 while the RSF holds almost all Darfur; Myanmar territory estimate 21 / 37 / 42 percent; Yemen war resumed July 2026; Gaza ceasefire since 10 Oct 2025 with continuing strikes; Lebanon strikes and occupation in the south; eastern DR Congo fighting despite deals; Sahel insurgency; Haiti gangs. Re-check everything before publishing.

## 12. How to continue

1. `npm install` then `npm run build` to rebuild `index.html` after editing `src/persona.src.html` or `src/3d`.
2. Add content by appending to the data arrays named in section 6.
3. Keep the console theme, English default with Bangla switch, and no dash characters in visible text.
4. The code lives at https://github.com/umar-vai/Persona. Do not publish the site publicly until the owner asks.
5. Start with `docs/HANDOFF.md`, the central guide. 3D work: `src/3d/README.md`.
