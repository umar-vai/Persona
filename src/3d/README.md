# Persona 3D: how to edit and add 3D

All Three.js code lives in this folder. The app (`src/persona.src.html`) only
connects to it through a short "3D glue" block. `build.py` inlines these files
into `index.html` in this order: `config.js`, `core.js`, then every file in
`scenes/` (alphabetical).

```
src/3d/
  config.js          every number and colour, per quality tier  <- start here
  core.js            the engine (window.P3D): tiers, loading, one loop, watchdog
  scenes/globe.js    the Field Atlas Earth (under the d3 SVG markers)
  scenes/backdrop.js the dotted planet, arcs and dust behind every other view
```

## Quality tiers

| Tier | Name   | Who gets it (Auto)                              | What changes |
|------|--------|-------------------------------------------------|--------------|
| 0    | Off    | no WebGL, or the user picks Off                 | plain SVG globe and CSS look, no canvas at all |
| 1    | Low    | weak devices, Data Saver on                     | fewer dots, pixel ratio 1, backdrop is one still frame, CSS scanline sweep and blur switched off (`body.lowfx`) |
| 2    | Medium | 4+ GB memory and 4+ cores, all phones           | more dots, stars, backdrop animated at 30 fps |
| 3    | High   | desktop with 8+ GB memory and 8+ cores          | most dots, 60 fps, glass panels (`body.q3`) |

Every list in `config.js` is indexed by tier: `[off, low, medium, high]`.
In Auto mode a watchdog steps down one tier if the frame rate stays under
`watchdog.minFps`. The status bar button cycles Auto, Off, Low, Medium, High
and is saved in `localStorage` as `persona.quality`.

Reduced motion (the system setting) always gets still frames. When the tab is
hidden the loop stops. If the browser drops the WebGL context the app falls
back to the SVG look and shows `3D 2D` in the status bar.

## Change the look of something that exists

* Colours, sizes, counts, speeds: edit `config.js` only, then `python build.py`.
* Shapes and shaders: edit the scene file. Each scene says at the top what
  it draws and which config block it reads.

## Add a new 3D element (a new scene)

1. Create `src/3d/scenes/myscene.js`:

```js
P3D.scene('myscene', {
  // called once when mounted; st.T is THREE, st.scene is a THREE.Scene,
  // st.tier is 1..3, st.cfg is P3D_CONFIG, st.util has helpers
  build(st) {
    st.camera = new st.T.PerspectiveCamera(45, 1, 0.1, 100);
    st.camera.position.z = 5;
    const mesh = new st.T.Mesh(new st.T.IcosahedronGeometry(1, 2),
      new st.T.MeshBasicMaterial({ color: 0xff3344, wireframe: true }));
    st.scene.add(mesh);
    st.g = { mesh };                       // keep your objects on st.g
  },
  resize(st, w, h) { st.camera.aspect = w / h; st.camera.updateProjectionMatrix(); },
  // optional: makes it animated; core calls it in the shared loop
  frame(st, time, dt) { st.g.mesh.rotation.y += dt * 0.3; },
  // optional: for scenes the app drives itself (like the globe)
  draw(st, params) {},
  // optional: remove listeners; geometry, materials and textures are freed for you
  dispose(st) {}
});
```

2. Add its numbers to `config.js` under a key with the same name
   (`myscene: { animate: [false, false, true, true], maxFps: [0, 0, 30, 60], ... }`).
   `animate` and `maxFps` are read by the core loop.
3. Mount it from the 3D glue block in `src/persona.src.html` (inside `glBuild`):

```js
P3D.mount('myscene', someElement, { fitTo: someElement, visible: true });
// or { fullscreen: true }, or { autoSize: false } and size it in draw()
```

   Show and hide it with `P3D.show('myscene', true|false)` (in `glDraw`).
4. `python build.py`, open `index.html`, and check `personaGL()` in the console.

## Core API (window.P3D)

| Call | What it does |
|------|--------------|
| `P3D.scene(name, def)` | register a scene |
| `P3D.detectTier()` | best tier for this device (cached) |
| `P3D.load(cb)` | load Three.js once, `cb(ok)` |
| `P3D.setTier(t)` | set the tier, unmounts all stages (mount again after) |
| `P3D.mount(name, host, opts)` | create canvas, renderer and scene; returns the stage or null |
| `P3D.show(name, on)` / `P3D.draw(name, params)` | visibility / draw an on demand scene |
| `P3D.unmount(name)` / `P3D.unmountAll()` | dispose everything |
| `P3D.isBusy`, `P3D.onSlow`, `P3D.onLost`, `P3D.auto` | hooks the app sets |
| `P3D.util` | `fibSphere`, `glowTexture`, `disposeTree`, `pick`, `reducedMotion` |

Mount options: `id`, `className`, `prepend`, `visible`, `fitTo` (element the
fixed canvas covers), `fullscreen`, `autoSize:false`, plus anything the scene
reads from `st.opts` (the globe reads `isLand`).

## Rules

* Keep Three.js at r128 unless you also update `vendor/three.min.js` and test
  every scene (r128 still has the global `THREE` build that works offline).
* No scene may make text hard to read: keep backdrop opacity low and behind
  the cards.
* Every new scene must look fine at tier 1 and must do nothing at tier 0.
