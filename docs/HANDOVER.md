# Persona: handover for the next developer or AI session

Read `PERSONA_SPEC.md` for the full vision. This file is the short version.

## Owner preferences (must keep)

* Name: Persona. Teachers are called Mentors in neutral text, and each mentor is shown with the title of their own language and tradition (Ustadh, Guru, Sensei, Hoca, Mwalimu and so on). The word Ostad is no longer the general name.
* English default, Bangla switch.
* No dash characters (hyphen or em dash) in visible text or in messages to the owner.
* Dark console theme from the owner's reference artifact (see spec section 10).
* Real world map only; the owner rejected an earlier fictional island version.
* Few, well organised options: five sections with small sub menus.
* Deliver a downloadable HTML file he can open directly.
* Do not push to GitHub or publish publicly until the owner asks.
* Telegram bridge, messages and the central zakat ledger: plan only so far.

## State (v0.8, 10 Dec 2026)

* `src/persona.src.html` is the source; `python3 build.py` makes `index.html` (about 1 MB, works offline; 3D needs `vendor/three.min.js` next to it or internet).
* Private Claude artifact "Persona": https://claude.ai/artifact/GKhc67513HLAYHEFGM6pzt
* Sections and hash routes: Journey (`#journey`, `#daily`, `#life`, `#compass`, `#passport`), World (`#atlas`, `#relations`, `#watch`), Learn (`#archive`, `#threads`, `#history`, `#commons`), People (`#feed`, `#circle`, `#rooms`, `#ostads` for Mentors), Zakat (`#zcalc`, `#zledger`, `#zworld`), plus `#system`.
* Main data arrays: `S` stations, `O` mentors and `MREC` their records, `MTITLE` titles, `MRANK` ranks, `WS` worship, `WT` watch, `TH` threads, `Q` Commons, `ACC` accounts, `SP` posts, `LIFE` life maps, `HIST` history makers, `SECTORS` Compass, `QD` Book, `KF` knowledge fields, `RELS` country relations, `TREND` trending, `DY` daily log, `TIERS` circle levels, `ZC` zakat numbers, `ZASNAF` the eight groups, `UI` strings.
* Feed motion: new posts arrive as transmissions (scan line reveal, text decode, signal header with a live T+ clock, delivery steps Encoded, Sent, Relayed, Live). An uplink strip shows who is writing and a pulsing button for new posts in the queue. Timestamps update every second. Sample incoming posts and replies are marked SAMPLE and live only for the session (`LIVEP`, `INQ`, `INC`, `feedFx`, `transmit`). Everything respects reduced motion.
* Navigation: browser back and forward work between views (pushState plus hashchange). Outside the atlas the right column shows Trending first.
* Globe: d3 SVG for markers and interaction; Three.js canvas underneath (`glBuild`, `glDraw`, `detectTier`, `loadThree`). Quality button in the status bar cycles Auto, Off, Low, Medium, High. High adds glass panels (`body.q3`).

## Ideas waiting

* Real counts of places of worship per country from OpenStreetMap (Overpass API).
* Live World watch from ACLED, UCDP, ReliefWeb; live relations timelines from news sources.
* Central zakat ledger with official zakat bodies (format, verification, anonymous personal gifts).
* Server assigned mentor titles and ranks, review council, complaints process.
* Real circles from real accounts; levels computed on the server.
* Full Bangla for content, recorded voices.
