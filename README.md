# Persona

A living map of the world for young learners: know what is happening, find
where help is needed, act, and leave your mark. Dark console design, real
world map, Three.js 3D with quality levels for every device, English with a
Bangla switch.

**New here (person or Claude)? Read [`docs/HANDOFF.md`](docs/HANDOFF.md) first.**

## Open it

Double click `index.html`. It works in Chrome, Edge, Firefox and Safari, even
offline (fonts and street maps need internet). For the 3D to load from the
local `vendor` folder in every browser, serving the folder is best:

```
npm run serve        # then open http://localhost:8080
```

## Build after editing

```
npm install
npm run build        # same as: python build.py
```

Requires Node 18 or newer (for `npm install`) and Python 3.10 or newer.

## Layout

```
index.html              built site, one file (committed)
src/persona.src.html    the app source you edit
src/3d/                 all Three.js code: config, engine, one file per scene
data/cities.txt         city list for the atlas
vendor/three.min.js     Three.js r128 for offline use
build.py                makes index.html
docs/HANDOFF.md         central guide: decisions, state, next steps
docs/PERSONA_SPEC.md    full vision and specification
CLAUDE.md               short instructions for Claude sessions
```

## 3D and performance

The status bar button `3D AUTO` cycles Auto, Off, Low, Medium, High. Auto
picks a level from the device and steps down if motion gets slow. Without
WebGL the site uses the SVG and CSS look. See [`src/3d/README.md`](src/3d/README.md)
to change or add 3D elements.

## Publishing

Not published yet. When the owner asks: GitHub Pages or Cloudflare Pages can
serve this repository root as is (`index.html` plus `vendor/`).
