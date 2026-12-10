# Instructions for Claude sessions on Persona

1. Read `docs/HANDOFF.md` (decisions, state, next) before doing anything.
   For 3D work also read `src/3d/README.md`.
2. Edit `src/persona.src.html` and `src/3d/**`, never `index.html` by hand.
   Run `npm install` once, then `npm run build`, and commit `index.html` with
   the source.
3. Test in a browser at phone (375 wide) and desktop sizes. In the console,
   `personaGL()` shows the 3D tier and mounted scenes.
4. Owner rules: keep the Kazi Pro console design, real world map only,
   English default with Bangla switch, no dash characters (hyphen or em dash)
   in visible text or in messages to the owner, ask before big assumptions.
5. Every 3D element is a scene in `src/3d/scenes`, with its numbers in
   `src/3d/config.js`, and must work at every quality tier (Off does nothing).
6. Never commit secrets. Do not publish the site publicly until the owner asks.
7. Before finishing, update sections 5 and 6 of `docs/HANDOFF.md`.
