# Persona

A living map of the world: know what is happening, find where help is needed, act, and leave your mark.

## Open it

Double click `index.html`. It works in Chrome, Edge, Firefox and Safari, even without internet (fonts and street maps need internet).

## What is inside

* `index.html` : the built app, one self contained file.
* `src/persona.src.html` : the source you edit.
* `build.py` : inlines d3, topojson and the world map into `index.html`.
* `package.json` : the three libraries the build needs.
* `docs/PERSONA_SPEC.md` : the full vision, modules, data model, integrations and roadmap.
* `docs/HANDOVER.md` : short notes for the next developer or AI session.

## Build

```
npm install
python3 build.py
```

## Publish later

Push this folder to a GitHub repository and turn on GitHub Pages (or connect it to Cloudflare Pages). `index.html` at the root is the site.
