# Persona on Cloudflare: preview and data plan

Status (10 Dec 2026): **live at https://persona.abdullahfahad.com**, Worker
`persona` in the Cloudflare account of muhammadabdullahfahad5 (account id in
`wrangler.jsonc`), zone abdullahfahad.com, as a Worker Custom Domain. Open to
anyone: the owner decided on 10 Dec 2026 to keep it open (no Cloudflare
Access). Deployed by hand with
`npx wrangler deploy`; auto deploy from GitHub still needs the owner to
connect the repo once (Workers & Pages > persona > Settings > Builds >
Connect, pick umar-vai/Persona, branch main, build command empty, deploy
command `npx wrangler deploy`).

## 1. Live preview

* `wrangler.jsonc` makes a Worker named `persona` that serves only
  `index.html` and `vendor/` (see `.assetsignore`; every other path falls back
  to `index.html`, so source and docs are never served).
* Target address: `persona.<owner domain>` as a Worker Custom Domain
  (Cloudflare creates the DNS record and certificate itself).
* Real time flow: Cloudflare Workers Builds connected to
  `github.com/umar-vai/Persona`. Every push to `main` deploys the live preview,
  every other branch gets its own preview URL. No build step needed because
  `index.html` is committed.
* Manual deploy from any PC: `npx wrangler login`, then `npx wrangler deploy`.
* Local test: `npx wrangler dev` then open http://localhost:8787 .
* Privacy: CLAUDE.md says do not publish publicly until the owner asks. The
  preview can sit behind Cloudflare Access (email one time code, free up to 50
  users) so only the owner and invited people can open it.

## 2. Data plan (proposal, needs owner approval)

| Need | Cloudflare product | Why |
|------|--------------------|-----|
| Accounts, profiles, circles, friend requests, posts, zakat ledger, trade records, NGO list | **D1** (SQLite) | relational data with queries; free tier 5 GB |
| Photos, avatars, uploads | **R2** | file storage, no egress fees |
| Sessions, settings cache, rate limits | **KV** | fast key lookups |
| Live chat, presence (who is online), live map marks | **Durable Objects** with WebSockets | one object per room or circle keeps real time state |
| Sign in | Cloudflare Access for the team now; for the public later an auth layer in the Worker (email code or Google) with **parent consent** for children under 13 | the audience starts at age 10 |
| Bot protection on forms | **Turnstile** | free, no puzzles |

Today the app keeps everything in the browser (`localStorage` keys
`persona.*`). Step by step move: add an `/api/*` route to the Worker, store
each `persona.*` collection in D1, keep localStorage as an offline cache.

Children's data (ages 10 to 12) means COPPA style rules: parent consent, no
public profiles by default, no exact location shared, delete on request.

## 3. Accounts and the Qard pool (v0.12)

The Worker now has a D1 database `persona` (id in `wrangler.jsonc`, schema in
`migrations/`, already applied remotely) and `/api/*` routes in
`worker/index.js`. Steps still to do before it goes live:

1. **Google sign in.** In Google Cloud Console create an OAuth client of type
   Web application. Authorised JavaScript origins: `https://persona.abdullahfahad.com`
   (and `http://localhost:8787` for local tests). Copy the client id (it is public)
   into `vars.GOOGLE_CLIENT_ID` in `wrangler.jsonc`. No client secret is needed.
2. **Admins.** `npx wrangler secret put ADMIN_EMAILS` and type the admin email
   addresses, comma separated. Kept as a secret so the public repo shows no emails.
3. **Deploy.** `npm run build` then `npx wrangler deploy`.
4. Sign in with Google once with an admin email, open Qard, Admin.
5. Do not set `DEV_LOGIN` in production.

Pool rules live in `vars`: `POOL_CURRENCY`, `MIN_LOAN`, `MAX_LOAN`, `MAX_MONTHS`.
